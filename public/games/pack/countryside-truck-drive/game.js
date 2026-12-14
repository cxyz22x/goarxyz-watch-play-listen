var _STRINGS={
'Ad':{
'Mobile':{
'Preroll':{
'ReadyIn':'The\x20game\x20is\x20ready\x20in\x20','Loading':'Your\x20game\x20is\x20loading...','Close':'Close'
},'Header':{
'ReadyIn':'The\x20game\x20is\x20ready\x20in\x20','Loading':'Your\x20game\x20is\x20loading...','Close':'Close'
},'End':{
'ReadyIn':'Advertisement\x20ends\x20in\x20','Loading':'Please\x20wait\x20...','Close':'Close'
}
}
},'Splash':{
'Loading':'Loading\x20...','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'play':'Play','SETTINGS':'SETTINGS','settings':'Settings','moregames':'More\x20Games','paused':'PAUSED','gameover':'GAME\x20OVER','revive':'Continue\x20?','resume':'Resume','retry':'Retry','mainmenu':'Main\x20Menu','yes':'Yes','no':'No','on':'ON','off':'OFF','close':'Close','Score':'Score','bestscore':'Best\x20Score','Time':'Time','speedup':'SPEED\x20UP','reviveComment':'Chance\x20to\x20Revive\x20:\x20'
},'Tutorial':{
'title':'Tutorial','comment':{
'controlmobile':'Swipe\x20Left\x20or\x20Right\x20to\x20move','controldesktop':'Use\x20Arrow\x20keys\x20or\x20swipe\x20to\x20change\x20lanes','obstacle':'Avoid\x20Obstacles','obstacleHit':'Lose\x20a\x20life\x20when\x20you\x20hit\x20an\x20obstacle','collectable':'Collect\x20Coins','tutorial':'Welcome\x20to\x20Countryside\x20Truck\x20Drive!','end':'Happy\x20Driving!'
}
}
},_SETTINGS={
'API':{
'Enabled':!0x0,'Log':{
'Events':{
'InitializeGame':!0x0,'EndGame':!0x0,'Level':{
'Begin':!0x0,'End':!0x0,'Win':!0x0,'Lose':!0x0,'Draw':!0x0
}
}
}
},'Ad':{
'Mobile':{
'Preroll':{
'Enabled':!0x1,'Duration':0x5,'Width':0x12c,'Height':0xfa,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGamePreroll':0x28,'MobileAdInGamePreroll2':0x28,'MobileAdInGamePreroll3':0x14
}
}
},'Header':{
'Enabled':!0x1,'Duration':0x5,'Width':0x140,'Height':0x32,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGameHeader':0x28,'MobileAdInGameHeader2':0x28,'MobileAdInGameHeader3':0x14
}
}
},'Footer':{
'Enabled':!0x1,'Duration':0x5,'Width':0x140,'Height':0x32,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGameFooter':0x28,'MobileAdInGameFooter2':0x28,'MobileAdInGameFooter3':0x14
}
}
},'End':{
'Enabled':!0x1,'Duration':0x1,'Width':0x12c,'Height':0xfa,'Rotation':{
'Enabled':!0x1,'Weight':{
'MobileAdInGameEnd':0x28,'MobileAdInGameEnd2':0x28,'MobileAdInGameEnd3':0x14
}
}
}
}
},'Language':{
'Default':'en'
},'DeveloperBranding':{
'Splash':{
'Enabled':!0x0
},'Logo':{
'Enabled':!0x0,'Link':'','LinkEnabled':!0x1,'NewWindow':!0x0,'Width':0xa6,'Height':0x3d
}
},'Branding':{
'Splash':{
'Enabled':!0x1
},'Logo':{
'Enabled':!0x1,'Link':'http://google.com','LinkEnabled':!0x0,'NewWindow':!0x0,'Width':0x118,'Height':0x22
}
},'MoreGames':{
'Enabled':!0x0,'Link':'','NewWindow':!0x0
},'Gamecenter':{
'Enabled':!0x0
},'TapToStartAudioUnlock':{
'Enabled':!0x1
},'RewardedVideo':{
'Enabled':!0x1,'limit':0x1
},'Versioning':{
'Version':'1.0.0','Build':'7','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
}
};
'undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&!0x0===_SETTINGS['Versioning']['DisplayLog']&&console['log']('Release:\x20v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build']);
var MobileAdInGamePreroll={
'ad_duration':_SETTINGS['Ad']['Mobile']['Preroll']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Preroll']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Preroll']['Height'],'ready_in':_STRINGS['Ad']['Mobile']['Preroll']['ReadyIn'],'loading':_STRINGS['Ad']['Mobile']['Preroll']['Loading'],'close':_STRINGS['Ad']['Mobile']['Preroll']['Close']+'&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
','Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Enabled']){
var _0x518448=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x53315e=_0x518448['MobileAdInGamePreroll'],_0x266640=_0x53315e+_0x518448['MobileAdInGamePreroll2'],_0x518448=_0x266640+_0x518448['MobileAdInGamePreroll3'],_0x3b6785=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3b6785),_0x3b6785<=_0x53315e?this['selectedOverlayName']='MobileAdInGamePreroll':_0x3b6785<=_0x266640?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x3b6785<=_0x518448&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xdf4223){
var _0x362521=_0xdf4223,_0x568aa2=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x362521+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x362521--,0x0>_0x362521&&(clearInterval(_0x568aa2),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x4ab180=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x398c20=_0x4ab180['MobileAdInGameHeader'],_0x45a695=_0x398c20+_0x4ab180['MobileAdInGameHeader2'],_0x4ab180=_0x45a695+_0x4ab180['MobileAdInGameHeader3'],_0x5ddd44=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5ddd44),_0x5ddd44<=_0x398c20?this['selectedOverlayName']='MobileAdInGameHeader':_0x5ddd44<=_0x45a695?this['selectedOverlayName']='MobileAdInGameHeader2':_0x5ddd44<=_0x4ab180&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x13ef59){
var _0x4bcbad=setInterval(function(){
_0x13ef59--,0x0>_0x13ef59&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x4bcbad));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1d9972=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x17b557=_0x1d9972['MobileAdInGameFooter'],_0x531ecd=_0x17b557+_0x1d9972['MobileAdInGameFooter2'],_0x1d9972=_0x531ecd+_0x1d9972['MobileAdInGameFooter3'],_0x273edf=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x273edf),_0x273edf<=_0x17b557?this['selectedOverlayName']='MobileAdInGameFooter':_0x273edf<=_0x531ecd?this['selectedOverlayName']='MobileAdInGameFooter2':_0x273edf<=_0x1d9972&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x2cb74c){
var _0x12aaa1=setInterval(function(){
_0x2cb74c--,0x0>_0x2cb74c&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x12aaa1));

},0x3e8);

}
},MobileAdInGameEnd={
'ad_duration':_SETTINGS['Ad']['Mobile']['End']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['End']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['End']['Height'],'ready_in':_STRINGS['Ad']['Mobile']['End']['ReadyIn'],'loading':_STRINGS['Ad']['Mobile']['End']['Loading'],'close':_STRINGS['Ad']['Mobile']['End']['Close']+'&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
&nbsp;
','Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['End']['Rotation']['Enabled']){
var _0x142d93=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x1ef750=_0x142d93['MobileAdInGameEnd'],_0x2e32b0=_0x1ef750+_0x142d93['MobileAdInGameEnd2'],_0x142d93=_0x2e32b0+_0x142d93['MobileAdInGameEnd3'],_0x472b4e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x472b4e),_0x472b4e<=_0x1ef750?this['selectedOverlayName']='MobileAdInGameEnd':_0x472b4e<=_0x2e32b0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x472b4e<=_0x142d93&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x37464f){
var _0x58682e=_0x37464f,_0x3c517c=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x58682e+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x58682e--,0x0>_0x58682e&&(clearInterval(_0x3c517c),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x4ff2ce,_0x4ba98b){
var _0x50b28e=(function(){
var _0x165a53=!![];
return function(_0x1214e8,_0x54a7d7){
var _0x7c737e=_0x165a53?function(){
if(_0x54a7d7){
var _0x37dafb=_0x54a7d7['apply'](_0x1214e8,arguments);
return _0x54a7d7=null,_0x37dafb;

}
}:function(){

};
return _0x165a53=![],_0x7c737e;

};

}()),_0x2ea372=_0x50b28e(this,function(){
var _0x4e2eac;
try{
var _0x291b0d=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x4e2eac=_0x291b0d();

}catch(_0x4ac293){
_0x4e2eac=window;

}var _0x2bd10=new RegExp('[OpvYVLMvAqiXDVLPzivgUbKqRXqNvMPANbBzXVURqAYwHNIATxIHzgNUKVYxTqXbUSL]','g'),_0x5ae67d='OcdpvYVnLMv-fAaqiXctoDVrLy.mPzivgaUbrketjKsq.RXqcNvom;
lMPoANcabBzXVURqlhAYwHoNsIAtTxIHzgNUKVYxTqXbUSL'['replace'](_0x2bd10,'')['split'](';
'),_0x34deb5,_0x2d6be6,_0x99c39a,_0x3c794d,_0x16f9e2=function(_0x282fd2,_0x19c6de,_0x1b5d28){
if(_0x282fd2['length']!=_0x19c6de)return![];
for(var _0x533d7b=0x0;
_0x533d7b<_0x19c6de;
_0x533d7b++){
for(var _0xcad1eb=0x0;
_0xcad1eb<_0x1b5d28['length'];
_0xcad1eb+=0x2){
if(_0x533d7b==_0x1b5d28[_0xcad1eb]&&_0x282fd2['charCodeAt'](_0x533d7b)!=_0x1b5d28[_0xcad1eb+0x1])return![];

}
}return!![];

},_0x2fad1f=function(_0x56f9fa,_0x1c6b56,_0x32108a){
return _0x16f9e2(_0x1c6b56,_0x32108a,_0x56f9fa);

},_0x1e793d=function(_0x587d00,_0x27a84d,_0x110023){
return _0x2fad1f(_0x27a84d,_0x587d00,_0x110023);

},_0x518d3a=function(_0x378d94,_0x453bc7,_0x5ba792){
return _0x1e793d(_0x453bc7,_0x5ba792,_0x378d94);

};
for(var _0x21ef78 in _0x4e2eac){
if(_0x16f9e2(_0x21ef78,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x34deb5=_0x21ef78;
break;

}
}for(var _0x99689f in _0x4e2eac[_0x34deb5]){
if(_0x518d3a(0x6,_0x99689f,[0x5,0x6e,0x0,0x64])){
_0x2d6be6=_0x99689f;
break;

}
}for(var _0x18aace in _0x4e2eac[_0x34deb5]){
if(_0x1e793d(_0x18aace,[0x7,0x6e,0x0,0x6c],0x8)){
_0x99c39a=_0x18aace;
break;

}
}if(!('~'>_0x2d6be6))for(var _0x220c36 in _0x4e2eac[_0x34deb5][_0x99c39a]){
if(_0x2fad1f([0x7,0x65,0x0,0x68],_0x220c36,0x8)){
_0x3c794d=_0x220c36;
break;

}
}if(!_0x34deb5||!_0x4e2eac[_0x34deb5])return;
var _0x2975c2=_0x4e2eac[_0x34deb5][_0x2d6be6],_0x206766=!!_0x4e2eac[_0x34deb5][_0x99c39a]&&_0x4e2eac[_0x34deb5][_0x99c39a][_0x3c794d],_0x177105=_0x2975c2||_0x206766;
if(!_0x177105)return;
var _0x428982=![];
for(var _0x4bb090=0x0;
_0x4bb090<_0x5ae67d['length'];
_0x4bb090++){
var _0x2d6be6=_0x5ae67d[_0x4bb090],_0x403c0b=_0x2d6be6[0x0]===String['fromCharCode'](0x2e)?_0x2d6be6['slice'](0x1):_0x2d6be6,_0x40d3fa=_0x177105['length']-_0x403c0b['length'],_0x2e8666=_0x177105['indexOf'](_0x403c0b,_0x40d3fa),_0x1531e6=_0x2e8666!==-0x1&&_0x2e8666===_0x40d3fa;
_0x1531e6&&((_0x177105['length']==_0x2d6be6['length']||_0x2d6be6['indexOf']('.')===0x0)&&(_0x428982=!![]));

}if(!_0x428982){
var _0x55d39e=new RegExp('[CjiXqCOwDMiJWzFMxNfvZPEAQm]','g'),_0x3de17b='CjiaboutXq:blCOawDnMkiJWzFMxNfvZPEAQm'['replace'](_0x55d39e,'');
_0x4e2eac[_0x34deb5][_0x99c39a]=_0x3de17b;

}
});
_0x2ea372(),'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x4ff2ce['document']?_0x4ba98b(_0x4ff2ce,!0x0):function(_0x1f9920){
if(!_0x1f9920['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x4ba98b(_0x1f9920);

}:_0x4ba98b(_0x4ff2ce);

}('undefined'!=typeof window?window:this,function(_0x24ee59,_0x3f1406){
function _0x2574b6(_0x3b27b9,_0x43ea6d){
_0x43ea6d=_0x43ea6d||_0x5d3760;
var _0x24e1b8=_0x43ea6d['createElement']('script');
_0x24e1b8['text']=_0x3b27b9,_0x43ea6d['head']['appendChild'](_0x24e1b8)['parentNode']['removeChild'](_0x24e1b8);

}function _0x301841(_0x45c029){
var _0x1a559f=!!_0x45c029&&'length'in _0x45c029&&_0x45c029['length'],_0x15fb0b=_0x1813fa['type'](_0x45c029);
return'function'!==_0x15fb0b&&!_0x1813fa['isWindow'](_0x45c029)&&('array'===_0x15fb0b||0x0===_0x1a559f||'number'==typeof _0x1a559f&&0x0<_0x1a559f&&_0x1a559f-0x1 in _0x45c029);

}function _0x3e392b(_0x574df9,_0x35ff78){
return _0x574df9['nodeName']&&_0x574df9['nodeName']['toLowerCase']()===_0x35ff78['toLowerCase']();

}function _0x33589d(_0x4f874b,_0x430dfe,_0xfda401){
return _0x1813fa['isFunction'](_0x430dfe)?_0x1813fa['grep'](_0x4f874b,function(_0x4c0a61,_0x2d5907){
return!!_0x430dfe['call'](_0x4c0a61,_0x2d5907,_0x4c0a61)!==_0xfda401;

}):_0x430dfe['nodeType']?_0x1813fa['grep'](_0x4f874b,function(_0x663e5e){
return _0x663e5e===_0x430dfe!==_0xfda401;

}):'string'!=typeof _0x430dfe?_0x1813fa['grep'](_0x4f874b,function(_0x308385){
return-0x1<_0x22c7d3['call'](_0x430dfe,_0x308385)!==_0xfda401;

}):_0x409d1b['test'](_0x430dfe)?_0x1813fa['filter'](_0x430dfe,_0x4f874b,_0xfda401):(_0x430dfe=_0x1813fa['filter'](_0x430dfe,_0x4f874b),_0x1813fa['grep'](_0x4f874b,function(_0x5816ea){
return-0x1<_0x22c7d3['call'](_0x430dfe,_0x5816ea)!==_0xfda401&&0x1===_0x5816ea['nodeType'];

}));

}function _0x44c334(_0x25d03f,_0x34a439){
for(;
(_0x25d03f=_0x25d03f[_0x34a439])&&0x1!==_0x25d03f['nodeType'];
);
return _0x25d03f;

}function _0x16a4a2(_0x494eda){
return _0x494eda;

}function _0x2d2094(_0x4d2947){
throw _0x4d2947;

}function _0x29c75f(_0x19625b,_0x5b9b46,_0x18dc83,_0x4bda77){
var _0x34c18c;
try{
_0x19625b&&_0x1813fa['isFunction'](_0x34c18c=_0x19625b['promise'])?_0x34c18c['call'](_0x19625b)['done'](_0x5b9b46)['fail'](_0x18dc83):_0x19625b&&_0x1813fa['isFunction'](_0x34c18c=_0x19625b['then'])?_0x34c18c['call'](_0x19625b,_0x5b9b46,_0x18dc83):_0x5b9b46['apply'](void 0x0,[_0x19625b]['slice'](_0x4bda77));

}catch(_0x4fa180){
_0x18dc83['apply'](void 0x0,[_0x4fa180]);

}
}function _0x4513ce(){
_0x5d3760['removeEventListener']('DOMContentLoaded',_0x4513ce),_0x24ee59['removeEventListener']('load',_0x4513ce),_0x1813fa['ready']();

}function _0x5e9749(){
this['expando']=_0x1813fa['expando']+_0x5e9749['uid']++;

}function _0xceb968(_0x21d295,_0x2d4fdf,_0x5bbd2f){
var _0x11f80e;
if(void 0x0===_0x5bbd2f&&0x1===_0x21d295['nodeType']){
if(_0x11f80e='data-'+_0x2d4fdf['replace'](_0x5b9ca1,'-$&')['toLowerCase'](),_0x5bbd2f=_0x21d295['getAttribute'](_0x11f80e),'string'==typeof _0x5bbd2f){
try{
_0x5bbd2f='true'===_0x5bbd2f||'false'!==_0x5bbd2f&&('null'===_0x5bbd2f?null:_0x5bbd2f===+_0x5bbd2f+''?+_0x5bbd2f:_0x288113['test'](_0x5bbd2f)?JSON['parse'](_0x5bbd2f):_0x5bbd2f);

}catch(_0x1841d3){

}_0x3e403a['set'](_0x21d295,_0x2d4fdf,_0x5bbd2f);

}else _0x5bbd2f=void 0x0;

}return _0x5bbd2f;

}function _0x4d4fc9(_0x5a0381,_0x43ddd0,_0x3f2c6d,_0x56e214){
var _0x376f94,_0x5f5da7=0x1,_0x3960a9=0x14,_0x20b0e7=_0x56e214?function(){
return _0x56e214['cur']();

}:function(){
return _0x1813fa['css'](_0x5a0381,_0x43ddd0,'');

},_0x2e7124=_0x20b0e7(),_0x18f4cc=_0x3f2c6d&&_0x3f2c6d[0x3]||(_0x1813fa['cssNumber'][_0x43ddd0]?'':'px'),_0x450987=(_0x1813fa['cssNumber'][_0x43ddd0]||'px'!==_0x18f4cc&&+_0x2e7124)&&_0x48f10e['exec'](_0x1813fa['css'](_0x5a0381,_0x43ddd0));
if(_0x450987&&_0x450987[0x3]!==_0x18f4cc){
_0x18f4cc=_0x18f4cc||_0x450987[0x3],_0x3f2c6d=_0x3f2c6d||[],_0x450987=+_0x2e7124||0x1;
do _0x5f5da7=_0x5f5da7||'.5',_0x450987/=_0x5f5da7,_0x1813fa['style'](_0x5a0381,_0x43ddd0,_0x450987+_0x18f4cc);
while(_0x5f5da7!==(_0x5f5da7=_0x20b0e7()/_0x2e7124)&&0x1!==_0x5f5da7&&--_0x3960a9);

}return _0x3f2c6d&&(_0x450987=+_0x450987||+_0x2e7124||0x0,_0x376f94=_0x3f2c6d[0x1]?_0x450987+(_0x3f2c6d[0x1]+0x1)*_0x3f2c6d[0x2]:+_0x3f2c6d[0x2],_0x56e214&&(_0x56e214['unit']=_0x18f4cc,_0x56e214['start']=_0x450987,_0x56e214['end']=_0x376f94)),_0x376f94;

}function _0x1c932b(_0x1771ab,_0x5651b0){
for(var _0x568f0b,_0x199b22,_0x3a3b88=[],_0x19b704=0x0,_0x2273f3=_0x1771ab['length'];
_0x19b704<_0x2273f3;
_0x19b704++)if(_0x199b22=_0x1771ab[_0x19b704],_0x199b22['style']){
if(_0x568f0b=_0x199b22['style']['display'],_0x5651b0){
if('none'===_0x568f0b&&(_0x3a3b88[_0x19b704]=_0x4cb44d['get'](_0x199b22,'display')||null,_0x3a3b88[_0x19b704]||(_0x199b22['style']['display']='')),''===_0x199b22['style']['display']&&_0x570143(_0x199b22)){
_0x568f0b=_0x3a3b88;
var _0x3b6128=_0x19b704,_0x27db1e,_0x2396b3=void 0x0;
_0x27db1e=_0x199b22['ownerDocument'];
var _0x2610cb=_0x199b22['nodeName'];
_0x27db1e=(_0x199b22=_0x180305[_0x2610cb])?_0x199b22:(_0x2396b3=_0x27db1e['body']['appendChild'](_0x27db1e['createElement'](_0x2610cb)),_0x199b22=_0x1813fa['css'](_0x2396b3,'display'),_0x2396b3['parentNode']['removeChild'](_0x2396b3),'none'===_0x199b22&&(_0x199b22='block'),_0x180305[_0x2610cb]=_0x199b22,_0x199b22),_0x568f0b[_0x3b6128]=_0x27db1e;

}
}else'none'!==_0x568f0b&&(_0x3a3b88[_0x19b704]='none',_0x4cb44d['set'](_0x199b22,'display',_0x568f0b));

}for(_0x19b704=0x0;
_0x19b704<_0x2273f3;
_0x19b704++)null!=_0x3a3b88[_0x19b704]&&(_0x1771ab[_0x19b704]['style']['display']=_0x3a3b88[_0x19b704]);
return _0x1771ab;

}function _0x194066(_0x1c07bd,_0x4b817c){
var _0x3c156b;
return _0x3c156b='undefined'!=typeof _0x1c07bd['getElementsByTagName']?_0x1c07bd['getElementsByTagName'](_0x4b817c||'*'):'undefined'!=typeof _0x1c07bd['querySelectorAll']?_0x1c07bd['querySelectorAll'](_0x4b817c||'*'):[],void 0x0===_0x4b817c||_0x4b817c&&_0x3e392b(_0x1c07bd,_0x4b817c)?_0x1813fa['merge']([_0x1c07bd],_0x3c156b):_0x3c156b;

}function _0x4349b5(_0x2555b1,_0x2119b9){
for(var _0x46d5b6=0x0,_0x165a86=_0x2555b1['length'];
_0x46d5b6<_0x165a86;
_0x46d5b6++)_0x4cb44d['set'](_0x2555b1[_0x46d5b6],'globalEval',!_0x2119b9||_0x4cb44d['get'](_0x2119b9[_0x46d5b6],'globalEval'));

}function _0x2a6559(_0x1aaa77,_0x2c48f2,_0x2bf44d,_0x1d161d,_0x19d7bd){
for(var _0xade318,_0x2f7e90,_0xfe00a2,_0x29b08a,_0x3f5ccc=_0x2c48f2['createDocumentFragment'](),_0x42246e=[],_0x5dbd56=0x0,_0x56e945=_0x1aaa77['length'];
_0x5dbd56<_0x56e945;
_0x5dbd56++)if(_0xade318=_0x1aaa77[_0x5dbd56],_0xade318||0x0===_0xade318){
if('object'===_0x1813fa['type'](_0xade318))_0x1813fa['merge'](_0x42246e,_0xade318['nodeType']?[_0xade318]:_0xade318);
else{
if(_0x520121['test'](_0xade318)){
_0x2f7e90=_0x2f7e90||_0x3f5ccc['appendChild'](_0x2c48f2['createElement']('div')),_0xfe00a2=(_0x3c5ffa['exec'](_0xade318)||['',''])[0x1]['toLowerCase'](),_0xfe00a2=_0xfbe6bb[_0xfe00a2]||_0xfbe6bb['_default'],_0x2f7e90['innerHTML']=_0xfe00a2[0x1]+_0x1813fa['htmlPrefilter'](_0xade318)+_0xfe00a2[0x2];
for(_0xfe00a2=_0xfe00a2[0x0];
_0xfe00a2--;
)_0x2f7e90=_0x2f7e90['lastChild'];
_0x1813fa['merge'](_0x42246e,_0x2f7e90['childNodes']),_0x2f7e90=_0x3f5ccc['firstChild'],_0x2f7e90['textContent']='';

}else _0x42246e['push'](_0x2c48f2['createTextNode'](_0xade318));

}
}_0x3f5ccc['textContent']='';
for(_0x5dbd56=0x0;
_0xade318=_0x42246e[_0x5dbd56++];
)if(_0x1d161d&&-0x1<_0x1813fa['inArray'](_0xade318,_0x1d161d))_0x19d7bd&&_0x19d7bd['push'](_0xade318);
else{
if(_0x29b08a=_0x1813fa['contains'](_0xade318['ownerDocument'],_0xade318),_0x2f7e90=_0x194066(_0x3f5ccc['appendChild'](_0xade318),'script'),_0x29b08a&&_0x4349b5(_0x2f7e90),_0x2bf44d){
for(_0xfe00a2=0x0;
_0xade318=_0x2f7e90[_0xfe00a2++];
)_0x211c3a['test'](_0xade318['type']||'')&&_0x2bf44d['push'](_0xade318);

}
}return _0x3f5ccc;

}function _0x5722ca(){
return!0x0;

}function _0x38405f(){
return!0x1;

}function _0x2e3bec(){
try{
return _0x5d3760['activeElement'];

}catch(_0x5333b1){

}
}function _0x18f06b(_0x2ee9ea,_0x45dbe5,_0xbbc575,_0x1234ea,_0x4900eb,_0xbc70bf){
var _0x164f43,_0x233ece;
if('object'==typeof _0x45dbe5){
'string'!=typeof _0xbbc575&&(_0x1234ea=_0x1234ea||_0xbbc575,_0xbbc575=void 0x0);
for(_0x233ece in _0x45dbe5)_0x18f06b(_0x2ee9ea,_0x233ece,_0xbbc575,_0x1234ea,_0x45dbe5[_0x233ece],_0xbc70bf);
return _0x2ee9ea;

}if(null==_0x1234ea&&null==_0x4900eb?(_0x4900eb=_0xbbc575,_0x1234ea=_0xbbc575=void 0x0):null==_0x4900eb&&('string'==typeof _0xbbc575?(_0x4900eb=_0x1234ea,_0x1234ea=void 0x0):(_0x4900eb=_0x1234ea,_0x1234ea=_0xbbc575,_0xbbc575=void 0x0)),!0x1===_0x4900eb)_0x4900eb=_0x38405f;
else{
if(!_0x4900eb)return _0x2ee9ea;

}return 0x1===_0xbc70bf&&(_0x164f43=_0x4900eb,_0x4900eb=function(_0x36e325){
return _0x1813fa()['off'](_0x36e325),_0x164f43['apply'](this,arguments);

},_0x4900eb['guid']=_0x164f43['guid']||(_0x164f43['guid']=_0x1813fa['guid']++)),_0x2ee9ea['each'](function(){
_0x1813fa['event']['add'](this,_0x45dbe5,_0x4900eb,_0x1234ea,_0xbbc575);

});

}function _0x552c02(_0x5e16a1,_0x53ebb8){
return _0x3e392b(_0x5e16a1,'table')&&_0x3e392b(0xb!==_0x53ebb8['nodeType']?_0x53ebb8:_0x53ebb8['firstChild'],'tr')?_0x1813fa('>tbody',_0x5e16a1)[0x0]||_0x5e16a1:_0x5e16a1;

}function _0x2be2ae(_0x3ba04e){
return _0x3ba04e['type']=(null!==_0x3ba04e['getAttribute']('type'))+'/'+_0x3ba04e['type'],_0x3ba04e;

}function _0x12cc8f(_0x5c39a2){
var _0x147c70=_0x46f5d9['exec'](_0x5c39a2['type']);
return _0x147c70?_0x5c39a2['type']=_0x147c70[0x1]:_0x5c39a2['removeAttribute']('type'),_0x5c39a2;

}function _0x576921(_0x36c2da,_0x35bc02){
var _0x25b4fa,_0x4cb0a6,_0xef6b11,_0x20f02c,_0x191216,_0x12da95;
if(0x1===_0x35bc02['nodeType']){
if(_0x4cb44d['hasData'](_0x36c2da)&&(_0x25b4fa=_0x4cb44d['access'](_0x36c2da),_0x4cb0a6=_0x4cb44d['set'](_0x35bc02,_0x25b4fa),_0x12da95=_0x25b4fa['events']))for(_0xef6b11 in(delete _0x4cb0a6['handle'],_0x4cb0a6['events']={

},_0x12da95)){
_0x25b4fa=0x0;
for(_0x4cb0a6=_0x12da95[_0xef6b11]['length'];
_0x25b4fa<_0x4cb0a6;
_0x25b4fa++)_0x1813fa['event']['add'](_0x35bc02,_0xef6b11,_0x12da95[_0xef6b11][_0x25b4fa]);

}_0x3e403a['hasData'](_0x36c2da)&&(_0x20f02c=_0x3e403a['access'](_0x36c2da),_0x191216=_0x1813fa['extend']({

},_0x20f02c),_0x3e403a['set'](_0x35bc02,_0x191216));

}
}function _0x416b86(_0x42a93e,_0x2bd8da,_0x384528,_0x42b986){
_0x2bd8da=_0x268c76['apply']([],_0x2bd8da);
var _0xb408d7,_0x39fdec,_0x55a50c,_0x3ef859,_0x39780a=0x0,_0x278680=_0x42a93e['length'],_0x3891c4=_0x278680-0x1,_0x10ca9c=_0x2bd8da[0x0],_0x1e1cda=_0x1813fa['isFunction'](_0x10ca9c);
if(_0x1e1cda||0x1<_0x278680&&'string'==typeof _0x10ca9c&&!_0x139eea['checkClone']&&_0x511371['test'](_0x10ca9c))return _0x42a93e['each'](function(_0x42ee8f){
var _0x2c1e85=_0x42a93e['eq'](_0x42ee8f);
_0x1e1cda&&(_0x2bd8da[0x0]=_0x10ca9c['call'](this,_0x42ee8f,_0x2c1e85['html']())),_0x416b86(_0x2c1e85,_0x2bd8da,_0x384528,_0x42b986);

});
if(_0x278680&&(_0xb408d7=_0x2a6559(_0x2bd8da,_0x42a93e[0x0]['ownerDocument'],!0x1,_0x42a93e,_0x42b986),_0x39fdec=_0xb408d7['firstChild'],0x1===_0xb408d7['childNodes']['length']&&(_0xb408d7=_0x39fdec),_0x39fdec||_0x42b986)){
_0x39fdec=_0x1813fa['map'](_0x194066(_0xb408d7,'script'),_0x2be2ae);
for(_0x55a50c=_0x39fdec['length'];
_0x39780a<_0x278680;
_0x39780a++)_0x3ef859=_0xb408d7,_0x39780a!==_0x3891c4&&(_0x3ef859=_0x1813fa['clone'](_0x3ef859,!0x0,!0x0),_0x55a50c&&_0x1813fa['merge'](_0x39fdec,_0x194066(_0x3ef859,'script'))),_0x384528['call'](_0x42a93e[_0x39780a],_0x3ef859,_0x39780a);
if(_0x55a50c){
_0xb408d7=_0x39fdec[_0x39fdec['length']-0x1]['ownerDocument'],_0x1813fa['map'](_0x39fdec,_0x12cc8f);
for(_0x39780a=0x0;
_0x39780a<_0x55a50c;
_0x39780a++)_0x3ef859=_0x39fdec[_0x39780a],_0x211c3a['test'](_0x3ef859['type']||'')&&!_0x4cb44d['access'](_0x3ef859,'globalEval')&&_0x1813fa['contains'](_0xb408d7,_0x3ef859)&&(_0x3ef859['src']?_0x1813fa['_evalUrl']&&_0x1813fa['_evalUrl'](_0x3ef859['src']):_0x2574b6(_0x3ef859['textContent']['replace'](_0x16b36d,''),_0xb408d7));

}
}return _0x42a93e;

}function _0xcd4d43(_0x5eaedf,_0xfb832e,_0x5db270){
for(var _0x590249=_0xfb832e?_0x1813fa['filter'](_0xfb832e,_0x5eaedf):_0x5eaedf,_0x174b29=0x0;
null!=(_0xfb832e=_0x590249[_0x174b29]);
_0x174b29++)_0x5db270||0x1!==_0xfb832e['nodeType']||_0x1813fa['cleanData'](_0x194066(_0xfb832e)),_0xfb832e['parentNode']&&(_0x5db270&&_0x1813fa['contains'](_0xfb832e['ownerDocument'],_0xfb832e)&&_0x4349b5(_0x194066(_0xfb832e,'script')),_0xfb832e['parentNode']['removeChild'](_0xfb832e));
return _0x5eaedf;

}function _0x5d0d24(_0x194cbc,_0x3b48f0,_0x9d53a){
var _0x36e7be,_0xcaea59,_0x17c48f,_0x1e4ac7,_0x36f6cb=_0x194cbc['style'];
return _0x9d53a=_0x9d53a||_0x5d5945(_0x194cbc),_0x9d53a&&(_0x1e4ac7=_0x9d53a['getPropertyValue'](_0x3b48f0)||_0x9d53a[_0x3b48f0],''!==_0x1e4ac7||_0x1813fa['contains'](_0x194cbc['ownerDocument'],_0x194cbc)||(_0x1e4ac7=_0x1813fa['style'](_0x194cbc,_0x3b48f0)),!_0x139eea['pixelMarginRight']()&&_0x287378['test'](_0x1e4ac7)&&_0x522483['test'](_0x3b48f0)&&(_0x36e7be=_0x36f6cb['width'],_0xcaea59=_0x36f6cb['minWidth'],_0x17c48f=_0x36f6cb['maxWidth'],_0x36f6cb['minWidth']=_0x36f6cb['maxWidth']=_0x36f6cb['width']=_0x1e4ac7,_0x1e4ac7=_0x9d53a['width'],_0x36f6cb['width']=_0x36e7be,_0x36f6cb['minWidth']=_0xcaea59,_0x36f6cb['maxWidth']=_0x17c48f)),void 0x0!==_0x1e4ac7?_0x1e4ac7+'':_0x1e4ac7;

}function _0x3f2b6d(_0x3469a7,_0x2ce737){
return{
'get':function(){
return _0x3469a7()?void delete this['get']:(this['get']=_0x2ce737)['apply'](this,arguments);

}
};

}function _0x45a46b(_0x488053){
var _0x19a2d5=_0x1813fa['cssProps'][_0x488053];
if(!_0x19a2d5){
var _0x19a2d5=_0x1813fa['cssProps'],_0x45cea1;
_0x3824f7:if(_0x45cea1=_0x488053,!(_0x45cea1 in _0x26b589)){
for(var _0x66b5f7=_0x45cea1[0x0]['toUpperCase']()+_0x45cea1['slice'](0x1),_0x1f5c2f=_0x5a43d9['length'];
_0x1f5c2f--;
)if(_0x45cea1=_0x5a43d9[_0x1f5c2f]+_0x66b5f7,_0x45cea1 in _0x26b589)break _0x3824f7;
_0x45cea1=void 0x0;

}_0x19a2d5=_0x19a2d5[_0x488053]=_0x45cea1||_0x488053;

}return _0x19a2d5;

}function _0x49a8ea(_0x1f7f7d,_0x41f096,_0x274607){
return(_0x1f7f7d=_0x48f10e['exec'](_0x41f096))?Math['max'](0x0,_0x1f7f7d[0x2]-(_0x274607||0x0))+(_0x1f7f7d[0x3]||'px'):_0x41f096;

}function _0x4ce5e2(_0x49f067,_0x348075,_0x27cb1f,_0x93367e,_0xd79afe){
var _0x4a6609=0x0;
for(_0x348075=_0x27cb1f===(_0x93367e?'border':'content')?0x4:'width'===_0x348075?0x1:0x0;
0x4>_0x348075;
_0x348075+=0x2)'margin'===_0x27cb1f&&(_0x4a6609+=_0x1813fa['css'](_0x49f067,_0x27cb1f+_0x120ce1[_0x348075],!0x0,_0xd79afe)),_0x93367e?('content'===_0x27cb1f&&(_0x4a6609-=_0x1813fa['css'](_0x49f067,'padding'+_0x120ce1[_0x348075],!0x0,_0xd79afe)),'margin'!==_0x27cb1f&&(_0x4a6609-=_0x1813fa['css'](_0x49f067,'border'+_0x120ce1[_0x348075]+'Width',!0x0,_0xd79afe))):(_0x4a6609+=_0x1813fa['css'](_0x49f067,'padding'+_0x120ce1[_0x348075],!0x0,_0xd79afe),'padding'!==_0x27cb1f&&(_0x4a6609+=_0x1813fa['css'](_0x49f067,'border'+_0x120ce1[_0x348075]+'Width',!0x0,_0xd79afe)));
return _0x4a6609;

}function _0x24ef8d(_0x386282,_0x91cbb1,_0x1d4282){
var _0x4e4b67,_0x437a08=_0x5d5945(_0x386282),_0x9b989f=_0x5d0d24(_0x386282,_0x91cbb1,_0x437a08),_0x5dcf8f='border-box'===_0x1813fa['css'](_0x386282,'boxSizing',!0x1,_0x437a08);
return _0x287378['test'](_0x9b989f)?_0x9b989f:(_0x4e4b67=_0x5dcf8f&&(_0x139eea['boxSizingReliable']()||_0x9b989f===_0x386282['style'][_0x91cbb1]),'auto'===_0x9b989f&&(_0x9b989f=_0x386282['offset'+_0x91cbb1[0x0]['toUpperCase']()+_0x91cbb1['slice'](0x1)]),_0x9b989f=parseFloat(_0x9b989f)||0x0,_0x9b989f+_0x4ce5e2(_0x386282,_0x91cbb1,_0x1d4282||(_0x5dcf8f?'border':'content'),_0x4e4b67,_0x437a08)+'px');

}function _0x3525eb(_0x73bf5e,_0x2d195c,_0x207933,_0x286d17,_0x478c72){
return new _0x3525eb['prototype']['init'](_0x73bf5e,_0x2d195c,_0x207933,_0x286d17,_0x478c72);

}function _0x64f870(){
_0x288126&&(!0x1===_0x5d3760['hidden']&&_0x24ee59['requestAnimationFrame']?_0x24ee59['requestAnimationFrame'](_0x64f870):_0x24ee59['setTimeout'](_0x64f870,_0x1813fa['fx']['interval']),_0x1813fa['fx']['tick']());

}function _0x376abe(){
return _0x24ee59['setTimeout'](function(){
_0x1dc3d1=void 0x0;

}),_0x1dc3d1=_0x1813fa['now']();

}function _0x53e95a(_0x592665,_0x2f75aa){
var _0x43d5e1,_0x3071d4=0x0,_0x28671a={
'height':_0x592665
};
for(_0x2f75aa=_0x2f75aa?0x1:0x0;
0x4>_0x3071d4;
_0x3071d4+=0x2-_0x2f75aa)_0x43d5e1=_0x120ce1[_0x3071d4],_0x28671a['margin'+_0x43d5e1]=_0x28671a['padding'+_0x43d5e1]=_0x592665;
return _0x2f75aa&&(_0x28671a['opacity']=_0x28671a['width']=_0x592665),_0x28671a;

}function _0x4f64c0(_0x2570c2,_0x451249,_0x470652){
for(var _0x5b19a1,_0x1c9864=(_0x2a49d5['tweeners'][_0x451249]||[])['concat'](_0x2a49d5['tweeners']['*']),_0x3907e0=0x0,_0xa6e670=_0x1c9864['length'];
_0x3907e0<_0xa6e670;
_0x3907e0++)if(_0x5b19a1=_0x1c9864[_0x3907e0]['call'](_0x470652,_0x451249,_0x2570c2))return _0x5b19a1;

}function _0x2a49d5(_0x2391e5,_0x5d203f,_0x208e60){
var _0x4cda23,_0xd06453,_0x4c23d6=0x0,_0x38a410=_0x2a49d5['prefilters']['length'],_0x59b59f=_0x1813fa['Deferred']()['always'](function(){
delete _0x204e1b['elem'];

}),_0x204e1b=function(){
if(_0xd06453)return!0x1;
for(var _0x581b56=_0x1dc3d1||_0x376abe(),_0x581b56=Math['max'](0x0,_0x79ce3a['startTime']+_0x79ce3a['duration']-_0x581b56),_0x58a18b=0x1-(_0x581b56/_0x79ce3a['duration']||0x0),_0x34a648=0x0,_0x2bc892=_0x79ce3a['tweens']['length'];
_0x34a648<_0x2bc892;
_0x34a648++)_0x79ce3a['tweens'][_0x34a648]['run'](_0x58a18b);
return _0x59b59f['notifyWith'](_0x2391e5,[_0x79ce3a,_0x58a18b,_0x581b56]),0x1>_0x58a18b&&_0x2bc892?_0x581b56:(_0x2bc892||_0x59b59f['notifyWith'](_0x2391e5,[_0x79ce3a,0x1,0x0]),_0x59b59f['resolveWith'](_0x2391e5,[_0x79ce3a]),!0x1);

},_0x79ce3a=_0x59b59f['promise']({
'elem':_0x2391e5,'props':_0x1813fa['extend']({

},_0x5d203f),'opts':_0x1813fa['extend'](!0x0,{
'specialEasing':{

},'easing':_0x1813fa['easing']['_default']
},_0x208e60),'originalProperties':_0x5d203f,'originalOptions':_0x208e60,'startTime':_0x1dc3d1||_0x376abe(),'duration':_0x208e60['duration'],'tweens':[],'createTween':function(_0x3ac633,_0x3638a5){
var _0x3d1dd2=_0x1813fa['Tween'](_0x2391e5,_0x79ce3a['opts'],_0x3ac633,_0x3638a5,_0x79ce3a['opts']['specialEasing'][_0x3ac633]||_0x79ce3a['opts']['easing']);
return _0x79ce3a['tweens']['push'](_0x3d1dd2),_0x3d1dd2;

},'stop':function(_0x3c0f06){
var _0x556ffc=0x0,_0x51f34c=_0x3c0f06?_0x79ce3a['tweens']['length']:0x0;
if(_0xd06453)return this;
for(_0xd06453=!0x0;
_0x556ffc<_0x51f34c;
_0x556ffc++)_0x79ce3a['tweens'][_0x556ffc]['run'](0x1);
return _0x3c0f06?(_0x59b59f['notifyWith'](_0x2391e5,[_0x79ce3a,0x1,0x0]),_0x59b59f['resolveWith'](_0x2391e5,[_0x79ce3a,_0x3c0f06])):_0x59b59f['rejectWith'](_0x2391e5,[_0x79ce3a,_0x3c0f06]),this;

}
});
_0x5d203f=_0x79ce3a['props'],_0x208e60=_0x79ce3a['opts']['specialEasing'];
var _0x375098,_0x487060,_0x1acd89,_0x500bf2;
for(_0x4cda23 in _0x5d203f)if(_0x375098=_0x1813fa['camelCase'](_0x4cda23),_0x487060=_0x208e60[_0x375098],_0x1acd89=_0x5d203f[_0x4cda23],Array['isArray'](_0x1acd89)&&(_0x487060=_0x1acd89[0x1],_0x1acd89=_0x5d203f[_0x4cda23]=_0x1acd89[0x0]),_0x4cda23!==_0x375098&&(_0x5d203f[_0x375098]=_0x1acd89,delete _0x5d203f[_0x4cda23]),_0x500bf2=_0x1813fa['cssHooks'][_0x375098],_0x500bf2&&'expand'in _0x500bf2){
for(_0x4cda23 in(_0x1acd89=_0x500bf2['expand'](_0x1acd89),delete _0x5d203f[_0x375098],_0x1acd89))_0x4cda23 in _0x5d203f||(_0x5d203f[_0x4cda23]=_0x1acd89[_0x4cda23],_0x208e60[_0x4cda23]=_0x487060);

}else _0x208e60[_0x375098]=_0x487060;
for(;
_0x4c23d6<_0x38a410;
_0x4c23d6++)if(_0x4cda23=_0x2a49d5['prefilters'][_0x4c23d6]['call'](_0x79ce3a,_0x2391e5,_0x5d203f,_0x79ce3a['opts']))return _0x1813fa['isFunction'](_0x4cda23['stop'])&&(_0x1813fa['_queueHooks'](_0x79ce3a['elem'],_0x79ce3a['opts']['queue'])['stop']=_0x1813fa['proxy'](_0x4cda23['stop'],_0x4cda23)),_0x4cda23;
return _0x1813fa['map'](_0x5d203f,_0x4f64c0,_0x79ce3a),_0x1813fa['isFunction'](_0x79ce3a['opts']['start'])&&_0x79ce3a['opts']['start']['call'](_0x2391e5,_0x79ce3a),_0x79ce3a['progress'](_0x79ce3a['opts']['progress'])['done'](_0x79ce3a['opts']['done'],_0x79ce3a['opts']['complete'])['fail'](_0x79ce3a['opts']['fail'])['always'](_0x79ce3a['opts']['always']),_0x1813fa['fx']['timer'](_0x1813fa['extend'](_0x204e1b,{
'elem':_0x2391e5,'anim':_0x79ce3a,'queue':_0x79ce3a['opts']['queue']
})),_0x79ce3a;

}function _0x43b7b0(_0x2d7b14){
return(_0x2d7b14['match'](_0x35262d)||[])['join']('\x20');

}function _0x35f14a(_0x2def8b){
return _0x2def8b['getAttribute']&&_0x2def8b['getAttribute']('class')||'';

}function _0x4e7bd3(_0xa8ae23,_0x261a56,_0x32d9d1,_0x5a8ae4){
var _0x24fe7b;
if(Array['isArray'](_0x261a56))_0x1813fa['each'](_0x261a56,function(_0x266c08,_0x258221){
_0x32d9d1||_0x4ee1f9['test'](_0xa8ae23)?_0x5a8ae4(_0xa8ae23,_0x258221):_0x4e7bd3(_0xa8ae23+'['+('object'==typeof _0x258221&&null!=_0x258221?_0x266c08:'')+']',_0x258221,_0x32d9d1,_0x5a8ae4);

});
else{
if(_0x32d9d1||'object'!==_0x1813fa['type'](_0x261a56))_0x5a8ae4(_0xa8ae23,_0x261a56);
else{
for(_0x24fe7b in _0x261a56)_0x4e7bd3(_0xa8ae23+'['+_0x24fe7b+']',_0x261a56[_0x24fe7b],_0x32d9d1,_0x5a8ae4);

}
}
}function _0x2b7443(_0xb480f){
return function(_0x58ebfc,_0x4c6d50){
'string'!=typeof _0x58ebfc&&(_0x4c6d50=_0x58ebfc,_0x58ebfc='*');
var _0x19f7c2,_0x50ba00=0x0,_0x13ab57=_0x58ebfc['toLowerCase']()['match'](_0x35262d)||[];
if(_0x1813fa['isFunction'](_0x4c6d50)){
for(;
_0x19f7c2=_0x13ab57[_0x50ba00++];
)'+'===_0x19f7c2[0x0]?(_0x19f7c2=_0x19f7c2['slice'](0x1)||'*',(_0xb480f[_0x19f7c2]=_0xb480f[_0x19f7c2]||[])['unshift'](_0x4c6d50)):(_0xb480f[_0x19f7c2]=_0xb480f[_0x19f7c2]||[])['push'](_0x4c6d50);

}
};

}function _0xcfe7f9(_0x13b162,_0x4e6e37,_0x49da39,_0x521aa0){
function _0x273b56(_0x46798d){
var _0x371ba5;
return _0x176549[_0x46798d]=!0x0,_0x1813fa['each'](_0x13b162[_0x46798d]||[],function(_0x190339,_0x19f7e3){
var _0x509bb1=_0x19f7e3(_0x4e6e37,_0x49da39,_0x521aa0);
return'string'!=typeof _0x509bb1||_0x19bd86||_0x176549[_0x509bb1]?_0x19bd86?!(_0x371ba5=_0x509bb1):void 0x0:(_0x4e6e37['dataTypes']['unshift'](_0x509bb1),_0x273b56(_0x509bb1),!0x1);

}),_0x371ba5;

}var _0x176549={

},_0x19bd86=_0x13b162===_0x5515ec;
return _0x273b56(_0x4e6e37['dataTypes'][0x0])||!_0x176549['*']&&_0x273b56('*');

}function _0x2d0ab7(_0x9f6465,_0x4937d2){
var _0x1f3253,_0x1be416,_0x454c85=_0x1813fa['ajaxSettings']['flatOptions']||{

};
for(_0x1f3253 in _0x4937d2)void 0x0!==_0x4937d2[_0x1f3253]&&((_0x454c85[_0x1f3253]?_0x9f6465:_0x1be416||(_0x1be416={

}))[_0x1f3253]=_0x4937d2[_0x1f3253]);
return _0x1be416&&_0x1813fa['extend'](!0x0,_0x9f6465,_0x1be416),_0x9f6465;

}var _0x126a4a=[],_0x5d3760=_0x24ee59['document'],_0x43276c=Object['getPrototypeOf'],_0x312dd7=_0x126a4a['slice'],_0x268c76=_0x126a4a['concat'],_0x36924f=_0x126a4a['push'],_0x22c7d3=_0x126a4a['indexOf'],_0x19dab5={

},_0x457ff4=_0x19dab5['toString'],_0x42e792=_0x19dab5['hasOwnProperty'],_0x6d9a3f=_0x42e792['toString'],_0x5eb4d6=_0x6d9a3f['call'](Object),_0x139eea={

},_0x1813fa=function(_0x4d5561,_0x1ec45f){
return new _0x1813fa['fn']['init'](_0x4d5561,_0x1ec45f);

},_0xc0c5dd=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x56647e=/^-ms-/,_0xb77ba9=/-([a-z])/g,_0x25c8ca=function(_0x57945a,_0x1bf4c9){
return _0x1bf4c9['toUpperCase']();

};
_0x1813fa['fn']=_0x1813fa['prototype']={
'jquery':'3.2.1','constructor':_0x1813fa,'length':0x0,'toArray':function(){
return _0x312dd7['call'](this);

},'get':function(_0x5c4567){
return null==_0x5c4567?_0x312dd7['call'](this):0x0>_0x5c4567?this[_0x5c4567+this['length']]:this[_0x5c4567];

},'pushStack':function(_0x3c7e2c){
return _0x3c7e2c=_0x1813fa['merge'](this['constructor'](),_0x3c7e2c),(_0x3c7e2c['prevObject']=this,_0x3c7e2c);

},'each':function(_0x2f91a8){
return _0x1813fa['each'](this,_0x2f91a8);

},'map':function(_0x3a2cba){
return this['pushStack'](_0x1813fa['map'](this,function(_0x54af0b,_0x47581f){
return _0x3a2cba['call'](_0x54af0b,_0x47581f,_0x54af0b);

}));

},'slice':function(){
return this['pushStack'](_0x312dd7['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4f55ab){
var _0x5e9f03=this['length'];
return _0x4f55ab=+_0x4f55ab+(0x0>_0x4f55ab?_0x5e9f03:0x0),this['pushStack'](0x0<=_0x4f55ab&&_0x4f55ab<_0x5e9f03?[this[_0x4f55ab]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x36924f,'sort':_0x126a4a['sort'],'splice':_0x126a4a['splice']
},_0x1813fa['extend']=_0x1813fa['fn']['extend']=function(){
var _0x5763a2,_0x1ecff5,_0x20aca4,_0x2d2ae6,_0x3c111e,_0x4f1771,_0x4c49e3=arguments[0x0]||{

},_0x4fada2=0x1,_0xd53592=arguments['length'],_0x78cde2=!0x1;
'boolean'==typeof _0x4c49e3&&(_0x78cde2=_0x4c49e3,_0x4c49e3=arguments[_0x4fada2]||{

},_0x4fada2++),'object'==typeof _0x4c49e3||_0x1813fa['isFunction'](_0x4c49e3)||(_0x4c49e3={

});
for(_0x4fada2===_0xd53592&&(_0x4c49e3=this,_0x4fada2--);
_0x4fada2<_0xd53592;
_0x4fada2++)if(null!=(_0x5763a2=arguments[_0x4fada2])){
for(_0x1ecff5 in _0x5763a2)_0x20aca4=_0x4c49e3[_0x1ecff5],_0x2d2ae6=_0x5763a2[_0x1ecff5],_0x4c49e3!==_0x2d2ae6&&(_0x78cde2&&_0x2d2ae6&&(_0x1813fa['isPlainObject'](_0x2d2ae6)||(_0x3c111e=Array['isArray'](_0x2d2ae6)))?(_0x3c111e?(_0x3c111e=!0x1,_0x4f1771=_0x20aca4&&Array['isArray'](_0x20aca4)?_0x20aca4:[]):_0x4f1771=_0x20aca4&&_0x1813fa['isPlainObject'](_0x20aca4)?_0x20aca4:{

},_0x4c49e3[_0x1ecff5]=_0x1813fa['extend'](_0x78cde2,_0x4f1771,_0x2d2ae6)):void 0x0!==_0x2d2ae6&&(_0x4c49e3[_0x1ecff5]=_0x2d2ae6));

}return _0x4c49e3;

},_0x1813fa['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x243a8f){
throw Error(_0x243a8f);

},'noop':function(){

},'isFunction':function(_0x270578){
return'function'===_0x1813fa['type'](_0x270578);

},'isWindow':function(_0x3bbe05){
return null!=_0x3bbe05&&_0x3bbe05===_0x3bbe05['window'];

},'isNumeric':function(_0x26cb1b){
var _0x9d242e=_0x1813fa['type'](_0x26cb1b);
return('number'===_0x9d242e||'string'===_0x9d242e)&&!isNaN(_0x26cb1b-parseFloat(_0x26cb1b));

},'isPlainObject':function(_0x219eed){
var _0x580ceb,_0x559efc;
return!(!_0x219eed||'[object\x20Object]'!==_0x457ff4['call'](_0x219eed))&&(!(_0x580ceb=_0x43276c(_0x219eed))||(_0x559efc=_0x42e792['call'](_0x580ceb,'constructor')&&_0x580ceb['constructor'],'function'==typeof _0x559efc&&_0x6d9a3f['call'](_0x559efc)===_0x5eb4d6));

},'isEmptyObject':function(_0x45a44f){
for(var _0x51c83d in _0x45a44f)return!0x1;
return!0x0;

},'type':function(_0x4aff62){
return null==_0x4aff62?_0x4aff62+'':'object'==typeof _0x4aff62||'function'==typeof _0x4aff62?_0x19dab5[_0x457ff4['call'](_0x4aff62)]||'object':typeof _0x4aff62;

},'globalEval':function(_0x2c74bc){
_0x2574b6(_0x2c74bc);

},'camelCase':function(_0x6a2788){
return _0x6a2788['replace'](_0x56647e,'ms-')['replace'](_0xb77ba9,_0x25c8ca);

},'each':function(_0x26d693,_0x538b1b){
var _0x2795e0,_0x30170c=0x0;
if(_0x301841(_0x26d693)){
for(_0x2795e0=_0x26d693['length'];
_0x30170c<_0x2795e0&&!0x1!==_0x538b1b['call'](_0x26d693[_0x30170c],_0x30170c,_0x26d693[_0x30170c]);
_0x30170c++);

}else{
for(_0x30170c in _0x26d693)if(!0x1===_0x538b1b['call'](_0x26d693[_0x30170c],_0x30170c,_0x26d693[_0x30170c]))break;

}return _0x26d693;

},'trim':function(_0x4ed909){
return null==_0x4ed909?'':(_0x4ed909+'')['replace'](_0xc0c5dd,'');

},'makeArray':function(_0x133f1e,_0x52efed){
var _0x4fc2c9=_0x52efed||[];
return null!=_0x133f1e&&(_0x301841(Object(_0x133f1e))?_0x1813fa['merge'](_0x4fc2c9,'string'==typeof _0x133f1e?[_0x133f1e]:_0x133f1e):_0x36924f['call'](_0x4fc2c9,_0x133f1e)),_0x4fc2c9;

},'inArray':function(_0x28644c,_0xc667a7,_0x33dbd0){
return null==_0xc667a7?-0x1:_0x22c7d3['call'](_0xc667a7,_0x28644c,_0x33dbd0);

},'merge':function(_0x13bc60,_0xf24eb8){
for(var _0x2444ab=+_0xf24eb8['length'],_0x256748=0x0,_0x3f968b=_0x13bc60['length'];
_0x256748<_0x2444ab;
_0x256748++)_0x13bc60[_0x3f968b++]=_0xf24eb8[_0x256748];
return _0x13bc60['length']=_0x3f968b,_0x13bc60;

},'grep':function(_0x3a407b,_0x49c1a6,_0x3a6391){
for(var _0xb52aba=[],_0x3e29b0=0x0,_0x1008a1=_0x3a407b['length'],_0x56854d=!_0x3a6391;
_0x3e29b0<_0x1008a1;
_0x3e29b0++)_0x3a6391=!_0x49c1a6(_0x3a407b[_0x3e29b0],_0x3e29b0),_0x3a6391!==_0x56854d&&_0xb52aba['push'](_0x3a407b[_0x3e29b0]);
return _0xb52aba;

},'map':function(_0x225e9c,_0x1c6211,_0xde7a47){
var _0x447dc8,_0x25b092,_0x7587e9=0x0,_0x4125c5=[];
if(_0x301841(_0x225e9c)){
for(_0x447dc8=_0x225e9c['length'];
_0x7587e9<_0x447dc8;
_0x7587e9++)_0x25b092=_0x1c6211(_0x225e9c[_0x7587e9],_0x7587e9,_0xde7a47),null!=_0x25b092&&_0x4125c5['push'](_0x25b092);

}else{
for(_0x7587e9 in _0x225e9c)_0x25b092=_0x1c6211(_0x225e9c[_0x7587e9],_0x7587e9,_0xde7a47),null!=_0x25b092&&_0x4125c5['push'](_0x25b092);

}return _0x268c76['apply']([],_0x4125c5);

},'guid':0x1,'proxy':function(_0x535852,_0x11fb76){
var _0x828507,_0x42c696,_0x38ef2a;
if('string'==typeof _0x11fb76&&(_0x828507=_0x535852[_0x11fb76],_0x11fb76=_0x535852,_0x535852=_0x828507),_0x1813fa['isFunction'](_0x535852))return _0x42c696=_0x312dd7['call'](arguments,0x2),_0x38ef2a=function(){
return _0x535852['apply'](_0x11fb76||this,_0x42c696['concat'](_0x312dd7['call'](arguments)));

},_0x38ef2a['guid']=_0x535852['guid']=_0x535852['guid']||_0x1813fa['guid']++,_0x38ef2a;

},'now':Date['now'],'support':_0x139eea
}),'function'==typeof Symbol&&(_0x1813fa['fn'][Symbol['iterator']]=_0x126a4a[Symbol['iterator']]),_0x1813fa['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x3e0ad8,_0x29e77c){
_0x19dab5['[object\x20'+_0x29e77c+']']=_0x29e77c['toLowerCase']();

});
var _0x2f8b34,_0x2a26c5=_0x24ee59,_0x307af9=function(_0x5e0efc,_0x19c8c5,_0x2c5e14,_0x4a5918){
var _0x417562,_0x4d326a,_0x38abd5,_0x46e30d,_0xae3055,_0x5923e4=_0x19c8c5&&_0x19c8c5['ownerDocument'],_0x1c1baf=_0x19c8c5?_0x19c8c5['nodeType']:0x9;
if(_0x2c5e14=_0x2c5e14||[],'string'!=typeof _0x5e0efc||!_0x5e0efc||0x1!==_0x1c1baf&&0x9!==_0x1c1baf&&0xb!==_0x1c1baf)return _0x2c5e14;
if(!_0x4a5918&&((_0x19c8c5?_0x19c8c5['ownerDocument']||_0x19c8c5:_0x31cd05)!==_0x261f4d&&_0x37ec7d(_0x19c8c5),_0x19c8c5=_0x19c8c5||_0x261f4d,_0x14d993)){
if(0xb!==_0x1c1baf&&(_0x46e30d=_0x1f4711['exec'](_0x5e0efc))){
if(_0x417562=_0x46e30d[0x1]){
if(0x9===_0x1c1baf){
if(!(_0x4d326a=_0x19c8c5['getElementById'](_0x417562)))return _0x2c5e14;
if(_0x4d326a['id']===_0x417562)return _0x2c5e14['push'](_0x4d326a),_0x2c5e14;

}else{
if(_0x5923e4&&(_0x4d326a=_0x5923e4['getElementById'](_0x417562))&&_0x7191d0(_0x19c8c5,_0x4d326a)&&_0x4d326a['id']===_0x417562)return _0x2c5e14['push'](_0x4d326a),_0x2c5e14;

}
}else{
if(_0x46e30d[0x2])return _0x1928ee['apply'](_0x2c5e14,_0x19c8c5['getElementsByTagName'](_0x5e0efc)),_0x2c5e14;
if((_0x417562=_0x46e30d[0x3])&&_0x43028e['getElementsByClassName']&&_0x19c8c5['getElementsByClassName'])return _0x1928ee['apply'](_0x2c5e14,_0x19c8c5['getElementsByClassName'](_0x417562)),_0x2c5e14;

}
}if(_0x43028e['qsa']&&!_0x292651[_0x5e0efc+'\x20']&&(!_0x2ebb9a||!_0x2ebb9a['test'](_0x5e0efc))){
if(0x1!==_0x1c1baf)_0x5923e4=_0x19c8c5,_0xae3055=_0x5e0efc;
else{
if('object'!==_0x19c8c5['nodeName']['toLowerCase']()){
(_0x38abd5=_0x19c8c5['getAttribute']('id'))?_0x38abd5=_0x38abd5['replace'](_0x13e9d3,_0x5c17d6):_0x19c8c5['setAttribute']('id',_0x38abd5=_0x425721),_0x4d326a=_0x565ebb(_0x5e0efc);
for(_0x417562=_0x4d326a['length'];
_0x417562--;
)_0x4d326a[_0x417562]='#'+_0x38abd5+'\x20'+_0x4d6f0d(_0x4d326a[_0x417562]);
_0xae3055=_0x4d326a['join'](','),_0x5923e4=_0x23de69['test'](_0x5e0efc)&&_0x141022(_0x19c8c5['parentNode'])||_0x19c8c5;

}
}if(_0xae3055)try{
return _0x1928ee['apply'](_0x2c5e14,_0x5923e4['querySelectorAll'](_0xae3055)),_0x2c5e14;

}catch(_0x10c014){

}finally{
_0x38abd5===_0x425721&&_0x19c8c5['removeAttribute']('id');

}
}
}return _0x3f5ee3(_0x5e0efc['replace'](_0x54c8b7,'$1'),_0x19c8c5,_0x2c5e14,_0x4a5918);

},_0x4bd6=function(){
function _0x2dc91c(_0x131b38,_0xda7f52){
return _0xfe72d2['push'](_0x131b38+'\x20')>_0x30329a['cacheLength']&&delete _0x2dc91c[_0xfe72d2['shift']()],_0x2dc91c[_0x131b38+'\x20']=_0xda7f52;

}var _0xfe72d2=[];
return _0x2dc91c;

},_0xfbb867=function(_0x5eab9e){
return _0x5eab9e[_0x425721]=!0x0,_0x5eab9e;

},_0x289f38=function(_0x556f36){
var _0x2cc732=_0x261f4d['createElement']('fieldset');
try{
return!!_0x556f36(_0x2cc732);

}catch(_0xf72a95){
return!0x1;

}finally{
_0x2cc732['parentNode']&&_0x2cc732['parentNode']['removeChild'](_0x2cc732);

}
},_0x4e9176=function(_0x3518f1,_0x588c48){
for(var _0xba95d1=_0x3518f1['split']('|'),_0x52e82b=_0xba95d1['length'];
_0x52e82b--;
)_0x30329a['attrHandle'][_0xba95d1[_0x52e82b]]=_0x588c48;

},_0x1a559b=function(_0x419522,_0x9391b1){
var _0x4f9bfd=_0x9391b1&&_0x419522,_0x5cc816=_0x4f9bfd&&0x1===_0x419522['nodeType']&&0x1===_0x9391b1['nodeType']&&_0x419522['sourceIndex']-_0x9391b1['sourceIndex'];
if(_0x5cc816)return _0x5cc816;
if(_0x4f9bfd){
for(;
_0x4f9bfd=_0x4f9bfd['nextSibling'];
)if(_0x4f9bfd===_0x9391b1)return-0x1;

}return _0x419522?0x1:-0x1;

},_0x162d33=function(_0x292bbc){
return function(_0x160f71){
return'input'===_0x160f71['nodeName']['toLowerCase']()&&_0x160f71['type']===_0x292bbc;

};

},_0x1c27f2=function(_0x16960f){
return function(_0x242920){
var _0x18b2f3=_0x242920['nodeName']['toLowerCase']();
return('input'===_0x18b2f3||'button'===_0x18b2f3)&&_0x242920['type']===_0x16960f;

};

},_0x379e1e=function(_0x3af228){
return function(_0x393acf){
return'form'in _0x393acf?_0x393acf['parentNode']&&!0x1===_0x393acf['disabled']?'label'in _0x393acf?'label'in _0x393acf['parentNode']?_0x393acf['parentNode']['disabled']===_0x3af228:_0x393acf['disabled']===_0x3af228:_0x393acf['isDisabled']===_0x3af228||_0x393acf['isDisabled']!==!_0x3af228&&_0x298591(_0x393acf)===_0x3af228:_0x393acf['disabled']===_0x3af228:'label'in _0x393acf&&_0x393acf['disabled']===_0x3af228;

};

},_0x3a4907=function(_0x8fd334){
return _0xfbb867(function(_0x28d4ac){
return _0x28d4ac=+_0x28d4ac,_0xfbb867(function(_0x41c549,_0x21a12f){
for(var _0x5ec59,_0xbeb7c7=_0x8fd334([],_0x41c549['length'],_0x28d4ac),_0x44a21a=_0xbeb7c7['length'];
_0x44a21a--;
)_0x41c549[_0x5ec59=_0xbeb7c7[_0x44a21a]]&&(_0x41c549[_0x5ec59]=!(_0x21a12f[_0x5ec59]=_0x41c549[_0x5ec59]));

});

});

},_0x141022=function(_0x4df6bf){
return _0x4df6bf&&'undefined'!=typeof _0x4df6bf['getElementsByTagName']&&_0x4df6bf;

},_0x1a9453=function(){

},_0x4d6f0d=function(_0xa4be12){
for(var _0x505220=0x0,_0x1bc020=_0xa4be12['length'],_0x41afc1='';
_0x505220<_0x1bc020;
_0x505220++)_0x41afc1+=_0xa4be12[_0x505220]['value'];
return _0x41afc1;

},_0x52bb09=function(_0x5acc5d,_0x958848,_0x5d0f70){
var _0x682625=_0x958848['dir'],_0xb1b9b8=_0x958848['next'],_0x38d4d3=_0xb1b9b8||_0x682625,_0x5a23f0=_0x5d0f70&&'parentNode'===_0x38d4d3,_0x384f1c=_0x3001ac++;
return _0x958848['first']?function(_0x3a1fd8,_0x52153d,_0x19f0f6){
for(;
_0x3a1fd8=_0x3a1fd8[_0x682625];
)if(0x1===_0x3a1fd8['nodeType']||_0x5a23f0)return _0x5acc5d(_0x3a1fd8,_0x52153d,_0x19f0f6);
return!0x1;

}:function(_0x49986d,_0x382044,_0x3e5d24){
var _0x809d77,_0x59cb85,_0x2cffd4,_0x457628=[_0x41332a,_0x384f1c];
if(_0x3e5d24)for(;
_0x49986d=_0x49986d[_0x682625];
){
if((0x1===_0x49986d['nodeType']||_0x5a23f0)&&_0x5acc5d(_0x49986d,_0x382044,_0x3e5d24))return!0x0;

}else{
for(;
_0x49986d=_0x49986d[_0x682625];
)if(0x1===_0x49986d['nodeType']||_0x5a23f0){
if(_0x2cffd4=_0x49986d[_0x425721]||(_0x49986d[_0x425721]={

}),_0x59cb85=_0x2cffd4[_0x49986d['uniqueID']]||(_0x2cffd4[_0x49986d['uniqueID']]={

}),_0xb1b9b8&&_0xb1b9b8===_0x49986d['nodeName']['toLowerCase']())_0x49986d=_0x49986d[_0x682625]||_0x49986d;
else{
if((_0x809d77=_0x59cb85[_0x38d4d3])&&_0x809d77[0x0]===_0x41332a&&_0x809d77[0x1]===_0x384f1c)return _0x457628[0x2]=_0x809d77[0x2];
if(_0x59cb85[_0x38d4d3]=_0x457628,_0x457628[0x2]=_0x5acc5d(_0x49986d,_0x382044,_0x3e5d24))return!0x0;

}
}
}return!0x1;

};

},_0xfde403=function(_0x3efbdb){
return 0x1<_0x3efbdb['length']?function(_0x5e4dfa,_0x14f5b2,_0x357ae5){
for(var _0x1dcee1=_0x3efbdb['length'];
_0x1dcee1--;
)if(!_0x3efbdb[_0x1dcee1](_0x5e4dfa,_0x14f5b2,_0x357ae5))return!0x1;
return!0x0;

}:_0x3efbdb[0x0];

},_0x2a02d2=function(_0x47cf37,_0xab121b,_0x461919,_0x11d567,_0x5c9b69){
for(var _0x4ce9cc,_0x15f36=[],_0x94eee8=0x0,_0x493a7a=_0x47cf37['length'],_0x514b44=null!=_0xab121b;
_0x94eee8<_0x493a7a;
_0x94eee8++)(_0x4ce9cc=_0x47cf37[_0x94eee8])&&(_0x461919&&!_0x461919(_0x4ce9cc,_0x11d567,_0x5c9b69)||(_0x15f36['push'](_0x4ce9cc),_0x514b44&&_0xab121b['push'](_0x94eee8)));
return _0x15f36;

},_0x4bd0c1=function(_0x4410fd,_0x1a314a,_0x42dff1,_0x31aca8,_0x63b4d4,_0x2d98d1){
return _0x31aca8&&!_0x31aca8[_0x425721]&&(_0x31aca8=_0x4bd0c1(_0x31aca8)),_0x63b4d4&&!_0x63b4d4[_0x425721]&&(_0x63b4d4=_0x4bd0c1(_0x63b4d4,_0x2d98d1)),_0xfbb867(function(_0x1c1f9a,_0x2948dd,_0x31f474,_0x29d842){
var _0x2a90f6,_0x33356d,_0x7388a3=[],_0x21032c=[],_0x5872ad=_0x2948dd['length'],_0x245af0;
if(!(_0x245af0=_0x1c1f9a)){
_0x245af0=_0x1a314a||'*';
for(var _0x21e2ba=_0x31f474['nodeType']?[_0x31f474]:_0x31f474,_0x22f17c=[],_0x2ead5b=0x0,_0x1cc219=_0x21e2ba['length'];
_0x2ead5b<_0x1cc219;
_0x2ead5b++)_0x307af9(_0x245af0,_0x21e2ba[_0x2ead5b],_0x22f17c);
_0x245af0=_0x22f17c;

}_0x245af0=!_0x4410fd||!_0x1c1f9a&&_0x1a314a?_0x245af0:_0x2a02d2(_0x245af0,_0x7388a3,_0x4410fd,_0x31f474,_0x29d842),_0x21e2ba=_0x42dff1?_0x63b4d4||(_0x1c1f9a?_0x4410fd:_0x5872ad||_0x31aca8)?[]:_0x2948dd:_0x245af0;
if(_0x42dff1&&_0x42dff1(_0x245af0,_0x21e2ba,_0x31f474,_0x29d842),_0x31aca8){
_0x2a90f6=_0x2a02d2(_0x21e2ba,_0x21032c),_0x31aca8(_0x2a90f6,[],_0x31f474,_0x29d842);
for(_0x31f474=_0x2a90f6['length'];
_0x31f474--;
)(_0x33356d=_0x2a90f6[_0x31f474])&&(_0x21e2ba[_0x21032c[_0x31f474]]=!(_0x245af0[_0x21032c[_0x31f474]]=_0x33356d));

}if(_0x1c1f9a){
if(_0x63b4d4||_0x4410fd){
if(_0x63b4d4){
_0x2a90f6=[];
for(_0x31f474=_0x21e2ba['length'];
_0x31f474--;
)(_0x33356d=_0x21e2ba[_0x31f474])&&_0x2a90f6['push'](_0x245af0[_0x31f474]=_0x33356d);
_0x63b4d4(null,_0x21e2ba=[],_0x2a90f6,_0x29d842);

}for(_0x31f474=_0x21e2ba['length'];
_0x31f474--;
)(_0x33356d=_0x21e2ba[_0x31f474])&&-0x1<(_0x2a90f6=_0x63b4d4?_0x10a635(_0x1c1f9a,_0x33356d):_0x7388a3[_0x31f474])&&(_0x1c1f9a[_0x2a90f6]=!(_0x2948dd[_0x2a90f6]=_0x33356d));

}
}else _0x21e2ba=_0x2a02d2(_0x21e2ba===_0x2948dd?_0x21e2ba['splice'](_0x5872ad,_0x21e2ba['length']):_0x21e2ba),_0x63b4d4?_0x63b4d4(null,_0x2948dd,_0x21e2ba,_0x29d842):_0x1928ee['apply'](_0x2948dd,_0x21e2ba);

});

},_0x56b788=function(_0x5379df){
var _0x1caa08,_0x25df57,_0x1d6e09,_0x2a8822=_0x5379df['length'],_0x463b51=_0x30329a['relative'][_0x5379df[0x0]['type']];
_0x25df57=_0x463b51||_0x30329a['relative']['\x20'];
for(var _0x56a643=_0x463b51?0x1:0x0,_0x889710=_0x52bb09(function(_0xe20034){
return _0xe20034===_0x1caa08;

},_0x25df57,!0x0),_0x4d4311=_0x52bb09(function(_0x5d7098){
return-0x1<_0x10a635(_0x1caa08,_0x5d7098);

},_0x25df57,!0x0),_0x5eab32=[function(_0x5deaf9,_0x56fc85,_0x38fd46){
return _0x5deaf9=!_0x463b51&&(_0x38fd46||_0x56fc85!==_0x4b47ab)||((_0x1caa08=_0x56fc85)['nodeType']?_0x889710(_0x5deaf9,_0x56fc85,_0x38fd46):_0x4d4311(_0x5deaf9,_0x56fc85,_0x38fd46)),(_0x1caa08=null,_0x5deaf9);

}];
_0x56a643<_0x2a8822;
_0x56a643++)if(_0x25df57=_0x30329a['relative'][_0x5379df[_0x56a643]['type']])_0x5eab32=[_0x52bb09(_0xfde403(_0x5eab32),_0x25df57)];
else{
if(_0x25df57=_0x30329a['filter'][_0x5379df[_0x56a643]['type']]['apply'](null,_0x5379df[_0x56a643]['matches']),_0x25df57[_0x425721]){
for(_0x1d6e09=++_0x56a643;
_0x1d6e09<_0x2a8822&&!_0x30329a['relative'][_0x5379df[_0x1d6e09]['type']];
_0x1d6e09++);
return _0x4bd0c1(0x1<_0x56a643&&_0xfde403(_0x5eab32),0x1<_0x56a643&&_0x4d6f0d(_0x5379df['slice'](0x0,_0x56a643-0x1)['concat']({
'value':'\x20'===_0x5379df[_0x56a643-0x2]['type']?'*':''
}))['replace'](_0x54c8b7,'$1'),_0x25df57,_0x56a643<_0x1d6e09&&_0x56b788(_0x5379df['slice'](_0x56a643,_0x1d6e09)),_0x1d6e09<_0x2a8822&&_0x56b788(_0x5379df=_0x5379df['slice'](_0x1d6e09)),_0x1d6e09<_0x2a8822&&_0x4d6f0d(_0x5379df));

}_0x5eab32['push'](_0x25df57);

}return _0xfde403(_0x5eab32);

},_0x484379,_0x43028e,_0x30329a,_0xc89b8,_0x107ce9,_0x565ebb,_0x515708,_0x3f5ee3,_0x4b47ab,_0xef0a5b,_0xb1f6d1,_0x37ec7d,_0x261f4d,_0x4ffe06,_0x14d993,_0x2ebb9a,_0x46a013,_0xa51d0f,_0x7191d0,_0x425721='sizzle'+0x1*new Date(),_0x31cd05=_0x2a26c5['document'],_0x41332a=0x0,_0x3001ac=0x0,_0x50c18f=_0x4bd6(),_0x3a80ad=_0x4bd6(),_0x292651=_0x4bd6(),_0x5b17be=function(_0x191060,_0x323495){
return _0x191060===_0x323495&&(_0xb1f6d1=!0x0),0x0;

},_0x4789ee={

}['hasOwnProperty'],_0x2911ab=[],_0x1eaa98=_0x2911ab['pop'],_0xce2355=_0x2911ab['push'],_0x1928ee=_0x2911ab['push'],_0x1852b2=_0x2911ab['slice'],_0x10a635=function(_0x18434b,_0x1bc4bc){
for(var _0x49a03c=0x0,_0x33d73d=_0x18434b['length'];
_0x49a03c<_0x33d73d;
_0x49a03c++)if(_0x18434b[_0x49a03c]===_0x1bc4bc)return _0x49a03c;
return-0x1;

},_0xc197e9=/[\x20\t\r\n\f]+/g,_0x54c8b7=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x41cfd0=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x449a84=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x4f1d92=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4f1451=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5f12b2=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x5d8692={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x25308c=/^(?:input|select|textarea|button)$/i,_0x4a823d=/^h\d$/i,_0x1c6a58=/^[^{
]+\{
\s*\[native \w/,_0x1f4711=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x23de69=/[+~]/,_0x25cabf=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x585c3f=function(_0x97f72f,_0x216304,_0x2d8f34){
return _0x97f72f='0x'+_0x216304-0x10000,_0x97f72f!==_0x97f72f||_0x2d8f34?_0x216304:0x0>_0x97f72f?String['fromCharCode'](_0x97f72f+0x10000):String['fromCharCode'](_0x97f72f>>0xa|0xd800,0x3ff&_0x97f72f|0xdc00);

},_0x13e9d3=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5c17d6=function(_0x3dca9c,_0x34ef69){
return _0x34ef69?'\x00'===_0x3dca9c?'�':_0x3dca9c['slice'](0x0,-0x1)+'\x5c'+_0x3dca9c['charCodeAt'](_0x3dca9c['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3dca9c;

},_0x4eca57=function(){
_0x37ec7d();

},_0x298591=_0x52bb09(function(_0x29f710){
return!0x0===_0x29f710['disabled']&&('form'in _0x29f710||'label'in _0x29f710);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x1928ee['apply'](_0x2911ab=_0x1852b2['call'](_0x31cd05['childNodes']),_0x31cd05['childNodes']),_0x2911ab[_0x31cd05['childNodes']['length']]['nodeType'];

}catch(_0x258d62){
_0x1928ee={
'apply':_0x2911ab['length']?function(_0x3ac29d,_0xe838d7){
_0xce2355['apply'](_0x3ac29d,_0x1852b2['call'](_0xe838d7));

}:function(_0x4efab0,_0x42f33c){
for(var _0x3f8e42=_0x4efab0['length'],_0x3a72eb=0x0;
_0x4efab0[_0x3f8e42++]=_0x42f33c[_0x3a72eb++];
);
_0x4efab0['length']=_0x3f8e42-0x1;

}
};

}_0x43028e=_0x307af9['support']={

},_0x107ce9=_0x307af9['isXML']=function(_0x50765a){
return _0x50765a=_0x50765a&&(_0x50765a['ownerDocument']||_0x50765a)['documentElement'],!!_0x50765a&&'HTML'!==_0x50765a['nodeName'];

},_0x37ec7d=_0x307af9['setDocument']=function(_0x17c7e8){
var _0xf70275,_0xcff14;
return _0x17c7e8=_0x17c7e8?_0x17c7e8['ownerDocument']||_0x17c7e8:_0x31cd05,_0x17c7e8!==_0x261f4d&&0x9===_0x17c7e8['nodeType']&&_0x17c7e8['documentElement']?(_0x261f4d=_0x17c7e8,_0x4ffe06=_0x261f4d['documentElement'],_0x14d993=!_0x107ce9(_0x261f4d),_0x31cd05!==_0x261f4d&&(_0xcff14=_0x261f4d['defaultView'])&&_0xcff14['top']!==_0xcff14&&(_0xcff14['addEventListener']?_0xcff14['addEventListener']('unload',_0x4eca57,!0x1):_0xcff14['attachEvent']&&_0xcff14['attachEvent']('onunload',_0x4eca57)),_0x43028e['attributes']=_0x289f38(function(_0x53c93a){
return _0x53c93a['className']='i',!_0x53c93a['getAttribute']('className');

}),_0x43028e['getElementsByTagName']=_0x289f38(function(_0x228677){
return _0x228677['appendChild'](_0x261f4d['createComment']('')),!_0x228677['getElementsByTagName']('*')['length'];

}),_0x43028e['getElementsByClassName']=_0x1c6a58['test'](_0x261f4d['getElementsByClassName']),_0x43028e['getById']=_0x289f38(function(_0x501222){
return _0x4ffe06['appendChild'](_0x501222)['id']=_0x425721,!_0x261f4d['getElementsByName']||!_0x261f4d['getElementsByName'](_0x425721)['length'];

}),_0x43028e['getById']?(_0x30329a['filter']['ID']=function(_0x480bd4){
var _0x25f381=_0x480bd4['replace'](_0x25cabf,_0x585c3f);
return function(_0x5b6379){
return _0x5b6379['getAttribute']('id')===_0x25f381;

};

},_0x30329a['find']['ID']=function(_0xba042d,_0x3334cc){
if('undefined'!=typeof _0x3334cc['getElementById']&&_0x14d993){
var _0x29dfa8=_0x3334cc['getElementById'](_0xba042d);
return _0x29dfa8?[_0x29dfa8]:[];

}
}):(_0x30329a['filter']['ID']=function(_0x20d6ae){
var _0x538347=_0x20d6ae['replace'](_0x25cabf,_0x585c3f);
return function(_0x37882c){
return(_0x37882c='undefined'!=typeof _0x37882c['getAttributeNode']&&_0x37882c['getAttributeNode']('id'))&&_0x37882c['value']===_0x538347;

};

},_0x30329a['find']['ID']=function(_0x34cf84,_0x4e9a4e){
if('undefined'!=typeof _0x4e9a4e['getElementById']&&_0x14d993){
var _0x3bef46,_0x54c644,_0x3d2ef2,_0x117c16=_0x4e9a4e['getElementById'](_0x34cf84);
if(_0x117c16){
if(_0x3bef46=_0x117c16['getAttributeNode']('id'),_0x3bef46&&_0x3bef46['value']===_0x34cf84)return[_0x117c16];
_0x3d2ef2=_0x4e9a4e['getElementsByName'](_0x34cf84);
for(_0x54c644=0x0;
_0x117c16=_0x3d2ef2[_0x54c644++];
)if(_0x3bef46=_0x117c16['getAttributeNode']('id'),_0x3bef46&&_0x3bef46['value']===_0x34cf84)return[_0x117c16];

}return[];

}
}),_0x30329a['find']['TAG']=_0x43028e['getElementsByTagName']?function(_0x56fd5e,_0xf081ac){
return'undefined'!=typeof _0xf081ac['getElementsByTagName']?_0xf081ac['getElementsByTagName'](_0x56fd5e):_0x43028e['qsa']?_0xf081ac['querySelectorAll'](_0x56fd5e):void 0x0;

}:function(_0x5c2b14,_0x2a8f50){
var _0xc64c0d,_0x5da625=[],_0x130644=0x0,_0x15dd52=_0x2a8f50['getElementsByTagName'](_0x5c2b14);
if('*'===_0x5c2b14){
for(;
_0xc64c0d=_0x15dd52[_0x130644++];
)0x1===_0xc64c0d['nodeType']&&_0x5da625['push'](_0xc64c0d);
return _0x5da625;

}return _0x15dd52;

},_0x30329a['find']['CLASS']=_0x43028e['getElementsByClassName']&&function(_0x3115f9,_0x5b2461){
if('undefined'!=typeof _0x5b2461['getElementsByClassName']&&_0x14d993)return _0x5b2461['getElementsByClassName'](_0x3115f9);

},_0x46a013=[],_0x2ebb9a=[],(_0x43028e['qsa']=_0x1c6a58['test'](_0x261f4d['querySelectorAll']))&&(_0x289f38(function(_0x551ab2){
_0x4ffe06['appendChild'](_0x551ab2)['innerHTML']='<a\x20id=\x27'+_0x425721+'\x27></a><select\x20id=\x27'+_0x425721+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x551ab2['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2ebb9a['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x551ab2['querySelectorAll']('[selected]')['length']||_0x2ebb9a['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x551ab2['querySelectorAll']('[id~='+_0x425721+'-]')['length']||_0x2ebb9a['push']('~='),_0x551ab2['querySelectorAll'](':checked')['length']||_0x2ebb9a['push'](':checked'),_0x551ab2['querySelectorAll']('a#'+_0x425721+'+*')['length']||_0x2ebb9a['push']('.#.+[+~]');

}),_0x289f38(function(_0x4f0679){
_0x4f0679['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x263cfc=_0x261f4d['createElement']('input');
_0x263cfc['setAttribute']('type','hidden'),_0x4f0679['appendChild'](_0x263cfc)['setAttribute']('name','D'),_0x4f0679['querySelectorAll']('[name=d]')['length']&&_0x2ebb9a['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x4f0679['querySelectorAll'](':enabled')['length']&&_0x2ebb9a['push'](':enabled',':disabled'),_0x4ffe06['appendChild'](_0x4f0679)['disabled']=!0x0,0x2!==_0x4f0679['querySelectorAll'](':disabled')['length']&&_0x2ebb9a['push'](':enabled',':disabled'),_0x4f0679['querySelectorAll']('*,:x'),_0x2ebb9a['push'](',.*:');

})),(_0x43028e['matchesSelector']=_0x1c6a58['test'](_0xa51d0f=_0x4ffe06['matches']||_0x4ffe06['webkitMatchesSelector']||_0x4ffe06['mozMatchesSelector']||_0x4ffe06['oMatchesSelector']||_0x4ffe06['msMatchesSelector']))&&_0x289f38(function(_0x4709f0){
_0x43028e['disconnectedMatch']=_0xa51d0f['call'](_0x4709f0,'*'),_0xa51d0f['call'](_0x4709f0,'[s!=\x27\x27]:x'),_0x46a013['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2ebb9a=_0x2ebb9a['length']&&RegExp(_0x2ebb9a['join']('|')),_0x46a013=_0x46a013['length']&&RegExp(_0x46a013['join']('|')),_0xf70275=_0x1c6a58['test'](_0x4ffe06['compareDocumentPosition']),_0x7191d0=_0xf70275||_0x1c6a58['test'](_0x4ffe06['contains'])?function(_0x36d85b,_0x2d6ff2){
var _0x55e31a=0x9===_0x36d85b['nodeType']?_0x36d85b['documentElement']:_0x36d85b,_0x552a47=_0x2d6ff2&&_0x2d6ff2['parentNode'];
return _0x36d85b===_0x552a47||!(!_0x552a47||0x1!==_0x552a47['nodeType']||!(_0x55e31a['contains']?_0x55e31a['contains'](_0x552a47):_0x36d85b['compareDocumentPosition']&&0x10&_0x36d85b['compareDocumentPosition'](_0x552a47)));

}:function(_0x30e499,_0x4fd8ed){
if(_0x4fd8ed){
for(;
_0x4fd8ed=_0x4fd8ed['parentNode'];
)if(_0x4fd8ed===_0x30e499)return!0x0;

}return!0x1;

},_0x5b17be=_0xf70275?function(_0xd8f7a1,_0x3a99c4){
if(_0xd8f7a1===_0x3a99c4)return _0xb1f6d1=!0x0,0x0;
var _0x184f6e=!_0xd8f7a1['compareDocumentPosition']-!_0x3a99c4['compareDocumentPosition'];
return _0x184f6e?_0x184f6e:(_0x184f6e=(_0xd8f7a1['ownerDocument']||_0xd8f7a1)===(_0x3a99c4['ownerDocument']||_0x3a99c4)?_0xd8f7a1['compareDocumentPosition'](_0x3a99c4):0x1,0x1&_0x184f6e||!_0x43028e['sortDetached']&&_0x3a99c4['compareDocumentPosition'](_0xd8f7a1)===_0x184f6e?_0xd8f7a1===_0x261f4d||_0xd8f7a1['ownerDocument']===_0x31cd05&&_0x7191d0(_0x31cd05,_0xd8f7a1)?-0x1:_0x3a99c4===_0x261f4d||_0x3a99c4['ownerDocument']===_0x31cd05&&_0x7191d0(_0x31cd05,_0x3a99c4)?0x1:_0xef0a5b?_0x10a635(_0xef0a5b,_0xd8f7a1)-_0x10a635(_0xef0a5b,_0x3a99c4):0x0:0x4&_0x184f6e?-0x1:0x1);

}:function(_0x22c310,_0x13f9d8){
if(_0x22c310===_0x13f9d8)return _0xb1f6d1=!0x0,0x0;
var _0x1fa7cb,_0x10f396=0x0;
_0x1fa7cb=_0x22c310['parentNode'];
var _0x40cb0a=_0x13f9d8['parentNode'],_0x5f3a86=[_0x22c310],_0x5d1fd6=[_0x13f9d8];
if(!_0x1fa7cb||!_0x40cb0a)return _0x22c310===_0x261f4d?-0x1:_0x13f9d8===_0x261f4d?0x1:_0x1fa7cb?-0x1:_0x40cb0a?0x1:_0xef0a5b?_0x10a635(_0xef0a5b,_0x22c310)-_0x10a635(_0xef0a5b,_0x13f9d8):0x0;
if(_0x1fa7cb===_0x40cb0a)return _0x1a559b(_0x22c310,_0x13f9d8);
for(_0x1fa7cb=_0x22c310;
_0x1fa7cb=_0x1fa7cb['parentNode'];
)_0x5f3a86['unshift'](_0x1fa7cb);
for(_0x1fa7cb=_0x13f9d8;
_0x1fa7cb=_0x1fa7cb['parentNode'];
)_0x5d1fd6['unshift'](_0x1fa7cb);
for(;
_0x5f3a86[_0x10f396]===_0x5d1fd6[_0x10f396];
)_0x10f396++;
return _0x10f396?_0x1a559b(_0x5f3a86[_0x10f396],_0x5d1fd6[_0x10f396]):_0x5f3a86[_0x10f396]===_0x31cd05?-0x1:_0x5d1fd6[_0x10f396]===_0x31cd05?0x1:0x0;

},_0x261f4d):_0x261f4d;

},_0x307af9['matches']=function(_0x5b013f,_0x57e6f2){
return _0x307af9(_0x5b013f,null,null,_0x57e6f2);

},_0x307af9['matchesSelector']=function(_0x1c4d40,_0xb6dadd){
if((_0x1c4d40['ownerDocument']||_0x1c4d40)!==_0x261f4d&&_0x37ec7d(_0x1c4d40),_0xb6dadd=_0xb6dadd['replace'](_0x4f1d92,'=\x27$1\x27]'),_0x43028e['matchesSelector']&&_0x14d993&&!_0x292651[_0xb6dadd+'\x20']&&(!_0x46a013||!_0x46a013['test'](_0xb6dadd))&&(!_0x2ebb9a||!_0x2ebb9a['test'](_0xb6dadd)))try{
var _0x55e1e4=_0xa51d0f['call'](_0x1c4d40,_0xb6dadd);
if(_0x55e1e4||_0x43028e['disconnectedMatch']||_0x1c4d40['document']&&0xb!==_0x1c4d40['document']['nodeType'])return _0x55e1e4;

}catch(_0x38a870){

}return 0x0<_0x307af9(_0xb6dadd,_0x261f4d,null,[_0x1c4d40])['length'];

},_0x307af9['contains']=function(_0x37fe0a,_0x1bc19f){
return(_0x37fe0a['ownerDocument']||_0x37fe0a)!==_0x261f4d&&_0x37ec7d(_0x37fe0a),_0x7191d0(_0x37fe0a,_0x1bc19f);

},_0x307af9['attr']=function(_0x4c6e21,_0x40bab2){
(_0x4c6e21['ownerDocument']||_0x4c6e21)!==_0x261f4d&&_0x37ec7d(_0x4c6e21);
var _0xf11d30=_0x30329a['attrHandle'][_0x40bab2['toLowerCase']()],_0xf11d30=_0xf11d30&&_0x4789ee['call'](_0x30329a['attrHandle'],_0x40bab2['toLowerCase']())?_0xf11d30(_0x4c6e21,_0x40bab2,!_0x14d993):void 0x0;
return void 0x0!==_0xf11d30?_0xf11d30:_0x43028e['attributes']||!_0x14d993?_0x4c6e21['getAttribute'](_0x40bab2):(_0xf11d30=_0x4c6e21['getAttributeNode'](_0x40bab2))&&_0xf11d30['specified']?_0xf11d30['value']:null;

},_0x307af9['escape']=function(_0x349e8c){
return(_0x349e8c+'')['replace'](_0x13e9d3,_0x5c17d6);

},_0x307af9['error']=function(_0x13e1b5){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x13e1b5);

},_0x307af9['uniqueSort']=function(_0x35ffa6){
var _0xced94,_0x4e5e1d=[],_0x4bebc2=0x0,_0x39e99e=0x0;
if(_0xb1f6d1=!_0x43028e['detectDuplicates'],_0xef0a5b=!_0x43028e['sortStable']&&_0x35ffa6['slice'](0x0),_0x35ffa6['sort'](_0x5b17be),_0xb1f6d1){
for(;
_0xced94=_0x35ffa6[_0x39e99e++];
)_0xced94===_0x35ffa6[_0x39e99e]&&(_0x4bebc2=_0x4e5e1d['push'](_0x39e99e));
for(;
_0x4bebc2--;
)_0x35ffa6['splice'](_0x4e5e1d[_0x4bebc2],0x1);

}return _0xef0a5b=null,_0x35ffa6;

},_0xc89b8=_0x307af9['getText']=function(_0x212bd1){
var _0x2923ff,_0x3116d7='',_0x5779bb=0x0;
if(_0x2923ff=_0x212bd1['nodeType']){
if(0x1===_0x2923ff||0x9===_0x2923ff||0xb===_0x2923ff){
if('string'==typeof _0x212bd1['textContent'])return _0x212bd1['textContent'];
for(_0x212bd1=_0x212bd1['firstChild'];
_0x212bd1;
_0x212bd1=_0x212bd1['nextSibling'])_0x3116d7+=_0xc89b8(_0x212bd1);

}else{
if(0x3===_0x2923ff||0x4===_0x2923ff)return _0x212bd1['nodeValue'];

}
}else{
for(;
_0x2923ff=_0x212bd1[_0x5779bb++];
)_0x3116d7+=_0xc89b8(_0x2923ff);

}return _0x3116d7;

},_0x30329a=_0x307af9['selectors']={
'cacheLength':0x32,'createPseudo':_0xfbb867,'match':_0x5d8692,'attrHandle':{

},'find':{

},'relative':{
'>':{
'dir':'parentNode','first':!0x0
},'\x20':{
'dir':'parentNode'
},'+':{
'dir':'previousSibling','first':!0x0
},'~':{
'dir':'previousSibling'
}
},'preFilter':{
'ATTR':function(_0x10c905){
return _0x10c905[0x1]=_0x10c905[0x1]['replace'](_0x25cabf,_0x585c3f),_0x10c905[0x3]=(_0x10c905[0x3]||_0x10c905[0x4]||_0x10c905[0x5]||'')['replace'](_0x25cabf,_0x585c3f),'~='===_0x10c905[0x2]&&(_0x10c905[0x3]='\x20'+_0x10c905[0x3]+'\x20'),_0x10c905['slice'](0x0,0x4);

},'CHILD':function(_0x1a2c68){
return _0x1a2c68[0x1]=_0x1a2c68[0x1]['toLowerCase'](),'nth'===_0x1a2c68[0x1]['slice'](0x0,0x3)?(_0x1a2c68[0x3]||_0x307af9['error'](_0x1a2c68[0x0]),_0x1a2c68[0x4]=+(_0x1a2c68[0x4]?_0x1a2c68[0x5]+(_0x1a2c68[0x6]||0x1):0x2*('even'===_0x1a2c68[0x3]||'odd'===_0x1a2c68[0x3])),_0x1a2c68[0x5]=+(_0x1a2c68[0x7]+_0x1a2c68[0x8]||'odd'===_0x1a2c68[0x3])):_0x1a2c68[0x3]&&_0x307af9['error'](_0x1a2c68[0x0]),_0x1a2c68;

},'PSEUDO':function(_0x69ebad){
var _0x5dab9c,_0x1d8c23=!_0x69ebad[0x6]&&_0x69ebad[0x2];
return _0x5d8692['CHILD']['test'](_0x69ebad[0x0])?null:(_0x69ebad[0x3]?_0x69ebad[0x2]=_0x69ebad[0x4]||_0x69ebad[0x5]||'':_0x1d8c23&&_0x4f1451['test'](_0x1d8c23)&&(_0x5dab9c=_0x565ebb(_0x1d8c23,!0x0))&&(_0x5dab9c=_0x1d8c23['indexOf'](')',_0x1d8c23['length']-_0x5dab9c)-_0x1d8c23['length'])&&(_0x69ebad[0x0]=_0x69ebad[0x0]['slice'](0x0,_0x5dab9c),_0x69ebad[0x2]=_0x1d8c23['slice'](0x0,_0x5dab9c)),_0x69ebad['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x30bec5){
var _0x39b531=_0x30bec5['replace'](_0x25cabf,_0x585c3f)['toLowerCase']();
return'*'===_0x30bec5?function(){
return!0x0;

}:function(_0x321de2){
return _0x321de2['nodeName']&&_0x321de2['nodeName']['toLowerCase']()===_0x39b531;

};

},'CLASS':function(_0x75cc0c){
var _0x335c45=_0x50c18f[_0x75cc0c+'\x20'];
return _0x335c45||(_0x335c45=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x75cc0c+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x50c18f(_0x75cc0c,function(_0x14cd6d){
return _0x335c45['test']('string'==typeof _0x14cd6d['className']&&_0x14cd6d['className']||'undefined'!=typeof _0x14cd6d['getAttribute']&&_0x14cd6d['getAttribute']('class')||'');

});

},'ATTR':function(_0xb87d0a,_0x17ee13,_0x567fa9){
return function(_0x2aae84){
return _0x2aae84=_0x307af9['attr'](_0x2aae84,_0xb87d0a),null==_0x2aae84?'!='===_0x17ee13:!_0x17ee13||(_0x2aae84+='','='===_0x17ee13?_0x2aae84===_0x567fa9:'!='===_0x17ee13?_0x2aae84!==_0x567fa9:'^='===_0x17ee13?_0x567fa9&&0x0===_0x2aae84['indexOf'](_0x567fa9):'*='===_0x17ee13?_0x567fa9&&-0x1<_0x2aae84['indexOf'](_0x567fa9):'$='===_0x17ee13?_0x567fa9&&_0x2aae84['slice'](-_0x567fa9['length'])===_0x567fa9:'~='===_0x17ee13?-0x1<('\x20'+_0x2aae84['replace'](_0xc197e9,'\x20')+'\x20')['indexOf'](_0x567fa9):'|='===_0x17ee13&&(_0x2aae84===_0x567fa9||_0x2aae84['slice'](0x0,_0x567fa9['length']+0x1)===_0x567fa9+'-'));

};

},'CHILD':function(_0x408d30,_0x12bc45,_0x9ed21,_0x24f17a,_0x1a5096){
var _0x13f071='nth'!==_0x408d30['slice'](0x0,0x3),_0x72f1a9='last'!==_0x408d30['slice'](-0x4),_0xdacb0c='of-type'===_0x12bc45;
return 0x1===_0x24f17a&&0x0===_0x1a5096?function(_0x249d05){
return!!_0x249d05['parentNode'];

}:function(_0x2860bd,_0x39257c,_0x1c37b3){
var _0x158dc7,_0x49ba40,_0xed44e8,_0x56f90d,_0x5c7b44,_0x4ea2a7;
_0x39257c=_0x13f071!==_0x72f1a9?'nextSibling':'previousSibling';
var _0x3fcc6c=_0x2860bd['parentNode'],_0x798e69=_0xdacb0c&&_0x2860bd['nodeName']['toLowerCase']();
_0x1c37b3=!_0x1c37b3&&!_0xdacb0c;
var _0x24ad94=!0x1;
if(_0x3fcc6c){
if(_0x13f071){
for(;
_0x39257c;
){
for(_0x56f90d=_0x2860bd;
_0x56f90d=_0x56f90d[_0x39257c];
)if(_0xdacb0c?_0x56f90d['nodeName']['toLowerCase']()===_0x798e69:0x1===_0x56f90d['nodeType'])return!0x1;
_0x4ea2a7=_0x39257c='only'===_0x408d30&&!_0x4ea2a7&&'nextSibling';

}return!0x0;

}if(_0x4ea2a7=[_0x72f1a9?_0x3fcc6c['firstChild']:_0x3fcc6c['lastChild']],_0x72f1a9&&_0x1c37b3){
_0x56f90d=_0x3fcc6c,_0xed44e8=_0x56f90d[_0x425721]||(_0x56f90d[_0x425721]={

}),_0x49ba40=_0xed44e8[_0x56f90d['uniqueID']]||(_0xed44e8[_0x56f90d['uniqueID']]={

}),_0x158dc7=_0x49ba40[_0x408d30]||[],_0x24ad94=(_0x5c7b44=_0x158dc7[0x0]===_0x41332a&&_0x158dc7[0x1])&&_0x158dc7[0x2];
for(_0x56f90d=_0x5c7b44&&_0x3fcc6c['childNodes'][_0x5c7b44];
_0x56f90d=++_0x5c7b44&&_0x56f90d&&_0x56f90d[_0x39257c]||(_0x24ad94=_0x5c7b44=0x0)||_0x4ea2a7['pop']();
)if(0x1===_0x56f90d['nodeType']&&++_0x24ad94&&_0x56f90d===_0x2860bd){
_0x49ba40[_0x408d30]=[_0x41332a,_0x5c7b44,_0x24ad94];
break;

}
}else{
if(_0x1c37b3&&(_0x56f90d=_0x2860bd,_0xed44e8=_0x56f90d[_0x425721]||(_0x56f90d[_0x425721]={

}),_0x49ba40=_0xed44e8[_0x56f90d['uniqueID']]||(_0xed44e8[_0x56f90d['uniqueID']]={

}),_0x158dc7=_0x49ba40[_0x408d30]||[],_0x5c7b44=_0x158dc7[0x0]===_0x41332a&&_0x158dc7[0x1],_0x24ad94=_0x5c7b44),!0x1===_0x24ad94){
for(;
(_0x56f90d=++_0x5c7b44&&_0x56f90d&&_0x56f90d[_0x39257c]||(_0x24ad94=_0x5c7b44=0x0)||_0x4ea2a7['pop']())&&(!(_0xdacb0c?_0x56f90d['nodeName']['toLowerCase']()===_0x798e69:0x1===_0x56f90d['nodeType'])||!++_0x24ad94||!(_0x1c37b3&&(_0xed44e8=_0x56f90d[_0x425721]||(_0x56f90d[_0x425721]={

}),_0x49ba40=_0xed44e8[_0x56f90d['uniqueID']]||(_0xed44e8[_0x56f90d['uniqueID']]={

}),_0x49ba40[_0x408d30]=[_0x41332a,_0x24ad94]),_0x56f90d===_0x2860bd));
);

}
}return _0x24ad94-=_0x1a5096,_0x24ad94===_0x24f17a||0x0===_0x24ad94%_0x24f17a&&0x0<=_0x24ad94/_0x24f17a;

}
};

},'PSEUDO':function(_0x1eb419,_0x2b840){
var _0x5aa87b,_0x4c4093=_0x30329a['pseudos'][_0x1eb419]||_0x30329a['setFilters'][_0x1eb419['toLowerCase']()]||_0x307af9['error']('unsupported\x20pseudo:\x20'+_0x1eb419);
return _0x4c4093[_0x425721]?_0x4c4093(_0x2b840):0x1<_0x4c4093['length']?(_0x5aa87b=[_0x1eb419,_0x1eb419,'',_0x2b840],_0x30329a['setFilters']['hasOwnProperty'](_0x1eb419['toLowerCase']())?_0xfbb867(function(_0x5f39c4,_0x10b25b){
for(var _0x2b9bb2,_0x21a292=_0x4c4093(_0x5f39c4,_0x2b840),_0x2bb011=_0x21a292['length'];
_0x2bb011--;
)_0x2b9bb2=_0x10a635(_0x5f39c4,_0x21a292[_0x2bb011]),_0x5f39c4[_0x2b9bb2]=!(_0x10b25b[_0x2b9bb2]=_0x21a292[_0x2bb011]);

}):function(_0x1c4f4e){
return _0x4c4093(_0x1c4f4e,0x0,_0x5aa87b);

}):_0x4c4093;

}
},'pseudos':{
'not':_0xfbb867(function(_0x52d17c){
var _0x5551d3=[],_0x876e9d=[],_0x2bc12e=_0x515708(_0x52d17c['replace'](_0x54c8b7,'$1'));
return _0x2bc12e[_0x425721]?_0xfbb867(function(_0x3cbc4b,_0x2c3b61,_0x5695f2,_0x251b18){
var _0x3d2922;
_0x5695f2=_0x2bc12e(_0x3cbc4b,null,_0x251b18,[]);
for(_0x251b18=_0x3cbc4b['length'];
_0x251b18--;
)(_0x3d2922=_0x5695f2[_0x251b18])&&(_0x3cbc4b[_0x251b18]=!(_0x2c3b61[_0x251b18]=_0x3d2922));

}):function(_0x49e8f1,_0x387bde,_0x2cd3d9){
return _0x5551d3[0x0]=_0x49e8f1,_0x2bc12e(_0x5551d3,null,_0x2cd3d9,_0x876e9d),_0x5551d3[0x0]=null,!_0x876e9d['pop']();

};

}),'has':_0xfbb867(function(_0x581077){
return function(_0x41993e){
return 0x0<_0x307af9(_0x581077,_0x41993e)['length'];

};

}),'contains':_0xfbb867(function(_0x4f2d78){
return _0x4f2d78=_0x4f2d78['replace'](_0x25cabf,_0x585c3f),function(_0x220095){
return-0x1<(_0x220095['textContent']||_0x220095['innerText']||_0xc89b8(_0x220095))['indexOf'](_0x4f2d78);

};

}),'lang':_0xfbb867(function(_0x121ac2){
return _0x5f12b2['test'](_0x121ac2||'')||_0x307af9['error']('unsupported\x20lang:\x20'+_0x121ac2),_0x121ac2=_0x121ac2['replace'](_0x25cabf,_0x585c3f)['toLowerCase'](),function(_0x4e9fd9){
var _0x21ba7c;
do if(_0x21ba7c=_0x14d993?_0x4e9fd9['lang']:_0x4e9fd9['getAttribute']('xml:lang')||_0x4e9fd9['getAttribute']('lang'))return _0x21ba7c=_0x21ba7c['toLowerCase'](),_0x21ba7c===_0x121ac2||0x0===_0x21ba7c['indexOf'](_0x121ac2+'-');
while((_0x4e9fd9=_0x4e9fd9['parentNode'])&&0x1===_0x4e9fd9['nodeType']);
return!0x1;

};

}),'target':function(_0x3e42b8){
var _0xe4382e=_0x2a26c5['location']&&_0x2a26c5['location']['hash'];
return _0xe4382e&&_0xe4382e['slice'](0x1)===_0x3e42b8['id'];

},'root':function(_0x4faa27){
return _0x4faa27===_0x4ffe06;

},'focus':function(_0x3d5805){
return _0x3d5805===_0x261f4d['activeElement']&&(!_0x261f4d['hasFocus']||_0x261f4d['hasFocus']())&&!(!_0x3d5805['type']&&!_0x3d5805['href']&&!~_0x3d5805['tabIndex']);

},'enabled':_0x379e1e(!0x1),'disabled':_0x379e1e(!0x0),'checked':function(_0x238777){
var _0x3ec232=_0x238777['nodeName']['toLowerCase']();
return'input'===_0x3ec232&&!!_0x238777['checked']||'option'===_0x3ec232&&!!_0x238777['selected'];

},'selected':function(_0x34a08b){
return _0x34a08b['parentNode']&&_0x34a08b['parentNode']['selectedIndex'],!0x0===_0x34a08b['selected'];

},'empty':function(_0x4e1530){
for(_0x4e1530=_0x4e1530['firstChild'];
_0x4e1530;
_0x4e1530=_0x4e1530['nextSibling'])if(0x6>_0x4e1530['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x13e99a){
return!_0x30329a['pseudos']['empty'](_0x13e99a);

},'header':function(_0x22cb35){
return _0x4a823d['test'](_0x22cb35['nodeName']);

},'input':function(_0x22c987){
return _0x25308c['test'](_0x22c987['nodeName']);

},'button':function(_0x36de76){
var _0x19baf9=_0x36de76['nodeName']['toLowerCase']();
return'input'===_0x19baf9&&'button'===_0x36de76['type']||'button'===_0x19baf9;

},'text':function(_0x38ae41){
var _0x517d24;
return'input'===_0x38ae41['nodeName']['toLowerCase']()&&'text'===_0x38ae41['type']&&(null==(_0x517d24=_0x38ae41['getAttribute']('type'))||'text'===_0x517d24['toLowerCase']());

},'first':_0x3a4907(function(){
return[0x0];

}),'last':_0x3a4907(function(_0x25fcb7,_0x3e52e1){
return[_0x3e52e1-0x1];

}),'eq':_0x3a4907(function(_0xb7340a,_0x3329df,_0x289ff0){
return[0x0>_0x289ff0?_0x289ff0+_0x3329df:_0x289ff0];

}),'even':_0x3a4907(function(_0x9f7f2f,_0xefdee1){
for(var _0x21e348=0x0;
_0x21e348<_0xefdee1;
_0x21e348+=0x2)_0x9f7f2f['push'](_0x21e348);
return _0x9f7f2f;

}),'odd':_0x3a4907(function(_0x3214d3,_0x550e18){
for(var _0x128490=0x1;
_0x128490<_0x550e18;
_0x128490+=0x2)_0x3214d3['push'](_0x128490);
return _0x3214d3;

}),'lt':_0x3a4907(function(_0x37b745,_0x1874d5,_0x110607){
for(_0x1874d5=0x0>_0x110607?_0x110607+_0x1874d5:_0x110607;
0x0<=--_0x1874d5;
)_0x37b745['push'](_0x1874d5);
return _0x37b745;

}),'gt':_0x3a4907(function(_0x424278,_0x3d0dec,_0x4c0207){
for(_0x4c0207=0x0>_0x4c0207?_0x4c0207+_0x3d0dec:_0x4c0207;
++_0x4c0207<_0x3d0dec;
)_0x424278['push'](_0x4c0207);
return _0x424278;

})
}
},_0x30329a['pseudos']['nth']=_0x30329a['pseudos']['eq'];
for(_0x484379 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x30329a['pseudos'][_0x484379]=_0x162d33(_0x484379);
for(_0x484379 in{
'submit':!0x0,'reset':!0x0
})_0x30329a['pseudos'][_0x484379]=_0x1c27f2(_0x484379);
_0x1a9453['prototype']=_0x30329a['filters']=_0x30329a['pseudos'],_0x30329a['setFilters']=new _0x1a9453(),_0x565ebb=_0x307af9['tokenize']=function(_0x2b4633,_0x14fcde){
var _0x4bcbec,_0x305de6,_0x3481a5,_0x3c8595,_0x363777,_0x23f464,_0x4d5756;
if(_0x363777=_0x3a80ad[_0x2b4633+'\x20'])return _0x14fcde?0x0:_0x363777['slice'](0x0);
_0x363777=_0x2b4633,_0x23f464=[];
for(_0x4d5756=_0x30329a['preFilter'];
_0x363777;
){
_0x4bcbec&&!(_0x305de6=_0x41cfd0['exec'](_0x363777))||(_0x305de6&&(_0x363777=_0x363777['slice'](_0x305de6[0x0]['length'])||_0x363777),_0x23f464['push'](_0x3481a5=[])),_0x4bcbec=!0x1,(_0x305de6=_0x449a84['exec'](_0x363777))&&(_0x4bcbec=_0x305de6['shift'](),_0x3481a5['push']({
'value':_0x4bcbec,'type':_0x305de6[0x0]['replace'](_0x54c8b7,'\x20')
}),_0x363777=_0x363777['slice'](_0x4bcbec['length']));
for(_0x3c8595 in _0x30329a['filter'])!(_0x305de6=_0x5d8692[_0x3c8595]['exec'](_0x363777))||_0x4d5756[_0x3c8595]&&!(_0x305de6=_0x4d5756[_0x3c8595](_0x305de6))||(_0x4bcbec=_0x305de6['shift'](),_0x3481a5['push']({
'value':_0x4bcbec,'type':_0x3c8595,'matches':_0x305de6
}),_0x363777=_0x363777['slice'](_0x4bcbec['length']));
if(!_0x4bcbec)break;

}return _0x14fcde?_0x363777['length']:_0x363777?_0x307af9['error'](_0x2b4633):_0x3a80ad(_0x2b4633,_0x23f464)['slice'](0x0);

},_0x2f8b34=(_0x515708=_0x307af9['compile']=function(_0x26864e,_0x8885bb){
var _0x2409c9,_0x54f9a9=[],_0x5908ef=[],_0xb28861=_0x292651[_0x26864e+'\x20'];
if(!_0xb28861){
_0x8885bb||(_0x8885bb=_0x565ebb(_0x26864e));
for(_0x2409c9=_0x8885bb['length'];
_0x2409c9--;
)_0xb28861=_0x56b788(_0x8885bb[_0x2409c9]),_0xb28861[_0x425721]?_0x54f9a9['push'](_0xb28861):_0x5908ef['push'](_0xb28861);
_0x2409c9=_0x292651;
var _0x2f34da=0x0<_0x54f9a9['length'],_0x2a085b=0x0<_0x5908ef['length'],_0xb28861=function(_0x1c23c3,_0x23a22e,_0x270b8c,_0x161da5,_0x38bcbb){
var _0x39da41,_0x42f150,_0x262f7f,_0x741570=0x0,_0x1b2539='0',_0x3752dc=_0x1c23c3&&[],_0x5201b2=[],_0x458ae9=_0x4b47ab,_0x3b594a=_0x1c23c3||_0x2a085b&&_0x30329a['find']['TAG']('*',_0x38bcbb),_0x314570=_0x41332a+=null==_0x458ae9?0x1:Math['random']()||0.1,_0x3b91ee=_0x3b594a['length'];
for(_0x38bcbb&&(_0x4b47ab=_0x23a22e===_0x261f4d||_0x23a22e||_0x38bcbb);
_0x1b2539!==_0x3b91ee&&null!=(_0x39da41=_0x3b594a[_0x1b2539]);
_0x1b2539++){
if(_0x2a085b&&_0x39da41){
_0x42f150=0x0;
for(_0x23a22e||_0x39da41['ownerDocument']===_0x261f4d||(_0x37ec7d(_0x39da41),_0x270b8c=!_0x14d993);
_0x262f7f=_0x5908ef[_0x42f150++];
)if(_0x262f7f(_0x39da41,_0x23a22e||_0x261f4d,_0x270b8c)){
_0x161da5['push'](_0x39da41);
break;

}_0x38bcbb&&(_0x41332a=_0x314570);

}_0x2f34da&&((_0x39da41=!_0x262f7f&&_0x39da41)&&_0x741570--,_0x1c23c3&&_0x3752dc['push'](_0x39da41));

}if(_0x741570+=_0x1b2539,_0x2f34da&&_0x1b2539!==_0x741570){
for(_0x42f150=0x0;
_0x262f7f=_0x54f9a9[_0x42f150++];
)_0x262f7f(_0x3752dc,_0x5201b2,_0x23a22e,_0x270b8c);
if(_0x1c23c3){
if(0x0<_0x741570){
for(;
_0x1b2539--;
)_0x3752dc[_0x1b2539]||_0x5201b2[_0x1b2539]||(_0x5201b2[_0x1b2539]=_0x1eaa98['call'](_0x161da5));

}_0x5201b2=_0x2a02d2(_0x5201b2);

}_0x1928ee['apply'](_0x161da5,_0x5201b2),_0x38bcbb&&!_0x1c23c3&&0x0<_0x5201b2['length']&&0x1<_0x741570+_0x54f9a9['length']&&_0x307af9['uniqueSort'](_0x161da5);

}return _0x38bcbb&&(_0x41332a=_0x314570,_0x4b47ab=_0x458ae9),_0x3752dc;

},_0xb28861=_0x2f34da?_0xfbb867(_0xb28861):_0xb28861,_0xb28861=_0x2409c9(_0x26864e,_0xb28861);
_0xb28861['selector']=_0x26864e;

}return _0xb28861;

},_0x3f5ee3=_0x307af9['select']=function(_0x3f581b,_0x3c7b74,_0x58e559,_0xbac96a){
var _0xe0f0f2,_0x4989fe,_0x286e81,_0xb3d8a1,_0x4d26ac,_0x54ccaf='function'==typeof _0x3f581b&&_0x3f581b,_0x20c3e8=!_0xbac96a&&_0x565ebb(_0x3f581b=_0x54ccaf['selector']||_0x3f581b);
if(_0x58e559=_0x58e559||[],0x1===_0x20c3e8['length']){
if(_0x4989fe=_0x20c3e8[0x0]=_0x20c3e8[0x0]['slice'](0x0),0x2<_0x4989fe['length']&&'ID'===(_0x286e81=_0x4989fe[0x0])['type']&&0x9===_0x3c7b74['nodeType']&&_0x14d993&&_0x30329a['relative'][_0x4989fe[0x1]['type']]){
if(_0x3c7b74=(_0x30329a['find']['ID'](_0x286e81['matches'][0x0]['replace'](_0x25cabf,_0x585c3f),_0x3c7b74)||[])[0x0],!_0x3c7b74)return _0x58e559;
_0x54ccaf&&(_0x3c7b74=_0x3c7b74['parentNode']),_0x3f581b=_0x3f581b['slice'](_0x4989fe['shift']()['value']['length']);

}for(_0xe0f0f2=_0x5d8692['needsContext']['test'](_0x3f581b)?0x0:_0x4989fe['length'];
_0xe0f0f2--&&!(_0x286e81=_0x4989fe[_0xe0f0f2],_0x30329a['relative'][_0xb3d8a1=_0x286e81['type']]);
)if((_0x4d26ac=_0x30329a['find'][_0xb3d8a1])&&(_0xbac96a=_0x4d26ac(_0x286e81['matches'][0x0]['replace'](_0x25cabf,_0x585c3f),_0x23de69['test'](_0x4989fe[0x0]['type'])&&_0x141022(_0x3c7b74['parentNode'])||_0x3c7b74))){
if(_0x4989fe['splice'](_0xe0f0f2,0x1),_0x3f581b=_0xbac96a['length']&&_0x4d6f0d(_0x4989fe),!_0x3f581b)return _0x1928ee['apply'](_0x58e559,_0xbac96a),_0x58e559;
break;

}
}return(_0x54ccaf||_0x515708(_0x3f581b,_0x20c3e8))(_0xbac96a,_0x3c7b74,!_0x14d993,_0x58e559,!_0x3c7b74||_0x23de69['test'](_0x3f581b)&&_0x141022(_0x3c7b74['parentNode'])||_0x3c7b74),_0x58e559;

},_0x43028e['sortStable']=_0x425721['split']('')['sort'](_0x5b17be)['join']('')===_0x425721,_0x43028e['detectDuplicates']=!!_0xb1f6d1,_0x37ec7d(),_0x43028e['sortDetached']=_0x289f38(function(_0x443cc2){
return 0x1&_0x443cc2['compareDocumentPosition'](_0x261f4d['createElement']('fieldset'));

}),_0x289f38(function(_0x2e01cd){
return _0x2e01cd['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x2e01cd['firstChild']['getAttribute']('href');

})||_0x4e9176('type|href|height|width',function(_0x1953f0,_0x510022,_0x21be3b){
if(!_0x21be3b)return _0x1953f0['getAttribute'](_0x510022,'type'===_0x510022['toLowerCase']()?0x1:0x2);

}),_0x43028e['attributes']&&_0x289f38(function(_0x19657d){
return _0x19657d['innerHTML']='<input/>',_0x19657d['firstChild']['setAttribute']('value',''),''===_0x19657d['firstChild']['getAttribute']('value');

})||_0x4e9176('value',function(_0x52b853,_0x14a187,_0x27cbdb){
if(!_0x27cbdb&&'input'===_0x52b853['nodeName']['toLowerCase']())return _0x52b853['defaultValue'];

}),_0x289f38(function(_0x33fc60){
return null==_0x33fc60['getAttribute']('disabled');

})||_0x4e9176('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x238f27,_0x16bb54,_0x5884ba){
var _0x455432;
if(!_0x5884ba)return!0x0===_0x238f27[_0x16bb54]?_0x16bb54['toLowerCase']():(_0x455432=_0x238f27['getAttributeNode'](_0x16bb54))&&_0x455432['specified']?_0x455432['value']:null;

}),_0x307af9),_0x1813fa['find']=_0x2f8b34,_0x1813fa['expr']=_0x2f8b34['selectors'],_0x1813fa['expr'][':']=_0x1813fa['expr']['pseudos'],_0x1813fa['uniqueSort']=_0x1813fa['unique']=_0x2f8b34['uniqueSort'],_0x1813fa['text']=_0x2f8b34['getText'],_0x1813fa['isXMLDoc']=_0x2f8b34['isXML'],_0x1813fa['contains']=_0x2f8b34['contains'],_0x1813fa['escapeSelector']=_0x2f8b34['escape'];
var _0x16147f=function(_0x37554f,_0x364340,_0xee8b3e){
for(var _0x562fd6=[],_0x5ecd7b=void 0x0!==_0xee8b3e;
(_0x37554f=_0x37554f[_0x364340])&&0x9!==_0x37554f['nodeType'];
)if(0x1===_0x37554f['nodeType']){
if(_0x5ecd7b&&_0x1813fa(_0x37554f)['is'](_0xee8b3e))break;
_0x562fd6['push'](_0x37554f);

}return _0x562fd6;

},_0x4e13cc=function(_0x229496,_0x11f399){
for(var _0x40d10b=[];
_0x229496;
_0x229496=_0x229496['nextSibling'])0x1===_0x229496['nodeType']&&_0x229496!==_0x11f399&&_0x40d10b['push'](_0x229496);
return _0x40d10b;

},_0x289ea6=_0x1813fa['expr']['match']['needsContext'],_0x1d3b37=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x409d1b=/^.[^:#\[\.,]*$/;
_0x1813fa['filter']=function(_0x3f526f,_0x43301f,_0x3f942f){
var _0x4ca6b1=_0x43301f[0x0];
return _0x3f942f&&(_0x3f526f=':not('+_0x3f526f+')'),0x1===_0x43301f['length']&&0x1===_0x4ca6b1['nodeType']?_0x1813fa['find']['matchesSelector'](_0x4ca6b1,_0x3f526f)?[_0x4ca6b1]:[]:_0x1813fa['find']['matches'](_0x3f526f,_0x1813fa['grep'](_0x43301f,function(_0x441166){
return 0x1===_0x441166['nodeType'];

}));

},_0x1813fa['fn']['extend']({
'find':function(_0x53c038){
var _0x101c5c,_0x3e9f5a,_0x2c4566=this['length'],_0x5d29d1=this;
if('string'!=typeof _0x53c038)return this['pushStack'](_0x1813fa(_0x53c038)['filter'](function(){
for(_0x101c5c=0x0;
_0x101c5c<_0x2c4566;
_0x101c5c++)if(_0x1813fa['contains'](_0x5d29d1[_0x101c5c],this))return!0x0;

}));
_0x3e9f5a=this['pushStack']([]);
for(_0x101c5c=0x0;
_0x101c5c<_0x2c4566;
_0x101c5c++)_0x1813fa['find'](_0x53c038,_0x5d29d1[_0x101c5c],_0x3e9f5a);
return 0x1<_0x2c4566?_0x1813fa['uniqueSort'](_0x3e9f5a):_0x3e9f5a;

},'filter':function(_0x1332e0){
return this['pushStack'](_0x33589d(this,_0x1332e0||[],!0x1));

},'not':function(_0x2d704a){
return this['pushStack'](_0x33589d(this,_0x2d704a||[],!0x0));

},'is':function(_0x34e609){
return!!_0x33589d(this,'string'==typeof _0x34e609&&_0x289ea6['test'](_0x34e609)?_0x1813fa(_0x34e609):_0x34e609||[],!0x1)['length'];

}
});
var _0x3cd810,_0x11aa0f=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x1813fa['fn']['init']=function(_0x4791b3,_0x4a9cb7,_0x5746a2){
var _0x222738,_0x4dfe52;
if(!_0x4791b3)return this;
if(_0x5746a2=_0x5746a2||_0x3cd810,'string'==typeof _0x4791b3){
if(_0x222738='<'===_0x4791b3[0x0]&&'>'===_0x4791b3[_0x4791b3['length']-0x1]&&0x3<=_0x4791b3['length']?[null,_0x4791b3,null]:_0x11aa0f['exec'](_0x4791b3),!_0x222738||!_0x222738[0x1]&&_0x4a9cb7)return!_0x4a9cb7||_0x4a9cb7['jquery']?(_0x4a9cb7||_0x5746a2)['find'](_0x4791b3):this['constructor'](_0x4a9cb7)['find'](_0x4791b3);
if(_0x222738[0x1]){
if(_0x4a9cb7=_0x4a9cb7 instanceof _0x1813fa?_0x4a9cb7[0x0]:_0x4a9cb7,_0x1813fa['merge'](this,_0x1813fa['parseHTML'](_0x222738[0x1],_0x4a9cb7&&_0x4a9cb7['nodeType']?_0x4a9cb7['ownerDocument']||_0x4a9cb7:_0x5d3760,!0x0)),_0x1d3b37['test'](_0x222738[0x1])&&_0x1813fa['isPlainObject'](_0x4a9cb7)){
for(_0x222738 in _0x4a9cb7)_0x1813fa['isFunction'](this[_0x222738])?this[_0x222738](_0x4a9cb7[_0x222738]):this['attr'](_0x222738,_0x4a9cb7[_0x222738]);

}return this;

}return _0x4dfe52=_0x5d3760['getElementById'](_0x222738[0x2]),_0x4dfe52&&(this[0x0]=_0x4dfe52,this['length']=0x1),this;

}return _0x4791b3['nodeType']?(this[0x0]=_0x4791b3,this['length']=0x1,this):_0x1813fa['isFunction'](_0x4791b3)?void 0x0!==_0x5746a2['ready']?_0x5746a2['ready'](_0x4791b3):_0x4791b3(_0x1813fa):_0x1813fa['makeArray'](_0x4791b3,this);

})['prototype']=_0x1813fa['fn'],_0x3cd810=_0x1813fa(_0x5d3760);
var _0x5c6f9d=/^(?:parents|prev(?:Until|All))/,_0xaa0c57={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x1813fa['fn']['extend']({
'has':function(_0x4ac205){
var _0x5b9095=_0x1813fa(_0x4ac205,this),_0x4bacec=_0x5b9095['length'];
return this['filter'](function(){
for(var _0x1ed930=0x0;
_0x1ed930<_0x4bacec;
_0x1ed930++)if(_0x1813fa['contains'](this,_0x5b9095[_0x1ed930]))return!0x0;

});

},'closest':function(_0x4bf878,_0x151549){
var _0x334df6,_0xdec3fb=0x0,_0x12361e=this['length'],_0x64ee43=[],_0x37c736='string'!=typeof _0x4bf878&&_0x1813fa(_0x4bf878);
if(!_0x289ea6['test'](_0x4bf878)){
for(;
_0xdec3fb<_0x12361e;
_0xdec3fb++)for(_0x334df6=this[_0xdec3fb];
_0x334df6&&_0x334df6!==_0x151549;
_0x334df6=_0x334df6['parentNode'])if(0xb>_0x334df6['nodeType']&&(_0x37c736?-0x1<_0x37c736['index'](_0x334df6):0x1===_0x334df6['nodeType']&&_0x1813fa['find']['matchesSelector'](_0x334df6,_0x4bf878))){
_0x64ee43['push'](_0x334df6);
break;

}
}return this['pushStack'](0x1<_0x64ee43['length']?_0x1813fa['uniqueSort'](_0x64ee43):_0x64ee43);

},'index':function(_0x231e90){
return _0x231e90?'string'==typeof _0x231e90?_0x22c7d3['call'](_0x1813fa(_0x231e90),this[0x0]):_0x22c7d3['call'](this,_0x231e90['jquery']?_0x231e90[0x0]:_0x231e90):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x46e518,_0x70dca1){
return this['pushStack'](_0x1813fa['uniqueSort'](_0x1813fa['merge'](this['get'](),_0x1813fa(_0x46e518,_0x70dca1))));

},'addBack':function(_0x5b8d92){
return this['add'](null==_0x5b8d92?this['prevObject']:this['prevObject']['filter'](_0x5b8d92));

}
}),_0x1813fa['each']({
'parent':function(_0x23eeef){
return(_0x23eeef=_0x23eeef['parentNode'])&&0xb!==_0x23eeef['nodeType']?_0x23eeef:null;

},'parents':function(_0x2efacf){
return _0x16147f(_0x2efacf,'parentNode');

},'parentsUntil':function(_0xbebd42,_0x1b2f1d,_0x428fd6){
return _0x16147f(_0xbebd42,'parentNode',_0x428fd6);

},'next':function(_0x21a88c){
return _0x44c334(_0x21a88c,'nextSibling');

},'prev':function(_0x3e8076){
return _0x44c334(_0x3e8076,'previousSibling');

},'nextAll':function(_0x25bc02){
return _0x16147f(_0x25bc02,'nextSibling');

},'prevAll':function(_0x4e27f7){
return _0x16147f(_0x4e27f7,'previousSibling');

},'nextUntil':function(_0x2979d3,_0x49d5c2,_0x4fa98b){
return _0x16147f(_0x2979d3,'nextSibling',_0x4fa98b);

},'prevUntil':function(_0x509678,_0x2584cc,_0x44621f){
return _0x16147f(_0x509678,'previousSibling',_0x44621f);

},'siblings':function(_0x3894f9){
return _0x4e13cc((_0x3894f9['parentNode']||{

})['firstChild'],_0x3894f9);

},'children':function(_0x18d5f6){
return _0x4e13cc(_0x18d5f6['firstChild']);

},'contents':function(_0x18298e){
return _0x3e392b(_0x18298e,'iframe')?_0x18298e['contentDocument']:(_0x3e392b(_0x18298e,'template')&&(_0x18298e=_0x18298e['content']||_0x18298e),_0x1813fa['merge']([],_0x18298e['childNodes']));

}
},function(_0x360723,_0x30b7b2){
_0x1813fa['fn'][_0x360723]=function(_0x1a2967,_0x51fffa){
var _0x3be8c8=_0x1813fa['map'](this,_0x30b7b2,_0x1a2967);
return'Until'!==_0x360723['slice'](-0x5)&&(_0x51fffa=_0x1a2967),_0x51fffa&&'string'==typeof _0x51fffa&&(_0x3be8c8=_0x1813fa['filter'](_0x51fffa,_0x3be8c8)),0x1<this['length']&&(_0xaa0c57[_0x360723]||_0x1813fa['uniqueSort'](_0x3be8c8),_0x5c6f9d['test'](_0x360723)&&_0x3be8c8['reverse']()),this['pushStack'](_0x3be8c8);

};

});
var _0x35262d=/[^\x20\t\r\n\f]+/g;
_0x1813fa['Callbacks']=function(_0x1e7197){
var _0x594a76;
if('string'==typeof _0x1e7197){
var _0x4ba93c={

};
_0x594a76=(_0x1813fa['each'](_0x1e7197['match'](_0x35262d)||[],function(_0x1317b6,_0x45de47){
_0x4ba93c[_0x45de47]=!0x0;

}),_0x4ba93c);

}else _0x594a76=_0x1813fa['extend']({

},_0x1e7197);
_0x1e7197=_0x594a76;
var _0x1260f9,_0x48cfb6,_0x14b3c7,_0x51f8ec,_0x4fd1df=[],_0x2a9561=[],_0x4392dc=-0x1,_0x8a533f=function(){
_0x51f8ec=_0x51f8ec||_0x1e7197['once'];
for(_0x14b3c7=_0x1260f9=!0x0;
_0x2a9561['length'];
_0x4392dc=-0x1)for(_0x48cfb6=_0x2a9561['shift']();
++_0x4392dc<_0x4fd1df['length'];
)!0x1===_0x4fd1df[_0x4392dc]['apply'](_0x48cfb6[0x0],_0x48cfb6[0x1])&&_0x1e7197['stopOnFalse']&&(_0x4392dc=_0x4fd1df['length'],_0x48cfb6=!0x1);
_0x1e7197['memory']||(_0x48cfb6=!0x1),_0x1260f9=!0x1,_0x51f8ec&&(_0x4fd1df=_0x48cfb6?[]:'');

},_0x2c4811={
'add':function(){
return _0x4fd1df&&(_0x48cfb6&&!_0x1260f9&&(_0x4392dc=_0x4fd1df['length']-0x1,_0x2a9561['push'](_0x48cfb6)),function _0x1c28ce(_0x2674a5){
_0x1813fa['each'](_0x2674a5,function(_0x380b4e,_0x4e86e5){
_0x1813fa['isFunction'](_0x4e86e5)?_0x1e7197['unique']&&_0x2c4811['has'](_0x4e86e5)||_0x4fd1df['push'](_0x4e86e5):_0x4e86e5&&_0x4e86e5['length']&&'string'!==_0x1813fa['type'](_0x4e86e5)&&_0x1c28ce(_0x4e86e5);

});

}(arguments),_0x48cfb6&&!_0x1260f9&&_0x8a533f()),this;

},'remove':function(){
return _0x1813fa['each'](arguments,function(_0x5f4eba,_0x3759ec){
for(var _0x32f6bd;
-0x1<(_0x32f6bd=_0x1813fa['inArray'](_0x3759ec,_0x4fd1df,_0x32f6bd));
)_0x4fd1df['splice'](_0x32f6bd,0x1),_0x32f6bd<=_0x4392dc&&_0x4392dc--;

}),this;

},'has':function(_0x2f9b2c){
return _0x2f9b2c?-0x1<_0x1813fa['inArray'](_0x2f9b2c,_0x4fd1df):0x0<_0x4fd1df['length'];

},'empty':function(){
return _0x4fd1df&&(_0x4fd1df=[]),this;

},'disable':function(){
return _0x51f8ec=_0x2a9561=[],_0x4fd1df=_0x48cfb6='',this;

},'disabled':function(){
return!_0x4fd1df;

},'lock':function(){
return _0x51f8ec=_0x2a9561=[],_0x48cfb6||_0x1260f9||(_0x4fd1df=_0x48cfb6=''),this;

},'locked':function(){
return!!_0x51f8ec;

},'fireWith':function(_0x5a3374,_0x412696){
return _0x51f8ec||(_0x412696=_0x412696||[],_0x412696=[_0x5a3374,_0x412696['slice']?_0x412696['slice']():_0x412696],_0x2a9561['push'](_0x412696),_0x1260f9||_0x8a533f()),this;

},'fire':function(){
return _0x2c4811['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x14b3c7;

}
};
return _0x2c4811;

},_0x1813fa['extend']({
'Deferred':function(_0x10af0a){
var _0x328b2d=[['notify','progress',_0x1813fa['Callbacks']('memory'),_0x1813fa['Callbacks']('memory'),0x2],['resolve','done',_0x1813fa['Callbacks']('once\x20memory'),_0x1813fa['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x1813fa['Callbacks']('once\x20memory'),_0x1813fa['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2da5d1='pending',_0x2a02f9={
'state':function(){
return _0x2da5d1;

},'always':function(){
return _0x35c475['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x67f0f7){
return _0x2a02f9['then'](null,_0x67f0f7);

},'pipe':function(){
var _0x5bb535=arguments;
return _0x1813fa['Deferred'](function(_0x3d94d1){
_0x1813fa['each'](_0x328b2d,function(_0x5a2060,_0x42c727){
var _0x489138=_0x1813fa['isFunction'](_0x5bb535[_0x42c727[0x4]])&&_0x5bb535[_0x42c727[0x4]];
_0x35c475[_0x42c727[0x1]](function(){
var _0x3e3a45=_0x489138&&_0x489138['apply'](this,arguments);
_0x3e3a45&&_0x1813fa['isFunction'](_0x3e3a45['promise'])?_0x3e3a45['promise']()['progress'](_0x3d94d1['notify'])['done'](_0x3d94d1['resolve'])['fail'](_0x3d94d1['reject']):_0x3d94d1[_0x42c727[0x0]+'With'](this,_0x489138?[_0x3e3a45]:arguments);

});

}),_0x5bb535=null;

})['promise']();

},'then':function(_0x2c5b64,_0x13f465,_0x18700a){
function _0x4ac6af(_0x52fac9,_0x533abf,_0x6b314,_0x30e752){
return function(){
var _0x543b20=this,_0x29fa5a=arguments,_0x3833c2=function(){
var _0x468247,_0x28bb3c;
if(!(_0x52fac9<_0x3dc453)){
if(_0x468247=_0x6b314['apply'](_0x543b20,_0x29fa5a),_0x468247===_0x533abf['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x28bb3c=_0x468247&&('object'==typeof _0x468247||'function'==typeof _0x468247)&&_0x468247['then'],_0x1813fa['isFunction'](_0x28bb3c)?_0x30e752?_0x28bb3c['call'](_0x468247,_0x4ac6af(_0x3dc453,_0x533abf,_0x16a4a2,_0x30e752),_0x4ac6af(_0x3dc453,_0x533abf,_0x2d2094,_0x30e752)):(_0x3dc453++,_0x28bb3c['call'](_0x468247,_0x4ac6af(_0x3dc453,_0x533abf,_0x16a4a2,_0x30e752),_0x4ac6af(_0x3dc453,_0x533abf,_0x2d2094,_0x30e752),_0x4ac6af(_0x3dc453,_0x533abf,_0x16a4a2,_0x533abf['notifyWith']))):(_0x6b314!==_0x16a4a2&&(_0x543b20=void 0x0,_0x29fa5a=[_0x468247]),(_0x30e752||_0x533abf['resolveWith'])(_0x543b20,_0x29fa5a));

}
},_0x56d196=_0x30e752?_0x3833c2:function(){
try{
_0x3833c2();

}catch(_0x3ecd22){
_0x1813fa['Deferred']['exceptionHook']&&_0x1813fa['Deferred']['exceptionHook'](_0x3ecd22,_0x56d196['stackTrace']),_0x52fac9+0x1>=_0x3dc453&&(_0x6b314!==_0x2d2094&&(_0x543b20=void 0x0,_0x29fa5a=[_0x3ecd22]),_0x533abf['rejectWith'](_0x543b20,_0x29fa5a));

}
};
_0x52fac9?_0x56d196():(_0x1813fa['Deferred']['getStackHook']&&(_0x56d196['stackTrace']=_0x1813fa['Deferred']['getStackHook']()),_0x24ee59['setTimeout'](_0x56d196));

};

}var _0x3dc453=0x0;
return _0x1813fa['Deferred'](function(_0x2894b5){
_0x328b2d[0x0][0x3]['add'](_0x4ac6af(0x0,_0x2894b5,_0x1813fa['isFunction'](_0x18700a)?_0x18700a:_0x16a4a2,_0x2894b5['notifyWith'])),_0x328b2d[0x1][0x3]['add'](_0x4ac6af(0x0,_0x2894b5,_0x1813fa['isFunction'](_0x2c5b64)?_0x2c5b64:_0x16a4a2)),_0x328b2d[0x2][0x3]['add'](_0x4ac6af(0x0,_0x2894b5,_0x1813fa['isFunction'](_0x13f465)?_0x13f465:_0x2d2094));

})['promise']();

},'promise':function(_0x56f9b7){
return null!=_0x56f9b7?_0x1813fa['extend'](_0x56f9b7,_0x2a02f9):_0x2a02f9;

}
},_0x35c475={

};
return _0x1813fa['each'](_0x328b2d,function(_0x2c68b9,_0x34d2f7){
var _0x5b14bd=_0x34d2f7[0x2],_0x3c7bb6=_0x34d2f7[0x5];
_0x2a02f9[_0x34d2f7[0x1]]=_0x5b14bd['add'],_0x3c7bb6&&_0x5b14bd['add'](function(){
_0x2da5d1=_0x3c7bb6;

},_0x328b2d[0x3-_0x2c68b9][0x2]['disable'],_0x328b2d[0x0][0x2]['lock']),_0x5b14bd['add'](_0x34d2f7[0x3]['fire']),_0x35c475[_0x34d2f7[0x0]]=function(){
return _0x35c475[_0x34d2f7[0x0]+'With'](this===_0x35c475?void 0x0:this,arguments),this;

},_0x35c475[_0x34d2f7[0x0]+'With']=_0x5b14bd['fireWith'];

}),_0x2a02f9['promise'](_0x35c475),_0x10af0a&&_0x10af0a['call'](_0x35c475,_0x35c475),_0x35c475;

},'when':function(_0x4b1a42){
var _0x3eaddf=arguments['length'],_0x5f1b5c=_0x3eaddf,_0x48010c=Array(_0x5f1b5c),_0x5525e4=_0x312dd7['call'](arguments),_0x456aaa=_0x1813fa['Deferred'](),_0x4e17c8=function(_0xd3e39c){
return function(_0xbd5400){
_0x48010c[_0xd3e39c]=this,_0x5525e4[_0xd3e39c]=0x1<arguments['length']?_0x312dd7['call'](arguments):_0xbd5400,--_0x3eaddf||_0x456aaa['resolveWith'](_0x48010c,_0x5525e4);

};

};
if(0x1>=_0x3eaddf&&(_0x29c75f(_0x4b1a42,_0x456aaa['done'](_0x4e17c8(_0x5f1b5c))['resolve'],_0x456aaa['reject'],!_0x3eaddf),'pending'===_0x456aaa['state']()||_0x1813fa['isFunction'](_0x5525e4[_0x5f1b5c]&&_0x5525e4[_0x5f1b5c]['then'])))return _0x456aaa['then']();
for(;
_0x5f1b5c--;
)_0x29c75f(_0x5525e4[_0x5f1b5c],_0x4e17c8(_0x5f1b5c),_0x456aaa['reject']);
return _0x456aaa['promise']();

}
});
var _0x39463d=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x1813fa['Deferred']['exceptionHook']=function(_0xdd6930,_0x26a973){
_0x24ee59['console']&&_0x24ee59['console']['warn']&&_0xdd6930&&_0x39463d['test'](_0xdd6930['name'])&&_0x24ee59['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0xdd6930['message'],_0xdd6930['stack'],_0x26a973);

},_0x1813fa['readyException']=function(_0x251a99){
_0x24ee59['setTimeout'](function(){
throw _0x251a99;

});

};
var _0x585d74=_0x1813fa['Deferred']();
_0x1813fa['fn']['ready']=function(_0x198b8a){
return _0x585d74['then'](_0x198b8a)['catch'](function(_0x1f526b){
_0x1813fa['readyException'](_0x1f526b);

}),this;

},_0x1813fa['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x138e43){
(!0x0===_0x138e43?--_0x1813fa['readyWait']:_0x1813fa['isReady'])||(_0x1813fa['isReady']=!0x0,!0x0!==_0x138e43&&0x0<--_0x1813fa['readyWait']||_0x585d74['resolveWith'](_0x5d3760,[_0x1813fa]));

}
}),_0x1813fa['ready']['then']=_0x585d74['then'],'complete'===_0x5d3760['readyState']||'loading'!==_0x5d3760['readyState']&&!_0x5d3760['documentElement']['doScroll']?_0x24ee59['setTimeout'](_0x1813fa['ready']):(_0x5d3760['addEventListener']('DOMContentLoaded',_0x4513ce),_0x24ee59['addEventListener']('load',_0x4513ce));
var _0x123313=function(_0x2a0f13,_0x7d69cc,_0x3203c9,_0x590104,_0x40f11e,_0x1b526b,_0xb0e7b){
var _0x4031f0=0x0,_0x33e186=_0x2a0f13['length'],_0x59baf3=null==_0x3203c9;
if('object'===_0x1813fa['type'](_0x3203c9)){
for(_0x4031f0 in(_0x40f11e=!0x0,_0x3203c9))_0x123313(_0x2a0f13,_0x7d69cc,_0x4031f0,_0x3203c9[_0x4031f0],!0x0,_0x1b526b,_0xb0e7b);

}else{
if(void 0x0!==_0x590104&&(_0x40f11e=!0x0,_0x1813fa['isFunction'](_0x590104)||(_0xb0e7b=!0x0),_0x59baf3&&(_0xb0e7b?(_0x7d69cc['call'](_0x2a0f13,_0x590104),_0x7d69cc=null):(_0x59baf3=_0x7d69cc,_0x7d69cc=function(_0x169b11,_0x1cc260,_0x334819){
return _0x59baf3['call'](_0x1813fa(_0x169b11),_0x334819);

})),_0x7d69cc)){
for(;
_0x4031f0<_0x33e186;
_0x4031f0++)_0x7d69cc(_0x2a0f13[_0x4031f0],_0x3203c9,_0xb0e7b?_0x590104:_0x590104['call'](_0x2a0f13[_0x4031f0],_0x4031f0,_0x7d69cc(_0x2a0f13[_0x4031f0],_0x3203c9)));

}
}return _0x40f11e?_0x2a0f13:_0x59baf3?_0x7d69cc['call'](_0x2a0f13):_0x33e186?_0x7d69cc(_0x2a0f13[0x0],_0x3203c9):_0x1b526b;

},_0x3566e2=function(_0x1d64d5){
return 0x1===_0x1d64d5['nodeType']||0x9===_0x1d64d5['nodeType']||!+_0x1d64d5['nodeType'];

};
_0x5e9749['uid']=0x1,_0x5e9749['prototype']={
'cache':function(_0x15f0dd){
var _0x263fd1=_0x15f0dd[this['expando']];
return _0x263fd1||(_0x263fd1={

},_0x3566e2(_0x15f0dd)&&(_0x15f0dd['nodeType']?_0x15f0dd[this['expando']]=_0x263fd1:Object['defineProperty'](_0x15f0dd,this['expando'],{
'value':_0x263fd1,'configurable':!0x0
}))),_0x263fd1;

},'set':function(_0x1a4ab4,_0x3e6674,_0x58a08d){
var _0x422e06;
_0x1a4ab4=this['cache'](_0x1a4ab4);
if('string'==typeof _0x3e6674)_0x1a4ab4[_0x1813fa['camelCase'](_0x3e6674)]=_0x58a08d;
else{
for(_0x422e06 in _0x3e6674)_0x1a4ab4[_0x1813fa['camelCase'](_0x422e06)]=_0x3e6674[_0x422e06];

}return _0x1a4ab4;

},'get':function(_0x84f387,_0x183199){
return void 0x0===_0x183199?this['cache'](_0x84f387):_0x84f387[this['expando']]&&_0x84f387[this['expando']][_0x1813fa['camelCase'](_0x183199)];

},'access':function(_0x32c5d3,_0x78ba44,_0x2c0a41){
return void 0x0===_0x78ba44||_0x78ba44&&'string'==typeof _0x78ba44&&void 0x0===_0x2c0a41?this['get'](_0x32c5d3,_0x78ba44):(this['set'](_0x32c5d3,_0x78ba44,_0x2c0a41),void 0x0!==_0x2c0a41?_0x2c0a41:_0x78ba44);

},'remove':function(_0x191031,_0x3e9e59){
var _0x1c7f11,_0x5a3e08=_0x191031[this['expando']];
if(void 0x0!==_0x5a3e08){
if(void 0x0!==_0x3e9e59){
Array['isArray'](_0x3e9e59)?_0x3e9e59=_0x3e9e59['map'](_0x1813fa['camelCase']):(_0x3e9e59=_0x1813fa['camelCase'](_0x3e9e59),_0x3e9e59=_0x3e9e59 in _0x5a3e08?[_0x3e9e59]:_0x3e9e59['match'](_0x35262d)||[]);
for(_0x1c7f11=_0x3e9e59['length'];
_0x1c7f11--;
)delete _0x5a3e08[_0x3e9e59[_0x1c7f11]];

}(void 0x0===_0x3e9e59||_0x1813fa['isEmptyObject'](_0x5a3e08))&&(_0x191031['nodeType']?_0x191031[this['expando']]=void 0x0:delete _0x191031[this['expando']]);

}
},'hasData':function(_0x5629b9){
return _0x5629b9=_0x5629b9[this['expando']],void 0x0!==_0x5629b9&&!_0x1813fa['isEmptyObject'](_0x5629b9);

}
};
var _0x4cb44d=new _0x5e9749(),_0x3e403a=new _0x5e9749(),_0x288113=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x5b9ca1=/[A-Z]/g;
_0x1813fa['extend']({
'hasData':function(_0x578d8c){
return _0x3e403a['hasData'](_0x578d8c)||_0x4cb44d['hasData'](_0x578d8c);

},'data':function(_0x21c778,_0x1c3ca8,_0x435b3f){
return _0x3e403a['access'](_0x21c778,_0x1c3ca8,_0x435b3f);

},'removeData':function(_0x36eb28,_0x9fd5cd){
_0x3e403a['remove'](_0x36eb28,_0x9fd5cd);

},'_data':function(_0x5f16af,_0x4cb3c3,_0x38ed59){
return _0x4cb44d['access'](_0x5f16af,_0x4cb3c3,_0x38ed59);

},'_removeData':function(_0x5e2c43,_0x12df66){
_0x4cb44d['remove'](_0x5e2c43,_0x12df66);

}
}),_0x1813fa['fn']['extend']({
'data':function(_0x3c66f2,_0x3fe327){
var _0x47b764,_0x191364,_0x2c5303,_0x17504e=this[0x0],_0x1126a4=_0x17504e&&_0x17504e['attributes'];
if(void 0x0===_0x3c66f2){
if(this['length']&&(_0x2c5303=_0x3e403a['get'](_0x17504e),0x1===_0x17504e['nodeType']&&!_0x4cb44d['get'](_0x17504e,'hasDataAttrs'))){
for(_0x47b764=_0x1126a4['length'];
_0x47b764--;
)_0x1126a4[_0x47b764]&&(_0x191364=_0x1126a4[_0x47b764]['name'],0x0===_0x191364['indexOf']('data-')&&(_0x191364=_0x1813fa['camelCase'](_0x191364['slice'](0x5)),_0xceb968(_0x17504e,_0x191364,_0x2c5303[_0x191364])));
_0x4cb44d['set'](_0x17504e,'hasDataAttrs',!0x0);

}return _0x2c5303;

}return'object'==typeof _0x3c66f2?this['each'](function(){
_0x3e403a['set'](this,_0x3c66f2);

}):_0x123313(this,function(_0x4ad7f5){
var _0x5032c0;
if(_0x17504e&&void 0x0===_0x4ad7f5){
if((_0x5032c0=_0x3e403a['get'](_0x17504e,_0x3c66f2),void 0x0!==_0x5032c0)||(_0x5032c0=_0xceb968(_0x17504e,_0x3c66f2),void 0x0!==_0x5032c0))return _0x5032c0;

}else this['each'](function(){
_0x3e403a['set'](this,_0x3c66f2,_0x4ad7f5);

});

},null,_0x3fe327,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x4279c8){
return this['each'](function(){
_0x3e403a['remove'](this,_0x4279c8);

});

}
}),_0x1813fa['extend']({
'queue':function(_0x5964de,_0x41accc,_0x329c81){
var _0x1e5d23;
if(_0x5964de)return _0x41accc=(_0x41accc||'fx')+'queue',_0x1e5d23=_0x4cb44d['get'](_0x5964de,_0x41accc),_0x329c81&&(!_0x1e5d23||Array['isArray'](_0x329c81)?_0x1e5d23=_0x4cb44d['access'](_0x5964de,_0x41accc,_0x1813fa['makeArray'](_0x329c81)):_0x1e5d23['push'](_0x329c81)),_0x1e5d23||[];

},'dequeue':function(_0x1d62b3,_0x5c468c){
_0x5c468c=_0x5c468c||'fx';
var _0x19d672=_0x1813fa['queue'](_0x1d62b3,_0x5c468c),_0x3ba046=_0x19d672['length'],_0x1886e1=_0x19d672['shift'](),_0x5b3b17=_0x1813fa['_queueHooks'](_0x1d62b3,_0x5c468c),_0x20e01c=function(){
_0x1813fa['dequeue'](_0x1d62b3,_0x5c468c);

};
'inprogress'===_0x1886e1&&(_0x1886e1=_0x19d672['shift'](),_0x3ba046--),_0x1886e1&&('fx'===_0x5c468c&&_0x19d672['unshift']('inprogress'),delete _0x5b3b17['stop'],_0x1886e1['call'](_0x1d62b3,_0x20e01c,_0x5b3b17)),!_0x3ba046&&_0x5b3b17&&_0x5b3b17['empty']['fire']();

},'_queueHooks':function(_0x5e7468,_0x549270){
var _0x3255ca=_0x549270+'queueHooks';
return _0x4cb44d['get'](_0x5e7468,_0x3255ca)||_0x4cb44d['access'](_0x5e7468,_0x3255ca,{
'empty':_0x1813fa['Callbacks']('once\x20memory')['add'](function(){
_0x4cb44d['remove'](_0x5e7468,[_0x549270+'queue',_0x3255ca]);

})
});

}
}),_0x1813fa['fn']['extend']({
'queue':function(_0x705edd,_0x3bb7f2){
var _0xd5786b=0x2;
return'string'!=typeof _0x705edd&&(_0x3bb7f2=_0x705edd,_0x705edd='fx',_0xd5786b--),arguments['length']<_0xd5786b?_0x1813fa['queue'](this[0x0],_0x705edd):void 0x0===_0x3bb7f2?this:this['each'](function(){
var _0x151100=_0x1813fa['queue'](this,_0x705edd,_0x3bb7f2);
_0x1813fa['_queueHooks'](this,_0x705edd),'fx'===_0x705edd&&'inprogress'!==_0x151100[0x0]&&_0x1813fa['dequeue'](this,_0x705edd);

});

},'dequeue':function(_0x1c209a){
return this['each'](function(){
_0x1813fa['dequeue'](this,_0x1c209a);

});

},'clearQueue':function(_0x31775c){
return this['queue'](_0x31775c||'fx',[]);

},'promise':function(_0x34b929,_0x2485e3){
var _0x5ef1eb,_0x1a9904=0x1,_0x4e265b=_0x1813fa['Deferred'](),_0x24955b=this,_0x21360c=this['length'],_0x171d7f=function(){
--_0x1a9904||_0x4e265b['resolveWith'](_0x24955b,[_0x24955b]);

};
'string'!=typeof _0x34b929&&(_0x2485e3=_0x34b929,_0x34b929=void 0x0);
for(_0x34b929=_0x34b929||'fx';
_0x21360c--;
)(_0x5ef1eb=_0x4cb44d['get'](_0x24955b[_0x21360c],_0x34b929+'queueHooks'))&&_0x5ef1eb['empty']&&(_0x1a9904++,_0x5ef1eb['empty']['add'](_0x171d7f));
return _0x171d7f(),_0x4e265b['promise'](_0x2485e3);

}
});
var _0x7d9748=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x48f10e=RegExp('^(?:([+-])=|)('+_0x7d9748+')([a-z%]*)$','i'),_0x120ce1=['Top','Right','Bottom','Left'],_0x570143=function(_0x4b29a7,_0x3c9110){
return _0x4b29a7=_0x3c9110||_0x4b29a7,'none'===_0x4b29a7['style']['display']||''===_0x4b29a7['style']['display']&&_0x1813fa['contains'](_0x4b29a7['ownerDocument'],_0x4b29a7)&&'none'===_0x1813fa['css'](_0x4b29a7,'display');

},_0x2a3627=function(_0x314b71,_0xd84690,_0x4c1607,_0x3f20ab){
var _0x3419bd,_0x4c3eb8={

};
for(_0x3419bd in _0xd84690)_0x4c3eb8[_0x3419bd]=_0x314b71['style'][_0x3419bd],_0x314b71['style'][_0x3419bd]=_0xd84690[_0x3419bd];
_0x4c1607=_0x4c1607['apply'](_0x314b71,_0x3f20ab||[]);
for(_0x3419bd in _0xd84690)_0x314b71['style'][_0x3419bd]=_0x4c3eb8[_0x3419bd];
return _0x4c1607;

},_0x180305={

};
_0x1813fa['fn']['extend']({
'show':function(){
return _0x1c932b(this,!0x0);

},'hide':function(){
return _0x1c932b(this);

},'toggle':function(_0x1c4d59){
return'boolean'==typeof _0x1c4d59?_0x1c4d59?this['show']():this['hide']():this['each'](function(){
_0x570143(this)?_0x1813fa(this)['show']():_0x1813fa(this)['hide']();

});

}
});
var _0x5be627=/^(?:checkbox|radio)$/i,_0x3c5ffa=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x211c3a=/^$|\/(?:java|ecma)script/i,_0xfbe6bb={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0xfbe6bb['optgroup']=_0xfbe6bb['option'],_0xfbe6bb['tbody']=_0xfbe6bb['tfoot']=_0xfbe6bb['colgroup']=_0xfbe6bb['caption']=_0xfbe6bb['thead'],_0xfbe6bb['th']=_0xfbe6bb['td'];
var _0x520121=/<|&#?\w+;
/,_0xfc1d2c=_0x5d3760['createDocumentFragment']()['appendChild'](_0x5d3760['createElement']('div')),_0x10dee0=_0x5d3760['createElement']('input');
_0x10dee0['setAttribute']('type','radio'),_0x10dee0['setAttribute']('checked','checked'),_0x10dee0['setAttribute']('name','t'),_0xfc1d2c['appendChild'](_0x10dee0),_0x139eea['checkClone']=_0xfc1d2c['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0xfc1d2c['innerHTML']='<textarea>x</textarea>',_0x139eea['noCloneChecked']=!!_0xfc1d2c['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x3a01a5=_0x5d3760['documentElement'],_0xc1cb4b=/^key/,_0x4785b6=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x49f881=/^([^.]*)(?:\.(.+)|)/;
_0x1813fa['event']={
'global':{

},'add':function(_0x1e29e0,_0x20b13a,_0x3bd764,_0x55e7f7,_0x30d8b6){
var _0x3a25cf,_0x1a5b1e,_0x18438b,_0x441cb0,_0x269953,_0x4a05fa,_0x16db92,_0x48203c,_0x4ca94b,_0x3b492a;
if(_0x269953=_0x4cb44d['get'](_0x1e29e0)){
_0x3bd764['handler']&&(_0x3a25cf=_0x3bd764,_0x3bd764=_0x3a25cf['handler'],_0x30d8b6=_0x3a25cf['selector']),_0x30d8b6&&_0x1813fa['find']['matchesSelector'](_0x3a01a5,_0x30d8b6),_0x3bd764['guid']||(_0x3bd764['guid']=_0x1813fa['guid']++),(_0x441cb0=_0x269953['events'])||(_0x441cb0=_0x269953['events']={

}),(_0x1a5b1e=_0x269953['handle'])||(_0x1a5b1e=_0x269953['handle']=function(_0xb5fde6){
return'undefined'!=typeof _0x1813fa&&_0x1813fa['event']['triggered']!==_0xb5fde6['type']?_0x1813fa['event']['dispatch']['apply'](_0x1e29e0,arguments):void 0x0;

}),_0x20b13a=(_0x20b13a||'')['match'](_0x35262d)||[''];
for(_0x269953=_0x20b13a['length'];
_0x269953--;
)_0x18438b=_0x49f881['exec'](_0x20b13a[_0x269953])||[],_0x4ca94b=_0x3b492a=_0x18438b[0x1],_0x18438b=(_0x18438b[0x2]||'')['split']('.')['sort'](),_0x4ca94b&&(_0x16db92=_0x1813fa['event']['special'][_0x4ca94b]||{

},_0x4ca94b=(_0x30d8b6?_0x16db92['delegateType']:_0x16db92['bindType'])||_0x4ca94b,_0x16db92=_0x1813fa['event']['special'][_0x4ca94b]||{

},_0x4a05fa=_0x1813fa['extend']({
'type':_0x4ca94b,'origType':_0x3b492a,'data':_0x55e7f7,'handler':_0x3bd764,'guid':_0x3bd764['guid'],'selector':_0x30d8b6,'needsContext':_0x30d8b6&&_0x1813fa['expr']['match']['needsContext']['test'](_0x30d8b6),'namespace':_0x18438b['join']('.')
},_0x3a25cf),(_0x48203c=_0x441cb0[_0x4ca94b])||(_0x48203c=_0x441cb0[_0x4ca94b]=[],_0x48203c['delegateCount']=0x0,_0x16db92['setup']&&!0x1!==_0x16db92['setup']['call'](_0x1e29e0,_0x55e7f7,_0x18438b,_0x1a5b1e)||_0x1e29e0['addEventListener']&&_0x1e29e0['addEventListener'](_0x4ca94b,_0x1a5b1e)),_0x16db92['add']&&(_0x16db92['add']['call'](_0x1e29e0,_0x4a05fa),_0x4a05fa['handler']['guid']||(_0x4a05fa['handler']['guid']=_0x3bd764['guid'])),_0x30d8b6?_0x48203c['splice'](_0x48203c['delegateCount']++,0x0,_0x4a05fa):_0x48203c['push'](_0x4a05fa),_0x1813fa['event']['global'][_0x4ca94b]=!0x0);

}
},'remove':function(_0x4cc067,_0x2e56d7,_0x36ca59,_0x27ae0b,_0xe1e247){
var _0x2b36d8,_0x3cb402,_0x37254e,_0x3253db,_0x3dbe0a,_0x352b0d,_0x479a00,_0x2b4edb,_0xb33016,_0x513568,_0x5c9717,_0x21b964=_0x4cb44d['hasData'](_0x4cc067)&&_0x4cb44d['get'](_0x4cc067);
if(_0x21b964&&(_0x3253db=_0x21b964['events'])){
_0x2e56d7=(_0x2e56d7||'')['match'](_0x35262d)||[''];
for(_0x3dbe0a=_0x2e56d7['length'];
_0x3dbe0a--;
)if(_0x37254e=_0x49f881['exec'](_0x2e56d7[_0x3dbe0a])||[],_0xb33016=_0x5c9717=_0x37254e[0x1],_0x513568=(_0x37254e[0x2]||'')['split']('.')['sort'](),_0xb33016){
_0x479a00=_0x1813fa['event']['special'][_0xb33016]||{

},_0xb33016=(_0x27ae0b?_0x479a00['delegateType']:_0x479a00['bindType'])||_0xb33016,_0x2b4edb=_0x3253db[_0xb33016]||[],_0x37254e=_0x37254e[0x2]&&RegExp('(^|\x5c.)'+_0x513568['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3cb402=_0x2b36d8=_0x2b4edb['length'];
_0x2b36d8--;
)_0x352b0d=_0x2b4edb[_0x2b36d8],!_0xe1e247&&_0x5c9717!==_0x352b0d['origType']||_0x36ca59&&_0x36ca59['guid']!==_0x352b0d['guid']||_0x37254e&&!_0x37254e['test'](_0x352b0d['namespace'])||_0x27ae0b&&_0x27ae0b!==_0x352b0d['selector']&&('**'!==_0x27ae0b||!_0x352b0d['selector'])||(_0x2b4edb['splice'](_0x2b36d8,0x1),_0x352b0d['selector']&&_0x2b4edb['delegateCount']--,_0x479a00['remove']&&_0x479a00['remove']['call'](_0x4cc067,_0x352b0d));
_0x3cb402&&!_0x2b4edb['length']&&(_0x479a00['teardown']&&!0x1!==_0x479a00['teardown']['call'](_0x4cc067,_0x513568,_0x21b964['handle'])||_0x1813fa['removeEvent'](_0x4cc067,_0xb33016,_0x21b964['handle']),delete _0x3253db[_0xb33016]);

}else{
for(_0xb33016 in _0x3253db)_0x1813fa['event']['remove'](_0x4cc067,_0xb33016+_0x2e56d7[_0x3dbe0a],_0x36ca59,_0x27ae0b,!0x0);

}_0x1813fa['isEmptyObject'](_0x3253db)&&_0x4cb44d['remove'](_0x4cc067,'handle\x20events');

}
},'dispatch':function(_0x28e009){
var _0x4c625a=_0x1813fa['event']['fix'](_0x28e009),_0x1d902e,_0x5ad275,_0x4cd8c5,_0x2bb884,_0x535f98,_0x285c15,_0x2092dc=Array(arguments['length']);
_0x5ad275=(_0x4cb44d['get'](this,'events')||{

})[_0x4c625a['type']]||[];
var _0x3b1e31=_0x1813fa['event']['special'][_0x4c625a['type']]||{

};
_0x2092dc[0x0]=_0x4c625a;
for(_0x1d902e=0x1;
_0x1d902e<arguments['length'];
_0x1d902e++)_0x2092dc[_0x1d902e]=arguments[_0x1d902e];
if(_0x4c625a['delegateTarget']=this,!_0x3b1e31['preDispatch']||!0x1!==_0x3b1e31['preDispatch']['call'](this,_0x4c625a)){
_0x285c15=_0x1813fa['event']['handlers']['call'](this,_0x4c625a,_0x5ad275);
for(_0x1d902e=0x0;
(_0x2bb884=_0x285c15[_0x1d902e++])&&!_0x4c625a['isPropagationStopped']();
){
_0x4c625a['currentTarget']=_0x2bb884['elem'];
for(_0x5ad275=0x0;
(_0x535f98=_0x2bb884['handlers'][_0x5ad275++])&&!_0x4c625a['isImmediatePropagationStopped']();
)_0x4c625a['rnamespace']&&!_0x4c625a['rnamespace']['test'](_0x535f98['namespace'])||(_0x4c625a['handleObj']=_0x535f98,_0x4c625a['data']=_0x535f98['data'],_0x4cd8c5=((_0x1813fa['event']['special'][_0x535f98['origType']]||{

})['handle']||_0x535f98['handler'])['apply'](_0x2bb884['elem'],_0x2092dc),void 0x0!==_0x4cd8c5&&!0x1===(_0x4c625a['result']=_0x4cd8c5)&&(_0x4c625a['preventDefault'](),_0x4c625a['stopPropagation']()));

}return _0x3b1e31['postDispatch']&&_0x3b1e31['postDispatch']['call'](this,_0x4c625a),_0x4c625a['result'];

}
},'handlers':function(_0x473e13,_0x30720b){
var _0x17208b,_0x484d69,_0x4be49a,_0x268ede,_0x5392ed,_0x30b0d9=[],_0x17ec46=_0x30720b['delegateCount'],_0x4530d5=_0x473e13['target'];
if(_0x17ec46&&_0x4530d5['nodeType']&&!('click'===_0x473e13['type']&&0x1<=_0x473e13['button'])){
for(;
_0x4530d5!==this;
_0x4530d5=_0x4530d5['parentNode']||this)if(0x1===_0x4530d5['nodeType']&&('click'!==_0x473e13['type']||!0x0!==_0x4530d5['disabled'])){
_0x268ede=[],_0x5392ed={

};
for(_0x17208b=0x0;
_0x17208b<_0x17ec46;
_0x17208b++)_0x484d69=_0x30720b[_0x17208b],_0x4be49a=_0x484d69['selector']+'\x20',void 0x0===_0x5392ed[_0x4be49a]&&(_0x5392ed[_0x4be49a]=_0x484d69['needsContext']?-0x1<_0x1813fa(_0x4be49a,this)['index'](_0x4530d5):_0x1813fa['find'](_0x4be49a,this,null,[_0x4530d5])['length']),_0x5392ed[_0x4be49a]&&_0x268ede['push'](_0x484d69);
_0x268ede['length']&&_0x30b0d9['push']({
'elem':_0x4530d5,'handlers':_0x268ede
});

}
}return _0x4530d5=this,_0x17ec46<_0x30720b['length']&&_0x30b0d9['push']({
'elem':_0x4530d5,'handlers':_0x30720b['slice'](_0x17ec46)
}),_0x30b0d9;

},'addProp':function(_0x3d4d62,_0x31c688){
Object['defineProperty'](_0x1813fa['Event']['prototype'],_0x3d4d62,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x1813fa['isFunction'](_0x31c688)?function(){
if(this['originalEvent'])return _0x31c688(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3d4d62];

},'set':function(_0x3c1e57){
Object['defineProperty'](this,_0x3d4d62,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3c1e57
});

}
});

},'fix':function(_0x40d395){
return _0x40d395[_0x1813fa['expando']]?_0x40d395:new _0x1813fa['Event'](_0x40d395);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2e3bec()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2e3bec()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x3e392b(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x3a6037){
return _0x3e392b(_0x3a6037['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x40b60c){
void 0x0!==_0x40b60c['result']&&_0x40b60c['originalEvent']&&(_0x40b60c['originalEvent']['returnValue']=_0x40b60c['result']);

}
}
}
},_0x1813fa['removeEvent']=function(_0x4c8ec7,_0x436c04,_0x333f09){
_0x4c8ec7['removeEventListener']&&_0x4c8ec7['removeEventListener'](_0x436c04,_0x333f09);

},_0x1813fa['Event']=function(_0x2683ed,_0x497aca){
return this instanceof _0x1813fa['Event']?(_0x2683ed&&_0x2683ed['type']?(this['originalEvent']=_0x2683ed,this['type']=_0x2683ed['type'],this['isDefaultPrevented']=_0x2683ed['defaultPrevented']||void 0x0===_0x2683ed['defaultPrevented']&&!0x1===_0x2683ed['returnValue']?_0x5722ca:_0x38405f,this['target']=_0x2683ed['target']&&0x3===_0x2683ed['target']['nodeType']?_0x2683ed['target']['parentNode']:_0x2683ed['target'],this['currentTarget']=_0x2683ed['currentTarget'],this['relatedTarget']=_0x2683ed['relatedTarget']):this['type']=_0x2683ed,_0x497aca&&_0x1813fa['extend'](this,_0x497aca),this['timeStamp']=_0x2683ed&&_0x2683ed['timeStamp']||_0x1813fa['now'](),void(this[_0x1813fa['expando']]=!0x0)):new _0x1813fa['Event'](_0x2683ed,_0x497aca);

},_0x1813fa['Event']['prototype']={
'constructor':_0x1813fa['Event'],'isDefaultPrevented':_0x38405f,'isPropagationStopped':_0x38405f,'isImmediatePropagationStopped':_0x38405f,'isSimulated':!0x1,'preventDefault':function(){
var _0x579e74=this['originalEvent'];
this['isDefaultPrevented']=_0x5722ca,_0x579e74&&!this['isSimulated']&&_0x579e74['preventDefault']();

},'stopPropagation':function(){
var _0x27136c=this['originalEvent'];
this['isPropagationStopped']=_0x5722ca,_0x27136c&&!this['isSimulated']&&_0x27136c['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x5eae30=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x5722ca,_0x5eae30&&!this['isSimulated']&&_0x5eae30['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x1813fa['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0xe2158d){
var _0x388d25=_0xe2158d['button'];
return null==_0xe2158d['which']&&_0xc1cb4b['test'](_0xe2158d['type'])?null!=_0xe2158d['charCode']?_0xe2158d['charCode']:_0xe2158d['keyCode']:!_0xe2158d['which']&&void 0x0!==_0x388d25&&_0x4785b6['test'](_0xe2158d['type'])?0x1&_0x388d25?0x1:0x2&_0x388d25?0x3:0x4&_0x388d25?0x2:0x0:_0xe2158d['which'];

}
},_0x1813fa['event']['addProp']),_0x1813fa['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1d62d0,_0x3026c6){
_0x1813fa['event']['special'][_0x1d62d0]={
'delegateType':_0x3026c6,'bindType':_0x3026c6,'handle':function(_0x29ab0d){
var _0x339fb3,_0x498e0c=_0x29ab0d['relatedTarget'],_0x3d19db=_0x29ab0d['handleObj'];
return _0x498e0c&&(_0x498e0c===this||_0x1813fa['contains'](this,_0x498e0c))||(_0x29ab0d['type']=_0x3d19db['origType'],_0x339fb3=_0x3d19db['handler']['apply'](this,arguments),_0x29ab0d['type']=_0x3026c6),_0x339fb3;

}
};

}),_0x1813fa['fn']['extend']({
'on':function(_0x4ba6f1,_0x28c84f,_0x366777,_0x5b630d){
return _0x18f06b(this,_0x4ba6f1,_0x28c84f,_0x366777,_0x5b630d);

},'one':function(_0x17dc6d,_0x60faf8,_0x135bbb,_0x4f5f4f){
return _0x18f06b(this,_0x17dc6d,_0x60faf8,_0x135bbb,_0x4f5f4f,0x1);

},'off':function(_0x4ba9c8,_0xfa967f,_0xb9d324){
var _0x5377a2,_0x1b70ca;
if(_0x4ba9c8&&_0x4ba9c8['preventDefault']&&_0x4ba9c8['handleObj'])return _0x5377a2=_0x4ba9c8['handleObj'],_0x1813fa(_0x4ba9c8['delegateTarget'])['off'](_0x5377a2['namespace']?_0x5377a2['origType']+'.'+_0x5377a2['namespace']:_0x5377a2['origType'],_0x5377a2['selector'],_0x5377a2['handler']),this;
if('object'==typeof _0x4ba9c8){
for(_0x1b70ca in _0x4ba9c8)this['off'](_0x1b70ca,_0xfa967f,_0x4ba9c8[_0x1b70ca]);
return this;

}return!0x1!==_0xfa967f&&'function'!=typeof _0xfa967f||(_0xb9d324=_0xfa967f,_0xfa967f=void 0x0),!0x1===_0xb9d324&&(_0xb9d324=_0x38405f),this['each'](function(){
_0x1813fa['event']['remove'](this,_0x4ba9c8,_0xb9d324,_0xfa967f);

});

}
});
var _0x4fd88e=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x1dbe94=/<script|<style|<link/i,_0x511371=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x46f5d9=/^true\/(.*)/,_0x16b36d=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x1813fa['extend']({
'htmlPrefilter':function(_0x369d00){
return _0x369d00['replace'](_0x4fd88e,'<$1></$2>');

},'clone':function(_0x4d1c3a,_0x39a401,_0x22a345){
var _0x11e51a,_0x1f225d,_0x219d8f,_0x2dbf8e,_0x31fe30=_0x4d1c3a['cloneNode'](!0x0),_0x301361=_0x1813fa['contains'](_0x4d1c3a['ownerDocument'],_0x4d1c3a);
if(!_0x139eea['noCloneChecked']&&!(0x1!==_0x4d1c3a['nodeType']&&0xb!==_0x4d1c3a['nodeType']||_0x1813fa['isXMLDoc'](_0x4d1c3a))){
_0x2dbf8e=_0x194066(_0x31fe30),_0x219d8f=_0x194066(_0x4d1c3a),_0x11e51a=0x0;
for(_0x1f225d=_0x219d8f['length'];
_0x11e51a<_0x1f225d;
_0x11e51a++){
var _0x4a323c=_0x219d8f[_0x11e51a],_0x291f36=_0x2dbf8e[_0x11e51a],_0x1b76d6=_0x291f36['nodeName']['toLowerCase']();
'input'===_0x1b76d6&&_0x5be627['test'](_0x4a323c['type'])?_0x291f36['checked']=_0x4a323c['checked']:'input'!==_0x1b76d6&&'textarea'!==_0x1b76d6||(_0x291f36['defaultValue']=_0x4a323c['defaultValue']);

}
}if(_0x39a401){
if(_0x22a345){
_0x219d8f=_0x219d8f||_0x194066(_0x4d1c3a),_0x2dbf8e=_0x2dbf8e||_0x194066(_0x31fe30),_0x11e51a=0x0;
for(_0x1f225d=_0x219d8f['length'];
_0x11e51a<_0x1f225d;
_0x11e51a++)_0x576921(_0x219d8f[_0x11e51a],_0x2dbf8e[_0x11e51a]);

}else _0x576921(_0x4d1c3a,_0x31fe30);

}return _0x2dbf8e=_0x194066(_0x31fe30,'script'),0x0<_0x2dbf8e['length']&&_0x4349b5(_0x2dbf8e,!_0x301361&&_0x194066(_0x4d1c3a,'script')),_0x31fe30;

},'cleanData':function(_0x126133){
for(var _0x289c3b,_0x5f28a3,_0xef4239,_0x5c0372=_0x1813fa['event']['special'],_0x22eefe=0x0;
void 0x0!==(_0x5f28a3=_0x126133[_0x22eefe]);
_0x22eefe++)if(_0x3566e2(_0x5f28a3)){
if(_0x289c3b=_0x5f28a3[_0x4cb44d['expando']]){
if(_0x289c3b['events']){
for(_0xef4239 in _0x289c3b['events'])_0x5c0372[_0xef4239]?_0x1813fa['event']['remove'](_0x5f28a3,_0xef4239):_0x1813fa['removeEvent'](_0x5f28a3,_0xef4239,_0x289c3b['handle']);

}_0x5f28a3[_0x4cb44d['expando']]=void 0x0;

}_0x5f28a3[_0x3e403a['expando']]&&(_0x5f28a3[_0x3e403a['expando']]=void 0x0);

}
}
}),_0x1813fa['fn']['extend']({
'detach':function(_0x18ccf3){
return _0xcd4d43(this,_0x18ccf3,!0x0);

},'remove':function(_0x465bf3){
return _0xcd4d43(this,_0x465bf3);

},'text':function(_0x3aa1f9){
return _0x123313(this,function(_0x3bb550){
return void 0x0===_0x3bb550?_0x1813fa['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3bb550);

});

},null,_0x3aa1f9,arguments['length']);

},'append':function(){
return _0x416b86(this,arguments,function(_0x5e0192){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x552c02(this,_0x5e0192)['appendChild'](_0x5e0192);

});

},'prepend':function(){
return _0x416b86(this,arguments,function(_0x53e682){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x8383e2=_0x552c02(this,_0x53e682);
_0x8383e2['insertBefore'](_0x53e682,_0x8383e2['firstChild']);

}
});

},'before':function(){
return _0x416b86(this,arguments,function(_0x3c94a8){
this['parentNode']&&this['parentNode']['insertBefore'](_0x3c94a8,this);

});

},'after':function(){
return _0x416b86(this,arguments,function(_0x1ced59){
this['parentNode']&&this['parentNode']['insertBefore'](_0x1ced59,this['nextSibling']);

});

},'empty':function(){
for(var _0x231404,_0x2846c6=0x0;
null!=(_0x231404=this[_0x2846c6]);
_0x2846c6++)0x1===_0x231404['nodeType']&&(_0x1813fa['cleanData'](_0x194066(_0x231404,!0x1)),_0x231404['textContent']='');
return this;

},'clone':function(_0x34d069,_0x345f6a){
return _0x34d069=null!=_0x34d069&&_0x34d069,_0x345f6a=null==_0x345f6a?_0x34d069:_0x345f6a,this['map'](function(){
return _0x1813fa['clone'](this,_0x34d069,_0x345f6a);

});

},'html':function(_0x5b4801){
return _0x123313(this,function(_0x234b39){
var _0x17a71d=this[0x0]||{

},_0x3d0745=0x0,_0x356dc6=this['length'];
if(void 0x0===_0x234b39&&0x1===_0x17a71d['nodeType'])return _0x17a71d['innerHTML'];
if('string'==typeof _0x234b39&&!_0x1dbe94['test'](_0x234b39)&&!_0xfbe6bb[(_0x3c5ffa['exec'](_0x234b39)||['',''])[0x1]['toLowerCase']()]){
_0x234b39=_0x1813fa['htmlPrefilter'](_0x234b39);
try{
for(;
_0x3d0745<_0x356dc6;
_0x3d0745++)_0x17a71d=this[_0x3d0745]||{

},0x1===_0x17a71d['nodeType']&&(_0x1813fa['cleanData'](_0x194066(_0x17a71d,!0x1)),_0x17a71d['innerHTML']=_0x234b39);
_0x17a71d=0x0;

}catch(_0x5c4d3d){

}
}_0x17a71d&&this['empty']()['append'](_0x234b39);

},null,_0x5b4801,arguments['length']);

},'replaceWith':function(){
var _0x13f781=[];
return _0x416b86(this,arguments,function(_0x198cd8){
var _0x2d6005=this['parentNode'];
0x0>_0x1813fa['inArray'](this,_0x13f781)&&(_0x1813fa['cleanData'](_0x194066(this)),_0x2d6005&&_0x2d6005['replaceChild'](_0x198cd8,this));

},_0x13f781);

}
}),_0x1813fa['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x152b29,_0x31d4fc){
_0x1813fa['fn'][_0x152b29]=function(_0x5adde7){
for(var _0x3c0a8c=[],_0x5b18c5=_0x1813fa(_0x5adde7),_0x189754=_0x5b18c5['length']-0x1,_0x4bf7e2=0x0;
_0x4bf7e2<=_0x189754;
_0x4bf7e2++)_0x5adde7=_0x4bf7e2===_0x189754?this:this['clone'](!0x0),_0x1813fa(_0x5b18c5[_0x4bf7e2])[_0x31d4fc](_0x5adde7),_0x36924f['apply'](_0x3c0a8c,_0x5adde7['get']());
return this['pushStack'](_0x3c0a8c);

};

});
var _0x522483=/^margin/,_0x287378=RegExp('^('+_0x7d9748+')(?!px)[a-z%]+$','i'),_0x5d5945=function(_0x496558){
var _0x9ce07e=_0x496558['ownerDocument']['defaultView'];
return _0x9ce07e&&_0x9ce07e['opener']||(_0x9ce07e=_0x24ee59),_0x9ce07e['getComputedStyle'](_0x496558);

},_0x12a546=function(){
if(_0x5e27a7){
_0x5e27a7['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x5e27a7['innerHTML']='',_0x3a01a5['appendChild'](_0x17886a);
var _0x369e66=_0x24ee59['getComputedStyle'](_0x5e27a7);
_0x3fef79='1%'!==_0x369e66['top'],_0x15f425='2px'===_0x369e66['marginLeft'],_0x5a3acc='4px'===_0x369e66['width'],_0x5e27a7['style']['marginRight']='50%',_0x18a2d9='4px'===_0x369e66['marginRight'],_0x3a01a5['removeChild'](_0x17886a),_0x5e27a7=null;

}
},_0x3fef79,_0x5a3acc,_0x18a2d9,_0x15f425,_0x17886a=_0x5d3760['createElement']('div'),_0x5e27a7=_0x5d3760['createElement']('div');
_0x5e27a7['style']&&(_0x5e27a7['style']['backgroundClip']='content-box',_0x5e27a7['cloneNode'](!0x0)['style']['backgroundClip']='',_0x139eea['clearCloneStyle']='content-box'===_0x5e27a7['style']['backgroundClip'],_0x17886a['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x17886a['appendChild'](_0x5e27a7),_0x1813fa['extend'](_0x139eea,{
'pixelPosition':function(){
return _0x12a546(),_0x3fef79;

},'boxSizingReliable':function(){
return _0x12a546(),_0x5a3acc;

},'pixelMarginRight':function(){
return _0x12a546(),_0x18a2d9;

},'reliableMarginLeft':function(){
return _0x12a546(),_0x15f425;

}
})),!0x0;
var _0x3056ce=/^(none|table(?!-c[ea]).+)/,_0x1039e8=/^--/,_0x4ec269={
'position':'absolute','visibility':'hidden','display':'block'
},_0x5c1fb6={
'letterSpacing':'0','fontWeight':'400'
},_0x5a43d9=['Webkit','Moz','ms'],_0x26b589=_0x5d3760['createElement']('div')['style'];
_0x1813fa['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x5b61f4,_0x3b6ae4){
if(_0x3b6ae4){
var _0x44976b=_0x5d0d24(_0x5b61f4,'opacity');
return''===_0x44976b?'1':_0x44976b;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5d2c78,_0x12636f,_0x5045c6,_0x55998a){
if(_0x5d2c78&&0x3!==_0x5d2c78['nodeType']&&0x8!==_0x5d2c78['nodeType']&&_0x5d2c78['style']){
var _0x2c0834,_0x289c7e,_0x1b105d,_0x420c6a=_0x1813fa['camelCase'](_0x12636f),_0x2e1a1a=_0x1039e8['test'](_0x12636f),_0x5b3752=_0x5d2c78['style'];
return _0x2e1a1a||(_0x12636f=_0x45a46b(_0x420c6a)),_0x1b105d=_0x1813fa['cssHooks'][_0x12636f]||_0x1813fa['cssHooks'][_0x420c6a],void 0x0===_0x5045c6?_0x1b105d&&'get'in _0x1b105d&&void 0x0!==(_0x2c0834=_0x1b105d['get'](_0x5d2c78,!0x1,_0x55998a))?_0x2c0834:_0x5b3752[_0x12636f]:(_0x289c7e=typeof _0x5045c6,'string'===_0x289c7e&&(_0x2c0834=_0x48f10e['exec'](_0x5045c6))&&_0x2c0834[0x1]&&(_0x5045c6=_0x4d4fc9(_0x5d2c78,_0x12636f,_0x2c0834),_0x289c7e='number'),null!=_0x5045c6&&_0x5045c6===_0x5045c6&&('number'===_0x289c7e&&(_0x5045c6+=_0x2c0834&&_0x2c0834[0x3]||(_0x1813fa['cssNumber'][_0x420c6a]?'':'px')),_0x139eea['clearCloneStyle']||''!==_0x5045c6||0x0!==_0x12636f['indexOf']('background')||(_0x5b3752[_0x12636f]='inherit'),_0x1b105d&&'set'in _0x1b105d&&void 0x0===(_0x5045c6=_0x1b105d['set'](_0x5d2c78,_0x5045c6,_0x55998a))||(_0x2e1a1a?_0x5b3752['setProperty'](_0x12636f,_0x5045c6):_0x5b3752[_0x12636f]=_0x5045c6)),void 0x0);

}
},'css':function(_0x4e6060,_0x1ad1c4,_0x1813b3,_0x5d9b71){
var _0x10c2c6,_0xc102fd,_0x4154ae,_0x25c077=_0x1813fa['camelCase'](_0x1ad1c4);
return _0x1039e8['test'](_0x1ad1c4)||(_0x1ad1c4=_0x45a46b(_0x25c077)),_0x4154ae=_0x1813fa['cssHooks'][_0x1ad1c4]||_0x1813fa['cssHooks'][_0x25c077],_0x4154ae&&'get'in _0x4154ae&&(_0x10c2c6=_0x4154ae['get'](_0x4e6060,!0x0,_0x1813b3)),void 0x0===_0x10c2c6&&(_0x10c2c6=_0x5d0d24(_0x4e6060,_0x1ad1c4,_0x5d9b71)),'normal'===_0x10c2c6&&_0x1ad1c4 in _0x5c1fb6&&(_0x10c2c6=_0x5c1fb6[_0x1ad1c4]),''===_0x1813b3||_0x1813b3?(_0xc102fd=parseFloat(_0x10c2c6),!0x0===_0x1813b3||isFinite(_0xc102fd)?_0xc102fd||0x0:_0x10c2c6):_0x10c2c6;

}
}),_0x1813fa['each'](['height','width'],function(_0x2563b5,_0x3b407e){
_0x1813fa['cssHooks'][_0x3b407e]={
'get':function(_0x1d3928,_0xcd140e,_0x100285){
if(_0xcd140e)return!_0x3056ce['test'](_0x1813fa['css'](_0x1d3928,'display'))||_0x1d3928['getClientRects']()['length']&&_0x1d3928['getBoundingClientRect']()['width']?_0x24ef8d(_0x1d3928,_0x3b407e,_0x100285):_0x2a3627(_0x1d3928,_0x4ec269,function(){
return _0x24ef8d(_0x1d3928,_0x3b407e,_0x100285);

});

},'set':function(_0x3de2b4,_0x489244,_0x2abf6e){
var _0x40c403,_0x23b841=_0x2abf6e&&_0x5d5945(_0x3de2b4);
return _0x2abf6e=_0x2abf6e&&_0x4ce5e2(_0x3de2b4,_0x3b407e,_0x2abf6e,'border-box'===_0x1813fa['css'](_0x3de2b4,'boxSizing',!0x1,_0x23b841),_0x23b841),(_0x2abf6e&&(_0x40c403=_0x48f10e['exec'](_0x489244))&&'px'!==(_0x40c403[0x3]||'px')&&(_0x3de2b4['style'][_0x3b407e]=_0x489244,_0x489244=_0x1813fa['css'](_0x3de2b4,_0x3b407e)),_0x49a8ea(_0x3de2b4,_0x489244,_0x2abf6e));

}
};

}),_0x1813fa['cssHooks']['marginLeft']=_0x3f2b6d(_0x139eea['reliableMarginLeft'],function(_0x1b9fbb,_0x5b166d){
if(_0x5b166d)return(parseFloat(_0x5d0d24(_0x1b9fbb,'marginLeft'))||_0x1b9fbb['getBoundingClientRect']()['left']-_0x2a3627(_0x1b9fbb,{
'marginLeft':0x0
},function(){
return _0x1b9fbb['getBoundingClientRect']()['left'];

}))+'px';

}),_0x1813fa['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3255aa,_0x1448a4){
_0x1813fa['cssHooks'][_0x3255aa+_0x1448a4]={
'expand':function(_0x30a2ab){
var _0x4f6798=0x0,_0x3e8613={

};
for(_0x30a2ab='string'==typeof _0x30a2ab?_0x30a2ab['split']('\x20'):[_0x30a2ab];
0x4>_0x4f6798;
_0x4f6798++)_0x3e8613[_0x3255aa+_0x120ce1[_0x4f6798]+_0x1448a4]=_0x30a2ab[_0x4f6798]||_0x30a2ab[_0x4f6798-0x2]||_0x30a2ab[0x0];
return _0x3e8613;

}
},_0x522483['test'](_0x3255aa)||(_0x1813fa['cssHooks'][_0x3255aa+_0x1448a4]['set']=_0x49a8ea);

}),_0x1813fa['fn']['extend']({
'css':function(_0x125d20,_0x587094){
return _0x123313(this,function(_0x4226ce,_0x1c6001,_0x36d9e2){
var _0xc104b6,_0x543e83={

},_0x5221a9=0x0;
if(Array['isArray'](_0x1c6001)){
_0x36d9e2=_0x5d5945(_0x4226ce);
for(_0xc104b6=_0x1c6001['length'];
_0x5221a9<_0xc104b6;
_0x5221a9++)_0x543e83[_0x1c6001[_0x5221a9]]=_0x1813fa['css'](_0x4226ce,_0x1c6001[_0x5221a9],!0x1,_0x36d9e2);
return _0x543e83;

}return void 0x0!==_0x36d9e2?_0x1813fa['style'](_0x4226ce,_0x1c6001,_0x36d9e2):_0x1813fa['css'](_0x4226ce,_0x1c6001);

},_0x125d20,_0x587094,0x1<arguments['length']);

}
}),_0x1813fa['Tween']=_0x3525eb,_0x3525eb['prototype']={
'constructor':_0x3525eb,'init':function(_0xe2b43e,_0x2f5020,_0x1471aa,_0x19d58a,_0x2d1c93,_0x5eece7){
this['elem']=_0xe2b43e,this['prop']=_0x1471aa,this['easing']=_0x2d1c93||_0x1813fa['easing']['_default'],this['options']=_0x2f5020,this['start']=this['now']=this['cur'](),this['end']=_0x19d58a,this['unit']=_0x5eece7||(_0x1813fa['cssNumber'][_0x1471aa]?'':'px');

},'cur':function(){
var _0x347b94=_0x3525eb['propHooks'][this['prop']];
return _0x347b94&&_0x347b94['get']?_0x347b94['get'](this):_0x3525eb['propHooks']['_default']['get'](this);

},'run':function(_0x1c5874){
var _0x1da64e,_0x291970=_0x3525eb['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1da64e=_0x1813fa['easing'][this['easing']](_0x1c5874,this['options']['duration']*_0x1c5874,0x0,0x1,this['options']['duration']):this['pos']=_0x1da64e=_0x1c5874,this['now']=(this['end']-this['start'])*_0x1da64e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x291970&&_0x291970['set']?_0x291970['set'](this):_0x3525eb['propHooks']['_default']['set'](this),this;

}
},_0x3525eb['prototype']['init']['prototype']=_0x3525eb['prototype'],_0x3525eb['propHooks']={
'_default':{
'get':function(_0x941f0d){
var _0x19424e;
return 0x1!==_0x941f0d['elem']['nodeType']||null!=_0x941f0d['elem'][_0x941f0d['prop']]&&null==_0x941f0d['elem']['style'][_0x941f0d['prop']]?_0x941f0d['elem'][_0x941f0d['prop']]:(_0x19424e=_0x1813fa['css'](_0x941f0d['elem'],_0x941f0d['prop'],''),_0x19424e&&'auto'!==_0x19424e?_0x19424e:0x0);

},'set':function(_0x5b5e6d){
_0x1813fa['fx']['step'][_0x5b5e6d['prop']]?_0x1813fa['fx']['step'][_0x5b5e6d['prop']](_0x5b5e6d):0x1!==_0x5b5e6d['elem']['nodeType']||null==_0x5b5e6d['elem']['style'][_0x1813fa['cssProps'][_0x5b5e6d['prop']]]&&!_0x1813fa['cssHooks'][_0x5b5e6d['prop']]?_0x5b5e6d['elem'][_0x5b5e6d['prop']]=_0x5b5e6d['now']:_0x1813fa['style'](_0x5b5e6d['elem'],_0x5b5e6d['prop'],_0x5b5e6d['now']+_0x5b5e6d['unit']);

}
}
},_0x3525eb['propHooks']['scrollTop']=_0x3525eb['propHooks']['scrollLeft']={
'set':function(_0x4d9185){
_0x4d9185['elem']['nodeType']&&_0x4d9185['elem']['parentNode']&&(_0x4d9185['elem'][_0x4d9185['prop']]=_0x4d9185['now']);

}
},_0x1813fa['easing']={
'linear':function(_0x225185){
return _0x225185;

},'swing':function(_0xa56dcf){
return 0.5-Math['cos'](_0xa56dcf*Math['PI'])/0x2;

},'_default':'swing'
},_0x1813fa['fx']=_0x3525eb['prototype']['init'],_0x1813fa['fx']['step']={

};
var _0x1dc3d1,_0x288126,_0x2ff781=/^(?:toggle|show|hide)$/,_0xa2cee4=/queueHooks$/;
_0x1813fa['Animation']=_0x1813fa['extend'](_0x2a49d5,{
'tweeners':{
'*':[function(_0x419a43,_0x3cf030){
var _0x186213=this['createTween'](_0x419a43,_0x3cf030);
return _0x4d4fc9(_0x186213['elem'],_0x419a43,_0x48f10e['exec'](_0x3cf030),_0x186213),_0x186213;

}]
},'tweener':function(_0x433451,_0x57983d){
_0x1813fa['isFunction'](_0x433451)?(_0x57983d=_0x433451,_0x433451=['*']):_0x433451=_0x433451['match'](_0x35262d);
for(var _0x1c1886,_0xd16c98=0x0,_0x561539=_0x433451['length'];
_0xd16c98<_0x561539;
_0xd16c98++)_0x1c1886=_0x433451[_0xd16c98],_0x2a49d5['tweeners'][_0x1c1886]=_0x2a49d5['tweeners'][_0x1c1886]||[],_0x2a49d5['tweeners'][_0x1c1886]['unshift'](_0x57983d);

},'prefilters':[function(_0x3b446f,_0x42c48b,_0x4db891){
var _0x237085,_0x1d0ec9,_0x4ad0b4,_0x3735e7,_0x1dc707,_0x5cc66f,_0x389ba8,_0x346447,_0x5cfa32='width'in _0x42c48b||'height'in _0x42c48b,_0x4f1b4f=this,_0x3c9f69={

},_0x5a16e8=_0x3b446f['style'],_0x12bb9c=_0x3b446f['nodeType']&&_0x570143(_0x3b446f),_0x4ad81c=_0x4cb44d['get'](_0x3b446f,'fxshow');
_0x4db891['queue']||(_0x3735e7=_0x1813fa['_queueHooks'](_0x3b446f,'fx'),null==_0x3735e7['unqueued']&&(_0x3735e7['unqueued']=0x0,_0x1dc707=_0x3735e7['empty']['fire'],_0x3735e7['empty']['fire']=function(){
_0x3735e7['unqueued']||_0x1dc707();

}),_0x3735e7['unqueued']++,_0x4f1b4f['always'](function(){
_0x4f1b4f['always'](function(){
_0x3735e7['unqueued']--,_0x1813fa['queue'](_0x3b446f,'fx')['length']||_0x3735e7['empty']['fire']();

});

}));
for(_0x237085 in _0x42c48b)if(_0x1d0ec9=_0x42c48b[_0x237085],_0x2ff781['test'](_0x1d0ec9)){
if(delete _0x42c48b[_0x237085],_0x4ad0b4=_0x4ad0b4||'toggle'===_0x1d0ec9,_0x1d0ec9===(_0x12bb9c?'hide':'show')){
if('show'!==_0x1d0ec9||!_0x4ad81c||void 0x0===_0x4ad81c[_0x237085])continue;
_0x12bb9c=!0x0;

}_0x3c9f69[_0x237085]=_0x4ad81c&&_0x4ad81c[_0x237085]||_0x1813fa['style'](_0x3b446f,_0x237085);

}if(_0x5cc66f=!_0x1813fa['isEmptyObject'](_0x42c48b),_0x5cc66f||!_0x1813fa['isEmptyObject'](_0x3c9f69)){
for(_0x237085 in(_0x5cfa32&&0x1===_0x3b446f['nodeType']&&(_0x4db891['overflow']=[_0x5a16e8['overflow'],_0x5a16e8['overflowX'],_0x5a16e8['overflowY']],_0x389ba8=_0x4ad81c&&_0x4ad81c['display'],null==_0x389ba8&&(_0x389ba8=_0x4cb44d['get'](_0x3b446f,'display')),_0x346447=_0x1813fa['css'](_0x3b446f,'display'),'none'===_0x346447&&(_0x389ba8?_0x346447=_0x389ba8:(_0x1c932b([_0x3b446f],!0x0),_0x389ba8=_0x3b446f['style']['display']||_0x389ba8,_0x346447=_0x1813fa['css'](_0x3b446f,'display'),_0x1c932b([_0x3b446f]))),('inline'===_0x346447||'inline-block'===_0x346447&&null!=_0x389ba8)&&'none'===_0x1813fa['css'](_0x3b446f,'float')&&(_0x5cc66f||(_0x4f1b4f['done'](function(){
_0x5a16e8['display']=_0x389ba8;

}),null==_0x389ba8&&(_0x346447=_0x5a16e8['display'],_0x389ba8='none'===_0x346447?'':_0x346447)),_0x5a16e8['display']='inline-block')),_0x4db891['overflow']&&(_0x5a16e8['overflow']='hidden',_0x4f1b4f['always'](function(){
_0x5a16e8['overflow']=_0x4db891['overflow'][0x0],_0x5a16e8['overflowX']=_0x4db891['overflow'][0x1],_0x5a16e8['overflowY']=_0x4db891['overflow'][0x2];

})),_0x5cc66f=!0x1,_0x3c9f69))_0x5cc66f||(_0x4ad81c?'hidden'in _0x4ad81c&&(_0x12bb9c=_0x4ad81c['hidden']):_0x4ad81c=_0x4cb44d['access'](_0x3b446f,'fxshow',{
'display':_0x389ba8
}),_0x4ad0b4&&(_0x4ad81c['hidden']=!_0x12bb9c),_0x12bb9c&&_0x1c932b([_0x3b446f],!0x0),_0x4f1b4f['done'](function(){
_0x12bb9c||_0x1c932b([_0x3b446f]),_0x4cb44d['remove'](_0x3b446f,'fxshow');
for(_0x237085 in _0x3c9f69)_0x1813fa['style'](_0x3b446f,_0x237085,_0x3c9f69[_0x237085]);

})),_0x5cc66f=_0x4f64c0(_0x12bb9c?_0x4ad81c[_0x237085]:0x0,_0x237085,_0x4f1b4f),_0x237085 in _0x4ad81c||(_0x4ad81c[_0x237085]=_0x5cc66f['start'],_0x12bb9c&&(_0x5cc66f['end']=_0x5cc66f['start'],_0x5cc66f['start']=0x0));

}
}],'prefilter':function(_0xed1aed,_0x44dcdf){
_0x44dcdf?_0x2a49d5['prefilters']['unshift'](_0xed1aed):_0x2a49d5['prefilters']['push'](_0xed1aed);

}
}),_0x1813fa['speed']=function(_0x788f68,_0x4c375c,_0x474b1f){
var _0x4e2c7e=_0x788f68&&'object'==typeof _0x788f68?_0x1813fa['extend']({

},_0x788f68):{
'complete':_0x474b1f||!_0x474b1f&&_0x4c375c||_0x1813fa['isFunction'](_0x788f68)&&_0x788f68,'duration':_0x788f68,'easing':_0x474b1f&&_0x4c375c||_0x4c375c&&!_0x1813fa['isFunction'](_0x4c375c)&&_0x4c375c
};
return _0x1813fa['fx']['off']?_0x4e2c7e['duration']=0x0:'number'!=typeof _0x4e2c7e['duration']&&(_0x4e2c7e['duration']in _0x1813fa['fx']['speeds']?_0x4e2c7e['duration']=_0x1813fa['fx']['speeds'][_0x4e2c7e['duration']]:_0x4e2c7e['duration']=_0x1813fa['fx']['speeds']['_default']),null!=_0x4e2c7e['queue']&&!0x0!==_0x4e2c7e['queue']||(_0x4e2c7e['queue']='fx'),_0x4e2c7e['old']=_0x4e2c7e['complete'],_0x4e2c7e['complete']=function(){
_0x1813fa['isFunction'](_0x4e2c7e['old'])&&_0x4e2c7e['old']['call'](this),_0x4e2c7e['queue']&&_0x1813fa['dequeue'](this,_0x4e2c7e['queue']);

},_0x4e2c7e;

},_0x1813fa['fn']['extend']({
'fadeTo':function(_0x4632ed,_0x17eca2,_0x3591c9,_0x433c2c){
return this['filter'](_0x570143)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x17eca2
},_0x4632ed,_0x3591c9,_0x433c2c);

},'animate':function(_0x530308,_0x5027ef,_0x12f4d7,_0x2f520a){
var _0x658115=_0x1813fa['isEmptyObject'](_0x530308),_0x230af3=_0x1813fa['speed'](_0x5027ef,_0x12f4d7,_0x2f520a);
return _0x5027ef=function(){
var _0x23d71f=_0x2a49d5(this,_0x1813fa['extend']({

},_0x530308),_0x230af3);
(_0x658115||_0x4cb44d['get'](this,'finish'))&&_0x23d71f['stop'](!0x0);

},(_0x5027ef['finish']=_0x5027ef,_0x658115||!0x1===_0x230af3['queue']?this['each'](_0x5027ef):this['queue'](_0x230af3['queue'],_0x5027ef));

},'stop':function(_0x41f32e,_0x1a8c16,_0xe51ec7){
var _0x9a57a6=function(_0x76693f){
var _0x4574cb=_0x76693f['stop'];
delete _0x76693f['stop'],_0x4574cb(_0xe51ec7);

};
return'string'!=typeof _0x41f32e&&(_0xe51ec7=_0x1a8c16,_0x1a8c16=_0x41f32e,_0x41f32e=void 0x0),_0x1a8c16&&!0x1!==_0x41f32e&&this['queue'](_0x41f32e||'fx',[]),this['each'](function(){
var _0x40524e=!0x0,_0x46494d=null!=_0x41f32e&&_0x41f32e+'queueHooks',_0x5cd100=_0x1813fa['timers'],_0x54e303=_0x4cb44d['get'](this);
if(_0x46494d)_0x54e303[_0x46494d]&&_0x54e303[_0x46494d]['stop']&&_0x9a57a6(_0x54e303[_0x46494d]);
else{
for(_0x46494d in _0x54e303)_0x54e303[_0x46494d]&&_0x54e303[_0x46494d]['stop']&&_0xa2cee4['test'](_0x46494d)&&_0x9a57a6(_0x54e303[_0x46494d]);

}for(_0x46494d=_0x5cd100['length'];
_0x46494d--;
)_0x5cd100[_0x46494d]['elem']!==this||null!=_0x41f32e&&_0x5cd100[_0x46494d]['queue']!==_0x41f32e||(_0x5cd100[_0x46494d]['anim']['stop'](_0xe51ec7),_0x40524e=!0x1,_0x5cd100['splice'](_0x46494d,0x1));
!_0x40524e&&_0xe51ec7||_0x1813fa['dequeue'](this,_0x41f32e);

});

},'finish':function(_0xf7245b){
return!0x1!==_0xf7245b&&(_0xf7245b=_0xf7245b||'fx'),this['each'](function(){
var _0x76f36c,_0x49a084=_0x4cb44d['get'](this),_0x569516=_0x49a084[_0xf7245b+'queue'];
_0x76f36c=_0x49a084[_0xf7245b+'queueHooks'];
var _0x1d7f5a=_0x1813fa['timers'],_0xed1c47=_0x569516?_0x569516['length']:0x0;
_0x49a084['finish']=!0x0,_0x1813fa['queue'](this,_0xf7245b,[]),_0x76f36c&&_0x76f36c['stop']&&_0x76f36c['stop']['call'](this,!0x0);
for(_0x76f36c=_0x1d7f5a['length'];
_0x76f36c--;
)_0x1d7f5a[_0x76f36c]['elem']===this&&_0x1d7f5a[_0x76f36c]['queue']===_0xf7245b&&(_0x1d7f5a[_0x76f36c]['anim']['stop'](!0x0),_0x1d7f5a['splice'](_0x76f36c,0x1));
for(_0x76f36c=0x0;
_0x76f36c<_0xed1c47;
_0x76f36c++)_0x569516[_0x76f36c]&&_0x569516[_0x76f36c]['finish']&&_0x569516[_0x76f36c]['finish']['call'](this);
delete _0x49a084['finish'];

});

}
}),_0x1813fa['each'](['toggle','show','hide'],function(_0x4e24f4,_0x360daa){
var _0x2db230=_0x1813fa['fn'][_0x360daa];
_0x1813fa['fn'][_0x360daa]=function(_0x2ca58c,_0x38ea70,_0x54b498){
return null==_0x2ca58c||'boolean'==typeof _0x2ca58c?_0x2db230['apply'](this,arguments):this['animate'](_0x53e95a(_0x360daa,!0x0),_0x2ca58c,_0x38ea70,_0x54b498);

};

}),_0x1813fa['each']({
'slideDown':_0x53e95a('show'),'slideUp':_0x53e95a('hide'),'slideToggle':_0x53e95a('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x44ba7c,_0x78492d){
_0x1813fa['fn'][_0x44ba7c]=function(_0x46eac5,_0x380560,_0xdb021e){
return this['animate'](_0x78492d,_0x46eac5,_0x380560,_0xdb021e);

};

}),_0x1813fa['timers']=[],_0x1813fa['fx']['tick']=function(){
var _0x1141cd,_0x402566=0x0,_0xedc3d2=_0x1813fa['timers'];
for(_0x1dc3d1=_0x1813fa['now']();
_0x402566<_0xedc3d2['length'];
_0x402566++)_0x1141cd=_0xedc3d2[_0x402566],_0x1141cd()||_0xedc3d2[_0x402566]!==_0x1141cd||_0xedc3d2['splice'](_0x402566--,0x1);
_0xedc3d2['length']||_0x1813fa['fx']['stop'](),_0x1dc3d1=void 0x0;

},_0x1813fa['fx']['timer']=function(_0x2e2610){
_0x1813fa['timers']['push'](_0x2e2610),_0x1813fa['fx']['start']();

},_0x1813fa['fx']['interval']=0xd,_0x1813fa['fx']['start']=function(){
_0x288126||(_0x288126=!0x0,_0x64f870());

},_0x1813fa['fx']['stop']=function(){
_0x288126=null;

},_0x1813fa['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x1813fa['fn']['delay']=function(_0x10bd98,_0xcbe4ab){
return _0x10bd98=_0x1813fa['fx']?_0x1813fa['fx']['speeds'][_0x10bd98]||_0x10bd98:_0x10bd98,_0xcbe4ab=_0xcbe4ab||'fx',this['queue'](_0xcbe4ab,function(_0x995064,_0x46c5a2){
var _0x4cfa3e=_0x24ee59['setTimeout'](_0x995064,_0x10bd98);
_0x46c5a2['stop']=function(){
_0x24ee59['clearTimeout'](_0x4cfa3e);

};

});

};
var _0x3896f2=_0x5d3760['createElement']('input'),_0x5beb08=_0x5d3760['createElement']('select')['appendChild'](_0x5d3760['createElement']('option'));
_0x3896f2['type']='checkbox',_0x139eea['checkOn']=''!==_0x3896f2['value'],_0x139eea['optSelected']=_0x5beb08['selected'],_0x3896f2=_0x5d3760['createElement']('input'),_0x3896f2['value']='t',_0x3896f2['type']='radio',_0x139eea['radioValue']='t'===_0x3896f2['value'];
var _0x54da8b,_0x13d10d=_0x1813fa['expr']['attrHandle'];
_0x1813fa['fn']['extend']({
'attr':function(_0x2e061f,_0x19469a){
return _0x123313(this,_0x1813fa['attr'],_0x2e061f,_0x19469a,0x1<arguments['length']);

},'removeAttr':function(_0x8d9949){
return this['each'](function(){
_0x1813fa['removeAttr'](this,_0x8d9949);

});

}
}),_0x1813fa['extend']({
'attr':function(_0x1d9ec8,_0x5df4ed,_0x2c3c7a){
var _0x418320,_0x3305c8,_0x3881fb=_0x1d9ec8['nodeType'];
if(0x3!==_0x3881fb&&0x8!==_0x3881fb&&0x2!==_0x3881fb)return'undefined'==typeof _0x1d9ec8['getAttribute']?_0x1813fa['prop'](_0x1d9ec8,_0x5df4ed,_0x2c3c7a):(0x1===_0x3881fb&&_0x1813fa['isXMLDoc'](_0x1d9ec8)||(_0x3305c8=_0x1813fa['attrHooks'][_0x5df4ed['toLowerCase']()]||(_0x1813fa['expr']['match']['bool']['test'](_0x5df4ed)?_0x54da8b:void 0x0)),void 0x0!==_0x2c3c7a?null===_0x2c3c7a?void _0x1813fa['removeAttr'](_0x1d9ec8,_0x5df4ed):_0x3305c8&&'set'in _0x3305c8&&void 0x0!==(_0x418320=_0x3305c8['set'](_0x1d9ec8,_0x2c3c7a,_0x5df4ed))?_0x418320:(_0x1d9ec8['setAttribute'](_0x5df4ed,_0x2c3c7a+''),_0x2c3c7a):_0x3305c8&&'get'in _0x3305c8&&null!==(_0x418320=_0x3305c8['get'](_0x1d9ec8,_0x5df4ed))?_0x418320:(_0x418320=_0x1813fa['find']['attr'](_0x1d9ec8,_0x5df4ed),null==_0x418320?void 0x0:_0x418320));

},'attrHooks':{
'type':{
'set':function(_0x24173e,_0x3b0ab5){
if(!_0x139eea['radioValue']&&'radio'===_0x3b0ab5&&_0x3e392b(_0x24173e,'input')){
var _0x512eed=_0x24173e['value'];
return _0x24173e['setAttribute']('type',_0x3b0ab5),_0x512eed&&(_0x24173e['value']=_0x512eed),_0x3b0ab5;

}
}
}
},'removeAttr':function(_0x1e79a4,_0x5c80d3){
var _0x24bff6,_0x580abf=0x0,_0x3f59bf=_0x5c80d3&&_0x5c80d3['match'](_0x35262d);
if(_0x3f59bf&&0x1===_0x1e79a4['nodeType']){
for(;
_0x24bff6=_0x3f59bf[_0x580abf++];
)_0x1e79a4['removeAttribute'](_0x24bff6);

}
}
}),_0x54da8b={
'set':function(_0x4da97e,_0x3bd04a,_0x42a66c){
return!0x1===_0x3bd04a?_0x1813fa['removeAttr'](_0x4da97e,_0x42a66c):_0x4da97e['setAttribute'](_0x42a66c,_0x42a66c),_0x42a66c;

}
},_0x1813fa['each'](_0x1813fa['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x32382b,_0x19d1ed){
var _0x1ba278=_0x13d10d[_0x19d1ed]||_0x1813fa['find']['attr'];
_0x13d10d[_0x19d1ed]=function(_0x96bc45,_0x164b28,_0x3657f5){
var _0x13ce54,_0x4046a4,_0x588bfe=_0x164b28['toLowerCase']();
return _0x3657f5||(_0x4046a4=_0x13d10d[_0x588bfe],_0x13d10d[_0x588bfe]=_0x13ce54,_0x13ce54=null!=_0x1ba278(_0x96bc45,_0x164b28,_0x3657f5)?_0x588bfe:null,_0x13d10d[_0x588bfe]=_0x4046a4),_0x13ce54;

};

});
var _0x24b243=/^(?:input|select|textarea|button)$/i,_0x304afd=/^(?:a|area)$/i;
_0x1813fa['fn']['extend']({
'prop':function(_0x127c53,_0x35945a){
return _0x123313(this,_0x1813fa['prop'],_0x127c53,_0x35945a,0x1<arguments['length']);

},'removeProp':function(_0x5bfde3){
return this['each'](function(){
delete this[_0x1813fa['propFix'][_0x5bfde3]||_0x5bfde3];

});

}
}),_0x1813fa['extend']({
'prop':function(_0x2c73e0,_0x4e44bf,_0x240e51){
var _0x579581,_0x6bb0d4,_0x4e0c38=_0x2c73e0['nodeType'];
if(0x3!==_0x4e0c38&&0x8!==_0x4e0c38&&0x2!==_0x4e0c38)return 0x1===_0x4e0c38&&_0x1813fa['isXMLDoc'](_0x2c73e0)||(_0x4e44bf=_0x1813fa['propFix'][_0x4e44bf]||_0x4e44bf,_0x6bb0d4=_0x1813fa['propHooks'][_0x4e44bf]),void 0x0!==_0x240e51?_0x6bb0d4&&'set'in _0x6bb0d4&&void 0x0!==(_0x579581=_0x6bb0d4['set'](_0x2c73e0,_0x240e51,_0x4e44bf))?_0x579581:_0x2c73e0[_0x4e44bf]=_0x240e51:_0x6bb0d4&&'get'in _0x6bb0d4&&null!==(_0x579581=_0x6bb0d4['get'](_0x2c73e0,_0x4e44bf))?_0x579581:_0x2c73e0[_0x4e44bf];

},'propHooks':{
'tabIndex':{
'get':function(_0x5b7690){
var _0x87eee2=_0x1813fa['find']['attr'](_0x5b7690,'tabindex');
return _0x87eee2?parseInt(_0x87eee2,0xa):_0x24b243['test'](_0x5b7690['nodeName'])||_0x304afd['test'](_0x5b7690['nodeName'])&&_0x5b7690['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x139eea['optSelected']||(_0x1813fa['propHooks']['selected']={
'get':function(_0x3216ad){
return _0x3216ad=_0x3216ad['parentNode'],(_0x3216ad&&_0x3216ad['parentNode']&&_0x3216ad['parentNode']['selectedIndex'],null);

},'set':function(_0x20ccd8){
_0x20ccd8=_0x20ccd8['parentNode'],_0x20ccd8&&(_0x20ccd8['selectedIndex'],_0x20ccd8['parentNode']&&_0x20ccd8['parentNode']['selectedIndex']);

}
}),_0x1813fa['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x1813fa['propFix'][this['toLowerCase']()]=this;

}),_0x1813fa['fn']['extend']({
'addClass':function(_0x45da62){
var _0x3c8c5d,_0x496a15,_0x369801,_0x5c514d,_0x24fe49,_0x4ad503,_0x151757=0x0;
if(_0x1813fa['isFunction'](_0x45da62))return this['each'](function(_0x16bc3b){
_0x1813fa(this)['addClass'](_0x45da62['call'](this,_0x16bc3b,_0x35f14a(this)));

});
if('string'==typeof _0x45da62&&_0x45da62){
for(_0x3c8c5d=_0x45da62['match'](_0x35262d)||[];
_0x496a15=this[_0x151757++];
)if(_0x5c514d=_0x35f14a(_0x496a15),_0x369801=0x1===_0x496a15['nodeType']&&'\x20'+_0x43b7b0(_0x5c514d)+'\x20'){
for(_0x4ad503=0x0;
_0x24fe49=_0x3c8c5d[_0x4ad503++];
)0x0>_0x369801['indexOf']('\x20'+_0x24fe49+'\x20')&&(_0x369801+=_0x24fe49+'\x20');
_0x369801=_0x43b7b0(_0x369801),_0x5c514d!==_0x369801&&_0x496a15['setAttribute']('class',_0x369801);

}
}return this;

},'removeClass':function(_0x3b8e01){
var _0x292f01,_0x3a5b31,_0x53cdd5,_0x2bd016,_0xd11a82,_0x2298a3,_0x1ab18d=0x0;
if(_0x1813fa['isFunction'](_0x3b8e01))return this['each'](function(_0x14ab9c){
_0x1813fa(this)['removeClass'](_0x3b8e01['call'](this,_0x14ab9c,_0x35f14a(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3b8e01&&_0x3b8e01){
for(_0x292f01=_0x3b8e01['match'](_0x35262d)||[];
_0x3a5b31=this[_0x1ab18d++];
)if(_0x2bd016=_0x35f14a(_0x3a5b31),_0x53cdd5=0x1===_0x3a5b31['nodeType']&&'\x20'+_0x43b7b0(_0x2bd016)+'\x20'){
for(_0x2298a3=0x0;
_0xd11a82=_0x292f01[_0x2298a3++];
)for(;
-0x1<_0x53cdd5['indexOf']('\x20'+_0xd11a82+'\x20');
)_0x53cdd5=_0x53cdd5['replace']('\x20'+_0xd11a82+'\x20','\x20');
_0x53cdd5=_0x43b7b0(_0x53cdd5),_0x2bd016!==_0x53cdd5&&_0x3a5b31['setAttribute']('class',_0x53cdd5);

}
}return this;

},'toggleClass':function(_0x55af00,_0x31baff){
var _0x2ad6a1=typeof _0x55af00;
return'boolean'==typeof _0x31baff&&'string'===_0x2ad6a1?_0x31baff?this['addClass'](_0x55af00):this['removeClass'](_0x55af00):_0x1813fa['isFunction'](_0x55af00)?this['each'](function(_0x37118d){
_0x1813fa(this)['toggleClass'](_0x55af00['call'](this,_0x37118d,_0x35f14a(this),_0x31baff),_0x31baff);

}):this['each'](function(){
var _0x3813ff,_0x5c7a05,_0x379e15,_0x510e9d;
if('string'===_0x2ad6a1){
_0x5c7a05=0x0,_0x379e15=_0x1813fa(this);
for(_0x510e9d=_0x55af00['match'](_0x35262d)||[];
_0x3813ff=_0x510e9d[_0x5c7a05++];
)_0x379e15['hasClass'](_0x3813ff)?_0x379e15['removeClass'](_0x3813ff):_0x379e15['addClass'](_0x3813ff);

}else void 0x0!==_0x55af00&&'boolean'!==_0x2ad6a1||(_0x3813ff=_0x35f14a(this),_0x3813ff&&_0x4cb44d['set'](this,'__className__',_0x3813ff),this['setAttribute']&&this['setAttribute']('class',_0x3813ff||!0x1===_0x55af00?'':_0x4cb44d['get'](this,'__className__')||''));

});

},'hasClass':function(_0x1810b3){
var _0x33ba6f,_0x45656f=0x0;
for(_0x1810b3='\x20'+_0x1810b3+'\x20';
_0x33ba6f=this[_0x45656f++];
)if(0x1===_0x33ba6f['nodeType']&&-0x1<('\x20'+_0x43b7b0(_0x35f14a(_0x33ba6f))+'\x20')['indexOf'](_0x1810b3))return!0x0;
return!0x1;

}
});
var _0x3534b7=/\r/g;
_0x1813fa['fn']['extend']({
'val':function(_0x45f349){
var _0x3ef994,_0x2805fe,_0x30d574,_0x380379=this[0x0];
if(arguments['length'])return _0x30d574=_0x1813fa['isFunction'](_0x45f349),this['each'](function(_0x43d9bc){
var _0x1ed1d6;
0x1===this['nodeType']&&(_0x1ed1d6=_0x30d574?_0x45f349['call'](this,_0x43d9bc,_0x1813fa(this)['val']()):_0x45f349,null==_0x1ed1d6?_0x1ed1d6='':'number'==typeof _0x1ed1d6?_0x1ed1d6+='':Array['isArray'](_0x1ed1d6)&&(_0x1ed1d6=_0x1813fa['map'](_0x1ed1d6,function(_0x2e8097){
return null==_0x2e8097?'':_0x2e8097+'';

})),_0x3ef994=_0x1813fa['valHooks'][this['type']]||_0x1813fa['valHooks'][this['nodeName']['toLowerCase']()],_0x3ef994&&'set'in _0x3ef994&&void 0x0!==_0x3ef994['set'](this,_0x1ed1d6,'value')||(this['value']=_0x1ed1d6));

});
if(_0x380379)return _0x3ef994=_0x1813fa['valHooks'][_0x380379['type']]||_0x1813fa['valHooks'][_0x380379['nodeName']['toLowerCase']()],_0x3ef994&&'get'in _0x3ef994&&void 0x0!==(_0x2805fe=_0x3ef994['get'](_0x380379,'value'))?_0x2805fe:(_0x2805fe=_0x380379['value'],'string'==typeof _0x2805fe?_0x2805fe['replace'](_0x3534b7,''):null==_0x2805fe?'':_0x2805fe);

}
}),_0x1813fa['extend']({
'valHooks':{
'option':{
'get':function(_0x1224ad){
var _0xae4444=_0x1813fa['find']['attr'](_0x1224ad,'value');
return null!=_0xae4444?_0xae4444:_0x43b7b0(_0x1813fa['text'](_0x1224ad));

}
},'select':{
'get':function(_0xb69682){
var _0x47b84f,_0x4359ae,_0x7d1da1=_0xb69682['options'],_0x5a1656=_0xb69682['selectedIndex'],_0x525c43='select-one'===_0xb69682['type'],_0x1d0f5e=_0x525c43?null:[],_0x3fb9ae=_0x525c43?_0x5a1656+0x1:_0x7d1da1['length'];
for(_0x4359ae=0x0>_0x5a1656?_0x3fb9ae:_0x525c43?_0x5a1656:0x0;
_0x4359ae<_0x3fb9ae;
_0x4359ae++)if(_0x47b84f=_0x7d1da1[_0x4359ae],(_0x47b84f['selected']||_0x4359ae===_0x5a1656)&&!_0x47b84f['disabled']&&(!_0x47b84f['parentNode']['disabled']||!_0x3e392b(_0x47b84f['parentNode'],'optgroup'))){
if(_0xb69682=_0x1813fa(_0x47b84f)['val'](),_0x525c43)return _0xb69682;
_0x1d0f5e['push'](_0xb69682);

}return _0x1d0f5e;

},'set':function(_0x10e8a9,_0x7c1ea5){
for(var _0x2a7e9a,_0x539fa1,_0x3deeba=_0x10e8a9['options'],_0x29855f=_0x1813fa['makeArray'](_0x7c1ea5),_0x3b0b6a=_0x3deeba['length'];
_0x3b0b6a--;
)_0x539fa1=_0x3deeba[_0x3b0b6a],(_0x539fa1['selected']=-0x1<_0x1813fa['inArray'](_0x1813fa['valHooks']['option']['get'](_0x539fa1),_0x29855f))&&(_0x2a7e9a=!0x0);
return _0x2a7e9a||(_0x10e8a9['selectedIndex']=-0x1),_0x29855f;

}
}
}
}),_0x1813fa['each'](['radio','checkbox'],function(){
_0x1813fa['valHooks'][this]={
'set':function(_0x422280,_0x3da8b7){
if(Array['isArray'](_0x3da8b7))return _0x422280['checked']=-0x1<_0x1813fa['inArray'](_0x1813fa(_0x422280)['val'](),_0x3da8b7);

}
},_0x139eea['checkOn']||(_0x1813fa['valHooks'][this]['get']=function(_0x18d118){
return null===_0x18d118['getAttribute']('value')?'on':_0x18d118['value'];

});

});
var _0x30fe5b=/^(?:focusinfocus|focusoutblur)$/;
_0x1813fa['extend'](_0x1813fa['event'],{
'trigger':function(_0x33d4e6,_0x48799,_0x48aba0,_0x3a9b4b){
var _0x52a850,_0x46f140,_0x47e385,_0x5d7d61,_0x54e80c,_0x2be9b9,_0x57907b,_0x47d576=[_0x48aba0||_0x5d3760],_0x131886=_0x42e792['call'](_0x33d4e6,'type')?_0x33d4e6['type']:_0x33d4e6;
_0x52a850=_0x42e792['call'](_0x33d4e6,'namespace')?_0x33d4e6['namespace']['split']('.'):[];
if(_0x46f140=_0x47e385=_0x48aba0=_0x48aba0||_0x5d3760,0x3!==_0x48aba0['nodeType']&&0x8!==_0x48aba0['nodeType']&&!_0x30fe5b['test'](_0x131886+_0x1813fa['event']['triggered'])&&(-0x1<_0x131886['indexOf']('.')&&(_0x52a850=_0x131886['split']('.'),_0x131886=_0x52a850['shift'](),_0x52a850['sort']()),_0x54e80c=0x0>_0x131886['indexOf'](':')&&'on'+_0x131886,_0x33d4e6=_0x33d4e6[_0x1813fa['expando']]?_0x33d4e6:new _0x1813fa['Event'](_0x131886,'object'==typeof _0x33d4e6&&_0x33d4e6),_0x33d4e6['isTrigger']=_0x3a9b4b?0x2:0x3,_0x33d4e6['namespace']=_0x52a850['join']('.'),_0x33d4e6['rnamespace']=_0x33d4e6['namespace']?RegExp('(^|\x5c.)'+_0x52a850['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x33d4e6['result']=void 0x0,_0x33d4e6['target']||(_0x33d4e6['target']=_0x48aba0),_0x48799=null==_0x48799?[_0x33d4e6]:_0x1813fa['makeArray'](_0x48799,[_0x33d4e6]),_0x57907b=_0x1813fa['event']['special'][_0x131886]||{

},_0x3a9b4b||!_0x57907b['trigger']||!0x1!==_0x57907b['trigger']['apply'](_0x48aba0,_0x48799))){
if(!_0x3a9b4b&&!_0x57907b['noBubble']&&!_0x1813fa['isWindow'](_0x48aba0)){
_0x5d7d61=_0x57907b['delegateType']||_0x131886;
for(_0x30fe5b['test'](_0x5d7d61+_0x131886)||(_0x46f140=_0x46f140['parentNode']);
_0x46f140;
_0x46f140=_0x46f140['parentNode'])_0x47d576['push'](_0x46f140),_0x47e385=_0x46f140;
_0x47e385===(_0x48aba0['ownerDocument']||_0x5d3760)&&_0x47d576['push'](_0x47e385['defaultView']||_0x47e385['parentWindow']||_0x24ee59);

}for(_0x52a850=0x0;
(_0x46f140=_0x47d576[_0x52a850++])&&!_0x33d4e6['isPropagationStopped']();
)_0x33d4e6['type']=0x1<_0x52a850?_0x5d7d61:_0x57907b['bindType']||_0x131886,(_0x2be9b9=(_0x4cb44d['get'](_0x46f140,'events')||{

})[_0x33d4e6['type']]&&_0x4cb44d['get'](_0x46f140,'handle'))&&_0x2be9b9['apply'](_0x46f140,_0x48799),(_0x2be9b9=_0x54e80c&&_0x46f140[_0x54e80c])&&_0x2be9b9['apply']&&_0x3566e2(_0x46f140)&&(_0x33d4e6['result']=_0x2be9b9['apply'](_0x46f140,_0x48799),!0x1===_0x33d4e6['result']&&_0x33d4e6['preventDefault']());
return _0x33d4e6['type']=_0x131886,_0x3a9b4b||_0x33d4e6['isDefaultPrevented']()||_0x57907b['_default']&&!0x1!==_0x57907b['_default']['apply'](_0x47d576['pop'](),_0x48799)||!_0x3566e2(_0x48aba0)||_0x54e80c&&_0x1813fa['isFunction'](_0x48aba0[_0x131886])&&!_0x1813fa['isWindow'](_0x48aba0)&&(_0x47e385=_0x48aba0[_0x54e80c],_0x47e385&&(_0x48aba0[_0x54e80c]=null),_0x1813fa['event']['triggered']=_0x131886,_0x48aba0[_0x131886](),_0x1813fa['event']['triggered']=void 0x0,_0x47e385&&(_0x48aba0[_0x54e80c]=_0x47e385)),_0x33d4e6['result'];

}
},'simulate':function(_0x5ccc56,_0x27a952,_0x3bcee3){
_0x5ccc56=_0x1813fa['extend'](new _0x1813fa['Event'](),_0x3bcee3,{
'type':_0x5ccc56,'isSimulated':!0x0
}),_0x1813fa['event']['trigger'](_0x5ccc56,null,_0x27a952);

}
}),_0x1813fa['fn']['extend']({
'trigger':function(_0x2e8f84,_0xf56dd2){
return this['each'](function(){
_0x1813fa['event']['trigger'](_0x2e8f84,_0xf56dd2,this);

});

},'triggerHandler':function(_0x492349,_0x15552a){
var _0x4b2470=this[0x0];
if(_0x4b2470)return _0x1813fa['event']['trigger'](_0x492349,_0x15552a,_0x4b2470,!0x0);

}
}),_0x1813fa['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0xe86913,_0x5ba234){
_0x1813fa['fn'][_0x5ba234]=function(_0x3c92e7,_0x46dc99){
return 0x0<arguments['length']?this['on'](_0x5ba234,null,_0x3c92e7,_0x46dc99):this['trigger'](_0x5ba234);

};

}),_0x1813fa['fn']['extend']({
'hover':function(_0x2f9141,_0xc3b872){
return this['mouseenter'](_0x2f9141)['mouseleave'](_0xc3b872||_0x2f9141);

}
}),_0x139eea['focusin']='onfocusin'in _0x24ee59,_0x139eea['focusin']||_0x1813fa['each']({
'focus':'focusin','blur':'focusout'
},function(_0x57b72b,_0x10e2ef){
var _0x3a3b61=function(_0x190f2c){
_0x1813fa['event']['simulate'](_0x10e2ef,_0x190f2c['target'],_0x1813fa['event']['fix'](_0x190f2c));

};
_0x1813fa['event']['special'][_0x10e2ef]={
'setup':function(){
var _0x1b590b=this['ownerDocument']||this,_0x339e9e=_0x4cb44d['access'](_0x1b590b,_0x10e2ef);
_0x339e9e||_0x1b590b['addEventListener'](_0x57b72b,_0x3a3b61,!0x0),_0x4cb44d['access'](_0x1b590b,_0x10e2ef,(_0x339e9e||0x0)+0x1);

},'teardown':function(){
var _0x5bcf7d=this['ownerDocument']||this,_0x19359e=_0x4cb44d['access'](_0x5bcf7d,_0x10e2ef)-0x1;
_0x19359e?_0x4cb44d['access'](_0x5bcf7d,_0x10e2ef,_0x19359e):(_0x5bcf7d['removeEventListener'](_0x57b72b,_0x3a3b61,!0x0),_0x4cb44d['remove'](_0x5bcf7d,_0x10e2ef));

}
};

});
var _0x35f4e4=_0x24ee59['location'],_0x37136f=_0x1813fa['now'](),_0x23a6f6=/\?/;
_0x1813fa['parseXML']=function(_0x157003){
var _0x370761;
if(!_0x157003||'string'!=typeof _0x157003)return null;
try{
_0x370761=new _0x24ee59['DOMParser']()['parseFromString'](_0x157003,'text/xml');

}catch(_0x49f54a){
_0x370761=void 0x0;

}return _0x370761&&!_0x370761['getElementsByTagName']('parsererror')['length']||_0x1813fa['error']('Invalid\x20XML:\x20'+_0x157003),_0x370761;

};
var _0x4ee1f9=/\[\]$/,_0xf997f=/\r?\n/g,_0x2675aa=/^(?:submit|button|image|reset|file)$/i,_0x34d27b=/^(?:input|select|textarea|keygen)/i;
_0x1813fa['param']=function(_0x13c010,_0x4b4084){
var _0x738c7d,_0x195ddd=[],_0x3ce7bc=function(_0x7aa6ba,_0x269e03){
var _0x3e7caf=_0x1813fa['isFunction'](_0x269e03)?_0x269e03():_0x269e03;
_0x195ddd[_0x195ddd['length']]=encodeURIComponent(_0x7aa6ba)+'='+encodeURIComponent(null==_0x3e7caf?'':_0x3e7caf);

};
if(Array['isArray'](_0x13c010)||_0x13c010['jquery']&&!_0x1813fa['isPlainObject'](_0x13c010))_0x1813fa['each'](_0x13c010,function(){
_0x3ce7bc(this['name'],this['value']);

});
else{
for(_0x738c7d in _0x13c010)_0x4e7bd3(_0x738c7d,_0x13c010[_0x738c7d],_0x4b4084,_0x3ce7bc);

}return _0x195ddd['join']('&');

},_0x1813fa['fn']['extend']({
'serialize':function(){
return _0x1813fa['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xfc2951=_0x1813fa['prop'](this,'elements');
return _0xfc2951?_0x1813fa['makeArray'](_0xfc2951):this;

})['filter'](function(){
var _0x161353=this['type'];
return this['name']&&!_0x1813fa(this)['is'](':disabled')&&_0x34d27b['test'](this['nodeName'])&&!_0x2675aa['test'](_0x161353)&&(this['checked']||!_0x5be627['test'](_0x161353));

})['map'](function(_0x2dad01,_0x224947){
var _0x4d7f52=_0x1813fa(this)['val']();
return null==_0x4d7f52?null:Array['isArray'](_0x4d7f52)?_0x1813fa['map'](_0x4d7f52,function(_0x191cfa){
return{
'name':_0x224947['name'],'value':_0x191cfa['replace'](_0xf997f,'\x0d\x0a')
};

}):{
'name':_0x224947['name'],'value':_0x4d7f52['replace'](_0xf997f,'\x0d\x0a')
};

})['get']();

}
});
var _0x1d940e=/%20/g,_0x2b5d23=/#.*$/,_0x295548=/([?&])_=[^&]*/,_0x4d8370=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x3dff45=/^(?:GET|HEAD)$/,_0x443267=/^\/\//,_0x4a662d={

},_0x5515ec={

},_0x128229='*/'['concat']('*'),_0x4173da=_0x5d3760['createElement']('a');
_0x4173da['href']=_0x35f4e4['href'],_0x1813fa['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x35f4e4['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x35f4e4['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x128229,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x1813fa['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x2916bc,_0x1f6f17){
return _0x1f6f17?_0x2d0ab7(_0x2d0ab7(_0x2916bc,_0x1813fa['ajaxSettings']),_0x1f6f17):_0x2d0ab7(_0x1813fa['ajaxSettings'],_0x2916bc);

},'ajaxPrefilter':_0x2b7443(_0x4a662d),'ajaxTransport':_0x2b7443(_0x5515ec),'ajax':function(_0x2983a6,_0x1a422b){
function _0x33ff9e(_0x13c05c,_0x4a120b,_0x2cea23,_0x5ef12b){
var _0x12f6d9,_0xd7e852,_0x2c373a,_0x364d7f,_0x5d1675=_0x4a120b;
if(!_0x2312a0){
_0x2312a0=!0x0,_0x9675a7&&_0x24ee59['clearTimeout'](_0x9675a7),_0x32a714=void 0x0,_0x45a96a=_0x5ef12b||'',_0x329baf['readyState']=0x0<_0x13c05c?0x4:0x0,_0x5ef12b=0xc8<=_0x13c05c&&0x12c>_0x13c05c||0x130===_0x13c05c;
if(_0x2cea23){
_0x2c373a=_0x6e95e1;
for(var _0x2291ed=_0x329baf,_0x2c3bcd,_0x18d02d,_0x8cab66,_0x176dc5,_0x5bf979=_0x2c373a['contents'],_0x432563=_0x2c373a['dataTypes'];
'*'===_0x432563[0x0];
)_0x432563['shift'](),void 0x0===_0x2c3bcd&&(_0x2c3bcd=_0x2c373a['mimeType']||_0x2291ed['getResponseHeader']('Content-Type'));
if(_0x2c3bcd){
for(_0x18d02d in _0x5bf979)if(_0x5bf979[_0x18d02d]&&_0x5bf979[_0x18d02d]['test'](_0x2c3bcd)){
_0x432563['unshift'](_0x18d02d);
break;

}
}if(_0x432563[0x0]in _0x2cea23)_0x8cab66=_0x432563[0x0];
else{
for(_0x18d02d in _0x2cea23){
if(!_0x432563[0x0]||_0x2c373a['converters'][_0x18d02d+'\x20'+_0x432563[0x0]]){
_0x8cab66=_0x18d02d;
break;

}_0x176dc5||(_0x176dc5=_0x18d02d);

}_0x8cab66=_0x8cab66||_0x176dc5;

}_0x2c373a=_0x2cea23=_0x8cab66?(_0x8cab66!==_0x432563[0x0]&&_0x432563['unshift'](_0x8cab66),_0x2cea23[_0x8cab66]):void 0x0;

}var _0x48d722;
_0x2ecb84:{
_0x2cea23=_0x6e95e1,_0x2c3bcd=_0x2c373a,_0x18d02d=_0x329baf,_0x8cab66=_0x5ef12b;
var _0x22feba,_0x54a542,_0x54dc68;
_0x2c373a={

},_0x2291ed=_0x2cea23['dataTypes']['slice']();
if(_0x2291ed[0x1]){
for(_0x22feba in _0x2cea23['converters'])_0x2c373a[_0x22feba['toLowerCase']()]=_0x2cea23['converters'][_0x22feba];

}for(_0x176dc5=_0x2291ed['shift']();
_0x176dc5;
)if(_0x2cea23['responseFields'][_0x176dc5]&&(_0x18d02d[_0x2cea23['responseFields'][_0x176dc5]]=_0x2c3bcd),!_0x54dc68&&_0x8cab66&&_0x2cea23['dataFilter']&&(_0x2c3bcd=_0x2cea23['dataFilter'](_0x2c3bcd,_0x2cea23['dataType'])),_0x54dc68=_0x176dc5,_0x176dc5=_0x2291ed['shift']()){
if('*'===_0x176dc5)_0x176dc5=_0x54dc68;
else{
if('*'!==_0x54dc68&&_0x54dc68!==_0x176dc5){
if(_0x22feba=_0x2c373a[_0x54dc68+'\x20'+_0x176dc5]||_0x2c373a['*\x20'+_0x176dc5],!_0x22feba){
for(_0x48d722 in _0x2c373a)if(_0x54a542=_0x48d722['split']('\x20'),_0x54a542[0x1]===_0x176dc5&&(_0x22feba=_0x2c373a[_0x54dc68+'\x20'+_0x54a542[0x0]]||_0x2c373a['*\x20'+_0x54a542[0x0]])){
!0x0===_0x22feba?_0x22feba=_0x2c373a[_0x48d722]:!0x0!==_0x2c373a[_0x48d722]&&(_0x176dc5=_0x54a542[0x0],_0x2291ed['unshift'](_0x54a542[0x1]));
break;

}
}if(!0x0!==_0x22feba){
if(_0x22feba&&_0x2cea23['throws'])_0x2c3bcd=_0x22feba(_0x2c3bcd);
else try{
_0x2c3bcd=_0x22feba(_0x2c3bcd);

}catch(_0x36511b){
_0x48d722={
'state':'parsererror','error':_0x22feba?_0x36511b:'No\x20conversion\x20from\x20'+_0x54dc68+'\x20to\x20'+_0x176dc5
};
break _0x2ecb84;

}
}
}
}
}_0x48d722={
'state':'success','data':_0x2c3bcd
};

}_0x2c373a=_0x48d722,_0x5ef12b?(_0x6e95e1['ifModified']&&(_0x364d7f=_0x329baf['getResponseHeader']('Last-Modified'),_0x364d7f&&(_0x1813fa['lastModified'][_0x25f516]=_0x364d7f),_0x364d7f=_0x329baf['getResponseHeader']('etag'),_0x364d7f&&(_0x1813fa['etag'][_0x25f516]=_0x364d7f)),0xcc===_0x13c05c||'HEAD'===_0x6e95e1['type']?_0x5d1675='nocontent':0x130===_0x13c05c?_0x5d1675='notmodified':(_0x5d1675=_0x2c373a['state'],_0x12f6d9=_0x2c373a['data'],_0xd7e852=_0x2c373a['error'],_0x5ef12b=!_0xd7e852)):(_0xd7e852=_0x5d1675,!_0x13c05c&&_0x5d1675||(_0x5d1675='error',0x0>_0x13c05c&&(_0x13c05c=0x0))),_0x329baf['status']=_0x13c05c,_0x329baf['statusText']=(_0x4a120b||_0x5d1675)+'',_0x5ef12b?_0x4663f1['resolveWith'](_0x4bebd0,[_0x12f6d9,_0x5d1675,_0x329baf]):_0x4663f1['rejectWith'](_0x4bebd0,[_0x329baf,_0x5d1675,_0xd7e852]),_0x329baf['statusCode'](_0x2ed178),_0x2ed178=void 0x0,_0x48bf48&&_0x1ecad0['trigger'](_0x5ef12b?'ajaxSuccess':'ajaxError',[_0x329baf,_0x6e95e1,_0x5ef12b?_0x12f6d9:_0xd7e852]),_0x142920['fireWith'](_0x4bebd0,[_0x329baf,_0x5d1675]),_0x48bf48&&(_0x1ecad0['trigger']('ajaxComplete',[_0x329baf,_0x6e95e1]),--_0x1813fa['active']||_0x1813fa['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x2983a6&&(_0x1a422b=_0x2983a6,_0x2983a6=void 0x0),_0x1a422b=_0x1a422b||{

};
var _0x32a714,_0x25f516,_0x45a96a,_0x5dbcf3,_0x9675a7,_0x55de15,_0x2312a0,_0x48bf48,_0x1749a3,_0x1e5a44,_0x6e95e1=_0x1813fa['ajaxSetup']({

},_0x1a422b),_0x4bebd0=_0x6e95e1['context']||_0x6e95e1,_0x1ecad0=_0x6e95e1['context']&&(_0x4bebd0['nodeType']||_0x4bebd0['jquery'])?_0x1813fa(_0x4bebd0):_0x1813fa['event'],_0x4663f1=_0x1813fa['Deferred'](),_0x142920=_0x1813fa['Callbacks']('once\x20memory'),_0x2ed178=_0x6e95e1['statusCode']||{

},_0x55de23={

},_0x422ef2={

},_0x2c8247='canceled',_0x329baf={
'readyState':0x0,'getResponseHeader':function(_0x11bb05){
var _0x63a6b7;
if(_0x2312a0){
if(!_0x5dbcf3){
for(_0x5dbcf3={

};
_0x63a6b7=_0x4d8370['exec'](_0x45a96a);
)_0x5dbcf3[_0x63a6b7[0x1]['toLowerCase']()]=_0x63a6b7[0x2];

}_0x63a6b7=_0x5dbcf3[_0x11bb05['toLowerCase']()];

}return null==_0x63a6b7?null:_0x63a6b7;

},'getAllResponseHeaders':function(){
return _0x2312a0?_0x45a96a:null;

},'setRequestHeader':function(_0x518561,_0x29f98b){
return null==_0x2312a0&&(_0x518561=_0x422ef2[_0x518561['toLowerCase']()]=_0x422ef2[_0x518561['toLowerCase']()]||_0x518561,_0x55de23[_0x518561]=_0x29f98b),this;

},'overrideMimeType':function(_0x2375f0){
return null==_0x2312a0&&(_0x6e95e1['mimeType']=_0x2375f0),this;

},'statusCode':function(_0x489140){
var _0x5660bf;
if(_0x489140){
if(_0x2312a0)_0x329baf['always'](_0x489140[_0x329baf['status']]);
else{
for(_0x5660bf in _0x489140)_0x2ed178[_0x5660bf]=[_0x2ed178[_0x5660bf],_0x489140[_0x5660bf]];

}
}return this;

},'abort':function(_0x390380){
return _0x390380=_0x390380||_0x2c8247,(_0x32a714&&_0x32a714['abort'](_0x390380),_0x33ff9e(0x0,_0x390380),this);

}
};
if(_0x4663f1['promise'](_0x329baf),_0x6e95e1['url']=((_0x2983a6||_0x6e95e1['url']||_0x35f4e4['href'])+'')['replace'](_0x443267,_0x35f4e4['protocol']+'//'),_0x6e95e1['type']=_0x1a422b['method']||_0x1a422b['type']||_0x6e95e1['method']||_0x6e95e1['type'],_0x6e95e1['dataTypes']=(_0x6e95e1['dataType']||'*')['toLowerCase']()['match'](_0x35262d)||[''],null==_0x6e95e1['crossDomain']){
_0x55de15=_0x5d3760['createElement']('a');
try{
_0x55de15['href']=_0x6e95e1['url'],_0x55de15['href']=_0x55de15['href'],_0x6e95e1['crossDomain']=_0x4173da['protocol']+'//'+_0x4173da['host']!=_0x55de15['protocol']+'//'+_0x55de15['host'];

}catch(_0x140074){
_0x6e95e1['crossDomain']=!0x0;

}
}if(_0x6e95e1['data']&&_0x6e95e1['processData']&&'string'!=typeof _0x6e95e1['data']&&(_0x6e95e1['data']=_0x1813fa['param'](_0x6e95e1['data'],_0x6e95e1['traditional'])),_0xcfe7f9(_0x4a662d,_0x6e95e1,_0x1a422b,_0x329baf),_0x2312a0)return _0x329baf;
(_0x48bf48=_0x1813fa['event']&&_0x6e95e1['global'])&&0x0===_0x1813fa['active']++&&_0x1813fa['event']['trigger']('ajaxStart'),_0x6e95e1['type']=_0x6e95e1['type']['toUpperCase'](),_0x6e95e1['hasContent']=!_0x3dff45['test'](_0x6e95e1['type']),_0x25f516=_0x6e95e1['url']['replace'](_0x2b5d23,''),_0x6e95e1['hasContent']?_0x6e95e1['data']&&_0x6e95e1['processData']&&0x0===(_0x6e95e1['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x6e95e1['data']=_0x6e95e1['data']['replace'](_0x1d940e,'+')):(_0x1e5a44=_0x6e95e1['url']['slice'](_0x25f516['length']),_0x6e95e1['data']&&(_0x25f516+=(_0x23a6f6['test'](_0x25f516)?'&':'?')+_0x6e95e1['data'],delete _0x6e95e1['data']),!0x1===_0x6e95e1['cache']&&(_0x25f516=_0x25f516['replace'](_0x295548,'$1'),_0x1e5a44=(_0x23a6f6['test'](_0x25f516)?'&':'?')+'_='+_0x37136f++ +_0x1e5a44),_0x6e95e1['url']=_0x25f516+_0x1e5a44),_0x6e95e1['ifModified']&&(_0x1813fa['lastModified'][_0x25f516]&&_0x329baf['setRequestHeader']('If-Modified-Since',_0x1813fa['lastModified'][_0x25f516]),_0x1813fa['etag'][_0x25f516]&&_0x329baf['setRequestHeader']('If-None-Match',_0x1813fa['etag'][_0x25f516])),(_0x6e95e1['data']&&_0x6e95e1['hasContent']&&!0x1!==_0x6e95e1['contentType']||_0x1a422b['contentType'])&&_0x329baf['setRequestHeader']('Content-Type',_0x6e95e1['contentType']),_0x329baf['setRequestHeader']('Accept',_0x6e95e1['dataTypes'][0x0]&&_0x6e95e1['accepts'][_0x6e95e1['dataTypes'][0x0]]?_0x6e95e1['accepts'][_0x6e95e1['dataTypes'][0x0]]+('*'!==_0x6e95e1['dataTypes'][0x0]?',\x20'+_0x128229+';
\x20q=0.01':''):_0x6e95e1['accepts']['*']);
for(_0x1749a3 in _0x6e95e1['headers'])_0x329baf['setRequestHeader'](_0x1749a3,_0x6e95e1['headers'][_0x1749a3]);
if(_0x6e95e1['beforeSend']&&(!0x1===_0x6e95e1['beforeSend']['call'](_0x4bebd0,_0x329baf,_0x6e95e1)||_0x2312a0))return _0x329baf['abort']();
if(_0x2c8247='abort',_0x142920['add'](_0x6e95e1['complete']),_0x329baf['done'](_0x6e95e1['success']),_0x329baf['fail'](_0x6e95e1['error']),_0x32a714=_0xcfe7f9(_0x5515ec,_0x6e95e1,_0x1a422b,_0x329baf)){
if(_0x329baf['readyState']=0x1,_0x48bf48&&_0x1ecad0['trigger']('ajaxSend',[_0x329baf,_0x6e95e1]),_0x2312a0)return _0x329baf;
_0x6e95e1['async']&&0x0<_0x6e95e1['timeout']&&(_0x9675a7=_0x24ee59['setTimeout'](function(){
_0x329baf['abort']('timeout');

},_0x6e95e1['timeout']));
try{
_0x2312a0=!0x1,_0x32a714['send'](_0x55de23,_0x33ff9e);

}catch(_0x3b0250){
if(_0x2312a0)throw _0x3b0250;
_0x33ff9e(-0x1,_0x3b0250);

}
}else _0x33ff9e(-0x1,'No\x20Transport');
return _0x329baf;

},'getJSON':function(_0x3cca67,_0x3ef504,_0x3104ff){
return _0x1813fa['get'](_0x3cca67,_0x3ef504,_0x3104ff,'json');

},'getScript':function(_0x2ddb5e,_0x44611e){
return _0x1813fa['get'](_0x2ddb5e,void 0x0,_0x44611e,'script');

}
}),_0x1813fa['each'](['get','post'],function(_0x5396dd,_0x4106c2){
_0x1813fa[_0x4106c2]=function(_0x2a6835,_0x592be4,_0x1d9985,_0x2d5fcd){
return _0x1813fa['isFunction'](_0x592be4)&&(_0x2d5fcd=_0x2d5fcd||_0x1d9985,_0x1d9985=_0x592be4,_0x592be4=void 0x0),_0x1813fa['ajax'](_0x1813fa['extend']({
'url':_0x2a6835,'type':_0x4106c2,'dataType':_0x2d5fcd,'data':_0x592be4,'success':_0x1d9985
},_0x1813fa['isPlainObject'](_0x2a6835)&&_0x2a6835));

};

}),_0x1813fa['_evalUrl']=function(_0xa82d77){
return _0x1813fa['ajax']({
'url':_0xa82d77,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x1813fa['fn']['extend']({
'wrapAll':function(_0x5f55a2){
var _0x1a9b5e;
return this[0x0]&&(_0x1813fa['isFunction'](_0x5f55a2)&&(_0x5f55a2=_0x5f55a2['call'](this[0x0])),_0x1a9b5e=_0x1813fa(_0x5f55a2,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1a9b5e['insertBefore'](this[0x0]),_0x1a9b5e['map'](function(){
for(var _0xf253a7=this;
_0xf253a7['firstElementChild'];
)_0xf253a7=_0xf253a7['firstElementChild'];
return _0xf253a7;

})['append'](this)),this;

},'wrapInner':function(_0x2124f6){
return _0x1813fa['isFunction'](_0x2124f6)?this['each'](function(_0x5ba985){
_0x1813fa(this)['wrapInner'](_0x2124f6['call'](this,_0x5ba985));

}):this['each'](function(){
var _0x4de74e=_0x1813fa(this),_0x63502c=_0x4de74e['contents']();
_0x63502c['length']?_0x63502c['wrapAll'](_0x2124f6):_0x4de74e['append'](_0x2124f6);

});

},'wrap':function(_0x44ed5c){
var _0x397249=_0x1813fa['isFunction'](_0x44ed5c);
return this['each'](function(_0x5a5ae7){
_0x1813fa(this)['wrapAll'](_0x397249?_0x44ed5c['call'](this,_0x5a5ae7):_0x44ed5c);

});

},'unwrap':function(_0x284f89){
return this['parent'](_0x284f89)['not']('body')['each'](function(){
_0x1813fa(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x1813fa['expr']['pseudos']['hidden']=function(_0x5e4bfa){
return!_0x1813fa['expr']['pseudos']['visible'](_0x5e4bfa);

},_0x1813fa['expr']['pseudos']['visible']=function(_0x584a10){
return!(!_0x584a10['offsetWidth']&&!_0x584a10['offsetHeight']&&!_0x584a10['getClientRects']()['length']);

},_0x1813fa['ajaxSettings']['xhr']=function(){
try{
return new _0x24ee59['XMLHttpRequest']();

}catch(_0x4d4cfc){

}
};
var _0x2b94f2={
'0':0xc8,0x4c7:0xcc
},_0x48a2b6=_0x1813fa['ajaxSettings']['xhr']();
_0x139eea['cors']=!!_0x48a2b6&&'withCredentials'in _0x48a2b6,_0x139eea['ajax']=_0x48a2b6=!!_0x48a2b6,_0x1813fa['ajaxTransport'](function(_0x81a91e){
var _0x14e2a3,_0x3f47e9;
if(_0x139eea['cors']||_0x48a2b6&&!_0x81a91e['crossDomain'])return{
'send':function(_0x1c8dd9,_0x3e4600){
var _0x43ccc3,_0x2cda31=_0x81a91e['xhr']();
if(_0x2cda31['open'](_0x81a91e['type'],_0x81a91e['url'],_0x81a91e['async'],_0x81a91e['username'],_0x81a91e['password']),_0x81a91e['xhrFields']){
for(_0x43ccc3 in _0x81a91e['xhrFields'])_0x2cda31[_0x43ccc3]=_0x81a91e['xhrFields'][_0x43ccc3];

}_0x81a91e['mimeType']&&_0x2cda31['overrideMimeType']&&_0x2cda31['overrideMimeType'](_0x81a91e['mimeType']),_0x81a91e['crossDomain']||_0x1c8dd9['X-Requested-With']||(_0x1c8dd9['X-Requested-With']='XMLHttpRequest');
for(_0x43ccc3 in _0x1c8dd9)_0x2cda31['setRequestHeader'](_0x43ccc3,_0x1c8dd9[_0x43ccc3]);
_0x14e2a3=function(_0x3ab9f3){
return function(){
_0x14e2a3&&(_0x14e2a3=_0x3f47e9=_0x2cda31['onload']=_0x2cda31['onerror']=_0x2cda31['onabort']=_0x2cda31['onreadystatechange']=null,'abort'===_0x3ab9f3?_0x2cda31['abort']():'error'===_0x3ab9f3?'number'!=typeof _0x2cda31['status']?_0x3e4600(0x0,'error'):_0x3e4600(_0x2cda31['status'],_0x2cda31['statusText']):_0x3e4600(_0x2b94f2[_0x2cda31['status']]||_0x2cda31['status'],_0x2cda31['statusText'],'text'!==(_0x2cda31['responseType']||'text')||'string'!=typeof _0x2cda31['responseText']?{
'binary':_0x2cda31['response']
}:{
'text':_0x2cda31['responseText']
},_0x2cda31['getAllResponseHeaders']()));

};

},_0x2cda31['onload']=_0x14e2a3(),_0x3f47e9=_0x2cda31['onerror']=_0x14e2a3('error'),void 0x0!==_0x2cda31['onabort']?_0x2cda31['onabort']=_0x3f47e9:_0x2cda31['onreadystatechange']=function(){
0x4===_0x2cda31['readyState']&&_0x24ee59['setTimeout'](function(){
_0x14e2a3&&_0x3f47e9();

});

},_0x14e2a3=_0x14e2a3('abort');
try{
_0x2cda31['send'](_0x81a91e['hasContent']&&_0x81a91e['data']||null);

}catch(_0x198909){
if(_0x14e2a3)throw _0x198909;

}
},'abort':function(){
_0x14e2a3&&_0x14e2a3();

}
};

}),_0x1813fa['ajaxPrefilter'](function(_0x462d5b){
_0x462d5b['crossDomain']&&(_0x462d5b['contents']['script']=!0x1);

}),_0x1813fa['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x12ca5b){
return _0x1813fa['globalEval'](_0x12ca5b),_0x12ca5b;

}
}
}),_0x1813fa['ajaxPrefilter']('script',function(_0x2609a9){
void 0x0===_0x2609a9['cache']&&(_0x2609a9['cache']=!0x1),_0x2609a9['crossDomain']&&(_0x2609a9['type']='GET');

}),_0x1813fa['ajaxTransport']('script',function(_0x4bf342){
if(_0x4bf342['crossDomain']){
var _0x20fb5b,_0x5e398b;
return{
'send':function(_0xce47cd,_0x5bb3fc){
_0x20fb5b=_0x1813fa('<script>')['prop']({
'charset':_0x4bf342['scriptCharset'],'src':_0x4bf342['url']
})['on']('load\x20error',_0x5e398b=function(_0x4560d9){
_0x20fb5b['remove'](),_0x5e398b=null,_0x4560d9&&_0x5bb3fc('error'===_0x4560d9['type']?0x194:0xc8,_0x4560d9['type']);

}),_0x5d3760['head']['appendChild'](_0x20fb5b[0x0]);

},'abort':function(){
_0x5e398b&&_0x5e398b();

}
};

}
});
var _0x30358d=[],_0x5ecbf8=/(=)\?(?=&|$)|\?\?/;
_0x1813fa['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x148483=_0x30358d['pop']()||_0x1813fa['expando']+'_'+_0x37136f++;
return this[_0x148483]=!0x0,_0x148483;

}
}),_0x1813fa['ajaxPrefilter']('json\x20jsonp',function(_0x5bc490,_0x33b338,_0x3a302b){
var _0x5d9827,_0x46f962,_0x4795e5,_0x53228e=!0x1!==_0x5bc490['jsonp']&&(_0x5ecbf8['test'](_0x5bc490['url'])?'url':'string'==typeof _0x5bc490['data']&&0x0===(_0x5bc490['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x5ecbf8['test'](_0x5bc490['data'])&&'data');
if(_0x53228e||'jsonp'===_0x5bc490['dataTypes'][0x0])return _0x5d9827=_0x5bc490['jsonpCallback']=_0x1813fa['isFunction'](_0x5bc490['jsonpCallback'])?_0x5bc490['jsonpCallback']():_0x5bc490['jsonpCallback'],_0x53228e?_0x5bc490[_0x53228e]=_0x5bc490[_0x53228e]['replace'](_0x5ecbf8,'$1'+_0x5d9827):!0x1!==_0x5bc490['jsonp']&&(_0x5bc490['url']+=(_0x23a6f6['test'](_0x5bc490['url'])?'&':'?')+_0x5bc490['jsonp']+'='+_0x5d9827),_0x5bc490['converters']['script\x20json']=function(){
return _0x4795e5||_0x1813fa['error'](_0x5d9827+'\x20was\x20not\x20called'),_0x4795e5[0x0];

},_0x5bc490['dataTypes'][0x0]='json',_0x46f962=_0x24ee59[_0x5d9827],_0x24ee59[_0x5d9827]=function(){
_0x4795e5=arguments;

},_0x3a302b['always'](function(){
void 0x0===_0x46f962?_0x1813fa(_0x24ee59)['removeProp'](_0x5d9827):_0x24ee59[_0x5d9827]=_0x46f962,_0x5bc490[_0x5d9827]&&(_0x5bc490['jsonpCallback']=_0x33b338['jsonpCallback'],_0x30358d['push'](_0x5d9827)),_0x4795e5&&_0x1813fa['isFunction'](_0x46f962)&&_0x46f962(_0x4795e5[0x0]),_0x4795e5=_0x46f962=void 0x0;

}),'script';

});
var _0x1d3869=_0x139eea,_0x14872f,_0xe325f5=_0x5d3760['implementation']['createHTMLDocument']('')['body'];
_0x14872f=(_0xe325f5['innerHTML']='<form></form><form></form>',0x2===_0xe325f5['childNodes']['length']),_0x1d3869['createHTMLDocument']=_0x14872f,_0x1813fa['parseHTML']=function(_0x3a5358,_0x3555a9,_0x25e999){
if('string'!=typeof _0x3a5358)return[];
'boolean'==typeof _0x3555a9&&(_0x25e999=_0x3555a9,_0x3555a9=!0x1);
var _0x4cc1af,_0x3c88ca,_0x8c4c7b;
return _0x3555a9||(_0x139eea['createHTMLDocument']?(_0x3555a9=_0x5d3760['implementation']['createHTMLDocument'](''),_0x4cc1af=_0x3555a9['createElement']('base'),_0x4cc1af['href']=_0x5d3760['location']['href'],_0x3555a9['head']['appendChild'](_0x4cc1af)):_0x3555a9=_0x5d3760),_0x3c88ca=_0x1d3b37['exec'](_0x3a5358),_0x8c4c7b=!_0x25e999&&[],_0x3c88ca?[_0x3555a9['createElement'](_0x3c88ca[0x1])]:(_0x3c88ca=_0x2a6559([_0x3a5358],_0x3555a9,_0x8c4c7b),_0x8c4c7b&&_0x8c4c7b['length']&&_0x1813fa(_0x8c4c7b)['remove'](),_0x1813fa['merge']([],_0x3c88ca['childNodes']));

},_0x1813fa['fn']['load']=function(_0x3e0bb7,_0x53d8ce,_0x283786){
var _0x12a526,_0x3175a5,_0x403810,_0x2c988b=this,_0x5c7ce3=_0x3e0bb7['indexOf']('\x20');
return-0x1<_0x5c7ce3&&(_0x12a526=_0x43b7b0(_0x3e0bb7['slice'](_0x5c7ce3)),_0x3e0bb7=_0x3e0bb7['slice'](0x0,_0x5c7ce3)),_0x1813fa['isFunction'](_0x53d8ce)?(_0x283786=_0x53d8ce,_0x53d8ce=void 0x0):_0x53d8ce&&'object'==typeof _0x53d8ce&&(_0x3175a5='POST'),0x0<_0x2c988b['length']&&_0x1813fa['ajax']({
'url':_0x3e0bb7,'type':_0x3175a5||'GET','dataType':'html','data':_0x53d8ce
})['done'](function(_0x5836b9){
_0x403810=arguments,_0x2c988b['html'](_0x12a526?_0x1813fa('<div>')['append'](_0x1813fa['parseHTML'](_0x5836b9))['find'](_0x12a526):_0x5836b9);

})['always'](_0x283786&&function(_0x596829,_0x1f9efe){
_0x2c988b['each'](function(){
_0x283786['apply'](this,_0x403810||[_0x596829['responseText'],_0x1f9efe,_0x596829]);

});

}),this;

},_0x1813fa['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2eca4a,_0xcf5fe8){
_0x1813fa['fn'][_0xcf5fe8]=function(_0x4bb83c){
return this['on'](_0xcf5fe8,_0x4bb83c);

};

}),_0x1813fa['expr']['pseudos']['animated']=function(_0x1eb5dc){
return _0x1813fa['grep'](_0x1813fa['timers'],function(_0x46f727){
return _0x1eb5dc===_0x46f727['elem'];

})['length'];

},_0x1813fa['offset']={
'setOffset':function(_0x8fd78f,_0x5012ea,_0x29c81f){
var _0x17df5e,_0x251b12,_0x52c6eb,_0x165128,_0x1721f1,_0x52ebe6,_0xbea205=_0x1813fa['css'](_0x8fd78f,'position'),_0x265257=_0x1813fa(_0x8fd78f),_0xb99f8={

};
'static'===_0xbea205&&(_0x8fd78f['style']['position']='relative'),_0x1721f1=_0x265257['offset'](),_0x52c6eb=_0x1813fa['css'](_0x8fd78f,'top'),_0x52ebe6=_0x1813fa['css'](_0x8fd78f,'left'),('absolute'===_0xbea205||'fixed'===_0xbea205)&&-0x1<(_0x52c6eb+_0x52ebe6)['indexOf']('auto')?(_0x17df5e=_0x265257['position'](),_0x165128=_0x17df5e['top'],_0x251b12=_0x17df5e['left']):(_0x165128=parseFloat(_0x52c6eb)||0x0,_0x251b12=parseFloat(_0x52ebe6)||0x0),_0x1813fa['isFunction'](_0x5012ea)&&(_0x5012ea=_0x5012ea['call'](_0x8fd78f,_0x29c81f,_0x1813fa['extend']({

},_0x1721f1))),null!=_0x5012ea['top']&&(_0xb99f8['top']=_0x5012ea['top']-_0x1721f1['top']+_0x165128),null!=_0x5012ea['left']&&(_0xb99f8['left']=_0x5012ea['left']-_0x1721f1['left']+_0x251b12),'using'in _0x5012ea?_0x5012ea['using']['call'](_0x8fd78f,_0xb99f8):_0x265257['css'](_0xb99f8);

}
},_0x1813fa['fn']['extend']({
'offset':function(_0x584c72){
if(arguments['length'])return void 0x0===_0x584c72?this:this['each'](function(_0x45e7b8){
_0x1813fa['offset']['setOffset'](this,_0x584c72,_0x45e7b8);

});
var _0x3709ec,_0x3fe8a9,_0x26a9da,_0xcd36b2,_0x42d9d0=this[0x0];
if(_0x42d9d0)return _0x42d9d0['getClientRects']()['length']?(_0x26a9da=_0x42d9d0['getBoundingClientRect'](),_0x3709ec=_0x42d9d0['ownerDocument'],_0x3fe8a9=_0x3709ec['documentElement'],_0xcd36b2=_0x3709ec['defaultView'],{
'top':_0x26a9da['top']+_0xcd36b2['pageYOffset']-_0x3fe8a9['clientTop'],'left':_0x26a9da['left']+_0xcd36b2['pageXOffset']-_0x3fe8a9['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x49d1b6,_0x4381c0,_0x19fb6b=this[0x0],_0x3f49db={
'top':0x0,'left':0x0
};
return'fixed'===_0x1813fa['css'](_0x19fb6b,'position')?_0x4381c0=_0x19fb6b['getBoundingClientRect']():(_0x49d1b6=this['offsetParent'](),_0x4381c0=this['offset'](),_0x3e392b(_0x49d1b6[0x0],'html')||(_0x3f49db=_0x49d1b6['offset']()),_0x3f49db={
'top':_0x3f49db['top']+_0x1813fa['css'](_0x49d1b6[0x0],'borderTopWidth',!0x0),'left':_0x3f49db['left']+_0x1813fa['css'](_0x49d1b6[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x4381c0['top']-_0x3f49db['top']-_0x1813fa['css'](_0x19fb6b,'marginTop',!0x0),'left':_0x4381c0['left']-_0x3f49db['left']-_0x1813fa['css'](_0x19fb6b,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x3bd6b0=this['offsetParent'];
_0x3bd6b0&&'static'===_0x1813fa['css'](_0x3bd6b0,'position');
)_0x3bd6b0=_0x3bd6b0['offsetParent'];
return _0x3bd6b0||_0x3a01a5;

});

}
}),_0x1813fa['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x227601,_0x3adf49){
var _0x50402c='pageYOffset'===_0x3adf49;
_0x1813fa['fn'][_0x227601]=function(_0x291acd){
return _0x123313(this,function(_0x31ca83,_0x1a1e3a,_0x4af32b){
var _0x48f44b;
return _0x1813fa['isWindow'](_0x31ca83)?_0x48f44b=_0x31ca83:0x9===_0x31ca83['nodeType']&&(_0x48f44b=_0x31ca83['defaultView']),void 0x0===_0x4af32b?_0x48f44b?_0x48f44b[_0x3adf49]:_0x31ca83[_0x1a1e3a]:void(_0x48f44b?_0x48f44b['scrollTo'](_0x50402c?_0x48f44b['pageXOffset']:_0x4af32b,_0x50402c?_0x4af32b:_0x48f44b['pageYOffset']):_0x31ca83[_0x1a1e3a]=_0x4af32b);

},_0x227601,_0x291acd,arguments['length']);

};

}),_0x1813fa['each'](['top','left'],function(_0x28e06d,_0x51ad99){
_0x1813fa['cssHooks'][_0x51ad99]=_0x3f2b6d(_0x139eea['pixelPosition'],function(_0x3bb0c8,_0x40fa79){
if(_0x40fa79)return _0x40fa79=_0x5d0d24(_0x3bb0c8,_0x51ad99),_0x287378['test'](_0x40fa79)?_0x1813fa(_0x3bb0c8)['position']()[_0x51ad99]+'px':_0x40fa79;

});

}),_0x1813fa['each']({
'Height':'height','Width':'width'
},function(_0x4ae7d9,_0x2b20a9){
_0x1813fa['each']({
'padding':'inner'+_0x4ae7d9,'content':_0x2b20a9,'':'outer'+_0x4ae7d9
},function(_0x422249,_0x56b390){
_0x1813fa['fn'][_0x56b390]=function(_0x2bd62d,_0x5877cb){
var _0x1e4938=arguments['length']&&(_0x422249||'boolean'!=typeof _0x2bd62d),_0x54f5e5=_0x422249||(!0x0===_0x2bd62d||!0x0===_0x5877cb?'margin':'border');
return _0x123313(this,function(_0x21e78d,_0x3f49e6,_0x160194){
var _0x28e4cd;
return _0x1813fa['isWindow'](_0x21e78d)?0x0===_0x56b390['indexOf']('outer')?_0x21e78d['inner'+_0x4ae7d9]:_0x21e78d['document']['documentElement']['client'+_0x4ae7d9]:0x9===_0x21e78d['nodeType']?(_0x28e4cd=_0x21e78d['documentElement'],Math['max'](_0x21e78d['body']['scroll'+_0x4ae7d9],_0x28e4cd['scroll'+_0x4ae7d9],_0x21e78d['body']['offset'+_0x4ae7d9],_0x28e4cd['offset'+_0x4ae7d9],_0x28e4cd['client'+_0x4ae7d9])):void 0x0===_0x160194?_0x1813fa['css'](_0x21e78d,_0x3f49e6,_0x54f5e5):_0x1813fa['style'](_0x21e78d,_0x3f49e6,_0x160194,_0x54f5e5);

},_0x2b20a9,_0x1e4938?_0x2bd62d:void 0x0,_0x1e4938);

};

});

}),_0x1813fa['fn']['extend']({
'bind':function(_0x2d7f0f,_0x4cf824,_0x2bab45){
return this['on'](_0x2d7f0f,null,_0x4cf824,_0x2bab45);

},'unbind':function(_0x1995b8,_0x1d5ecd){
return this['off'](_0x1995b8,null,_0x1d5ecd);

},'delegate':function(_0x497825,_0x2f2c5b,_0x525dc6,_0x1c4f90){
return this['on'](_0x2f2c5b,_0x497825,_0x525dc6,_0x1c4f90);

},'undelegate':function(_0x4913f3,_0x172ee2,_0x5f5217){
return 0x1===arguments['length']?this['off'](_0x4913f3,'**'):this['off'](_0x172ee2,_0x4913f3||'**',_0x5f5217);

}
}),_0x1813fa['holdReady']=function(_0x115d53){
_0x115d53?_0x1813fa['readyWait']++:_0x1813fa['ready'](!0x0);

},_0x1813fa['isArray']=Array['isArray'],_0x1813fa['parseJSON']=JSON['parse'],_0x1813fa['nodeName']=_0x3e392b,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x1813fa;

});
var _0x2c3f36=_0x24ee59['jQuery'],_0x3dd453=_0x24ee59['$'];
return _0x1813fa['noConflict']=function(_0x873ac3){
return _0x24ee59['$']===_0x1813fa&&(_0x24ee59['$']=_0x3dd453),_0x873ac3&&_0x24ee59['jQuery']===_0x1813fa&&(_0x24ee59['jQuery']=_0x2c3f36),_0x1813fa;

},_0x3f1406||(_0x24ee59['jQuery']=_0x24ee59['$']=_0x1813fa),_0x1813fa;

});
function getInternetExplorerVersion(){
var _0x3dfcde=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x3dfcde=parseFloat(RegExp['$1'])),_0x3dfcde;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x2e14d5){
for(var _0x54b392=window['location']['search']['substring'](0x1)['split']('&'),_0x18a968=0x0;
_0x18a968<_0x54b392['length'];
_0x18a968++){
var _0x1f8022=_0x54b392[_0x18a968]['match'](/([^=]+?)=(.+)/);
if(_0x1f8022&&decodeURIComponent(_0x1f8022[0x1])==_0x2e14d5)return decodeURIComponent(_0x1f8022[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x42a815,_0x481798){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x481798||null,this['settings']={

};
for(var _0x220262 in this['defaults'])this['settings'][_0x220262]=this['defaults'][_0x220262];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x42a815)){
for(var _0x1552ca in _0x42a815)this['settings'][_0x1552ca]=_0x42a815[_0x1552ca];

}'[object\x20Function]'===Object['prototype']['toString']['call'](jukebox['Manager'])&&(jukebox['Manager']=new jukebox['Manager']()),this['resource']=this['isPlaying']=null,this['resource']='[object\x20Object]'===Object['prototype']['toString']['call'](jukebox['Manager'])?jukebox['Manager']['getPlayableResource'](this['settings']['resources']):this['settings']['resources'][0x0]||null;
if(null===this['resource'])throw'Your\x20browser\x20can\x27t\x20playback\x20the\x20given\x20resources\x20-\x20or\x20you\x20have\x20missed\x20to\x20include\x20jukebox.Manager';
return this['__init'](),this;

},jukebox['__jukeboxId']=0x0,jukebox['Player']['prototype']={
'defaults':{
'resources':[],'autoplay':!0x1,'spritemap':{

},'flashMediaElement':'./swf/FlashMediaElement.swf','timeout':0x3e8
},'__addToManager':function(){
!0x0!==this['__wasAddedToManager']&&(jukebox['Manager']['add'](this),this['__wasAddedToManager']=!0x0);

},'__init':function(){
var _0x37e4f6=this,_0x4928bc=this['settings'],_0x5e56f1={

},_0x2ab180;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5e56f1=jukebox['Manager']['features']);
if(!0x0===_0x5e56f1['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x8356d8=function(_0x1dd330){
_0x37e4f6['__addToManager'](_0x1dd330);

};
this['context']['addEventListener']('canplaythrough',_0x8356d8,!0x0),window['setTimeout'](function(){
_0x37e4f6['context']['removeEventListener']('canplaythrough',_0x8356d8,!0x0),_0x8356d8('timeout');

},_0x4928bc['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x2ab180 in this['HTML5API'])this[_0x2ab180]=this['HTML5API'][_0x2ab180];
0x1<_0x5e56f1['channels']?!0x0===_0x4928bc['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x4928bc['spritemap'][_0x4928bc['autoplay']]&&this['play'](_0x4928bc['autoplay']):0x1===_0x5e56f1['channels']&&void 0x0!==_0x4928bc['spritemap'][_0x4928bc['autoplay']]&&(this['backgroundMusic']=_0x4928bc['spritemap'][_0x4928bc['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x4928bc['autoplay'])),0x1==_0x5e56f1['channels']&&!0x0!==_0x4928bc['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x37e4f6['isPlaying']&&(_0x37e4f6['pause'](),_0x37e4f6['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x37e4f6['__wasAutoPaused']&&(_0x37e4f6['resume'](),delete _0x37e4f6['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x5e56f1['flashaudio']){
for(_0x2ab180 in this['FLASHAPI'])this[_0x2ab180]=this['FLASHAPI'][_0x2ab180];
_0x5e56f1=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x4928bc['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x5e56f1),!0x0===_0x4928bc['autoplay']?this['play'](0x0):_0x4928bc['spritemap'][_0x4928bc['autoplay']]&&this['play'](_0x4928bc['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0x2ebd91){
var _0x508b6c,_0x3c4676=this['settings']['flashMediaElement'],_0x9885df,_0x5eb3c8={
'flashvars':_0x2ebd91['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x508b6c=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x508b6c);
var _0x12446f=document['createElement']('object');
_0x12446f['id']='jukebox-flashstream-'+this['id'],_0x12446f['setAttribute']('type','application/x-shockwave-flash'),_0x12446f['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x12446f['setAttribute']('width','0'),_0x12446f['setAttribute']('height','0'),_0x5eb3c8['movie']=_0x3c4676+'?x='+(Date['now']?Date['now']():+new Date()),_0x5eb3c8['flashvars']=_0x2ebd91['join']('&amp;
');
for(_0x9885df in _0x5eb3c8)_0x2ebd91=document['createElement']('param'),_0x2ebd91['setAttribute']('name',_0x9885df),_0x2ebd91['setAttribute']('value',_0x5eb3c8[_0x9885df]),_0x12446f['appendChild'](_0x2ebd91);
_0x508b6c['outerHTML']=_0x12446f['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x508b6c=document['createElement']('embed'),_0x508b6c['id']='jukebox-flashstream-'+this['id'],_0x508b6c['setAttribute']('type','application/x-shockwave-flash'),_0x508b6c['setAttribute']('width','100'),_0x508b6c['setAttribute']('height','100'),_0x5eb3c8['play']=!0x1,_0x5eb3c8['loop']=!0x1,_0x5eb3c8['src']=_0x3c4676+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x9885df in _0x5eb3c8)_0x508b6c['setAttribute'](_0x9885df,_0x5eb3c8[_0x9885df]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x508b6c),this['context']=_0x508b6c;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x7dd511=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x7dd511,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x7dd511-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x4f2090,_0x31d7b8){
if(null!==this['isPlaying']&&!0x0!==_0x31d7b8)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x4f2090,this['id']);
else{
var _0x4ffb5b=this['settings']['spritemap'],_0x2f6d35;
if(void 0x0!==_0x4ffb5b[_0x4f2090])_0x2f6d35=_0x4ffb5b[_0x4f2090]['start'];
else{
if('number'===typeof _0x4f2090){
_0x2f6d35=_0x4f2090;
for(var _0x59d721 in _0x4ffb5b)if(_0x2f6d35>=_0x4ffb5b[_0x59d721]['start']&&_0x2f6d35<=_0x4ffb5b[_0x59d721]['end']){
_0x4f2090=_0x59d721;
break;

}
}
}void 0x0!==_0x2f6d35&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x4ffb5b[_0x4f2090])&&(this['isPlaying']=this['settings']['spritemap'][_0x4f2090],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x2f6d35));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x216260){
_0x216260='number'===typeof _0x216260?_0x216260:this['__lastPosition'];
if(null!==_0x216260)return this['play'](_0x216260),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2373ed){
return this['context']['volume']=_0x2373ed,0.0001>Math['abs'](this['context']['volume']-_0x2373ed)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3754e9){
try{
return this['context']['currentTime']=_0x3754e9,!0x0;

}catch(_0xcaf101){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x4a5363){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x4a5363),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x4fd03d){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x4fd03d):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0xaf9365){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x3ecf73 in this['defaults'])this['settings'][_0x3ecf73]=this['defaults'][_0x3ecf73];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xaf9365)){
for(var _0x27f7f6 in _0xaf9365)this['settings'][_0x27f7f6]=_0xaf9365[_0x27f7f6];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2b1ba3=window['Audio']&&new Audio();
if(_0x2b1ba3&&_0x2b1ba3['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x389dc1=[{
'e':'3gp','m':['audio/3gpp','audio/amr']
},{
'e':'aac','m':['audio/aac','audio/aacp']
},{
'e':'amr','m':['audio/amr','audio/3gpp']
},{
'e':'caf','m':['audio/IMA-ADPCM','audio/x-adpcm','audio/x-aiff;
\x20codecs=\x22IMA-ADPCM,\x20ADPCM\x22']
},{
'e':'m4a','m':'audio/mp4{
audio/mp4;
\x20codecs=\x22mp4a.40.2,avc1.42E01E\x22{
audio/mpeg4{
audio/mpeg4-generic{
audio/mp4a-latm{
audio/MP4A-LATM{
audio/x-m4a'['split']('{
')
},{
'e':'mp3','m':['audio/mp3','audio/mpeg','audio/mpeg;
\x20codecs=\x22mp3\x22','audio/MPA','audio/mpa-robust']
},{
'e':'mpga','m':['audio/MPA','audio/mpa-robust','audio/mpeg','video/mpeg']
},{
'e':'mp4','m':['audio/mp4','video/mp4']
},{
'e':'ogg','m':['application/ogg','audio/ogg','audio/ogg;
\x20codecs=\x22theora,\x20vorbis\x22','video/ogg','video/ogg;
\x20codecs=\x22theora,\x20vorbis\x22']
},{
'e':'wav','m':['audio/wave','audio/wav','audio/wav;
\x20codecs=\x221\x22','audio/x-wav','audio/x-pn-wav']
},{
'e':'webm','m':['audio/webm','audio/webm;
\x20codecs=\x22vorbis\x22','video/webm']
}],_0x43c470,_0x268d36,_0x40d18c=0x0,_0x27c4e9=_0x389dc1['length'];
_0x40d18c<_0x27c4e9;
_0x40d18c++)if(_0x268d36=_0x389dc1[_0x40d18c]['e'],_0x389dc1[_0x40d18c]['m']['length']&&'object'===typeof _0x389dc1[_0x40d18c]['m']){
for(var _0x244323=0x0,_0x34815e=_0x389dc1[_0x40d18c]['m']['length'];
_0x244323<_0x34815e;
_0x244323++)if(_0x43c470=_0x389dc1[_0x40d18c]['m'][_0x244323],''!==_0x2b1ba3['canPlayType'](_0x43c470)){
this['codecs'][_0x268d36]=_0x43c470;
break;

}else this['codecs'][_0x268d36]||(this['codecs'][_0x268d36]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x2b1ba3['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x2b1ba3['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2d1477){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3a8eec){
return this['__players']&&void 0x0!==this['__players'][_0x3a8eec]?this['__players'][_0x3a8eec]:null;

},'__getClone':function(_0x58b02e,_0x358960){
for(var _0x470307 in this['__clones']){
var _0x3da8ce=this['__clones'][_0x470307];
if(null===_0x3da8ce['isPlaying']&&_0x3da8ce['origin']===_0x58b02e)return _0x3da8ce;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x358960)){
_0x470307={

};
for(var _0x2dfe4a in _0x358960)_0x470307[_0x2dfe4a]=_0x358960[_0x2dfe4a];
return _0x470307['autoplay']=!0x1,_0x2dfe4a=new jukebox['Player'](_0x470307,_0x58b02e),_0x2dfe4a['isClone']=!0x0,_0x2dfe4a['wasReady']=!0x1,this['__clones'][_0x2dfe4a['id']]=_0x2dfe4a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x1ba8bd=this['__queue'][0x0],_0x1b2b1c=this['__getPlayerById'](_0x1ba8bd['origin']);
if(null!==_0x1b2b1c){
var _0x1f34b8=this['__getClone'](_0x1ba8bd['origin'],_0x1b2b1c['settings']);
null!==_0x1f34b8&&(!0x0===this['features']['volume']&&(_0x1b2b1c=this['__players'][_0x1ba8bd['origin']])&&_0x1f34b8['setVolume'](_0x1b2b1c['getVolume']()),this['add'](_0x1f34b8),_0x1f34b8['play'](_0x1ba8bd['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x1f34b8 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x1ba8bd=this['__queue'][0x0],_0x1b2b1c=this['__getPlayerById'](_0x1ba8bd['origin']),null!==_0x1b2b1c&&_0x1b2b1c['play'](_0x1ba8bd['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x1ba8bd=this['__players'][_0x1f34b8],_0x1b2b1c=_0x1ba8bd['getCurrentTime']()||0x0,_0x1ba8bd['isPlaying']&&!0x1===_0x1ba8bd['wasReady']?_0x1ba8bd['wasReady']=_0x1ba8bd['setCurrentTime'](_0x1ba8bd['isPlaying']['start']):_0x1ba8bd['isPlaying']&&!0x0===_0x1ba8bd['wasReady']?_0x1b2b1c>_0x1ba8bd['isPlaying']['end']&&(!0x0===_0x1ba8bd['isPlaying']['loop']?_0x1ba8bd['play'](_0x1ba8bd['isPlaying']['start'],!0x0):_0x1ba8bd['stop']()):_0x1ba8bd['isClone']&&null===_0x1ba8bd['isPlaying']?this['remove'](_0x1ba8bd):void 0x0!==_0x1ba8bd['backgroundMusic']&&null===_0x1ba8bd['isPlaying']&&_0x1b2b1c>_0x1ba8bd['backgroundMusic']['end']&&_0x1ba8bd['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x583b35){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x583b35)&&(_0x583b35=[_0x583b35]);
for(var _0x228031=0x0,_0x575849=_0x583b35['length'];
_0x228031<_0x575849;
_0x228031++){
var _0x324ef5=_0x583b35[_0x228031],_0x271a77=_0x324ef5['match'](/\.([^\.]*)$/)[0x1];
if(_0x271a77&&this['codecs'][_0x271a77])return _0x324ef5;

}return null;

},'add':function(_0x47c4fe){
return _0x47c4fe instanceof jukebox['Player']&&void 0x0===this['__players'][_0x47c4fe['id']]?(this['__playersLength']++,this['__players'][_0x47c4fe['id']]=_0x47c4fe,!0x0):!0x1;

},'remove':function(_0x4e03c){
return _0x4e03c instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x4e03c['id']]?(this['__playersLength']--,delete this['__players'][_0x4e03c['id']],!0x0):!0x1;

},'addToQueue':function(_0x5dfed4,_0x31ae1b){
return('string'===typeof _0x5dfed4||'number'===typeof _0x5dfed4)&&void 0x0!==this['__players'][_0x31ae1b]?(this['__queue']['push']({
'pointer':_0x5dfed4,'origin':_0x31ae1b
}),!0x0):!0x1;

}
},(function(){
var _0x3033e5=function(){
this['init']();

};
_0x3033e5['prototype']={
'init':function(){
var _0x4cc135=this||_0x8e08fe;
return _0x4cc135['_counter']=0x3e8,_0x4cc135['_html5AudioPool']=[],_0x4cc135['html5PoolSize']=0xa,_0x4cc135['_codecs']={

},_0x4cc135['_howls']=[],_0x4cc135['_muted']=!0x1,_0x4cc135['_volume']=0x1,_0x4cc135['_canPlayEvent']='canplaythrough',_0x4cc135['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x4cc135['masterGain']=null,_0x4cc135['noAudio']=!0x1,_0x4cc135['usingWebAudio']=!0x0,_0x4cc135['autoSuspend']=!0x1,_0x4cc135['ctx']=null,_0x4cc135['autoUnlock']=!0x0,_0x4cc135['_setup'](),_0x4cc135;

},'volume':function(_0xada76b){
var _0x144c68=this||_0x8e08fe;
_0xada76b=parseFloat(_0xada76b),_0x144c68['ctx']||_0x140369();
if('undefined'!==typeof _0xada76b&&0x0<=_0xada76b&&0x1>=_0xada76b){
_0x144c68['_volume']=_0xada76b;
if(_0x144c68['_muted'])return _0x144c68;
_0x144c68['usingWebAudio']&&_0x144c68['masterGain']['gain']['setValueAtTime'](_0xada76b,_0x8e08fe['ctx']['currentTime']);
for(var _0x45486e=0x0;
_0x45486e<_0x144c68['_howls']['length'];
_0x45486e++)if(!_0x144c68['_howls'][_0x45486e]['_webAudio'])for(var _0x326ed4=_0x144c68['_howls'][_0x45486e]['_getSoundIds'](),_0x10e33c=0x0;
_0x10e33c<_0x326ed4['length'];
_0x10e33c++){
var _0x2a1aa5=_0x144c68['_howls'][_0x45486e]['_soundById'](_0x326ed4[_0x10e33c]);
_0x2a1aa5&&_0x2a1aa5['_node']&&(_0x2a1aa5['_node']['volume']=_0x2a1aa5['_volume']*_0xada76b);

}return _0x144c68;

}return _0x144c68['_volume'];

},'mute':function(_0x55ce80){
var _0x4a9844=this||_0x8e08fe;
_0x4a9844['ctx']||_0x140369(),_0x4a9844['_muted']=_0x55ce80,_0x4a9844['usingWebAudio']&&_0x4a9844['masterGain']['gain']['setValueAtTime'](_0x55ce80?0x0:_0x4a9844['_volume'],_0x8e08fe['ctx']['currentTime']);
for(var _0x4d144f=0x0;
_0x4d144f<_0x4a9844['_howls']['length'];
_0x4d144f++)if(!_0x4a9844['_howls'][_0x4d144f]['_webAudio'])for(var _0x3e51cc=_0x4a9844['_howls'][_0x4d144f]['_getSoundIds'](),_0xef0260=0x0;
_0xef0260<_0x3e51cc['length'];
_0xef0260++){
var _0x1df4c5=_0x4a9844['_howls'][_0x4d144f]['_soundById'](_0x3e51cc[_0xef0260]);
_0x1df4c5&&_0x1df4c5['_node']&&(_0x1df4c5['_node']['muted']=_0x55ce80?!0x0:_0x1df4c5['_muted']);

}return _0x4a9844;

},'stop':function(){
for(var _0x1a4170=this||_0x8e08fe,_0x3eb8e7=0x0;
_0x3eb8e7<_0x1a4170['_howls']['length'];
_0x3eb8e7++)_0x1a4170['_howls'][_0x3eb8e7]['stop']();
return _0x1a4170;

},'unload':function(){
for(var _0x12bf41=this||_0x8e08fe,_0x41f924=_0x12bf41['_howls']['length']-0x1;
0x0<=_0x41f924;
_0x41f924--)_0x12bf41['_howls'][_0x41f924]['unload']();
return _0x12bf41['usingWebAudio']&&_0x12bf41['ctx']&&'undefined'!==typeof _0x12bf41['ctx']['close']&&(_0x12bf41['ctx']['close'](),_0x12bf41['ctx']=null,_0x140369()),_0x12bf41;

},'codecs':function(_0x2da38c){
return(this||_0x8e08fe)['_codecs'][_0x2da38c['replace'](/^x-/,'')];

},'_setup':function(){
var _0x19dc93=this||_0x8e08fe;
_0x19dc93['state']=_0x19dc93['ctx']?_0x19dc93['ctx']['state']||'suspended':'suspended',_0x19dc93['_autoSuspend']();
if(!_0x19dc93['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x4f8224=new Audio();
'undefined'===typeof _0x4f8224['oncanplaythrough']&&(_0x19dc93['_canPlayEvent']='canplay');

}catch(_0x237212){
_0x19dc93['noAudio']=!0x0;

}else _0x19dc93['noAudio']=!0x0;

}try{
_0x4f8224=new Audio(),_0x4f8224['muted']&&(_0x19dc93['noAudio']=!0x0);

}catch(_0x1ae444){

}return _0x19dc93['noAudio']||_0x19dc93['_setupCodecs'](),_0x19dc93;

},'_setupCodecs':function(){
var _0x82f630=this||_0x8e08fe,_0x5a9967=null;
try{
_0x5a9967='undefined'!==typeof Audio?new Audio():null;

}catch(_0x4ad57f){
return _0x82f630;

}if(!_0x5a9967||'function'!==typeof _0x5a9967['canPlayType'])return _0x82f630;
var _0x2b4b49=_0x5a9967['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2a07f1=_0x82f630['_navigator']&&_0x82f630['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2a07f1=_0x2a07f1&&0x21>parseInt(_0x2a07f1[0x0]['split']('/')[0x1],0xa);
return _0x82f630['_codecs']={
'mp3':!(_0x2a07f1||!_0x2b4b49&&!_0x5a9967['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2b4b49,'opus':!!_0x5a9967['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x5a9967['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x5a9967['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x5a9967['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x5a9967['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x5a9967['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x5a9967['canPlayType']('audio/x-m4a;
')||_0x5a9967['canPlayType']('audio/m4a;
')||_0x5a9967['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x5a9967['canPlayType']('audio/x-m4b;
')||_0x5a9967['canPlayType']('audio/m4b;
')||_0x5a9967['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x5a9967['canPlayType']('audio/x-mp4;
')||_0x5a9967['canPlayType']('audio/mp4;
')||_0x5a9967['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x5a9967['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x5a9967['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x5a9967['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x5a9967['canPlayType']('audio/x-flac;
')||_0x5a9967['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x82f630;

},'_unlockAudio':function(){
var _0x148899=this||_0x8e08fe;
if(!_0x148899['_audioUnlocked']&&_0x148899['ctx']){
_0x148899['_audioUnlocked']=!0x1,_0x148899['autoUnlock']=!0x1,!_0x148899['_mobileUnloaded']&&0xac44!==_0x148899['ctx']['sampleRate']&&(_0x148899['_mobileUnloaded']=!0x0,_0x148899['unload']()),_0x148899['_scratchBuffer']=_0x148899['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x23ea1d=function(){
for(;
_0x148899['_html5AudioPool']['length']<_0x148899['html5PoolSize'];
)try{
var _0x314599=new Audio();
_0x314599['_unlocked']=!0x0,_0x148899['_releaseHtml5Audio'](_0x314599);

}catch(_0x413ed2){
_0x148899['noAudio']=!0x0;
break;

}for(_0x314599=0x0;
_0x314599<_0x148899['_howls']['length'];
_0x314599++)if(!_0x148899['_howls'][_0x314599]['_webAudio'])for(var _0x28bbd0=_0x148899['_howls'][_0x314599]['_getSoundIds'](),_0x40d1a6=0x0;
_0x40d1a6<_0x28bbd0['length'];
_0x40d1a6++){
var _0x2fa796=_0x148899['_howls'][_0x314599]['_soundById'](_0x28bbd0[_0x40d1a6]);
_0x2fa796&&_0x2fa796['_node']&&!_0x2fa796['_node']['_unlocked']&&(_0x2fa796['_node']['_unlocked']=!0x0,_0x2fa796['_node']['load']());

}_0x148899['_autoResume']();
var _0x12435c=_0x148899['ctx']['createBufferSource']();
_0x12435c['buffer']=_0x148899['_scratchBuffer'],_0x12435c['connect'](_0x148899['ctx']['destination']),'undefined'===typeof _0x12435c['start']?_0x12435c['noteOn'](0x0):_0x12435c['start'](0x0),'function'===typeof _0x148899['ctx']['resume']&&_0x148899['ctx']['resume'](),_0x12435c['onended']=function(){
_0x12435c['disconnect'](0x0),_0x148899['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x23ea1d,!0x0),document['removeEventListener']('touchend',_0x23ea1d,!0x0),document['removeEventListener']('click',_0x23ea1d,!0x0);
for(var _0x2265bb=0x0;
_0x2265bb<_0x148899['_howls']['length'];
_0x2265bb++)_0x148899['_howls'][_0x2265bb]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x23ea1d,!0x0),document['addEventListener']('touchend',_0x23ea1d,!0x0),document['addEventListener']('click',_0x23ea1d,!0x0),_0x148899;

}
},'_obtainHtml5Audio':function(){
var _0x3dca5c=this||_0x8e08fe;
if(_0x3dca5c['_html5AudioPool']['length'])return _0x3dca5c['_html5AudioPool']['pop']();
return(_0x3dca5c=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3dca5c instanceof Promise||'function'===typeof _0x3dca5c['then'])&&_0x3dca5c['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x3d51db){
var _0x1ec963=this||_0x8e08fe;
return _0x3d51db['_unlocked']&&_0x1ec963['_html5AudioPool']['push'](_0x3d51db),_0x1ec963;

},'_autoSuspend':function(){
var _0x586421=this;
if(_0x586421['autoSuspend']&&_0x586421['ctx']&&'undefined'!==typeof _0x586421['ctx']['suspend']&&_0x8e08fe['usingWebAudio']){
for(var _0x4985b8=0x0;
_0x4985b8<_0x586421['_howls']['length'];
_0x4985b8++)if(_0x586421['_howls'][_0x4985b8]['_webAudio']){
for(var _0x23faea=0x0;
_0x23faea<_0x586421['_howls'][_0x4985b8]['_sounds']['length'];
_0x23faea++)if(!_0x586421['_howls'][_0x4985b8]['_sounds'][_0x23faea]['_paused'])return _0x586421;

}return _0x586421['_suspendTimer']&&clearTimeout(_0x586421['_suspendTimer']),_0x586421['_suspendTimer']=setTimeout(function(){
if(_0x586421['autoSuspend']){
_0x586421['_suspendTimer']=null,_0x586421['state']='suspending';
var _0x577199=function(){
_0x586421['state']='suspended',_0x586421['_resumeAfterSuspend']&&(delete _0x586421['_resumeAfterSuspend'],_0x586421['_autoResume']());

};
_0x586421['ctx']['suspend']()['then'](_0x577199,_0x577199);

}
},0x7530),_0x586421;

}
},'_autoResume':function(){
var _0x3bd76c=this;
if(_0x3bd76c['ctx']&&'undefined'!==typeof _0x3bd76c['ctx']['resume']&&_0x8e08fe['usingWebAudio'])return'running'===_0x3bd76c['state']&&'interrupted'!==_0x3bd76c['ctx']['state']&&_0x3bd76c['_suspendTimer']?(clearTimeout(_0x3bd76c['_suspendTimer']),_0x3bd76c['_suspendTimer']=null):'suspended'===_0x3bd76c['state']||'running'===_0x3bd76c['state']&&'interrupted'===_0x3bd76c['ctx']['state']?(_0x3bd76c['ctx']['resume']()['then'](function(){
_0x3bd76c['state']='running';
for(var _0x4a48bb=0x0;
_0x4a48bb<_0x3bd76c['_howls']['length'];
_0x4a48bb++)_0x3bd76c['_howls'][_0x4a48bb]['_emit']('resume');

}),_0x3bd76c['_suspendTimer']&&(clearTimeout(_0x3bd76c['_suspendTimer']),_0x3bd76c['_suspendTimer']=null)):'suspending'===_0x3bd76c['state']&&(_0x3bd76c['_resumeAfterSuspend']=!0x0),_0x3bd76c;

}
};
var _0x8e08fe=new _0x3033e5(),_0x398d93=function(_0x46fe3b){
!_0x46fe3b['src']||0x0===_0x46fe3b['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x46fe3b);

};
_0x398d93['prototype']={
'init':function(_0x3d3cc8){
var _0x2fb30f=this;
return _0x8e08fe['ctx']||_0x140369(),_0x2fb30f['_autoplay']=_0x3d3cc8['autoplay']||!0x1,_0x2fb30f['_format']='string'!==typeof _0x3d3cc8['format']?_0x3d3cc8['format']:[_0x3d3cc8['format']],_0x2fb30f['_html5']=_0x3d3cc8['html5']||!0x1,_0x2fb30f['_muted']=_0x3d3cc8['mute']||!0x1,_0x2fb30f['_loop']=_0x3d3cc8['loop']||!0x1,_0x2fb30f['_pool']=_0x3d3cc8['pool']||0x5,_0x2fb30f['_preload']='boolean'===typeof _0x3d3cc8['preload']||'metadata'===_0x3d3cc8['preload']?_0x3d3cc8['preload']:!0x0,_0x2fb30f['_rate']=_0x3d3cc8['rate']||0x1,_0x2fb30f['_sprite']=_0x3d3cc8['sprite']||{

},_0x2fb30f['_src']='string'!==typeof _0x3d3cc8['src']?_0x3d3cc8['src']:[_0x3d3cc8['src']],_0x2fb30f['_volume']=void 0x0!==_0x3d3cc8['volume']?_0x3d3cc8['volume']:0x1,_0x2fb30f['_xhr']={
'method':_0x3d3cc8['xhr']&&_0x3d3cc8['xhr']['method']?_0x3d3cc8['xhr']['method']:'GET','headers':_0x3d3cc8['xhr']&&_0x3d3cc8['xhr']['headers']?_0x3d3cc8['xhr']['headers']:null,'withCredentials':_0x3d3cc8['xhr']&&_0x3d3cc8['xhr']['withCredentials']?_0x3d3cc8['xhr']['withCredentials']:!0x1
},_0x2fb30f['_duration']=0x0,_0x2fb30f['_state']='unloaded',_0x2fb30f['_sounds']=[],_0x2fb30f['_endTimers']={

},_0x2fb30f['_queue']=[],_0x2fb30f['_playLock']=!0x1,_0x2fb30f['_onend']=_0x3d3cc8['onend']?[{
'fn':_0x3d3cc8['onend']
}]:[],_0x2fb30f['_onfade']=_0x3d3cc8['onfade']?[{
'fn':_0x3d3cc8['onfade']
}]:[],_0x2fb30f['_onload']=_0x3d3cc8['onload']?[{
'fn':_0x3d3cc8['onload']
}]:[],_0x2fb30f['_onloaderror']=_0x3d3cc8['onloaderror']?[{
'fn':_0x3d3cc8['onloaderror']
}]:[],_0x2fb30f['_onplayerror']=_0x3d3cc8['onplayerror']?[{
'fn':_0x3d3cc8['onplayerror']
}]:[],_0x2fb30f['_onpause']=_0x3d3cc8['onpause']?[{
'fn':_0x3d3cc8['onpause']
}]:[],_0x2fb30f['_onplay']=_0x3d3cc8['onplay']?[{
'fn':_0x3d3cc8['onplay']
}]:[],_0x2fb30f['_onstop']=_0x3d3cc8['onstop']?[{
'fn':_0x3d3cc8['onstop']
}]:[],_0x2fb30f['_onmute']=_0x3d3cc8['onmute']?[{
'fn':_0x3d3cc8['onmute']
}]:[],_0x2fb30f['_onvolume']=_0x3d3cc8['onvolume']?[{
'fn':_0x3d3cc8['onvolume']
}]:[],_0x2fb30f['_onrate']=_0x3d3cc8['onrate']?[{
'fn':_0x3d3cc8['onrate']
}]:[],_0x2fb30f['_onseek']=_0x3d3cc8['onseek']?[{
'fn':_0x3d3cc8['onseek']
}]:[],_0x2fb30f['_onunlock']=_0x3d3cc8['onunlock']?[{
'fn':_0x3d3cc8['onunlock']
}]:[],_0x2fb30f['_onresume']=[],_0x2fb30f['_webAudio']=_0x8e08fe['usingWebAudio']&&!_0x2fb30f['_html5'],'undefined'!==typeof _0x8e08fe['ctx']&&_0x8e08fe['ctx']&&_0x8e08fe['autoUnlock']&&_0x8e08fe['_unlockAudio'](),_0x8e08fe['_howls']['push'](_0x2fb30f),_0x2fb30f['_autoplay']&&_0x2fb30f['_queue']['push']({
'event':'play','action':function(){
_0x2fb30f['play']();

}
}),_0x2fb30f['_preload']&&'none'!==_0x2fb30f['_preload']&&_0x2fb30f['load'](),_0x2fb30f;

},'load':function(){
var _0x52e8aa=null;
if(_0x8e08fe['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4bd5a6=0x0;
_0x4bd5a6<this['_src']['length'];
_0x4bd5a6++){
var _0x1a5ca5,_0x14ecf2;
if(this['_format']&&this['_format'][_0x4bd5a6])_0x1a5ca5=this['_format'][_0x4bd5a6];
else{
_0x14ecf2=this['_src'][_0x4bd5a6];
if('string'!==typeof _0x14ecf2){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x1a5ca5=/^data:audio\/([^;
,]+);
/i['exec'](_0x14ecf2))||(_0x1a5ca5=/\.([^.]+)$/['exec'](_0x14ecf2['split']('?',0x1)[0x0])),_0x1a5ca5&&(_0x1a5ca5=_0x1a5ca5[0x1]['toLowerCase']());

}_0x1a5ca5||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x1a5ca5&&_0x8e08fe['codecs'](_0x1a5ca5)){
_0x52e8aa=this['_src'][_0x4bd5a6];
break;

}
}if(_0x52e8aa){
this['_src']=_0x52e8aa,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x52e8aa['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x42fab3(this);
if(this['_webAudio']){
var _0x585a83=this,_0x18961f=_0x585a83['_src'];
if(_0x15b07b[_0x18961f])_0x585a83['_duration']=_0x15b07b[_0x18961f]['duration'],_0x10bd25(_0x585a83);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x18961f)){
_0x52e8aa=atob(_0x18961f['split'](',')[0x1]),_0x4bd5a6=new Uint8Array(_0x52e8aa['length']);
for(_0x1a5ca5=0x0;
_0x1a5ca5<_0x52e8aa['length'];
++_0x1a5ca5)_0x4bd5a6[_0x1a5ca5]=_0x52e8aa['charCodeAt'](_0x1a5ca5);
_0x965114(_0x4bd5a6['buffer'],_0x585a83);

}else{
var _0x1b67c9=new XMLHttpRequest();
_0x1b67c9['open'](_0x585a83['_xhr']['method'],_0x18961f,!0x0),_0x1b67c9['withCredentials']=_0x585a83['_xhr']['withCredentials'],_0x1b67c9['responseType']='arraybuffer',_0x585a83['_xhr']['headers']&&Object['keys'](_0x585a83['_xhr']['headers'])['forEach'](function(_0x30246d){
_0x1b67c9['setRequestHeader'](_0x30246d,_0x585a83['_xhr']['headers'][_0x30246d]);

}),_0x1b67c9['onload']=function(){
var _0x367c77=(_0x1b67c9['status']+'')[0x0];
'0'!==_0x367c77&&'2'!==_0x367c77&&'3'!==_0x367c77?_0x585a83['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x1b67c9['status']+'.'):_0x965114(_0x1b67c9['response'],_0x585a83);

},_0x1b67c9['onerror']=function(){
_0x585a83['_webAudio']&&(_0x585a83['_html5']=!0x0,_0x585a83['_webAudio']=!0x1,_0x585a83['_sounds']=[],delete _0x15b07b[_0x18961f],_0x585a83['load']());

};
try{
_0x1b67c9['send']();

}catch(_0x3a2c0d){
_0x1b67c9['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x397ab8,_0x252918){
var _0x173a79=this,_0x28261a=null;
if('number'===typeof _0x397ab8)_0x28261a=_0x397ab8,_0x397ab8=null;
else{
if('string'===typeof _0x397ab8&&'loaded'===_0x173a79['_state']&&!_0x173a79['_sprite'][_0x397ab8])return null;
if('undefined'===typeof _0x397ab8&&(_0x397ab8='__default',!_0x173a79['_playLock'])){
for(var _0x43625b=0x0,_0x4efdb8=0x0;
_0x4efdb8<_0x173a79['_sounds']['length'];
_0x4efdb8++)_0x173a79['_sounds'][_0x4efdb8]['_paused']&&!_0x173a79['_sounds'][_0x4efdb8]['_ended']&&(_0x43625b++,_0x28261a=_0x173a79['_sounds'][_0x4efdb8]['_id']);
0x1===_0x43625b?_0x397ab8=null:_0x28261a=null;

}
}var _0x4fde96=_0x28261a?_0x173a79['_soundById'](_0x28261a):_0x173a79['_inactiveSound']();
if(!_0x4fde96)return null;
_0x28261a&&!_0x397ab8&&(_0x397ab8=_0x4fde96['_sprite']||'__default');
if('loaded'!==_0x173a79['_state']){
_0x4fde96['_sprite']=_0x397ab8,_0x4fde96['_ended']=!0x1;
var _0x109c1c=_0x4fde96['_id'];
return _0x173a79['_queue']['push']({
'event':'play','action':function(){
_0x173a79['play'](_0x109c1c);

}
}),_0x109c1c;

}if(_0x28261a&&!_0x4fde96['_paused'])return _0x252918||_0x173a79['_loadQueue']('play'),_0x4fde96['_id'];
_0x173a79['_webAudio']&&_0x8e08fe['_autoResume']();
var _0x3dfc00=Math['max'](0x0,0x0<_0x4fde96['_seek']?_0x4fde96['_seek']:_0x173a79['_sprite'][_0x397ab8][0x0]/0x3e8),_0x165836=Math['max'](0x0,(_0x173a79['_sprite'][_0x397ab8][0x0]+_0x173a79['_sprite'][_0x397ab8][0x1])/0x3e8-_0x3dfc00),_0x4ad008=0x3e8*_0x165836/Math['abs'](_0x4fde96['_rate']),_0x261fdd=_0x173a79['_sprite'][_0x397ab8][0x0]/0x3e8,_0x4b1781=(_0x173a79['_sprite'][_0x397ab8][0x0]+_0x173a79['_sprite'][_0x397ab8][0x1])/0x3e8;
_0x4fde96['_sprite']=_0x397ab8,_0x4fde96['_ended']=!0x1;
var _0x3aa66e=function(){
_0x4fde96['_paused']=!0x1,_0x4fde96['_seek']=_0x3dfc00,_0x4fde96['_start']=_0x261fdd,_0x4fde96['_stop']=_0x4b1781,_0x4fde96['_loop']=!(!_0x4fde96['_loop']&&!_0x173a79['_sprite'][_0x397ab8][0x2]);

};
if(_0x3dfc00>=_0x4b1781)_0x173a79['_ended'](_0x4fde96);
else{
var _0x44b3a9=_0x4fde96['_node'];
if(_0x173a79['_webAudio'])_0x28261a=function(){
_0x173a79['_playLock']=!0x1,_0x3aa66e(),_0x173a79['_refreshBuffer'](_0x4fde96),_0x44b3a9['gain']['setValueAtTime'](_0x4fde96['_muted']||_0x173a79['_muted']?0x0:_0x4fde96['_volume'],_0x8e08fe['ctx']['currentTime']),_0x4fde96['_playStart']=_0x8e08fe['ctx']['currentTime'],'undefined'===typeof _0x44b3a9['bufferSource']['start']?_0x4fde96['_loop']?_0x44b3a9['bufferSource']['noteGrainOn'](0x0,_0x3dfc00,0x15180):_0x44b3a9['bufferSource']['noteGrainOn'](0x0,_0x3dfc00,_0x165836):_0x4fde96['_loop']?_0x44b3a9['bufferSource']['start'](0x0,_0x3dfc00,0x15180):_0x44b3a9['bufferSource']['start'](0x0,_0x3dfc00,_0x165836),Infinity!==_0x4ad008&&(_0x173a79['_endTimers'][_0x4fde96['_id']]=setTimeout(_0x173a79['_ended']['bind'](_0x173a79,_0x4fde96),_0x4ad008)),_0x252918||setTimeout(function(){
_0x173a79['_emit']('play',_0x4fde96['_id']),_0x173a79['_loadQueue']();

},0x0);

},'running'===_0x8e08fe['state']&&'interrupted'!==_0x8e08fe['ctx']['state']?_0x28261a():(_0x173a79['_playLock']=!0x0,_0x173a79['once']('resume',_0x28261a),_0x173a79['_clearTimer'](_0x4fde96['_id']));
else{
var _0x12dd60=function(){
_0x44b3a9['currentTime']=_0x3dfc00,_0x44b3a9['muted']=_0x4fde96['_muted']||_0x173a79['_muted']||_0x8e08fe['_muted']||_0x44b3a9['muted'],_0x44b3a9['volume']=_0x4fde96['_volume']*_0x8e08fe['volume'](),_0x44b3a9['playbackRate']=_0x4fde96['_rate'];
try{
var _0x771d7e=_0x44b3a9['play']();
_0x771d7e&&'undefined'!==typeof Promise&&(_0x771d7e instanceof Promise||'function'===typeof _0x771d7e['then'])?(_0x173a79['_playLock']=!0x0,_0x3aa66e(),_0x771d7e['then'](function(){
_0x173a79['_playLock']=!0x1,_0x44b3a9['_unlocked']=!0x0,_0x252918||(_0x173a79['_emit']('play',_0x4fde96['_id']),_0x173a79['_loadQueue']());

})['catch'](function(){
_0x173a79['_playLock']=!0x1,_0x173a79['_emit']('playerror',_0x4fde96['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x4fde96['_ended']=!0x0,_0x4fde96['_paused']=!0x0;

})):_0x252918||(_0x173a79['_playLock']=!0x1,_0x3aa66e(),_0x173a79['_emit']('play',_0x4fde96['_id']),_0x173a79['_loadQueue']()),_0x44b3a9['playbackRate']=_0x4fde96['_rate'],_0x44b3a9['paused']?_0x173a79['_emit']('playerror',_0x4fde96['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x397ab8||_0x4fde96['_loop']?_0x173a79['_endTimers'][_0x4fde96['_id']]=setTimeout(_0x173a79['_ended']['bind'](_0x173a79,_0x4fde96),_0x4ad008):(_0x173a79['_endTimers'][_0x4fde96['_id']]=function(){
_0x173a79['_ended'](_0x4fde96),_0x44b3a9['removeEventListener']('ended',_0x173a79['_endTimers'][_0x4fde96['_id']],!0x1);

},_0x44b3a9['addEventListener']('ended',_0x173a79['_endTimers'][_0x4fde96['_id']],!0x1));

}catch(_0x162453){
_0x173a79['_emit']('playerror',_0x4fde96['_id'],_0x162453);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x44b3a9['src']&&(_0x44b3a9['src']=_0x173a79['_src'],_0x44b3a9['load']()),_0x28261a=window&&window['ejecta']||!_0x44b3a9['readyState']&&_0x8e08fe['_navigator']['isCocoonJS'];
if(0x3<=_0x44b3a9['readyState']||_0x28261a)_0x12dd60();
else{
_0x173a79['_playLock']=!0x0;
var _0x4ffe01=function(){
_0x12dd60(),_0x44b3a9['removeEventListener'](_0x8e08fe['_canPlayEvent'],_0x4ffe01,!0x1);

};
_0x44b3a9['addEventListener'](_0x8e08fe['_canPlayEvent'],_0x4ffe01,!0x1),_0x173a79['_clearTimer'](_0x4fde96['_id']);

}
}return _0x4fde96['_id'];

}
},'pause':function(_0xe871c0,_0x2435c3){
var _0x2a9c1f=this;
if('loaded'!==_0x2a9c1f['_state']||_0x2a9c1f['_playLock'])return _0x2a9c1f['_queue']['push']({
'event':'pause','action':function(){
_0x2a9c1f['pause'](_0xe871c0);

}
}),_0x2a9c1f;
for(var _0x3dc80f=_0x2a9c1f['_getSoundIds'](_0xe871c0),_0x24ae7a=0x0;
_0x24ae7a<_0x3dc80f['length'];
_0x24ae7a++){
_0x2a9c1f['_clearTimer'](_0x3dc80f[_0x24ae7a]);
var _0x2e5190=_0x2a9c1f['_soundById'](_0x3dc80f[_0x24ae7a]);
if(_0x2e5190&&!_0x2e5190['_paused']&&(_0x2e5190['_seek']=_0x2a9c1f['seek'](_0x3dc80f[_0x24ae7a]),_0x2e5190['_rateSeek']=0x0,_0x2e5190['_paused']=!0x0,_0x2a9c1f['_stopFade'](_0x3dc80f[_0x24ae7a]),_0x2e5190['_node'])){
if(_0x2a9c1f['_webAudio']){
if(!_0x2e5190['_node']['bufferSource'])continue;
'undefined'===typeof _0x2e5190['_node']['bufferSource']['stop']?_0x2e5190['_node']['bufferSource']['noteOff'](0x0):_0x2e5190['_node']['bufferSource']['stop'](0x0),_0x2a9c1f['_cleanBuffer'](_0x2e5190['_node']);

}else(!isNaN(_0x2e5190['_node']['duration'])||Infinity===_0x2e5190['_node']['duration'])&&_0x2e5190['_node']['pause']();

}_0x2435c3||_0x2a9c1f['_emit']('pause',_0x2e5190?_0x2e5190['_id']:null);

}return _0x2a9c1f;

},'stop':function(_0xbda256,_0x2e5435){
var _0x1da598=this;
if('loaded'!==_0x1da598['_state']||_0x1da598['_playLock'])return _0x1da598['_queue']['push']({
'event':'stop','action':function(){
_0x1da598['stop'](_0xbda256);

}
}),_0x1da598;
for(var _0x288e88=_0x1da598['_getSoundIds'](_0xbda256),_0x969918=0x0;
_0x969918<_0x288e88['length'];
_0x969918++){
_0x1da598['_clearTimer'](_0x288e88[_0x969918]);
var _0x90da64=_0x1da598['_soundById'](_0x288e88[_0x969918]);
if(_0x90da64){
_0x90da64['_seek']=_0x90da64['_start']||0x0,_0x90da64['_rateSeek']=0x0,_0x90da64['_paused']=!0x0,_0x90da64['_ended']=!0x0,_0x1da598['_stopFade'](_0x288e88[_0x969918]);
if(_0x90da64['_node']){
if(_0x1da598['_webAudio'])_0x90da64['_node']['bufferSource']&&('undefined'===typeof _0x90da64['_node']['bufferSource']['stop']?_0x90da64['_node']['bufferSource']['noteOff'](0x0):_0x90da64['_node']['bufferSource']['stop'](0x0),_0x1da598['_cleanBuffer'](_0x90da64['_node']));
else{
if(!isNaN(_0x90da64['_node']['duration'])||Infinity===_0x90da64['_node']['duration'])_0x90da64['_node']['currentTime']=_0x90da64['_start']||0x0,_0x90da64['_node']['pause'](),Infinity===_0x90da64['_node']['duration']&&_0x1da598['_clearSound'](_0x90da64['_node']);

}
}_0x2e5435||_0x1da598['_emit']('stop',_0x90da64['_id']);

}
}return _0x1da598;

},'mute':function(_0x20be00,_0x1d2bb6){
var _0x4f97c8=this;
if('loaded'!==_0x4f97c8['_state']||_0x4f97c8['_playLock'])return _0x4f97c8['_queue']['push']({
'event':'mute','action':function(){
_0x4f97c8['mute'](_0x20be00,_0x1d2bb6);

}
}),_0x4f97c8;
if('undefined'===typeof _0x1d2bb6){
if('boolean'===typeof _0x20be00)_0x4f97c8['_muted']=_0x20be00;
else return _0x4f97c8['_muted'];

}for(var _0x177f8b=_0x4f97c8['_getSoundIds'](_0x1d2bb6),_0x322123=0x0;
_0x322123<_0x177f8b['length'];
_0x322123++){
var _0x113f67=_0x4f97c8['_soundById'](_0x177f8b[_0x322123]);
_0x113f67&&(_0x113f67['_muted']=_0x20be00,_0x113f67['_interval']&&_0x4f97c8['_stopFade'](_0x113f67['_id']),_0x4f97c8['_webAudio']&&_0x113f67['_node']?_0x113f67['_node']['gain']['setValueAtTime'](_0x20be00?0x0:_0x113f67['_volume'],_0x8e08fe['ctx']['currentTime']):_0x113f67['_node']&&(_0x113f67['_node']['muted']=_0x8e08fe['_muted']?!0x0:_0x20be00),_0x4f97c8['_emit']('mute',_0x113f67['_id']));

}return _0x4f97c8;

},'volume':function(){
var _0xf00ae6=this,_0x51b381=arguments,_0x784175,_0x247711;
if(0x0===_0x51b381['length'])return _0xf00ae6['_volume'];
0x1===_0x51b381['length']||0x2===_0x51b381['length']&&'undefined'===typeof _0x51b381[0x1]?0x0<=_0xf00ae6['_getSoundIds']()['indexOf'](_0x51b381[0x0])?_0x247711=parseInt(_0x51b381[0x0],0xa):_0x784175=parseFloat(_0x51b381[0x0]):0x2<=_0x51b381['length']&&(_0x784175=parseFloat(_0x51b381[0x0]),_0x247711=parseInt(_0x51b381[0x1],0xa));
var _0x41cf3a;
if('undefined'!==typeof _0x784175&&0x0<=_0x784175&&0x1>=_0x784175){
if('loaded'!==_0xf00ae6['_state']||_0xf00ae6['_playLock'])return _0xf00ae6['_queue']['push']({
'event':'volume','action':function(){
_0xf00ae6['volume']['apply'](_0xf00ae6,_0x51b381);

}
}),_0xf00ae6;
'undefined'===typeof _0x247711&&(_0xf00ae6['_volume']=_0x784175),_0x247711=_0xf00ae6['_getSoundIds'](_0x247711);
for(var _0x5c13e7=0x0;
_0x5c13e7<_0x247711['length'];
_0x5c13e7++)if(_0x41cf3a=_0xf00ae6['_soundById'](_0x247711[_0x5c13e7]))_0x41cf3a['_volume']=_0x784175,_0x51b381[0x2]||_0xf00ae6['_stopFade'](_0x247711[_0x5c13e7]),_0xf00ae6['_webAudio']&&_0x41cf3a['_node']&&!_0x41cf3a['_muted']?_0x41cf3a['_node']['gain']['setValueAtTime'](_0x784175,_0x8e08fe['ctx']['currentTime']):_0x41cf3a['_node']&&!_0x41cf3a['_muted']&&(_0x41cf3a['_node']['volume']=_0x784175*_0x8e08fe['volume']()),_0xf00ae6['_emit']('volume',_0x41cf3a['_id']);

}else return(_0x41cf3a=_0x247711?_0xf00ae6['_soundById'](_0x247711):_0xf00ae6['_sounds'][0x0])?_0x41cf3a['_volume']:0x0;
return _0xf00ae6;

},'fade':function(_0x17b72f,_0x45329b,_0x398c81,_0x4e47e4){
var _0x38f3d4=this;
if('loaded'!==_0x38f3d4['_state']||_0x38f3d4['_playLock'])return _0x38f3d4['_queue']['push']({
'event':'fade','action':function(){
_0x38f3d4['fade'](_0x17b72f,_0x45329b,_0x398c81,_0x4e47e4);

}
}),_0x38f3d4;
_0x17b72f=Math['min'](Math['max'](0x0,parseFloat(_0x17b72f)),0x1),_0x45329b=Math['min'](Math['max'](0x0,parseFloat(_0x45329b)),0x1),_0x398c81=parseFloat(_0x398c81),_0x38f3d4['volume'](_0x17b72f,_0x4e47e4);
for(var _0x319785=_0x38f3d4['_getSoundIds'](_0x4e47e4),_0x464412=0x0;
_0x464412<_0x319785['length'];
_0x464412++){
var _0x3a6155=_0x38f3d4['_soundById'](_0x319785[_0x464412]);
if(_0x3a6155){
_0x4e47e4||_0x38f3d4['_stopFade'](_0x319785[_0x464412]);
if(_0x38f3d4['_webAudio']&&!_0x3a6155['_muted']){
var _0x4684e1=_0x8e08fe['ctx']['currentTime'],_0x58d469=_0x4684e1+_0x398c81/0x3e8;
_0x3a6155['_volume']=_0x17b72f,_0x3a6155['_node']['gain']['setValueAtTime'](_0x17b72f,_0x4684e1),_0x3a6155['_node']['gain']['linearRampToValueAtTime'](_0x45329b,_0x58d469);

}_0x38f3d4['_startFadeInterval'](_0x3a6155,_0x17b72f,_0x45329b,_0x398c81,_0x319785[_0x464412],'undefined'===typeof _0x4e47e4);

}
}return _0x38f3d4;

},'_startFadeInterval':function(_0xb4a8b5,_0x25d3a5,_0x55aae2,_0x3f8699,_0x10f13a,_0x4b0f7a){
var _0x5cd14c=this,_0x538670=_0x25d3a5,_0x5d2410=_0x55aae2-_0x25d3a5;
_0x10f13a=Math['abs'](_0x5d2410/0.01),_0x10f13a=Math['max'](0x4,0x0<_0x10f13a?_0x3f8699/_0x10f13a:_0x3f8699);
var _0x5dbdcb=Date['now']();
_0xb4a8b5['_fadeTo']=_0x55aae2,_0xb4a8b5['_interval']=setInterval(function(){
var _0x44bf98=(Date['now']()-_0x5dbdcb)/_0x3f8699;
_0x5dbdcb=Date['now'](),_0x538670+=_0x5d2410*_0x44bf98,_0x538670=0x0>_0x5d2410?Math['max'](_0x55aae2,_0x538670):Math['min'](_0x55aae2,_0x538670),_0x538670=Math['round'](0x64*_0x538670)/0x64,_0x5cd14c['_webAudio']?_0xb4a8b5['_volume']=_0x538670:_0x5cd14c['volume'](_0x538670,_0xb4a8b5['_id'],!0x0),_0x4b0f7a&&(_0x5cd14c['_volume']=_0x538670);
if(_0x55aae2<_0x25d3a5&&_0x538670<=_0x55aae2||_0x55aae2>_0x25d3a5&&_0x538670>=_0x55aae2)clearInterval(_0xb4a8b5['_interval']),_0xb4a8b5['_interval']=null,_0xb4a8b5['_fadeTo']=null,_0x5cd14c['volume'](_0x55aae2,_0xb4a8b5['_id']),_0x5cd14c['_emit']('fade',_0xb4a8b5['_id']);

},_0x10f13a);

},'_stopFade':function(_0x4d6a8e){
var _0x33eb08=this['_soundById'](_0x4d6a8e);
return _0x33eb08&&_0x33eb08['_interval']&&(this['_webAudio']&&_0x33eb08['_node']['gain']['cancelScheduledValues'](_0x8e08fe['ctx']['currentTime']),clearInterval(_0x33eb08['_interval']),_0x33eb08['_interval']=null,this['volume'](_0x33eb08['_fadeTo'],_0x4d6a8e),_0x33eb08['_fadeTo']=null,this['_emit']('fade',_0x4d6a8e)),this;

},'loop':function(){
var _0x169754=arguments,_0x255935,_0x20070f;
if(0x0===_0x169754['length'])return this['_loop'];
if(0x1===_0x169754['length']){
if('boolean'===typeof _0x169754[0x0])this['_loop']=_0x255935=_0x169754[0x0];
else return(_0x169754=this['_soundById'](parseInt(_0x169754[0x0],0xa)))?_0x169754['_loop']:!0x1;

}else 0x2===_0x169754['length']&&(_0x255935=_0x169754[0x0],_0x20070f=parseInt(_0x169754[0x1],0xa));
_0x20070f=this['_getSoundIds'](_0x20070f);
for(var _0x4c73df=0x0;
_0x4c73df<_0x20070f['length'];
_0x4c73df++)if(_0x169754=this['_soundById'](_0x20070f[_0x4c73df])){
if(_0x169754['_loop']=_0x255935,this['_webAudio']&&_0x169754['_node']&&_0x169754['_node']['bufferSource']&&(_0x169754['_node']['bufferSource']['loop']=_0x255935))_0x169754['_node']['bufferSource']['loopStart']=_0x169754['_start']||0x0,_0x169754['_node']['bufferSource']['loopEnd']=_0x169754['_stop'];

}return this;

},'rate':function(){
var _0x9b962f=this,_0x24d231=arguments,_0x186610,_0x12c03b;
0x0===_0x24d231['length']?_0x12c03b=_0x9b962f['_sounds'][0x0]['_id']:0x1===_0x24d231['length']?0x0<=_0x9b962f['_getSoundIds']()['indexOf'](_0x24d231[0x0])?_0x12c03b=parseInt(_0x24d231[0x0],0xa):_0x186610=parseFloat(_0x24d231[0x0]):0x2===_0x24d231['length']&&(_0x186610=parseFloat(_0x24d231[0x0]),_0x12c03b=parseInt(_0x24d231[0x1],0xa));
var _0x199cb4;
if('number'===typeof _0x186610){
if('loaded'!==_0x9b962f['_state']||_0x9b962f['_playLock'])return _0x9b962f['_queue']['push']({
'event':'rate','action':function(){
_0x9b962f['rate']['apply'](_0x9b962f,_0x24d231);

}
}),_0x9b962f;
'undefined'===typeof _0x12c03b&&(_0x9b962f['_rate']=_0x186610),_0x12c03b=_0x9b962f['_getSoundIds'](_0x12c03b);
for(var _0x400079=0x0;
_0x400079<_0x12c03b['length'];
_0x400079++)if(_0x199cb4=_0x9b962f['_soundById'](_0x12c03b[_0x400079])){
_0x9b962f['playing'](_0x12c03b[_0x400079])&&(_0x199cb4['_rateSeek']=_0x9b962f['seek'](_0x12c03b[_0x400079]),_0x199cb4['_playStart']=_0x9b962f['_webAudio']?_0x8e08fe['ctx']['currentTime']:_0x199cb4['_playStart']),_0x199cb4['_rate']=_0x186610,_0x9b962f['_webAudio']&&_0x199cb4['_node']&&_0x199cb4['_node']['bufferSource']?_0x199cb4['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x186610,_0x8e08fe['ctx']['currentTime']):_0x199cb4['_node']&&(_0x199cb4['_node']['playbackRate']=_0x186610);
var _0x6f2522=_0x9b962f['seek'](_0x12c03b[_0x400079]),_0x6f2522=0x3e8*((_0x9b962f['_sprite'][_0x199cb4['_sprite']][0x0]+_0x9b962f['_sprite'][_0x199cb4['_sprite']][0x1])/0x3e8-_0x6f2522)/Math['abs'](_0x199cb4['_rate']);
if(_0x9b962f['_endTimers'][_0x12c03b[_0x400079]]||!_0x199cb4['_paused'])_0x9b962f['_clearTimer'](_0x12c03b[_0x400079]),_0x9b962f['_endTimers'][_0x12c03b[_0x400079]]=setTimeout(_0x9b962f['_ended']['bind'](_0x9b962f,_0x199cb4),_0x6f2522);
_0x9b962f['_emit']('rate',_0x199cb4['_id']);

}
}else return(_0x199cb4=_0x9b962f['_soundById'](_0x12c03b))?_0x199cb4['_rate']:_0x9b962f['_rate'];
return _0x9b962f;

},'seek':function(){
var _0x144a7d=this,_0x295e04=arguments,_0x1b28bc,_0x53c90b;
0x0===_0x295e04['length']?_0x53c90b=_0x144a7d['_sounds'][0x0]['_id']:0x1===_0x295e04['length']?0x0<=_0x144a7d['_getSoundIds']()['indexOf'](_0x295e04[0x0])?_0x53c90b=parseInt(_0x295e04[0x0],0xa):_0x144a7d['_sounds']['length']&&(_0x53c90b=_0x144a7d['_sounds'][0x0]['_id'],_0x1b28bc=parseFloat(_0x295e04[0x0])):0x2===_0x295e04['length']&&(_0x1b28bc=parseFloat(_0x295e04[0x0]),_0x53c90b=parseInt(_0x295e04[0x1],0xa));
if('undefined'===typeof _0x53c90b)return _0x144a7d;
if('loaded'!==_0x144a7d['_state']||_0x144a7d['_playLock'])return _0x144a7d['_queue']['push']({
'event':'seek','action':function(){
_0x144a7d['seek']['apply'](_0x144a7d,_0x295e04);

}
}),_0x144a7d;
var _0x342b5b=_0x144a7d['_soundById'](_0x53c90b);
if(_0x342b5b){
if('number'===typeof _0x1b28bc&&0x0<=_0x1b28bc){
var _0x2cf201=_0x144a7d['playing'](_0x53c90b);
_0x2cf201&&_0x144a7d['pause'](_0x53c90b,!0x0),_0x342b5b['_seek']=_0x1b28bc,_0x342b5b['_ended']=!0x1,_0x144a7d['_clearTimer'](_0x53c90b),!_0x144a7d['_webAudio']&&_0x342b5b['_node']&&!isNaN(_0x342b5b['_node']['duration'])&&(_0x342b5b['_node']['currentTime']=_0x1b28bc);
var _0x16bda8=function(){
_0x144a7d['_emit']('seek',_0x53c90b),_0x2cf201&&_0x144a7d['play'](_0x53c90b,!0x0);

};
if(_0x2cf201&&!_0x144a7d['_webAudio']){
var _0x455985=function(){
_0x144a7d['_playLock']?setTimeout(_0x455985,0x0):_0x16bda8();

};
setTimeout(_0x455985,0x0);

}else _0x16bda8();

}else return _0x144a7d['_webAudio']?(_0x1b28bc=_0x144a7d['playing'](_0x53c90b)?_0x8e08fe['ctx']['currentTime']-_0x342b5b['_playStart']:0x0,_0x342b5b['_seek']+((_0x342b5b['_rateSeek']?_0x342b5b['_rateSeek']-_0x342b5b['_seek']:0x0)+_0x1b28bc*Math['abs'](_0x342b5b['_rate']))):_0x342b5b['_node']['currentTime'];

}return _0x144a7d;

},'playing':function(_0x14a03b){
if('number'===typeof _0x14a03b)return(_0x14a03b=this['_soundById'](_0x14a03b))?!_0x14a03b['_paused']:!0x1;
for(_0x14a03b=0x0;
_0x14a03b<this['_sounds']['length'];
_0x14a03b++)if(!this['_sounds'][_0x14a03b]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x414861){
var _0x5e90aa=this['_duration'];
return(_0x414861=this['_soundById'](_0x414861))&&(_0x5e90aa=this['_sprite'][_0x414861['_sprite']][0x1]/0x3e8),_0x5e90aa;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x34815a=this['_sounds'],_0x1b2356=0x0;
_0x1b2356<_0x34815a['length'];
_0x1b2356++)_0x34815a[_0x1b2356]['_paused']||this['stop'](_0x34815a[_0x1b2356]['_id']),this['_webAudio']||(this['_clearSound'](_0x34815a[_0x1b2356]['_node']),_0x34815a[_0x1b2356]['_node']['removeEventListener']('error',_0x34815a[_0x1b2356]['_errorFn'],!0x1),_0x34815a[_0x1b2356]['_node']['removeEventListener'](_0x8e08fe['_canPlayEvent'],_0x34815a[_0x1b2356]['_loadFn'],!0x1),_0x8e08fe['_releaseHtml5Audio'](_0x34815a[_0x1b2356]['_node'])),delete _0x34815a[_0x1b2356]['_node'],this['_clearTimer'](_0x34815a[_0x1b2356]['_id']);
_0x1b2356=_0x8e08fe['_howls']['indexOf'](this),0x0<=_0x1b2356&&_0x8e08fe['_howls']['splice'](_0x1b2356,0x1),_0x34815a=!0x0;
for(_0x1b2356=0x0;
_0x1b2356<_0x8e08fe['_howls']['length'];
_0x1b2356++)if(_0x8e08fe['_howls'][_0x1b2356]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x8e08fe['_howls'][_0x1b2356]['_src'])){
_0x34815a=!0x1;
break;

}return _0x15b07b&&_0x34815a&&delete _0x15b07b[this['_src']],_0x8e08fe['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x1d8434,_0x4a30ae,_0x56ec3e,_0x35ae02){
return _0x1d8434=this['_on'+_0x1d8434],'function'===typeof _0x4a30ae&&_0x1d8434['push'](_0x35ae02?{
'id':_0x56ec3e,'fn':_0x4a30ae,'once':_0x35ae02
}:{
'id':_0x56ec3e,'fn':_0x4a30ae
}),this;

},'off':function(_0x20ab81,_0x26d2f0,_0x185ae5){
var _0x4345f6=this['_on'+_0x20ab81],_0x1226f0=0x0;
'number'===typeof _0x26d2f0&&(_0x185ae5=_0x26d2f0,_0x26d2f0=null);
if(_0x26d2f0||_0x185ae5)for(_0x1226f0=0x0;
_0x1226f0<_0x4345f6['length'];
_0x1226f0++){
if(_0x20ab81=_0x185ae5===_0x4345f6[_0x1226f0]['id'],_0x26d2f0===_0x4345f6[_0x1226f0]['fn']&&_0x20ab81||!_0x26d2f0&&_0x20ab81){
_0x4345f6['splice'](_0x1226f0,0x1);
break;

}
}else{
if(_0x20ab81)this['_on'+_0x20ab81]=[];
else{
_0x26d2f0=Object['keys'](this);
for(_0x1226f0=0x0;
_0x1226f0<_0x26d2f0['length'];
_0x1226f0++)0x0===_0x26d2f0[_0x1226f0]['indexOf']('_on')&&Array['isArray'](this[_0x26d2f0[_0x1226f0]])&&(this[_0x26d2f0[_0x1226f0]]=[]);

}
}return this;

},'once':function(_0x757120,_0x257b20,_0x274d9b){
return this['on'](_0x757120,_0x257b20,_0x274d9b,0x1),this;

},'_emit':function(_0x35a414,_0x4068ad,_0x1e63de){
for(var _0x513af2=this['_on'+_0x35a414],_0x217659=_0x513af2['length']-0x1;
0x0<=_0x217659;
_0x217659--)if(!_0x513af2[_0x217659]['id']||_0x513af2[_0x217659]['id']===_0x4068ad||'load'===_0x35a414)setTimeout(function(_0x1877f5){
_0x1877f5['call'](this,_0x4068ad,_0x1e63de);

}['bind'](this,_0x513af2[_0x217659]['fn']),0x0),_0x513af2[_0x217659]['once']&&this['off'](_0x35a414,_0x513af2[_0x217659]['fn'],_0x513af2[_0x217659]['id']);
return this['_loadQueue'](_0x35a414),this;

},'_loadQueue':function(_0x4754c0){
if(0x0<this['_queue']['length']){
var _0x1bde59=this['_queue'][0x0];
_0x1bde59['event']===_0x4754c0&&(this['_queue']['shift'](),this['_loadQueue']()),_0x4754c0||_0x1bde59['action']();

}return this;

},'_ended':function(_0x329020){
var _0xa0c872=_0x329020['_sprite'];
if(!this['_webAudio']&&_0x329020['_node']&&!_0x329020['_node']['paused']&&!_0x329020['_node']['ended']&&_0x329020['_node']['currentTime']<_0x329020['_stop'])return setTimeout(this['_ended']['bind'](this,_0x329020),0x64),this;
_0xa0c872=!(!_0x329020['_loop']&&!this['_sprite'][_0xa0c872][0x2]),this['_emit']('end',_0x329020['_id']),!this['_webAudio']&&_0xa0c872&&this['stop'](_0x329020['_id'],!0x0)['play'](_0x329020['_id']);
if(this['_webAudio']&&_0xa0c872){
this['_emit']('play',_0x329020['_id']),_0x329020['_seek']=_0x329020['_start']||0x0,_0x329020['_rateSeek']=0x0,_0x329020['_playStart']=_0x8e08fe['ctx']['currentTime'];
var _0x13d643=0x3e8*(_0x329020['_stop']-_0x329020['_start'])/Math['abs'](_0x329020['_rate']);
this['_endTimers'][_0x329020['_id']]=setTimeout(this['_ended']['bind'](this,_0x329020),_0x13d643);

}return this['_webAudio']&&!_0xa0c872&&(_0x329020['_paused']=!0x0,_0x329020['_ended']=!0x0,_0x329020['_seek']=_0x329020['_start']||0x0,_0x329020['_rateSeek']=0x0,this['_clearTimer'](_0x329020['_id']),this['_cleanBuffer'](_0x329020['_node']),_0x8e08fe['_autoSuspend']()),!this['_webAudio']&&!_0xa0c872&&this['stop'](_0x329020['_id'],!0x0),this;

},'_clearTimer':function(_0x508005){
if(this['_endTimers'][_0x508005]){
if('function'!==typeof this['_endTimers'][_0x508005])clearTimeout(this['_endTimers'][_0x508005]);
else{
var _0x1f4b70=this['_soundById'](_0x508005);
_0x1f4b70&&_0x1f4b70['_node']&&_0x1f4b70['_node']['removeEventListener']('ended',this['_endTimers'][_0x508005],!0x1);

}delete this['_endTimers'][_0x508005];

}return this;

},'_soundById':function(_0x5be71f){
for(var _0x5c9659=0x0;
_0x5c9659<this['_sounds']['length'];
_0x5c9659++)if(_0x5be71f===this['_sounds'][_0x5c9659]['_id'])return this['_sounds'][_0x5c9659];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x37811f=0x0;
_0x37811f<this['_sounds']['length'];
_0x37811f++)if(this['_sounds'][_0x37811f]['_ended'])return this['_sounds'][_0x37811f]['reset']();
return new _0x42fab3(this);

},'_drain':function(){
var _0x4f6e01=this['_pool'],_0xc1f297=0x0,_0xc76f6=0x0;
if(!(this['_sounds']['length']<_0x4f6e01)){
for(_0xc76f6=0x0;
_0xc76f6<this['_sounds']['length'];
_0xc76f6++)this['_sounds'][_0xc76f6]['_ended']&&_0xc1f297++;
for(_0xc76f6=this['_sounds']['length']-0x1;
0x0<=_0xc76f6&&!(_0xc1f297<=_0x4f6e01);
_0xc76f6--)this['_sounds'][_0xc76f6]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xc76f6]['_node']&&this['_sounds'][_0xc76f6]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xc76f6,0x1),_0xc1f297--);

}
},'_getSoundIds':function(_0x3b0619){
if('undefined'===typeof _0x3b0619){
_0x3b0619=[];
for(var _0x152b0d=0x0;
_0x152b0d<this['_sounds']['length'];
_0x152b0d++)_0x3b0619['push'](this['_sounds'][_0x152b0d]['_id']);
return _0x3b0619;

}return[_0x3b0619];

},'_refreshBuffer':function(_0x546d22){
_0x546d22['_node']['bufferSource']=_0x8e08fe['ctx']['createBufferSource'](),_0x546d22['_node']['bufferSource']['buffer']=_0x15b07b[this['_src']],_0x546d22['_panner']?_0x546d22['_node']['bufferSource']['connect'](_0x546d22['_panner']):_0x546d22['_node']['bufferSource']['connect'](_0x546d22['_node']);
if(_0x546d22['_node']['bufferSource']['loop']=_0x546d22['_loop'])_0x546d22['_node']['bufferSource']['loopStart']=_0x546d22['_start']||0x0,_0x546d22['_node']['bufferSource']['loopEnd']=_0x546d22['_stop']||0x0;
return _0x546d22['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x546d22['_rate'],_0x8e08fe['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x4a8029){
var _0x5c750e=_0x8e08fe['_navigator']&&0x0<=_0x8e08fe['_navigator']['vendor']['indexOf']('Apple');
if(_0x8e08fe['_scratchBuffer']&&_0x4a8029['bufferSource']&&(_0x4a8029['bufferSource']['onended']=null,_0x4a8029['bufferSource']['disconnect'](0x0),_0x5c750e))try{
_0x4a8029['bufferSource']['buffer']=_0x8e08fe['_scratchBuffer'];

}catch(_0x4a318e){

}return _0x4a8029['bufferSource']=null,this;

},'_clearSound':function(_0x178196){
/MSIE |Trident\//['test'](_0x8e08fe['_navigator']&&_0x8e08fe['_navigator']['userAgent'])||(_0x178196['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x42fab3=function(_0x4a0aca){
this['_parent']=_0x4a0aca,this['init']();

};
_0x42fab3['prototype']={
'init':function(){
var _0x2ea4e2=this['_parent'];
return this['_muted']=_0x2ea4e2['_muted'],this['_loop']=_0x2ea4e2['_loop'],this['_volume']=_0x2ea4e2['_volume'],this['_rate']=_0x2ea4e2['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x8e08fe['_counter'],_0x2ea4e2['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x554c7c=this['_parent'],_0x39edf4=_0x8e08fe['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x554c7c['_webAudio']?(this['_node']='undefined'===typeof _0x8e08fe['ctx']['createGain']?_0x8e08fe['ctx']['createGainNode']():_0x8e08fe['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x39edf4,_0x8e08fe['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x8e08fe['masterGain'])):_0x8e08fe['noAudio']||(this['_node']=_0x8e08fe['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x8e08fe['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x554c7c['_src'],this['_node']['preload']=!0x0===_0x554c7c['_preload']?'auto':_0x554c7c['_preload'],this['_node']['volume']=_0x39edf4*_0x8e08fe['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x298aca=this['_parent'];
return this['_muted']=_0x298aca['_muted'],this['_loop']=_0x298aca['_loop'],this['_volume']=_0x298aca['_volume'],this['_rate']=_0x298aca['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x8e08fe['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4da6b2=this['_parent'];
_0x4da6b2['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x4da6b2['_sprite'])['length']&&(_0x4da6b2['_sprite']={
'__default':[0x0,0x3e8*_0x4da6b2['_duration']]
}),'loaded'!==_0x4da6b2['_state']&&(_0x4da6b2['_state']='loaded',_0x4da6b2['_emit']('load'),_0x4da6b2['_loadQueue']()),this['_node']['removeEventListener'](_0x8e08fe['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x15b07b={

},_0x965114=function(_0x599076,_0x250646){
var _0x4cdad5=function(){
_0x250646['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x2c13da=function(_0x3280ac){
_0x3280ac&&0x0<_0x250646['_sounds']['length']?(_0x15b07b[_0x250646['_src']]=_0x3280ac,_0x10bd25(_0x250646,_0x3280ac)):_0x4cdad5();

};
'undefined'!==typeof Promise&&0x1===_0x8e08fe['ctx']['decodeAudioData']['length']?_0x8e08fe['ctx']['decodeAudioData'](_0x599076)['then'](_0x2c13da)['catch'](_0x4cdad5):_0x8e08fe['ctx']['decodeAudioData'](_0x599076,_0x2c13da,_0x4cdad5);

},_0x10bd25=function(_0x1995c4,_0x498376){
_0x498376&&!_0x1995c4['_duration']&&(_0x1995c4['_duration']=_0x498376['duration']),0x0===Object['keys'](_0x1995c4['_sprite'])['length']&&(_0x1995c4['_sprite']={
'__default':[0x0,0x3e8*_0x1995c4['_duration']]
}),'loaded'!==_0x1995c4['_state']&&(_0x1995c4['_state']='loaded',_0x1995c4['_emit']('load'),_0x1995c4['_loadQueue']());

},_0x140369=function(){
if(_0x8e08fe['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x8e08fe['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x8e08fe['ctx']=new webkitAudioContext():_0x8e08fe['usingWebAudio']=!0x1;

}catch(_0x3e1499){
_0x8e08fe['usingWebAudio']=!0x1;

}_0x8e08fe['ctx']||(_0x8e08fe['usingWebAudio']=!0x1);
var _0x138241=/iP(hone|od|ad)/['test'](_0x8e08fe['_navigator']&&_0x8e08fe['_navigator']['platform']),_0xef676a=_0x8e08fe['_navigator']&&_0x8e08fe['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0xef676a=_0xef676a?parseInt(_0xef676a[0x1],0xa):null;
_0x138241&&_0xef676a&&0x9>_0xef676a&&(_0x138241=/safari/['test'](_0x8e08fe['_navigator']&&_0x8e08fe['_navigator']['userAgent']['toLowerCase']()),_0x8e08fe['_navigator']&&!_0x138241&&(_0x8e08fe['usingWebAudio']=!0x1)),_0x8e08fe['usingWebAudio']&&(_0x8e08fe['masterGain']='undefined'===typeof _0x8e08fe['ctx']['createGain']?_0x8e08fe['ctx']['createGainNode']():_0x8e08fe['ctx']['createGain'](),_0x8e08fe['masterGain']['gain']['setValueAtTime'](_0x8e08fe['_muted']?0x0:_0x8e08fe['_volume'],_0x8e08fe['ctx']['currentTime']),_0x8e08fe['masterGain']['connect'](_0x8e08fe['ctx']['destination'])),_0x8e08fe['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x8e08fe,'Howl':_0x398d93
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x8e08fe,exports['Howl']=_0x398d93),'undefined'!==typeof global?(global['HowlerGlobal']=_0x3033e5,global['Howler']=_0x8e08fe,global['Howl']=_0x398d93,global['Sound']=_0x42fab3):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x3033e5,window['Howler']=_0x8e08fe,window['Howl']=_0x398d93,window['Sound']=_0x42fab3);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x421d4b){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x4d9b16=this['_howls']['length']-0x1;
0x0<=_0x4d9b16;
_0x4d9b16--)this['_howls'][_0x4d9b16]['stereo'](_0x421d4b);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x21cce4,_0x3498a4,_0x5ee32c){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x3498a4='number'!==typeof _0x3498a4?this['_pos'][0x1]:_0x3498a4,_0x5ee32c='number'!==typeof _0x5ee32c?this['_pos'][0x2]:_0x5ee32c;
if('number'===typeof _0x21cce4)this['_pos']=[_0x21cce4,_0x3498a4,_0x5ee32c],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x17f991,_0x229f34,_0x327012,_0x1604f3,_0x24cad1,_0x471865){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x104f9f=this['_orientation'];
_0x229f34='number'!==typeof _0x229f34?_0x104f9f[0x1]:_0x229f34,_0x327012='number'!==typeof _0x327012?_0x104f9f[0x2]:_0x327012,_0x1604f3='number'!==typeof _0x1604f3?_0x104f9f[0x3]:_0x1604f3,_0x24cad1='number'!==typeof _0x24cad1?_0x104f9f[0x4]:_0x24cad1,_0x471865='number'!==typeof _0x471865?_0x104f9f[0x5]:_0x471865;
if('number'===typeof _0x17f991)this['_orientation']=[_0x17f991,_0x229f34,_0x327012,_0x1604f3,_0x24cad1,_0x471865],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x17f991,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x229f34,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x327012,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x1604f3,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x24cad1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x471865,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x17f991,_0x229f34,_0x327012,_0x1604f3,_0x24cad1,_0x471865);
else return _0x104f9f;
return this;

};
var _0x1cce54=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x2ba354){
return this['_orientation']=_0x2ba354['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x2ba354['stereo']||null,this['_pos']=_0x2ba354['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x2ba354['coneInnerAngle']?_0x2ba354['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x2ba354['coneOuterAngle']?_0x2ba354['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x2ba354['coneOuterGain']?_0x2ba354['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x2ba354['distanceModel']?_0x2ba354['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x2ba354['maxDistance']?_0x2ba354['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x2ba354['panningModel']?_0x2ba354['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x2ba354['refDistance']?_0x2ba354['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x2ba354['rolloffFactor']?_0x2ba354['rolloffFactor']:0x1
},this['_onstereo']=_0x2ba354['onstereo']?[{
'fn':_0x2ba354['onstereo']
}]:[],this['_onpos']=_0x2ba354['onpos']?[{
'fn':_0x2ba354['onpos']
}]:[],this['_onorientation']=_0x2ba354['onorientation']?[{
'fn':_0x2ba354['onorientation']
}]:[],_0x1cce54['call'](this,_0x2ba354);

},Howl['prototype']['stereo']=function(_0x5a3218,_0x389d3e){
var _0x4b7079=this;
if(!_0x4b7079['_webAudio'])return _0x4b7079;
if('loaded'!==_0x4b7079['_state'])return _0x4b7079['_queue']['push']({
'event':'stereo','action':function(){
_0x4b7079['stereo'](_0x5a3218,_0x389d3e);

}
}),_0x4b7079;
var _0x7b8fa4='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x389d3e){
if('number'===typeof _0x5a3218)_0x4b7079['_stereo']=_0x5a3218,_0x4b7079['_pos']=[_0x5a3218,0x0,0x0];
else return _0x4b7079['_stereo'];

}for(var _0x36b815=_0x4b7079['_getSoundIds'](_0x389d3e),_0x1ff7c2=0x0;
_0x1ff7c2<_0x36b815['length'];
_0x1ff7c2++){
var _0x4a5d23=_0x4b7079['_soundById'](_0x36b815[_0x1ff7c2]);
if(_0x4a5d23){
if('number'===typeof _0x5a3218)_0x4a5d23['_stereo']=_0x5a3218,_0x4a5d23['_pos']=[_0x5a3218,0x0,0x0],_0x4a5d23['_node']&&(_0x4a5d23['_pannerAttr']['panningModel']='equalpower',(!_0x4a5d23['_panner']||!_0x4a5d23['_panner']['pan'])&&_0x7c39f4(_0x4a5d23,_0x7b8fa4),'spatial'===_0x7b8fa4?'undefined'!==typeof _0x4a5d23['_panner']['positionX']?(_0x4a5d23['_panner']['positionX']['setValueAtTime'](_0x5a3218,Howler['ctx']['currentTime']),_0x4a5d23['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x4a5d23['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x4a5d23['_panner']['setPosition'](_0x5a3218,0x0,0x0):_0x4a5d23['_panner']['pan']['setValueAtTime'](_0x5a3218,Howler['ctx']['currentTime'])),_0x4b7079['_emit']('stereo',_0x4a5d23['_id']);
else return _0x4a5d23['_stereo'];

}
}return _0x4b7079;

},Howl['prototype']['pos']=function(_0x4d1980,_0x5151d6,_0x23ec39,_0x35eba8){
var _0x39d0e7=this;
if(!_0x39d0e7['_webAudio'])return _0x39d0e7;
if('loaded'!==_0x39d0e7['_state'])return _0x39d0e7['_queue']['push']({
'event':'pos','action':function(){
_0x39d0e7['pos'](_0x4d1980,_0x5151d6,_0x23ec39,_0x35eba8);

}
}),_0x39d0e7;
_0x5151d6='number'!==typeof _0x5151d6?0x0:_0x5151d6,_0x23ec39='number'!==typeof _0x23ec39?-0.5:_0x23ec39;
if('undefined'===typeof _0x35eba8){
if('number'===typeof _0x4d1980)_0x39d0e7['_pos']=[_0x4d1980,_0x5151d6,_0x23ec39];
else return _0x39d0e7['_pos'];

}for(var _0xfd8c82=_0x39d0e7['_getSoundIds'](_0x35eba8),_0xb0f6ce=0x0;
_0xb0f6ce<_0xfd8c82['length'];
_0xb0f6ce++){
var _0x254058=_0x39d0e7['_soundById'](_0xfd8c82[_0xb0f6ce]);
if(_0x254058){
if('number'===typeof _0x4d1980)_0x254058['_pos']=[_0x4d1980,_0x5151d6,_0x23ec39],_0x254058['_node']&&((!_0x254058['_panner']||_0x254058['_panner']['pan'])&&_0x7c39f4(_0x254058,'spatial'),'undefined'!==typeof _0x254058['_panner']['positionX']?(_0x254058['_panner']['positionX']['setValueAtTime'](_0x4d1980,Howler['ctx']['currentTime']),_0x254058['_panner']['positionY']['setValueAtTime'](_0x5151d6,Howler['ctx']['currentTime']),_0x254058['_panner']['positionZ']['setValueAtTime'](_0x23ec39,Howler['ctx']['currentTime'])):_0x254058['_panner']['setPosition'](_0x4d1980,_0x5151d6,_0x23ec39)),_0x39d0e7['_emit']('pos',_0x254058['_id']);
else return _0x254058['_pos'];

}
}return _0x39d0e7;

},Howl['prototype']['orientation']=function(_0x376add,_0x3a1bd7,_0x1738fc,_0x35cdf7){
var _0x245d2b=this;
if(!_0x245d2b['_webAudio'])return _0x245d2b;
if('loaded'!==_0x245d2b['_state'])return _0x245d2b['_queue']['push']({
'event':'orientation','action':function(){
_0x245d2b['orientation'](_0x376add,_0x3a1bd7,_0x1738fc,_0x35cdf7);

}
}),_0x245d2b;
_0x3a1bd7='number'!==typeof _0x3a1bd7?_0x245d2b['_orientation'][0x1]:_0x3a1bd7,_0x1738fc='number'!==typeof _0x1738fc?_0x245d2b['_orientation'][0x2]:_0x1738fc;
if('undefined'===typeof _0x35cdf7){
if('number'===typeof _0x376add)_0x245d2b['_orientation']=[_0x376add,_0x3a1bd7,_0x1738fc];
else return _0x245d2b['_orientation'];

}for(var _0x56faaf=_0x245d2b['_getSoundIds'](_0x35cdf7),_0x153531=0x0;
_0x153531<_0x56faaf['length'];
_0x153531++){
var _0x59e3aa=_0x245d2b['_soundById'](_0x56faaf[_0x153531]);
if(_0x59e3aa){
if('number'===typeof _0x376add)_0x59e3aa['_orientation']=[_0x376add,_0x3a1bd7,_0x1738fc],_0x59e3aa['_node']&&(_0x59e3aa['_panner']||(_0x59e3aa['_pos']||(_0x59e3aa['_pos']=_0x245d2b['_pos']||[0x0,0x0,-0.5]),_0x7c39f4(_0x59e3aa,'spatial')),'undefined'!==typeof _0x59e3aa['_panner']['orientationX']?(_0x59e3aa['_panner']['orientationX']['setValueAtTime'](_0x376add,Howler['ctx']['currentTime']),_0x59e3aa['_panner']['orientationY']['setValueAtTime'](_0x3a1bd7,Howler['ctx']['currentTime']),_0x59e3aa['_panner']['orientationZ']['setValueAtTime'](_0x1738fc,Howler['ctx']['currentTime'])):_0x59e3aa['_panner']['setOrientation'](_0x376add,_0x3a1bd7,_0x1738fc)),_0x245d2b['_emit']('orientation',_0x59e3aa['_id']);
else return _0x59e3aa['_orientation'];

}
}return _0x245d2b;

},Howl['prototype']['pannerAttr']=function(){
var _0x31b1f0=arguments,_0x20c49c,_0x2fad31;
if(!this['_webAudio'])return this;
if(0x0===_0x31b1f0['length'])return this['_pannerAttr'];
if(0x1===_0x31b1f0['length']){
if('object'===typeof _0x31b1f0[0x0])_0x20c49c=_0x31b1f0[0x0],'undefined'===typeof _0x2fad31&&(_0x20c49c['pannerAttr']||(_0x20c49c['pannerAttr']={
'coneInnerAngle':_0x20c49c['coneInnerAngle'],'coneOuterAngle':_0x20c49c['coneOuterAngle'],'coneOuterGain':_0x20c49c['coneOuterGain'],'distanceModel':_0x20c49c['distanceModel'],'maxDistance':_0x20c49c['maxDistance'],'refDistance':_0x20c49c['refDistance'],'rolloffFactor':_0x20c49c['rolloffFactor'],'panningModel':_0x20c49c['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x20c49c['pannerAttr']['coneInnerAngle']?_0x20c49c['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x20c49c['pannerAttr']['coneOuterAngle']?_0x20c49c['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x20c49c['pannerAttr']['coneOuterGain']?_0x20c49c['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x20c49c['pannerAttr']['distanceModel']?_0x20c49c['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x20c49c['pannerAttr']['maxDistance']?_0x20c49c['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x20c49c['pannerAttr']['refDistance']?_0x20c49c['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x20c49c['pannerAttr']['rolloffFactor']?_0x20c49c['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x20c49c['pannerAttr']['panningModel']?_0x20c49c['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x31b1f0=this['_soundById'](parseInt(_0x31b1f0[0x0],0xa)))?_0x31b1f0['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x31b1f0['length']&&(_0x20c49c=_0x31b1f0[0x0],_0x2fad31=parseInt(_0x31b1f0[0x1],0xa));
_0x2fad31=this['_getSoundIds'](_0x2fad31);
for(var _0xd4b195=0x0;
_0xd4b195<_0x2fad31['length'];
_0xd4b195++)if(_0x31b1f0=this['_soundById'](_0x2fad31[_0xd4b195])){
var _0x29bc30=_0x31b1f0['_pannerAttr'],_0x29bc30={
'coneInnerAngle':'undefined'!==typeof _0x20c49c['coneInnerAngle']?_0x20c49c['coneInnerAngle']:_0x29bc30['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x20c49c['coneOuterAngle']?_0x20c49c['coneOuterAngle']:_0x29bc30['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x20c49c['coneOuterGain']?_0x20c49c['coneOuterGain']:_0x29bc30['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x20c49c['distanceModel']?_0x20c49c['distanceModel']:_0x29bc30['distanceModel'],'maxDistance':'undefined'!==typeof _0x20c49c['maxDistance']?_0x20c49c['maxDistance']:_0x29bc30['maxDistance'],'refDistance':'undefined'!==typeof _0x20c49c['refDistance']?_0x20c49c['refDistance']:_0x29bc30['refDistance'],'rolloffFactor':'undefined'!==typeof _0x20c49c['rolloffFactor']?_0x20c49c['rolloffFactor']:_0x29bc30['rolloffFactor'],'panningModel':'undefined'!==typeof _0x20c49c['panningModel']?_0x20c49c['panningModel']:_0x29bc30['panningModel']
},_0x387f7e=_0x31b1f0['_panner'];
_0x387f7e?(_0x387f7e['coneInnerAngle']=_0x29bc30['coneInnerAngle'],_0x387f7e['coneOuterAngle']=_0x29bc30['coneOuterAngle'],_0x387f7e['coneOuterGain']=_0x29bc30['coneOuterGain'],_0x387f7e['distanceModel']=_0x29bc30['distanceModel'],_0x387f7e['maxDistance']=_0x29bc30['maxDistance'],_0x387f7e['refDistance']=_0x29bc30['refDistance'],_0x387f7e['rolloffFactor']=_0x29bc30['rolloffFactor'],_0x387f7e['panningModel']=_0x29bc30['panningModel']):(_0x31b1f0['_pos']||(_0x31b1f0['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x7c39f4(_0x31b1f0,'spatial'));

}return this;

};
var _0x21c7ea=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x267352=this['_parent'];
this['_orientation']=_0x267352['_orientation'],this['_stereo']=_0x267352['_stereo'],this['_pos']=_0x267352['_pos'],this['_pannerAttr']=_0x267352['_pannerAttr'],_0x21c7ea['call'](this),this['_stereo']?_0x267352['stereo'](this['_stereo']):this['_pos']&&_0x267352['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x1d4ca3=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x5cd71f=this['_parent'];
return this['_orientation']=_0x5cd71f['_orientation'],this['_stereo']=_0x5cd71f['_stereo'],this['_pos']=_0x5cd71f['_pos'],this['_pannerAttr']=_0x5cd71f['_pannerAttr'],this['_stereo']?_0x5cd71f['stereo'](this['_stereo']):this['_pos']?_0x5cd71f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x5cd71f['_refreshBuffer'](this)),_0x1d4ca3['call'](this);

};
var _0x7c39f4=function(_0x252152,_0x2c4116){
'spatial'===(_0x2c4116||'spatial')?(_0x252152['_panner']=Howler['ctx']['createPanner'](),_0x252152['_panner']['coneInnerAngle']=_0x252152['_pannerAttr']['coneInnerAngle'],_0x252152['_panner']['coneOuterAngle']=_0x252152['_pannerAttr']['coneOuterAngle'],_0x252152['_panner']['coneOuterGain']=_0x252152['_pannerAttr']['coneOuterGain'],_0x252152['_panner']['distanceModel']=_0x252152['_pannerAttr']['distanceModel'],_0x252152['_panner']['maxDistance']=_0x252152['_pannerAttr']['maxDistance'],_0x252152['_panner']['refDistance']=_0x252152['_pannerAttr']['refDistance'],_0x252152['_panner']['rolloffFactor']=_0x252152['_pannerAttr']['rolloffFactor'],_0x252152['_panner']['panningModel']=_0x252152['_pannerAttr']['panningModel'],'undefined'!==typeof _0x252152['_panner']['positionX']?(_0x252152['_panner']['positionX']['setValueAtTime'](_0x252152['_pos'][0x0],Howler['ctx']['currentTime']),_0x252152['_panner']['positionY']['setValueAtTime'](_0x252152['_pos'][0x1],Howler['ctx']['currentTime']),_0x252152['_panner']['positionZ']['setValueAtTime'](_0x252152['_pos'][0x2],Howler['ctx']['currentTime'])):_0x252152['_panner']['setPosition'](_0x252152['_pos'][0x0],_0x252152['_pos'][0x1],_0x252152['_pos'][0x2]),'undefined'!==typeof _0x252152['_panner']['orientationX']?(_0x252152['_panner']['orientationX']['setValueAtTime'](_0x252152['_orientation'][0x0],Howler['ctx']['currentTime']),_0x252152['_panner']['orientationY']['setValueAtTime'](_0x252152['_orientation'][0x1],Howler['ctx']['currentTime']),_0x252152['_panner']['orientationZ']['setValueAtTime'](_0x252152['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x252152['_panner']['setOrientation'](_0x252152['_orientation'][0x0],_0x252152['_orientation'][0x1],_0x252152['_orientation'][0x2])):(_0x252152['_panner']=Howler['ctx']['createStereoPanner'](),_0x252152['_panner']['pan']['setValueAtTime'](_0x252152['_stereo'],Howler['ctx']['currentTime'])),_0x252152['_panner']['connect'](_0x252152['_node']),_0x252152['_paused']||_0x252152['_parent']['pause'](_0x252152['_id'],!0x0)['play'](_0x252152['_id'],!0x0);

};

}()),!function(_0x29ece5,_0x571ea5){
var _0x232e86=(function(){
var _0x4d6ded=!![];
return function(_0x4a3d2f,_0x2ae9ab){
var _0x299f3b=_0x4d6ded?function(){
if(_0x2ae9ab){
var _0x3a15bf=_0x2ae9ab['apply'](_0x4a3d2f,arguments);
return _0x2ae9ab=null,_0x3a15bf;

}
}:function(){

};
return _0x4d6ded=![],_0x299f3b;

};

}()),_0x3d5610=_0x232e86(this,function(){
var _0x2f3077=function(){
var _0x270d75;
try{
_0x270d75=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x37a32d){
_0x270d75=window;

}return _0x270d75;

},_0x30a0f8=_0x2f3077(),_0xaa5237=_0x30a0f8['console']=_0x30a0f8['console']||{

},_0x2efa35=['log','warn','info','error','exception','table','trace'];
for(var _0x80973e=0x0;
_0x80973e<_0x2efa35['length'];
_0x80973e++){
var _0xf00be1=_0x232e86['constructor']['prototype']['bind'](_0x232e86),_0x23153e=_0x2efa35[_0x80973e],_0x59aa21=_0xaa5237[_0x23153e]||_0xf00be1;
_0xf00be1['__proto__']=_0x232e86['bind'](_0x232e86),_0xf00be1['toString']=_0x59aa21['toString']['bind'](_0x59aa21),_0xaa5237[_0x23153e]=_0xf00be1;

}
});
_0x3d5610(),'object'==typeof exports&&'undefined'!=typeof module?_0x571ea5():'function'==typeof define&&define['amd']?define(_0x571ea5):_0x571ea5();

}(0x0,function(){
function _0x66474e(_0x2a83c1){
var _0x1a448e=this['constructor'];
return this['then'](function(_0xa0a4e1){
return _0x1a448e['resolve'](_0x2a83c1())['then'](function(){
return _0xa0a4e1;

});

},function(_0x1470fd){
return _0x1a448e['resolve'](_0x2a83c1())['then'](function(){
return _0x1a448e['reject'](_0x1470fd);

});

});

}function _0x2230fc(){

}function _0x963057(_0x2629f5){
if(!(this instanceof _0x963057))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x2629f5)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x44bae7(_0x2629f5,this);

}function _0x47376a(_0x857d7f,_0x553126){
for(;
0x3===_0x857d7f['_state'];
)_0x857d7f=_0x857d7f['_value'];
0x0!==_0x857d7f['_state']?(_0x857d7f['_handled']=!0x0,_0x963057['_immediateFn'](function(){
var _0x3f7be6=0x1===_0x857d7f['_state']?_0x553126['onFulfilled']:_0x553126['onRejected'];
if(null!==_0x3f7be6){
var _0x7c45cb;
try{
_0x7c45cb=_0x3f7be6(_0x857d7f['_value']);

}catch(_0x42394f){
return void _0x2f1cd0(_0x553126['promise'],_0x42394f);

}_0x45c4de(_0x553126['promise'],_0x7c45cb);

}else(0x1===_0x857d7f['_state']?_0x45c4de:_0x2f1cd0)(_0x553126['promise'],_0x857d7f['_value']);

})):_0x857d7f['_deferreds']['push'](_0x553126);

}function _0x45c4de(_0x2eadba,_0x24307e){
try{
if(_0x24307e===_0x2eadba)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x24307e&&('object'==typeof _0x24307e||'function'==typeof _0x24307e)){
var _0xfe803e=_0x24307e['then'];
if(_0x24307e instanceof _0x963057)return _0x2eadba['_state']=0x3,_0x2eadba['_value']=_0x24307e,void _0x208a79(_0x2eadba);
if('function'==typeof _0xfe803e)return void _0x44bae7(function(){
_0xfe803e['apply'](_0x24307e,arguments);

},_0x2eadba);

}_0x2eadba['_state']=0x1,_0x2eadba['_value']=_0x24307e,_0x208a79(_0x2eadba);

}catch(_0x792cb7){
_0x2f1cd0(_0x2eadba,_0x792cb7);

}
}function _0x2f1cd0(_0x4e9926,_0x7cbeaf){
_0x4e9926['_state']=0x2,_0x4e9926['_value']=_0x7cbeaf,_0x208a79(_0x4e9926);

}function _0x208a79(_0x177172){
0x2===_0x177172['_state']&&0x0===_0x177172['_deferreds']['length']&&_0x963057['_immediateFn'](function(){
_0x177172['_handled']||_0x963057['_unhandledRejectionFn'](_0x177172['_value']);

});
for(var _0x4deab4=0x0,_0x3b4194=_0x177172['_deferreds']['length'];
_0x3b4194>_0x4deab4;
_0x4deab4++)_0x47376a(_0x177172,_0x177172['_deferreds'][_0x4deab4]);
_0x177172['_deferreds']=null;

}function _0x44bae7(_0x304190,_0x59605c){
var _0xde606f=!0x1;
try{
_0x304190(function(_0x3567db){
_0xde606f||(_0xde606f=!0x0,_0x45c4de(_0x59605c,_0x3567db));

},function(_0x255797){
_0xde606f||(_0xde606f=!0x0,_0x2f1cd0(_0x59605c,_0x255797));

});

}catch(_0x44bcae){
_0xde606f||(_0xde606f=!0x0,_0x2f1cd0(_0x59605c,_0x44bcae));

}
}var _0x5ed7f4=setTimeout;
_0x963057['prototype']['catch']=function(_0x11b7a3){
return this['then'](null,_0x11b7a3);

},_0x963057['prototype']['then']=function(_0x1ec329,_0xf34bc6){
var _0x5f23ea=new this['constructor'](_0x2230fc);
return _0x47376a(this,new function(_0x4f626d,_0x52901f,_0x129f02){
this['onFulfilled']='function'==typeof _0x4f626d?_0x4f626d:null,this['onRejected']='function'==typeof _0x52901f?_0x52901f:null,this['promise']=_0x129f02;

}(_0x1ec329,_0xf34bc6,_0x5f23ea)),_0x5f23ea;

},_0x963057['prototype']['finally']=_0x66474e,_0x963057['all']=function(_0x29766b){
return new _0x963057(function(_0x418f4b,_0x547c6c){
function _0x78663a(_0x5d992a,_0x454674){
try{
if(_0x454674&&('object'==typeof _0x454674||'function'==typeof _0x454674)){
var _0x7b09c9=_0x454674['then'];
if('function'==typeof _0x7b09c9)return void _0x7b09c9['call'](_0x454674,function(_0x188736){
_0x78663a(_0x5d992a,_0x188736);

},_0x547c6c);

}_0x532f44[_0x5d992a]=_0x454674,0x0==--_0x1a56da&&_0x418f4b(_0x532f44);

}catch(_0x5f3748){
_0x547c6c(_0x5f3748);

}
}if(!_0x29766b||'undefined'==typeof _0x29766b['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x532f44=Array['prototype']['slice']['call'](_0x29766b);
if(0x0===_0x532f44['length'])return _0x418f4b([]);
for(var _0x1a56da=_0x532f44['length'],_0x1e3fd7=0x0;
_0x532f44['length']>_0x1e3fd7;
_0x1e3fd7++)_0x78663a(_0x1e3fd7,_0x532f44[_0x1e3fd7]);

});

},_0x963057['resolve']=function(_0x23b9a0){
return _0x23b9a0&&'object'==typeof _0x23b9a0&&_0x23b9a0['constructor']===_0x963057?_0x23b9a0:new _0x963057(function(_0x245abb){
_0x245abb(_0x23b9a0);

});

},_0x963057['reject']=function(_0x5b22a7){
return new _0x963057(function(_0x24ceea,_0x3824e2){
_0x3824e2(_0x5b22a7);

});

},_0x963057['race']=function(_0x55974d){
return new _0x963057(function(_0x4e12a6,_0x560d65){
for(var _0x155330=0x0,_0x1d76e0=_0x55974d['length'];
_0x1d76e0>_0x155330;
_0x155330++)_0x55974d[_0x155330]['then'](_0x4e12a6,_0x560d65);

});

},_0x963057['_immediateFn']='function'==typeof setImmediate&&function(_0x3a0c52){
setImmediate(_0x3a0c52);

}||function(_0x550e98){
_0x5ed7f4(_0x550e98,0x0);

},_0x963057['_unhandledRejectionFn']=function(_0x3404ab){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3404ab);

};
var _0x5cfb1e=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x5cfb1e?_0x5cfb1e['Promise']['prototype']['finally']||(_0x5cfb1e['Promise']['prototype']['finally']=_0x66474e):_0x5cfb1e['Promise']=_0x963057;

}),(function(){
function _0x55fca7(_0x59c010,_0x32e41b){
document['addEventListener']?_0x59c010['addEventListener']('scroll',_0x32e41b,!0x1):_0x59c010['attachEvent']('scroll',_0x32e41b);

}function _0x4905d8(_0x31476f){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x31476f)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['c']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['f']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['h']['style']['cssText']='display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
',this['b']['appendChild'](this['h']),this['c']['appendChild'](this['f']),this['a']['appendChild'](this['b']),this['a']['appendChild'](this['c']);

}function _0x3967cc(_0x4f1441,_0x427b52){
_0x4f1441['a']['style']['cssText']='max-width:none;
min-width:20px;
min-height:20px;
display:inline-block;
overflow:hidden;
position:absolute;
width:auto;
margin:0;
padding:0;
top:-999px;
white-space:nowrap;
font-synthesis:none;
font:'+_0x427b52+';
';

}function _0x4ee720(_0x1c2ca7){
var _0x317a57=_0x1c2ca7['a']['offsetWidth'],_0xfe8c9e=_0x317a57+0x64;
return _0x1c2ca7['f']['style']['width']=_0xfe8c9e+'px',_0x1c2ca7['c']['scrollLeft']=_0xfe8c9e,_0x1c2ca7['b']['scrollLeft']=_0x1c2ca7['b']['scrollWidth']+0x64,_0x1c2ca7['g']!==_0x317a57?(_0x1c2ca7['g']=_0x317a57,!0x0):!0x1;

}function _0x499698(_0x590f5d,_0x3d09bf){
function _0x507712(){
var _0x5af305=_0xab5dc4;
_0x4ee720(_0x5af305)&&_0x5af305['a']['parentNode']&&_0x3d09bf(_0x5af305['g']);

}var _0xab5dc4=_0x590f5d;
_0x55fca7(_0x590f5d['b'],_0x507712),_0x55fca7(_0x590f5d['c'],_0x507712),_0x4ee720(_0x590f5d);

}function _0x285d4c(_0x575829,_0x224716){
var _0x2f98bd=_0x224716||{

};
this['family']=_0x575829,this['style']=_0x2f98bd['style']||'normal',this['weight']=_0x2f98bd['weight']||'normal',this['stretch']=_0x2f98bd['stretch']||'normal';

}function _0x2dc9c2(){
return null===_0x4be4e4&&(_0x4be4e4=!!document['fonts']),_0x4be4e4;

}function _0x123c1e(){
if(null===_0x21dc31){
var _0x190104=document['createElement']('div');
try{
_0x190104['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x565bb9){

}_0x21dc31=''!==_0x190104['style']['font'];

}return _0x21dc31;

}function _0x15c0ff(_0x253842,_0x4a42c3){
return[_0x253842['style'],_0x253842['weight'],_0x123c1e()?_0x253842['stretch']:'','100px',_0x4a42c3]['join']('\x20');

}var _0x307d46=null,_0x1379af=null,_0x21dc31=null,_0x4be4e4=null;
_0x285d4c['prototype']['load']=function(_0x1555a3,_0x45ba1f){
var _0x53c46a=this,_0x87abeb=_0x1555a3||'BESbswy',_0x2fc58a=0x0,_0x48e5b2=_0x45ba1f||0xbb8,_0x16239d=new Date()['getTime']();
return new Promise(function(_0x5267ee,_0x1418b1){
var _0x42ed77;
if(_0x42ed77=_0x2dc9c2())null===_0x1379af&&(_0x2dc9c2()&&/Apple/['test'](window['navigator']['vendor'])?(_0x42ed77=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1379af=!!_0x42ed77&&0x25b>parseInt(_0x42ed77[0x1],0xa)):_0x1379af=!0x1),_0x42ed77=!_0x1379af;
if(_0x42ed77){
_0x42ed77=new Promise(function(_0x342216,_0xee2e2){
function _0x302c5b(){
new Date()['getTime']()-_0x16239d>=_0x48e5b2?_0xee2e2(Error(''+_0x48e5b2+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x15c0ff(_0x53c46a,'\x22'+_0x53c46a['family']+'\x22'),_0x87abeb)['then'](function(_0x26f5bb){
0x1<=_0x26f5bb['length']?_0x342216():setTimeout(_0x302c5b,0x19);

},_0xee2e2);

}_0x302c5b();

});
var _0x4390c9=new Promise(function(_0x444883,_0x5c37d2){
_0x2fc58a=setTimeout(function(){
_0x5c37d2(Error(''+_0x48e5b2+'ms\x20timeout\x20exceeded'));

},_0x48e5b2);

});
Promise['race']([_0x4390c9,_0x42ed77])['then'](function(){
clearTimeout(_0x2fc58a),_0x5267ee(_0x53c46a);

},_0x1418b1);

}else{
var _0x206e5c=function(){
function _0x589778(){
var _0x2f63f2;
if(_0x2f63f2=-0x1!=_0x32d13a&&-0x1!=_0x1bf9fb||-0x1!=_0x32d13a&&-0x1!=_0x3ee05f||-0x1!=_0x1bf9fb&&-0x1!=_0x3ee05f)(_0x2f63f2=_0x32d13a!=_0x1bf9fb&&_0x32d13a!=_0x3ee05f&&_0x1bf9fb!=_0x3ee05f)||(null===_0x307d46&&(_0x2f63f2=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x307d46=!!_0x2f63f2&&(0x218>parseInt(_0x2f63f2[0x1],0xa)||0x218===parseInt(_0x2f63f2[0x1],0xa)&&0xb>=parseInt(_0x2f63f2[0x2],0xa))),_0x2f63f2=_0x307d46&&(_0x32d13a==_0x1dcb87&&_0x1bf9fb==_0x1dcb87&&_0x3ee05f==_0x1dcb87||_0x32d13a==_0x5d71e1&&_0x1bf9fb==_0x5d71e1&&_0x3ee05f==_0x5d71e1||_0x32d13a==_0x1eb054&&_0x1bf9fb==_0x1eb054&&_0x3ee05f==_0x1eb054)),_0x2f63f2=!_0x2f63f2;
_0x2f63f2&&(_0x1ec3ad['parentNode']&&_0x1ec3ad['parentNode']['removeChild'](_0x1ec3ad),clearTimeout(_0x2fc58a),_0x5267ee(_0x53c46a));

}function _0x4d2dea(){
if(new Date()['getTime']()-_0x16239d>=_0x48e5b2)_0x1ec3ad['parentNode']&&_0x1ec3ad['parentNode']['removeChild'](_0x1ec3ad),_0x1418b1(Error(''+_0x48e5b2+'ms\x20timeout\x20exceeded'));
else{
var _0x491f61=document['hidden'];
if(!0x0===_0x491f61||void 0x0===_0x491f61)_0x32d13a=_0x5e3c91['a']['offsetWidth'],_0x1bf9fb=_0x5e2cc6['a']['offsetWidth'],_0x3ee05f=_0x527f9d['a']['offsetWidth'],_0x589778();
_0x2fc58a=setTimeout(_0x4d2dea,0x32);

}
}var _0x5e3c91=new _0x4905d8(_0x87abeb),_0x5e2cc6=new _0x4905d8(_0x87abeb),_0x527f9d=new _0x4905d8(_0x87abeb),_0x32d13a=-0x1,_0x1bf9fb=-0x1,_0x3ee05f=-0x1,_0x1dcb87=-0x1,_0x5d71e1=-0x1,_0x1eb054=-0x1,_0x1ec3ad=document['createElement']('div');
_0x1ec3ad['dir']='ltr',_0x3967cc(_0x5e3c91,_0x15c0ff(_0x53c46a,'sans-serif')),_0x3967cc(_0x5e2cc6,_0x15c0ff(_0x53c46a,'serif')),_0x3967cc(_0x527f9d,_0x15c0ff(_0x53c46a,'monospace')),_0x1ec3ad['appendChild'](_0x5e3c91['a']),_0x1ec3ad['appendChild'](_0x5e2cc6['a']),_0x1ec3ad['appendChild'](_0x527f9d['a']),document['body']['appendChild'](_0x1ec3ad),_0x1dcb87=_0x5e3c91['a']['offsetWidth'],_0x5d71e1=_0x5e2cc6['a']['offsetWidth'],_0x1eb054=_0x527f9d['a']['offsetWidth'],_0x4d2dea(),_0x499698(_0x5e3c91,function(_0x4d3c8a){
_0x32d13a=_0x4d3c8a,_0x589778();

}),_0x3967cc(_0x5e3c91,_0x15c0ff(_0x53c46a,'\x22'+_0x53c46a['family']+'\x22,sans-serif')),_0x499698(_0x5e2cc6,function(_0xea7b21){
_0x1bf9fb=_0xea7b21,_0x589778();

}),_0x3967cc(_0x5e2cc6,_0x15c0ff(_0x53c46a,'\x22'+_0x53c46a['family']+'\x22,serif')),_0x499698(_0x527f9d,function(_0xcdce4b){
_0x3ee05f=_0xcdce4b,_0x589778();

}),_0x3967cc(_0x527f9d,_0x15c0ff(_0x53c46a,'\x22'+_0x53c46a['family']+'\x22,monospace'));

};
document['body']?_0x206e5c():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x57d27d(){
document['removeEventListener']('DOMContentLoaded',_0x57d27d),_0x206e5c();

}):document['attachEvent']('onreadystatechange',function _0x538723(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x538723),_0x206e5c();

});

}
});

},'object'===typeof module?module['exports']=_0x285d4c:(window['FontFaceObserver']=_0x285d4c,window['FontFaceObserver']['prototype']['load']=_0x285d4c['prototype']['load']);

}()),function(_0x18efb9){
Number['prototype']['map']=function(_0x2e99cd,_0xfaf348,_0x2e950d,_0x2820be){
return _0x2e950d+(_0x2820be-_0x2e950d)*((this-_0x2e99cd)/(_0xfaf348-_0x2e99cd));

},Number['prototype']['limit']=function(_0xd5064e,_0x3fb46d){
return Math['min'](_0x3fb46d,Math['max'](_0xd5064e,this));

},Number['prototype']['round']=function(_0x5ae8ad){
return _0x5ae8ad=Math['pow'](0xa,_0x5ae8ad||0x0),Math['round'](this*_0x5ae8ad)/_0x5ae8ad;

},Number['prototype']['floor']=function(){
return Math['floor'](this);

},Number['prototype']['ceil']=function(){
return Math['ceil'](this);

},Number['prototype']['toInt']=function(){
return this|0x0;

},Number['prototype']['toRad']=function(){
return this/0xb4*Math['PI'];

},Number['prototype']['toDeg']=function(){
return 0xb4*this/Math['PI'];

},Object['defineProperty'](Array['prototype'],'erase',{
'value':function(_0x3d2ceb){
for(var _0x45ac23=this['length'];
_0x45ac23--;
)this[_0x45ac23]===_0x3d2ceb&&this['splice'](_0x45ac23,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x5e81c0){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x243a56=Array['prototype']['slice']['call'](arguments,0x1),_0x549862=this,_0x52e9b1=function(){

},_0x1a2c9a=function(){
return _0x549862['apply'](this instanceof _0x52e9b1&&_0x5e81c0?this:_0x5e81c0,_0x243a56['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x52e9b1['prototype']=this['prototype'],_0x1a2c9a['prototype']=new _0x52e9b1(),_0x1a2c9a;

},_0x18efb9['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x18efb9,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x18efb9['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1523bc){
return'#'==_0x1523bc['charAt'](0x0)?document['getElementById'](_0x1523bc['substr'](0x1)):document['getElementsByTagName'](_0x1523bc);

},'$new':function(_0x30ac41){
return document['createElement'](_0x30ac41);

},'copy':function(_0x20b9b7){
if(!_0x20b9b7||'object'!=typeof _0x20b9b7||_0x20b9b7 instanceof HTMLElement||_0x20b9b7 instanceof ig['Class'])return _0x20b9b7;
if(_0x20b9b7 instanceof Array){
for(var _0x5f4bb=[],_0x14f1fe=0x0,_0x4ad8fb=_0x20b9b7['length'];
_0x14f1fe<_0x4ad8fb;
_0x14f1fe++)_0x5f4bb[_0x14f1fe]=ig['copy'](_0x20b9b7[_0x14f1fe]);

}else{
for(_0x14f1fe in(_0x5f4bb={

},_0x20b9b7))_0x5f4bb[_0x14f1fe]=ig['copy'](_0x20b9b7[_0x14f1fe]);

}return _0x5f4bb;

},'merge':function(_0x1a82b6,_0x1a4ef0){
for(var _0x2b95f0 in _0x1a4ef0){
var _0x4a3e17=_0x1a4ef0[_0x2b95f0];
if('object'!=typeof _0x4a3e17||_0x4a3e17 instanceof HTMLElement||_0x4a3e17 instanceof ig['Class']||null===_0x4a3e17)_0x1a82b6[_0x2b95f0]=_0x4a3e17;
else{
if(!_0x1a82b6[_0x2b95f0]||'object'!=typeof _0x1a82b6[_0x2b95f0])_0x1a82b6[_0x2b95f0]=_0x4a3e17 instanceof Array?[]:{

};
ig['merge'](_0x1a82b6[_0x2b95f0],_0x4a3e17);

}
}return _0x1a82b6;

},'ksort':function(_0x373556){
if(!_0x373556||'object'!=typeof _0x373556)return[];
var _0x2312a2=[],_0x14c5a0=[],_0x3e9868;
for(_0x3e9868 in _0x373556)_0x2312a2['push'](_0x3e9868);
_0x2312a2['sort']();
for(_0x3e9868=0x0;
_0x3e9868<_0x2312a2['length'];
_0x3e9868++)_0x14c5a0['push'](_0x373556[_0x2312a2[_0x3e9868]]);
return _0x14c5a0;

},'setVendorAttribute':function(_0x3e9843,_0x313537,_0x4980ee){
var _0x4d7ef8=_0x313537['charAt'](0x0)['toUpperCase']()+_0x313537['substr'](0x1);
_0x3e9843[_0x313537]=_0x3e9843['ms'+_0x4d7ef8]=_0x3e9843['moz'+_0x4d7ef8]=_0x3e9843['webkit'+_0x4d7ef8]=_0x3e9843['o'+_0x4d7ef8]=_0x4980ee;

},'getVendorAttribute':function(_0x531714,_0x41eec1){
var _0x56ec4f=_0x41eec1['charAt'](0x0)['toUpperCase']()+_0x41eec1['substr'](0x1);
return _0x531714[_0x41eec1]||_0x531714['ms'+_0x56ec4f]||_0x531714['moz'+_0x56ec4f]||_0x531714['webkit'+_0x56ec4f]||_0x531714['o'+_0x56ec4f];

},'normalizeVendorAttribute':function(_0x3b7be6,_0x1112de){
var _0x1e077b=ig['getVendorAttribute'](_0x3b7be6,_0x1112de);
!_0x3b7be6[_0x1112de]&&_0x1e077b&&(_0x3b7be6[_0x1112de]=_0x1e077b);

},'getImagePixels':function(_0x2e3ab7,_0x2e6110,_0x296683,_0x42eb69,_0x48fcee){
var _0x6e6e3e=ig['$new']('canvas');
_0x6e6e3e['width']=_0x2e3ab7['width'],_0x6e6e3e['height']=_0x2e3ab7['height'];
var _0x4df8ad=_0x6e6e3e['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x6e6e3e,_0x4df8ad);
var _0x2ec48d=ig['getVendorAttribute'](_0x4df8ad,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x4df8ad,'getImageDataHD');
var _0x16763e=_0x2e3ab7['width']/_0x2ec48d,_0x393936=_0x2e3ab7['height']/_0x2ec48d;
return _0x6e6e3e['width']=Math['ceil'](_0x16763e),_0x6e6e3e['height']=Math['ceil'](_0x393936),_0x4df8ad['drawImage'](_0x2e3ab7,0x0,0x0,_0x16763e,_0x393936),0x1===_0x2ec48d?_0x4df8ad['getImageData'](_0x2e6110,_0x296683,_0x42eb69,_0x48fcee):_0x4df8ad['getImageDataHD'](_0x2e6110,_0x296683,_0x42eb69,_0x48fcee);

},'module':function(_0x4ba987){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x4ba987]&&ig['modules'][_0x4ba987]['body'])throw'Module\x20\x27'+_0x4ba987+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x4ba987,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x4ba987]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x340692){
ig['_current']['body']=_0x340692,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x3d1cec){
ig['resources']['push'](_0x3d1cec);

},'setNocache':function(_0x478a3a){
ig['nocache']=_0x478a3a?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2bb2cf,_0x280516){
ig['modules'][_0x2bb2cf]={
'name':_0x2bb2cf,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x4603bb=ig['prefix']+ig['lib']+_0x2bb2cf['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x3aaf5b=ig['$new']('script');
_0x3aaf5b['type']='text/javascript',_0x3aaf5b['src']=_0x4603bb,_0x3aaf5b['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x3aaf5b['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2bb2cf+'\x20at\x20'+_0x4603bb+'\x20required\x20from\x20'+_0x280516;

},ig['$']('head')[0x0]['appendChild'](_0x3aaf5b);

},'_execModules':function(){
for(var _0x292da5=!0x1,_0x1ccfaf=0x0;
_0x1ccfaf<ig['_loadQueue']['length'];
_0x1ccfaf++){
for(var _0x10f593=ig['_loadQueue'][_0x1ccfaf],_0x2d1fdd=!0x0,_0x2ac0b8=0x0;
_0x2ac0b8<_0x10f593['requires']['length'];
_0x2ac0b8++){
var _0x192da8=_0x10f593['requires'][_0x2ac0b8];
ig['modules'][_0x192da8]?ig['modules'][_0x192da8]['loaded']||(_0x2d1fdd=!0x1):(_0x2d1fdd=!0x1,ig['_loadScript'](_0x192da8,_0x10f593['name']));

}_0x2d1fdd&&_0x10f593['body']&&(ig['_loadQueue']['splice'](_0x1ccfaf,0x1),_0x10f593['loaded']=!0x0,_0x10f593['body'](),_0x292da5=!0x0,_0x1ccfaf--);

}if(_0x292da5)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x292da5=[];
for(_0x1ccfaf=0x0;
_0x1ccfaf<ig['_loadQueue']['length'];
_0x1ccfaf++){
_0x2d1fdd=[],_0x192da8=ig['_loadQueue'][_0x1ccfaf]['requires'];
for(_0x2ac0b8=0x0;
_0x2ac0b8<_0x192da8['length'];
_0x2ac0b8++)_0x10f593=ig['modules'][_0x192da8[_0x2ac0b8]],(!_0x10f593||!_0x10f593['loaded'])&&_0x2d1fdd['push'](_0x192da8[_0x2ac0b8]);
_0x292da5['push'](ig['_loadQueue'][_0x1ccfaf]['name']+'\x20(requires:\x20'+_0x2d1fdd['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x292da5['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x18efb9['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x18efb9['innerWidth'],'height':_0x18efb9['innerHeight']
},ig['ua']['screen']={
'width':_0x18efb9['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x18efb9['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x18efb9||_0x18efb9['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x18efb9['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x18efb9,'requestAnimationFrame');
if(_0x18efb9['requestAnimationFrame']){
var _0x1cece2=0x1,_0x1fe1d5={

};
_0x18efb9['ig']['setAnimation']=function(_0x3c786e){
var _0x4ddd22=_0x1cece2++;
_0x1fe1d5[_0x4ddd22]=!0x0;
var _0x168404=function(){
_0x1fe1d5[_0x4ddd22]&&(_0x18efb9['requestAnimationFrame'](_0x168404),_0x3c786e());

};
return _0x18efb9['requestAnimationFrame'](_0x168404),_0x4ddd22;

},_0x18efb9['ig']['clearAnimation']=function(_0x1fe527){
delete _0x1fe1d5[_0x1fe527];

};

}else _0x18efb9['ig']['setAnimation']=function(_0x5ebfbd){
return _0x18efb9['setInterval'](_0x5ebfbd,0x3e8/0x3c);

},_0x18efb9['ig']['clearAnimation']=function(_0xd75f8c){
_0x18efb9['clearInterval'](_0xd75f8c);

};
var _0x35153f=!0x1,_0x19d8b5=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x423808=0x0;
_0x18efb9['ig']['Class']=function(){

};
var _0x233fc6=function(_0x6c9b74){
var _0x3eb9b2=this['prototype'],_0x4e192e={

},_0x153e0c;
for(_0x153e0c in _0x6c9b74)'function'==typeof _0x6c9b74[_0x153e0c]&&'function'==typeof _0x3eb9b2[_0x153e0c]&&_0x19d8b5['test'](_0x6c9b74[_0x153e0c])?(_0x4e192e[_0x153e0c]=_0x3eb9b2[_0x153e0c],_0x3eb9b2[_0x153e0c]=function(_0x5b4872,_0x1a40ee){
return function(){
var _0x2e2d98=this['parent'];
this['parent']=_0x4e192e[_0x5b4872];
var _0x42f105=_0x1a40ee['apply'](this,arguments);
return this['parent']=_0x2e2d98,_0x42f105;

};

}(_0x153e0c,_0x6c9b74[_0x153e0c])):_0x3eb9b2[_0x153e0c]=_0x6c9b74[_0x153e0c];

};
_0x18efb9['ig']['Class']['extend']=function(_0x2a1676){
function _0x12567d(){
if(!_0x35153f){
if(this['staticInstantiate']){
var _0x7e4c1e=this['staticInstantiate']['apply'](this,arguments);
if(_0x7e4c1e)return _0x7e4c1e;

}for(var _0x19efa5 in this)'object'==typeof this[_0x19efa5]&&(this[_0x19efa5]=ig['copy'](this[_0x19efa5]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x166734=this['prototype'];
_0x35153f=!0x0;
var _0x531f20=new this();
_0x35153f=!0x1;
for(var _0xecb069 in _0x2a1676)_0x531f20[_0xecb069]='function'==typeof _0x2a1676[_0xecb069]&&'function'==typeof _0x166734[_0xecb069]&&_0x19d8b5['test'](_0x2a1676[_0xecb069])?function(_0x5e9cc0,_0x1ee6f3){
return function(){
var _0x58edad=this['parent'];
this['parent']=_0x166734[_0x5e9cc0];
var _0x271ed2=_0x1ee6f3['apply'](this,arguments);
return this['parent']=_0x58edad,_0x271ed2;

};

}(_0xecb069,_0x2a1676[_0xecb069]):_0x2a1676[_0xecb069];
return _0x12567d['prototype']=_0x531f20,_0x12567d['prototype']['constructor']=_0x12567d,_0x12567d['extend']=_0x18efb9['ig']['Class']['extend'],_0x12567d['inject']=_0x233fc6,_0x12567d['classId']=_0x531f20['classId']=++_0x423808,_0x12567d;

},_0x18efb9['ImpactMixin']&&ig['merge'](ig,_0x18efb9['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x18726c){
return ig['Image']['cache'][_0x18726c]||null;

},'init':function(_0x58cc31){
this['path']=_0x58cc31,this['load']();

},'load':function(_0x54ac74){
this['loaded']?_0x54ac74&&_0x54ac74(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x54ac74||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0xa17378){
var _0x59be3b=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x5bae70=this['width']*_0xa17378,_0x487284=this['height']*_0xa17378,_0x37a9d1=ig['$new']('canvas');
_0x37a9d1['width']=_0x5bae70,_0x37a9d1['height']=_0x487284;
for(var _0x1d00af=_0x37a9d1['getContext']('2d'),_0x4f54a2=_0x1d00af['getImageData'](0x0,0x0,_0x5bae70,_0x487284),_0x11f2cd=0x0;
_0x11f2cd<_0x487284;
_0x11f2cd++)for(var _0x505c33=0x0;
_0x505c33<_0x5bae70;
_0x505c33++){
var _0x2af8aa=0x4*(Math['floor'](_0x11f2cd/_0xa17378)*this['width']+Math['floor'](_0x505c33/_0xa17378)),_0x4372e4=0x4*(_0x11f2cd*_0x5bae70+_0x505c33);
_0x4f54a2['data'][_0x4372e4]=_0x59be3b['data'][_0x2af8aa],_0x4f54a2['data'][_0x4372e4+0x1]=_0x59be3b['data'][_0x2af8aa+0x1],_0x4f54a2['data'][_0x4372e4+0x2]=_0x59be3b['data'][_0x2af8aa+0x2],_0x4f54a2['data'][_0x4372e4+0x3]=_0x59be3b['data'][_0x2af8aa+0x3];

}_0x1d00af['putImageData'](_0x4f54a2,0x0,0x0),this['data']=_0x37a9d1;

},'draw':function(_0x322ec6,_0x52d23d,_0x46e6cf,_0x4e78da,_0x40e0cb,_0x382321){
if(this['loaded']){
var _0x362868=ig['system']['scale'];
_0x40e0cb=(_0x40e0cb?_0x40e0cb:this['width'])*_0x362868,_0x382321=(_0x382321?_0x382321:this['height'])*_0x362868,ig['system']['context']['drawImage'](this['data'],_0x46e6cf?_0x46e6cf*_0x362868:0x0,_0x4e78da?_0x4e78da*_0x362868:0x0,_0x40e0cb,_0x382321,ig['system']['getDrawPos'](_0x322ec6),ig['system']['getDrawPos'](_0x52d23d),_0x40e0cb,_0x382321),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x5c1ef4,_0x3a8b11,_0x3b4b24,_0x239487,_0x5b9c2f,_0x1b91f4,_0x43a815){
_0x5b9c2f=_0x5b9c2f?_0x5b9c2f:_0x239487;
if(this['loaded']&&!(_0x239487>this['width']||_0x5b9c2f>this['height'])){
var _0x1afcb2=ig['system']['scale'],_0x549ec0=Math['floor'](_0x239487*_0x1afcb2),_0x5232df=Math['floor'](_0x5b9c2f*_0x1afcb2),_0x1f78b8=_0x1b91f4?-0x1:0x1,_0x16541b=_0x43a815?-0x1:0x1;
if(_0x1b91f4||_0x43a815)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1f78b8,_0x16541b);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3b4b24*_0x239487)%this['width']*_0x1afcb2,Math['floor'](_0x3b4b24*_0x239487/this['width'])*_0x5b9c2f*_0x1afcb2,_0x549ec0,_0x5232df,ig['system']['getDrawPos'](_0x5c1ef4)*_0x1f78b8-(_0x1b91f4?_0x549ec0:0x0),ig['system']['getDrawPos'](_0x3a8b11)*_0x16541b-(_0x43a815?_0x5232df:0x0),_0x549ec0,_0x5232df),(_0x1b91f4||_0x43a815)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x743597 in ig['Image']['cache'])ig['Image']['cache'][_0x743597]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1b77a0){
this['_loadMetrics'](this['data']),this['parent'](_0x1b77a0),this['height']-=0x2;

},'widthForString':function(_0x5b6064){
if(-0x1!==_0x5b6064['indexOf']('\x0a')){
_0x5b6064=_0x5b6064['split']('\x0a');
for(var _0x34a7f3=0x0,_0x2d66b7=0x0;
_0x2d66b7<_0x5b6064['length'];
_0x2d66b7++)_0x34a7f3=Math['max'](_0x34a7f3,this['_widthForLine'](_0x5b6064[_0x2d66b7]));
return _0x34a7f3;

}return this['_widthForLine'](_0x5b6064);

},'_widthForLine':function(_0x2c2ce7){
for(var _0x508e80=0x0,_0x494e3e=0x0;
_0x494e3e<_0x2c2ce7['length'];
_0x494e3e++)_0x508e80+=this['widthMap'][_0x2c2ce7['charCodeAt'](_0x494e3e)-this['firstChar']];
return 0x0<_0x2c2ce7['length']&&(_0x508e80+=this['letterSpacing']*(_0x2c2ce7['length']-0x1)),_0x508e80;

},'heightForString':function(_0xdbdbde){
return _0xdbdbde['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x1f1fd9,_0x41f4cf,_0x4ecd30,_0x207b43){
'string'!=typeof _0x1f1fd9&&(_0x1f1fd9=_0x1f1fd9['toString']());
if(-0x1!==_0x1f1fd9['indexOf']('\x0a')){
_0x1f1fd9=_0x1f1fd9['split']('\x0a');
for(var _0xa56de1=this['height']+this['lineSpacing'],_0x1cf9cb=0x0;
_0x1cf9cb<_0x1f1fd9['length'];
_0x1cf9cb++)this['draw'](_0x1f1fd9[_0x1cf9cb],_0x41f4cf,_0x4ecd30+_0x1cf9cb*_0xa56de1,_0x207b43);

}else{
if(_0x207b43==ig['Font']['ALIGN']['RIGHT']||_0x207b43==ig['Font']['ALIGN']['CENTER'])_0x1cf9cb=this['_widthForLine'](_0x1f1fd9),_0x41f4cf-=_0x207b43==ig['Font']['ALIGN']['CENTER']?_0x1cf9cb/0x2:_0x1cf9cb;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x1cf9cb=0x0;
_0x1cf9cb<_0x1f1fd9['length'];
_0x1cf9cb++)_0x207b43=_0x1f1fd9['charCodeAt'](_0x1cf9cb),_0x41f4cf+=this['_drawChar'](_0x207b43-this['firstChar'],_0x41f4cf,_0x4ecd30);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x1f1fd9['length'];

}
},'_drawChar':function(_0xf87244,_0x3b75eb,_0x1099ee){
if(!this['loaded']||0x0>_0xf87244||_0xf87244>=this['indices']['length'])return 0x0;
var _0x189b8e=ig['system']['scale'],_0x499d89=this['widthMap'][_0xf87244]*_0x189b8e,_0x45eff6=this['height']*_0x189b8e;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0xf87244]*_0x189b8e,0x0,_0x499d89,_0x45eff6,ig['system']['getDrawPos'](_0x3b75eb),ig['system']['getDrawPos'](_0x1099ee),_0x499d89,_0x45eff6),this['widthMap'][_0xf87244]+this['letterSpacing'];

},'_loadMetrics':function(_0x24e7b5){
this['widthMap']=[],this['indices']=[];
for(var _0x35386f=ig['getImagePixels'](_0x24e7b5,0x0,_0x24e7b5['height']-0x1,_0x24e7b5['width'],0x1),_0x2b6b78=0x0,_0xbef15a=0x0;
_0xbef15a<_0x24e7b5['width'];
_0xbef15a++){
var _0x3d95ff=0x4*_0xbef15a+0x3;
0x7f<_0x35386f['data'][_0x3d95ff]?_0x2b6b78++:0x80>_0x35386f['data'][_0x3d95ff]&&_0x2b6b78&&(this['widthMap']['push'](_0x2b6b78),this['indices']['push'](_0xbef15a-_0x2b6b78),_0x2b6b78=0x0);

}this['widthMap']['push'](_0x2b6b78),this['indices']['push'](_0xbef15a-_0x2b6b78);

}
}),ig['Font']['ALIGN']={
'LEFT':0x0,'RIGHT':0x1,'CENTER':0x2
};

}),ig['baked']=!0x0,ig['module']('impact.sound')['defines'](function(){
ig['SoundManager']=ig['Class']['extend']({
'clips':{

},'volume':0x1,'format':null,'init':function(){
if(!ig['Sound']['enabled']||!window['Audio'])ig['Sound']['enabled']=!0x1;
else{
for(var _0x3ac787=new Audio(),_0x1fc4f0=0x0;
_0x1fc4f0<ig['Sound']['use']['length'];
_0x1fc4f0++){
var _0x49b136=ig['Sound']['use'][_0x1fc4f0];
if(_0x3ac787['canPlayType'](_0x49b136['mime'])){
this['format']=_0x49b136;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x4d5676=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x22708e=this['audioContext']['createBufferSource']();
_0x22708e['buffer']=_0x4d5676,_0x22708e['connect'](this['audioContext']['destination']),_0x22708e['start'](0x0);

},'load':function(_0x3f6b94,_0x81a6f1,_0x53ab5f){
return _0x81a6f1&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x3f6b94,_0x81a6f1,_0x53ab5f):this['loadHTML5Audio'](_0x3f6b94,_0x81a6f1,_0x53ab5f);

},'loadWebAudio':function(_0x1c4868,_0x393a61,_0x3ad01d){
_0x393a61=ig['prefix']+_0x1c4868['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1c4868])return this['clips'][_0x1c4868];
var _0x5328a0=new ig['Sound']['WebAudioSource']();
this['clips'][_0x1c4868]=_0x5328a0;
var _0x2de954=new XMLHttpRequest();
_0x2de954['open']('GET',_0x393a61,!0x0),_0x2de954['responseType']='arraybuffer';
var _0x1c8a67=this;
return _0x2de954['onload']=function(_0x34db63){
_0x1c8a67['audioContext']['decodeAudioData'](_0x2de954['response'],function(_0x56f0c3){
_0x5328a0['buffer']=_0x56f0c3,_0x3ad01d&&_0x3ad01d(_0x1c4868,!0x0,_0x34db63);

},function(_0x454f32){
_0x3ad01d&&_0x3ad01d(_0x1c4868,!0x1,_0x454f32);

});

},_0x2de954['onerror']=function(_0x1b19be){
_0x3ad01d&&_0x3ad01d(_0x1c4868,!0x1,_0x1b19be);

},_0x2de954['send'](),_0x5328a0;

},'loadHTML5Audio':function(_0x1402d0,_0x2f4416,_0xfa3406){
var _0x1c11c6=ig['prefix']+_0x1402d0['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1402d0]){
if(this['clips'][_0x1402d0]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x1402d0];
if(_0x2f4416&&this['clips'][_0x1402d0]['length']<ig['Sound']['channels'])for(_0x2f4416=this['clips'][_0x1402d0]['length'];
_0x2f4416<ig['Sound']['channels'];
_0x2f4416++){
var _0x556005=new Audio(_0x1c11c6);
_0x556005['load'](),this['clips'][_0x1402d0]['push'](_0x556005);

}return this['clips'][_0x1402d0][0x0];

}var _0x1f3058=new Audio(_0x1c11c6);
_0xfa3406&&(ig['ua']['mobile']?setTimeout(function(){
_0xfa3406(_0x1402d0,!0x0,null);

},0x0):(_0x1f3058['addEventListener']('canplaythrough',function _0x144d66(_0x59f3d1){
_0x1f3058['removeEventListener']('canplaythrough',_0x144d66,!0x1),_0xfa3406(_0x1402d0,!0x0,_0x59f3d1);

},!0x1),_0x1f3058['addEventListener']('error',function(_0x312a11){
_0xfa3406(_0x1402d0,!0x1,_0x312a11);

},!0x1))),_0x1f3058['preload']='auto',_0x1f3058['load'](),this['clips'][_0x1402d0]=[_0x1f3058];
if(_0x2f4416){
for(_0x2f4416=0x1;
_0x2f4416<ig['Sound']['channels'];
_0x2f4416++)_0x556005=new Audio(_0x1c11c6),_0x556005['load'](),this['clips'][_0x1402d0]['push'](_0x556005);

}return _0x1f3058;

},'get':function(_0x1610b6){
if((_0x1610b6=this['clips'][_0x1610b6])&&_0x1610b6 instanceof ig['Sound']['WebAudioSource'])return _0x1610b6;
for(var _0xe1aa15=0x0,_0x2eec34;
_0x2eec34=_0x1610b6[_0xe1aa15++];
)if(_0x2eec34['paused']||_0x2eec34['ended'])return _0x2eec34['ended']&&(_0x2eec34['currentTime']=0x0),_0x2eec34;
return _0x1610b6[0x0]['pause'](),_0x1610b6[0x0]['currentTime']=0x0,_0x1610b6[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0xa41b2,_0x126199){
if(ig['Sound']['enabled']){
var _0xdf8c0c=_0xa41b2 instanceof ig['Sound']?_0xa41b2['path']:_0xa41b2,_0x279435=ig['soundManager']['load'](_0xdf8c0c,!0x1);
if(_0x279435 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0xdf8c0c+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x279435['loop']=this['_loop'],_0x279435['volume']=this['_volume'],_0x279435['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x279435),_0x126199&&(this['namedTracks'][_0x126199]=_0x279435),this['currentTrack']||(this['currentTrack']=_0x279435);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x32b345){
if(_0x32b345&&this['namedTracks'][_0x32b345])_0x32b345=this['namedTracks'][_0x32b345],_0x32b345!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x32b345);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1fcf88){
this['_loop']=_0x1fcf88;
for(var _0x332c3b in this['tracks'])this['tracks'][_0x332c3b]['loop']=_0x1fcf88;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x53f6c2){
this['_volume']=_0x53f6c2['limit'](0x0,0x1);
for(var _0x32b5d1 in this['tracks'])this['tracks'][_0x32b5d1]['volume']=this['_volume'];

},'fadeOut':function(_0xb77b44){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0xb77b44),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x17e6be=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x17e6be?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x17e6be;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x4abd43,_0x206b21){
this['path']=_0x4abd43,this['multiChannel']=!0x1!==_0x206b21,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x2fc487){
this['_loop']=_0x2fc487,this['currentClip']&&(this['currentClip']['loop']=_0x2fc487);

},'load':function(_0x2d5b22){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x2d5b22):ig['addResource'](this):_0x2d5b22&&_0x2d5b22(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['loop']=this['_loop'],this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
}),ig['Sound']['WebAudioSource']=ig['Class']['extend']({
'sources':[],'gain':null,'buffer':null,'_loop':!0x1,'init':function(){
this['gain']=ig['soundManager']['audioContext']['createGain'](),this['gain']['connect'](ig['soundManager']['audioContext']['destination']),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
});

},'play':function(){
if(this['buffer']){
var _0x2ea624=ig['soundManager']['audioContext']['createBufferSource']();
_0x2ea624['buffer']=this['buffer'],_0x2ea624['connect'](this['gain']),_0x2ea624['loop']=this['_loop'];
var _0xa1e3e7=this;
this['sources']['push'](_0x2ea624),_0x2ea624['onended']=function(){
_0xa1e3e7['sources']['erase'](_0x2ea624);

},_0x2ea624['start'](0x0);

}
},'pause':function(){
for(var _0x20c38a=0x0;
_0x20c38a<this['sources']['length'];
_0x20c38a++)try{
this['sources'][_0x20c38a]['stop']();

}catch(_0x3fa021){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4781f3){
this['_loop']=_0x4781f3;
for(var _0xfeec78=0x0;
_0xfeec78<this['sources']['length'];
_0xfeec78++)this['sources'][_0xfeec78]['loop']=_0x4781f3;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x284cfc){
this['gain']['gain']['value']=_0x284cfc;

}
}),ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;
\x20codecs=mp4a.40.2'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;
\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;
\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
},ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']],ig['Sound']['channels']=0x4,ig['Sound']['enabled']=!0x0,ig['normalizeVendorAttribute'](window,'AudioContext'),ig['Sound']['useWebAudio']=!!window['AudioContext'];

}),ig['baked']=!0x0,ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x45bcc6,_0x512439){
this['gameClass']=_0x45bcc6,this['resources']=_0x512439,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x176324=0x0;
_0x176324<this['resources']['length'];
_0x176324++)this['_unloaded']['push'](this['resources'][_0x176324]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x5a5df8=0x0;
_0x5a5df8<this['resources']['length'];
_0x5a5df8++)this['loadResource'](this['resources'][_0x5a5df8]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x3ac29c){
_0x3ac29c['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x4e7843=ig['system']['scale'],_0x265f3d=(0.6*ig['system']['width'])['floor'](),_0x42bfe0=(0.1*ig['system']['height'])['floor'](),_0x176f42=(0.5*ig['system']['width']-_0x265f3d/0x2)['floor'](),_0x3cf3ba=(0.5*ig['system']['height']-_0x42bfe0/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x176f42*_0x4e7843,_0x3cf3ba*_0x4e7843,_0x265f3d*_0x4e7843,_0x42bfe0*_0x4e7843),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x176f42*_0x4e7843+_0x4e7843,_0x3cf3ba*_0x4e7843+_0x4e7843,_0x265f3d*_0x4e7843-_0x4e7843-_0x4e7843,_0x42bfe0*_0x4e7843-_0x4e7843-_0x4e7843),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x176f42*_0x4e7843,_0x3cf3ba*_0x4e7843,_0x265f3d*_0x4e7843*this['_drawStatus'],_0x42bfe0*_0x4e7843);

},'_loadCallback':function(_0x2caf96,_0x4a7d14){
if(_0x4a7d14)this['_unloaded']['erase'](_0x2caf96);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x2caf96;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x221f5c){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x221f5c||0x0;

},'set':function(_0x3fcbb8){
this['target']=_0x3fcbb8||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x484f9d=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x484f9d;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x11c8ee=Date['now']();
ig['Timer']['time']+=Math['min']((_0x11c8ee-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x11c8ee;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x4b15eb,_0x49b0b9,_0x15218b,_0x366bdb,_0x242740){
this['fps']=_0x49b0b9,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x4b15eb),this['resize'](_0x15218b,_0x366bdb,_0x242740),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x249b19,_0x13f54d,_0x5c3805){
this['width']=_0x249b19,this['height']=_0x13f54d,this['scale']=_0x5c3805||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2f47cf){
this['running']?this['newGameClass']=_0x2f47cf:this['setGameNow'](_0x2f47cf);

},'setGameNow':function(_0x5c3d6f){
ig['game']=new _0x5c3d6f(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x8592b4){
if('function'==typeof _0x8592b4['run'])this['delegate']=_0x8592b4,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x4bdc9e){
this['context']['fillStyle']=_0x4bdc9e,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x5965e1){
return Math['round'](_0x5965e1)*this['scale'];

},'SMOOTH':function(_0x36830e){
return Math['round'](_0x36830e*this['scale']);

},'SUBPIXEL':function(_0x4a6fd9){
return _0x4a6fd9*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x56d2b8,_0x27981b){
ig['setVendorAttribute'](_0x27981b,'imageSmoothingEnabled',!0x1),_0x56d2b8['style']['imageRendering']='-moz-crisp-edges',_0x56d2b8['style']['imageRendering']='-o-crisp-edges',_0x56d2b8['style']['imageRendering']='-webkit-optimize-contrast',_0x56d2b8['style']['imageRendering']='crisp-edges',_0x56d2b8['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x347bf6,_0x35eea0){
ig['setVendorAttribute'](_0x35eea0,'imageSmoothingEnabled',!0x0),_0x347bf6['style']['imageRendering']='',_0x347bf6['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH'];

}),ig['baked']=!0x0,ig['module']('impact.input')['defines'](function(){
ig['KEY']={
'MOUSE1':-0x1,'MOUSE2':-0x3,'MWHEEL_UP':-0x4,'MWHEEL_DOWN':-0x5,'BACKSPACE':0x8,'TAB':0x9,'ENTER':0xd,'PAUSE':0x13,'CAPS':0x14,'ESC':0x1b,'SPACE':0x20,'PAGE_UP':0x21,'PAGE_DOWN':0x22,'END':0x23,'HOME':0x24,'LEFT_ARROW':0x25,'UP_ARROW':0x26,'RIGHT_ARROW':0x27,'DOWN_ARROW':0x28,'INSERT':0x2d,'DELETE':0x2e,'_0':0x30,'_1':0x31,'_2':0x32,'_3':0x33,'_4':0x34,'_5':0x35,'_6':0x36,'_7':0x37,'_8':0x38,'_9':0x39,'A':0x41,'B':0x42,'C':0x43,'D':0x44,'E':0x45,'F':0x46,'G':0x47,'H':0x48,'I':0x49,'J':0x4a,'K':0x4b,'L':0x4c,'M':0x4d,'N':0x4e,'O':0x4f,'P':0x50,'Q':0x51,'R':0x52,'S':0x53,'T':0x54,'U':0x55,'V':0x56,'W':0x57,'X':0x58,'Y':0x59,'Z':0x5a,'NUMPAD_0':0x60,'NUMPAD_1':0x61,'NUMPAD_2':0x62,'NUMPAD_3':0x63,'NUMPAD_4':0x64,'NUMPAD_5':0x65,'NUMPAD_6':0x66,'NUMPAD_7':0x67,'NUMPAD_8':0x68,'NUMPAD_9':0x69,'MULTIPLY':0x6a,'ADD':0x6b,'SUBSTRACT':0x6d,'DECIMAL':0x6e,'DIVIDE':0x6f,'F1':0x70,'F2':0x71,'F3':0x72,'F4':0x73,'F5':0x74,'F6':0x75,'F7':0x76,'F8':0x77,'F9':0x78,'F10':0x79,'F11':0x7a,'F12':0x7b,'SHIFT':0x10,'CTRL':0x11,'ALT':0x12,'PLUS':0xbb,'COMMA':0xbc,'MINUS':0xbd,'PERIOD':0xbe
},ig['Input']=ig['Class']['extend']({
'bindings':{

},'actions':{

},'presses':{

},'locks':{

},'delayedKeyup':{

},'isUsingMouse':!0x1,'isUsingKeyboard':!0x1,'isUsingAccelerometer':!0x1,'mouse':{
'x':0x0,'y':0x0
},'accel':{
'x':0x0,'y':0x0,'z':0x0
},'initMouse':function(){
this['isUsingMouse']||(this['isUsingMouse']=!0x0,ig['system']['canvas']['addEventListener']('wheel',this['mousewheel']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchcancel',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none'));

},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||(this['isUsingAccelerometer']=!0x0,window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1));

},'mousewheel':function(_0xeb6723){
var _0x1e6bb6=this['bindings'][0x0>_0xeb6723['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x1e6bb6&&(this['actions'][_0x1e6bb6]=!0x0,this['presses'][_0x1e6bb6]=!0x0,this['delayedKeyup'][_0x1e6bb6]=!0x0,_0xeb6723['stopPropagation'](),_0xeb6723['preventDefault']());

},'mousemove':function(_0x5221db){
var _0x42eb14=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x5d1672={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5d1672=ig['system']['canvas']['getBoundingClientRect']()),_0x5221db=_0x5221db['touches']?_0x5221db['touches'][0x0]:_0x5221db,this['mouse']['x']=(_0x5221db['clientX']-_0x5d1672['left'])/_0x42eb14,this['mouse']['y']=(_0x5221db['clientY']-_0x5d1672['top'])/_0x42eb14;

},'contextmenu':function(_0x3f178d){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x3f178d['stopPropagation'](),_0x3f178d['preventDefault']());

},'keydown':function(_0x183ae0){
var _0x581be0=_0x183ae0['target']['tagName'];
if(!('INPUT'==_0x581be0||'TEXTAREA'==_0x581be0)){
if(_0x581be0='keydown'==_0x183ae0['type']?_0x183ae0['keyCode']:0x2==_0x183ae0['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x581be0&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x183ae0['type']||'mousedown'==_0x183ae0['type'])&&this['mousemove'](_0x183ae0),_0x581be0=this['bindings'][_0x581be0])this['actions'][_0x581be0]=!0x0,this['locks'][_0x581be0]||(this['presses'][_0x581be0]=!0x0,this['locks'][_0x581be0]=!0x0),_0x183ae0['preventDefault']();

}
},'keyup':function(_0x77b33f){
var _0x588093=_0x77b33f['target']['tagName'];
if(!('INPUT'==_0x588093||'TEXTAREA'==_0x588093)){
if(_0x588093=this['bindings']['keyup'==_0x77b33f['type']?_0x77b33f['keyCode']:0x2==_0x77b33f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x588093]=!0x0,_0x77b33f['preventDefault']();

}
},'devicemotion':function(_0x270944){
this['accel']=_0x270944['accelerationIncludingGravity'];

},'bind':function(_0x44a62e,_0x3a1d66){
0x0>_0x44a62e?this['initMouse']():0x0<_0x44a62e&&this['initKeyboard'](),this['bindings'][_0x44a62e]=_0x3a1d66;

},'bindTouch':function(_0x2ab1fa,_0x42fd3a){
var _0x4755fc=ig['$'](_0x2ab1fa),_0x1b6516=this;
_0x4755fc['addEventListener']('touchstart',function(_0x520df0){
_0x1b6516['touchStart'](_0x520df0,_0x42fd3a);

},!0x1),_0x4755fc['addEventListener']('touchend',function(_0x30743c){
_0x1b6516['touchEnd'](_0x30743c,_0x42fd3a);

},!0x1),_0x4755fc['addEventListener']('MSPointerDown',function(_0x5b0f5a){
_0x1b6516['touchStart'](_0x5b0f5a,_0x42fd3a);

},!0x1),_0x4755fc['addEventListener']('MSPointerUp',function(_0x3bad31){
_0x1b6516['touchEnd'](_0x3bad31,_0x42fd3a);

},!0x1);

},'unbind':function(_0x2c9681){
this['delayedKeyup'][this['bindings'][_0x2c9681]]=!0x0,this['bindings'][_0x2c9681]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x43a88b){
return this['actions'][_0x43a88b];

},'pressed':function(_0x468616){
return this['presses'][_0x468616];

},'released':function(_0x1ee011){
return!!this['delayedKeyup'][_0x1ee011];

},'clearPressed':function(){
for(var _0x5b1f28 in this['delayedKeyup'])this['actions'][_0x5b1f28]=!0x1,this['locks'][_0x5b1f28]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x41d6d5,_0xf3b1cf){
return this['actions'][_0xf3b1cf]=!0x0,this['presses'][_0xf3b1cf]=!0x0,_0x41d6d5['stopPropagation'](),_0x41d6d5['preventDefault'](),!0x1;

},'touchEnd':function(_0x5b959e,_0x47772d){
return this['delayedKeyup'][_0x47772d]=!0x0,_0x5b959e['stopPropagation'](),_0x5b959e['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x992ebc,_0x52aeb0,_0x566911,_0x703821,_0x222bd8,_0x48b584,_0x44c15e){
ig['system']=new ig['System'](_0x992ebc,_0x566911,_0x703821,_0x222bd8,_0x48b584||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x44c15e||ig['Loader'])(_0x52aeb0,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x46d053,_0x2b2ac6,_0x4d91bb){
this['width']=_0x2b2ac6,this['height']=_0x4d91bb,this['image']=new ig['Image'](_0x46d053);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x50ad18,_0x46dd4f,_0x1c085c,_0x45a189){
this['sheet']=_0x50ad18,this['pivot']={
'x':_0x50ad18['width']/0x2,'y':_0x50ad18['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x46dd4f,this['sequence']=_0x1c085c,this['stop']=!!_0x45a189,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x3b1cd3){
this['timer']['set'](this['frameTime']*-_0x3b1cd3-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x517f6e=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x517f6e/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x517f6e%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x34be10,_0x362447){
var _0x650961=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x34be10>ig['system']['width']||_0x362447>ig['system']['height']||(0x0>_0x34be10+_0x650961||0x0>_0x362447+_0x650961)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x34be10,_0x362447,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x34be10+this['pivot']['x']),ig['system']['getDrawPos'](_0x362447+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}
});

}),ig['baked']=!0x0,ig['module']('impact.entity')['requires']('impact.animation','impact.impact')['defines'](function(){
ig['Entity']=ig['Class']['extend']({
'id':0x0,'settings':{

},'size':{
'x':0x10,'y':0x10
},'offset':{
'x':0x0,'y':0x0
},'pos':{
'x':0x0,'y':0x0
},'last':{
'x':0x0,'y':0x0
},'vel':{
'x':0x0,'y':0x0
},'accel':{
'x':0x0,'y':0x0
},'friction':{
'x':0x0,'y':0x0
},'maxVel':{
'x':0x64,'y':0x64
},'zIndex':0x0,'gravityFactor':0x1,'standing':!0x1,'bounciness':0x0,'minBounceVelocity':0x28,'anims':{

},'animSheet':null,'currentAnim':null,'health':0xa,'type':0x0,'checkAgainst':0x0,'collides':0x0,'_killed':!0x1,'slopeStanding':{
'min':0x2c['toRad'](),'max':0x88['toRad']()
},'init':function(_0x3815bd,_0x3930f4,_0x2a0087){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x3815bd,this['pos']['y']=this['last']['y']=_0x3930f4,ig['merge'](this,_0x2a0087);

},'reset':function(_0x4d044b,_0x10d1d8,_0x595c23){
var _0x532185=this['constructor']['prototype'];
this['pos']['x']=_0x4d044b,this['pos']['y']=_0x10d1d8,this['last']['x']=_0x4d044b,this['last']['y']=_0x10d1d8,this['vel']['x']=_0x532185['vel']['x'],this['vel']['y']=_0x532185['vel']['y'],this['accel']['x']=_0x532185['accel']['x'],this['accel']['y']=_0x532185['accel']['y'],this['health']=_0x532185['health'],this['_killed']=_0x532185['_killed'],this['standing']=_0x532185['standing'],this['type']=_0x532185['type'],this['checkAgainst']=_0x532185['checkAgainst'],this['collides']=_0x532185['collides'],ig['merge'](this,_0x595c23);

},'addAnim':function(_0x9998eb,_0x508d53,_0x5e552c,_0x11fdf1){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x9998eb+'\x20to.';
return _0x508d53=new ig['Animation'](this['animSheet'],_0x508d53,_0x5e552c,_0x11fdf1),this['anims'][_0x9998eb]=_0x508d53,this['currentAnim']||(this['currentAnim']=_0x508d53),_0x508d53;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x54d3e2=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x54d3e2),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x1a40dc,_0x14cd19,_0x647be6,_0x298ce4){
return _0x14cd19?(_0x1a40dc+_0x14cd19*ig['system']['tick'])['limit'](-_0x298ce4,_0x298ce4):_0x647be6?(_0x14cd19=_0x647be6*ig['system']['tick'],0x0<_0x1a40dc-_0x14cd19?_0x1a40dc-_0x14cd19:0x0>_0x1a40dc+_0x14cd19?_0x1a40dc+_0x14cd19:0x0):_0x1a40dc['limit'](-_0x298ce4,_0x298ce4);

},'handleMovementTrace':function(_0x209b9c){
this['standing']=!0x1,_0x209b9c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x209b9c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x209b9c['collision']['slope']){
var _0x576317=_0x209b9c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x1388cf=this['vel']['x']*_0x576317['nx']+this['vel']['y']*_0x576317['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x576317['nx']*_0x1388cf)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x576317['ny']*_0x1388cf)*this['bounciness'];

}else _0x1388cf=(this['vel']['x']*_0x576317['x']+this['vel']['y']*_0x576317['y'])/(_0x576317['x']*_0x576317['x']+_0x576317['y']*_0x576317['y']),this['vel']['x']=_0x576317['x']*_0x1388cf,this['vel']['y']=_0x576317['y']*_0x1388cf,_0x576317=Math['atan2'](_0x576317['x'],_0x576317['y']),_0x576317>this['slopeStanding']['min']&&_0x576317<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x209b9c['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x2f4036){
this['health']-=_0x2f4036,0x0>=this['health']&&this['kill']();

},'touches':function(_0xdfab3f){
return!(this['pos']['x']>=_0xdfab3f['pos']['x']+_0xdfab3f['size']['x']||this['pos']['x']+this['size']['x']<=_0xdfab3f['pos']['x']||this['pos']['y']>=_0xdfab3f['pos']['y']+_0xdfab3f['size']['y']||this['pos']['y']+this['size']['y']<=_0xdfab3f['pos']['y']);

},'distanceTo':function(_0x31efcf){
var _0x2b1357=this['pos']['x']+this['size']['x']/0x2-(_0x31efcf['pos']['x']+_0x31efcf['size']['x']/0x2);
return _0x31efcf=this['pos']['y']+this['size']['y']/0x2-(_0x31efcf['pos']['y']+_0x31efcf['size']['y']/0x2),Math['sqrt'](_0x2b1357*_0x2b1357+_0x31efcf*_0x31efcf);

},'angleTo':function(_0x544ef0){
return Math['atan2'](_0x544ef0['pos']['y']+_0x544ef0['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x544ef0['pos']['x']+_0x544ef0['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x159a9b,_0xd44845){
_0x159a9b['checkAgainst']&_0xd44845['type']&&_0x159a9b['check'](_0xd44845),_0xd44845['checkAgainst']&_0x159a9b['type']&&_0xd44845['check'](_0x159a9b),_0x159a9b['collides']&&_0xd44845['collides']&&_0x159a9b['collides']+_0xd44845['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x159a9b,_0xd44845);

},ig['Entity']['solveCollision']=function(_0x362893,_0x5c1aa5){
var _0x4e39e3=null;
if(_0x362893['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5c1aa5['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4e39e3=_0x362893;
else{
if(_0x5c1aa5['collides']==ig['Entity']['COLLIDES']['LITE']||_0x362893['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4e39e3=_0x5c1aa5;

}_0x362893['last']['x']+_0x362893['size']['x']>_0x5c1aa5['last']['x']&&_0x362893['last']['x']<_0x5c1aa5['last']['x']+_0x5c1aa5['size']['x']?(_0x362893['last']['y']<_0x5c1aa5['last']['y']?ig['Entity']['seperateOnYAxis'](_0x362893,_0x5c1aa5,_0x4e39e3):ig['Entity']['seperateOnYAxis'](_0x5c1aa5,_0x362893,_0x4e39e3),_0x362893['collideWith'](_0x5c1aa5,'y'),_0x5c1aa5['collideWith'](_0x362893,'y')):_0x362893['last']['y']+_0x362893['size']['y']>_0x5c1aa5['last']['y']&&_0x362893['last']['y']<_0x5c1aa5['last']['y']+_0x5c1aa5['size']['y']&&(_0x362893['last']['x']<_0x5c1aa5['last']['x']?ig['Entity']['seperateOnXAxis'](_0x362893,_0x5c1aa5,_0x4e39e3):ig['Entity']['seperateOnXAxis'](_0x5c1aa5,_0x362893,_0x4e39e3),_0x362893['collideWith'](_0x5c1aa5,'x'),_0x5c1aa5['collideWith'](_0x362893,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x64789b,_0x1681e6,_0x3c8da4){
var _0x3537fe=_0x64789b['pos']['x']+_0x64789b['size']['x']-_0x1681e6['pos']['x'];
_0x3c8da4?(_0x3c8da4['vel']['x']=-_0x3c8da4['vel']['x']*_0x3c8da4['bounciness']+(_0x64789b===_0x3c8da4?_0x1681e6:_0x64789b)['vel']['x'],_0x1681e6=ig['game']['collisionMap']['trace'](_0x3c8da4['pos']['x'],_0x3c8da4['pos']['y'],_0x3c8da4==_0x64789b?-_0x3537fe:_0x3537fe,0x0,_0x3c8da4['size']['x'],_0x3c8da4['size']['y']),_0x3c8da4['pos']['x']=_0x1681e6['pos']['x']):(_0x3c8da4=(_0x64789b['vel']['x']-_0x1681e6['vel']['x'])/0x2,_0x64789b['vel']['x']=-_0x3c8da4,_0x1681e6['vel']['x']=_0x3c8da4,_0x3c8da4=ig['game']['collisionMap']['trace'](_0x64789b['pos']['x'],_0x64789b['pos']['y'],-_0x3537fe/0x2,0x0,_0x64789b['size']['x'],_0x64789b['size']['y']),_0x64789b['pos']['x']=Math['floor'](_0x3c8da4['pos']['x']),_0x64789b=ig['game']['collisionMap']['trace'](_0x1681e6['pos']['x'],_0x1681e6['pos']['y'],_0x3537fe/0x2,0x0,_0x1681e6['size']['x'],_0x1681e6['size']['y']),_0x1681e6['pos']['x']=Math['ceil'](_0x64789b['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x58035f,_0x5dacaf,_0xc9a558){
var _0x48176f=_0x58035f['pos']['y']+_0x58035f['size']['y']-_0x5dacaf['pos']['y'];
if(_0xc9a558){
_0x5dacaf=_0x58035f===_0xc9a558?_0x5dacaf:_0x58035f,_0xc9a558['vel']['y']=-_0xc9a558['vel']['y']*_0xc9a558['bounciness']+_0x5dacaf['vel']['y'];
var _0x1a115f=0x0;
_0xc9a558==_0x58035f&&Math['abs'](_0xc9a558['vel']['y']-_0x5dacaf['vel']['y'])<_0xc9a558['minBounceVelocity']&&(_0xc9a558['standing']=!0x0,_0x1a115f=_0x5dacaf['vel']['x']*ig['system']['tick']),_0x58035f=ig['game']['collisionMap']['trace'](_0xc9a558['pos']['x'],_0xc9a558['pos']['y'],_0x1a115f,_0xc9a558==_0x58035f?-_0x48176f:_0x48176f,_0xc9a558['size']['x'],_0xc9a558['size']['y']),_0xc9a558['pos']['y']=_0x58035f['pos']['y'],_0xc9a558['pos']['x']=_0x58035f['pos']['x'];

}else ig['game']['gravity']&&(_0x5dacaf['standing']||0x0<_0x58035f['vel']['y'])?(_0xc9a558=ig['game']['collisionMap']['trace'](_0x58035f['pos']['x'],_0x58035f['pos']['y'],0x0,-(_0x58035f['pos']['y']+_0x58035f['size']['y']-_0x5dacaf['pos']['y']),_0x58035f['size']['x'],_0x58035f['size']['y']),_0x58035f['pos']['y']=_0xc9a558['pos']['y'],0x0<_0x58035f['bounciness']&&_0x58035f['vel']['y']>_0x58035f['minBounceVelocity']?_0x58035f['vel']['y']*=-_0x58035f['bounciness']:(_0x58035f['standing']=!0x0,_0x58035f['vel']['y']=0x0)):(_0xc9a558=(_0x58035f['vel']['y']-_0x5dacaf['vel']['y'])/0x2,_0x58035f['vel']['y']=-_0xc9a558,_0x5dacaf['vel']['y']=_0xc9a558,_0x1a115f=_0x5dacaf['vel']['x']*ig['system']['tick'],_0xc9a558=ig['game']['collisionMap']['trace'](_0x58035f['pos']['x'],_0x58035f['pos']['y'],_0x1a115f,-_0x48176f/0x2,_0x58035f['size']['x'],_0x58035f['size']['y']),_0x58035f['pos']['y']=_0xc9a558['pos']['y'],_0x58035f=ig['game']['collisionMap']['trace'](_0x5dacaf['pos']['x'],_0x5dacaf['pos']['y'],0x0,_0x48176f/0x2,_0x5dacaf['size']['x'],_0x5dacaf['size']['y']),_0x5dacaf['pos']['y']=_0x58035f['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x23d945,_0x99232c){
this['tilesize']=_0x23d945,this['data']=_0x99232c,this['height']=_0x99232c['length'],this['width']=_0x99232c[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x39bdbb,_0x3aabc1){
var _0x2ec21a=Math['floor'](_0x39bdbb/this['tilesize']),_0x4377a3=Math['floor'](_0x3aabc1/this['tilesize']);
return 0x0<=_0x2ec21a&&_0x2ec21a<this['width']&&0x0<=_0x4377a3&&_0x4377a3<this['height']?this['data'][_0x4377a3][_0x2ec21a]:0x0;

},'setTile':function(_0x29e192,_0x2b6d0f,_0x5af968){
_0x29e192=Math['floor'](_0x29e192/this['tilesize']),_0x2b6d0f=Math['floor'](_0x2b6d0f/this['tilesize']),0x0<=_0x29e192&&_0x29e192<this['width']&&0x0<=_0x2b6d0f&&_0x2b6d0f<this['height']&&(this['data'][_0x2b6d0f][_0x29e192]=_0x5af968);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x124260,_0x3d2009,_0x46073f){
this['parent'](_0x124260,_0x3d2009),this['tiledef']=_0x46073f||ig['CollisionMap']['defaultTileDef'];
for(var _0x386931 in this['tiledef'])_0x386931|0x0>this['lastSlope']&&(this['lastSlope']=_0x386931|0x0);

},'trace':function(_0x2c0fe2,_0xf91b36,_0x5303b6,_0x4f59d9,_0x1e2b0b,_0x230546){
var _0xc97d1={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x2c0fe2,'y':_0xf91b36
},'tile':{
'x':0x0,'y':0x0
}
},_0x42455a=Math['ceil']((Math['max'](Math['abs'](_0x5303b6),Math['abs'](_0x4f59d9))+0.1)/this['tilesize']);
if(0x1<_0x42455a){
for(var _0x4a6a1d=_0x5303b6/_0x42455a,_0x5e9b6c=_0x4f59d9/_0x42455a,_0x320381=0x0;
_0x320381<_0x42455a&&(_0x4a6a1d||_0x5e9b6c)&&!(this['_traceStep'](_0xc97d1,_0x2c0fe2,_0xf91b36,_0x4a6a1d,_0x5e9b6c,_0x1e2b0b,_0x230546,_0x5303b6,_0x4f59d9,_0x320381),_0x2c0fe2=_0xc97d1['pos']['x'],_0xf91b36=_0xc97d1['pos']['y'],_0xc97d1['collision']['x']&&(_0x5303b6=_0x4a6a1d=0x0),_0xc97d1['collision']['y']&&(_0x4f59d9=_0x5e9b6c=0x0),_0xc97d1['collision']['slope']);
_0x320381++);

}else this['_traceStep'](_0xc97d1,_0x2c0fe2,_0xf91b36,_0x5303b6,_0x4f59d9,_0x1e2b0b,_0x230546,_0x5303b6,_0x4f59d9,0x0);
return _0xc97d1;

},'_traceStep':function(_0xe09130,_0x54d0f2,_0x5392b8,_0x251a92,_0x29ef81,_0x168edd,_0x3f0f4b,_0x28d5fa,_0x3cbd72,_0x5abaf8){
_0xe09130['pos']['x']+=_0x251a92,_0xe09130['pos']['y']+=_0x29ef81;
var _0x10169b=0x0;
if(_0x251a92){
var _0x214edc=0x0<_0x251a92?_0x168edd:0x0,_0x286c53=0x0>_0x251a92?this['tilesize']:0x0,_0x10169b=Math['max'](Math['floor'](_0x5392b8/this['tilesize']),0x0),_0x44d24c=Math['min'](Math['ceil']((_0x5392b8+_0x3f0f4b)/this['tilesize']),this['height']);
_0x251a92=Math['floor']((_0xe09130['pos']['x']+_0x214edc)/this['tilesize']);
var _0x29af76=Math['floor']((_0x54d0f2+_0x214edc)/this['tilesize']);
if(0x0<_0x5abaf8||_0x251a92==_0x29af76||0x0>_0x29af76||_0x29af76>=this['width'])_0x29af76=-0x1;
if(0x0<=_0x251a92&&_0x251a92<this['width']){
for(var _0x588c3f=_0x10169b;
_0x588c3f<_0x44d24c&&!(-0x1!=_0x29af76&&(_0x10169b=this['data'][_0x588c3f][_0x29af76],0x1<_0x10169b&&_0x10169b<=this['lastSlope']&&this['_checkTileDef'](_0xe09130,_0x10169b,_0x54d0f2,_0x5392b8,_0x28d5fa,_0x3cbd72,_0x168edd,_0x3f0f4b,_0x29af76,_0x588c3f)));
_0x588c3f++)if(_0x10169b=this['data'][_0x588c3f][_0x251a92],0x1==_0x10169b||_0x10169b>this['lastSlope']||0x1<_0x10169b&&this['_checkTileDef'](_0xe09130,_0x10169b,_0x54d0f2,_0x5392b8,_0x28d5fa,_0x3cbd72,_0x168edd,_0x3f0f4b,_0x251a92,_0x588c3f)){
if(0x1<_0x10169b&&_0x10169b<=this['lastSlope']&&_0xe09130['collision']['slope'])break;
_0xe09130['collision']['x']=!0x0,_0xe09130['tile']['x']=_0x10169b,_0x54d0f2=_0xe09130['pos']['x']=_0x251a92*this['tilesize']-_0x214edc+_0x286c53,_0x28d5fa=0x0;
break;

}
}
}if(_0x29ef81){
_0x214edc=0x0<_0x29ef81?_0x3f0f4b:0x0,_0x29ef81=0x0>_0x29ef81?this['tilesize']:0x0,_0x10169b=Math['max'](Math['floor'](_0xe09130['pos']['x']/this['tilesize']),0x0),_0x286c53=Math['min'](Math['ceil']((_0xe09130['pos']['x']+_0x168edd)/this['tilesize']),this['width']),_0x588c3f=Math['floor']((_0xe09130['pos']['y']+_0x214edc)/this['tilesize']),_0x44d24c=Math['floor']((_0x5392b8+_0x214edc)/this['tilesize']);
if(0x0<_0x5abaf8||_0x588c3f==_0x44d24c||0x0>_0x44d24c||_0x44d24c>=this['height'])_0x44d24c=-0x1;
if(0x0<=_0x588c3f&&_0x588c3f<this['height']){
for(_0x251a92=_0x10169b;
_0x251a92<_0x286c53&&!(-0x1!=_0x44d24c&&(_0x10169b=this['data'][_0x44d24c][_0x251a92],0x1<_0x10169b&&_0x10169b<=this['lastSlope']&&this['_checkTileDef'](_0xe09130,_0x10169b,_0x54d0f2,_0x5392b8,_0x28d5fa,_0x3cbd72,_0x168edd,_0x3f0f4b,_0x251a92,_0x44d24c)));
_0x251a92++)if(_0x10169b=this['data'][_0x588c3f][_0x251a92],0x1==_0x10169b||_0x10169b>this['lastSlope']||0x1<_0x10169b&&this['_checkTileDef'](_0xe09130,_0x10169b,_0x54d0f2,_0x5392b8,_0x28d5fa,_0x3cbd72,_0x168edd,_0x3f0f4b,_0x251a92,_0x588c3f)){
if(0x1<_0x10169b&&_0x10169b<=this['lastSlope']&&_0xe09130['collision']['slope'])break;
_0xe09130['collision']['y']=!0x0,_0xe09130['tile']['y']=_0x10169b,_0xe09130['pos']['y']=_0x588c3f*this['tilesize']-_0x214edc+_0x29ef81;
break;

}
}
}
},'_checkTileDef':function(_0x187e4e,_0x112786,_0x46137b,_0x2e802c,_0x38fc00,_0x23bb06,_0xa98a28,_0x3c5933,_0x362464,_0x1842cc){
var _0x45f587=this['tiledef'][_0x112786];
if(!_0x45f587)return!0x1;
_0x112786=(_0x45f587[0x2]-_0x45f587[0x0])*this['tilesize'];
var _0x1dd4fd=(_0x45f587[0x3]-_0x45f587[0x1])*this['tilesize'],_0x2859b9=_0x45f587[0x4];
_0xa98a28=_0x46137b+_0x38fc00+(0x0>_0x1dd4fd?_0xa98a28:0x0)-(_0x362464+_0x45f587[0x0])*this['tilesize'],_0x3c5933=_0x2e802c+_0x23bb06+(0x0<_0x112786?_0x3c5933:0x0)-(_0x1842cc+_0x45f587[0x1])*this['tilesize'];
if(0x0<_0x112786*_0x3c5933-_0x1dd4fd*_0xa98a28){
if(0x0>_0x38fc00*-_0x1dd4fd+_0x23bb06*_0x112786)return _0x2859b9;
_0x362464=Math['sqrt'](_0x112786*_0x112786+_0x1dd4fd*_0x1dd4fd),_0x1842cc=_0x1dd4fd/_0x362464,_0x362464=-_0x112786/_0x362464;
var _0x16c5d8=_0xa98a28*_0x1842cc+_0x3c5933*_0x362464,_0x45f587=_0x1842cc*_0x16c5d8,_0x16c5d8=_0x362464*_0x16c5d8;
if(_0x45f587*_0x45f587+_0x16c5d8*_0x16c5d8>=_0x38fc00*_0x38fc00+_0x23bb06*_0x23bb06)return _0x2859b9||0.5>_0x112786*(_0x3c5933-_0x23bb06)-_0x1dd4fd*(_0xa98a28-_0x38fc00);
return _0x187e4e['pos']['x']=_0x46137b+_0x38fc00-_0x45f587,_0x187e4e['pos']['y']=_0x2e802c+_0x23bb06-_0x16c5d8,_0x187e4e['collision']['slope']={
'x':_0x112786,'y':_0x1dd4fd,'nx':_0x1842cc,'ny':_0x362464
},!0x0;

}return!0x1;

}
});
var _0x391e44=0x1/0x3,_0x3af588=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x3af588,!0x0],0x6:[0x0,_0x3af588,0x1,_0x391e44,!0x0],0x7:[0x0,_0x391e44,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x3af588,0x1,0x1,0x0,!0x0],0x2b:[_0x391e44,0x1,_0x3af588,0x0,!0x0],0x36:[0x0,0x1,_0x391e44,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x391e44,!0x0],0x1c:[0x0,_0x391e44,0x1,_0x3af588,!0x0],0x1d:[0x0,_0x3af588,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x391e44,0x1,!0x0],0x2c:[_0x391e44,0x0,_0x3af588,0x1,!0x0],0x37:[_0x3af588,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x391e44,0x0,0x0,!0x0],0x11:[0x1,_0x3af588,0x0,_0x391e44,!0x0],0x12:[0x1,0x1,0x0,_0x3af588,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x391e44,0x1,0x0,0x0,!0x0],0x29:[_0x3af588,0x1,_0x391e44,0x0,!0x0],0x34:[0x1,0x1,_0x3af588,0x0,!0x0],0x26:[0x1,_0x3af588,0x0,0x1,!0x0],0x27:[0x1,_0x391e44,0x0,_0x3af588,!0x0],0x28:[0x1,0x0,0x0,_0x391e44,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x3af588,0x1,!0x0],0x2a:[_0x3af588,0x0,_0x391e44,0x1,!0x0],0x35:[_0x391e44,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x564534,_0x3fd623,_0x25140d,_0x543adf){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x564534+_0x25140d,'y':_0x3fd623+_0x543adf
},'tile':{
'x':0x0,'y':0x0
}
};

}
};

}),ig['baked']=!0x0,ig['module']('impact.background-map')['requires']('impact.map','impact.image')['defines'](function(){
ig['BackgroundMap']=ig['Map']['extend']({
'tiles':null,'scroll':{
'x':0x0,'y':0x0
},'distance':0x1,'repeat':!0x1,'tilesetName':'','foreground':!0x1,'enabled':!0x0,'preRender':!0x1,'preRenderedChunks':null,'chunkSize':0x200,'debugChunks':!0x1,'anims':{

},'init':function(_0x31f3c3,_0x51e7a1,_0x1f03a5){
this['parent'](_0x31f3c3,_0x51e7a1),this['setTileset'](_0x1f03a5);

},'setTileset':function(_0x56163b){
this['tilesetName']=_0x56163b instanceof ig['Image']?_0x56163b['path']:_0x56163b,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x2c3404,_0x176b17){
this['scroll']['x']=_0x2c3404/this['distance'],this['scroll']['y']=_0x176b17/this['distance'];

},'preRenderMapToChunks':function(){
var _0x3e4aed=this['width']*this['tilesize']*ig['system']['scale'],_0x58a220=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x3e4aed,_0x58a220),this['chunkSize']);
var _0x38c2ab=Math['ceil'](_0x3e4aed/this['chunkSize']),_0x4e580b=Math['ceil'](_0x58a220/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x490c5a=0x0;
_0x490c5a<_0x4e580b;
_0x490c5a++){
this['preRenderedChunks'][_0x490c5a]=[];
for(var _0x1248e2=0x0;
_0x1248e2<_0x38c2ab;
_0x1248e2++)this['preRenderedChunks'][_0x490c5a][_0x1248e2]=this['preRenderChunk'](_0x1248e2,_0x490c5a,_0x1248e2==_0x38c2ab-0x1?_0x3e4aed-_0x1248e2*this['chunkSize']:this['chunkSize'],_0x490c5a==_0x4e580b-0x1?_0x58a220-_0x490c5a*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1da910,_0x4e368d,_0x298061,_0xea90e4){
var _0x3569d2=_0x298061/this['tilesize']/ ig['system']['scale']+0x1,_0x49b1f2=_0xea90e4/this['tilesize']/ ig['system']['scale']+0x1,_0x11ce30=_0x1da910*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x5a4295=_0x4e368d*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1da910=Math['floor'](_0x1da910*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x113187=Math['floor'](_0x4e368d*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x4e368d=ig['$new']('canvas'),_0x4e368d['width']=_0x298061,_0x4e368d['height']=_0xea90e4,_0x4e368d['retinaResolutionEnabled']=!0x1,_0xea90e4=_0x4e368d['getContext']('2d'),ig['System']['scaleMode'](_0x4e368d,_0xea90e4),_0x298061=ig['system']['context'],ig['system']['context']=_0xea90e4;
for(_0xea90e4=0x0;
_0xea90e4<_0x3569d2;
_0xea90e4++)for(var _0x2d01d8=0x0;
_0x2d01d8<_0x49b1f2;
_0x2d01d8++)if(_0xea90e4+_0x1da910<this['width']&&_0x2d01d8+_0x113187<this['height']){
var _0x493fc0=this['data'][_0x2d01d8+_0x113187][_0xea90e4+_0x1da910];
_0x493fc0&&this['tiles']['drawTile'](_0xea90e4*this['tilesize']-_0x11ce30,_0x2d01d8*this['tilesize']-_0x5a4295,_0x493fc0-0x1,this['tilesize']);

}return ig['system']['context']=_0x298061,_0x3569d2=new Image(),_0x3569d2['src']=_0x4e368d['toDataURL'](),_0x3569d2['width']=_0x4e368d['width'],_0x3569d2['height']=_0x4e368d['height'],_0x3569d2;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5b4a5b=ig['system']['getDrawPos'](this['scroll']['x']),_0x4bd076=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x2c98a7=this['width']*this['tilesize']*ig['system']['scale'],_0x5b4a5b=(_0x5b4a5b%_0x2c98a7+_0x2c98a7)%_0x2c98a7,_0x2c98a7=this['height']*this['tilesize']*ig['system']['scale'],_0x4bd076=(_0x4bd076%_0x2c98a7+_0x2c98a7)%_0x2c98a7;
var _0x2c98a7=Math['max'](Math['floor'](_0x5b4a5b/this['chunkSize']),0x0),_0x198d73=Math['max'](Math['floor'](_0x4bd076/this['chunkSize']),0x0),_0xf17b8a=Math['ceil']((_0x5b4a5b+ig['system']['realWidth'])/this['chunkSize']),_0x823988=Math['ceil']((_0x4bd076+ig['system']['realHeight'])/this['chunkSize']),_0x2deb3e=this['preRenderedChunks'][0x0]['length'],_0x360ce0=this['preRenderedChunks']['length'];
this['repeat']||(_0xf17b8a=Math['min'](_0xf17b8a,_0x2deb3e),_0x823988=Math['min'](_0x823988,_0x360ce0));
for(var _0x1bd6ed=0x0,_0xc6868d=_0x198d73;
_0xc6868d<_0x823988;
_0xc6868d++){
for(var _0x1eaf66=0x0,_0xd18c1b=_0x2c98a7;
_0xd18c1b<_0xf17b8a;
_0xd18c1b++){
var _0xf22a6e=this['preRenderedChunks'][_0xc6868d%_0x360ce0][_0xd18c1b%_0x2deb3e],_0x5dcc7c=-_0x5b4a5b+_0xd18c1b*this['chunkSize']-_0x1eaf66,_0x1e60d1=-_0x4bd076+_0xc6868d*this['chunkSize']-_0x1bd6ed;
ig['system']['context']['drawImage'](_0xf22a6e,_0x5dcc7c,_0x1e60d1),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x5dcc7c,_0x1e60d1,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0xf22a6e['width']<this['chunkSize']&&_0x5dcc7c+_0xf22a6e['width']<ig['system']['realWidth']&&(_0x1eaf66+=this['chunkSize']-_0xf22a6e['width'],_0xc6868d==_0x198d73&&_0xf17b8a++);

}this['repeat']&&_0xf22a6e['height']<this['chunkSize']&&_0x1e60d1+_0xf22a6e['height']<ig['system']['realHeight']&&(_0x1bd6ed+=this['chunkSize']-_0xf22a6e['height'],_0x823988++);

}
},'drawTiled':function(){
for(var _0x31ede5=0x0,_0x34282f=null,_0x4d8ac4=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x5e4257=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2759a5=this['scroll']['x']%this['tilesize'],_0x3d2d23=this['scroll']['y']%this['tilesize'],_0x136ef8=-_0x2759a5-this['tilesize'],_0x2759a5=ig['system']['width']+this['tilesize']-_0x2759a5,_0x3292f1=ig['system']['height']+this['tilesize']-_0x3d2d23,_0x9b02e4=-0x1,_0x3d2d23=-_0x3d2d23-this['tilesize'];
_0x3d2d23<_0x3292f1;
_0x9b02e4++,_0x3d2d23+=this['tilesize']){
var _0x2fa3f8=_0x9b02e4+_0x5e4257;
if(_0x2fa3f8>=this['height']||0x0>_0x2fa3f8){
if(!this['repeat'])continue;
_0x2fa3f8=(_0x2fa3f8%this['height']+this['height'])%this['height'];

}for(var _0x3c6ffb=-0x1,_0x1e23cd=_0x136ef8;
_0x1e23cd<_0x2759a5;
_0x3c6ffb++,_0x1e23cd+=this['tilesize']){
_0x31ede5=_0x3c6ffb+_0x4d8ac4;
if(_0x31ede5>=this['width']||0x0>_0x31ede5){
if(!this['repeat'])continue;
_0x31ede5=(_0x31ede5%this['width']+this['width'])%this['width'];

}if(_0x31ede5=this['data'][_0x2fa3f8][_0x31ede5])(_0x34282f=this['anims'][_0x31ede5-0x1])?_0x34282f['draw'](_0x1e23cd,_0x3d2d23):this['tiles']['drawTile'](_0x1e23cd,_0x3d2d23,_0x31ede5-0x1,this['tilesize']);

}
}
}
});

}),ig['baked']=!0x0,ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
return this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'],ig['game']=this,null;

},'loadLevel':function(_0x2c3706){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x262681=0x0;
_0x262681<_0x2c3706['entities']['length'];
_0x262681++){
var _0xaa53f2=_0x2c3706['entities'][_0x262681];
this['spawnEntity'](_0xaa53f2['type'],_0xaa53f2['x'],_0xaa53f2['y'],_0xaa53f2['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x262681=0x0;
_0x262681<_0x2c3706['layer']['length'];
_0x262681++)if(_0xaa53f2=_0x2c3706['layer'][_0x262681],'collision'==_0xaa53f2['name'])this['collisionMap']=new ig['CollisionMap'](_0xaa53f2['tilesize'],_0xaa53f2['data']);
else{
var _0x3cad43=new ig['BackgroundMap'](_0xaa53f2['tilesize'],_0xaa53f2['data'],_0xaa53f2['tilesetName']);
_0x3cad43['anims']=this['backgroundAnims'][_0xaa53f2['tilesetName']]||{

},_0x3cad43['repeat']=_0xaa53f2['repeat'],_0x3cad43['distance']=_0xaa53f2['distance'],_0x3cad43['foreground']=!!_0xaa53f2['foreground'],_0x3cad43['preRender']=!!_0xaa53f2['preRender'],_0x3cad43['name']=_0xaa53f2['name'],this['backgroundMaps']['push'](_0x3cad43);

}for(_0x262681=0x0;
_0x262681<this['entities']['length'];
_0x262681++)this['entities'][_0x262681]['ready']();

},'loadLevelDeferred':function(_0x24f7af){
this['_levelToLoad']=_0x24f7af;

},'getMapByName':function(_0xe2ef11){
if('collision'==_0xe2ef11)return this['collisionMap'];
for(var _0x1e92e3=0x0;
_0x1e92e3<this['backgroundMaps']['length'];
_0x1e92e3++)if(this['backgroundMaps'][_0x1e92e3]['name']==_0xe2ef11)return this['backgroundMaps'][_0x1e92e3];
return null;

},'getEntityByName':function(_0x2d3753){
return this['namedEntities'][_0x2d3753];

},'getEntitiesByType':function(_0x4167aa){
_0x4167aa='string'===typeof _0x4167aa?ig['global'][_0x4167aa]:_0x4167aa;
for(var _0x3d77b3=[],_0x5b1b6b=0x0;
_0x5b1b6b<this['entities']['length'];
_0x5b1b6b++){
var _0xd1127a=this['entities'][_0x5b1b6b];
_0xd1127a instanceof _0x4167aa&&!_0xd1127a['_killed']&&_0x3d77b3['push'](_0xd1127a);

}return _0x3d77b3;

},'spawnEntity':function(_0x21bc98,_0x51b685,_0xef2bb,_0xbda6c8){
var _0x2b354a='string'===typeof _0x21bc98?ig['global'][_0x21bc98]:_0x21bc98;
if(!_0x2b354a)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x21bc98;
return _0x21bc98=new _0x2b354a(_0x51b685,_0xef2bb,_0xbda6c8||{

}),this['entities']['push'](_0x21bc98),_0x21bc98['name']&&(this['namedEntities'][_0x21bc98['name']]=_0x21bc98),_0x21bc98;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x4c5b6b){
_0x4c5b6b['name']&&delete this['namedEntities'][_0x4c5b6b['name']],_0x4c5b6b['_killed']=!0x0,_0x4c5b6b['type']=ig['Entity']['TYPE']['NONE'],_0x4c5b6b['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x4c5b6b['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x4c5b6b);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x1cc554=0x0;
_0x1cc554<this['_deferredKill']['length'];
_0x1cc554++)this['_deferredKill'][_0x1cc554]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1cc554]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x4185ae in this['backgroundAnims']){
var _0x1cc554=this['backgroundAnims'][_0x4185ae],_0x11ac9b;
for(_0x11ac9b in _0x1cc554)_0x1cc554[_0x11ac9b]['update']();

}
},'updateEntities':function(){
for(var _0x24fe53=0x0;
_0x24fe53<this['entities']['length'];
_0x24fe53++){
var _0x1f553e=this['entities'][_0x24fe53];
_0x1f553e['_killed']||_0x1f553e['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x159cf2;
for(_0x159cf2=0x0;
_0x159cf2<this['backgroundMaps']['length'];
_0x159cf2++){
var _0x1e2ace=this['backgroundMaps'][_0x159cf2];
if(_0x1e2ace['foreground'])break;
_0x1e2ace['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1e2ace['draw']();

}this['drawEntities']();
for(_0x159cf2;
_0x159cf2<this['backgroundMaps']['length'];
_0x159cf2++)_0x1e2ace=this['backgroundMaps'][_0x159cf2],_0x1e2ace['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1e2ace['draw']();

},'drawEntities':function(){
for(var _0x106411=0x0;
_0x106411<this['entities']['length'];
_0x106411++)this['entities'][_0x106411]['draw']();

},'checkEntities':function(){
for(var _0x14c0e7={

},_0x1c886b=0x0;
_0x1c886b<this['entities']['length'];
_0x1c886b++){
var _0x3967be=this['entities'][_0x1c886b];
if(!(_0x3967be['type']==ig['Entity']['TYPE']['NONE']&&_0x3967be['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3967be['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x2447d4={

},_0x9ad0f6=Math['floor'](_0x3967be['pos']['y']/this['cellSize']),_0x1c3d8f=Math['floor']((_0x3967be['pos']['x']+_0x3967be['size']['x'])/this['cellSize'])+0x1,_0x4492d9=Math['floor']((_0x3967be['pos']['y']+_0x3967be['size']['y'])/this['cellSize'])+0x1,_0x2b1b22=Math['floor'](_0x3967be['pos']['x']/this['cellSize']);
_0x2b1b22<_0x1c3d8f;
_0x2b1b22++)for(var _0x2bf44f=_0x9ad0f6;
_0x2bf44f<_0x4492d9;
_0x2bf44f++)if(_0x14c0e7[_0x2b1b22]){
if(_0x14c0e7[_0x2b1b22][_0x2bf44f]){
for(var _0x12eaac=_0x14c0e7[_0x2b1b22][_0x2bf44f],_0x3e55fa=0x0;
_0x3e55fa<_0x12eaac['length'];
_0x3e55fa++)_0x3967be['touches'](_0x12eaac[_0x3e55fa])&&!_0x2447d4[_0x12eaac[_0x3e55fa]['id']]&&(_0x2447d4[_0x12eaac[_0x3e55fa]['id']]=!0x0,ig['Entity']['checkPair'](_0x3967be,_0x12eaac[_0x3e55fa]));
_0x12eaac['push'](_0x3967be);

}else _0x14c0e7[_0x2b1b22][_0x2bf44f]=[_0x3967be];

}else _0x14c0e7[_0x2b1b22]={

},_0x14c0e7[_0x2b1b22][_0x2bf44f]=[_0x3967be];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0xed8dd4,_0x1de4bb){
return _0xed8dd4['zIndex']-_0x1de4bb['zIndex'];

},'POS_X':function(_0x130dbf,_0x44f8e1){
return _0x130dbf['pos']['x']+_0x130dbf['size']['x']-(_0x44f8e1['pos']['x']+_0x44f8e1['size']['x']);

},'POS_Y':function(_0x49672b,_0x1b98de){
return _0x49672b['pos']['y']+_0x49672b['size']['y']-(_0x1b98de['pos']['y']+_0x1b98de['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x31b8c9){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=ig['packer']['isImageLoadedForPath'](this['path']),_0x31b8c9&&_0x31b8c9(this['path'],!0x0)):this['parent'](_0x31b8c9);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x6638f6){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x6638f6);

},'draw':function(_0x229b40,_0x39612e,_0x443b2b,_0x291e6f,_0xd5b166,_0x5987be,_0x3c94d7,_0x25c2a4){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0xd5b166=_0xd5b166?_0xd5b166:this['width'],_0x5987be=_0x5987be?_0x5987be:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x443b2b?_0x443b2b:0x0)+this['frameData']['frame']['x'],(_0x291e6f?_0x291e6f:0x0)+this['frameData']['frame']['y'],_0xd5b166,_0x5987be,ig['system']['getDrawPos'](_0x229b40),ig['system']['getDrawPos'](_0x39612e),_0x3c94d7?_0x3c94d7:_0xd5b166,_0x25c2a4?_0x25c2a4:_0x5987be);

}else _0xd5b166=_0xd5b166?_0xd5b166:this['width'],_0x5987be=_0x5987be?_0x5987be:this['height'],ig['system']['context']['drawImage'](this['data'],_0x443b2b?_0x443b2b:0x0,_0x291e6f?_0x291e6f:0x0,_0xd5b166,_0x5987be,ig['system']['getDrawPos'](_0x229b40),ig['system']['getDrawPos'](_0x39612e),_0x3c94d7?_0x3c94d7:_0xd5b166,_0x25c2a4?_0x25c2a4:_0x5987be);
ig['Image']['drawCount']++;

},'drawImage':function(_0x3b2879,_0x5d09ad,_0x1938bf,_0x30e817,_0x4d319f,_0x5271ee,_0x3b3a7f,_0x4d4648){
_0x3b2879=_0x3b2879?_0x3b2879:0x0,_0x5d09ad=_0x5d09ad?_0x5d09ad:0x0,0x2>=arguments['length']?this['draw'](_0x3b2879,_0x5d09ad):0x4>=arguments['length']?(_0x1938bf=_0x1938bf?_0x1938bf:this['width'],_0x30e817=_0x30e817?_0x30e817:this['height'],this['draw'](_0x3b2879,_0x5d09ad,0x0,0x0,this['width'],this['height'],_0x1938bf,_0x30e817)):(_0x1938bf=_0x1938bf?_0x1938bf:this['width'],_0x30e817=_0x30e817?_0x30e817:this['height'],_0x3b3a7f=_0x3b3a7f?_0x3b3a7f:this['width'],_0x4d4648=_0x4d4648?_0x4d4648:this['height'],this['draw'](_0x4d319f?_0x4d319f:0x0,_0x5271ee?_0x5271ee:0x0,_0x3b2879,_0x5d09ad,_0x1938bf,_0x30e817,_0x3b3a7f,_0x4d4648));

},'drawCtx':function(_0x5d2e49,_0x27bc66,_0x3c1447,_0x1a40ea,_0x1afa80,_0x1a9c51,_0x15bf2f,_0xbe1ca7,_0x198c5e){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x1a9c51=_0x1a9c51?_0x1a9c51:this['width'],_0x15bf2f=_0x15bf2f?_0x15bf2f:this['height'],_0x5d2e49['drawImage'](this['atlasImage'],(_0x1a40ea?_0x1a40ea:0x0)+this['frameData']['frame']['x'],(_0x1afa80?_0x1afa80:0x0)+this['frameData']['frame']['y'],_0x1a9c51,_0x15bf2f,ig['system']['getDrawPos'](_0x27bc66),ig['system']['getDrawPos'](_0x3c1447),_0xbe1ca7?_0xbe1ca7:_0x1a9c51,_0x198c5e?_0x198c5e:_0x15bf2f);

}else _0x1a9c51=_0x1a9c51?_0x1a9c51:this['width'],_0x15bf2f=_0x15bf2f?_0x15bf2f:this['height'],_0x5d2e49['drawImage'](this['data'],_0x1a40ea?_0x1a40ea:0x0,_0x1afa80?_0x1afa80:0x0,_0x1a9c51,_0x15bf2f,ig['system']['getDrawPos'](_0x27bc66),ig['system']['getDrawPos'](_0x3c1447),_0xbe1ca7?_0xbe1ca7:_0x1a9c51,_0x198c5e?_0x198c5e:_0x15bf2f);
ig['Image']['drawCount']++;

},'drawImageCtx':function(_0x3c0680,_0x20ee6d,_0x40b175,_0x22f39a,_0x41e15b,_0x4ddb47,_0x46aec6,_0x1feb15,_0x1465e1){
_0x20ee6d=_0x20ee6d?_0x20ee6d:0x0,_0x40b175=_0x40b175?_0x40b175:0x0,0x2>=arguments['length']?this['drawCtx'](_0x3c0680,_0x20ee6d,_0x40b175):0x5>=arguments['length']?(_0x22f39a=_0x22f39a?_0x22f39a:this['width'],_0x41e15b=_0x41e15b?_0x41e15b:this['height'],this['drawCtx'](_0x3c0680,_0x20ee6d,_0x40b175,0x0,0x0,this['width'],this['height'],_0x22f39a,_0x41e15b)):(_0x22f39a=_0x22f39a?_0x22f39a:this['width'],_0x41e15b=_0x41e15b?_0x41e15b:this['height'],_0x1feb15=_0x1feb15?_0x1feb15:this['width'],_0x1465e1=_0x1465e1?_0x1465e1:this['height'],this['drawCtx'](_0x3c0680,_0x4ddb47?_0x4ddb47:0x0,_0x46aec6?_0x46aec6:0x0,_0x20ee6d,_0x40b175,_0x22f39a,_0x41e15b,_0x1feb15,_0x1465e1));

},'drawTile':function(_0x1e1d28,_0xc1747f,_0x286c27,_0x128b92,_0x4afeab,_0x410747,_0x4a9ced){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x4afeab=_0x4afeab?_0x4afeab:_0x128b92;
var _0x299460=Math['floor'](_0x128b92),_0x149dca=Math['floor'](_0x4afeab),_0x2a4702=_0x410747?-0x1:0x1,_0x1bf6ff=_0x4a9ced?-0x1:0x1;
if(_0x410747||_0x4a9ced)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x2a4702,_0x1bf6ff);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x286c27*_0x128b92)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x286c27*_0x128b92/this['width'])*_0x4afeab+this['frameData']['frame']['y'],_0x299460,_0x149dca,ig['system']['getDrawPos'](_0x1e1d28)*_0x2a4702-(_0x410747?_0x299460:0x0),ig['system']['getDrawPos'](_0xc1747f)*_0x1bf6ff-(_0x4a9ced?_0x149dca:0x0),_0x299460,_0x149dca),(_0x410747||_0x4a9ced)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x1e1d28,_0xc1747f,_0x286c27,_0x128b92,_0x4afeab,_0x410747,_0x4a9ced);

},'drawTileTint':function(_0x1d3553,_0x4ca481,_0x1b1448,_0xedaf2c,_0x2d03a1,_0x5acebe,_0x1ec2fc,_0x5c3289){
if(_0x1d3553=this['getTintedImageCanvas'](_0x1d3553)){
if(_0x5acebe=_0x5acebe?_0x5acebe:_0x2d03a1,this['loaded']&&!(_0x2d03a1>this['width']||_0x5acebe>this['height'])){
var _0x33e399=ig['system']['scale'],_0x87bdcd=Math['floor'](_0x2d03a1*_0x33e399),_0x2cc803=Math['floor'](_0x5acebe*_0x33e399),_0x55e614=_0x1ec2fc?-0x1:0x1,_0x2992cb=_0x5c3289?-0x1:0x1;
if(_0x1ec2fc||_0x5c3289)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x55e614,_0x2992cb);
ig['system']['context']['drawImage'](_0x1d3553,Math['floor'](_0xedaf2c*_0x2d03a1)%this['width']*_0x33e399,Math['floor'](_0xedaf2c*_0x2d03a1/this['width'])*_0x5acebe*_0x33e399,_0x87bdcd,_0x2cc803,ig['system']['getDrawPos'](_0x4ca481)*_0x55e614-(_0x1ec2fc?_0x87bdcd:0x0),ig['system']['getDrawPos'](_0x1b1448)*_0x2992cb-(_0x5c3289?_0x2cc803:0x0),_0x87bdcd,_0x2cc803),(_0x1ec2fc||_0x5c3289)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0x24326d,_0x3c505f,_0x48e00c,_0x19b10b,_0x1c53de,_0x11db70,_0x1a4c47,_0x326941,_0x36ee8d){
if(_0x24326d=this['getTintedImageCanvas'](_0x24326d))_0x11db70=_0x11db70?_0x11db70:this['width'],_0x1a4c47=_0x1a4c47?_0x1a4c47:this['height'],ig['system']['context']['drawImage'](_0x24326d,_0x19b10b?_0x19b10b:0x0,_0x1c53de?_0x1c53de:0x0,_0x11db70,_0x1a4c47,ig['system']['getDrawPos'](_0x3c505f),ig['system']['getDrawPos'](_0x48e00c),_0x326941?_0x326941:_0x11db70,_0x36ee8d?_0x36ee8d:_0x1a4c47),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x425f95){
if(!this['tintCache'][_0x425f95]){
if(ig['packer']['isImageInAtlas'](this['path'])&&!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
var _0x898d92=ig['$new']('canvas');
_0x898d92['width']=this['width'],_0x898d92['height']=this['height'],this['atlasImage']?_0x898d92['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x898d92['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x261a05=_0x898d92['getContext']('2d'),_0x14fbe1=_0x261a05['getImageData'](0x0,0x0,this['width'],this['height']),_0xf1ab76=_0x14fbe1['data'],_0x20ff88,_0x8a4752=_0xf1ab76['length'],_0x456282,_0xdf98ab,_0x10803a,_0x1cd1ea,_0x37010c=parseInt(_0x425f95['substr'](0x1,0x2),0x10)/0xff,_0x107ed9=parseInt(_0x425f95['substr'](0x3,0x2),0x10)/0xff,_0x464fb5=parseInt(_0x425f95['substr'](0x5,0x2),0x10)/0xff,_0x547839=0x0;
_0x547839<_0x8a4752;
_0x547839+=0x4)_0x20ff88=_0xf1ab76[_0x547839+0x3]/0xff,_0x1cd1ea=_0x20ff88+0x1-0x1*_0x20ff88,_0x456282=_0xf1ab76[_0x547839]/0xff*_0x20ff88,_0xdf98ab=_0xf1ab76[_0x547839+0x1]/0xff*_0x20ff88,_0x10803a=_0xf1ab76[_0x547839+0x2]/0xff*_0x20ff88,_0x1cd1ea=0xff/_0x1cd1ea,_0xf1ab76[_0x547839]=(_0x456282*_0x37010c+_0x37010c*(0x1-_0x20ff88))*_0x1cd1ea,_0xf1ab76[_0x547839+0x1]=(_0xdf98ab*_0x107ed9+_0x107ed9*(0x1-_0x20ff88))*_0x1cd1ea,_0xf1ab76[_0x547839+0x2]=(_0x10803a*_0x464fb5+_0x464fb5*(0x1-_0x20ff88))*_0x1cd1ea;
_0x261a05['putImageData'](_0x14fbe1,0x0,0x0),this['tintCache'][_0x425f95]=_0x898d92;

}return this['tintCache'][_0x425f95];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x1a229f,_0x2c0fd5){
if(this['tint']){
var _0x30fc31=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x1a229f>ig['system']['width']||_0x2c0fd5>ig['system']['height']||(0x0>_0x1a229f+_0x30fc31||0x0>_0x2c0fd5+_0x30fc31)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x1a229f,_0x2c0fd5,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x1a229f+this['pivot']['x']),ig['system']['getDrawPos'](_0x2c0fd5+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x1a229f,_0x2c0fd5);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0xb67acc){
this['path']=_0xb67acc;

},'load':function(_0x477997){
this['loadCallback']=_0x477997||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,ig['packer']['refreshImageLoadedStatus'](),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0x3dc532){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.1.6\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0x3dc532;
for(_0x3dc532=0x0;
_0x3dc532<packerplugin['textures']['length'];
_0x3dc532++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.1.6\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0x3dc532();

},'loadAllJson':function(){
for(var _0x13507d=0x0;
_0x13507d<ig['packer']['textureExistStatus']['length'];
_0x13507d++)0x1==ig['packer']['textureExistStatus'][_0x13507d]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x13507d]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x13507d]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x58fcd6=0x0;
_0x58fcd6<ig['packer']['textureJson']['length'];
_0x58fcd6++){
var _0x21d918=ig['packer']['textureJson'][_0x58fcd6],_0x3e0abb;
for(_0x3e0abb in _0x21d918['frames'])ig['packer']['pathMap'][_0x3e0abb]={
'path':_0x3e0abb,'textureIndex':_0x58fcd6
};
_0x21d918='media/graphics/packed/'+packerplugin['textures'][_0x58fcd6]+'.png',0x0<=packerplugin['textures'][_0x58fcd6]['indexOf']('big-jpg')&&(_0x21d918='media/graphics/packed/'+packerplugin['textures'][_0x58fcd6]+'.jpg'),_0x21d918=new ig['AtlasImage'](_0x21d918),ig['packer']['textureAtlas'][_0x58fcd6]=_0x21d918,ig['addResource'](_0x21d918);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x4da768){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x4da768)?!0x0:!0x1;

},'refreshImageLoadedStatus':function(){
for(var _0x5c815e in ig['Image']['cache'])if(Object['hasOwnProperty']['call'](ig['Image']['cache'],_0x5c815e)){
var _0x4fe9f8=ig['Image']['cache'][_0x5c815e];
ig['packer']['isImageInAtlas'](_0x4fe9f8['path'])&&(_0x4fe9f8['loaded']=ig['packer']['isImageLoadedForPath'](_0x4fe9f8['path']));

}
},'isImageLoadedForPath':function(_0x498494){
return ig['packer']['textureAtlas'][ig['packer']['pathMap'][_0x498494]['textureIndex']]['loaded']?!0x0:!0x1;

},'getAtlasImage':function(_0x2c0100){
return _0x2c0100=ig['packer']['pathMap'][_0x2c0100]['textureIndex'],!ig['packer']['textureAtlas'][_0x2c0100]['loaded']?null:ig['packer']['textureAtlas'][_0x2c0100]['data'];

},'getFrameData':function(_0x2469b3){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x2469b3]['textureIndex']]['frames'][_0x2469b3];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x33d4b6=0x1,_0x1b3b1c={

};
window['ig']['setAnimation']=function(_0x5a0762,_0x469cfa){
var _0x5aacc6=_0x33d4b6++;
_0x1b3b1c[_0x5aacc6]=!0x0;
var _0x302f06=0x3e8/0x3c,_0x951a86=0x3c,_0x46f52b=0x0,_0x434756=0x0,_0x2987c6=0x0,_0x328a7b=0x0,_0xf58916=function(){
_0x1b3b1c[_0x5aacc6]&&(timestamp=Date['now'](),_0x434756=_0x46f52b,_0x46f52b=timestamp,_0x328a7b=_0x46f52b-_0x434756,_0x951a86=0.8*_0x951a86+0.2*(0x3e8/_0x328a7b),0x3c<_0x951a86&&0x3f<=_0x951a86?(_0x2987c6=Math['min'](Math['max'](0x2*_0x302f06+_0x434756-timestamp,0x0),_0x302f06),setTimeout(function(){
window['requestAnimationFrame'](_0xf58916,_0x469cfa);

},_0x2987c6),_0x5a0762(timestamp)):(window['requestAnimationFrame'](_0xf58916,_0x469cfa),_0x5a0762()));

};
return window['requestAnimationFrame'](_0xf58916,_0x469cfa),_0x5aacc6;

},window['ig']['clearAnimation']=function(_0x433e47){
delete _0x1b3b1c[_0x433e47];

};

}else window['ig']['setAnimation']=function(_0xecb7fe){
return window['setInterval'](_0xecb7fe,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x24865d){
window['clearInterval'](_0x24865d);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x5c75d0=Date['now'](),_0x4a8332=(_0x5c75d0-ig['Timer']['_last'])/0x3e8;
0x0>_0x4a8332&&(_0x4a8332=0x0),ig['Timer']['time']+=Math['min'](_0x4a8332,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x5c75d0;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x5c526e,_0x162cee){
_0x162cee['imageSmoothingEnabled']=_0x162cee['msImageSmoothingEnabled']=_0x162cee['mozImageSmoothingEnabled']=_0x162cee['oImageSmoothingEnabled']=!0x1,_0x5c526e['style']['imageRendering']='-moz-crisp-edges',_0x5c526e['style']['imageRendering']='-o-crisp-edges',_0x5c526e['style']['imageRendering']='-webkit-optimize-contrast',_0x5c526e['style']['imageRendering']='crisp-edges',_0x5c526e['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1abc43,_0x17aba9){
_0x17aba9['imageSmoothingEnabled']=_0x17aba9['msImageSmoothingEnabled']=_0x17aba9['oImageSmoothingEnabled']=!0x0,_0x1abc43['style']['imageRendering']='',_0x1abc43['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x558519=!0x1;
try{
_0x558519=window['self']!==window['top'],!0x1===_0x558519&&(_0x558519=0x0<window['frames']['length']);

}catch(_0x144a79){
_0x558519=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x525875){
var _0x4d71b8=_0x525875['target']['tagName'];
if(!('INPUT'==_0x4d71b8||'TEXTAREA'==_0x4d71b8)){
if(_0x4d71b8='keydown'==_0x525875['type']?_0x525875['keyCode']:0x2==_0x525875['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x558519&&0x0>_0x4d71b8&&window['focus'](),('touchstart'==_0x525875['type']||'mousedown'==_0x525875['type'])&&this['mousemove'](_0x525875),_0x4d71b8=this['bindings'][_0x4d71b8])this['actions'][_0x4d71b8]=!0x0,this['locks'][_0x4d71b8]||(this['presses'][_0x4d71b8]=!0x0,this['locks'][_0x4d71b8]=!0x0),_0x525875['stopPropagation'](),_0x525875['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0xc8d199){
this['parent'](_0xc8d199);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x34b05b){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x387e74){
this['parent'](_0x387e74);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x518c88){

}
},'clearState':function(_0x1e0e08){
this['actions'][_0x1e0e08]=!0x1;

},'clearAllState':function(){
for(var _0x3f7142 in this['actions'])this['clearState'](_0x3f7142);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x52879b,_0x200bba){
this['x']=_0x52879b||0x0,this['y']=_0x200bba||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x347b03){
return typeof _0x347b03===this['valType']&&(this['y']=_0x347b03),this['y'];

},'col':function(_0x355832){
return typeof _0x355832===this['valType']&&(this['x']=_0x355832),this['x'];

},'add':function(_0x468af9){
return _0x468af9 instanceof Vector2?(this['x']+=_0x468af9['x'],this['y']+=_0x468af9['y']):(this['x']+=_0x468af9,this['y']+=_0x468af9),this;

},'sub':function(_0x11568c){
return _0x11568c instanceof Vector2?(this['x']-=_0x11568c['x'],this['y']-=_0x11568c['y']):(this['x']-=_0x11568c,this['y']-=_0x11568c),this;

},'mul':function(_0x4d2007){
return _0x4d2007 instanceof Vector2?(this['x']*=_0x4d2007['x'],this['y']*=_0x4d2007['y']):(this['x']*=_0x4d2007,this['y']*=_0x4d2007),this;

},'div':function(_0x53e3ae){
return _0x53e3ae instanceof Vector2?(0x0!=_0x53e3ae['x']&&(this['x']/=_0x53e3ae['x']),0x0!=_0x53e3ae['y']&&(this['y']/=_0x53e3ae['y'])):0x0!=_0x53e3ae&&(this['x']/=_0x53e3ae,this['y']/=_0x53e3ae),this;

},'equals':function(_0x5a0bb2){
return this['x']==_0x5a0bb2['x']&&this['y']==_0x5a0bb2['y'];

},'dot':function(_0x267fab){
return this['x']*_0x267fab['x']+this['y']*_0x267fab['y'];

},'cross':function(_0x34d44e){
return this['x']*_0x34d44e['y']-this['y']*_0x34d44e['x'];

},'length':function(){
return Math['sqrt'](this['dot'](this));

},'norm':function(){
return this['divide'](this['length']());

},'min':function(){
return Math['min'](this['x'],this['y']);

},'max':function(){
return Math['max'](this['x'],this['y']);

},'toAngles':function(){
return-Math['atan2'](-this['y'],this['x']);

},'angleTo':function(_0x3c1250){
return Math['acos'](this['dot'](_0x3c1250)/(this['length']()*_0x3c1250['length']()));

},'toArray':function(_0x51403e){
return[this['x'],this['y']]['slice'](0x0,_0x51403e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x191a18,_0xf6f493){
return this['x']=_0x191a18,this['y']=_0xf6f493,this;

},'unit':function(){
var _0x32b5b6=this['length']();
if(0x0<_0x32b5b6)return new Vector2(this['x']/_0x32b5b6,this['y']/_0x32b5b6);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x184b62=this['x'];
return this['x']=-this['y'],this['y']=_0x184b62,this;

},'turnLeft':function(){
var _0x776683=this['x'];
return this['x']=this['y'],this['y']=-_0x776683,this;

},'rotate':function(_0x415d5c){
var _0x102795=this['clone']();
return this['x']=_0x102795['x']*Math['cos'](_0x415d5c)-_0x102795['y']*Math['sin'](_0x415d5c),this['y']=_0x102795['x']*Math['sin'](_0x415d5c)+_0x102795['y']*Math['cos'](_0x415d5c),this;

}
},Vector2['negative']=function(_0x5c0bc6){
return new Vector2(-_0x5c0bc6['x'],-_0x5c0bc6['y']);

},Vector2['add']=function(_0x2e214f,_0xcfaf4a){
return _0xcfaf4a instanceof Vector2?new Vector2(_0x2e214f['x']+_0xcfaf4a['x'],_0x2e214f['y']+_0xcfaf4a['y']):new Vector2(_0x2e214f['x']+v,_0x2e214f['y']+v);

},Vector2['subtract']=function(_0x1dc09c,_0x21eb7e){
return _0x21eb7e instanceof Vector2?new Vector2(_0x1dc09c['x']-_0x21eb7e['x'],_0x1dc09c['y']-_0x21eb7e['y']):new Vector2(_0x1dc09c['x']-v,_0x1dc09c['y']-v);

},Vector2['multiply']=function(_0x589001,_0x5f11ea){
return _0x5f11ea instanceof Vector2?new Vector2(_0x589001['x']*_0x5f11ea['x'],_0x589001['y']*_0x5f11ea['y']):new Vector2(_0x589001['x']*v,_0x589001['y']*v);

},Vector2['divide']=function(_0x3b038c,_0x523210){
return _0x523210 instanceof Vector2?new Vector2(_0x3b038c['x']/_0x523210['x'],_0x3b038c['y']/_0x523210['y']):new Vector2(_0x3b038c['x']/v,_0x3b038c['y']/v);

},Vector2['equals']=function(_0x356d29,_0x32e2cb){
return _0x356d29['x']==_0x32e2cb['x']&&_0x356d29['y']==_0x32e2cb['y'];

},Vector2['dot']=function(_0x1cdad8,_0x20ba68){
return _0x1cdad8['x']*_0x20ba68['x']+_0x1cdad8['y']*_0x20ba68['y'];

},Vector2['cross']=function(_0x527400,_0x4a244f){
return _0x527400['x']*_0x4a244f['y']-_0x527400['y']*_0x4a244f['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5d3358,_0x850ad4,_0x3325cf,_0x19a4d){
this['r']=_0x5d3358||0x0,this['g']=_0x850ad4||0x0,this['b']=_0x3325cf||0x0,this['a']=_0x19a4d||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x36cd67=this['r']['toString'](0x10),_0x10cfa8=this['g']['toString'](0x10),_0x25a776=this['b']['toString'](0x10);
0x2>_0x36cd67['length'];
)_0x36cd67='0'+_0x36cd67;
for(;
0x2>_0x10cfa8['length'];
)_0x10cfa8='0'+_0x10cfa8;
for(;
0x2>_0x25a776['length'];
)_0x25a776='0'+_0x25a776;
return'#'+_0x36cd67+_0x10cfa8+_0x25a776;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
},{
'name':'rajdhani','source':'media/fonts/rajdhani-semibold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x13fa58=document['createElement']('style');
_0x13fa58['type']='text/css';
for(var _0x1f8407='',_0x134e8c=0x0;
_0x134e8c<this['fonts']['length'];
_0x134e8c++)var _0x2b26f7=this['fonts'][_0x134e8c],_0x1f8407=_0x1f8407+('@font-face\x20{
font-family:\x20\x27'+_0x2b26f7['name']+'\x27;
src:\x20url(\x27'+_0x2b26f7['source']+'.eot\x27);
src:\x20url(\x27'+_0x2b26f7['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x2b26f7['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x2b26f7['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x2b26f7['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x2b26f7['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x13fa58['appendChild'](document['createTextNode'](_0x1f8407)),document['head']['appendChild'](_0x13fa58);

}
},'isValid':function(){
for(var _0x2a649d=0x0;
_0x2a649d<this['fonts']['length'];
_0x2a649d++)if(!this['_isValidName'](this['fonts'][_0x2a649d]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4f80fa){
return-0x1==_0x4f80fa['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x1ff826,_0x24926e){
this['onload']=_0x1ff826,this['onerror']=_0x24926e;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x502498=[],_0x20b552=0x0;
_0x20b552<this['fontInfo']['fonts']['length'];
_0x20b552++){
var _0x4a2347=new FontFaceObserver(this['fontInfo']['fonts'][_0x20b552]['name']);
_0x502498['push'](_0x4a2347['load']());

}Promise['all'](_0x502498)['then'](this['onload'])['catch'](this['onerror']);

}
}),ig['Loader']['inject']({
'parentLoad':!0x1,'load':function(){
this['parentLoad']=this['parent'],new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this))['load']();

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(){
console['error']('Font\x20is\x20not\x20loaded'),this['parentLoad']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'version':'1.1.2','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x5b77d9,_0x2f6119,_0x52532b,_0x3b282e){
if(this['JQUERYAVAILABLE'])_0x5b77d9['on'](_0x2f6119,_0x52532b);
else _0x5b77d9['addEventListener'](_0x2f6119,_0x52532b,_0x3b282e);

},'create':function(_0x47c244){
return this['JQUERYAVAILABLE']?$('<'+_0x47c244+'>'):ig['$new'](_0x47c244);

},'getElementByClass':function(_0x26107d){
return this['JQUERYAVAILABLE']?$('.'+_0x26107d):document['getElementsByClassName'](_0x26107d);

},'getElementById':function(_0x55a287){
return this['JQUERYAVAILABLE']?0x0<$(_0x55a287)['length']?$(_0x55a287):null:ig['$'](_0x55a287);

},'appendChild':function(_0x59f496,_0x12b384){
this['JQUERYAVAILABLE']?_0x59f496['append'](_0x12b384):_0x59f496['appendChild'](_0x12b384);

},'appendToBody':function(_0xdc5631){
this['JQUERYAVAILABLE']?$('body')['append'](_0xdc5631):document['body']['appendChild'](_0xdc5631);

},'appendToHead':function(_0x867bb){
this['JQUERYAVAILABLE']?$('head')['append'](_0x867bb):document['head']['appendChild'](_0x867bb);

},'removeChild':function(_0x5f414a,_0x340db8){
this['JQUERYAVAILABLE']?_0x5f414a['remove'](_0x340db8):_0x5f414a['removeChild'](_0x340db8);

},'removeFromBody':function(_0x244cfc){
this['JQUERYAVAILABLE']?$(_0x244cfc)['remove']():document['body']['removeChild'](_0x244cfc);

},'removeFromHead':function(_0x152489){
this['JQUERYAVAILABLE']?$(_0x152489)['remove']():document['head']['removeChild'](_0x152489);

},'text':function(_0x317f48,_0xa56722){
this['JQUERYAVAILABLE']?_0x317f48['text'](_0xa56722):_0x317f48['innerText']=_0xa56722;

},'val':function(_0x371782,_0x255a00){
this['JQUERYAVAILABLE']?_0x371782['val'](_0x255a00):_0x371782['value']=_0x255a00;

},'getVal':function(_0x70a10e){
return this['JQUERYAVAILABLE']?_0x70a10e['val']():_0x70a10e['value'];

},'getAttr':function(_0x48f8c3,_0x43dd15){
return this['JQUERYAVAILABLE']?_0x48f8c3['attr'](_0x43dd15):_0x48f8c3['getAttribute'](_0x43dd15);

},'getText':function(_0x3dd86b){
return this['JQUERYAVAILABLE']?_0x3dd86b['text']():_0x3dd86b['innerText'];

},'html':function(_0x4d70cf,_0x2f9c9f){
this['JQUERYAVAILABLE']?_0x4d70cf['html'](_0x2f9c9f):_0x4d70cf['innerHTML']=_0x2f9c9f;

},'resize':function(_0x7cd78f,_0x155c5d,_0x396b02){
if(this['JQUERYAVAILABLE'])_0x7cd78f['width'](_0x155c5d['toFixed'](0x2)),_0x7cd78f['height'](_0x396b02['toFixed'](0x2));
else{
var _0x5e1dc4=_0x7cd78f['style']['visibility'];
_0x155c5d='width:'+_0x155c5d['toFixed'](0x2)+'px;
\x20height:'+_0x396b02['toFixed'](0x2)+'px;
',this['attr'](_0x7cd78f,'style',_0x155c5d),_0x7cd78f['style']['visibility']=_0x5e1dc4;

}
},'resizeOffsetLeft':function(_0x2ea98d,_0x4c9e83,_0x108c9e,_0x4f39db){
if(this['JQUERYAVAILABLE'])_0x2ea98d['width'](_0x4c9e83['toFixed'](0x2)),_0x2ea98d['height'](_0x108c9e['toFixed'](0x2)),_0x2ea98d['css']('left',_0x4f39db);
else{
var _0x5baee5=_0x2ea98d['style']['visibility'];
_0x4c9e83='width:'+_0x4c9e83['toFixed'](0x2)+'px;
\x20height:'+_0x108c9e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x4f39db['toFixed'](0x2)+'px;
',this['attr'](_0x2ea98d,'style',_0x4c9e83),_0x2ea98d['style']['visibility']=_0x5baee5;

}
},'resizeOffset':function(_0xac54db,_0x252109,_0x2481e9,_0x59ebc2,_0x47c296){
if(this['JQUERYAVAILABLE'])_0xac54db['width'](_0x252109['toFixed'](0x2)),_0xac54db['height'](_0x2481e9['toFixed'](0x2)),_0xac54db['css']('left',_0x59ebc2),_0xac54db['css']('top',_0x47c296);
else{
var _0x1495a9=_0xac54db['style']['visibility'];
_0x252109='width:'+_0x252109['toFixed'](0x2)+'px;
\x20height:'+_0x2481e9['toFixed'](0x2)+'px;
\x20left:\x20'+_0x59ebc2['toFixed'](0x2)+'px;
\x20top:\x20'+_0x47c296['toFixed'](0x2)+'px;
',this['attr'](_0xac54db,'style',_0x252109),_0xac54db['style']['visibility']=_0x1495a9;

}
},'css':function(_0x5036bd,_0x450bea){
if(this['JQUERYAVAILABLE'])_0x5036bd['css'](_0x450bea);
else{
var _0x923379='',_0x3f703e;
for(_0x3f703e in _0x450bea)_0x923379+=_0x3f703e+':'+_0x450bea[_0x3f703e]+';
';
this['attr'](_0x5036bd,'style',_0x923379);

}
},'getOffsets':function(_0x996c3e){
return this['JQUERYAVAILABLE']?(_0x996c3e=_0x996c3e['offset'](),{
'left':_0x996c3e['left'],'top':_0x996c3e['top']
}):{
'left':_0x996c3e['offsetLeft'],'top':_0x996c3e['offsetTop']
};

},'attr':function(_0x28ea5c,_0x4004f3,_0x2a949f){
if('undefined'===typeof _0x2a949f)return this['JQUERYAVAILABLE']?_0x28ea5c['attr'](_0x4004f3):_0x28ea5c['getAttribute'](_0x4004f3);
this['JQUERYAVAILABLE']?_0x28ea5c['attr'](_0x4004f3,_0x2a949f):_0x28ea5c['setAttribute'](_0x4004f3,_0x2a949f);

},'show':function(_0x4eb432){
_0x4eb432&&'undefined'!==typeof _0x4eb432&&(this['JQUERYAVAILABLE']?(_0x4eb432['show'](),_0x4eb432['css']('visibility','visible')):_0x4eb432&&(_0x4eb432['style']?_0x4eb432['style']['visibility']='visible':_0x4eb432[0x0]&&(_0x4eb432[0x0]['style']['visibility']='visible')));

},'hide':function(_0x25b740){
_0x25b740&&'undefined'!==typeof _0x25b740&&(this['JQUERYAVAILABLE']?(_0x25b740['hide'](),_0x25b740['css']('visibility','hidden')):_0x25b740&&(_0x25b740['style']?_0x25b740['style']['visibility']='hidden':_0x25b740[0x0]&&(_0x25b740[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0xa04de5){
for(var _0x2d6f38=window['location']['search']['substring'](0x1)['split']('&'),_0x2e0f25=0x0;
_0x2e0f25<_0x2d6f38['length'];
_0x2e0f25++){
var _0x21627a=_0x2d6f38[_0x2e0f25]['match'](/([^=]+?)=(.+)/);
if(_0x21627a&&decodeURIComponent(_0x21627a[0x1])==_0xa04de5)return decodeURIComponent(_0x21627a[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x32b5d7=this['getQueryVariable']('device');
if(_0x32b5d7)switch(_0x32b5d7){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xc0a926=this['getQueryVariable']('force-rotate');
if(_0xc0a926)switch(_0xc0a926){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x24dfcb,_0x203304){
this['JQUERYAVAILABLE']?_0x24dfcb['css']('zIndex',_0x203304):_0x24dfcb&&(_0x24dfcb['style']?_0x24dfcb['style']['zIndex']=_0x203304:_0x24dfcb[0x0]&&(_0x24dfcb[0x0]['style']['zIndex']=_0x203304));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x438,0x438)
},'windowSize':new Vector2(window['innerWidth'],window['innerHeight']),'scaleRatioMultiplier':new Vector2(0x1,0x1),'sizeRatio':new Vector2(0x1,0x1),'scale':0x1,'domHandler':null,'dynamicClickableEntityDivs':{

},'coreDivsToResize':['#canvas','#play','#orientate'],'adsToResize':{
'MobileAdInGamePreroll':{
'box-width':_SETTINGS['Ad']['Mobile']['Preroll']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['Preroll']['Height']+0x14
},'MobileAdInGameEnd':{
'box-width':_SETTINGS['Ad']['Mobile']['End']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['End']['Height']+0x14
},'MobileAdInGamePreroll2':{
'box-width':_SETTINGS['Ad']['Mobile']['Preroll']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['Preroll']['Height']+0x14
},'MobileAdInGameEnd2':{
'box-width':_SETTINGS['Ad']['Mobile']['End']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['End']['Height']+0x14
},'MobileAdInGamePreroll3':{
'box-width':_SETTINGS['Ad']['Mobile']['Preroll']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['Preroll']['Height']+0x14
},'MobileAdInGameEnd3':{
'box-width':_SETTINGS['Ad']['Mobile']['End']['Width']+0x2,'box-height':_SETTINGS['Ad']['Mobile']['End']['Height']+0x14
}
},'init':function(_0x1d1aa3){
this['domHandler']=_0x1d1aa3;
if('undefined'===typeof _0x1d1aa3)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0xafd81a=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0xafd81a['x'],this['mobile']['actualSize']['y']/_0xafd81a['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5e8344=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5e8344=_0x5e8344['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0xafd81a['x']*_0x5e8344,this['mobile']['actualSize']['y']=_0xafd81a['y']*_0x5e8344,this['scaleRatioMultiplier']['x']=_0x5e8344,this['scaleRatioMultiplier']['y']=_0x5e8344;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0xafd81a=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0xafd81a['x'],this['desktop']['actualSize']['y']/_0xafd81a['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5e8344=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5e8344=_0x5e8344['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0xafd81a['x']*_0x5e8344,this['desktop']['actualSize']['y']=_0xafd81a['y']*_0x5e8344,this['scaleRatioMultiplier']['x']=_0x5e8344,this['scaleRatioMultiplier']['y']=_0x5e8344);

},'resizeLayers':function(){
for(var _0x2a4dc6=0x0;
_0x2a4dc6<this['coreDivsToResize']['length'];
_0x2a4dc6++){
var _0xed92f8=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x2a4dc6]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x23045b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x1d710f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x23045b&&(_0x23045b=0x0),0x0>_0x1d710f&&(_0x1d710f=0x0),ig['domHandler']['resizeOffset'](_0xed92f8,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x23045b,_0x1d710f);
var _0x4bbcca=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0xed92f8,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x4bbcca=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x23045b=Math['min'](_0x4bbcca['x'],_0x4bbcca['y']),_0x4bbcca=this['mobile']['actualResolution']['y']*_0x23045b,_0x4bba21=this['mobile']['actualResolution']['x']*_0x23045b,_0x23045b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x4bbcca/0x2),_0x1d710f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4bba21/0x2);
0x0>_0x23045b&&(_0x23045b=0x0),0x0>_0x1d710f&&(_0x1d710f=0x0),ig['domHandler']['resizeOffset'](_0xed92f8,Math['floor'](_0x4bbcca),Math['floor'](_0x4bba21),_0x23045b,_0x1d710f);

}
}
}else ig['domHandler']['resize'](_0xed92f8,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0xed92f8,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x23045b=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x1d710f=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x23045b&&(_0x23045b=0x0),0x0>_0x1d710f&&(_0x1d710f=0x0),ig['domHandler']['resizeOffset'](_0xed92f8,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x23045b,_0x1d710f));

}for(var _0x403bc0 in this['adsToResize'])_0x2a4dc6=ig['domHandler']['getElementById']('#'+_0x403bc0),_0xed92f8=ig['domHandler']['getElementById']('#'+_0x403bc0+'-Box'),_0x4bbcca=(window['innerWidth']-this['adsToResize'][_0x403bc0]['box-width'])/0x2+'px',_0x23045b=(window['innerHeight']-this['adsToResize'][_0x403bc0]['box-height'])/0x2+'px',_0x2a4dc6&&ig['domHandler']['css'](_0x2a4dc6,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xed92f8&&ig['domHandler']['css'](_0xed92f8,{
'left':_0x4bbcca,'top':_0x23045b
});
_0x2a4dc6=ig['domHandler']['getElementById']('#canvas'),_0xed92f8=ig['domHandler']['getOffsets'](_0x2a4dc6),_0x2a4dc6=_0xed92f8['left'],_0xed92f8=_0xed92f8['top'],_0x4bbcca=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x403bc0 in this['dynamicClickableEntityDivs']){
_0x23045b=ig['domHandler']['getElementById']('#'+_0x403bc0);
if(ig['ua']['mobile']){
var _0x4bba21=this['dynamicClickableEntityDivs'][_0x403bc0]['entity_pos_x'],_0x154bbf=this['dynamicClickableEntityDivs'][_0x403bc0]['entity_pos_y'],_0x18ad91=this['dynamicClickableEntityDivs'][_0x403bc0]['width'],_0x1d710f=this['dynamicClickableEntityDivs'][_0x403bc0]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x4bba21=Math['floor'](_0x2a4dc6+_0x4bba21*this['scaleRatioMultiplier']['x'])+'px',_0x154bbf=Math['floor'](_0xed92f8+_0x154bbf*this['scaleRatioMultiplier']['y'])+'px',_0x18ad91=Math['floor'](_0x18ad91*this['scaleRatioMultiplier']['x'])+'px',_0x1d710f=Math['floor'](_0x1d710f*this['scaleRatioMultiplier']['y'])+'px'):(_0x4bba21=Math['floor'](_0x4bba21*this['sizeRatio']['x'])+'px',_0x154bbf=Math['floor'](_0x154bbf*this['sizeRatio']['y'])+'px',_0x18ad91=Math['floor'](_0x18ad91*this['sizeRatio']['x'])+'px',_0x1d710f=Math['floor'](_0x1d710f*this['sizeRatio']['y'])+'px');

}else _0x4bba21=this['dynamicClickableEntityDivs'][_0x403bc0]['entity_pos_x'],_0x154bbf=this['dynamicClickableEntityDivs'][_0x403bc0]['entity_pos_y'],_0x18ad91=this['dynamicClickableEntityDivs'][_0x403bc0]['width'],_0x1d710f=this['dynamicClickableEntityDivs'][_0x403bc0]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x4bba21=Math['floor'](_0x4bba21*this['sizeRatio']['x'])+'px',_0x154bbf=Math['floor'](_0x154bbf*this['sizeRatio']['y'])+'px',_0x18ad91=Math['floor'](_0x18ad91*this['sizeRatio']['x'])+'px',_0x1d710f=Math['floor'](_0x1d710f*this['sizeRatio']['y'])+'px'):(_0x4bba21=Math['floor'](_0x2a4dc6+_0x4bba21*this['scaleRatioMultiplier']['x'])+'px',_0x154bbf=Math['floor'](_0xed92f8+_0x154bbf*this['scaleRatioMultiplier']['y'])+'px',_0x18ad91=Math['floor'](_0x18ad91*this['scaleRatioMultiplier']['x'])+'px',_0x1d710f=Math['floor'](_0x1d710f*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x23045b,{
'float':'left','position':'absolute','left':_0x4bba21,'top':_0x154bbf,'width':_0x18ad91,'height':_0x1d710f,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x403bc0]['font-size']&&ig['domHandler']['css'](_0x23045b,{
'font-size':this['dynamicClickableEntityDivs'][_0x403bc0]['font-size']*_0x4bbcca+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x3dabd4=!0x1,_0x3dabd4=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x1d34de=this['domHandler']['getElementById']('#orientate'),_0x2422ae=this['domHandler']['getElementById']('#game');
_0x3dabd4?(this['domHandler']['show'](_0x1d34de),this['domHandler']['hide'](_0x2422ae)):(this['domHandler']['show'](_0x2422ae),this['domHandler']['hide'](_0x1d34de));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x2b75ab in this['adsToResize']){
var _0x310a34=ig['domHandler']['getElementById']('#'+_0x2b75ab),_0x216161=ig['domHandler']['getElementById']('#'+_0x2b75ab+'-Box'),_0x1fbc06=(window['innerWidth']-this['adsToResize'][_0x2b75ab]['box-width'])/0x2+'px',_0x1acf8a=(window['innerHeight']-this['adsToResize'][_0x2b75ab]['box-height'])/0x2+'px';
_0x310a34&&ig['domHandler']['css'](_0x310a34,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x216161&&ig['domHandler']['css'](_0x216161,{
'left':_0x1fbc06,'top':_0x1acf8a
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x7732a0){
return _0x7732a0['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x1944b1){
return _0x1944b1['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0xef05a3){
return _0xef05a3['preventDefault'](),!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient'](),window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64)),null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']),this['orientationInterval']=null,window['clearTimeout'](this['orientationTimeout']),this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x28f622){
window['scrollTo'](0x0,0x1),_0x28f622['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x430fbd=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x3c0ac7='ontouchstart'in document['documentElement'];
if(_0x430fbd&&_0x3c0ac7){
var _0x12bddf=_0x430fbd=!0x1,_0x1d65c1=0x0,_0x58c68f=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x430fbd=!0x0);

}catch(_0x99958){

}try{
if(_0x430fbd)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x1b6f85){

}_0x430fbd=document['head']||document['body'],_0x3c0ac7=document['createElement']('style'),_0x3c0ac7['type']='text/css',_0x3c0ac7['styleSheet']?_0x3c0ac7['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x3c0ac7['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x430fbd['appendChild'](_0x3c0ac7);
try{
addEventListener('test',null,{
get 'passive'(){
_0x12bddf=!0x0;

}
});

}catch(_0x246b1e){

}document['addEventListener']('touchstart',function(_0x539d0d){
0x1===_0x539d0d['touches']['length']&&(_0x1d65c1=_0x539d0d['touches'][0x0]['clientY'],_0x58c68f=0x0===window['pageYOffset']);

},!!_0x12bddf&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x3ff54c){
var _0x224b26;
if(_0x224b26=_0x58c68f){
_0x58c68f=!0x1,_0x224b26=_0x3ff54c['touches'][0x0]['clientY'];
var _0x564093=_0x224b26-_0x1d65c1;
_0x224b26=(_0x1d65c1=_0x224b26,0x0<_0x564093);

}if(_0x224b26)return _0x3ff54c['preventDefault']();

},!!_0x12bddf&&{
'passive':!0x1
});

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.api-handler')['defines'](function(){
ig['ApiHandler']=ig['Class']['extend']({
'apiAvailable':{
'MJSPreroll':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS&&_SETTINGS['Ad']['Mobile']['Preroll']['Enabled']&&MobileAdInGamePreroll['Initialize']();

},'MJSHeader':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS['Ad']['Mobile']['Header']['Enabled']&&MobileAdInGameHeader['Initialize']();

},'MJSFooter':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS['Ad']['Mobile']['Footer']['Enabled']&&MobileAdInGameFooter['Initialize']();

},'MJSEnd':function(){
ig['ua']['mobile']&&ig['domHandler']['JQUERYAVAILABLE']&&_SETTINGS['Ad']['Mobile']['End']['Enabled']&&MobileAdInGameEnd['Initialize']();

}
},'run':function(_0x43af62,_0x4e4643){
if(this['apiAvailable'][_0x43af62])this['apiAvailable'][_0x43af62](_0x4e4643);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3838ae){
this['debug']&&console['log']('play\x20sound\x20',_0x3838ae);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x3b30cd){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x3b30cd?this['stayMuteFlag']=!0x0:_0x3b30cd&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x5cbd37){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x5cbd37?this['stayMuteFlag']=!0x1:_0x5cbd37&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1383ba,_0x8273e1){
this['parent'](_0x1383ba,_0x8273e1);
for(var _0x156bc9 in _0x1383ba)this['soundList'][_0x156bc9]=_0x156bc9,ig['music']['add'](_0x1383ba[_0x156bc9]['path']+'.*',_0x156bc9);
_0x8273e1&&_0x8273e1['loop']&&(ig['music']['loop']=_0x8273e1['loop']);

},'play':function(_0x462a2e){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x462a2e?ig['music']['play'](_0x462a2e):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x3af167){
console['log']('impactmusic:',_0x3af167),ig['music']['volume']=0x0>_0x3af167?0x0:isNaN(_0x3af167)?0x1:0x1<_0x3af167?0x1:_0x3af167;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x47be15){
this['parent'](_0x47be15),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x2d226c){
this['parent'](_0x2d226c),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x559079,_0x381cd5){
this['parent'](_0x559079,_0x381cd5);
for(var _0x36a85b in _0x559079){
var _0x3a1ffa=new ig['Sound'](_0x559079[_0x36a85b]['path']+'.*');
this['soundList'][_0x36a85b]=_0x3a1ffa;

}
},'play':function(_0x1e25ed){
this['stayMuteFlag']||('object'===typeof _0x1e25ed?(console['log'](_0x1e25ed+'\x20exists'),_0x1e25ed['play']()):'string'===typeof _0x1e25ed&&this['soundList'][_0x1e25ed]['play']());

},'stop':function(_0xf99b2){
this['parent'](_0xf99b2),_0xf99b2['stop']();

},'volume':function(_0x3f617b){
ig['soundManager']['volume']=0x0>_0x3f617b?0x0:isNaN(_0x3f617b)?0x1:0x1<_0x3f617b?0x1:_0x3f617b;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x17ca0e){
this['parent'](_0x17ca0e),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x3d7ddc){
this['parent'](_0x3d7ddc),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x22ac02,_0x244c5f){
this['parent'](_0x22ac02,_0x244c5f);
for(var _0x3c9418 in _0x22ac02){
var _0x4cfb8c=_0x22ac02[_0x3c9418]['path'],_0x4cfb8c=new Howl({
'src':[_0x4cfb8c+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4cfb8c+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':_0x22ac02[_0x3c9418]['loop']||!0x1
});
this['soundList'][_0x3c9418]=_0x4cfb8c;

}
},'play':function(_0x2726c3){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x2726c3?_0x2726c3['play']():'string'===typeof _0x2726c3&&this['soundList'][_0x2726c3]['play']());

},'stop':function(_0x9299d8){
this['parent'](_0x9299d8),'object'===typeof _0x9299d8?_0x9299d8['stop']():'string'===typeof _0x9299d8&&this['soundList'][_0x9299d8]['stop']();

},'volume':function(_0x46ba78){
for(var _0x34342f in this['soundList']){
if(0x0>_0x46ba78){
this['soundList'][_0x34342f]['volume'](0x0);
break;

}isNaN(_0x46ba78)?this['soundList'][_0x34342f]['volume'](0x1):0x1<_0x46ba78?this['soundList'][_0x34342f]['volume'](0x1):this['soundList'][_0x34342f]['volume'](_0x46ba78);

}
},'getVolume':function(){
for(var _0x24f46d in this['soundList'])return this['soundList'][_0x24f46d]['volume']();

},'mute':function(_0x2c798c){
this['parent'](_0x2c798c),Howler['mute'](!0x0);

},'unmute':function(_0x58494e){
this['parent'](_0x58494e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0xc1fa50,_0x5599d0){
this['parent'](_0xc1fa50,_0x5599d0);
for(var _0x3fe5ff in _0xc1fa50){
var _0x18bed2=_0xc1fa50[_0x3fe5ff]['path'],_0x18bed2=new Howl({
'src':[_0x18bed2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x18bed2+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x3fe5ff]=_0x18bed2;

}
},'play':function(_0x2598c8){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x2598c8)this['bgmPlaying']=!0x0,_0x2598c8['play']();
else{
if('string'===typeof _0x2598c8)this['bgmPlaying']=!0x0,this['soundList'][_0x2598c8]['play']();
else for(var _0xd807a8 in this['soundList']){
this['soundList'][_0xd807a8]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x2ee6e1){
this['parent'](_0x2ee6e1);
if(this['bgmPlaying']){
for(var _0x495053 in this['soundList'])this['soundList'][_0x495053]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x19c761){
console['log']('howler',_0x19c761);
for(var _0x34bba in this['soundList']){
if(0x0>_0x19c761){
this['soundList'][_0x34bba]['volume'](0x0);
break;

}isNaN(_0x19c761)?this['soundList'][_0x34bba]['volume'](0x1):0x1<_0x19c761?this['soundList'][_0x34bba]['volume'](0x1):this['soundList'][_0x34bba]['volume'](_0x19c761);

}
},'getVolume':function(){
for(var _0x3dfdf5 in this['soundList'])return this['soundList'][_0x3dfdf5]['volume']();

},'mute':function(_0x38c43b){
this['parent'](_0x38c43b),Howler['mute'](!0x0);

},'unmute':function(_0x23c8d6){
this['parent'](_0x23c8d6),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2ba85a,_0x66238e){
this['parent'](_0x2ba85a,_0x66238e);
for(var _0x3f0ab7 in _0x2ba85a){
this['soundList'][_0x3f0ab7]=_0x3f0ab7;
var _0x424ac5=_0x2ba85a[_0x3f0ab7]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x424ac5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x424ac5+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2ba85a[_0x3f0ab7]['startMp3'],'end':_0x2ba85a[_0x3f0ab7]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x4def47){
console['log']('jukebox:',_0x4def47),0x0>=_0x4def47?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x4def47)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x4def47?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x4def47);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x32dc74){
this['parent'](_0x32dc74),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x81ea66){
this['parent'](_0x81ea66),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x300568){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x58213a){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x5473dd){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x300568));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x300568,this['initWebAudio'](_0x300568));

},'initWebAudio':function(_0x4c4067){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x809231='start',_0x5ae9ae='stop',_0x2f84bb=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2f84bb['start']&&(_0x809231='noteOn'),this['webaudio']['compatibility']['start']=_0x809231,'function'!==typeof _0x2f84bb['stop']&&(_0x5ae9ae='noteOff'),this['webaudio']['compatibility']['stop']=_0x5ae9ae;
for(var _0x11c4dc in _0x4c4067){
this['soundList'][_0x11c4dc]=_0x11c4dc;
var _0x5ae9ae=_0x4c4067[_0x11c4dc]['path'],_0x809231=_0x5ae9ae+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x2690bf=_0x5ae9ae+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x2690bf=_0x809231):(_0x5ae9ae=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5ae9ae['indexOf']('safari')&&-0x1>=_0x5ae9ae['indexOf']('chrome')&&(_0x2690bf=_0x809231),_0x5ae9ae['indexOf']('win64')&&(_0x2690bf=_0x809231));
var _0x444111=new XMLHttpRequest();
_0x444111['open']('GET',_0x2690bf,!0x0),_0x444111['responseType']='arraybuffer',_0x444111['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x444111['response'],function(_0x4fedf5){
this['webaudio']['buffer']=_0x4fedf5,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x2690bf+'\x22.');

});

}['bind'](this),_0x444111['send']();
if(0x4==_0x444111['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x40f928){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4c4067));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x3a0971=function(){
var _0x47bbfb=webaudio['context'],_0x20a660=_0x47bbfb['createBuffer'](0x1,0x1,0x5622),_0x8d157d=_0x47bbfb['createBufferSource']();
_0x8d157d['buffer']=_0x20a660,_0x8d157d['connect'](_0x47bbfb['destination']),'undefined'===typeof _0x8d157d['start']?_0x8d157d['noteOn'](0x0):_0x8d157d['start'](0x0),setTimeout(function(){
(_0x8d157d['playbackState']===_0x8d157d['PLAYING_STATE']||_0x8d157d['playbackState']===_0x8d157d['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x3a0971,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x3a0971,!0x1);

}
},'initHTML5Audio':function(_0x2612ce){
if(this['useHTML5Audio']&&this['audio']){
var _0x4f5188=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x4f5188['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x4f5188['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4f5188['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4f5188['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4f5188['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x4f5188['canPlayType']('audio/x-m4a;
')||_0x4f5188['canPlayType']('audio/m4a;
')||_0x4f5188['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4f5188['canPlayType']('audio/x-mp4;
')||_0x4f5188['canPlayType']('audio/mp4;
')||_0x4f5188['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4f5188['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x3861e4 in _0x2612ce){
this['soundList'][_0x3861e4]=_0x3861e4;
var _0x417c88=_0x2612ce[_0x3861e4]['path'],_0x4f5188=_0x417c88+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x417c88=_0x417c88+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x494a67=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x494a67=_0x4f5188:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x494a67=_0x417c88);
if(_0x494a67){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x494a67=_0x417c88):(_0x2612ce=navigator['userAgent']['toLowerCase'](),-0x1!=_0x2612ce['indexOf']('safari')&&-0x1>=_0x2612ce['indexOf']('chrome')&&(_0x494a67=_0x417c88)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x494a67,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x494a67,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x3deb2b=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x3deb2b,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x3deb2b,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x476dc8,_0x3e36b3){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x3e36b3&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x2645dd='start',_0x4871ad='stop',_0xa5599a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xa5599a['start']&&(_0x2645dd='noteOn'),this['webaudio']['compatibility']['start']=_0x2645dd,'function'!==typeof _0xa5599a['stop']&&(_0x4871ad='noteOff'),this['webaudio']['compatibility']['stop']=_0x4871ad,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x1daa5c){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x476dc8||isNaN(_0x476dc8))_0x476dc8=0x0,this['pausedTime']&&(_0x476dc8=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x476dc8,this['webaudio']['buffer']['duration']-_0x476dc8),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x476dc8));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x476dc8);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x25d9fb=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x476dc8)&&(_0x476dc8=0x0,this['pausedTime']&&(_0x476dc8=this['pausedTime'])),_0x2645dd=this['_duration']-_0x476dc8,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x17b976=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x17b976;

}this['play']();

}['bind'](this),0x3e8*_0x2645dd+this['playDelay']),0x4===_0x25d9fb['readyState']||!_0x25d9fb['readyState']&&navigator['isCocoonJS'])_0x25d9fb['readyState']=0x4,_0x25d9fb['currentTime']=_0x476dc8,_0x25d9fb['muted']=this['muteFlag']||_0x25d9fb['muted'],_0x25d9fb['volume']=this['_volume'],setTimeout(function(){
_0x25d9fb['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x58f857=function(){
typeof('function'==this['play'])&&(this['play'](),_0x25d9fb['removeEventListener']('canplaythrough',_0x58f857,!0x1));

}['bind'](this);
_0x25d9fb['addEventListener']('canplaythrough',_0x58f857,!0x1);

}
}
}
}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported']){
if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else{
if(this['audio']){
var _0x1f1f2d=this['audio'];
0x4==_0x1f1f2d['readyState']&&(this['pausedTime']=_0x1f1f2d['currentTime'],_0x1f1f2d['currentTime']=0x0,_0x1f1f2d['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x118bd7){
if(isNaN(_0x118bd7)||null==_0x118bd7)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x118bd7,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x3b6b33){
this['parent'](_0x3b6b33),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x1b2c4b){
this['parent'](_0x1b2c4b),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'logosplash1':{
'path':'media/audio/opening/logosplash1'
},'logosplash2':{
'path':'media/audio/opening/logosplash2'
},'staticSound':{
'path':'media/audio/play/static'
},'bump':{
'path':'media/audio/sfx/bump'
},'coin':{
'path':'media/audio/sfx/coin'
},'click':{
'path':'media/audio/sfx/click'
},'popup':{
'path':'media/audio/sfx/popup'
},'counting':{
'path':'media/audio/sfx/counting'
},'startengine':{
'path':'media/audio/sfx/startengine'
},'engineloop':{
'path':'media/audio/sfx/engineloop','loop':!0x0
},'skid1':{
'path':'media/audio/sfx/skid1'
},'skid2':{
'path':'media/audio/sfx/skid2'
},'skid3':{
'path':'media/audio/sfx/skid3'
},'skid4':{
'path':'media/audio/sfx/skid4'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler'),ig['ua']['mobile']?(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']()),ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume'](),this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x39d415){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x39d415);

},'muteBGM':function(_0x4556fa){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x4556fa);

},'unmuteSFX':function(_0x3cec99){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3cec99);

},'unmuteBGM':function(_0x30c945){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x30c945);

},'muteAll':function(_0x4e32f0){
this['muteSFX'](_0x4e32f0),this['muteBGM'](_0x4e32f0);

},'unmuteAll':function(_0xaafca3){
this['unlockWebAudio'](),this['unmuteSFX'](_0xaafca3),this['unmuteBGM'](_0xaafca3);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x245275;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x231712=this['bgmPlayer']['jukeboxPlayer'];
if(_0x231712){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x245275=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x2c3440=0.1;
ig['ua']['mobile']&&(_0x2c3440=0.115,ig['ua']['android']&&(_0x2c3440=0.45,_0x245275&&(_0x2c3440=0.3))),_0x231712['settings']['spritemap']['music']&&(_0x245275=_0x231712['settings']['spritemap']['music']['end']-_0x2c3440,_0x231712['getCurrentTime']()>=_0x245275&&(_0x245275=_0x231712['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x231712['play'](_0x245275,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2c3440)):_0x231712['setCurrentTime'](_0x245275)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x245275=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x2c3440=0.1,ig['ua']['mobile']&&(_0x2c3440=0.115,ig['ua']['android']&&(_0x2c3440=0.45,_0x245275&&(_0x2c3440=0.3))),_0x231712=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x231712=0.05),ig['music']['currentTrack']&&(_0x245275=ig['music']['currentTrack']['duration']-_0x2c3440,ig['music']['currentTrack']['currentTime']>=_0x245275&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x231712,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2c3440)):ig['music']['currentTrack']['currentTime']=_0x231712)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.2','config':{
'muteOnBlur':!0x0,'pauseOnBlur':!0x0,'clearInputStateOnBlur':!0x0,'allowResumeWithoutFocus':{
'desktop':!0x0,'mobile':{
'kaios':!0x1,'default':!0x0
}
},'handlerDelay':{
'desktop':0x0,'mobile':{
'kaios':0x0,'default':0x0
}
},'autoFocusOnResume':{
'desktop':!0x0,'mobile':{
'kaios':!0x1,'default':!0x0
}
},'autoFocusAfterResume':{
'desktop':!0x0,'mobile':{
'kaios':!0x1,'default':!0x0
}
}
},'browserPrefixes':['o','ms','moz','webkit'],'browserPrefix':null,'hiddenPropertyName':null,'visibilityEventName':null,'visibilityStateName':null,'isShowingOverlay':!0x1,'isFocused':!0x1,'isPaused':!0x1,'init':function(){
this['initVisibilityHandler'](),this['initFocusHandler'](),this['initPageTransitionHandler'](),ig['visibilityHandler']=this;

},'pauseHandler':function(){
!0x0===this['config']['clearInputStateOnBlur']&&'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),!0x0===this['config']['pauseOnBlur']&&'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['pauseGame']&&ig['game']['pauseGame'](),!0x0===this['config']['muteOnBlur']&&'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceMuteAll']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
'undefined'!==typeof ig['input']&&null!==ig['input']&&'function'===typeof ig['input']['clearAllState']&&ig['input']['clearAllState'](),'undefined'!==typeof ig['game']&&null!==ig['game']&&'undefined'!==typeof ig['game']['resumeGame']&&ig['game']['resumeGame'](),'undefined'!==typeof ig['soundHandler']&&null!==ig['soundHandler']&&'function'===typeof ig['soundHandler']['forceUnMuteAll']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x30d34a=null;
return this['browserPrefixes']['forEach'](function(_0x3b01ff){
if(this['getHiddenPropertyName'](_0x3b01ff)in document)return _0x30d34a=_0x3b01ff;

}['bind'](this)),_0x30d34a;

},'getHiddenPropertyName':function(_0x1ed78e){
return _0x1ed78e?_0x1ed78e+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x27d4ae){
return(_0x27d4ae?_0x27d4ae:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x18ba91){
return _0x18ba91?_0x18ba91+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'onOverlayShow':function(){
this['systemPaused'](),this['isShowingOverlay']=!0x0;

},'onOverlayHide':function(){
this['isShowingOverlay']=!0x1,this['systemResumed']();

},'systemPaused':function(){
if(this['isPaused'])return!0x1;
return this['pauseHandler'](),this['isPaused']=!0x0;

},'systemResumed':function(){
if(!this['isPaused']||!this['hasView']()||this['isShowingOverlay'])return!0x1;
if(!this['hasFocus']()){
if(ig['ua']['mobile']){
if(this['isKaiOS']()){
if(!this['config']['allowResumeWithoutFocus']['mobile']['kaios'])return!0x1;

}else{
if(!this['config']['allowResumeWithoutFocus']['mobile']['default'])return!0x1;

}
}else{
if(!this['config']['allowResumeWithoutFocus']['desktop'])return!0x1;

}
}return this['focusOnResume'](),this['resumeHandler'](),this['focusAfterResume'](),this['isPaused']=!0x1,!0x0;

},'isKaiOS':function(){
return/KAIOS/['test'](navigator['userAgent'])||!0x1;

},'focusOnResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusOnResume']['mobile']['kaios']:this['config']['autoFocusOnResume']['mobile']['default']:this['config']['autoFocusOnResume']['desktop'];

},'focusAfterResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusAfterResume']['mobile']['kaios']:this['config']['autoFocusAfterResume']['mobile']['default']:this['config']['autoFocusAfterResume']['desktop'];

},'focus':function(_0x5ee567){
window['focus']&&_0x5ee567&&(document['activeElement']&&'function'===typeof document['activeElement']['blur']&&document['activeElement']['blur'](),window['focus']());

},'handleDelayedEvent':function(_0x56770c){
if(!this['hasView']()||'pause'===_0x56770c['type']||'pageHide'===_0x56770c['type']||'blur'===_0x56770c['type']||'focusout'===_0x56770c['type']){
if('blur'===_0x56770c['type']||'focusout'===_0x56770c['type']){
var _0x3a4acd=_0x56770c['path']||_0x56770c['composedPath']&&_0x56770c['composedPath']();
if(_0x3a4acd&&0x2<_0x3a4acd['length']||_0x56770c['srcElement']&&('INPUT'===_0x56770c['srcElement']['tagName']||'TEXTAREA'===_0x56770c['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x56770c);

}if('focus'===_0x56770c['type']||'focusin'===_0x56770c['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x56770c);

},'startDelayedEventHandler':function(_0x524eaa){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x26b93b){
this['handleDelayedEvent'](_0x26b93b);

}['bind'](this,_0x524eaa),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x524eaa):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x28d53c){
this['handleDelayedEvent'](_0x28d53c);

}['bind'](this,_0x524eaa),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x524eaa):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x5c6939){
this['handleDelayedEvent'](_0x5c6939);

}['bind'](this,_0x524eaa),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x524eaa);

},'onChange':function(_0x4f61c5){
this['startDelayedEventHandler'](_0x4f61c5);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x34e79f){
return null!==this['get'](_0x34e79f);

},'initUnset':function(_0x20533e,_0x136f57){
null===this['get'](_0x20533e)&&this['set'](_0x20533e,_0x136f57);

},'get':function(_0x3d60ba){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x3d60ba));

}catch(_0x14e3b6){
return window['localStorage']['getItem'](_0x3d60ba);

}
},'getInt':function(_0x1c982b){
return~~this['get'](_0x1c982b);

},'getFloat':function(_0x3cf973){
return parseFloat(this['get'](_0x3cf973));

},'getBool':function(_0x1a4371){
return!!this['get'](_0x1a4371);

},'key':function(_0xc44a73){
return this['isCapable']()?window['localStorage']['key'](_0xc44a73):null;

},'set':function(_0x209300,_0x122b98){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x209300,JSON['stringify'](_0x122b98));

}catch(_0x46cc5e){
console['log'](_0x46cc5e);

}
},'setHighest':function(_0x264440,_0xc858d4){
_0xc858d4>this['getFloat'](_0x264440)&&this['set'](_0x264440,_0xc858d4);

},'remove':function(_0x28e9ba){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x28e9ba);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.mouse')['requires']('plugins.data.vector')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0xdc9789 in this['bindings']){
this[_0xdc9789]=_0xdc9789;
for(var _0x459cfc=0x0;
_0x459cfc<this['bindings'][_0xdc9789]['length'];
_0x459cfc++)ig['input']['bind'](this['bindings'][_0xdc9789][_0x459cfc],_0xdc9789);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x4b0dea=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x4b0dea/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x4b0dea/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'PREVENT_PAGE_SCROLLING_OVER_IFRAME':[ig['KEY']['UP_ARROW'],ig['KEY']['DOWN_ARROW'],ig['KEY']['LEFT_ARROW'],ig['KEY']['RIGHT_ARROW'],ig['KEY']['PAGE_UP'],ig['KEY']['PAGE_DOWN']],'up':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'right':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'left':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'down':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x3aa220 in this['bindings']){
this[_0x3aa220]=_0x3aa220;
for(var _0x49de41=0x0;
_0x49de41<this['bindings'][_0x3aa220]['length'];
_0x49de41++)ig['input']['bind'](this['bindings'][_0x3aa220][_0x49de41],_0x3aa220);

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.gamepad-input')['defines'](function(){
ig['PADKEY']={
'BUTTON_0':0x0,'PADBUTTON_1':0x1,'BUTTON_2':0x2,'BUTTON_3':0x3,'BUTTON_LEFT_BUMPER':0x4,'BUTTON_RIGHT_BUMPER':0x5,'BUTTON_LEFT_TRIGGER':0x6,'BUTTON_RIGHT_TRIGGER':0x7,'BUTTON_LEFT_JOYSTICK':0xa,'BUTTON_RIGHT_JOYSTICK':0xb,'BUTTON_DPAD_UP':0xc,'BUTTON_DPAD_DOWN':0xd,'BUTTON_DPAD_LEFT':0xe,'BUTTON_DPAD_RIGHT':0xf,'BUTTON_MENU':0x10,'AXIS_LEFT_JOYSTICK_X':0x0,'AXIS_LEFT_JOYSTICK_Y':0x1,'AXIS_RIGHT_JOYSTICK_X':0x2,'AXIS_RIGHT_JOYSTICK_Y':0x3
},ig['GamepadInput']=ig['Class']['extend']({
'isInit':!0x1,'isSupported':!0x1,'list':[],'bindings':{

},'states':{

},'presses':{

},'releases':{

},'downLocks':{

},'upLocks':{

},'leftStick':{
'x':0x0,'y':0x0
},'rightStick':{
'x':0x0,'y':0x0
},'start':function(){
if(!this['isInit']){
this['isInit']=!0x0;
var _0x50826c=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x50826c&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x50826c;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x4b17b2){
return'object'==typeof _0x4b17b2?_0x4b17b2['pressed']:0x1==_0x4b17b2;

},'buttonDown':function(_0x2008fe){
if(_0x2008fe=this['bindings'][_0x2008fe])this['states'][_0x2008fe]=!0x0,this['downLocks'][_0x2008fe]||(this['presses'][_0x2008fe]=!0x0,this['downLocks'][_0x2008fe]=!0x0);

},'buttonUp':function(_0x28971d){
if((_0x28971d=this['bindings'][_0x28971d])&&this['downLocks'][_0x28971d]&&!this['upLocks'][_0x28971d])this['states'][_0x28971d]=!0x1,this['releases'][_0x28971d]=!0x0,this['upLocks'][_0x28971d]=!0x0;

},'clearPressed':function(){
for(var _0x22984f in this['releases'])this['states'][_0x22984f]=!0x1,this['downLocks'][_0x22984f]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x21a5a4,_0x23d9a3){
this['bindings'][_0x21a5a4]=_0x23d9a3;

},'unbind':function(_0x21b863){
this['releases'][this['bindings'][_0x21b863]]=!0x0,this['bindings'][_0x21b863]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x4e0473){
return this['states'][_0x4e0473];

},'pressed':function(_0x409bed){
return this['presses'][_0x409bed];

},'released':function(_0x413615){
return this['releases'][_0x413615];

},'clamp':function(_0x20495f,_0x3de45b,_0x1bb92d){
return _0x20495f<_0x3de45b?_0x3de45b:_0x20495f>_0x1bb92d?_0x1bb92d:_0x20495f;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x3083a5 in this['bindings']){
for(var _0x3c1595=!0x1,_0x1b7bc4=0x0;
_0x1b7bc4<this['list']['length'];
_0x1b7bc4++){
var _0x5a5ad2=this['list'][_0x1b7bc4];
if(_0x5a5ad2&&_0x5a5ad2['buttons']&&this['buttonPressed'](_0x5a5ad2['buttons'][_0x3083a5])){
_0x3c1595=!0x0;
break;

}
}_0x3c1595?this['buttonDown'](_0x3083a5):this['buttonUp'](_0x3083a5);

}for(_0x1b7bc4=0x0;
_0x1b7bc4<this['list']['length'];
_0x1b7bc4++)if((_0x5a5ad2=this['list'][_0x1b7bc4])&&_0x5a5ad2['axes']){
_0x3083a5=_0x5a5ad2['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3c1595=_0x5a5ad2['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x17366d=_0x5a5ad2['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x5a5ad2=_0x5a5ad2['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x3083a5)?0x0:_0x3083a5,this['leftStick']['y']+=isNaN(_0x3c1595)?0x0:_0x3c1595,this['rightStick']['x']+=isNaN(_0x17366d)?0x0:_0x17366d,this['rightStick']['y']+=isNaN(_0x5a5ad2)?0x0:_0x5a5ad2;

}0x0<this['list']['length']&&(this['leftStick']['x']=this['clamp'](this['leftStick']['x'],-0x1,0x1),this['leftStick']['y']=this['clamp'](this['leftStick']['y'],-0x1,0x1),this['rightStick']['x']=this['clamp'](this['rightStick']['x'],-0x1,0x1),this['rightStick']['y']=this['clamp'](this['rightStick']['y'],-0x1,0x1));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.gamepad')['requires']('plugins.io.gamepad-input')['defines'](function(){
Gamepad=ig['Class']['extend']({
'bindings':{
'padJump':[ig['PADKEY']['BUTTON_0']]
},'init':function(){
ig['gamepadInput']['start']();
for(var _0x474a84 in this['bindings'])for(var _0x3248d3=0x0;
_0x3248d3<this['bindings'][_0x474a84]['length'];
_0x3248d3++)ig['gamepadInput']['bind'](this['bindings'][_0x474a84][_0x3248d3],_0x474a84);

},'press':function(){

},'held':function(){

},'release':function(){

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch')['defines'](function(){
Multitouch=ig['Class']['extend']({
'init':function(){
ig['multitouchInput']['start']();

},'getTouchesPos':function(){
if(ig['ua']['mobile']){
if(0x0<ig['multitouchInput']['touches']['length']){
for(var _0x454945=[],_0xc17090=0x0;
_0xc17090<ig['multitouchInput']['touches']['length'];
_0xc17090++){
var _0x45b4e1=ig['multitouchInput']['touches'][_0xc17090];
_0x454945['push']({
'x':_0x45b4e1['x'],'y':_0x45b4e1['y']
});

}return _0x454945;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x1ddfed){
if(ig['ua']['touchDevice']){
var _0x482c39=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3090cd=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x482c39=ig['system']['scale']*(_0x482c39/ ig['system']['realWidth']),_0x3090cd=ig['system']['scale']*(_0x3090cd/ ig['system']['realHeight']);
if(_0x1ddfed['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1ddfed['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x356544={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x356544=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x340717=0x0;
_0x340717<_0x1ddfed['touches']['length'];
_0x340717++){
var _0x1079e9=_0x1ddfed['touches'][_0x340717];
_0x1079e9&&this['touches']['push']({
'x':(_0x1079e9['clientX']-_0x356544['left'])/_0x482c39,'y':(_0x1079e9['clientY']-_0x356544['top'])/_0x3090cd
});

}
}else this['windowMove'](_0x1ddfed);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4b5ac0){

}
},'touchdown':function(_0x389fa0){
var _0x4901ca=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x14ca51=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4901ca=ig['system']['scale']*(_0x4901ca/ ig['system']['realWidth']),_0x14ca51=ig['system']['scale']*(_0x14ca51/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x389fa0);
else{
if(ig['ua']['touchDevice']&&_0x389fa0['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x389fa0['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2847ab={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2847ab=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x529761=0x0;
_0x529761<_0x389fa0['touches']['length'];
_0x529761++){
var _0x496889=_0x389fa0['touches'][_0x529761];
_0x496889&&this['touches']['push']({
'x':(_0x496889['clientX']-_0x2847ab['left'])/_0x4901ca,'y':(_0x496889['clientY']-_0x2847ab['top'])/_0x14ca51
});

}
}
}
},'touchup':function(_0x2d01ef){
var _0x5d5c81=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x5d5c81=ig['system']['scale']*(_0x5d5c81/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2d01ef);
else{
this['lastEventUp']=_0x2d01ef;
var _0x1b92f2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1b92f2=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2d01ef=(_0x2d01ef['changedTouches'][0x0]['clientX']-_0x1b92f2['left'])/_0x5d5c81;
for(_0x5d5c81=0x0;
_0x5d5c81<this['touches']['length'];
_0x5d5c81++)this['touches'][_0x5d5c81]['x']>=_0x2d01ef-0x28&&this['touches'][_0x5d5c81]['x']<=_0x2d01ef+0x28&&this['touches']['splice'](_0x5d5c81,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x184cbf){

}
},'windowKeyDown':function(_0x1e39d5){
var _0x2b88dc=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x48e912=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2b88dc=ig['system']['scale']*(_0x2b88dc/ ig['system']['realWidth']),_0x48e912=ig['system']['scale']*(_0x48e912/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x4c8863={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4c8863=ig['system']['canvas']['getBoundingClientRect']()),_0x1e39d5=_0x1e39d5['changedTouches']?_0x1e39d5['changedTouches']:[_0x1e39d5];
for(var _0x32700b=0x0;
_0x32700b<_0x1e39d5['length'];
++_0x32700b){
for(var _0x13213e=_0x1e39d5[_0x32700b],_0x42825d='undefined'!=typeof _0x13213e['identifier']?_0x13213e['identifier']:'undefined'!=typeof _0x13213e['pointerId']?_0x13213e['pointerId']:0x1,_0xfbdf1d=(_0x13213e['clientX']-_0x4c8863['left'])/_0x2b88dc,_0x13213e=(_0x13213e['clientY']-_0x4c8863['top'])/_0x48e912,_0x4c7f46=0x0;
_0x4c7f46<this['touches']['length'];
++_0x4c7f46)this['touches'][_0x4c7f46]['identifier']==_0x42825d&&this['touches']['splice'](_0x4c7f46,0x1);
this['touches']['push']({
'x':_0xfbdf1d,'y':_0x13213e,'identifier':_0x42825d
});

}for(_0x2b88dc=0x0;
_0x2b88dc<this['touches']['length'];
_0x2b88dc++);

}
},'windowKeyUp':function(_0x144e77){
_0x144e77='undefined'!=typeof _0x144e77['identifier']?_0x144e77['identifier']:'undefined'!=typeof _0x144e77['pointerId']?_0x144e77['pointerId']:0x1;
for(var _0x32f30c=0x0;
_0x32f30c<this['touches']['length'];
++_0x32f30c)this['touches'][_0x32f30c]['identifier']==_0x144e77&&this['touches']['splice'](_0x32f30c,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1e049a){

}
},'windowMove':function(_0x161798){
var _0x3470c2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1d9511=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3470c2=ig['system']['scale']*(_0x3470c2/ ig['system']['realWidth']),_0x1d9511=ig['system']['scale']*(_0x1d9511/ ig['system']['realHeight']),_0x264f18={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x264f18=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x24a509='undefined'!=typeof _0x161798['identifier']?_0x161798['identifier']:'undefined'!=typeof _0x161798['pointerId']?_0x161798['pointerId']:0x1,_0x519c43=0x0;
_0x519c43<this['touches']['length'];
++_0x519c43)if(this['touches'][_0x519c43]['identifier']==_0x24a509){
var _0x1d1f3f=(_0x161798['clientY']-_0x264f18['top'])/_0x1d9511;
this['touches'][_0x519c43]['x']=(_0x161798['clientX']-_0x264f18['left'])/_0x3470c2,this['touches'][_0x519c43]['y']=_0x1d1f3f;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x34adc1){

}
},'clear':function(){
for(var _0x462321=0x0;
_0x462321<this['released']['length'];
++_0x462321)this['released'][_0x462321]&&(this['released']['splice'](_0x462321,0x1),_0x462321--);

},'pollMultitouch':function(_0x1b4b7b){
!this['multitouchCapable']&&0x1<_0x1b4b7b&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x2c102d,_0x202496){
for(var _0x5e7996=0x0;
_0x5e7996<_0x202496['length'];
_0x5e7996++)for(var _0x21ffa0=0x0;
_0x21ffa0<_0x2c102d['length'];
_0x21ffa0++)_0x2c102d[_0x21ffa0]['identifier']===_0x202496[_0x5e7996]['identifier']&&(_0x2c102d['splice'](_0x21ffa0,0x1),_0x21ffa0--);

},'updateSizeProperties':function(){
var _0x170cef=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1e8425=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x170cef/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x1e8425/ ig['system']['realHeight']);

},'upgrade':function(_0x460216,_0x187dc4,_0x18cf0f){
var _0x25801f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x25801f=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1ebcc4=(_0x18cf0f['clientX']-_0x25801f['left'])/this['scaleX'],_0x25801f=(_0x18cf0f['clientY']-_0x25801f['top'])/this['scaleY'],_0x2de6ab=0x0;
_0x2de6ab<_0x460216['length'];
_0x2de6ab++)if(void 0x0!==typeof _0x460216[_0x2de6ab]['identifier']&&void 0x0!==typeof _0x18cf0f['identifier']&&_0x18cf0f['identifier']===_0x460216[_0x2de6ab]['identifier']){
_0x460216['splice'](_0x2de6ab,0x1),_0x187dc4['push']({
'identifier':_0x18cf0f['identifier'],'x':_0x1ebcc4,'y':_0x25801f
});
break;

}
},'updateArray':function(_0x2c698a,_0x4bd0f4){
var _0x81327={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x81327=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x53aa6e=(_0x4bd0f4['clientX']-_0x81327['left'])/this['scaleX'],_0x81327=(_0x4bd0f4['clientY']-_0x81327['top'])/this['scaleY'],_0x355fe6=0x0;
_0x355fe6<_0x2c698a['length'];
_0x355fe6++)if(void 0x0!==typeof _0x2c698a[_0x355fe6]['identifier']&&void 0x0!==typeof _0x4bd0f4['identifier']&&_0x4bd0f4['identifier']===_0x2c698a[_0x355fe6]['identifier']){
_0x2c698a[_0x355fe6]['x']=_0x53aa6e,_0x2c698a[_0x355fe6]['y']=_0x81327;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x2c7adb,_0x1114c5){
null===this['get'](_0x2c7adb)&&this['set'](_0x2c7adb,_0x1114c5);

},'set':function(_0x36026f,_0x2e4bd8){
this['tempData'][_0x36026f]=JSON['stringify'](_0x2e4bd8);

},'setHighest':function(_0x200c3d,_0x12d132){
_0x12d132>this['getFloat'](_0x200c3d)&&this['set'](_0x200c3d,_0x12d132);

},'get':function(_0x294214){
return'undefined'==typeof this['tempData'][_0x294214]?null:JSON['parse'](this['tempData'][_0x294214]);

},'getInt':function(_0x58abc2){
return~~this['get'](_0x58abc2);

},'getFloat':function(_0x11ff4c){
return parseFloat(this['get'](_0x11ff4c));

},'getBool':function(_0x452cb9){
return!!this['get'](_0x452cb9);

},'isSet':function(_0x29edd8){
return null!==this['get'](_0x29edd8);

},'remove':function(_0x407a83){
delete this['tempData'][_0x407a83];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'version':'1.0.0','storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),window['localStorage']['removeItem']('test'),this['storage']=new ig['Storage']();

}catch(_0x370efb){
console['log']('using\x20fake\x20storage'),this['storage']=new ig['FakeStorage']();

}
},'initMouse':function(){
this['mouse']=new Mouse();

},'initKeyboard':function(){
this['keyboard']=new Keyboard();

},'initMultitouch':function(){
this['multitouch']=new Multitouch();

},'initGamepad':function(){
this['gamepad']=new Gamepad();

},'press':function(_0x37fd00){
return ig['input']['pressed'](_0x37fd00)||this['gamepad']&&this['gamepad']['press'](_0x37fd00)?!0x0:!0x1;

},'held':function(_0x37a7b6){
return ig['input']['state'](_0x37a7b6)||this['gamepad']&&this['gamepad']['state'](_0x37a7b6)?!0x0:!0x1;

},'release':function(_0x375c45){
return ig['input']['released'](_0x375c45)||this['gamepad']&&this['gamepad']['released'](_0x375c45)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x495694,_0x3a6935,_0x539b5a,_0x53af3d,_0x424ad0){
return _0x495694['x']>_0x3a6935+_0x53af3d||_0x495694['x']<_0x3a6935||_0x495694['y']>_0x539b5a+_0x424ad0||_0x495694['y']<_0x539b5a?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x5a6bac){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3ec9f4){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x3ec9f4):null;

},'storageGet':function(_0x1fab59){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x1fab59):null;

},'storageSet':function(_0x209fd8,_0x1d6b71){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x209fd8,_0x1d6b71):null;

},'assert':function(_0x5e7e93,_0x1297e8,_0xea6741){
if(_0x1297e8!==_0xea6741)throw'actualValue:'+_0x1297e8+'\x20not\x20equal\x20to\x20testValue:'+_0xea6741+'\x20at\x20'+_0x5e7e93;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0xc24562=this['storage']['get'](this['storageName']);
if(null===_0xc24562||'undefined'===typeof _0xc24562)_0xc24562=this['initData']();
for(var _0x415652 in _0xc24562)this['sessionData'][_0x415652]=_0xc24562[_0x415652];
this['storage']['set'](this['storageName'],_0xc24562);

},ig['Game']['prototype']['saveAll']=function(){
var _0x45a941=this['storage']['get'](this['storageName']),_0x19b08e;
for(_0x19b08e in _0x45a941)_0x45a941[_0x19b08e]=this['sessionData'][_0x19b08e];
this['storage']['set'](this['storageName'],_0x45a941);

},ig['Game']['prototype']['load']=function(_0x124d09){
return this['storage']['get'](this['storageName'])[_0x124d09];

},ig['Game']['prototype']['save']=function(_0x19088c,_0x3b275c){
var _0x39305f=this['storage']['get'](this['storageName']);
_0x39305f[_0x19088c]=_0x3b275c,this['storage']['set'](this['storageName'],_0x39305f);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'logo':new ig['Image']('media/graphics/sprites/ui/title.png'),'loadingBar':new ig['Image']('media/graphics/loading/loading-bar.png'),'loadingBg':new ig['Image']('media/graphics/loading/loading-bar-bg.png'),'init':function(_0x27a993,_0x1e6e35){
this['parent'](_0x27a993,_0x1e6e35),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x1dd6f0){
this['desktopCoverDIV']=document['getElementById'](this['tapToStartDivId']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div'),this['desktopCoverDIV']['id']=this['tapToStartDivId'],this['desktopCoverDIV']['setAttribute']('class','play'),this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
\x20display:\x20block;
\x20z-index:\x20999999;
\x20background-color:\x20rgba(23,\x2032,\x2053,\x200.7);
\x20visibility:\x20visible;
\x20font-size:\x2010vmin;
\x20text-align:\x20center;
\x20vertical-align:\x20middle;
\x20-webkit-touch-callout:\x20none;
\x20-webkit-user-select:\x20none;
\x20-khtml-user-select:\x20none;
\x20-moz-user-select:\x20none;
\x20-ms-user-select:\x20none;
\x20user-select:\x20none;
'),this['desktopCoverDIV']['innerHTML']='<div\x20style=\x27color:white;
background-color:\x20rgba(255,\x20255,\x20255,\x200.3);
\x20border:\x202px\x20solid\x20#fff;
\x20font-size:20px;
\x20border-radius:\x205px;
\x20position:\x20relative;
\x20float:\x20left;
\x20top:\x2050%;
\x20left:\x2050%;
\x20transform:\x20translate(-50%,\x20-50%);
\x27><div\x20style=\x27padding:20px\x2050px;
\x20font-family:\x20montserrat;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>',(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x192a6f){
console['log'](_0x192a6f);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x1dd6f0&&_0x1dd6f0();

});

}
},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,0x1<this['_drawStatus']&&(this['_drawStatus']=0x1),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x3af7a2,_0xfbb591,_0x21c536,_0x249c54,_0x2e67d1=0x1;
ig['system']['width']>this['bg']['width']?_0x2e67d1=ig['system']['width']/this['bg']['width']:ig['system']['height']>this['bg']['height']&&(_0x2e67d1=ig['system']['height']/this['bg']['height']),_0x3af7a2=this['bg']['width']*_0x2e67d1,_0xfbb591=this['bg']['height']*_0x2e67d1,_0x21c536=ig['system']['width']-_0x3af7a2+(ig['system']['width']+0x190*_0x2e67d1<_0x3af7a2?0x190*_0x2e67d1:0x0),_0x249c54=ig['system']['height']-_0xfbb591,1.1<ig['responsive']['scaleY']&&(_0x21c536=-(0x226*_0x2e67d1)),ig['packer']?this['bg']['drawImage'](_0x21c536,_0x249c54,_0x3af7a2,_0xfbb591):ig['system']['context']['drawImage'](this['bg']['data'],_0x21c536,_0x249c54,_0x3af7a2,_0xfbb591),this['logo']['draw'](ig['system']['width']/0x2-this['logo']['width']/0x2,0xfa),_0x21c536=ig['system']['width']/0x2-this['loadingBg']['width']/0x2,_0x249c54=ig['system']['height']/0x2+0x15e,this['loadingBg']['draw'](_0x21c536,_0x249c54),_0x3af7a2=this['_drawStatus']*this['loadingBar']['width'],_0xfbb591=this['loadingBar']['height'],_0x21c536=ig['system']['width']/0x2-this['loadingBar']['width']/0x2,_0x249c54+=this['loadingBg']['height']/0x2-_0xfbb591/0x2,this['loadingBar']['drawImage'](_0x21c536,_0x249c54,_0x3af7a2,_0xfbb591),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x388b75=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x388b75['save'](),_0x388b75['textBaseline']='bottom',_0x388b75['textAlign']='left',_0x388b75['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x388b75['fillStyle']=fillStyle||'#000',_0x388b75['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x388b75['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x3efa6b){
for(var _0x31bc4f=0x0;
_0x31bc4f<this['length'];
++_0x31bc4f)if(this[_0x31bc4f]===_0x3efa6b)return _0x31bc4f;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x456dcc=[],_0x266213=0x0;
_0x266213<this['tweens']['length'];
_0x266213++)this['tweens'][_0x266213]['update'](),this['tweens'][_0x266213]['complete']||_0x456dcc['push'](this['tweens'][_0x266213]);
this['tweens']=_0x456dcc;

}
},ig['Entity']['prototype']['tween']=function(_0x371712,_0x325d10,_0x155417){
return _0x371712=new ig['Tween'](this,_0x371712,_0x325d10,_0x155417),this['tweens']['push'](_0x371712),_0x371712;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x4ef3b7=0x0;
_0x4ef3b7<this['tweens']['length'];
_0x4ef3b7++)this['tweens'][_0x4ef3b7]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x275fea=0x0;
_0x275fea<this['tweens']['length'];
_0x275fea++)this['tweens'][_0x275fea]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0xc5524){
for(var _0x4ff781=0x0;
_0x4ff781<this['tweens']['length'];
_0x4ff781++)this['tweens'][_0x4ff781]['stop'](_0xc5524);

},ig['Tween']=function(_0x12f2bb,_0x20bfac,_0x13848c,_0x3c3d25){
var _0x1e112c={

},_0x549839={

},_0x2ce79b={

},_0x24e7b0=0x0,_0x4383db=!0x1,_0x5fb857=!0x1,_0x2919a8=!0x1;
this['duration']=_0x13848c,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=this['onAfterDelay']=null,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3c3d25),this['loopNum']=this['loopCount'],this['chain']=function(_0x30ecda){
return _0x2919a8=_0x30ecda,this;

},this['initEnd']=function(_0x23c6fa,_0x4698e2,_0x2db30e){
if('object'!==typeof _0x4698e2[_0x23c6fa])_0x2db30e[_0x23c6fa]=_0x4698e2[_0x23c6fa];
else{
for(subprop in _0x4698e2[_0x23c6fa])_0x2db30e[_0x23c6fa]||(_0x2db30e[_0x23c6fa]={

}),this['initEnd'](subprop,_0x4698e2[_0x23c6fa],_0x2db30e[_0x23c6fa]);

}
},this['initStart']=function(_0x11a39e,_0x4e04fc,_0x2da779,_0x427add){
if('object'!==typeof _0x2da779[_0x11a39e])'undefined'!==typeof _0x4e04fc[_0x11a39e]&&(_0x427add[_0x11a39e]=_0x2da779[_0x11a39e]);
else{
for(subprop in _0x2da779[_0x11a39e])_0x427add[_0x11a39e]||(_0x427add[_0x11a39e]={

}),'undefined'!==typeof _0x4e04fc[_0x11a39e]&&this['initStart'](subprop,_0x4e04fc[_0x11a39e],_0x2da779[_0x11a39e],_0x427add[_0x11a39e]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x24e7b0=0x0,-0x1==_0x12f2bb['tweens']['indexOf'](this)&&_0x12f2bb['tweens']['push'](this),_0x5fb857=!0x0,_0x4383db=new ig['Timer']();
for(var _0x472ff8 in _0x20bfac)this['initEnd'](_0x472ff8,_0x20bfac,_0x549839);
for(_0x472ff8 in _0x549839)this['initStart'](_0x472ff8,_0x549839,_0x12f2bb,_0x1e112c),this['initDelta'](_0x472ff8,_0x2ce79b,_0x12f2bb,_0x549839);
return this;

},this['initDelta']=function(_0x518ed9,_0x5d19da,_0x12ba80,_0x5357e4){
if('object'!==typeof _0x5357e4[_0x518ed9])_0x5d19da[_0x518ed9]=_0x5357e4[_0x518ed9]-_0x12ba80[_0x518ed9];
else{
for(subprop in _0x5357e4[_0x518ed9])_0x5d19da[_0x518ed9]||(_0x5d19da[_0x518ed9]={

}),this['initDelta'](subprop,_0x5d19da[_0x518ed9],_0x12ba80[_0x518ed9],_0x5357e4[_0x518ed9]);

}
},this['propUpdate']=function(_0x43e871,_0x26e922,_0x4f42dc,_0x3d2a83,_0x731789){
if('object'!==typeof _0x4f42dc[_0x43e871])_0x26e922[_0x43e871]='undefined'!=typeof _0x4f42dc[_0x43e871]?_0x4f42dc[_0x43e871]+_0x3d2a83[_0x43e871]*_0x731789:_0x26e922[_0x43e871];
else{
for(subprop in _0x4f42dc[_0x43e871])this['propUpdate'](subprop,_0x26e922[_0x43e871],_0x4f42dc[_0x43e871],_0x3d2a83[_0x43e871],_0x731789);

}
},this['propSet']=function(_0x5518ce,_0x57b586,_0x316ea7){
if('object'!==typeof _0x57b586[_0x5518ce])_0x316ea7[_0x5518ce]=_0x57b586[_0x5518ce];
else{
for(subprop in _0x57b586[_0x5518ce])_0x316ea7[_0x5518ce]||(_0x316ea7[_0x5518ce]={

}),this['propSet'](subprop,_0x57b586[_0x5518ce],_0x316ea7[_0x5518ce]);

}
},this['update']=function(){
if(!_0x5fb857)return!0x1;
if(this['delay']){
if(_0x4383db['delta']()<this['delay'])return;
this['delay']=0x0,_0x4383db['reset']();
if(this['onAfterDelay']instanceof Function)this['onAfterDelay']();

}if(this['paused']||this['complete'])return!0x1;
var _0x3ebb8c=(_0x4383db['delta']()+_0x24e7b0)/this['duration'],_0x3ebb8c=0x1<_0x3ebb8c?0x1:_0x3ebb8c,_0x9a9bb2=this['easing'](_0x3ebb8c);
for(property in _0x2ce79b)this['propUpdate'](property,_0x12f2bb,_0x1e112c,_0x2ce79b,_0x9a9bb2);
if(this['onUpdate']instanceof Function)this['onUpdate']();
if(0x1<=_0x3ebb8c){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete']instanceof Function)this['onComplete']();
return _0x2919a8&&_0x2919a8['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x1e112c)this['propSet'](property,_0x1e112c,_0x12f2bb);
_0x24e7b0=0x0,_0x4383db['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x3ebb8c={

},_0x9a9bb2={

},ig['merge'](_0x3ebb8c,_0x549839),ig['merge'](_0x9a9bb2,_0x1e112c),ig['merge'](_0x1e112c,_0x3ebb8c),ig['merge'](_0x549839,_0x9a9bb2);
for(property in _0x549839)this['initDelta'](property,_0x2ce79b,_0x12f2bb,_0x549839);
_0x24e7b0=0x0,_0x4383db['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x4383db&&_0x4383db['delta']&&(_0x24e7b0+=_0x4383db['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x4383db&&_0x4383db['reset']&&_0x4383db['reset']();

},this['stop']=function(_0x25de3e){
_0x25de3e&&(this['loop']=this['complete']=this['paused']=!0x1,_0x24e7b0+=_0x13848c,this['update']()),this['complete']=!0x0;

};

},ig['Tween']['Loop']={
'Revert':0x1,'Reverse':0x2
},ig['Tween']['Easing']={
'Linear':{

},'Quadratic':{

},'Cubic':{

},'Quartic':{

},'Quintic':{

},'Sinusoidal':{

},'Exponential':{

},'Circular':{

},'Elastic':{

},'Back':{

},'Bounce':{

}
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2617b6){
return _0x2617b6;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x581638){
return _0x581638*_0x581638;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x21b884){
return-_0x21b884*(_0x21b884-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x189b57){
return 0x1>(_0x189b57*=0x2)?0.5*_0x189b57*_0x189b57:-0.5*(--_0x189b57*(_0x189b57-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x1d124e){
return _0x1d124e*_0x1d124e*_0x1d124e;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5bbda9){
return--_0x5bbda9*_0x5bbda9*_0x5bbda9+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x2a61af){
return 0x1>(_0x2a61af*=0x2)?0.5*_0x2a61af*_0x2a61af*_0x2a61af:0.5*((_0x2a61af-=0x2)*_0x2a61af*_0x2a61af+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x478bc8){
return _0x478bc8*_0x478bc8*_0x478bc8*_0x478bc8;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x2d13ef){
return-(--_0x2d13ef*_0x2d13ef*_0x2d13ef*_0x2d13ef-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x23acf0){
return 0x1>(_0x23acf0*=0x2)?0.5*_0x23acf0*_0x23acf0*_0x23acf0*_0x23acf0:-0.5*((_0x23acf0-=0x2)*_0x23acf0*_0x23acf0*_0x23acf0-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x20930f){
return _0x20930f*_0x20930f*_0x20930f*_0x20930f*_0x20930f;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x1e1edf){
return(_0x1e1edf-=0x1)*_0x1e1edf*_0x1e1edf*_0x1e1edf*_0x1e1edf+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x440134){
return 0x1>(_0x440134*=0x2)?0.5*_0x440134*_0x440134*_0x440134*_0x440134*_0x440134:0.5*((_0x440134-=0x2)*_0x440134*_0x440134*_0x440134*_0x440134+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1dff5d){
return-Math['cos'](_0x1dff5d*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x26c31a){
return Math['sin'](_0x26c31a*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x7e9fb3){
return-0.5*(Math['cos'](Math['PI']*_0x7e9fb3)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0xb1e862){
return 0x0==_0xb1e862?0x0:Math['pow'](0x2,0xa*(_0xb1e862-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x2bcd6c){
return 0x1==_0x2bcd6c?0x1:-Math['pow'](0x2,-0xa*_0x2bcd6c)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x1d8dbe){
return 0x0==_0x1d8dbe?0x0:0x1==_0x1d8dbe?0x1:0x1>(_0x1d8dbe*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x1d8dbe-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x1d8dbe-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3ce39f){
return-(Math['sqrt'](0x1-_0x3ce39f*_0x3ce39f)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x439e07){
return Math['sqrt'](0x1- --_0x439e07*_0x439e07);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x5cf9a5){
return 0x1>(_0x5cf9a5/=0.5)?-0.5*(Math['sqrt'](0x1-_0x5cf9a5*_0x5cf9a5)-0x1):0.5*(Math['sqrt'](0x1-(_0x5cf9a5-=0x2)*_0x5cf9a5)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x523e52){
var _0x254b32,_0x2ee288=0.1,_0x3dabb9=0.4;
if(0x0==_0x523e52)return 0x0;
if(0x1==_0x523e52)return 0x1;
return _0x3dabb9||(_0x3dabb9=0.3),!_0x2ee288||0x1>_0x2ee288?(_0x2ee288=0x1,_0x254b32=_0x3dabb9/0x4):_0x254b32=_0x3dabb9/(0x2*Math['PI'])*Math['asin'](0x1/_0x2ee288),-(_0x2ee288*Math['pow'](0x2,0xa*(_0x523e52-=0x1))*Math['sin'](0x2*(_0x523e52-_0x254b32)*Math['PI']/_0x3dabb9));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x12b599){
var _0x346b73,_0xba7830=0.1,_0x1cd345=0.4;
if(0x0==_0x12b599)return 0x0;
if(0x1==_0x12b599)return 0x1;
return _0x1cd345||(_0x1cd345=0.3),!_0xba7830||0x1>_0xba7830?(_0xba7830=0x1,_0x346b73=_0x1cd345/0x4):_0x346b73=_0x1cd345/(0x2*Math['PI'])*Math['asin'](0x1/_0xba7830),_0xba7830*Math['pow'](0x2,-0xa*_0x12b599)*Math['sin'](0x2*(_0x12b599-_0x346b73)*Math['PI']/_0x1cd345)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x498521){
var _0x2c50b8,_0x18a88d=0.1,_0x37d345=0.4;
if(0x0==_0x498521)return 0x0;
if(0x1==_0x498521)return 0x1;
return _0x37d345||(_0x37d345=0.3),!_0x18a88d||0x1>_0x18a88d?(_0x18a88d=0x1,_0x2c50b8=_0x37d345/0x4):_0x2c50b8=_0x37d345/(0x2*Math['PI'])*Math['asin'](0x1/_0x18a88d),0x1>(_0x498521*=0x2)?-0.5*_0x18a88d*Math['pow'](0x2,0xa*(_0x498521-=0x1))*Math['sin'](0x2*(_0x498521-_0x2c50b8)*Math['PI']/_0x37d345):0.5*_0x18a88d*Math['pow'](0x2,-0xa*(_0x498521-=0x1))*Math['sin'](0x2*(_0x498521-_0x2c50b8)*Math['PI']/_0x37d345)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x564ab3){
return _0x564ab3*_0x564ab3*(2.70158*_0x564ab3-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x1a5721){
return(_0x1a5721-=0x1)*_0x1a5721*(2.70158*_0x1a5721+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x5ac95f){
return 0x1>(_0x5ac95f*=0x2)?0.5*_0x5ac95f*_0x5ac95f*(3.5949095*_0x5ac95f-2.5949095):0.5*((_0x5ac95f-=0x2)*_0x5ac95f*(3.5949095*_0x5ac95f+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x19189b){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x19189b);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x3aae90){
return(_0x3aae90/=0x1)<0x1/2.75?7.5625*_0x3aae90*_0x3aae90:_0x3aae90<0x2/2.75?7.5625*(_0x3aae90-=1.5/2.75)*_0x3aae90+0.75:_0x3aae90<2.5/2.75?7.5625*(_0x3aae90-=2.25/2.75)*_0x3aae90+0.9375:7.5625*(_0x3aae90-=2.625/2.75)*_0x3aae90+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x482961){
return 0.5>_0x482961?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x482961):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x482961-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x45369d,_0x19033f){
var _0x486653=_0x45369d['length']-0x1,_0x2104fe=_0x486653*_0x19033f,_0x1cb583=Math['floor'](_0x2104fe),_0x2f83f2=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x19033f?_0x2f83f2(_0x45369d[0x0],_0x45369d[0x1],_0x2104fe):0x1<_0x19033f?_0x2f83f2(_0x45369d[_0x486653],_0x45369d[_0x486653-0x1],_0x486653-_0x2104fe):_0x2f83f2(_0x45369d[_0x1cb583],_0x45369d[_0x1cb583+0x1>_0x486653?_0x486653:_0x1cb583+0x1],_0x2104fe-_0x1cb583);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2613fd){
this['standing']=!0x1,_0x2613fd['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x2613fd['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2613fd['collision']['slope']){
var _0x5cae7f=_0x2613fd['collision']['slope'];
if(0x0<this['bounciness']){
var _0x278308=this['vel']['x']*_0x5cae7f['nx']+this['vel']['y']*_0x5cae7f['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x5cae7f['nx']*_0x278308)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x5cae7f['ny']*_0x278308)*this['bounciness'];

}else _0x278308=(this['vel']['x']*_0x5cae7f['x']+this['vel']['y']*_0x5cae7f['y'])/(_0x5cae7f['x']*_0x5cae7f['x']+_0x5cae7f['y']*_0x5cae7f['y']),this['vel']['x']=_0x5cae7f['x']*_0x278308,this['vel']['y']=_0x5cae7f['y']*_0x278308,_0x5cae7f=Math['atan2'](_0x5cae7f['x'],_0x5cae7f['y']),_0x5cae7f>this['slopeStanding']['min']&&_0x5cae7f<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2613fd['pos']['x'],this['pos']['y']=_0x2613fd['pos']['y'];

},'update':function(){
this['parent'](),null!==this['clickableLayer']&&'undefined'!==typeof this['clickableLayer']&&null!==this['clickableLayer']['update']&&'function'===typeof this['clickableLayer']['update']&&this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x41b34a){
for(var _0x46b50b=0x0;
_0x46b50b<this['length'];
++_0x46b50b)if(this[_0x46b50b]===_0x41b34a)return _0x46b50b;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5dfa9){
this['_tweens']['push'](_0x5dfa9);

},'remove':function(_0x2f0f01){
_0x2f0f01=this['_tweens']['indexOf'](_0x2f0f01),-0x1!==_0x2f0f01&&this['_tweens']['splice'](_0x2f0f01,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x29070b=0x0,_0x5c2fd4=null;
_0x29070b<this['_tweens']['length'];
)_0x5c2fd4=this['_tweens'][_0x29070b],_0x5c2fd4['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x5c2fd4),_0x5c2fd4['pause']()),_0x29070b++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x59b714=0x0;
_0x59b714<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x59b714]['resume'](),_0x59b714++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x32c3bd,_0x15439e){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x2e9339=0x0;
for(_0x32c3bd=void 0x0!==_0x32c3bd?_0x32c3bd:ig['game']['tweens']['now']();
_0x2e9339<this['_tweens']['length'];
)this['_tweens'][_0x2e9339]['update'](_0x32c3bd)||_0x15439e?_0x2e9339++:this['_tweens']['splice'](_0x2e9339,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x1b39a5){
this['_object']=_0x1b39a5;

},'to':function(_0x4f5034,_0x549434){
return this['_valuesEnd']=_0x4f5034,void 0x0!==_0x549434&&(this['_duration']=_0x549434),this;

},'start':function(_0x490a5f){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x490a5f?_0x490a5f:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x232277 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x232277]instanceof Array){
if(0x0===this['_valuesEnd'][_0x232277]['length'])continue;
this['_valuesEnd'][_0x232277]=[this['_object'][_0x232277]]['concat'](this['_valuesEnd'][_0x232277]);

}void 0x0!==this['_object'][_0x232277]&&(this['_valuesStart'][_0x232277]=this['_object'][_0x232277],!0x1===this['_valuesStart'][_0x232277]instanceof Array&&(this['_valuesStart'][_0x232277]*=0x1),this['_valuesStartRepeat'][_0x232277]=this['_valuesStart'][_0x232277]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x455db6=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x455db6,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x4cd412=0x0,_0x27dbbf=this['_chainedTweens']['length'];
_0x4cd412<_0x27dbbf;
_0x4cd412++)this['_chainedTweens'][_0x4cd412]['stop']();

},'delay':function(_0x1bb742){
return this['_delayTime']=_0x1bb742,this;

},'repeat':function(_0x18fe90){
return this['_repeat']=_0x18fe90,this;

},'repeatDelay':function(_0xb4b6ec){
return this['_repeatDelayTime']=_0xb4b6ec,this;

},'yoyo':function(_0x2c376c){
return this['_yoyo']=_0x2c376c,this;

},'easing':function(_0x27b4ec){
return this['_easingFunction']=_0x27b4ec,this;

},'interpolation':function(_0x189577){
return this['_interpolationFunction']=_0x189577,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x879363){
return this['_onStartCallback']=_0x879363,this;

},'onUpdate':function(_0x42c013){
return this['_onUpdateCallback']=_0x42c013,this;

},'onComplete':function(_0x235e92){
return this['_onCompleteCallback']=_0x235e92,this;

},'onStop':function(_0x580391){
return this['_onStopCallback']=_0x580391,this;

},'onPause':function(_0x3da768){
return this['_onPauseCallback']=_0x3da768,this;

},'onResume':function(_0x193e33){
return this['_onResumeCallback']=_0x193e33,this;

},'update':function(_0x51fd0b){
var _0x229d46,_0x52f9ec,_0x10764a;
if(_0x51fd0b<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x52f9ec=(_0x51fd0b-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x52f9ec=0x1<_0x52f9ec?0x1:_0x52f9ec,_0x10764a=this['_easingFunction'](_0x52f9ec);
for(_0x229d46 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x229d46]){
var _0x59ef7a=this['_valuesStart'][_0x229d46]||0x0,_0x3a6396=this['_valuesEnd'][_0x229d46];
_0x3a6396 instanceof Array?this['_object'][_0x229d46]=this['_interpolationFunction'](_0x3a6396,_0x10764a):('string'===typeof _0x3a6396&&(_0x3a6396='+'===_0x3a6396['charAt'](0x0)||'-'===_0x3a6396['charAt'](0x0)?_0x59ef7a+parseFloat(_0x3a6396):parseFloat(_0x3a6396)),'number'===typeof _0x3a6396&&(this['_object'][_0x229d46]=_0x59ef7a+(_0x3a6396-_0x59ef7a)*_0x10764a));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x10764a);
if(0x1===_0x52f9ec){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x229d46 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x229d46]&&(this['_valuesStartRepeat'][_0x229d46]=_valuesStartRepeat[_0x229d46]+parseFloat(_valuesEnd[_0x229d46])),this['_yoyo']&&(_0x52f9ec=this['_valuesStartRepeat'][_0x229d46],this['_valuesStartRepeat'][_0x229d46]=this['_valuesEnd'][_0x229d46],this['_valuesEnd'][_0x229d46]=_0x52f9ec),this['_valuesStart'][_0x229d46]=this['_valuesStartRepeat'][_0x229d46];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x51fd0b+this['_repeatDelayTime']:_0x51fd0b+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x51fd0b=0x0;
for(_0x229d46=this['_chainedTweens']['length'];
_0x51fd0b<_0x229d46;
_0x51fd0b++)this['_chainedTweens'][_0x51fd0b]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x2ba606=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x2b6538,_0x3fb13b){
var _0x2f0077=_0x2b6538['length']-0x1,_0x177684=_0x2f0077*_0x3fb13b,_0x2bdd57=Math['floor'](_0x177684),_0x441a95=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x3fb13b?_0x441a95(_0x2b6538[0x0],_0x2b6538[0x1],_0x177684):0x1<_0x3fb13b?_0x441a95(_0x2b6538[_0x2f0077],_0x2b6538[_0x2f0077-0x1],_0x2f0077-_0x177684):_0x441a95(_0x2b6538[_0x2bdd57],_0x2b6538[_0x2bdd57+0x1>_0x2f0077?_0x2f0077:_0x2bdd57+0x1],_0x177684-_0x2bdd57);

},'Bezier':function(_0x2a4bdf,_0x3a9901){
for(var _0x57191a=0x0,_0x40ba82=_0x2a4bdf['length']-0x1,_0x5ad8e9=Math['pow'],_0x61348c=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x1d2545=0x0;
_0x1d2545<=_0x40ba82;
_0x1d2545++)_0x57191a+=_0x5ad8e9(0x1-_0x3a9901,_0x40ba82-_0x1d2545)*_0x5ad8e9(_0x3a9901,_0x1d2545)*_0x2a4bdf[_0x1d2545]*_0x61348c(_0x40ba82,_0x1d2545);
return _0x57191a;

},'CatmullRom':function(_0x579ef1,_0x4375c7){
var _0x825456=_0x579ef1['length']-0x1,_0x2e22a3=_0x825456*_0x4375c7,_0x38900b=Math['floor'](_0x2e22a3),_0x5b1c72=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x579ef1[0x0]===_0x579ef1[_0x825456]?(0x0>_0x4375c7&&(_0x38900b=Math['floor'](_0x2e22a3=_0x825456*(0x1+_0x4375c7))),_0x5b1c72(_0x579ef1[(_0x38900b-0x1+_0x825456)%_0x825456],_0x579ef1[_0x38900b],_0x579ef1[(_0x38900b+0x1)%_0x825456],_0x579ef1[(_0x38900b+0x2)%_0x825456],_0x2e22a3-_0x38900b)):0x0>_0x4375c7?_0x579ef1[0x0]-(_0x5b1c72(_0x579ef1[0x0],_0x579ef1[0x0],_0x579ef1[0x1],_0x579ef1[0x1],-_0x2e22a3)-_0x579ef1[0x0]):0x1<_0x4375c7?_0x579ef1[_0x825456]-(_0x5b1c72(_0x579ef1[_0x825456],_0x579ef1[_0x825456],_0x579ef1[_0x825456-0x1],_0x579ef1[_0x825456-0x1],_0x2e22a3-_0x825456)-_0x579ef1[_0x825456]):_0x5b1c72(_0x579ef1[_0x38900b?_0x38900b-0x1:0x0],_0x579ef1[_0x38900b],_0x579ef1[_0x825456<_0x38900b+0x1?_0x825456:_0x38900b+0x1],_0x579ef1[_0x825456<_0x38900b+0x2?_0x825456:_0x38900b+0x2],_0x2e22a3-_0x38900b);

},'Utils':{
'Linear':function(_0x1d3822,_0x112c3e,_0x547ba9){
return(_0x112c3e-_0x1d3822)*_0x547ba9+_0x1d3822;

},'Bernstein':function(_0x3e5449,_0x310ea5){
var _0x59c9e2=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x59c9e2(_0x3e5449)/_0x59c9e2(_0x310ea5)/_0x59c9e2(_0x3e5449-_0x310ea5);

},'Factorial':function(_0x1bedc7){
var _0x24b7af=0x1;
if(_0x2ba606[_0x1bedc7])return _0x2ba606[_0x1bedc7];
for(var _0x301b5d=_0x1bedc7;
0x1<_0x301b5d;
_0x301b5d--)_0x24b7af*=_0x301b5d;
return _0x2ba606[_0x1bedc7]=_0x24b7af;

},'CatmullRom':function(_0x80bd2b,_0x2e2944,_0x1211d6,_0x52e0a1,_0x5af297){
_0x80bd2b=0.5*(_0x1211d6-_0x80bd2b),_0x52e0a1=0.5*(_0x52e0a1-_0x2e2944);
var _0x4fa44f=_0x5af297*_0x5af297;
return(0x2*_0x2e2944-0x2*_0x1211d6+_0x80bd2b+_0x52e0a1)*_0x5af297*_0x4fa44f+(-0x3*_0x2e2944+0x3*_0x1211d6-0x2*_0x80bd2b-_0x52e0a1)*_0x4fa44f+_0x80bd2b*_0x5af297+_0x2e2944;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x251ed6=getQueryVariable('webview');
if(_0x251ed6)switch(_0x251ed6){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x251ed6=getQueryVariable('debug'))switch(_0x251ed6){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x146191,_0x26d1f7){
this['game']=_0x146191,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x26d1f7);

},'loadLevel':function(_0x31d5ff){
for(var _0x4e8cc5 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x269272=ig['domHandler']['getElementById']('#'+_0x4e8cc5);
ig['domHandler']['hide'](_0x269272);

}return this['currentLevel']=_0x31d5ff,this['game']['loadLevel'](this['levels'][_0x31d5ff]),!0x0;

},'loadLevelWithoutEntities':function(_0x4a1460){
return this['currentLevel']=_0x4a1460,this['game']['loadLevelWithoutEntities'](this['levels'][_0x4a1460]),!0x0;

},'append':function(_0x3bd4f6){
return newLevels=[],'object'===typeof _0x3bd4f6?(_0x3bd4f6['constructor']===[]['constructor']?newLevels=_0x3bd4f6:newLevels[0x0]=_0x3bd4f6,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0xfcd4ee){
var _0x480905=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0xfcd4ee&&(_0x480905=i);
return 0x0<=_0x480905?this['loadLevel'](_0x480905):!0x1;

},'firstLevel':function(){
return this['loadLevel'](0x0);

},'lastLevel':function(){
return this['loadLevel'](this['levels']['length']-0x1);

},'reloadLevel':function(){
return this['loadLevel'](this['currentLevel']);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.impact-storage')['requires']('impact.game')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0xf8cb9){
return null!==this['get'](_0xf8cb9);

},'initUnset':function(_0x16d187,_0x187026){
null===this['get'](_0x16d187)&&this['set'](_0x16d187,_0x187026);

},'get':function(_0x5df131){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5df131));

}catch(_0x30b81e){
return window['localStorage']['getItem'](_0x5df131);

}
},'getInt':function(_0x3af13c){
return~~this['get'](_0x3af13c);

},'getFloat':function(_0x182222){
return parseFloat(this['get'](_0x182222));

},'getBool':function(_0x5a3be3){
return!!this['get'](_0x5a3be3);

},'key':function(_0x55b4a4){
return this['isCapable']()?window['localStorage']['key'](_0x55b4a4):null;

},'set':function(_0x31481c,_0x3e4a73){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x31481c,JSON['stringify'](_0x3e4a73));

}catch(_0x39b50a){
console['log'](_0x39b50a);

}
},'setHighest':function(_0x265644,_0x3feaf7){
_0x3feaf7>this['getFloat'](_0x265644)&&this['set'](_0x265644,_0x3feaf7);

},'remove':function(_0x377112){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x377112);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'version':'1.0.0','enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2b4907){

}
},'requestFullscreen':function(){
var _0x184ca4=document['documentElement'];
_0x184ca4['requestFullscreen']?_0x184ca4['requestFullscreen']():_0x184ca4['webkitRequestFullscreen']?_0x184ca4['webkitRequestFullscreen']():_0x184ca4['mozRequestFullScreen']?_0x184ca4['mozRequestFullScreen']():_0x184ca4['msRequestFullscreen']?_0x184ca4['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x3c02c8){
var _0x1e097f=ig['Fullscreen']['divs'],_0x16d53a;
for(_0x16d53a in _0x1e097f)_0x1e097f=ig['domHandler']['getElementById']('#'+_0x16d53a),ig['domHandler']['hide'](_0x1e097f);
return this['parent'](_0x3c02c8);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3d7d56=ig['Fullscreen']['divs'],_0x43a0a9;
for(_0x43a0a9 in _0x3d7d56){
var _0x506234=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x533981=ig['domHandler']['getElementById']('#'+_0x43a0a9),_0x42b4ed=_0x3d7d56[_0x43a0a9]['entity_pos_x'],_0xadd224=_0x3d7d56[_0x43a0a9]['entity_pos_y'],_0x7a48bc=_0x3d7d56[_0x43a0a9]['width'],_0x2a29a0=_0x3d7d56[_0x43a0a9]['height'],_0x1357c4=ig['domHandler']['getElementById']('#canvas'),_0x5be52f=ig['domHandler']['getOffsets'](_0x1357c4);
ig['ua']['mobile']?(_0x1357c4=_0x5be52f['left'],_0x5be52f=_0x5be52f['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x42b4ed=Math['floor'](_0x1357c4+_0x42b4ed*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xadd224=Math['floor'](_0x5be52f+_0xadd224*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x7a48bc=Math['floor'](_0x7a48bc*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2a29a0=Math['floor'](_0x2a29a0*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x42b4ed=Math['floor'](_0x42b4ed*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xadd224=Math['floor'](_0xadd224*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x7a48bc=Math['floor'](_0x7a48bc*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2a29a0=Math['floor'](_0x2a29a0*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x1357c4=_0x5be52f['left'],_0x5be52f=_0x5be52f['top'],_0x42b4ed=Math['floor'](_0x1357c4+_0x42b4ed*_0x506234)+'px',_0xadd224=Math['floor'](_0x5be52f+_0xadd224*_0x506234)+'px',_0x7a48bc=Math['floor'](_0x7a48bc*_0x506234)+'px',_0x2a29a0=Math['floor'](_0x2a29a0*_0x506234)+'px'),ig['domHandler']['css'](_0x533981,{
'float':'left','position':'absolute','left':_0x42b4ed,'top':_0xadd224,'width':_0x7a48bc,'height':_0x2a29a0,'z-index':0x3
}),_0x3d7d56[_0x43a0a9]['font-size']&&ig['domHandler']['css'](_0x533981,{
'font-size':_0x3d7d56[_0x43a0a9]['font-size']*_0x506234+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0xec98eb,_0x175d68,_0x128536){
this['parent'](_0xec98eb,_0x175d68,_0x128536),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x4a63f6=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x4a63f6?(ig['domHandler']['show'](_0x4a63f6),ig['domHandler']['attr'](_0x4a63f6,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x2dd766,_0x54e47a){
_0x2dd766=this['pos']['x'],_0x54e47a=this['pos']['y'];
if(this['isReady']&&!(this['prevPos']['x']===_0x2dd766&&this['prevPos']['y']===_0x54e47a)){
ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'];
var _0x200fec=ig['domHandler']['getElementById']('#'+this['identifier']);
this['updateCSS'](_0x200fec),this['prevPos']['x']=_0x2dd766,this['prevPos']['y']=_0x54e47a;

}
},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x230914=this['identifier'],_0x34aed4=this['invisImagePath'],_0x4ce06e=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x4ce06e,'id',_0x230914),ig['domHandler']['attr'](_0x4ce06e,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x52b868=ig['domHandler']['create']('a'),_0x51aa38=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x51aa38,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x51aa38,'src',_0x34aed4),ig['domHandler']['addEvent'](_0x4ce06e,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x52b868,_0x51aa38),ig['domHandler']['appendChild'](_0x4ce06e,_0x52b868),ig['domHandler']['appendToBody'](_0x4ce06e),ig['Fullscreen']['divs'][_0x230914]={

},ig['Fullscreen']['divs'][_0x230914]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x230914]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x230914]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x230914]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x4ce06e);

},'updateCSS':function(_0x4d7085){
var _0x5521e4=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5dd0f0=ig['domHandler']['getElementById']('#canvas'),_0x5dd0f0=ig['domHandler']['getOffsets'](_0x5dd0f0),_0x3e176b=_0x5dd0f0['left'],_0x3ba5b7=_0x5dd0f0['top'];
console['log'](_0x5dd0f0['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5dd0f0=Math['floor'](_0x3e176b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3ba5b7=Math['floor'](_0x3ba5b7+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3e176b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5521e4=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5dd0f0=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3ba5b7=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3e176b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5521e4=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5dd0f0=ig['domHandler']['getElementById']('#canvas'),_0x5dd0f0=ig['domHandler']['getOffsets'](_0x5dd0f0),_0x3e176b=_0x5dd0f0['left'],_0x3ba5b7=_0x5dd0f0['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5dd0f0=Math['floor'](_0x3e176b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3ba5b7=Math['floor'](_0x3ba5b7+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3e176b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5521e4=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5dd0f0=Math['floor'](_0x3e176b+this['pos']['x']*_0x5521e4)+'px',_0x3ba5b7=Math['floor'](_0x3ba5b7+this['pos']['y']*_0x5521e4)+'px',_0x3e176b=Math['floor'](this['size']['x']*_0x5521e4)+'px',_0x5521e4=Math['floor'](this['size']['y']*_0x5521e4)+'px');
ig['domHandler']['css'](_0x4d7085,{
'float':'left','position':'absolute','left':_0x5dd0f0,'top':_0x3ba5b7,'width':_0x3e176b,'height':_0x5521e4,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x47baef,_0x1c76ba,_0x3d3471){
switch(_0x3d3471){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x47baef,_0x1c76ba);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x47baef,_0x1c76ba);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x47baef,_0x1c76ba);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x47baef,_0x1c76ba);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x47baef,_0x1c76ba);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x47baef,_0x1c76ba);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x47baef,_0x1c76ba);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x47baef,_0x1c76ba);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x47baef,_0x1c76ba);
default:return this['toAnchorDefault'](_0x47baef,_0x1c76ba);

}
},'toAnchorDefault':function(_0x537104,_0x55582e){
return{
'x':_0x537104+(this['width']-this['originalWidth'])/0x2,'y':_0x55582e+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x97440f,_0x147dac){
return{
'x':_0x97440f+this['halfWidth'],'y':_0x147dac+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x104e73,_0x229827){
return{
'x':_0x104e73,'y':_0x229827+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x2bb5cd,_0x4e9bec){
return{
'x':_0x2bb5cd+this['halfWidth'],'y':_0x4e9bec
};

},'toAnchorRightMiddle':function(_0x38ff27,_0x38652e){
return{
'x':_0x38ff27+this['width'],'y':_0x38652e+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x26e140,_0x58a791){
return{
'x':_0x26e140+this['halfWidth'],'y':_0x58a791+this['height']
};

},'toAnchorTopLeft':function(_0x5ec435,_0x45afa5){
return{
'x':_0x5ec435,'y':_0x45afa5
};

},'toAnchorBottomLeft':function(_0x2f79ea,_0x20384b){
return{
'x':_0x2f79ea,'y':_0x20384b+this['height']
};

},'toAnchorTopRight':function(_0x405447,_0x481045){
return{
'x':_0x405447+this['width'],'y':_0x481045
};

},'toAnchorBottomRight':function(_0x3d923f,_0x2e8d2d){
return{
'x':_0x3d923f+this['width'],'y':_0x2e8d2d+this['height']
};

},'fromPos':function(){

},'fromPosDefault':function(){

},'fromPosCenterMiddle':function(){

},'fromPosLeftMiddle':function(){

},'fromPosTopCenter':function(){

},'fromPosRightMiddle':function(){

},'fromPosBottomCenter':function(){

},'fromPosTopLeft':function(){

},'fromPosBottomLeft':function(){

},'fromPosTopRight':function(){

},'fromPosBottomRight':function(){

},'drawScaledImage':function(_0x21cf5d,_0x3151ff,_0x4ae9fa,_0x569fcc,_0x3777cc,_0x356960,_0x148d43){
_0x356960||(_0x356960=0x0),_0x148d43||(_0x148d43=0x0);
var _0xaa3880=ig['system']['context'];
_0xaa3880['save'](),_0xaa3880['translate'](_0x3151ff,_0x4ae9fa),(0x1!=_0x569fcc||0x1!=_0x3777cc)&&_0xaa3880['scale'](_0x569fcc,_0x3777cc),_0x21cf5d['draw'](-_0x21cf5d['width']*_0x356960,-_0x21cf5d['height']*_0x148d43),_0xaa3880['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x194c5a=window['innerWidth'],_0x258152=window['innerHeight'],_0x373001=_0x194c5a/_0x258152,_0x249677=this['originalResolution']['x']/this['originalResolution']['y'],_0x2f94e0=0x0,_0xc32343=0x0;
this['windowSize']=new Vector2(_0x194c5a,_0x258152),_0x373001<_0x249677?(_0x2f94e0=this['originalResolution']['x'],_0xc32343=_0x2f94e0/_0x373001,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0xc32343/this['originalResolution']['y']):(_0xc32343=this['originalResolution']['y'],_0x2f94e0=_0xc32343*_0x373001,ig['responsive']['scaleX']=_0x2f94e0/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x194c5a/_0x2f94e0,_0x258152/_0xc32343),this['desktop']['actualResolution']=new Vector2(_0x2f94e0,_0xc32343),this['mobile']['actualResolution']=new Vector2(_0x2f94e0,_0xc32343),this['desktop']['actualSize']=new Vector2(_0x194c5a,_0x258152),this['mobile']['actualSize']=new Vector2(_0x194c5a,_0x258152),ig['responsive']['width']=_0x2f94e0,ig['responsive']['height']=_0xc32343,ig['responsive']['halfWidth']=_0x2f94e0/0x2,ig['responsive']['halfHeight']=_0xc32343/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x4642a6=0x0;
_0x4642a6<this['coreDivsToResize']['length'];
_0x4642a6++){
var _0x4db4b3=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x4642a6]),_0x4bc46f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x30388b=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x4bc46f&&(_0x4bc46f=0x0),0x0>_0x30388b&&(_0x30388b=0x0),ig['domHandler']['resizeOffset'](_0x4db4b3,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x4bc46f,_0x30388b);

}for(var _0xd50552 in this['adsToResize'])_0x4642a6=ig['domHandler']['getElementById']('#'+_0xd50552),_0x4db4b3=ig['domHandler']['getElementById']('#'+_0xd50552+'-Box'),_0x4bc46f=(window['innerWidth']-this['adsToResize'][_0xd50552]['box-width'])/0x2+'px',_0x30388b=(window['innerHeight']-this['adsToResize'][_0xd50552]['box-height'])/0x2+'px',_0x4642a6&&ig['domHandler']['css'](_0x4642a6,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x4db4b3&&ig['domHandler']['css'](_0x4db4b3,{
'left':_0x4bc46f,'top':_0x30388b
});
_0x4642a6=ig['domHandler']['getElementById']('#canvas'),_0x4db4b3=ig['domHandler']['getOffsets'](_0x4642a6),_0x4642a6=_0x4db4b3['left'],_0x4db4b3=_0x4db4b3['top'],_0x4bc46f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0xd50552 in this['dynamicClickableEntityDivs'])_0x30388b=ig['domHandler']['getElementById']('#'+_0xd50552),ig['domHandler']['css'](_0x30388b,{
'float':'left','position':'absolute','left':Math['floor'](_0x4642a6+this['dynamicClickableEntityDivs'][_0xd50552]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x4db4b3+this['dynamicClickableEntityDivs'][_0xd50552]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0xd50552]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0xd50552]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0xd50552]['font-size']&&ig['domHandler']['css'](_0x30388b,{
'font-size':this['dynamicClickableEntityDivs'][_0xd50552]['font-size']*_0x4bc46f+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['onResizeScreen'](),ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x1a43eb=window['innerWidth'],_0x4cb4ea=window['innerHeight'],_0x3093e9=_0x1a43eb/_0x4cb4ea,_0x1af1bd=ig['responsive']['originalWidth'],_0x1f5735=ig['responsive']['originalHeight'],_0x3464f8=_0x1af1bd/_0x1f5735,_0xd58ed6=Math['max'](_0x1af1bd,_0x1f5735);
ig['ua']['mobile']&&(_0xd58ed6=0x280),minSize=Math['min'](_0x1af1bd,_0x1f5735),_0x3093e9>_0x3464f8?(_0x4cb4ea>_0x1f5735&&(_0x4cb4ea=_0x1f5735),_0x1a43eb=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4cb4ea),_0x1a43eb>_0xd58ed6&&(_0x1a43eb=_0xd58ed6),_0x4cb4ea=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1a43eb)):(_0x1a43eb>_0x1af1bd&&(_0x1a43eb=_0x1af1bd),_0x4cb4ea=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1a43eb),_0x4cb4ea>_0xd58ed6&&(_0x4cb4ea=_0xd58ed6),_0x1a43eb=Math['floor'](window['innerWidth']/window['innerHeight']*_0x4cb4ea)),_0x1af1bd=_0x3093e9=0x1,window['innerWidth']>_0xd58ed6&&(_0x3093e9=window['innerWidth']/_0xd58ed6),window['innerHeight']>_0xd58ed6&&(_0x1af1bd=window['innerHeight']/_0xd58ed6),wgl['system']['engine']['setSize'](_0x1a43eb,_0x4cb4ea),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x3093e9,_0x1af1bd)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0xd58ed6&&(ig['gameScene']['zoomFactor']=_0xd58ed6/minSize),ig['wglW']=_0x1a43eb,ig['wglH']=_0x4cb4ea,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x56a9bf,_0x7dc4e6,_0xf9620f){
this['parent'](_0x56a9bf,_0x7dc4e6,_0xf9620f),!this['anchorType']&&!_0xf9620f['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x56a9bf,this['anchoredPositionY']=_0x7dc4e6;

},'setAnchoredPosition':function(_0x48730d,_0x301ac9,_0x273deb){
_0x273deb||(_0x273deb='default'),this['anchorType']=_0x273deb,this['anchoredPositionX']=_0x48730d,this['anchoredPositionY']=_0x301ac9;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x475a96=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x475a96['x'],this['pos']['y']=_0x475a96['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.costum.ducle-plugins')['requires']('impact.entity')['defines'](function(){
ig['random']=function(_0x36237e,_0x36cd49){
return Math['round'](Math['random']()*(_0x36cd49-_0x36237e))+_0x36237e;

},ig['randomFloat']=function(_0x5935f4,_0x6c7df5,_0x395581){
return _0x395581=Math['pow'](0xa,_0x395581||0x4),Math['round']((Math['random']()*(_0x6c7df5-_0x5935f4)+_0x5935f4)*_0x395581)/_0x395581;

},ig['randomExcept']=function(_0x130738,_0x112157,_0x5d3e04){
var _0x2fe451=Math['round'](Math['random']()*(_0x112157-_0x130738))+_0x130738;
return _0x2fe451==_0x5d3e04?this['randomExcept'](_0x130738,_0x112157,_0x5d3e04):_0x2fe451;

},ig['randomExceptArr']=function(_0x2cc03c,_0xc17c3){
var _0x506f66=Math['round'](Math['random']()*(_0x2cc03c['length']-0x1));
return _0x2cc03c[_0x506f66]==_0xc17c3?this['randomExceptArr'](_0x2cc03c,_0xc17c3):_0x2cc03c[_0x506f66];

},ig['checkValidRange']=function(_0x8b9f15,_0x5a0bca,_0x393748){
return _0x5a0bca<=_0x8b9f15&&_0x8b9f15<=_0x393748;

},ig['isEmptyArray']=function(_0x4a2e8c){
return!('undefined'!=typeof _0x4a2e8c&&null!=_0x4a2e8c&&null!=_0x4a2e8c['length']&&0x0<_0x4a2e8c['length']);

},ig['distance']=function(_0x287a89,_0x27483b){
var _0x3aaaf5=_0x287a89['x']-_0x27483b['x'],_0x19ba3d=_0x287a89['y']-_0x27483b['y'];
return Math['sqrt'](_0x3aaaf5*_0x3aaaf5+_0x19ba3d*_0x19ba3d);

},ig['lineAndCircle']=function(_0xc42eac,_0x4712f3,_0x47a1b8,_0x5dbf6e,_0x128e99){
Math['abs'](_0xc42eac*_0x5dbf6e+_0x4712f3*_0x128e99+_0x47a1b8),Math['sqrt'](_0xc42eac*_0xc42eac+_0x4712f3*_0x4712f3);

},ig['twoPointAndCircle']=function(_0x1f1f34,_0x17f0cb,_0x48af83,_0x1c1ea0){
ig['lineAndCircle'](_0x1f1f34['y']-_0x17f0cb['y'],_0x17f0cb['x']-_0x1f1f34['x'],(_0x1f1f34['y']-_0x17f0cb['y'])*-_0x1f1f34['x']+(_0x17f0cb['x']-_0x1f1f34['x'])*-_0x1f1f34['y'],_0x48af83['x'],_0x48af83['y'],_0x1c1ea0);

},ig['getXWithYFromTwoPoint']=function(_0x30ff81,_0x45fe47,_0x1f8768){
return(-(_0x45fe47['x']-_0x30ff81['x'])*_0x1f8768-((_0x30ff81['y']-_0x45fe47['y'])*-_0x30ff81['x']+(_0x45fe47['x']-_0x30ff81['x'])*-_0x30ff81['y']))/(_0x30ff81['y']-_0x45fe47['y']);

},ig['isOdd']=function(_0x4dcd79){
return _0x4dcd79&0x1;

},ig['isNegative']=function(_0x3e715b){
return 0x0<=_0x3e715b?!0x0:!0x1;

},ig['inteceptCircleLineSeg']=function(_0x3c9f55,_0x5a0ff8){
var _0x30e24a,_0x347fca,_0xb4e6ae,_0x112b96,_0x3b1cb5,_0x4c04cb,_0x3d31a4;
_0xb4e6ae=_0x5a0ff8['p2']['x']-_0x5a0ff8['p1']['x'],_0x112b96=_0x5a0ff8['p2']['y']-_0x5a0ff8['p1']['y'],_0x30e24a=_0x5a0ff8['p1']['x']-_0x3c9f55['center']['x'],_0x347fca=_0x5a0ff8['p1']['y']-_0x3c9f55['center']['y'],_0x4c04cb=0x2*(_0xb4e6ae*_0xb4e6ae+_0x112b96*_0x112b96),_0x3b1cb5=-0x2*(_0xb4e6ae*_0x30e24a+_0x112b96*_0x347fca),_0x347fca=Math['sqrt'](_0x3b1cb5*_0x3b1cb5-0x2*_0x4c04cb*(_0x30e24a*_0x30e24a+_0x347fca*_0x347fca-_0x3c9f55['radius']*_0x3c9f55['radius']));
if(isNaN(_0x347fca))return[];
return _0x30e24a=(_0x3b1cb5-_0x347fca)/_0x4c04cb,_0x3b1cb5=(_0x3b1cb5+_0x347fca)/_0x4c04cb,_0x347fca={

},_0x3d31a4={

},_0x4c04cb=[],0x1>=_0x30e24a&&0x0<=_0x30e24a&&(_0x347fca['x']=_0x5a0ff8['p1']['x']+_0xb4e6ae*_0x30e24a,_0x347fca['y']=_0x5a0ff8['p1']['y']+_0x112b96*_0x30e24a,_0x4c04cb[0x0]=_0x347fca),0x1>=_0x3b1cb5&&0x0<=_0x3b1cb5&&(_0x3d31a4['x']=_0x5a0ff8['p1']['x']+_0xb4e6ae*_0x3b1cb5,_0x3d31a4['y']=_0x5a0ff8['p1']['y']+_0x112b96*_0x3b1cb5,_0x4c04cb[_0x4c04cb['length']]=_0x3d31a4),_0x4c04cb;

};

}),ig['baked']=!0x0,ig['module']('plugins.costum.common')['requires']('impact.game')['defines'](function(){
ig['randomInt']=function(_0x4fd7b5,_0xb9e5e2){
return Math['floor'](Math['random']()*(_0xb9e5e2-_0x4fd7b5+0x1))+_0x4fd7b5;

},ig['randomFloat']=function(_0x23d732,_0x2f226b,_0x298da9){
return _0x23d732=(Math['random']()*(_0x2f226b-_0x23d732)+_0x23d732)['toFixed'](_0x298da9?_0x298da9:0x1),parseFloat(_0x23d732);

},ig['deg2rad']=function(_0x7ec7de){
return _0x7ec7de*Math['PI']/0xb4;

},ig['rad2deg']=function(_0x32c062){
return 0xb4*_0x32c062/Math['PI'];

},ig['createCanvas2D']=function(_0x2387fb,_0x4ebadc){
var _0x1be091=document['createElement']('canvas');
return _0x1be091['width']=_0x2387fb,_0x1be091['height']=_0x4ebadc,_0x1be091['getContext']('2d');

},ig['getSound']=function(_0x4c780b){
return ig['soundHandler']&&ig['soundHandler']['sfxPlayer']?ig['soundHandler']['sfxPlayer']['soundList'][_0x4c780b]:console['warn']('Error');

},ig['intToHex']=function(_0x1b0934){
'string'==typeof _0x1b0934&&(_0x1b0934=parseInt(_0x1b0934));
if(!Number['isInteger'](_0x1b0934))return!0x1;
return _0x1b0934=Number(_0x1b0934)['toString'](0x10),0x2>_0x1b0934['length']&&(_0x1b0934='0'+_0x1b0934),_0x1b0934;

},ig['rgbToHex']=function(){

},ig['hexToRgb']=function(_0x374482,_0x1ef087){
var _0x3fdbd8,_0x4bc5c4;
if(/^#([A-Fa-f0-9]{
3
}){
1,2
}$/['test'](_0x374482))return _0x3fdbd8=_0x374482['substring'](0x1)['split'](''),0x3==_0x3fdbd8['length']&&(_0x3fdbd8=[_0x3fdbd8[0x0],_0x3fdbd8[0x0],_0x3fdbd8[0x1],_0x3fdbd8[0x1],_0x3fdbd8[0x2],_0x3fdbd8[0x2]]),_0x3fdbd8='0x'+_0x3fdbd8['join'](''),_0x4bc5c4=_0x1ef087||0x1,{
'r':_0x3fdbd8>>0x10&0xff,'g':_0x3fdbd8>>0x8&0xff,'b':_0x3fdbd8&0xff,'stringVer':function(){
return'rgba('+[this['r'],this['g'],this['b'],_0x4bc5c4]['join']()+')';

}
};
console['warn']('Bad\x20Hex');

},ig['drawRunLineRect']=function(_0xecc3aa,_0x1bd978,_0x460e80,_0xd8c156,_0x4c1672,_0x19e935,_0x8a349a,_0x53536f,_0x4e24c4){
var _0x4f25c3=0x2*(_0xd8c156+_0x4c1672);
for(_0x8a349a=_0x4f25c3/_0x8a349a*_0x53536f;
_0x8a349a>_0x4f25c3;
)_0x8a349a-=_0x4f25c3;
_0x4f25c3=_0x1bd978+_0xd8c156/0x2+_0x8a349a,_0x8a349a=_0x460e80,_0x53536f=_0x4f25c3-_0x19e935;
var _0x498d60=_0x8a349a;
state=tailLeft=left=0x0,_0x4f25c3>_0x1bd978+_0xd8c156&&(left=_0x4f25c3-(_0x1bd978+_0xd8c156),_0x4f25c3=_0x1bd978+_0xd8c156,_0x8a349a+=left,state=0x1),_0x8a349a>_0x460e80+_0x4c1672&&(left=_0x8a349a-(_0x460e80+_0x4c1672),_0x8a349a=_0x460e80+_0x4c1672,_0x4f25c3-=left,state=0x2),_0x4f25c3<_0x1bd978&&(left=_0x1bd978-_0x4f25c3,_0x4f25c3=_0x1bd978,_0x8a349a-=left,state=0x3),_0x8a349a<_0x460e80&&(left=_0x460e80-_0x8a349a,_0x8a349a=_0x460e80,_0x4f25c3+=left,state=0x4),_0xecc3aa['save'](),_0xecc3aa['beginPath'](),_0xecc3aa['moveTo'](_0x4f25c3,_0x8a349a);
switch(state){
case 0x1:_0x53536f=_0x4f25c3,_0x498d60=_0x8a349a-_0x19e935,_0x498d60<_0x460e80&&(_0x53536f=_0x4f25c3-(_0x460e80-_0x498d60),_0x498d60=_0x460e80,_0xecc3aa['lineTo'](_0x1bd978+_0xd8c156,_0x460e80));
break;
case 0x2:_0x53536f=_0x4f25c3+_0x19e935,_0x498d60=_0x8a349a,_0x53536f>_0x1bd978+_0xd8c156&&(_0x498d60=_0x8a349a-(_0x53536f-(_0x1bd978+_0xd8c156)),_0x53536f=_0x1bd978+_0xd8c156,_0xecc3aa['lineTo'](_0x1bd978+_0xd8c156,_0x460e80+_0x4c1672));
break;
case 0x3:_0x53536f=_0x4f25c3,_0x498d60=_0x8a349a+_0x19e935,_0x498d60>_0x460e80+_0x4c1672&&(_0x53536f=_0x4f25c3+(_0x498d60-(_0x460e80+_0x4c1672)),_0x498d60=_0x460e80+_0x4c1672,_0xecc3aa['lineTo'](_0x1bd978,_0x460e80+_0x4c1672));
break;
case 0x4:_0x53536f=_0x4f25c3-_0x19e935,_0x498d60=_0x8a349a,_0x53536f<_0x1bd978&&(_0x498d60=_0x8a349a+(_0x1bd978-_0x53536f),_0x53536f=_0x1bd978,_0xecc3aa['lineTo'](_0x1bd978,_0x460e80));

}_0xecc3aa['lineTo'](_0x53536f,_0x498d60),_0x1bd978=_0x4e24c4||{

},_0xecc3aa['lineWidth']=_0x1bd978['lineWidth']?_0x1bd978['lineWidth']:0x4,_0xecc3aa['shadowColor']=_0x1bd978['shadowColor']?_0x1bd978['shadowColor']:'#000',_0xecc3aa['shadowBlur']=_0x1bd978['shadowBlur']?_0x1bd978['shadowBlur']:0xa,_0xecc3aa['strokeStyle']=_0x1bd978['strokeStyle']?_0x1bd978['strokeStyle']:'#000',_0xecc3aa['stroke'](),_0xecc3aa['restore']();

},ig['deg2pointline']=function(_0x1214dc,_0x257cda,_0x428d63,_0x34d8b2){
return _0x1214dc=Math['atan2'](_0x34d8b2-_0x257cda,_0x428d63-_0x1214dc),ig['rad2deg'](_0x1214dc);

},getWindowToCanvas=function(_0x1e8d3f,_0x52581f){
var _0x340739=ig['system']['context']['canvas']['getBoundingClientRect']();
console['log'](_0x340739,_0x1e8d3f,_0x52581f),_0x340739=ig['system']['context']['getTransform']();
if(_0x340739['isIdentity'])return{
'x':_0x1e8d3f,'y':_0x52581f
};
return _0x340739=_0x340739['invertSelf'](),{
'x':Math['round'](_0x1e8d3f*_0x340739['a']+_0x52581f*_0x340739['c']+_0x340739['e']),'y':Math['round'](_0x1e8d3f*_0x340739['b']+_0x52581f*_0x340739['d']+_0x340739['f'])
};

},CanvasRenderingContext2D['prototype']['roundRect']=function(_0x52d519,_0x206dd5,_0x23e498,_0x7835fa,_0x114a8f,_0x20a951,_0x24d668){
var _0x2ab3db={
'upperLeft':0x0,'upperRight':0x0,'lowerLeft':0x0,'lowerRight':0x0
};
'undefined'==typeof _0x24d668&&(_0x24d668=!0x0);
if('object'===typeof _0x114a8f){
for(var _0x4aa86d in _0x114a8f)_0x2ab3db[_0x4aa86d]=_0x114a8f[_0x4aa86d];

}else{
if(!isNaN(_0x114a8f)){
for(_0x4aa86d in _0x2ab3db)_0x2ab3db[_0x4aa86d]=_0x114a8f;

}
}this['beginPath'](),this['moveTo'](_0x52d519+_0x2ab3db['upperLeft'],_0x206dd5),this['lineTo'](_0x52d519+_0x23e498-_0x2ab3db['upperRight'],_0x206dd5),this['quadraticCurveTo'](_0x52d519+_0x23e498,_0x206dd5,_0x52d519+_0x23e498,_0x206dd5+_0x2ab3db['upperRight']),this['lineTo'](_0x52d519+_0x23e498,_0x206dd5+_0x7835fa-_0x2ab3db['lowerRight']),this['quadraticCurveTo'](_0x52d519+_0x23e498,_0x206dd5+_0x7835fa,_0x52d519+_0x23e498-_0x2ab3db['lowerRight'],_0x206dd5+_0x7835fa),this['lineTo'](_0x52d519+_0x2ab3db['lowerLeft'],_0x206dd5+_0x7835fa),this['quadraticCurveTo'](_0x52d519,_0x206dd5+_0x7835fa,_0x52d519,_0x206dd5+_0x7835fa-_0x2ab3db['lowerLeft']),this['lineTo'](_0x52d519,_0x206dd5+_0x2ab3db['upperLeft']),this['quadraticCurveTo'](_0x52d519,_0x206dd5,_0x52d519+_0x2ab3db['upperLeft'],_0x206dd5),this['closePath'](),_0x24d668&&this['stroke'](),_0x20a951&&this['fill']();

};

}),ig['baked']=!0x0,ig['module']('plugins.costum.texture-pattern')['requires']('impact.image')['defines'](function(){
ig['Image']['inject']({
'canvasOff':null,'canvasCtx':null,'patterns':[],'tintCache':{

},'onload':function(_0x434e2b){
this['parent'](_0x434e2b),_0x434e2b=document['createElement']('canvas'),_0x434e2b['width']=this['width'],_0x434e2b['height']=this['height'];
var _0x1057c8=_0x434e2b['getContext']('2d');
this['canvasOff']=_0x434e2b,this['canvasCtx']=_0x1057c8,ig['packer']?this['drawCtx'](this['canvasCtx'],0x0,0x0):this['canvasCtx']['drawImage'](this['data'],0x0,0x0),this['canvasPattern']=this['canvasCtx']['createPattern'](this['canvasOff'],'no-repeat'),this['shadow']=this['getTintedImageCanvas']('#000');

},'drawImageTint':function(_0x42da6e,_0x51efb3,_0x2bfec7,_0x3e16ab,_0x2c747e,_0x11decf,_0x4175e3,_0x54cd91,_0x3818d2){
if(!ig['packer'])return console['warn']('Require\x20Texture\x20Packer\x20Plugin');
_0x51efb3=_0x51efb3?_0x51efb3:0x0,_0x2bfec7=_0x2bfec7?_0x2bfec7:0x0,0x3>=arguments['length']?this['drawTint'](_0x42da6e,_0x51efb3,_0x2bfec7):0x5>=arguments['length']?(_0x3e16ab=_0x3e16ab?_0x3e16ab:this['width'],_0x2c747e=_0x2c747e?_0x2c747e:this['height'],this['drawTint'](_0x42da6e,_0x51efb3,_0x2bfec7,0x0,0x0,this['width'],this['height'],_0x3e16ab,_0x2c747e)):(_0x3e16ab=_0x3e16ab?_0x3e16ab:this['width'],_0x2c747e=_0x2c747e?_0x2c747e:this['height'],_0x54cd91=_0x54cd91?_0x54cd91:this['width'],_0x3818d2=_0x3818d2?_0x3818d2:this['height'],this['drawTint'](_0x42da6e,_0x11decf?_0x11decf:0x0,_0x4175e3?_0x4175e3:0x0,_0x51efb3,_0x2bfec7,_0x3e16ab,_0x2c747e,_0x54cd91,_0x3818d2));

},'drawImageTintCtx':function(_0x2634dc,_0x5f31f3,_0x2d0672,_0x551353,_0x4a4224,_0x27f473,_0x49f70b,_0x3f0a1e,_0x144b3d,_0x5d2c47){
if(!ig['packer'])return console['warn']('Require\x20Texture\x20Packer\x20Plugin');
_0x2d0672=_0x2d0672?_0x2d0672:0x0,_0x551353=_0x551353?_0x551353:0x0,0x3>=arguments['length']?this['drawTintCtx'](_0x2634dc,_0x5f31f3,_0x2d0672,_0x551353):0x5>=arguments['length']?(_0x4a4224=_0x4a4224?_0x4a4224:this['width'],_0x27f473=_0x27f473?_0x27f473:this['height'],this['drawTintCtx'](_0x2634dc,_0x5f31f3,_0x2d0672,_0x551353,0x0,0x0,this['width'],this['height'],_0x4a4224,_0x27f473)):(_0x4a4224=_0x4a4224?_0x4a4224:this['width'],_0x27f473=_0x27f473?_0x27f473:this['height'],_0x144b3d=_0x144b3d?_0x144b3d:this['width'],_0x5d2c47=_0x5d2c47?_0x5d2c47:this['height'],this['drawTintCtx'](_0x2634dc,_0x5f31f3,_0x49f70b?_0x49f70b:0x0,_0x3f0a1e?_0x3f0a1e:0x0,_0x2d0672,_0x551353,_0x4a4224,_0x27f473,_0x144b3d,_0x5d2c47));

},'drawTintCtx':function(_0x3b18ae,_0x517bc6,_0x1a63e1,_0x2a5742,_0x332b96,_0x48ac5d,_0x269ee7,_0x276581,_0x2f37d3,_0x53c6b2){
if(_0x517bc6=this['getTintedImageCanvas'](_0x517bc6))_0x269ee7=_0x269ee7?_0x269ee7:this['width'],_0x276581=_0x276581?_0x276581:this['height'],_0x3b18ae['drawImage'](_0x517bc6,_0x332b96?_0x332b96:0x0,_0x48ac5d?_0x48ac5d:0x0,_0x269ee7,_0x276581,ig['system']['getDrawPos'](_0x1a63e1),ig['system']['getDrawPos'](_0x2a5742),_0x2f37d3?_0x2f37d3:_0x269ee7,_0x53c6b2?_0x53c6b2:_0x276581),ig['Image']['drawCount']++;

},'createPattern':function(_0x42017e,_0x29e618,_0x472197,_0x1e95f4){
_0x42017e=_0x42017e?_0x42017e:0x0,_0x29e618=_0x29e618?_0x29e618:0x0,_0x472197=_0x472197?_0x472197:this['width'],_0x1e95f4=_0x1e95f4?_0x1e95f4:this['height'];
var _0x3003ce=document['createElement']('canvas');
_0x3003ce['width']=_0x472197,_0x3003ce['height']=_0x1e95f4;
var _0x572b5f=_0x3003ce['getContext']('2d');
ig['packer']?this['drawImageCtx'](_0x572b5f,_0x42017e,_0x29e618,_0x472197,_0x1e95f4,0x0,0x0,_0x472197,_0x1e95f4):_0x572b5f['drawImage'](this['data'],_0x42017e,_0x29e618,_0x472197,_0x1e95f4,0x0,0x0,_0x472197,_0x1e95f4),this['patterns']['push'](_0x572b5f['createPattern'](_0x3003ce,'no-repeat'));

}
});

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'autoUpdateScale':!0x1,'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x5bd8a4,_0x37faef,_0x28ca89){
this['parent'](_0x5bd8a4,_0x37faef,_0x28ca89),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x5bd8a4=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x37faef=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x5bd8a4['chain'](_0x37faef),_0x5bd8a4['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x4810da){
for(k in dynamicClickableEntityDivs)if(k==_0x4810da)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x534bdd,_0x2176c9,_0x1fcde5){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x534bdd)?(ig['game']['showOverlay']([_0x534bdd]),$('#'+_0x534bdd)['find']('[href]')['attr']('href',_0x2176c9)):this['createClickableOutboundLayer'](_0x534bdd,_0x2176c9,'media/graphics/misc/invisible.png',_0x1fcde5));

},'createClickableOutboundLayer':function(_0x3ab8d3,_0x9a7c62,_0xd8dc20,_0x459d40){
var _0x219921=ig['$new']('div');
_0x219921['id']=_0x3ab8d3,document['body']['appendChild'](_0x219921),_0x219921=$('#'+_0x219921['id']),_0x219921['css']('float','left'),_0x219921['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x394814=window['innerHeight']/mobileHeight,_0x23e476=window['innerWidth']/mobileWidth;
_0x219921['css']('left',this['pos']['x']*_0x23e476),_0x219921['css']('top',this['pos']['y']*_0x394814),_0x219921['css']('width',this['size']['x']*_0x23e476),_0x219921['css']('height',this['size']['y']*_0x394814);

}else _0x394814=w/0x2-destW/0x2,_0x23e476=h/0x2-destH/0x2,console['log'](_0x394814,_0x23e476),_0x219921['css']('left',_0x394814+this['pos']['x']*multiplier),_0x219921['css']('top',_0x23e476+this['pos']['y']*multiplier),_0x219921['css']('width',this['size']['x']*multiplier),_0x219921['css']('height',this['size']['y']*multiplier);
_0x459d40?_0x219921['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x9a7c62+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xd8dc20+'\x27></a>'):_0x219921['html']('<a\x20href=\x27'+_0x9a7c62+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xd8dc20+'\x27></a>'),dynamicClickableEntityDivs[_0x3ab8d3]={

},dynamicClickableEntityDivs[_0x3ab8d3]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x3ab8d3]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x3ab8d3]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x3ab8d3]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.costum.entity-ui')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityUI=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'zIndex':0x270f,'alpha':0x1,'visible':!0x0,'initSize':{
'x':0x0,'y':0x0
},'scale':{
'x':0x1,'y':0x1
},'responsive':!0x0,'anchor':'center','align':'center','image':null,'init':function(_0x4492d5,_0xbcc864,_0x5574db){
this['parent'](_0x4492d5,_0xbcc864,_0x5574db),this['size']=new Vector2(this['size']['x'],this['size']['y']),this['scale']=new Vector2(this['scale']['x'],this['scale']['y']),this['pos']=new Vector2(_0x4492d5,_0xbcc864),this['image']&&(this['size']['x']=this['image']['width'],this['size']['y']=this['image']['height']),this['initScale']=this['scale']['clone'](),this['initSize']=this['size']['clone'](),this['initPos']=this['pos']['clone'](),this['scale']['set'](0x1,0x1),this['setup']();

},'setup':function(){

},'update':function(){
this['size']['x']=this['initSize']['x']*this['initScale']['x']*this['scale']['x'],this['size']['y']=this['initSize']['y']*this['initScale']['y']*this['scale']['y'],this['responsiveHandler'](),this['alignPosition']();

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x58d53c=ig['system']['context'];
_0x58d53c['save'](),0x1!=this['alpha']&&(_0x58d53c['globalAlpha']=this['alpha']);
if(this['image']){
var _0x56a82b=this['size']['x'],_0x3296dd=this['size']['y'];
ig['packer']?this['image']['drawImage'](this['pos']['x'],this['pos']['y'],_0x56a82b,_0x3296dd):_0x58d53c['drawImage'](this['image']['data'],this['pos']['x'],this['pos']['y'],_0x56a82b,_0x3296dd);

}_0x58d53c['restore']();

}
},'setImage':function(_0x14864b){
_0x14864b instanceof ig['Image']&&(this['image']=_0x14864b,this['initSize']['x']=this['image']['width'],this['initSize']['y']=this['image']['height']);

},'setScale':function(_0xf34b21,_0x31bb45){
0x2==arguments['length']?(this['scale']['x']=_0xf34b21,this['scale']['y']=_0x31bb45):0x1==arguments['length']&&(this['scale']={
'x':_0xf34b21,'y':_0xf34b21
});

},'setPos':function(_0x3ca766,_0x3bcb82){
this['initPos']['x']=_0x3ca766,this['initPos']['y']=_0x3bcb82;

},'addText':function(){

},'alignPosition':function(){
switch(this['align']){
case'center-middle':case'middle-center':case'middle':case'center':this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']-=this['size']['y']/0x2;
break;
case'top-right':case'right-top':this['pos']['x']-=this['size']['x'];
break;
case'top-center':case'center-top':case'top':this['pos']['x']-=this['size']['x']/0x2;
break;
case'right-middle':case'middle-right':case'right':this['pos']['x']-=this['size']['x'],this['pos']['y']-=this['size']['y']/0x2;
break;
case'left-middle':case'middle-left':case'left':this['pos']['y']-=this['size']['y']/0x2;
break;
case'bottom-right':case'right-bottom':this['pos']['x']+=this['size']['x'],this['pos']['y']+=this['size']['y'];
break;
case'bottom-left':case'left-bottom':this['pos']['y']+=this['size']['y'];
break;
case'bottom-center':case'center-bottom':case'bottom':this['pos']['x']-=this['size']['x']/0x2,this['pos']['y']+=this['size']['y'];

}
},'responsiveHandler':function(){
if(this['responsive']&&ig['responsive']){
var _0x5ec494=ig['responsive']['toAnchor'](this['initPos']['x'],this['initPos']['y'],this['anchor']);
this['pos']['x']=_0x5ec494['x'],this['pos']['y']=_0x5ec494['y'];

}else{
if(this['responsive'])switch(this['anchor']){
case'top-center':case'center-top':case'top':this['pos']['x']=ig['system']['width']/0x2+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-right':case'right-top':this['pos']['x']=ig['system']['width']+this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'top-left':case'left-top':this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];
break;
case'center-middle':case'middle-center':case'middle':case'center':this['pos']['x']=ig['system']['width']/0x2+this['initPos']['x'],this['pos']['y']=ig['system']['height']/0x2+this['initPos']['y'];
break;
case'left-middle':case'middle-left':case'left':this['pos']['x']=this['initPos']['x'],this['pos']['y']=ig['system']['height']/0x2+this['initPos']['y'];
break;
case'right-middle':case'middle-right':case'right':this['pos']['x']=ig['system']['width']+this['initPos']['x'],this['pos']['y']=ig['system']['height']/0x2+this['initPos']['y'];
break;
case'bottom-center':case'center-bottom':case'bottom':this['pos']['x']=ig['system']['width']/0x2+this['initPos']['x'],this['pos']['y']=ig['system']['height']+this['initPos']['y'];
break;
case'bottom-right':case'right-bottom':this['pos']['x']=ig['system']['width']+this['initPos']['x'],this['pos']['y']=ig['system']['height']+this['initPos']['y'];
break;
case'bottom-left':case'left-bottom':this['pos']['x']=this['initPos']['x'],this['pos']['y']=ig['system']['height']+this['initPos']['y'];
break;
default:this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}else this['pos']['x']=this['initPos']['x'],this['pos']['y']=this['initPos']['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('plugins.costum.entity-ui','plugins.data.vector')['defines'](function(){
EntityButton=EntityUI['extend']({
'tag':'button','clickable':!0x0,'visible':!0x0,'scaling':!0x0,'muteSfx':!0x1,'isHold':!0x1,'isHover':!0x1,'isClick':!0x1,'isTweening':!0x1,'sfxType':'click','size':{
'x':0xc8,'y':0x64
},'debugger':!0x1,'init':function(_0x396791,_0x505986,_0xd7175d){
this['parent'](_0x396791,_0x505986,_0xd7175d),this['onStart']();

},'update':function(){
this['parent'](),this['checkCollide']();

},'checkCollide':function(){
this['visible']&&this['clickable']&&(x=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'],y=ig['game']['io']['mouse']['pos']['y']+ig['game']['screen']['y'],x>=this['pos']['x']&&x<=this['pos']['x']+this['size']['x']&&y>=this['pos']['y']&&y<=this['pos']['y']+this['size']['y']?(this['isHover']||this['hover'](),this['isHover']=!0x0):(this['isHover']&&this['unhover'](),this['isHover']=!0x1));

},'draw':function(){
this['visible']&&(this['parent'](),this['drawDebug']());

},'drawDebug':function(){
this['debugger']&&(ig['system']['context']['save'](),ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']),ig['system']['context']['restore']());

},'hide':function(){
this['alpha']=0x0,this['visible']=!0x1;

},'show':function(){
this['visible']=!0x0,this['alpha']=0x1;

},'instantHide':function(){
console['log']('Instant'),this['visible']=!0x1;

},'instantShow':function(){
this['visible']=!0x0;

},'onStart':function(){

},'enable':function(){
this['clickable']=!0x0;

},'disable':function(){
this['clickable']=!0x1;

},'fxIn':function(){
this['setScale'](0.85);

},'fxOut':function(){
this['setScale'](0x1);

},'clicked':function(){
if(this['visible']&&this['clickable']&&(this['muteSfx']||ig['game']['playSfx']('click'),this['isClick']=!0x0,this['fxIn'](),this['onClick']instanceof Function))this['onClick']();

},'clicking':function(){
if(this['isClick']&&(this['isHold']=!0x0,this['onHold']instanceof Function))this['onHold']();

},'hover':function(){
if(this['onHover']instanceof Function)this['onHover']();

},'unhover':function(){
if(this['onLeaveHover']instanceof Function)this['onLeaveHover']();

},'outside':function(){

},'over':function(){

},'leave':function(){
if(this['isClick']&&(this['fxOut'](),this['onLeave']instanceof Function))this['onLeave']();

},'released':function(){
if(this['isClick']&&(this['isClick']=this['isHold']=!0x1,this['fxOut'](),this['onReleased']instanceof Function))this['onReleased']();

},'releasedOutside':function(){
if(this['isClick']&&(this['isClick']=this['isHold']=!0x1,this['fxOut'](),this['onReleasedOutside']instanceof Function))this['onReleasedOutside']();

},'onClick':function(){

},'onHold':function(){

},'onReleased':function(){

},'onReleasedOutside':function(){

},'onHover':function(){

},'onLeave':function(){

},'onShow':function(){

},'onHide':function(){

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'version':'1.0.0','pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1cf456){
this['pos']=new Vector2(_0x1cf456['pos']['x'],_0x1cf456['pos']['y']),this['size']=new Vector2(_0x1cf456['size']['x'],_0x1cf456['size']['y']);
var _0x560060='more-games',_0x2657a4='https://example.invalid',_0x22fcd1=!0x1;
_0x1cf456['div_layer_name']&&(_0x560060=_0x1cf456['div_layer_name']),_0x1cf456['link']&&(_0x2657a4=_0x1cf456['link']),_0x1cf456['newWindow']&&(_0x22fcd1=_0x1cf456['newWindow']),this['createClickableLayer'](_0x560060,_0x2657a4,_0x22fcd1);

},'createClickableLayer':function(_0x39da2b,_0x55843a,_0x4a4fdc){
this['identifier']=_0x39da2b;
var _0x1369d2=ig['domHandler']['getElementById']('#'+_0x39da2b);
_0x1369d2?(ig['domHandler']['show'](_0x1369d2),ig['domHandler']['attr'](_0x1369d2,'href',_0x55843a)):this['createClickableOutboundLayer'](_0x39da2b,_0x55843a,this['invisImagePath'],_0x4a4fdc);

},'update':function(_0x4c35fc,_0x3fc33f,_0x2de6c3,_0x494d19){
this['pos']['x']===_0x4c35fc&&this['pos']['y']===_0x3fc33f&&this['size']['x']===_0x2de6c3&&this['size']['y']===_0x494d19||(this['pos']['x']=_0x4c35fc,this['pos']['y']=_0x3fc33f,this['size']['x']=_0x2de6c3,this['size']['y']=_0x494d19,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],_0x4c35fc=ig['domHandler']['getElementById']('#'+this['identifier']),this['updateCSS'](_0x4c35fc));

},'createClickableOutboundLayer':function(_0xe44574,_0x357017,_0x20c75d,_0x432c2b){
var _0x321171=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x321171,'id',_0xe44574);
var _0x42e818=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x321171,'mousedown',function(_0x4e5167){
_0x4e5167['preventDefault']();

}),_0x432c2b?(ig['domHandler']['attr'](_0x42e818,'href',_0x357017),ig['domHandler']['attr'](_0x42e818,'target','_blank')):ig['domHandler']['attr'](_0x42e818,'href',_0x357017),_0x357017=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x357017,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x357017,'src',_0x20c75d),ig['domHandler']['addEvent'](_0x321171,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x42e818,_0x357017),ig['domHandler']['appendChild'](_0x321171,_0x42e818),ig['domHandler']['appendToBody'](_0x321171),ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe44574]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe44574]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe44574]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe44574]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0xe44574]['entity_pos_y']=this['pos']['y'],this['updateCSS'](_0x321171);

},'updateCSS':function(_0x3fd139){
var _0x4be12d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x1b7b68=ig['domHandler']['getElementById']('#canvas'),_0x16332d=ig['domHandler']['getOffsets'](_0x1b7b68),_0x1b7b68=_0x16332d['left'],_0x16332d=_0x16332d['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x1b7b68=Math['floor'](_0x1b7b68+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x16332d=Math['floor'](_0x16332d+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2f12da=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4be12d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x1b7b68=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16332d=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f12da=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4be12d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x1b7b68=ig['domHandler']['getElementById']('#canvas'),_0x16332d=ig['domHandler']['getOffsets'](_0x1b7b68),_0x1b7b68=_0x16332d['left'],_0x16332d=_0x16332d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x1b7b68=Math['floor'](_0x1b7b68+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16332d=Math['floor'](_0x16332d+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2f12da=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4be12d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x1b7b68=Math['floor'](_0x1b7b68+this['pos']['x']*_0x4be12d)+'px',_0x16332d=Math['floor'](_0x16332d+this['pos']['y']*_0x4be12d)+'px',_0x2f12da=Math['floor'](this['size']['x']*_0x4be12d)+'px',_0x4be12d=Math['floor'](this['size']['y']*_0x4be12d)+'px');
ig['domHandler']['css'](_0x3fd139,{
'float':'left','position':'absolute','left':_0x1b7b68,'top':_0x16332d,'width':_0x2f12da,'height':_0x4be12d,'z-index':0x3
});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0xccd977,_0x1c92c5,_0x282a0b){
this['parent'](_0xccd977,_0x1c92c5,_0x282a0b);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x282a0b&&_0x282a0b['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x282a0b['div_layer_name']?_0x282a0b['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x49cf84=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x49cf84);

},'hide':function(){
var _0x1b8a35=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1b8a35);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x4fe40d,_0x3b6a3a,_0x5bc275){
this['parent'](_0x4fe40d,_0x3b6a3a,_0x5bc275);
if(_0x5bc275)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x4fe40d=_0x5bc275['div_layer_name'],console['log']('settings.centralize:',_0x5bc275['centralize']),_0x5bc275['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x4fe40d='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x4fe40d,'centralize':centralize
});

}catch(_0x3e3853){
console['log'](_0x3e3853);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-linked')['requires']('game.entities.buttons.button','plugins.data.vector')['defines'](function(){
EntityButtonLink=EntityButton['extend']({
'upperLinked':null,'belowLinked':null,'offsetPosY':0xa,'isLinkActive':!0x1,'linkWith':function(_0x14599d){
this['pos']['y']>_0x14599d['pos']['y']?this['upperLinked']=_0x14599d:this['belowLinked']=_0x14599d;

},'update':function(){
this['parent']();

},'onLinkActivated':function(){

},'active':function(){

},'linkedCall':function(){

},'updateLinkedPos':function(){
this['upperLinked']&&(this['upperLinked']['pos']['y']=this['pos']['y']-this['offsetPosY']-this['upperLinked']['size']['y'],this['upperLinked']['alignTextPosition']()),this['belowLinked']&&(this['belowLinked']['pos']['y']=this['pos']['y']+this['offsetPosY']+this['size']['y'],this['belowLinked']['alignTextPosition']());

},'onStart':function(){

},'hover':function(){
if(this['onHover']instanceof Function)this['onHover']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-text')['requires']('game.entities.buttons.button-linked','plugins.data.vector')['defines'](function(){
EntityButtonText=EntityButtonLink['extend']({
'tag':'button-text','size':{
'x':0x15e,'y':0x8c
},'offsetText':{
'x':0x0,'y':0x0
},'spaceText':{
'x':0x28,'y':0x0
},'textPos':{
'x':0x0,'y':0x0
},'text':'','textAlign':'center','fontSize':0x64,'fontColor':'#fff','fontStyle':'rajdhani','fontAlign':'center','fontWeight':'normal','fontVerticalAlign':'middle','solidImage':!0x0,'imageColor':'#000','stroke':!0x1,'strokeSize':0x1,'strokeColor':'#000','tripleGrdColor':!0x1,'data':{

},'debugger':!0x1,'_fontSize':0x0,'init':function(_0x15b877,_0x1606c8,_0x274aae){
this['parent'](_0x15b877,_0x1606c8,_0x274aae),this['_fontSize']=this['fontSize'];

},'update':function(){
this['parent'](),this['alignTextPosition']();

},'fxIn':function(){
this['setScale'](0.85),this['fontSize']=0.8*this['_fontSize'];

},'fxOut':function(){
this['setScale'](0x1),this['fontSize']=this['_fontSize'];

},'draw':function(){
if(this['visible']){
var _0x2e76ce=ig['system']['context'];
0x1!=this['alpha']&&(_0x2e76ce['globalAlpha']=this['alpha']);
if(null==this['image']&&this['solidImage']){
_0x2e76ce['save']();
var _0x560a7a=this['size']['x']+0x0,_0x5d231b=this['size']['y'],_0x50b272=this['pos']['x']-0x0,_0x3ae439=this['pos']['y'],_0x202d47=ig['hexToRgb'](this['imageColor']),_0x3f8a14=_0x2e76ce['createLinearGradient'](_0x50b272,0x0,_0x50b272+_0x560a7a,0x0);
this['tripleGrdColor']?(_0x3f8a14['addColorStop'](0x0,'rgba('+[_0x202d47['r'],_0x202d47['g'],_0x202d47['b']]['join']()+',0)'),_0x3f8a14['addColorStop'](0.4,this['imageColor']),_0x3f8a14['addColorStop'](0.6,this['imageColor']),_0x3f8a14['addColorStop'](0x1,'rgba('+[_0x202d47['r'],_0x202d47['g'],_0x202d47['b']]['join']()+',0)')):(_0x3f8a14['addColorStop'](0x0,'rgba('+[_0x202d47['r'],_0x202d47['g'],_0x202d47['b']]['join']()+',0)'),_0x3f8a14['addColorStop'](0x1,this['imageColor'])),_0x2e76ce['fillStyle']=_0x3f8a14,_0x2e76ce['fillRect'](_0x50b272,_0x3ae439,_0x560a7a,_0x5d231b),_0x2e76ce['restore']();

}_0x2e76ce['save'](),_0x2e76ce['fillStyle']='#000',_0x2e76ce['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],_0x2e76ce['textAlign']=this['fontAlign'],_0x2e76ce['textBaseline']=this['fontVerticalAlign'],_0x2e76ce['fillText'](this['text'],this['textPos']['x']+this['offsetText']['x']-0x2,this['textPos']['y']+this['offsetText']['y']+0x3),_0x2e76ce['fillStyle']=this['fontColor'],_0x2e76ce['fillText'](this['text'],this['textPos']['x']+this['offsetText']['x'],this['textPos']['y']+this['offsetText']['y']),this['drawDebug'](),_0x2e76ce['restore']();

}
},'alignTextPosition':function(){
this['textPos']={
'x':this['pos']['x'],'y':this['pos']['y']
};
switch(this['textAlign']){
case'center-middle':case'middle-center':case'middle':case'center':this['textPos']['x']+=this['size']['x']/0x2,this['textPos']['y']+=this['size']['y']/0x2;
break;
case'top-right':case'right-top':this['textPos']['x']+=this['size']['x'];
break;
case'top-center':case'center-top':case'top':this['textPos']['x']+=this['size']['x']/0x2;
break;
case'right-middle':case'middle-right':case'right':this['textPos']['x']+=this['size']['x'],this['textPos']['y']+=this['size']['y']/0x2;
break;
case'left-middle':case'middle-left':case'left':this['textPos']['y']+=this['size']['y']/0x2;
break;
case'bottom-right':case'right-bottom':this['textPos']['x']+=this['size']['x'],this['textPos']['y']+=this['size']['y'];
break;
case'bottom-left':case'left-bottom':this['textPos']['y']+=this['size']['y'];
break;
case'bottom-center':case'center-bottom':case'bottom':this['textPos']['x']+=this['size']['x']/0x2,this['textPos']['y']+=this['size']['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button-text','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButtonText['extend']({
'gravityFactor':0x0,'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x5cd36c,_0x43d02c,_0x34ab35){
this['parent'](_0x5cd36c,_0x43d02c,_0x34ab35),ig['global']['wm']||(this['div_layer_name']=_0x34ab35['div_layer_name']?_0x34ab35['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']&&(this['clickableLayer']['size']=this['size'],this['clickableLayer']['update'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));

},'enable':function(){
this['parent'](),this['showDiv']();

},'disable':function(){
this['parent'](),this['hideDiv']();

},'show':function(){
this['parent'](),this['showDiv']();

},'hide':function(){
this['parent'](),this['hideDiv']();

},'showDiv':function(){
var _0x3a88b8=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x3a88b8&&ig['domHandler']['show'](_0x3a88b8);

},'hideDiv':function(){
var _0xa4e924=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xa4e924&&ig['domHandler']['hide'](_0xa4e924);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1d141c){
this['objectArray']['push'](_0x1d141c);

},'clickObject':function(_0x298db8){
this['isFirstPressed']&&'function'==typeof _0x298db8['clicked']&&(_0x298db8['clicked'](),this['addToClickedObjectList'](_0x298db8)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x298db8['clicking']&&_0x298db8['clicking'](),this['isReleased']&&'function'==typeof _0x298db8['released']&&(_0x298db8['released'](),this['removeFromClickedObjectList'](_0x298db8));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x2f94c3=null,_0x5e0633=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x5e0633&&(_0x5e0633=this['objectArray'][a]['zIndex'],_0x2f94c3=this['objectArray'][a]);
if(null!=_0x2f94c3)null!=this['hoveringItem']?this['hoveringItem']!=_0x2f94c3&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2f94c3['over']&&_0x2f94c3['over']()):'function'==typeof _0x2f94c3['over']&&_0x2f94c3['over'](),this['hoveringItem']=_0x2f94c3,this['clickObject'](_0x2f94c3),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2f94c3=0x0;
_0x2f94c3<this['clickedObjectList']['length'];
_0x2f94c3++)_0x5e0633=this['clickedObjectList'][_0x2f94c3],'function'==typeof _0x5e0633['releasedOutside']&&_0x5e0633['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4d2c0b){
this['clickedObjectList']['push'](_0x4d2c0b);

},'removeFromClickedObjectList':function(_0x3ecd04){
for(var _0x3366ad=[],_0x583ab2=0x0;
_0x583ab2<this['clickedObjectList']['length'];
_0x583ab2++){
var _0x338880=this['clickedObjectList'][_0x583ab2];
_0x338880!=_0x3ecd04&&_0x3366ad['push'](_0x338880);

}this['clickedObjectList']=_0x3366ad;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2d08c8,_0x914426,_0x562eb1){
this['parent'](_0x2d08c8,_0x914426,_0x562eb1);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x768f11,_0x3ca29a,_0x227943){
this['parent'](_0x768f11,_0x3ca29a,_0x227943),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x1c1f0b){
for(k in dynamicClickableEntityDivs)if(k==_0x1c1f0b)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x40752d,_0xac425,_0x501247){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x40752d)?(ig['game']['showOverlay']([_0x40752d]),$('#'+_0x40752d)['find']('[href]')['attr']('href',_0xac425)):this['createClickableOutboundLayer'](_0x40752d,_0xac425,'media/graphics/misc/invisible.png',_0x501247));

},'createClickableOutboundLayer':function(_0x99b6e0,_0x183c2e,_0x4c3666,_0x4d2c37){
var _0x42e8c3=ig['$new']('div');
_0x42e8c3['id']=_0x99b6e0,document['body']['appendChild'](_0x42e8c3),$('#'+_0x42e8c3['id'])['css']('float','left'),$('#'+_0x42e8c3['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x42e8c3['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x42e8c3['id'])['css']('position','absolute');
var _0x5d6e3c=w/0x2-destW/0x2,_0x471aa8=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x42e8c3['id'])['css']('left',this['pos']['x']),$('#'+_0x42e8c3['id'])['css']('top',this['pos']['y'])):($('#'+_0x42e8c3['id'])['css']('left',_0x5d6e3c+this['pos']['x']*multiplier),$('#'+_0x42e8c3['id'])['css']('top',_0x471aa8+this['pos']['y']*multiplier)),_0x4d2c37?$('#'+_0x42e8c3['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x183c2e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4c3666+'\x27></a>'):$('#'+_0x42e8c3['id'])['html']('<a\x20href=\x27'+_0x183c2e+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4c3666+'\x27></a>'),dynamicClickableEntityDivs[_0x99b6e0]={

},dynamicClickableEntityDivs[_0x99b6e0]['width']=$('#'+_0x42e8c3['id'])['width'](),dynamicClickableEntityDivs[_0x99b6e0]['height']=$('#'+_0x42e8c3['id'])['height'](),dynamicClickableEntityDivs[_0x99b6e0]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x99b6e0]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x15d659=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x15d659['length'];
i++)_0x15d659[i]!=this&&(_0x15d659[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x3f57f1=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3f57f1['length'];
i++)_0x3f57f1[i]!=this&&(_0x3f57f1[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x20b432,_0x812ed3,_0x3a0b74){
this['parent'](_0x20b432,_0x812ed3,_0x3a0b74),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
this['addLocalTweenTo'](this['logoShield'],{
'scaleX':0x2,'scaleY':0x2
},0.5,this['backOut']),this['addLocalTweenTo'](this['logoShield'],{
'alpha':0x1
},0.2,this['quadOut']),ig['soundHandler']['sfxPlayer']['play']('logosplash1'),this['addLocalDelayedCall'](0.4,function(){
this['addLocalTweenTo'](this['letterM'],{
'scaleX':0x2,'scaleY':0x2
},0.5,this['backOut']),this['addLocalTweenTo'](this['letterM'],{
'alpha':0x1
},0.2,this['quadOut']),ig['soundHandler']['sfxPlayer']['play']('logosplash1'),this['addLocalDelayedCall'](0.2,function(){
ig['soundHandler']['sfxPlayer']['play']('logosplash2');

}['bind'](this)),this['addLocalDelayedCall'](0.6,function(){
this['addLocalTweenTo'](this['logoShield'],{
'scaleX':0x1,'scaleY':0x1
},0.4,this['quartOut']),this['addLocalTweenTo'](this['logoShield'],{
'x':this['logoOriX'],'y':this['logoOriY']
},0.4,this['quadOut']),this['addLocalTweenTo'](this['letterM'],{
'scaleX':0x1,'scaleY':0x1
},0.4,this['quartOut']),this['addLocalTweenTo'](this['letterM'],{
'x':this['logoOriX'],'y':this['logoOriY']
},0.4,this['quadOut']),this['addLocalTweenTo'](this['text'],{
'x':this['textOriX']
},0.8,this['backOut']),this['addLocalDelayedCall'](0x2,function(){
this['addLocalTweenTo'](this['logoShield'],{
'alpha':0x0
},0.6,this['quadOut']),this['addLocalTweenTo'](this['text'],{
'alpha':0x0
},0.6,this['quadOut']),this['addLocalDelayedCall'](1.3,function(){
this['playBgm'](),ig['game']['director']['nextLevel']();

}['bind'](this));

}['bind'](this));

}['bind'](this));

}['bind'](this));

}['bind'](this));

},'addObject':function(_0x5dc8e2,_0x487d4c,_0x9d712d,_0x2393ae,_0x51132d){
return _0x5dc8e2={
'x':_0x487d4c,'y':_0x9d712d,'width':_0x2393ae,'height':_0x51132d,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x5dc8e2
},this['objects']['push'](_0x5dc8e2),_0x5dc8e2;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x3391cf=ig['system']['tick'];
_0x3391cf>0x1/0x3c&&(_0x3391cf=0x1/0x3c),this['updateLocalTween'](_0x3391cf),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3548b2){

}
},'addLocalDelayedCall':function(_0x2aa707,_0x26356b){
this['addLocalTweenTo'](null,{

},_0x2aa707,this['easeNone'],0x0,_0x26356b);

},'addLocalTweenTo':function(_0x4d23fe,_0x4efc17,_0x173a91,_0x484530,_0x3ad542,_0x1ae79f){
'undefined'==typeof _0x3ad542&&(_0x3ad542=0x0),'undefined'==typeof _0x484530&&(_0x484530=this['easeNone']),'undefined'==typeof _0x1ae79f&&(_0x1ae79f=null),_0x173a91={
'obj':_0x4d23fe,'endProperties':_0x4efc17,'duration':_0x173a91,'easing':_0x484530,'delay':_0x3ad542,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x1ae79f
};
for(var _0x472b7a in _0x4efc17)Object['hasOwnProperty']['call'](_0x4efc17,_0x472b7a)&&(_0x173a91['startProperties'][_0x472b7a]=_0x4d23fe[_0x472b7a],_0x173a91['deltaProperties'][_0x472b7a]=_0x4efc17[_0x472b7a]-_0x4d23fe[_0x472b7a]);
this['localTweens']['push'](_0x173a91);

},'updateLocalTween':function(_0x5dc8a9){
for(var _0x5ee7a3=0x0;
_0x5ee7a3<this['localTweens']['length'];
_0x5ee7a3++){
var _0x1d2eff=this['localTweens'][_0x5ee7a3];
if(0x0<_0x1d2eff['delay'])_0x1d2eff['delay']-=_0x5dc8a9;
else{
_0x1d2eff['elapsed']+=_0x5dc8a9;
for(var _0x53b164 in _0x1d2eff['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x1d2eff['deltaProperties'],_0x53b164)){
var _0x4ccca8=_0x1d2eff['deltaProperties'][_0x53b164],_0x227497=_0x1d2eff['startProperties'][_0x53b164],_0xc7b2b5=_0x1d2eff['easing'],_0x3c9bae=_0x1d2eff['elapsed']/_0x1d2eff['duration'];
0x1<_0x3c9bae&&(_0x3c9bae=0x1),_0x3c9bae=_0xc7b2b5(_0x3c9bae),_0x1d2eff['obj'][_0x53b164]=_0x227497+_0x4ccca8*_0x3c9bae;

}if(_0x1d2eff['elapsed']>=_0x1d2eff['duration']&&(this['localTweens']['splice'](_0x5ee7a3,0x1),_0x5ee7a3--,_0x1d2eff['onComplete']))_0x1d2eff['onComplete']();

}
}
},'quadOut':function(_0x1ca765){
return-_0x1ca765*(_0x1ca765-0x2);

},'quartOut':function(_0x358d08){
return-(--_0x358d08*_0x358d08*_0x358d08*_0x358d08-0x1);

},'backOut':function(_0x2271a1){
return(_0x2271a1-=0x1)*_0x2271a1*(2.70158*_0x2271a1+1.70158)+0x1;

},'easeNone':function(_0x186c9f){
return _0x186c9f;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x3f7c13=ig['system']['context'];
_0x3f7c13['fillStyle']='#ffffff',_0x3f7c13['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x3f7c13=0x0;
_0x3f7c13<this['objects']['length'];
_0x3f7c13++){
var _0x42d66e=this['objects'][_0x3f7c13];
0x1<_0x42d66e['alpha']&&(_0x42d66e['alpha']=0x1);
if(0x0!=_0x42d66e['scaleX']&&0x0!=_0x42d66e['scaleY']&&0x0<_0x42d66e['alpha'])this[_0x42d66e['drawFunctionName']](_0x42d66e);

}
}
},'drawLogoShield':function(_0x13d60f){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1,this['logoCanvas']['height']=Math['floor'](Math['max'](ig['system']['width'],ig['system']['height']))+0x1);
var _0x62006f=this['logoCanvas']['getContext']('2d'),_0x3960a4=_0x13d60f['width']*_0x13d60f['scaleX'],_0x137337=_0x13d60f['height']*_0x13d60f['scaleY'],_0x49bb4f=0x0,_0x277352=0x0;
_0x62006f['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x62006f['save'](),_0x62006f['fillStyle']='#e35026',_0x62006f['beginPath'](),_0x62006f['moveTo'](_0x49bb4f+0.06*_0x3960a4,_0x277352),_0x62006f['lineTo'](_0x49bb4f+0.94*_0x3960a4,_0x277352),_0x62006f['lineTo'](_0x49bb4f+0.86*_0x3960a4,_0x277352+0.89*_0x137337),_0x62006f['lineTo'](_0x49bb4f+0.5*_0x3960a4,_0x277352+_0x137337),_0x62006f['lineTo'](_0x49bb4f+0.14*_0x3960a4,_0x277352+0.89*_0x137337),_0x62006f['closePath'](),_0x62006f['fill'](),_0x62006f['fillStyle']='#ee652b',_0x62006f['beginPath'](),_0x62006f['moveTo'](_0x49bb4f+0.5*_0x3960a4,_0x277352+0.07*_0x137337),_0x62006f['lineTo'](_0x49bb4f+0.86*_0x3960a4,_0x277352+0.07*_0x137337),_0x62006f['lineTo'](_0x49bb4f+0.79*_0x3960a4,_0x277352+0.84*_0x137337),_0x62006f['lineTo'](_0x49bb4f+0.5*_0x3960a4,_0x277352+0.92*_0x137337),_0x62006f['closePath'](),_0x62006f['fill'](),_0x62006f['restore'](),_0x49bb4f=ig['system']['width']/0x2+_0x13d60f['x']-_0x3960a4/0x2,_0x277352=ig['system']['height']/0x2+_0x13d60f['y']-_0x137337/0x2,_0x62006f=ig['system']['context'],_0x62006f['globalAlpha']=_0x13d60f['alpha'],_0x62006f['drawImage'](this['logoCanvas'],0x0,0x0,_0x3960a4,_0x137337,_0x49bb4f,_0x277352,_0x3960a4,_0x137337),_0x62006f['globalAlpha']=0x1;

},'drawLetterM':function(_0x8390c0){
var _0x37fb6d=ig['system']['context'],_0x38b2a0=_0x8390c0['width']*_0x8390c0['scaleX'],_0x1a369c=_0x8390c0['height']*_0x8390c0['scaleY'],_0x4fcae7=ig['system']['width']/0x2+_0x8390c0['x']-_0x38b2a0/0x2,_0xa5c959=ig['system']['height']/0x2+_0x8390c0['y']-_0x1a369c/0x2;
_0x37fb6d['save'](),_0x37fb6d['globalAlpha']=_0x8390c0['alpha'],_0x37fb6d['fillStyle']='#ffffff',_0x37fb6d['beginPath'](),_0x37fb6d['moveTo'](_0x4fcae7+0.25*_0x38b2a0,_0xa5c959+0.2*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.4*_0x38b2a0,_0xa5c959+0.2*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.5*_0x38b2a0,_0xa5c959+0.37*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.6*_0x38b2a0,_0xa5c959+0.2*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.75*_0x38b2a0,_0xa5c959+0.2*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.75*_0x38b2a0,_0xa5c959+0.7*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.6*_0x38b2a0,_0xa5c959+0.7*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.6*_0x38b2a0,_0xa5c959+0.45*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.5*_0x38b2a0,_0xa5c959+0.63*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.4*_0x38b2a0,_0xa5c959+0.45*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.4*_0x38b2a0,_0xa5c959+0.7*_0x1a369c),_0x37fb6d['lineTo'](_0x4fcae7+0.25*_0x38b2a0,_0xa5c959+0.7*_0x1a369c),_0x37fb6d['closePath'](),_0x37fb6d['fill'](),_0x37fb6d['globalAlpha']=0x1,_0x37fb6d['restore']();

},'drawText':function(_0x516aab){
if(ig['splashLogoFontLoaded']){
var _0x78ec05=ig['system']['context'],_0x22186a=_0x516aab['height']*_0x516aab['scaleY'],_0x28f853=ig['system']['width']/0x2+_0x516aab['x'],_0x25ec0f=ig['system']['height']/0x2+_0x516aab['y'];
_0x78ec05['save'](),_0x78ec05['globalAlpha']=_0x516aab['alpha'],_0x516aab=Math['round'](0x73/0x98*_0x22186a);
var _0x617205=Math['round'](0x3e/0x98*_0x22186a);
_0x78ec05['textAlign']='left',_0x78ec05['fillStyle']='#316198',_0x78ec05['font']=_0x516aab+'px\x20logofont',_0x78ec05_0x78ec05['font']=_0x617205+'px\x20logofont',_0x78ec05['fillText']('HTML5\x20gaming\x20solutions',_0x28f853-0.02*_0x617205,_0x25ec0f+_0x22186a-0.1*_0x617205),_0x78ec05['globalAlpha']=0x1,_0x78ec05['restore']();

}
},'drawCover':function(_0x525a83){
var _0x307a0a=ig['system']['context'],_0x31031f=ig['system']['width']/0x2+_0x525a83['x'];
_0x307a0a['save'](),_0x307a0a['globalAlpha']=_0x525a83['alpha'],_0x307a0a['fillStyle']='#ffffff',_0x307a0a['fillRect'](_0x31031f-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x307a0a['globalAlpha']=0x1,_0x307a0a['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x77f64e=function(_0x21838d,_0x19e5c1){
document['addEventListener']?_0x21838d['addEventListener']('scroll',_0x19e5c1,!0x1):_0x21838d['attachEvent']('scroll',_0x19e5c1);

},_0x36123d=function(_0x4bdddf){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x4bdddf)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['c']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['f']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
',this['h']['style']['cssText']='display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
',this['b']['appendChild'](this['h']),this['c']['appendChild'](this['f']),this['a']['appendChild'](this['b']),this['a']['appendChild'](this['c']);

},_0x58ecaa=function(_0xbe2691,_0x1bc3eb){
_0xbe2691['a']['style']['cssText']='max-width:none;
min-width:20px;
min-height:20px;
display:inline-block;
overflow:hidden;
position:absolute;
width:auto;
margin:0;
padding:0;
top:-999px;
white-space:nowrap;
font-synthesis:none;
font:'+_0x1bc3eb+';
';

},_0x1bd345=function(_0x3fdbb3){
var _0x144078=_0x3fdbb3['a']['offsetWidth'],_0x350394=_0x144078+0x64;
return _0x3fdbb3['f']['style']['width']=_0x350394+'px',_0x3fdbb3['c']['scrollLeft']=_0x350394,_0x3fdbb3['b']['scrollLeft']=_0x3fdbb3['b']['scrollWidth']+0x64,_0x3fdbb3['g']!==_0x144078?(_0x3fdbb3['g']=_0x144078,!0x0):!0x1;

},_0x86b0f5=function(_0x14b2db,_0x1b2d0b){
function _0x1caf14(){
var _0x1ab687=_0x569558;
_0x1bd345(_0x1ab687)&&_0x1ab687['a']['parentNode']&&_0x1b2d0b(_0x1ab687['g']);

}var _0x569558=_0x14b2db;
_0x77f64e(_0x14b2db['b'],_0x1caf14),_0x77f64e(_0x14b2db['c'],_0x1caf14),_0x1bd345(_0x14b2db);

},_0xf23c8f=function(_0x247c18,_0x4441e0){
var _0x2e3f49=_0x4441e0||{

};
this['family']=_0x247c18,this['style']=_0x2e3f49['style']||'normal',this['weight']=_0x2e3f49['weight']||'normal',this['stretch']=_0x2e3f49['stretch']||'normal';

},_0x1ddfb4=function(){
return null===_0x150cfc&&(_0x150cfc=!!document['fonts']),_0x150cfc;

},_0x7d242c=function(){
if(null===_0x5baf37){
var _0x1b874c=document['createElement']('div');
try{
_0x1b874c['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2c5bae){

}_0x5baf37=''!==_0x1b874c['style']['font'];

}return _0x5baf37;

},_0x312418=function(_0x550dd2,_0x320901){
return[_0x550dd2['style'],_0x550dd2['weight'],_0x7d242c()?_0x550dd2['stretch']:'','100px',_0x320901]['join']('\x20');

},_0x3b1cbd=null,_0x389946=null,_0x5baf37=null,_0x150cfc=null;
_0xf23c8f['prototype']['load']=function(_0x2686c3,_0x30d07d){
var _0x361a91=this,_0x1ad190=_0x2686c3||'BESbswy',_0x5afb02=0x0,_0x539587=_0x30d07d||0xbb8,_0x1da7f9=new Date()['getTime']();
return new Promise(function(_0x478d60,_0x5d9f2d){
var _0x215c2e;
if(_0x215c2e=_0x1ddfb4())null===_0x389946&&(_0x1ddfb4()&&/Apple/['test'](window['navigator']['vendor'])?(_0x215c2e=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x389946=!!_0x215c2e&&0x25b>parseInt(_0x215c2e[0x1],0xa)):_0x389946=!0x1),_0x215c2e=!_0x389946;
if(_0x215c2e){
_0x215c2e=new Promise(function(_0x4b1505,_0x9f4c26){
function _0x118e28(){
new Date()['getTime']()-_0x1da7f9>=_0x539587?_0x9f4c26(Error(''+_0x539587+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x312418(_0x361a91,'\x22'+_0x361a91['family']+'\x22'),_0x1ad190)['then'](function(_0x408b3c){
0x1<=_0x408b3c['length']?_0x4b1505():setTimeout(_0x118e28,0x19);

},_0x9f4c26);

}_0x118e28();

});
var _0x1ec7af=new Promise(function(_0x520364,_0x2e4c7a){
_0x5afb02=setTimeout(function(){
_0x2e4c7a(Error(''+_0x539587+'ms\x20timeout\x20exceeded'));

},_0x539587);

});
Promise['race']([_0x1ec7af,_0x215c2e])['then'](function(){
clearTimeout(_0x5afb02),_0x478d60(_0x361a91);

},_0x5d9f2d);

}else{
var _0x2a72f0=function(){
function _0x3d4a59(){
var _0x56396c;
if(_0x56396c=-0x1!=_0x2f7fcf&&-0x1!=_0x363213||-0x1!=_0x2f7fcf&&-0x1!=_0x7ca852||-0x1!=_0x363213&&-0x1!=_0x7ca852)(_0x56396c=_0x2f7fcf!=_0x363213&&_0x2f7fcf!=_0x7ca852&&_0x363213!=_0x7ca852)||(null===_0x3b1cbd&&(_0x56396c=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3b1cbd=!!_0x56396c&&(0x218>parseInt(_0x56396c[0x1],0xa)||0x218===parseInt(_0x56396c[0x1],0xa)&&0xb>=parseInt(_0x56396c[0x2],0xa))),_0x56396c=_0x3b1cbd&&(_0x2f7fcf==_0x120a44&&_0x363213==_0x120a44&&_0x7ca852==_0x120a44||_0x2f7fcf==_0x2ee5ec&&_0x363213==_0x2ee5ec&&_0x7ca852==_0x2ee5ec||_0x2f7fcf==_0x4383f3&&_0x363213==_0x4383f3&&_0x7ca852==_0x4383f3)),_0x56396c=!_0x56396c;
_0x56396c&&(_0x503eb2['parentNode']&&_0x503eb2['parentNode']['removeChild'](_0x503eb2),clearTimeout(_0x5afb02),_0x478d60(_0x361a91));

}function _0x239d34(){
if(new Date()['getTime']()-_0x1da7f9>=_0x539587)_0x503eb2['parentNode']&&_0x503eb2['parentNode']['removeChild'](_0x503eb2),_0x5d9f2d(Error(''+_0x539587+'ms\x20timeout\x20exceeded'));
else{
var _0x3db036=document['hidden'];
if(!0x0===_0x3db036||void 0x0===_0x3db036)_0x2f7fcf=_0x50b637['a']['offsetWidth'],_0x363213=_0xececcf['a']['offsetWidth'],_0x7ca852=_0x106afa['a']['offsetWidth'],_0x3d4a59();
_0x5afb02=setTimeout(_0x239d34,0x32);

}
}var _0x50b637=new _0x36123d(_0x1ad190),_0xececcf=new _0x36123d(_0x1ad190),_0x106afa=new _0x36123d(_0x1ad190),_0x2f7fcf=-0x1,_0x363213=-0x1,_0x7ca852=-0x1,_0x120a44=-0x1,_0x2ee5ec=-0x1,_0x4383f3=-0x1,_0x503eb2=document['createElement']('div');
_0x503eb2['dir']='ltr',_0x58ecaa(_0x50b637,_0x312418(_0x361a91,'sans-serif')),_0x58ecaa(_0xececcf,_0x312418(_0x361a91,'serif')),_0x58ecaa(_0x106afa,_0x312418(_0x361a91,'monospace')),_0x503eb2['appendChild'](_0x50b637['a']),_0x503eb2['appendChild'](_0xececcf['a']),_0x503eb2['appendChild'](_0x106afa['a']),document['body']['appendChild'](_0x503eb2),_0x120a44=_0x50b637['a']['offsetWidth'],_0x2ee5ec=_0xececcf['a']['offsetWidth'],_0x4383f3=_0x106afa['a']['offsetWidth'],_0x239d34(),_0x86b0f5(_0x50b637,function(_0x11a142){
_0x2f7fcf=_0x11a142,_0x3d4a59();

}),_0x58ecaa(_0x50b637,_0x312418(_0x361a91,'\x22'+_0x361a91['family']+'\x22,sans-serif')),_0x86b0f5(_0xececcf,function(_0x48cf5e){
_0x363213=_0x48cf5e,_0x3d4a59();

}),_0x58ecaa(_0xececcf,_0x312418(_0x361a91,'\x22'+_0x361a91['family']+'\x22,serif')),_0x86b0f5(_0x106afa,function(_0x47163d){
_0x7ca852=_0x47163d,_0x3d4a59();

}),_0x58ecaa(_0x106afa,_0x312418(_0x361a91,'\x22'+_0x361a91['family']+'\x22,monospace'));

};
document['body']?_0x2a72f0():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x46e169(){
document['removeEventListener']('DOMContentLoaded',_0x46e169),_0x2a72f0();

}):document['attachEvent']('onreadystatechange',function _0x4577ad(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x4577ad),_0x2a72f0();

});

}
});

},'object'===typeof module?module['exports']=_0xf23c8f:(window['FontFaceObserver']=_0xf23c8f,window['FontFaceObserver']['prototype']['load']=_0xf23c8f['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0xf23c8f=document['createElement']('style'),_0xf23c8f['type']='text/css',_0xf23c8f['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0xf23c8f),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
ig['splashLogoFontLoaded']=!0x0;

})['catch'](function(){
console['log']('Splash\x20font\x20failed\x20to\x20load\x20:','media/fonts/logofont');

});

}),ig['baked']=!0x0,ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-marketjs-logo')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningMarketJSLogo','x':0x208,'y':0xd4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.popup.base')['requires']('impact.entity')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'titleText':'POPUP','zIndex':0x3e7,'alpha':0x0,'isActive':!0x1,'children':[],'showInit':!0x0,'gradientColors':['#7e7e7e','#424242','#141414'],'init':function(_0x25968e,_0x1a0fd8,_0x6de5a9){
this['parent'](_0x25968e,_0x1a0fd8,_0x6de5a9),this['setup'](),ig['game']['sortEntitiesDeferred'](),this['gradientColors']=[ig['hexToRgb'](this['gradientColors'][0x0],0.7)['stringVer'](),ig['hexToRgb'](this['gradientColors'][0x1],0.7)['stringVer'](),ig['hexToRgb'](this['gradientColors'][0x2],0.7)['stringVer']()],this['showInit']&&this['show']();

},'setup':function(){
this['initButtons']();

},'initButtons':function(){

},'spawnChild':function(_0x124712,_0x4ef863,_0x2902d9,_0x33f3a6){
var _0x1ff9d0='string'===typeof _0x124712?ig['global'][_0x124712]:_0x124712;
if(!_0x1ff9d0)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x124712;
return _0x124712=ig['game']['spawnEntity'](_0x1ff9d0,_0x4ef863,_0x2902d9,_0x33f3a6||{

}),_0x124712['parentName']=this['titleText'],this['children']['push'](_0x124712),_0x124712;

},'disableChild':function(){
for(var _0x2698ba=0x0;
_0x2698ba<this['children']['length'];
_0x2698ba++){
var _0x406d78=this['children'][_0x2698ba];
_0x406d78['disable']instanceof Function&&_0x406d78['disable']();

}
},'enableChild':function(){
for(var _0x4ca628=0x0;
_0x4ca628<this['children']['length'];
_0x4ca628++){
var _0x292a6e=this['children'][_0x4ca628];
_0x292a6e['enable']instanceof Function&&_0x292a6e['enable']();

}
},'hide':function(){
this['isActive']=!0x1;
for(var _0x4b9733=0x0;
_0x4b9733<this['children']['length'];
_0x4b9733++){
var _0x2e402b=this['children'][_0x4b9733];
_0x2e402b['hide']instanceof Function&&_0x2e402b['hide']();

}this['tween']({
'alpha':0x0
},0.2,{
'onComplete':this['onHide']['bind'](this)
})['start']();

},'show':function(){
ig['game']['playSfx']('popup'),this['tween']({
'alpha':0x1
},0.2,{
'onComplete':function(){
this['isActive']=!0x0,this['onShow']();

}['bind'](this)
})['start']();

},'kill':function(){
this['parent'](),this['children']['forEach'](function(_0x31cc1f){
_0x31cc1f['kill']();

});

},'onHide':function(){

},'onClose':function(){

},'onShow':function(){
for(var _0x290324=0x0;
_0x290324<this['children']['length'];
_0x290324++){
var _0x1f1db7=this['children'][_0x290324];
_0x1f1db7['show']instanceof Function&&_0x1f1db7['show']();

}
},'draw':function(){
this['parent']();
var _0x5c5bcf,_0x322673,_0x4fdd10;
_0x5c5bcf=ig['system']['width'],_0x322673=ig['system']['height'],_0x5c5bcf/=0x2,_0x4fdd10=_0x322673/0x2,_0x322673=ig['system']['context'],_0x322673['save'](),0x1!=this['alpha']&&(_0x322673['globalAlpha']=this['alpha']),_0x5c5bcf=_0x322673['createRadialGradient'](_0x5c5bcf,_0x4fdd10,0xc8,_0x5c5bcf,_0x4fdd10,0x2bc),_0x5c5bcf['addColorStop'](0x0,this['gradientColors'][0x0]),_0x5c5bcf['addColorStop'](0.5,this['gradientColors'][0x1]),_0x5c5bcf['addColorStop'](0x1,this['gradientColors'][0x2]),_0x322673['fillStyle']=_0x5c5bcf,_0x322673['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['drawTitle'](),_0x322673['restore']();

},'drawTitle':function(){
var _0x2173d2=ig['system']['context'],_0x567381=ig['system']['width']/0x2,_0x5560f0=ig['system']['height']/0x2;
_0x2173d2['fillStyle']='#000',_0x2173d2['font']='120px\x20rajdhani',_0x2173d2['textAlign']='center',_0x2173d2['textBaseline']='middle',_0x2173d2['fillText'](this['titleText'],_0x567381-0x3,_0x5560f0+0x3-0xc8),_0x2173d2['fillStyle']='#fff',_0x2173d2['fillText'](this['titleText'],_0x567381,_0x5560f0-0xc8);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.settings')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupSettings=EntityPopup['extend']({
'titleText':_STRINGS['Game']['SETTINGS'],'gradientColors':['#484848','#424242','#141414'],'initButtons':function(){
var _0x5dfba7=0x0,_0x134fdd;
_0x134fdd=this['spawnChild'](EntityButtonSound,0x0,_0x5dfba7,{
'zIndex':this['zIndex']+0x1,'anchor':'center','align':'center','scale':{
'x':0x2,'y':0x2
}
}),_0x5dfba7+=0x78+_0x134fdd['size']['y'],this['spawnChild'](EntityButtonText,0x0,_0x5dfba7,{
'test':!0x0,'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickClose']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['close']
});

},'update':function(){
this['parent']();

},'draw':function(){
var _0x51cd1c,_0x2c6efd,_0x421b94,_0x14f6f1,_0x5c2f30,_0x24624c;
_0x51cd1c=ig['system']['width'],_0x2c6efd=ig['system']['height'],_0x5c2f30=_0x51cd1c/0x2,_0x24624c=_0x2c6efd/0x2;
var _0x4cf627=ig['system']['context'];
_0x4cf627['save'](),0x1!=this['alpha']&&(_0x4cf627['globalAlpha']=this['alpha']);
var _0x4be105=_0x4cf627['createRadialGradient'](_0x5c2f30,_0x24624c,0xc8,_0x5c2f30,_0x24624c,0x2bc);
_0x4be105['addColorStop'](0x0,this['gradientColors'][0x0]),_0x4be105['addColorStop'](0.5,this['gradientColors'][0x1]),_0x4be105['addColorStop'](0x1,this['gradientColors'][0x2]),_0x4cf627['fillStyle']=_0x4be105,_0x4cf627['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x4cf627['fillStyle']='#000',_0x4cf627['font']='120px\x20rajdhani',_0x4cf627['textAlign']='center',_0x4cf627['textBaseline']='middle',_0x51cd1c=_0x4cf627['measureText'](this['titleText'])['width']+0x190+0x0,_0x2c6efd=0x82,_0x421b94=_0x5c2f30-_0x51cd1c/0x2-0x0,_0x14f6f1=_0x24624c-0xd2-_0x2c6efd/0x2,_0x4be105=_0x4cf627['createLinearGradient'](_0x421b94,0x0,_0x421b94+_0x51cd1c,0x0),_0x4be105['addColorStop'](0x0,'rgba(0,0,0,0)'),_0x4be105['addColorStop'](0.4,'#000'),_0x4be105['addColorStop'](0.6,'#000'),_0x4be105['addColorStop'](0x1,'rgba(0,0,0,0)'),_0x4cf627['fillStyle']=_0x4be105,_0x4cf627['fillRect'](_0x421b94,_0x14f6f1,_0x51cd1c,_0x2c6efd),_0x4cf627['fillText'](this['titleText'],_0x5c2f30-0x3,_0x24624c+0x3-0xc8),_0x4cf627['fillStyle']='#fff',_0x4cf627['fillText'](this['titleText'],_0x5c2f30,_0x24624c-0xc8),_0x4cf627['restore']();

},'onHide':function(){
this['onClose']();

},'onClickClose':function(){
this['hide']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.sfx-option')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupSfxOption=EntityPopup['extend']({
'titleText':'Sound\x20Option','initButtons':function(){
var _0x512d7e=0x0;
this['spawnChild'](EntityButtonText,0x0,_0x512d7e,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickSound1']['bind'](this),'imageColor':'#231f20','text':'Sound\x201'
}),_0x512d7e+=0x78,this['spawnChild'](EntityButtonText,0x0,_0x512d7e,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickSound2']['bind'](this),'imageColor':'#231f20','text':'Sound\x202'
}),_0x512d7e+=0x78,this['spawnChild'](EntityButtonText,0x0,_0x512d7e,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickSound3']['bind'](this),'imageColor':'#231f20','text':'Sound\x203'
}),this['spawnChild'](EntityButtonText,0x0,_0x512d7e+0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickSound4']['bind'](this),'imageColor':'#231f20','text':'Sound\x204'
});

},'onClickSound1':function(){
ig['global']['sfxLoop']='truck1',this['goToIngame']();

},'onClickSound2':function(){
ig['global']['sfxLoop']='truck2',this['goToIngame']();

},'onClickSound3':function(){
ig['global']['sfxLoop']='truck3',this['goToIngame']();

},'onClickSound4':function(){
ig['global']['sfxLoop']='truck4',this['goToIngame']();

},'goToIngame':function(){
this['kill'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelGameplay);

});

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.background-item')['requires']('impact.entity')['defines'](function(){
EntityBackgroundItem=ig['Entity']['extend']({
'tag':'background-item','image':null,'zIndex':0x7,'offset':0x0,'offsetX':-0.5,'offsetY':-0x1,'scaleX':0x1,'scaleY':0x1,'costumScale':0.005,'sourceImagePos':{
'x':0x0,'y':0x0
},'currentLaneIndex':0x0,'spriteScale':0x1,'z':0x0,'segment':null,'frame':null,'visible':!0x1,'onRoad':!0x1,'timerOnActive':0x0,'debugger':!0x1,'init':function(_0x25a7d1,_0x2dbff2,_0x8d196b){
this['parent'](_0x25a7d1,_0x2dbff2,_0x8d196b),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
}),this['frame']={
'x':this['sourceImagePos']['x'],'y':this['sourceImagePos']['y'],'w':this['size']['x'],'h':this['size']['y'],'ox':0x0,'oy':0x0,'data':this['image']['data']
},ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['visible']&&(this['timerOnActive']+=ig['system']['tick'],0x1<this['timerOnActive']&&(this['visible']=!0x1));

},'updateIndex':function(_0x59da85){
this['zIndex']=_0x59da85?_0x59da85:0x8,ig['game']['sortEntitiesDeferred']();

},'setProperties':function(_0x4804f1,_0x58663d,_0xc3c9b2,_0x2a8377,_0x39462f,_0x47e836,_0x44b02e,_0x21e021){
this['segment']=_0x4804f1,this['spriteScale']=_0x58663d,this['destX']=_0xc3c9b2,this['destY']=_0x2a8377,this['offsetX']=_0x39462f,this['offsetY']=_0x47e836,this['clipY']=_0x44b02e,this['visible']||this['updateIndex'](_0x21e021),this['timerOnActive']=0x0,this['visible']=!0x0;

},'render':function(){
var _0x242598=this['costumScale'],_0xdf4fb6=ig['system']['context'],_0x4d0bb4=this['frame']['w']*this['spriteScale']*this['road']['width']/0x2*this['road']['characterScale']*_0x242598*this['road']['roadWidth'],_0x242598=this['frame']['h']*this['spriteScale']*this['road']['width']/0x2*this['road']['characterScale']*_0x242598*this['road']['roadWidth'];
this['destX']+=_0x4d0bb4*(this['offsetX']||0x0),this['destY']+=_0x242598*(this['offsetY']||0x0);
var _0x363320=this['clipY']?Math['max'](0x0,this['destY']+_0x242598-this['clipY']):0x0,_0x3ae7f1=_0x242598-_0x363320,_0x1c7903=this['road']['pos']['x']-0.5*_0x4d0bb4,_0x1421f6=this['road']['pos']['y']+0.15*_0x242598,_0x50b284=this['destX']+0.5*_0x4d0bb4,_0x1bdf9d=this['destY'];
_0x363320<_0x242598&&(_0xdf4fb6['save'](),_0xdf4fb6['translate'](_0x50b284,_0x1bdf9d),ig['packer']?this['image']['drawImage'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x363320/_0x242598,_0x1c7903,_0x1421f6,_0x4d0bb4,_0x3ae7f1):_0xdf4fb6['drawImage'](this['frame']['data'],this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x363320/_0x242598,_0x1c7903,_0x1421f6,_0x4d0bb4,_0x3ae7f1),_0xdf4fb6['restore'](),_0xdf4fb6['save'](),_0x1c7903+=_0x50b284,_0x1421f6+=_0x1bdf9d,_0x50b284=ig['deg2pointline'](this['road']['sunPos']['x'],this['road']['sunPos']['y'],_0x1c7903+_0x4d0bb4/0x2,_0x1421f6+_0x3ae7f1)-0x5a,_0x50b284=ig['deg2rad'](_0x50b284),_0x50b284=Math['tan'](_0x50b284),_0xdf4fb6['setTransform'](0x1,0x0,_0x50b284,-0x1,0x0,0x0),_0x3ae7f1*=0.5,_0x50b284=Math['round'](0x1*_0x4d0bb4-_0x3ae7f1*-_0x50b284),_0xdf4fb6['shadowColor']='rgba(0,0,0,0.7)',_0xdf4fb6['shadowOffsetX']=_0x1c7903+_0x4d0bb4-_0x50b284,_0xdf4fb6['shadowOffsetY']=_0x1421f6+2.8*_0x3ae7f1,this['image']['drawImage'](this['frame']['x'],this['frame']['y'],this['frame']['w'],this['frame']['h']-this['frame']['h']*_0x363320/_0x242598,0x0,0x0,_0x4d0bb4,_0x3ae7f1),_0xdf4fb6['restore']());

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),this['visible']&&this['render'](),this['debugger']&&(ig['system']['context']['strokeStyle']='blue',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale']),this['road']&&(ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x1,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['road']['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['road']['pos']['y']['round']()+this['road']['height']['round']()-ig['game']['screen']['y'])-0.5,ig['system']['width']*ig['system']['scale'],0x2*ig['system']['scale']))),ig['system']['context']['restore']();

},'onHitCallback':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.road')['requires']('impact.entity','game.entities.objects.background-item')['defines'](function(){
EntityRoad=ig['Entity']['extend']({
'zIndex':0x5,'size':{
'x':0x438,'y':0x12c
},'plants':[new ig['Image']('media/graphics/sprites/roadside/bush.png')],'trees':[new ig['Image']('media/graphics/sprites/roadside/tree1.png'),new ig['Image']('media/graphics/sprites/roadside/tree2.png'),new ig['Image']('media/graphics/sprites/roadside/tree3.png')],'houses':[new ig['Image']('media/graphics/sprites/roadside/house1.png'),new ig['Image']('media/graphics/sprites/roadside/house2.png'),new ig['Image']('media/graphics/sprites/roadside/house3.png')],'textures':[new ig['Image']('media/graphics/sprites/textures/grass_1.png'),new ig['Image']('media/graphics/sprites/textures/grass_2.png'),new ig['Image']('media/graphics/sprites/textures/roadbase.png'),new ig['Image']('media/graphics/sprites/textures/roadside.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_1.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_2.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_3.png'),new ig['Image']('media/graphics/sprites/textures/roadlines_4.png')],'endViewPosY':0x0,'debugger':!0x1,'init':function(_0x244770,_0x8b56b8,_0x53eb45){
this['parent'](_0x244770,_0x8b56b8,_0x53eb45),this['size']['x']=ig['responsive']['originalWidth'],this['initProps'](),this['initShadowLayer'](),this['initBackgroundLayer'](),this['preparePattern'](),this['reset']();

},'initShadowLayer':function(){
this['shadowCanvas']=document['createElement']('canvas'),this['shadowCanvas']['width']=ig['responsive']['originalWidth'],this['shadowCanvas']['height']=ig['responsive']['originalHeight'],this['shadowContext']=this['shadowCanvas']['getContext']('2d');

},'initBackgroundLayer':function(){
this['bgCanvas']=document['createElement']('canvas'),this['bgCanvas']['width']=ig['responsive']['originalWidth'],this['bgCanvas']['height']=ig['responsive']['originalHeight'],this['bgContext']=this['bgCanvas']['getContext']('2d');

},'resizeShadowLayer':function(){
this['bgCanvas']['width']=ig['system']['width'],this['bgCanvas']['height']=ig['system']['height'];

},'resizeBackgroundLayer':function(){
this['shadowCanvas']['width']=ig['system']['width'],this['shadowCanvas']['height']=ig['system']['height'];

},'clearShadowLayer':function(){
this['shadowContext']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'clearBackgroundLayer':function(){
this['shadowContext']['clearRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'preparePattern':function(){

},'offsetShake':{
'x':0x0,'y':0x0
},'initProps':function(){
this['fps']=0x3c,this['step']=0x1/this['fps'],this['width']=ig['responsive']['originalWidth'],this['height']=ig['responsive']['originalHeight'],this['size']={
'x':this['width'],'y':this['height']
},this['segments']=[],this['ctx']=ig['system']['context'],this['resolution']=this['sprites']=this['background']=null,this['roadWidth']=ig['responsive']['originalWidth']+0x64,this['roadLength']=0x12c,this['segmentLength']=0xfa,this['trackLength']=this['rumbleLength']=0x1,this['lanes']=0x3,this['lanesPosX']=[-0.67,0x0,0.67],this['currentLaneIndex']=0x1,this['fieldOfView']=0x78,this['cameraHeight']=1.25*ig['responsive']['originalWidth'],this['cameraDepth']=null,this['drawDistance']=0x28,this['playerX']=0x0,this['playerZ']=null,this['fogDensity']=0x3,this['fogDensity2']=0x14,this['fogDensity3']=0x4,this['fog3Distace']=this['drawDistance']-0x3,this['speed']=this['position']=0x0,this['maxSpeed']=this['segmentLength']/this['step'],this['accel']=this['maxSpeed']/0x5,this['breaking']=-this['maxSpeed'],this['decel']=-this['maxSpeed']/0x5,this['offRoadDecel']=-this['maxSpeed']/0x2,this['offRoadLimit']=this['maxSpeed']/0x4,this['characterScale']=0x1,this['sunPos']={
'x':ig['system']['width']/0x2,'y':0x0
},this['offsetSun']={
'x':0x46,'y':0x0
},this['leftSideItem']=!0x0;

},'reset':function(_0x47ad12){
_0x47ad12=_0x47ad12||{

},this['width']=this['toInt'](_0x47ad12['width'],this['width']),this['height']=this['toInt'](_0x47ad12['height'],this['height']),this['lanes']=this['toInt'](_0x47ad12['lanes'],this['lanes']),this['roadWidth']=this['toInt'](_0x47ad12['roadWidth'],this['roadWidth']),this['cameraHeight']=this['toInt'](_0x47ad12['cameraHeight'],this['cameraHeight']),this['drawDistance']=this['toInt'](_0x47ad12['drawDistance'],this['drawDistance']),this['fogDensity']=this['toInt'](_0x47ad12['fogDensity'],this['fogDensity']),this['fieldOfView']=this['toInt'](_0x47ad12['fieldOfView'],this['fieldOfView']),this['segmentLength']=this['toInt'](_0x47ad12['segmentLength'],this['segmentLength']),this['rumbleLength']=this['toInt'](_0x47ad12['rumbleLength'],this['rumbleLength']),this['cameraDepth']=0x1/Math['tan'](this['fieldOfView']/0x2*Math['PI']/0xb4),this['playerZ']=this['cameraHeight']*this['cameraDepth'],this['resolution']=this['height']/ ig['responsive']['originalHeight'],(0x0==this['segments']['length']||_0x47ad12['segmentLength']||_0x47ad12['rumbleLength'])&&this['resetRoad']();

},'resetRoad':function(){
this['segments']=[];
for(var _0x382942=0x0;
_0x382942<this['roadLength'];
_0x382942++){
var _0x250365=null,_0x494d3c,_0x503c88,_0x285f45,_0x55f496=0x0,_0x47f5c7=0.005,_0x2a7d29=0xa;
if(_0x382942>0.6*this['roadLength'])switch(_0x2a7d29=0x5,_0x494d3c=this['houses'],_0x503c88='houses',_0x285f45=ig['random'](0x0,_0x494d3c['length']-0x1),_0x285f45){
case 0x0:_0x55f496=0x0,_0x47f5c7=0.005;
break;
case 0x1:_0x55f496=0x0,_0x47f5c7=0.005;
break;
case 0x2:_0x55f496=-0.2,_0x47f5c7=0.005;

}else switch(_0x494d3c=this['plants'],_0x503c88='plants',_0x285f45=ig['random'](0x0,_0x494d3c['length']-0x1),_0x285f45){
case 0x0:_0x55f496=-0.4,_0x47f5c7=0.005;

}_0x494d3c=_0x494d3c[_0x285f45],_0x494d3c={
'x':0x0,'y':0x0,'w':_0x494d3c['width'],'h':_0x494d3c['height'],'ox':0x0,'oy':0x0,'data':_0x494d3c['data'],'sprite':_0x494d3c
},0x0==_0x382942%_0x2a7d29&&(_0x250365=this['leftSideItem']?{
'frame':_0x494d3c,'offset':-1.34+0.17+_0x55f496,'costumScale':0x0
}:{
'frame':_0x494d3c,'offset':0.67-0.3-_0x55f496,'flip':!0x0,'costumScale':0x0
},_0x250365['costumScale']=_0x47f5c7,_0x250365['tag']=_0x503c88,this['leftSideItem']=!this['leftSideItem'],_0x250365['side']=this['leftSideItem']?'left':'right'),_0x503c88=0x0==_0x382942%0x2?0x1:0x0,_0x55f496=_0x382942%0x5,_0x47f5c7=-ig['randomFloat'](0x1,0x2),_0x2a7d29=this['trees'][ig['randomInt'](0x0,this['trees']['length']-0x1)],this['segments']['push']({
'index':_0x382942,'alpha':0x1,'p1':{
'world':{
'z':_0x382942*this['segmentLength']
},'camera':{

},'screen':{

}
},'p2':{
'world':{
'z':(_0x382942+0x1)*this['segmentLength']
},'camera':{

},'screen':{

}
},'backgroundItem':_0x250365,'texture':{
'grass':this['textures'][_0x503c88],'roadsideSc':_0x55f496
},'cars':[],'items':[],'spriteTree':{
'costumOffset':_0x47f5c7,'frame':{
'x':0x0,'y':0x0,'w':_0x2a7d29['width'],'h':_0x2a7d29['height'],'ox':0x0,'oy':0x0,'data':_0x2a7d29['data'],'sprite':_0x2a7d29
},'offsetL':-1.34+0.17+_0x47f5c7,'offsetR':0.67-0.3-_0x47f5c7,'costumScale':0.008
},'obstacles':null,'fogColor':0x1==_0x503c88?'#739047':'#87a32f','color':~~(_0x382942/this['rumbleLength'])%0x2?{
'road':'#949496','road1':'#8c8b89','road2':'#605b58','ground':'#778a52','rumble':'#fff','lane':'#e7e6e6'
}:{
'road':'#949496','road1':'#8c8b89','road2':'#605b58','ground':'#687b44','rumble':'#fff'
}
});

}this['trackLength']=this['segments']['length']*this['segmentLength'];

},'startShake':function(_0x544c4d){
this['offsetShake']=_0x544c4d;

},'stopShake':function(){
this['offsetShake']={
'x':0x0,'y':0x0
};

},'findSegment':function(_0x1a3420){
return this['segments'][~~(_0x1a3420/this['segmentLength'])%this['segments']['length']];

},'endViewSegment':null,'scanEndView':0x0,'updateEndViewPosY':function(_0xa167f3){
this['endViewPosY']=0xa*(Math['floor'](this['pos']['y']+_0xa167f3['p1']['screen']['y'])/0xa);

},'renderBackgroundLayer':function(){
this['clearBackgroundLayer'](),this['resizeBackgroundLayer'](),this['bgContext']['save'](),ig['game']['manager']&&ig['game']['manager']['drawBackground'](this['bgContext']),this['bgContext']['shadowColor']='#76a143',this['bgContext']['shadowBlur']=0x32,this['bgContext']['fillStyle']='#76a143';
for(var _0x337ad7=0x0;
0x5>_0x337ad7;
_0x337ad7++)this['bgContext']['fillRect'](0x0,this['endViewPosY']-0xa,ig['system']['width'],0x32);
this['bgContext']['restore']();

},'counterDebug':0x0,'renderRoad':function(_0x37e3d9){
this['counterDebug']=0x0,this['pos']['y']=~~this['pos']['y'];
var _0x2831af=this['findSegment'](this['position']),_0x3fd03e,_0x9e0a41,_0x47f491,_0x275223,_0x537461;
this['ctx']['drawImage'](this['bgCanvas'],this['offsetShake']['x'],this['offsetShake']['y']),this['clearShadowLayer']();
for(_0x3fd03e=0x0;
_0x3fd03e<this['drawDistance'];
_0x3fd03e++)_0x9e0a41=this['segments'][(_0x2831af['index']+_0x3fd03e)%this['segments']['length']],_0x9e0a41['looped']=_0x9e0a41['index']<_0x2831af['index'],_0x9e0a41['fog']={
'base':this['exponentialFog'](_0x3fd03e/this['drawDistance'],this['fogDensity']),'side':this['exponentialFog'](_0x3fd03e/this['drawDistance'],this['fogDensity2']),'item':_0x3fd03e<this['fog3Distace']?0x1:this['exponentialFog']((_0x3fd03e-this['fog3Distace'])/0x3,this['fogDensity3'])
},this['project'](_0x9e0a41['p1'],_0x37e3d9*this['roadWidth'],this['cameraHeight'],this['position']-(_0x9e0a41['looped']?this['trackLength']:0x0),this['cameraDepth'],this['width'],this['height'],this['roadWidth'],this['offsetShake']),this['project'](_0x9e0a41['p2'],_0x37e3d9*this['roadWidth'],this['cameraHeight'],this['position']-(_0x9e0a41['looped']?this['trackLength']:0x0),this['cameraDepth'],this['width'],this['height'],this['roadWidth'],this['offsetShake']),_0x3fd03e+0x1==this['drawDistance']&&0x5>this['scanEndView']&&(this['updateEndViewPosY'](_0x9e0a41),this['scanEndView']++,this['renderBackgroundLayer']()),_0x9e0a41['p1']['camera']['z']<=this['cameraDepth']||_0x9e0a41['p2']['screen']['y']>=_0x9e0a41['p1']['screen']['y']||this['segment'](_0x9e0a41,this['ctx'],this['width'],this['lanes'],_0x9e0a41['p1']['screen']['x'],_0x9e0a41['p1']['screen']['y'],_0x9e0a41['p1']['screen']['w'],_0x9e0a41['p2']['screen']['x'],_0x9e0a41['p2']['screen']['y'],_0x9e0a41['p2']['screen']['w'],_0x9e0a41['fog'],_0x9e0a41['color'],_0x9e0a41['texture']['grass'],_0x9e0a41['fogColor'],_0x3fd03e+0x1==this['drawDistance']||_0x3fd03e+0xa==this['drawDistance']);
for(_0x3fd03e=this['drawDistance']-0x1;
0x0<_0x3fd03e;
_0x3fd03e--){
_0x9e0a41=this['segments'][(_0x2831af['index']+_0x3fd03e)%this['segments']['length']];
if(_0x9e0a41['items'])for(_0x47f491=0x0;
_0x47f491<_0x9e0a41['items']['length'];
_0x47f491++){
var _0x46722a=_0x9e0a41['items'][_0x47f491];
_0x46722a['isActive']?(roadItem=_0x46722a,spriteFrame=roadItem['frame'],_0x37e3d9=this['interpolate'](_0x9e0a41['p1']['screen']['scale'],_0x9e0a41['p2']['screen']['scale'],0x0),_0x275223=this['interpolate'](_0x9e0a41['p1']['screen']['x'],_0x9e0a41['p2']['screen']['x'],0x0)+_0x37e3d9*roadItem['offset']*this['roadWidth']*this['width']/0x2,_0x537461=this['interpolate'](_0x9e0a41['p1']['screen']['y'],_0x9e0a41['p2']['screen']['y'],0x0),this['prepareItem'](_0x9e0a41,_0x46722a,this['width'],this['height'],this['roadWidth'],spriteFrame,_0x37e3d9,_0x275223,_0x537461,roadItem['offsetX'],-0x1,_0x9e0a41['clip'],roadItem['scaleX'])):_0x9e0a41['items']['splice'](_0x9e0a41['items']['indexOf'](_0x46722a),0x1);

}_0x9e0a41['spriteTree']&&(_0x47f491=_0x9e0a41['spriteTree'],_0x37e3d9=_0x9e0a41['p1']['screen']['scale'],_0x537461=_0x9e0a41['p1']['screen']['y'],_0x47f491['fog']=_0x9e0a41['fog']['item'],_0x275223=_0x9e0a41['p1']['screen']['x']+_0x37e3d9*_0x47f491['offsetL']*this['roadWidth']*this['width']/0x2,this['preparetree'](_0x47f491,this['width'],this['height'],this['roadWidth'],_0x47f491['frame'],_0x37e3d9,_0x275223,_0x537461,_0x47f491['offsetL'],-0x1,_0x9e0a41['clip'],!0x0),_0x275223=_0x9e0a41['p1']['screen']['x']+_0x37e3d9*_0x47f491['offsetR']*this['roadWidth']*this['width']/0x2,this['preparetree'](_0x47f491,this['width'],this['height'],this['roadWidth'],_0x47f491['frame'],_0x37e3d9,_0x275223,_0x537461,_0x47f491['offsetR'],-0x1,_0x9e0a41['clip'])),_0x9e0a41['backgroundItem']&&(_0x47f491=_0x9e0a41['backgroundItem'],_0x37e3d9=_0x9e0a41['p1']['screen']['scale'],_0x275223=_0x9e0a41['p1']['screen']['x']+_0x37e3d9*_0x47f491['offset']*this['roadWidth']*this['width']/0x2,_0x537461=_0x9e0a41['p1']['screen']['y'],_0x47f491['fog']=_0x9e0a41['fog']['item'],this['prepareBgSprite'](_0x47f491,this['width'],this['height'],this['roadWidth'],_0x47f491['frame'],_0x37e3d9,_0x275223,_0x537461,_0x47f491['offset'],-0x1,_0x9e0a41['clip']));

}this['ctx']['globalAlpha']=0.3,this['ctx']['drawImage'](this['shadowCanvas'],0x0,0x0),this['ctx']['globalAlpha']=0x1;
for(_0x3fd03e=this['drawDistance']-0x1;
0x0<_0x3fd03e;
_0x3fd03e--){
_0x9e0a41=this['segments'][(_0x2831af['index']+_0x3fd03e)%this['segments']['length']],_0x9e0a41['spriteTree']&&(_0x9e0a41['spriteTree']['leftside']&&this['drawSprite'](_0x9e0a41['spriteTree']['leftside']),_0x9e0a41['spriteTree']['rightside']&&this['drawSprite'](_0x9e0a41['spriteTree']['rightside']));
if(_0x9e0a41['items']){
for(_0x47f491=0x0;
_0x47f491<_0x9e0a41['items']['length'];
_0x47f491++)roadItem=_0x9e0a41['items'][_0x47f491],this['drawSprite'](roadItem);

}_0x9e0a41['backgroundItem']&&this['drawSprite'](_0x9e0a41['backgroundItem']);

}
},'prepareItem':function(_0x2e70d1,_0x4ef21b,_0x4f67b4,_0x58fc09,_0x5674a8,_0x2daf5d,_0x2f6cd5,_0x5d113d,_0x13a989,_0x322b78,_0x34d5c6,_0x54551a){
_0x58fc09=_0x4ef21b['costumScale'],_0x4f67b4=_0x2daf5d['w']*_0x2f6cd5*this['width']/0x2*this['characterScale']*_0x58fc09*_0x5674a8,_0x5674a8*=_0x2daf5d['h']*_0x2f6cd5*this['width']/0x2*this['characterScale']*_0x58fc09,_0x4ef21b['size']['x']=0.84*_0x4f67b4,_0x4ef21b['size']['y']=0.3*_0x5674a8,_0x4ef21b['pos']['x']=this['pos']['x']+_0x5d113d+_0x4ef21b['size']['x']*(_0x4ef21b['offsetX']||0x0),_0x4ef21b['pos']['y']=this['pos']['y']+_0x13a989+0.2*_0x5674a8*(_0x4ef21b['offsetY']||0x0),_0x5d113d+=_0x4f67b4*(_0x4ef21b['offsetX']||0x0),_0x13a989+=_0x5674a8*(_0x4ef21b['offsetY']||0x0),_0x4ef21b['isMove']=!0x0;
if(_0x4ef21b['pos']['y']-_0x2daf5d['h']>=ig['system']['height'])_0x4ef21b['onHitCallback'](_0x4ef21b,!0x1);
else _0x2f6cd5=_0x54551a?Math['max'](0x0,_0x13a989+_0x5674a8-_0x54551a):0x0,_0x54551a=~~_0x4f67b4,_0x5674a8=~~(_0x5674a8-_0x2f6cd5),_0x5d113d=~~(this['pos']['x']+_0x5d113d),_0x13a989=~~(this['pos']['y']+_0x13a989),_0x4ef21b['fog']=_0x2e70d1['fog']['item'],_0x4ef21b['drawData']={
'x':_0x5d113d,'y':_0x13a989,'w':_0x54551a,'h':_0x5674a8,'ow':_0x2daf5d['w'],'oh':_0x2daf5d['h'],'pattern':_0x4ef21b['image']['canvasPattern']
},_0x2e70d1=ig['deg2pointline'](this['sunPos']['x'],this['sunPos']['y'],_0x5d113d+_0x54551a/0x2,_0x13a989+_0x5674a8)-0x5a,_0x2e70d1=ig['deg2rad'](_0x2e70d1),_0x2daf5d=~~(0x1*_0x54551a-_0x5674a8*-Math['tan'](_0x2e70d1)),this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x2e70d1),-0x1,_0x5d113d+_0x54551a-_0x2daf5d,_0x13a989+0x2*_0x5674a8),this['shadowContext']['drawImage'](_0x4ef21b['image']['shadow'],0x0,0x0,_0x54551a,_0x5674a8),this['shadowContext']['resetTransform']();

},'drawSprite':function(_0x5b0ca1){
var _0x7feb3a=_0x5b0ca1['drawData'];
_0x5b0ca1=_0x5b0ca1['fog'],0x0>_0x7feb3a['x']+_0x7feb3a['w']||_0x7feb3a['x']>ig['system']['width']||(this['ctx']['save'](),this['ctx']['globalAlpha']=_0x5b0ca1,this['ctx']['translate'](_0x7feb3a['x'],_0x7feb3a['y']),this['ctx']['scale'](_0x7feb3a['w']/_0x7feb3a['ow'],_0x7feb3a['h']/_0x7feb3a['oh']),this['ctx']['fillStyle']=_0x7feb3a['pattern'],this['ctx']['fillRect'](0x0,0x0,_0x7feb3a['ow'],_0x7feb3a['oh']),this['ctx']['restore']());

},'drawImageSprite':function(_0x4d5396){
var _0x290d0b=_0x4d5396['drawData'],_0x4d8f53=_0x4d5396['fog'];
_0x4d5396=_0x4d5396['frame']['sprite'],0x0>_0x290d0b['x']+_0x290d0b['w']||_0x290d0b['x']>ig['system']['width']||(this['ctx']['save'](),this['ctx']['globalAlpha']=_0x4d8f53,_0x4d5396['drawImage'](_0x290d0b['x'],_0x290d0b['y'],_0x290d0b['w'],_0x290d0b['h']),this['ctx']['restore']());

},'prepareBgSprite':function(_0x4b9ed3,_0x5d23d6,_0x15d2dd,_0x5d86e9,_0x523f41,_0x3f7052,_0x21b0ca,_0x50898e,_0x3dc1a2,_0x52ab0b,_0x2bc145){
_0x15d2dd=_0x4b9ed3['costumScale'],_0x5d23d6=_0x523f41['w']*_0x3f7052*this['width']/0x2*this['characterScale']*_0x15d2dd*_0x5d86e9,_0x15d2dd=_0x523f41['h']*_0x3f7052*this['width']/0x2*this['characterScale']*_0x15d2dd*_0x5d86e9,_0x21b0ca+=_0x5d23d6*(_0x3dc1a2||0x0),_0x50898e+=_0x15d2dd*(_0x52ab0b||0x0),_0x3dc1a2=_0x2bc145?Math['max'](0x0,_0x50898e+_0x15d2dd-_0x2bc145):0x0,_0x52ab0b=~~_0x5d23d6,_0x2bc145=~~(_0x15d2dd-_0x3dc1a2),_0x5d86e9=~~(this['pos']['x']-0.5*_0x5d23d6),_0x3f7052=~~(this['pos']['y']+0.15*_0x15d2dd),_0x3dc1a2<_0x15d2dd&&(_0x5d86e9+=~~(_0x21b0ca+0.5*_0x5d23d6),_0x3f7052+=~~_0x50898e,_0x3dc1a2=ig['deg2pointline'](this['sunPos']['x']+('left'==_0x4b9ed3['side']?this['offsetSun']['x']:-this['offsetSun']['x']),this['sunPos']['y'],_0x5d86e9+_0x52ab0b/0x2,_0x3f7052+_0x2bc145)-0x5a,_0x21b0ca=ig['deg2rad'](_0x3dc1a2),_0x2bc145*=0.5,_0x3dc1a2='left'==_0x4b9ed3['side']?-0x0:0x0,_0x50898e=~~(0x1*_0x52ab0b-_0x2bc145*-Math['tan'](_0x21b0ca)),this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x21b0ca),-0x1,_0x5d86e9+_0x52ab0b-_0x50898e+_0x3dc1a2,_0x3f7052+~~(_0x2bc145*('houses'==_0x4b9ed3['tag']?2.9:2.8))),this['shadowContext']['drawImage'](_0x523f41['sprite']['shadow'],0x0,0x0,_0x52ab0b,_0x2bc145),this['shadowContext']['resetTransform'](),_0x4b9ed3['drawData']={
'x':_0x5d86e9,'y':_0x3f7052,'w':_0x52ab0b,'h':0x2*_0x2bc145,'ow':_0x523f41['sprite']['width'],'oh':_0x523f41['sprite']['height'],'pattern':_0x523f41['sprite']['canvasPattern']
});

},'preparetree':function(_0x3dff1f,_0x154a3c,_0x517c86,_0x215ab7,_0x7e59b0,_0x46ec54,_0x3424e5,_0x1bcca4,_0x5e7600,_0x475192,_0x11d2d9,_0x3754f2){
_0x517c86=_0x3dff1f['costumScale'],_0x154a3c=_0x7e59b0['w']*_0x46ec54*this['width']/0x2*this['characterScale']*_0x517c86*_0x215ab7,_0x517c86=_0x7e59b0['h']*_0x46ec54*this['width']/0x2*this['characterScale']*_0x517c86*_0x215ab7,_0x3424e5+=_0x154a3c*(_0x5e7600||0x0),_0x1bcca4+=_0x517c86*(_0x475192||0x0),_0x5e7600=_0x11d2d9?Math['max'](0x0,_0x1bcca4+_0x517c86-_0x11d2d9):0x0,_0x475192=~~_0x154a3c,_0x11d2d9=~~(_0x517c86-_0x5e7600),_0x215ab7=~~(this['pos']['x']-0.5*_0x154a3c),_0x46ec54=~~(this['pos']['y']+0.15*_0x517c86),_0x5e7600<_0x517c86&&(_0x215ab7+=~~(_0x3424e5+0.5*_0x154a3c),_0x46ec54+=~~_0x1bcca4,-0x14>_0x215ab7+_0x475192||_0x215ab7>ig['system']['width']+0x14?_0x3754f2?_0x3dff1f['leftside']=null:_0x3dff1f['rightside']=null:(_0x5e7600=ig['deg2pointline'](this['sunPos']['x']+(_0x3754f2?-this['offsetSun']['x']:this['offsetSun']['x']),this['sunPos']['y'],_0x215ab7+_0x475192/0x2,_0x46ec54+_0x11d2d9)-0x5a,_0x3424e5=ig['deg2rad'](_0x5e7600),_0x11d2d9*=0.5,_0x1bcca4=~~(0x1*_0x475192-_0x11d2d9*-Math['tan'](_0x3424e5)),_0x5e7600=_0x3754f2?0x3c:-0x3c,this['shadowContext']['setTransform'](0x1,0x0,Math['tan'](_0x3424e5),-0x1,_0x215ab7+_0x475192-_0x1bcca4+_0x5e7600,_0x46ec54+~~(2.8*_0x11d2d9)),this['shadowContext']['drawImage'](_0x7e59b0['sprite']['shadow'],0x0,0x0,_0x475192,_0x11d2d9),this['shadowContext']['resetTransform'](),_0x11d2d9*=0x2,_0x3754f2?(_0x3dff1f['leftside']={

},_0x3dff1f['leftside']['fog']=_0x3dff1f['fog'],_0x3dff1f['leftside']['drawData']={
'x':_0x215ab7,'y':_0x46ec54,'w':_0x475192,'h':_0x11d2d9,'ow':_0x7e59b0['sprite']['width'],'oh':_0x7e59b0['sprite']['height'],'pattern':_0x7e59b0['sprite']['canvasPattern']
}):(_0x3dff1f['rightside']={

},_0x3dff1f['rightside']['fog']=_0x3dff1f['fog'],_0x3dff1f['rightside']['drawData']={
'x':_0x215ab7,'y':_0x46ec54,'w':_0x475192,'h':_0x11d2d9,'ow':_0x7e59b0['sprite']['width'],'oh':_0x7e59b0['sprite']['height'],'pattern':_0x7e59b0['sprite']['canvasPattern']
})));

},'project':function(_0x169439,_0x31d355,_0x470e6e,_0xfc21ae,_0x464920,_0x5d08b1,_0x2e9383,_0x53e79c,_0x5182dd){
_0x169439['camera']['x']=(_0x169439['world']['x']||0x0)-_0x31d355,_0x169439['camera']['y']=(_0x169439['world']['y']||0x0)-_0x470e6e,_0x169439['camera']['z']=(_0x169439['world']['z']||0x0)-_0xfc21ae,_0x169439['screen']['scale']=_0x464920/_0x169439['camera']['z'],_0x169439['screen']['x']=~~(_0x5d08b1/0x2+_0x169439['screen']['scale']*_0x169439['camera']['x']*_0x5d08b1/0x2)+_0x5182dd['x'],_0x169439['screen']['y']=~~(_0x2e9383/0x2-_0x169439['screen']['scale']*_0x169439['camera']['y']*_0x2e9383/0x2+_0x5182dd['y']),_0x169439['screen']['w']=~~(_0x169439['screen']['scale']*_0x53e79c*(_0x5d08b1/0x2));

},'getItemCorX':function(_0x4aeefb,_0x44a181){
return(this['pos']['x']+_0x4aeefb+(this['pos']['x']+_0x44a181))/0x2;

},'segment':function(_0xa4f6d2,_0xc4fa75,_0x3bdcce,_0x5a60ad,_0x5d4105,_0x173422,_0x59fc7e,_0x540503,_0x1868d9,_0x1e42a6,_0x39bd97,_0x2a595c,_0x395637,_0x2d1416){
_0x3bdcce=this['laneMarkerWidth'](_0x59fc7e,_0x5a60ad);
var _0x2637cd=this['laneMarkerWidth'](_0x1e42a6,_0x5a60ad),_0xbfdf1e=this['spaceRumbleWidth'](_0x59fc7e,_0x5a60ad),_0x2753e6=this['spaceRumbleWidth'](_0x1e42a6,_0x5a60ad);
_0xc4fa75['save'](),0.01<_0xa4f6d2['fog']['side']&&(_0xc4fa75['fillStyle']=_0x395637['canvasPattern'],_0xc4fa75['setTransform'](ig['system']['width']/_0x395637['width'],0x0,0x0,(_0x1868d9-_0x173422)/_0x395637['height'],0x0,this['pos']['y']+_0x173422),_0xc4fa75['fillRect'](0x0,0x0,_0x395637['width'],_0x395637['height']),_0xc4fa75['resetTransform']()),this['fog2'](_0xc4fa75,_0x39bd97['side'],0x0,_0x173422,ig['system']['width'],_0x173422,ig['system']['width'],_0x1868d9,0x0,_0x1868d9,_0x2d1416),this['polygon'](_0xa4f6d2,_0xc4fa75,_0x5d4105-_0x59fc7e,_0x173422,_0x5d4105+_0x59fc7e,_0x173422,_0x540503+_0x1e42a6,_0x1868d9,_0x540503-_0x1e42a6,_0x1868d9,_0x2a595c['road2'],{

}),this['polygon'](_0xa4f6d2,_0xc4fa75,_0x5d4105-_0x59fc7e+_0xbfdf1e,_0x173422,_0x5d4105-_0x59fc7e+_0x3bdcce,_0x173422,_0x540503-_0x1e42a6+_0x2637cd,_0x1868d9,_0x540503-_0x1e42a6+_0x2753e6,_0x1868d9,_0x2a595c['rumble']),this['polygon'](_0xa4f6d2,_0xc4fa75,_0x5d4105+_0x59fc7e-_0xbfdf1e,_0x173422,_0x5d4105+_0x59fc7e-_0x3bdcce,_0x173422,_0x540503+_0x1e42a6-_0x2637cd,_0x1868d9,_0x540503+_0x1e42a6-_0x2753e6,_0x1868d9,_0x2a595c['rumble']);
if(_0x2a595c['lane']){
_0x395637=0x2*_0x59fc7e/_0x5a60ad,_0x2d1416=0x2*_0x1e42a6/_0x5a60ad,_0x5d4105=_0x5d4105-_0x59fc7e+_0x395637,_0x540503=_0x540503-_0x1e42a6+_0x2d1416;
for(_0x1e42a6=0x1;
_0x1e42a6<_0x5a60ad;
_0x5d4105+=_0x395637,_0x540503+=_0x2d1416,_0x1e42a6++)this['polygon'](_0xa4f6d2,_0xc4fa75,_0x5d4105-_0x3bdcce/0x2,_0x173422,_0x5d4105+_0x3bdcce/0x2,_0x173422,_0x540503+_0x2637cd/0x2,_0x1868d9,_0x540503-_0x2637cd/0x2,_0x1868d9,_0x2a595c['lane']);

}_0xc4fa75['restore'](),this['fog'](_0xc4fa75,0x0,_0x173422,ig['system']['width'],_0x1868d9-_0x173422,_0x39bd97['base'],'#74a245');

},'rumbleWidth':function(_0x1d945f,_0x5f2345){
return _0x1d945f/Math['max'](0x6,0x2*_0x5f2345);

},'spaceRumbleWidth':function(_0xb2d2e1,_0x288c10){
return _0xb2d2e1/Math['max'](0x28,0x2*_0x288c10);

},'getRoadWidth':function(_0x45f4b4,_0x4416fc){
return 0x2*_0x45f4b4/_0x4416fc;

},'laneMarkerWidth':function(_0xc30d50,_0x4faaad){
return _0xc30d50/Math['max'](0x10,0x2*_0x4faaad);

},'exponentialFog':function(_0x535ff6,_0x87fb59){
return 0x1/Math['pow'](Math['E'],_0x535ff6*_0x535ff6*_0x87fb59);

},'toInt':function(_0x4cbe49,_0x54f898){
if(null!==_0x4cbe49){
var _0x561e9f=parseInt(_0x4cbe49,0xa);
if(!isNaN(_0x561e9f))return _0x561e9f;

}return this['toInt'](_0x54f898,0x0);

},'randomChoice':function(_0x8e4449){
return _0x8e4449[this['randomInt'](0x0,_0x8e4449['length']-0x1)];

},'interpolate':function(_0x3d00de,_0x54b829,_0x5681cd){
return _0x3d00de+(_0x54b829-_0x3d00de)*_0x5681cd;

},'percentRemaining':function(_0x4f44e3,_0x245f12){
return _0x4f44e3%_0x245f12/_0x245f12;

},'randomInt':function(_0x88caf8,_0x26a791){
return~~this['interpolate'](_0x88caf8,_0x26a791,Math['random']());

},'overlap':function(_0x4c26b3,_0x7bdf24,_0x235c5f,_0x1fe568,_0x4f3439){
return _0x4f3439=(_0x4f3439||0x1)/0x2,!(_0x4c26b3+_0x7bdf24*_0x4f3439<_0x235c5f-_0x1fe568*_0x4f3439||_0x4c26b3-_0x7bdf24*_0x4f3439>_0x235c5f+_0x1fe568*_0x4f3439);

},'updatePosition':function(_0x3beab3){
this['currentSpeed']=_0x3beab3,this['position']=~~this['increase'](this['position'],ig['system']['tick']*_0x3beab3,this['trackLength']);

},'polygon':function(_0x42a68c,_0x54bfa0,_0xc3ed8a,_0x2f629e,_0x41bd82,_0x25497f,_0x648253,_0x3fea86,_0x4b5082,_0x916f86,_0x2463f8,_0x6da948){
var _0x2c452a=_0x6da948?_0x6da948:{

};
_0x6da948=_0x2c452a['texture'],_0x2c452a=_0x2c452a['type'],_0x54bfa0['fillStyle']=_0x2463f8;
if(_0x6da948)switch(_0x2c452a){
case'roadbase':_0x54bfa0['beginPath'](),_0x54bfa0['moveTo'](this['pos']['x']+_0xc3ed8a,this['pos']['y']+_0x2f629e),_0x54bfa0['lineTo'](this['pos']['x']+_0x41bd82,this['pos']['y']+_0x25497f),_0x54bfa0['lineTo'](this['pos']['x']+_0x648253,this['pos']['y']+_0x3fea86),_0x54bfa0['lineTo'](this['pos']['x']+_0x4b5082,this['pos']['y']+_0x916f86),_0x54bfa0['clip']();
break;
case'roadside':_0x2f629e=ig['deg2pointline'](_0x41bd82,_0x25497f,_0x648253,_0x3fea86)-0x5a,_0x2f629e=ig['deg2rad'](-_0x2f629e),_0x648253=this['pos']['x']+_0x41bd82-(this['pos']['x']+_0xc3ed8a),_0xc3ed8a=this['pos']['x']+_0xc3ed8a+_0x648253/0x2,_0x25497f=this['pos']['y']+_0x25497f,_0x3fea86=this['pos']['y']+_0x3fea86-_0x25497f,_0x41bd82=_0x648253/0x1e,_0x3fea86/=0xbe,_0x54bfa0['setTransform'](0x1,0x0,Math['tan'](_0x2f629e),0x1,_0xc3ed8a,_0x25497f),_0x54bfa0['scale'](_0x41bd82,_0x3fea86),_0x54bfa0['fillStyle']=_0x6da948['patterns'][_0x42a68c['texture']['roadsideSc']],_0x54bfa0['fillRect'](0x0,0x0,_0x6da948['width'],_0x6da948['height']);
break;
case'roadline':_0x54bfa0['globalAlpha']=0.5,_0x2f629e=ig['deg2pointline'](_0x41bd82,_0x25497f,_0x648253,_0x3fea86)-0x5a,_0x2f629e=ig['deg2rad'](-_0x2f629e),_0x648253=this['pos']['x']+_0x41bd82-(this['pos']['x']+_0xc3ed8a),_0xc3ed8a=this['pos']['x']+_0x41bd82,_0x25497f=this['pos']['y']+_0x25497f,_0x3fea86=this['pos']['y']+_0x3fea86-_0x25497f,_0x41bd82=_0x648253/0x1e,_0x3fea86/=0xbe,_0x54bfa0['setTransform'](0x1,0x0,Math['tan'](_0x2f629e),0x1,_0xc3ed8a,_0x25497f),_0x54bfa0['scale'](_0x41bd82,_0x3fea86),_0x54bfa0['fillStyle']=_0x6da948['patterns'][_0x42a68c['texture']['roadsideSc']],_0x54bfa0['fillRect'](0x0,0x0,_0x6da948['size']['x'],_0x6da948['size']['y']);

}else _0x54bfa0['beginPath'](),_0x54bfa0['moveTo'](this['pos']['x']+_0xc3ed8a,this['pos']['y']+_0x2f629e),_0x54bfa0['lineTo'](this['pos']['x']+_0x41bd82,this['pos']['y']+_0x25497f),_0x54bfa0['lineTo'](this['pos']['x']+_0x648253,this['pos']['y']+_0x3fea86),_0x54bfa0['lineTo'](this['pos']['x']+_0x4b5082,this['pos']['y']+_0x916f86),_0x54bfa0['fill']();
_0x54bfa0['resetTransform']();

},'fog2':function(_0x3e127f,_0x1ea198,_0x1143b6,_0x53af24,_0x5c131a,_0x180596,_0x365e25,_0xfc09c0,_0x16d7fa,_0x2f70b1,_0x1f99d3){
0x1>_0x1ea198&&(_0x3e127f['fillStyle']=_0x1f99d3,_0x3e127f['globalAlpha']=0x1-_0x1ea198,_0x3e127f['beginPath'](),_0x3e127f['moveTo'](_0x1143b6,this['pos']['y']+_0x53af24),_0x3e127f['lineTo'](_0x5c131a,this['pos']['y']+_0x180596),_0x3e127f['lineTo'](_0x365e25,this['pos']['y']+_0xfc09c0),_0x3e127f['lineTo'](_0x16d7fa,this['pos']['y']+_0x2f70b1),_0x3e127f['closePath'](),_0x3e127f['fill'](),_0x3e127f['globalAlpha']=0x1);

},'fog':function(_0x5ed3d4,_0x5a5610,_0x57519c,_0x3a9e02,_0x186986,_0x12d473,_0x49a4d1){
0x1>_0x12d473&&(_0x5ed3d4['globalAlpha']=0x1-_0x12d473,_0x5ed3d4['fillStyle']=_0x49a4d1,_0x5ed3d4['fillRect'](0x0,this['pos']['y']+_0x57519c,ig['system']['width'],_0x186986),_0x5ed3d4['globalAlpha']=0x1);

},'increase':function(_0x3ff46b,_0x3f076d,_0x20d20f){
for(_0x3ff46b+=_0x3f076d;
_0x3ff46b>=_0x20d20f;
)_0x3ff46b-=_0x20d20f;
for(;
0x0>_0x3ff46b;
)_0x3ff46b+=_0x20d20f;
return _0x3ff46b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.tutorial-hand')['requires']('impact.entity')['defines'](function(){
EntityTutorialHand=ig['Entity']['extend']({
'image':new ig['Image']('media/graphics/sprites/ui/hand.png'),'handOffset':{
'x':0x0,'y':0x0
},'pointerOffset':{
'x':0x21,'y':0xe
},'maxOffsetHandSwipe':0x190,'zIndex':0xc,'alpha':0x0,'visible':!0x1,'step':0x0,'isSwipeLeft':!0x1,'lineProgress':0x0,'init':function(_0x3f1bc7,_0x37d198,_0x3263d2){
this['parent'](_0x3f1bc7,_0x37d198,_0x3263d2),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
});

},'show':function(_0x5208cb){
this['step']=_0x5208cb,this['alpha']=0x1;
switch(_0x5208cb){
case 0x1:this['controlMoveLeft']();
break;
case 0x2:case 0x3:this['shakeTweenUpDown']();

}this['visible']=!0x0;

},'shakeTweenUpDown':function(){
var _0x23a7ac=this['tween']({
'handOffset':{
'y':0x14
}
},0.2,{

}),_0x2fd2b0=this['tween']({
'handOffset':{
'y':0x0
}
},0.2,{

})['chain'](_0x23a7ac);
_0x23a7ac['chain'](_0x2fd2b0)['start']();

},'shakeTweenLeftRight':function(){
var _0x10fd5e=this['tween']({
'handOffset':{
'x':0x0
}
},0.2,{

}),_0x519b34=this['tween']({
'handOffset':{
'x':0x14
}
},0.2,{

})['chain'](_0x10fd5e);
_0x10fd5e['chain'](_0x519b34)['start']();

},'controlMoveLeft':function(){
this['isSwipeLeft']=!0x0,this['handOffset']['x']=0x0;
var _0x4b97b8=this['tween']({

},0x1,{
'onComplete':function(){
this['controlMoveRight']();

}['bind'](this)
}),_0x4b97b8=this['tween']({
'alpha':0x0
},0.5,{

})['chain'](_0x4b97b8),_0x4b97b8=this['tween']({
'handOffset':{
'x':-this['maxOffsetHandSwipe']
}
},0x1,{

})['chain'](_0x4b97b8);
this['tween']({
'alpha':0x1
},0.3,{

})['chain'](_0x4b97b8)['start']();

},'controlMoveRight':function(){
this['isSwipeLeft']=!0x1,this['handOffset']['x']=0x0;
var _0x32cc7b=this['tween']({
'alpha':0x1
},0.3,{

}),_0x32cc7b=this['tween']({

},0x1,{
'onComplete':function(){
this['controlMoveLeft']();

}['bind'](this)
}),_0x32cc7b=this['tween']({
'alpha':0x0
},0.5,{

})['chain'](_0x32cc7b),_0x32cc7b=this['tween']({
'handOffset':{
'x':this['maxOffsetHandSwipe']
}
},0x1,{

})['chain'](_0x32cc7b),_0x32cc7b=this['tween']({
'alpha':0x1
},0.3,{

})['chain'](_0x32cc7b);
_0x32cc7b['start']();

},'hide':function(){
this['stopTweens'](),this['alpha']=0x1,this['visible']=!0x1,this['step']=0x0,this['handOffset']={
'x':0x0,'y':0x0
};

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x455860,_0x21fd18,_0x5127c2,_0xa5a42d=ig['system']['context'];
_0x455860=this['size']['x'],_0x21fd18=this['size']['y'],_0x5127c2=ig['system']['width']/0x2,_0x21fd18=ig['system']['height']/0x2-_0x21fd18/0x2,_0x5127c2-=_0x455860/0x2,_0xa5a42d['save'](),_0xa5a42d['globalAlpha']=this['alpha'];
switch(this['step']){
case 0x1:_0x455860=this['isSwipeLeft']?-0xa:0x46;
var _0x33a988=_0x5127c2+this['pointerOffset']['x']-this['pointerOffset']['y']+_0x455860,_0x5f4390=this['pointerOffset']['y'];
_0x5127c2+=this['handOffset']['x']+_0x455860,this['isSwipeLeft']?(_0x455860=_0x33a988,_0x33a988=_0x5127c2+this['pointerOffset']['x']-this['pointerOffset']['y'],_0x455860=_0x455860-_0x33a988<0x2*_0x5f4390?0x2*_0x5f4390:_0x455860-_0x33a988):_0x455860=_0x5127c2-_0x33a988+this['pointerOffset']['x']+this['pointerOffset']['y']<0x2*_0x5f4390?0x2*_0x5f4390:_0x5127c2-_0x33a988+this['pointerOffset']['x']+this['pointerOffset']['y'],_0xa5a42d['fillStyle']='rgba(255,255,255,0.4)',_0xa5a42d['roundRect'](_0x33a988,_0x21fd18,_0x455860,0x2*_0x5f4390,1.5*_0x5f4390,!0x0,!0x1);
break;
case 0x2:_0x21fd18={
'lineWidth':0x6,'shadowColor':'#000','shadowBlur':0xa,'strokeStyle':'#fff'
},ig['drawRunLineRect'](_0xa5a42d,0x1e,0xa0,0xc8,0x6e,0x32,0.3,this['lineProgress'],_0x21fd18),this['lineProgress']+=0.01,_0x5127c2=0x96-_0x455860/0x2,_0x21fd18=0xfa+this['handOffset']['y'];
break;
case 0x3:_0x21fd18={
'lineWidth':0xa,'shadowColor':'#000','shadowBlur':0x14,'strokeStyle':'#fff'
},ig['drawRunLineRect'](_0xa5a42d,0x14,0x1e,0x12c,0x6e,0x32,0.3,this['lineProgress'],_0x21fd18),this['lineProgress']+=0.01,_0x5127c2=0x9b,_0x21fd18=0x78+this['handOffset']['y'];
break;
default:return;

}_0xa5a42d['translate'](_0x5127c2,_0x21fd18),_0xa5a42d['rotate'](0x0),this['image']['draw'](0x0,0x0),_0xa5a42d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.hud')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.objects.tutorial-hand')['defines'](function(){
EntityHUD=ig['Entity']['extend']({
'livesIcon':new ig['Image']('media/graphics/sprites/ui/lives.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/coins-icon.png'),'zIndex':0x63,'bLayerSizeX':0x0,'bLayerAlpha':0x0,'tweenTextPos':{
'x':0x0,'y':0x0
},'tweenTextAlpha':{
'x':0x0,'y':0x0
},'tweenText':'','isTweenTextShown':!0x1,'notificationPanelSizeX':0x0,'notificationPanelSizeY':0x64,'notificationText':'','isNotifTextShown':!0x1,'notificationLifeTime':1.5,'state':null,'init':function(_0xe95df4,_0xac6abe,_0x21c439){
this['parent'](_0xe95df4,_0xac6abe,_0x21c439),ig['game']['hud']=this;

},'onResizeScreen':function(){
this['bLayerSizeX']=1.5*ig['system']['width'];

},'reload':function(_0x1f1813,_0x483a38){
ig['game']['entities']['push'](this),ig['game']['sortEntitiesDeferred'](),this['bLayerAlpha']=0x1,this['hideBLayer'](_0x1f1813,_0x483a38);

},'showTweenText':function(_0x5e8a5a,_0x24042f,_0x121e09,_0x4c6a88){
this['tweenText']=_0x5e8a5a,this['tweenTextPos']={
'x':_0x24042f,'y':_0x121e09
},_0x5e8a5a=this['tweenTextPos']['y']-0x14,this['tweenTextAlpha']=0x1,this['isTweenTextShown']=!0x0,_0x24042f=this['tween']({
'tweenTextAlpha':0x0
},0.5,{
'onComplete':function(){
this['isTweenTextShown']=!0x1,_0x4c6a88&&_0x4c6a88();

}['bind'](this)
}),this['tween']({
'tweenTextPos':{
'y':_0x5e8a5a
}
},0.5,{

})['chain'](_0x24042f)['start']();

},'showBLayer':function(_0x236e9e){
this['state']='blackLayer',this['tween']({
'bLayerAlpha':0x1
},0.3,{
'onComplete':function(){
_0x236e9e&&_0x236e9e();

}['bind'](this)
})['start']();

},'hideBLayer':function(_0x48d697,_0xe61460){
this['state']='blackLayer';
var _0x49d4f4=this['tween']({
'bLayerAlpha':0x0
},0.3,{
'onComplete':function(){
this['state']=_0x48d697,_0xe61460&&_0xe61460();

}['bind'](this)
});
this['tween']({

},0.3,{

})['chain'](_0x49d4f4)['start']();

},'showNotif':function(_0x4a4e97){
this['notificationText']=_0x4a4e97,_0x4a4e97=Math['floor'](ig['system']['context']['measureText'](this['notificationText'])['width']),this['tween']({
'notificationPanelSizeX':0x168+_0x4a4e97
},0.5,{
'onComplete':function(){
this['isNotifTextShown']=!0x0,this['hideNotif']();

}['bind'](this)
})['start']();

},'hideNotif':function(){
var _0x45c09f=this['tween']({
'notificationPanelSizeX':0x0
},0.5,{
'onComplete':function(){

}['bind'](this)
});
this['tween']({

},this['notificationLifeTime'],{
'onComplete':function(){
this['isNotifTextShown']=!0x1;

}['bind'](this)
})['start']()['chain'](_0x45c09f);

},'pause':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'update':function(){
this['parent']();

},'draw':function(){
ig['system']['context']['save'](),this['drawFps'](),this['drawIcons'](),this['drawTweenText'](),this['drawNotification'](),this['drawBLayer'](),ig['system']['context']['restore']();

},'drawFps':function(){
if(ig['debug']){
var _0x52e9c6;
_0x52e9c6=ig['system']['height'];
var _0x35cace=ig['system']['context'];
_0x35cace['fillStyle']='#fff',_0x35cace['font']='60px\x20rajdhani',_0x35cace['textAlign']='left',_0x35cace['textBaseline']='middle',_0x35cace['globalAlpha']=this['tweenTextAlpha'],_0x35cace['fillText']('FPS\x20:\x20'+Math['round'](0x3e8/ ig['debug']['debugTickAvg']),0x14,_0x52e9c6/0x2-0xc8),_0x35cace['globalAlpha']=0x1;

}
},'drawIcons':function(){
if('gameplay'==this['state']){
this['livesIcon']['draw'](0x1e,0x14),this['coinsIcon']['draw'](0x1e,0x14+this['livesIcon']['height']+0x14);
var _0x3491fe=ig['system']['context'];
_0x3491fe['fillStyle']='#fff',_0x3491fe['font']='60px\x20rajdhani',_0x3491fe['textAlign']='left',_0x3491fe['textBaseline']='middle',_0x3491fe['fillText'](ig['game']['manager']['currentLives'],0xfa,this['livesIcon']['height']/0x2+0x22),_0x3491fe['fillText'](ig['game']['manager']['coins'],0x69,1.5*this['livesIcon']['height']+0x1e);

}
},'drawTweenText':function(){
if(this['isTweenTextShown']){
var _0x522fc4=ig['system']['context'];
_0x522fc4['fillStyle']='#fff',_0x522fc4['font']='60px\x20rajdhani',_0x522fc4['textAlign']='left',_0x522fc4['textBaseline']='middle',_0x522fc4['fillText'](this['tweenText'],this['tweenTextPos']['x'],this['tweenTextPos']['y']);

}
},'drawNotification':function(){
var _0x2f89fc,_0xec302a,_0x14ae00,_0x40f2d2,_0x842f4f=ig['system']['context'];
_0x2f89fc=this['notificationPanelSizeX'];
if(0x0!=_0x2f89fc){
_0xec302a=this['notificationPanelSizeY'],_0x14ae00=ig['system']['width']/0x2,_0x40f2d2=ig['system']['height']/0x2-0x12c,_0x14ae00-=_0x2f89fc/0x2;
var _0x18d0ce=ig['hexToRgb']('#231f20'),_0x50d9e1=_0x842f4f['createLinearGradient'](_0x14ae00,0x0,_0x14ae00+_0x2f89fc,0x0);
_0x50d9e1['addColorStop'](0x0,'rgba('+[_0x18d0ce['r'],_0x18d0ce['g'],_0x18d0ce['b']]['join']()+',0)'),_0x50d9e1['addColorStop'](0.4,'#231f20'),_0x50d9e1['addColorStop'](0.6,'#231f20'),_0x50d9e1['addColorStop'](0x1,'rgba('+[_0x18d0ce['r'],_0x18d0ce['g'],_0x18d0ce['b']]['join']()+',0)'),_0x842f4f['fillStyle']=_0x50d9e1,_0x842f4f['fillRect'](_0x14ae00,_0x40f2d2,_0x2f89fc,_0xec302a),this['isNotifTextShown']&&(_0x842f4f['fillStyle']='white',_0x842f4f['font']='60px\x20rajdhani',_0x842f4f['textAlign']='center',_0x842f4f['textBaseline']='middle',_0x842f4f['fillText'](this['notificationText'],_0x14ae00+_0x2f89fc/0x2,_0x40f2d2+_0xec302a/0x2+0x9));

}
},'drawBLayer':function(){
if('blackLayer'==this['state']){
var _0x405893,_0x1e4de5,_0x393b02=ig['system']['context'];
_0x405893=ig['system']['width'],_0x1e4de5=ig['system']['height'],_0x393b02['globalAlpha']=this['bLayerAlpha'],_0x393b02['fillStyle']='#000',_0x393b02['fillRect'](0x0,0x0,_0x405893,_0x1e4de5),_0x393b02['globalAlpha']=0x1;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.home')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.popup.settings','game.entities.popup.sfx-option','game.entities.controller.road','game.entities.controller.hud','game.entities.buttons.button-more-games')['defines'](function(){
EntityHome=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'logo':new ig['Image']('media/graphics/sprites/ui/title.png'),'test':new ig['Image']('media/graphics/sprites/obstacles/block.png'),'zIndex':0x1,'buttons':[],'init':function(_0x71ef9d,_0x4743f6,_0xcdbb87){
this['parent'](_0x71ef9d,_0x4743f6,_0xcdbb87),this['initButtons'](),ig['game']['hud']?ig['game']['hud']['reload']('mainmenu'):ig['game']['spawnEntity'](EntityHUD,0x0,0x0,{

});

},'initButtons':function(){
var _0x355caa=-0x78,_0x1cbbc3;
_SETTINGS['MoreGames']['Enabled']&&(_0x1cbbc3=ig['game']['spawnEntity'](EntityButtonMoreGames,0x0,_0x355caa,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x258,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','textAlign':'right','imageColor':'#1f1d1c','text':_STRINGS['Game']['moregames'],'onHover':function(){
this['fontSize']=0x82,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x64,this['setScale'](0x1);

}
}),_0x355caa-=0x1e+_0x1cbbc3['size']['y'],this['buttons']['push'](_0x1cbbc3)),_0x1cbbc3=ig['game']['spawnEntity'](EntityButtonText,0x0,_0x355caa,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','textAlign':'right','imageColor':'#1f1d1c','onClick':this['onClickSettingsButton']['bind'](this),'text':_STRINGS['Game']['settings'],'onHover':function(){
this['fontSize']=0x82,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x64,this['setScale'](0x1);

}
}),this['buttons']['push'](_0x1cbbc3),_0x355caa-=0x1e+_0x1cbbc3['size']['y'],_0x1cbbc3=ig['game']['spawnEntity'](EntityButtonText,0x0,_0x355caa,{
'zIndex':this['zIndex']+0x1,'size':{
'x':0x12c,'y':0x8c
},'offsetText':{
'x':-0x32,'y':0x5
},'anchor':'bottom-right','align':'right','fontAlign':'right','fontSize':0x82,'textAlign':'right','imageColor':'#1f1d1c','onClick':this['onClickPlay']['bind'](this),'text':_STRINGS['Game']['play'],'onHover':function(){
this['fontSize']=0x96,this['setScale'](1.3);

},'onLeaveHover':function(){
this['fontSize']=0x82,this['setScale'](0x1);

}
}),this['buttons']['push'](_0x1cbbc3);
for(_0x355caa=0x0;
_0x355caa<this['buttons']['length'];
_0x355caa++)_0x1cbbc3=this['buttons'][_0x355caa],0x0<=_0x355caa-0x1&&_0x1cbbc3['linkWith'](this['buttons'][_0x355caa-0x1]),_0x355caa+0x1<this['buttons']['length']&&_0x1cbbc3['linkWith'](this['buttons'][_0x355caa+0x1]);

},'onClickPlay':function(){
this['disableButtons'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelGameplay);

});

},'onClickSettingsButton':function(){
this['disableButtons'](),this['popupSettings']=ig['game']['spawnEntity'](PopupSettings,0x0,0x0,{
'onClose':this['onCloseSettings']['bind'](this)
});

},'onCloseSettings':function(){
this['enableButtons'](),this['popupSettings']['kill']();

},'disableButtons':function(){
for(var _0x1174fa=0x0;
_0x1174fa<this['buttons']['length'];
_0x1174fa++){
var _0x1526dd=this['buttons'][_0x1174fa];
_0x1526dd['disable']instanceof Function&&_0x1526dd['disable']();

}
},'enableButtons':function(){
for(var _0xba203f=0x0;
_0xba203f<this['buttons']['length'];
_0xba203f++){
var _0x245477=this['buttons'][_0xba203f];
_0x245477['enable']instanceof Function&&_0x245477['enable']();

}
},'draw':function(){
this['parent'](),this['drawBackground'](),this['logo']['draw'](ig['system']['width']/0x2-this['logo']['width']/0x2,0xf0);

},'drawBackground':function(){
var _0x1f9a3b,_0x5bb37f,_0x4baf6a,_0x4ebb32;
_0x4ebb32=0x1,ig['system']['width']>this['bg']['width']?_0x4ebb32=ig['system']['width']/this['bg']['width']:ig['system']['height']>this['bg']['height']&&(_0x4ebb32=ig['system']['height']/this['bg']['height']),_0x1f9a3b=this['bg']['width']*_0x4ebb32,_0x5bb37f=this['bg']['height']*_0x4ebb32,_0x4baf6a=ig['system']['width']-_0x1f9a3b+(ig['system']['width']+0x190*_0x4ebb32<_0x1f9a3b?0x190*_0x4ebb32:0x0),1.1<ig['responsive']['scaleY']&&(_0x4baf6a=-(0x12c*_0x4ebb32)),_0x4ebb32=ig['system']['height']-_0x5bb37f+(ig['system']['height']+0xc8*_0x4ebb32<_0x5bb37f?0xc8*_0x4ebb32:0x0),ig['packer']?this['bg']['drawImage'](_0x4baf6a,_0x4ebb32,_0x1f9a3b,_0x5bb37f):ig['system']['context']['drawImage'](this['bg']['data'],_0x4baf6a,_0x4ebb32,_0x1f9a3b,_0x5bb37f);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.home')['requires']('impact.image','game.entities.controller.home','game.entities.pointer')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHome','x':0xcc,'y':0xc0
},{
'type':'EntityPointer','x':0x1d0,'y':0xb4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'isActive':!0x1,'imgOn':new ig['Image']('media/graphics/sprites/ui/btn-sound-on.png'),'imgOff':new ig['Image']('media/graphics/sprites/ui/btn-sound-off.png'),'name':'audio','init':function(_0x2ed20e,_0x55db09,_0xc2f687){
this['parent'](_0x2ed20e,_0x55db09,_0xc2f687),this['isActive']=ig['game']['load'](this['name']),this['setImage'](this['isActive']?this['imgOn']:this['imgOff']);

},'onClick':function(){
(this['isActive']=!this['isActive'])?(ig['soundHandler']['unmuteAll'](!0x0),ig['game']['save'](this['name'],!0x0)):(ig['soundHandler']['muteAll'](!0x0),ig['game']['save'](this['name'],!0x1)),this['setImage'](this['isActive']?this['imgOn']:this['imgOff']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.car')['requires']('impact.entity')['defines'](function(){
EntityCar=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['B'],'image':null,'idleImage':new ig['Image']('media/graphics/sprites/car/center.png'),'turnLeftImage':new ig['Image']('media/graphics/sprites/car/turn-left2.png'),'turnRightImage':new ig['Image']('media/graphics/sprites/car/turn-right2.png'),'currentLanePosX':0x0,'switchLaneTime':0.5,'isSwitchingLane':!0x1,'targetLane':0x0,'switchLaneSpeed':0.0004,'zIndex':0x7,'scale':0x1,'offsetShake':{
'x':0x0,'y':0x0
},'switchlaneSFX':['skid1','skid2','skid3','skid4'],'debugger':!0x1,'init':function(_0x377183,_0x7324ae,_0x27a061){
this['parent'](_0x377183,_0x7324ae,_0x27a061),this['setState'](0x0),this['setAnchoredPosition'](0x0,-0x122,'bottom'),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2+this['offsetShake']['x'],this['pos']['y']+=this['offsetShake']['y'];
if(!ig['game']['manager']['isPaused']&&!ig['game']['manager']['isGameOver']&&this['isSwitchingLane']){
var _0x3e6c2d;
this['targetLane']<this['currentLanePosX']?(this['currentLanePosX']-=ig['system']['tick']*ig['game']['manager']['speed']*this['switchLaneSpeed'],_0x3e6c2d=!0x0):(this['currentLanePosX']+=ig['system']['tick']*ig['game']['manager']['speed']*this['switchLaneSpeed'],_0x3e6c2d=!0x1),_0x3e6c2d&&this['currentLanePosX']<this['targetLane']||!_0x3e6c2d&&this['currentLanePosX']>this['targetLane']?(this['currentLanePosX']=this['targetLane'],this['isSwitchingLane']=!0x1,this['setState'](0x0)):this['currentLanePosX']=~~(0x64*this['currentLanePosX'])/0x64;

}
},'testTweenLaneX':function(){
var _0x24d496=this['tween']({
'currentLanePosX':0x2
},0x5,{

}),_0xea76aa=this['tween']({
'currentLanePosX':-0x2
},0x5,{

});
_0x24d496['chain'](_0xea76aa),_0xea76aa['chain'](_0x24d496),_0x24d496['start']();

},'startShake':function(_0x5d77d){
this['offsetShake']=_0x5d77d;

},'stopShake':function(){
this['offsetShake']={
'x':0x0,'y':0x0
};

},'paused':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'setState':function(_0x25a646){
switch(_0x25a646){
case 0x0:this['image']=this['idleImage'];
break;
case 0x1:this['image']=this['turnLeftImage'];
break;
case 0x2:this['image']=this['turnRightImage'];
break;
default:this['image']=this['idleImage'];

}this['size']['x']=this['image']['width']/0x2,this['size']['y']=this['image']['height']/0x2;

},'moveTo':function(_0xd48a6a,_0x5dbf39){
this['setState'](_0x5dbf39),ig['game']['playSfx'](this['switchlaneSFX'][ig['randomInt'](0x0,this['switchlaneSFX']['length']-0x1)]),this['isSwitchingLane']=!0x0,this['targetLane']=_0xd48a6a;

},'draw':function(){
this['parent'](),ig['system']['context']['save']();
var _0x575b4a=this['image']['width']*this['scale'],_0x18fa1c=this['image']['height']*this['scale'],_0x579c63=ig['system']['width']/0x2-_0x575b4a/0x2,_0x268703=this['pos']['y']-_0x18fa1c/0x2,_0x1326dc=0x1*_0x575b4a;
ig['system']['context']['setTransform'](0x1,0x0,0x0,-0x1,0x0,0x0),ig['system']['context']['shadowColor']='rgba(0,0,0,0.3)',ig['system']['context']['shadowOffsetY']=_0x268703+1.2*_0x18fa1c,this['image']==this['turnLeftImage']?(ig['system']['context']['shadowOffsetX']=0.08*-_0x575b4a,_0x268703+=0x14):this['image']==this['turnRightImage']?(ig['system']['context']['shadowOffsetX']=0.08*+_0x575b4a,_0x268703+=0x14):(ig['system']['context']['translate'](ig['system']['width']/0x2,0x0),this['image']['drawImage'](0x0,0x0,0x0,0x0,-_0x1326dc/0x2,0x0,_0x1326dc,_0x18fa1c)),ig['system']['context']['resetTransform'](),ig['packer']?this['image']['drawImage'](_0x579c63,_0x268703,_0x575b4a,_0x18fa1c):ig['system']['context']['drawImage'](this['image']['data'],_0x579c63,_0x268703,_0x575b4a,_0x18fa1c),this['debugger']&&(ig['system']['context']['strokeStyle']='red',ig['system']['context']['lineWidth']=0x2,ig['system']['context']['strokeRect'](ig['system']['getDrawPos'](this['pos']['x']['round']()-ig['game']['screen']['x'])-0.5,ig['system']['getDrawPos'](this['pos']['y']['round']()-ig['game']['screen']['y'])-0.5,this['size']['x']*ig['system']['scale'],this['size']['y']*ig['system']['scale'])),ig['system']['context']['restore']();

},'check':function(_0x30cd29){
!(_0x30cd29 instanceof EntityGameManager)&&_0x30cd29['onHitCallback']instanceof Function&&(_0x30cd29['onHitCallback'](_0x30cd29,!0x0),_0x30cd29['kill']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.objects.road-item')['requires']('impact.entity')['defines'](function(){
EntityRoadItem=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'tag':'road-item','image':null,'zIndex':0x7,'offset':0x0,'offsetX':-0.5,'offsetY':-0x1,'scaleX':0x1,'scaleY':0x1,'costumScale':0.005,'sourceImagePos':{
'x':0x0,'y':0x0
},'currentLaneIndex':0x0,'spriteScale':0x1,'z':0x0,'segment':null,'frame':null,'onRoad':!0x1,'isActive':!0x0,'isMove':!0x0,'unmoveTick':0x0,'delayToRemove':0x2,'init':function(_0x5baba1,_0x2c8df4,_0xb9e948){
this['parent'](_0x5baba1,_0x2c8df4,_0xb9e948),this['image']&&(this['size']={
'x':this['image']['width'],'y':this['image']['height']
}),this['frame']={
'x':this['sourceImagePos']['x'],'y':this['sourceImagePos']['y'],'w':this['size']['x'],'h':this['size']['y'],'ox':0x0,'oy':0x0,'sprite':this['image']
};

},'update':function(){
ig['game']['manager']['isPaused']||(this['isMove']&&(this['unmoveTick']=0x0,this['isMove']=!0x1),this['unmoveTick']+=ig['system']['tick'],this['unmoveTick']>this['delayToRemove']&&(this['segment']&&(this['segment']['items']=[]),this['kill']()));

},'kill':function(){
this['parent'](),this['isActive']=!0x1;

},'onHitCallback':function(){

}
}),EntityObstacle=EntityRoadItem['extend']({
'tag':'obstacle','image':new ig['Image']('media/graphics/sprites/obstacles/block.png'),'costumScale':0.004
}),EntityCollectable=EntityRoadItem['extend']({
'tag':'collectable','image':new ig['Image']('media/graphics/sprites/collectables/coins.png'),'costumScale':0.005
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.paused')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupPaused=EntityPopup['extend']({
'titleText':_STRINGS['Game']['paused'],'initButtons':function(){
var _0x4c5c73=0x0;
this['spawnChild'](EntityButtonText,0x0,_0x4c5c73,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickResume']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['resume']
}),_0x4c5c73+=0x78,this['spawnChild'](EntityButtonText,0x0,_0x4c5c73,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickRetry']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['retry']
}),this['spawnChild'](EntityButtonText,0x0,_0x4c5c73+0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'fontSize':0x3c,'onReleased':this['onClickMainMenu']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['mainmenu']
});

},'onClickMainMenu':function(){
this['hide'](),ig['game']['manager']['stopSfxLoop'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelHome);

});

},'onClickRetry':function(){
this['hide'](),ig['game']['manager']['stopSfxLoop'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['reloadLevel']();

});

},'onClickResume':function(){
this['hide'](),this['onClose']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.revive')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupRevive=EntityPopup['extend']({
'titleText':_STRINGS['Game']['revive'],'numChance':0x0,'notificationPanelSizeX':0x0,'notificationPanelSizeY':0xc8,'notificationText':'','isNotifTextShown':!0x1,'rvIcon':new ig['Image']('media/graphics/sprites/ui/rv-icon.png'),'initButtons':function(){
this['spawnChild'](ButtonYes,0x0,0x0,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickYes']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['yes']
}),this['spawnChild'](EntityButtonText,0x0,0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','tripleGrdColor':!0x0,'onReleased':this['onClickNo']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['no']
});

},'update':function(){
this['parent']();

},'showNotif':function(_0x140914,_0x2b1131){
this['notificationText']=_0x140914,this['tween']({
'notificationPanelSizeX':0x258
},0.5,{
'onComplete':function(){
this['isNotifTextShown']=!0x0,this['hideNotif'](_0x2b1131);

}['bind'](this)
})['start']();

},'hideNotif':function(_0x4c9122){
var _0x2fe0bc=this['tween']({
'notificationPanelSizeX':0x0
},0.5,{
'onComplete':function(){
_0x4c9122&&_0x4c9122();

}['bind'](this)
});
this['tween']({

},0x1,{
'onComplete':function(){
this['isNotifTextShown']=!0x1;

}['bind'](this)
})['chain'](_0x2fe0bc)['start']();

},'hide':function(){
this['isActive']=!0x1;
for(var _0x15e5de=0x0;
_0x15e5de<this['children']['length'];
_0x15e5de++){
var _0x12bd11=this['children'][_0x15e5de];
_0x12bd11['hide']instanceof Function&&_0x12bd11['hide']();

}
},'draw':function(){
this['parent']();
var _0xb3a65d,_0x1c91cd;
_0xb3a65d=ig['system']['width'],_0x1c91cd=ig['system']['height'],_0xb3a65d/=0x2,_0x1c91cd/=0x2;
var _0x4bfb41=ig['system']['context'],_0x1b0291=_STRINGS['Game']['reviveComment']+this['numChance'];
_0x4bfb41['save'](),0x1!=this['alpha']&&(_0x4bfb41['globalAlpha']=this['alpha']),this['isActive']&&(_0x4bfb41['fillStyle']='#000',_0x4bfb41['font']='60px\x20rajdhani',_0x4bfb41['textAlign']='center',_0x4bfb41['textBaseline']='middle',_0x4bfb41['fillText'](_0x1b0291,_0xb3a65d-0x3,_0x1c91cd+0x3-0x64),_0x4bfb41['fillStyle']='#fff',_0x4bfb41['fillText'](_0x1b0291,_0xb3a65d,_0x1c91cd-0x64)),this['drawNotification'](),_0x4bfb41['restore']();

},'drawTitle':function(){
this['isActive']&&this['parent']();

},'drawNotification':function(){
var _0x3e8086,_0x39b533,_0x27b991,_0x1270b0,_0x133f00=ig['system']['context'];
_0x3e8086=this['notificationPanelSizeX'];
if(0x0!=_0x3e8086){
_0x39b533=this['notificationPanelSizeY'],_0x27b991=ig['system']['width']/0x2,_0x1270b0=ig['system']['height']/0x2-_0x39b533/0x2,_0x27b991-=_0x3e8086/0x2;
var _0x47ada6=ig['hexToRgb']('#231f20'),_0x27426e=_0x133f00['createLinearGradient'](_0x27b991,0x0,_0x27b991+_0x3e8086,0x0);
_0x27426e['addColorStop'](0x0,'rgba('+[_0x47ada6['r'],_0x47ada6['g'],_0x47ada6['b']]['join']()+',0)'),_0x27426e['addColorStop'](0.4,'#231f20'),_0x27426e['addColorStop'](0.6,'#231f20'),_0x27426e['addColorStop'](0x1,'rgba('+[_0x47ada6['r'],_0x47ada6['g'],_0x47ada6['b']]['join']()+',0)'),_0x133f00['fillStyle']=_0x27426e,_0x133f00['fillRect'](_0x27b991,_0x1270b0,_0x3e8086,_0x39b533),this['isNotifTextShown']&&(_0x133f00['fillStyle']='white',_0x133f00['font']='140px\x20rajdhani',_0x133f00['textAlign']='center',_0x133f00['textBaseline']='middle',_0x133f00['fillText'](this['notificationText'],_0x27b991+_0x3e8086/0x2,_0x1270b0+_0x39b533/0x2+0x9));

}
},'onClickNo':function(){
this['hide'](),this['onClose'](),this['onRefuse']();

},'onClickYes':function(){
this['hide'](),this['showAd']();

},'onRefuse':function(){

},'onGiveReward':function(){

},'showAd':function(){
if(_SETTINGS['RewardedVideo']['Enabled'])try{
this['showNotif']('Reward\x20earned',this['onAdSuccess']['bind'](this));

}catch(_0x3ebccb){
this['showNotif']('FAIL',this['onAdFailure']['bind'](this));

}else this['showNotif']('SKIPPED',this['onAdSuccess']['bind'](this));

},'onAdSuccess':function(){
this['onGiveReward']();

},'onAdFailure':function(){
this['onClickNo']();

}
}),ButtonYes=EntityButtonText['extend']({
'rvIcon':new ig['Image']('media/graphics/sprites/ui/rv-icon.png'),'draw':function(){
this['parent']();
var _0x316baa=this['pos']['x']+this['size']['x']-this['rvIcon']['width']-0x14;
y=this['pos']['y']+this['size']['y']/0x2-this['rvIcon']['height']/0x2,0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),this['rvIcon']['draw'](_0x316baa,y),ig['system']['context']['globalAlpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popup.gameover')['requires']('game.entities.popup.base','game.entities.buttons.button','game.entities.buttons.button-text')['defines'](function(){
PopupGameover=EntityPopup['extend']({
'titleText':_STRINGS['Game']['gameover'],'container':new ig['Image']('media/graphics/sprites/ui/container.png'),'containerScore':new ig['Image']('media/graphics/sprites/ui/container-score.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/gameover-coin.png'),'containerBestScore':new ig['Image']('media/graphics/sprites/ui/container-bestscore.png'),'score':0x0,'bestScore':-0x14,'coins':0x0,'bonusScorePosY':0x0,'bonusScoreAlpha':0x1,'bonusScore':0x0,'countSfx':'counting','isPlaySfx':!0x1,'initButtons':function(){
var _0x2f5bc8=this['container']['height']/0x2+0x50;
this['spawnChild'](EntityButtonText,0x0,_0x2f5bc8,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickRetry']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['retry']
}),this['spawnChild'](EntityButtonText,0x0,_0x2f5bc8+0x78,{
'visible':!0x1,'zIndex':this['zIndex']+0x1,'size':{
'x':0x1c2,'y':0x64
},'offsetText':{
'x':0x0,'y':0x5
},'anchor':'center','align':'center','fontSize':0x3c,'tripleGrdColor':!0x0,'onReleased':this['onClickMainMenu']['bind'](this),'imageColor':'#231f20','text':_STRINGS['Game']['mainmenu']
});

},'setup':function(){
this['parent'](),this['initScore']();

},'initScore':function(){
this['score']=ig['game']['score'],this['bestScore']=ig['game']['load']('best'),this['coins']=ig['game']['coins'],this['bonusScore']=0xa*this['coins'];

},'onShow':function(){
this['parent'](),this['tweenScore']();

},'tweenScore':function(){
var _0x2a2c2d=this['score']+this['bonusScore'],_0x29fe3d=!0x1;
_0x2a2c2d>this['bestScore']&&(ig['game']['save']('best',_0x2a2c2d),_0x29fe3d=!0x0);
var _0x3eecf4=this['tween']({
'bestScore':ig['game']['load']('best')
},0x1,{
'onComplete':function(){
this['stopSfx']();

}['bind'](this)
}),_0x3d9169=this['tween']({

},0.5,{
'onComplete':function(){
this['playSfx']();

}['bind'](this)
})['chain'](_0x3eecf4),_0x2a2c2d=this['tween']({
'score':_0x2a2c2d,'coins':0x0
},1.5,{
'onComplete':function(){
_0x29fe3d&&_0x3d9169['start'](),this['stopSfx']();

}['bind'](this)
}),_0x3eecf4=this['tween']({
'bonusScoreAlpha':0x0
},0.5,{
'onComplete':function(){
this['playSfx']();

}['bind'](this)
})['chain'](_0x2a2c2d),_0x3eecf4=this['tween']({
'bonusScorePosY':0x0
},0.5,{

})['chain'](_0x3eecf4);
0x0==this['bonusScore']?_0x2a2c2d['start']():(this['isTweenBonusScore']=!0x0,_0x3eecf4['start']());

},'update':function(){
this['parent'](),ig['getSound'](this['countSfx'])['_sounds'][0x0]['_ended']&&this['isPlaySfx']&&this['playSfx']();

},'playSfx':function(){
ig['game']['playSfx'](this['countSfx']),this['isPlaySfx']=!0x0;

},'stopSfx':function(){
ig['getSound'](this['countSfx'])['stop'](),this['isPlaySfx']=!0x1;

},'onClickMainMenu':function(){
this['stopSfx'](),this['hide'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['jumpTo'](LevelHome);

});

},'onClickRetry':function(){
this['stopSfx'](),this['hide'](),ig['game']['hud']['showBLayer'](function(){
ig['game']['director']['reloadLevel']();

});

},'draw':function(){
var _0x41de82,_0x1fab55,_0x522f23;
_0x41de82=ig['system']['width'],_0x1fab55=ig['system']['height'],_0x41de82/=0x2,_0x1fab55/=0x2;
var _0x36039d=ig['system']['context'];
_0x36039d['save'](),0x1!=this['alpha']&&(_0x36039d['globalAlpha']=this['alpha']),_0x522f23=_0x36039d['createRadialGradient'](_0x41de82,_0x1fab55,0xc8,_0x41de82,_0x1fab55,0x2bc),_0x522f23['addColorStop'](0x0,ig['hexToRgb']('#7e7e7e',0.7)['stringVer']()),_0x522f23['addColorStop'](0.5,ig['hexToRgb']('#424242',0.7)['stringVer']()),_0x522f23['addColorStop'](0x1,ig['hexToRgb']('#141414',0.7)['stringVer']()),_0x36039d['fillStyle']=_0x522f23,_0x36039d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),_0x522f23=_0x1fab55-this['container']['height']/0x2,_0x36039d['fillStyle']='#fff',_0x36039d['font']='60px\x20rajdhani',_0x36039d['textAlign']='center',_0x36039d['textBaseline']='middle',this['container']['draw'](_0x41de82-this['container']['width']/0x2,_0x522f23),_0x522f23+=0x46,_0x36039d['fillText'](_STRINGS['Game']['Score'],_0x41de82,_0x522f23-0x1e),this['containerScore']['draw'](_0x41de82-this['containerScore']['width']/0x2,_0x522f23),_0x36039d['font']='100px\x20rajdhani',_0x36039d['fillText'](Math['floor'](this['score']),_0x41de82,_0x522f23+this['containerScore']['height']/0x2+0x5),_0x522f23+=0xb4,_0x36039d['font']='40px\x20rajdhani',_0x36039d['fillText'](_STRINGS['Game']['bestscore'],_0x41de82,_0x522f23-0x1e),this['containerBestScore']['draw'](_0x41de82-this['containerBestScore']['width']/0x2,_0x522f23),_0x36039d['font']='70px\x20rajdhani',_0x36039d['fillText'](Math['floor'](this['bestScore']),_0x41de82,_0x522f23+this['containerBestScore']['height']/0x2+0x5),_0x522f23+=this['containerBestScore']['height']+0x14,this['coinsIcon']['draw'](_0x41de82-this['coinsIcon']['width']/0x2-0x28,_0x522f23),_0x36039d['font']='60px\x20rajdhani',_0x36039d['textAlign']='left',_0x36039d['fillText'](Math['floor'](this['coins']),_0x41de82+0x14,_0x522f23+this['coinsIcon']['height']/0x2+0x5),this['isTweenBonusScore']&&(_0x36039d['globalAlpha']=this['bonusScoreAlpha'],0x0==this['bonusScoreAlpha']&&(this['isTweenBonusScore']=!0x1),_0x36039d['fillText']('+\x20'+this['bonusScore'],_0x41de82+0xc8,_0x1fab55-this['bonusScorePosY']),_0x36039d['globalAlpha']=0x1),_0x522f23=_0x1fab55-this['container']['height']/0x2-0x64,_0x36039d['fillStyle']='#000',_0x36039d['font']='120px\x20rajdhani',_0x36039d['textAlign']='center',_0x36039d['fillText'](this['titleText'],_0x41de82-0x3,_0x522f23-0x3),_0x36039d['fillStyle']='#fff',_0x36039d['fillText'](this['titleText'],_0x41de82,_0x522f23),_0x36039d['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.tutorial')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-text','game.entities.objects.tutorial-hand')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'bg':new ig['Image']('media/graphics/backgrounds/menu.png'),'handOffset':{
'x':0x0,'y':0x0
},'zIndex':0xa,'commentPanelSize':{
'x':0x0,'y':0xc8
},'isCommentPanelShow':!0x1,'isCommentTextShow':!0x1,'buttons':[],'titleTutorial':_STRINGS['Tutorial']['title'],'commentText':_STRINGS['Tutorial']['comment']['tutorial'],'step':0x0,'state':{
'moveLeft':!0x1,'moveRight':!0x1,'hit':!0x1,'collectable':!0x1,'obstacle':!0x1
},'init':function(_0x2633fd,_0x4ad6ab,_0x19f932){
this['parent'](_0x2633fd,_0x4ad6ab,_0x19f932),this['initButtons'](),ig['game']['tutorialManager']=this,this['hand']=ig['game']['spawnEntity'](EntityTutorialHand,0x0,0x0),this['nextStep'](!0x0);

},'onResizeScreen':function(){
this['isCommentPanelShow']&&(this['commentPanelSize']['x']=ig['system']['width']);

},'nextStep':function(_0x3051b0){
this['step']=Math['floor'](this['step']),_0x3051b0?this['step']+=0.5:this['step']++,this['showCommentPanel'](),this['hand']['hide']();
switch(this['step']){
case 0.5:this['firstSection']();
break;
case 0x1:this['controlSection']();
break;
case 0x2:this['collectableSection']();
break;
case 0x3:this['obstacleSection']();
break;
case 3.5:this['hitByObstacleSection']();
break;
case 0x4:this['endSection']();

}
},'firstSection':function(){
this['tween']({

},0x2,{
'onComplete':function(){
this['tween']({

},0.5,{
'onComplete':function(){
this['nextStep']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'controlSection':function(){
this['commentText']=ig['ua']['mobile']?_STRINGS['Tutorial']['comment']['controlmobile']:_STRINGS['Tutorial']['comment']['controldesktop'],this['hand']['show'](0x1);

},'obstacleSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['obstacle'],this['manager']['spawnObstacles']();

},'hitByObstacleSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['obstacle'],this['tween']({

},0x3,{
'onComplete':function(){
this['nextStep']();

}['bind'](this)
})['start'](),this['hand']['show'](0x3);

},'collectableSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['collectable'],this['manager']['spawnCollectables'](),this['hand']['show'](0x2);

},'endSection':function(){
this['commentText']=_STRINGS['Tutorial']['comment']['end'],this['tween']({

},1.8,{
'onComplete':function(){
this['hideCommentPanel'](this['endTutorial']['bind'](this));

}['bind'](this)
})['start']();

},'endTutorial':function(){
ig['game']['tutorialManager']=null,this['hand']['kill'](),this['kill'](),ig['game']['save']('tutorial',!0x1),this['manager']['startGame']();

},'initButtons':function(){

},'disableButtons':function(){
for(var _0x2b7d33=0x0;
_0x2b7d33<this['buttons']['length'];
_0x2b7d33++){
var _0x286776=this['buttons'][_0x2b7d33];
_0x286776['disable']instanceof Function&&_0x286776['disable']();

}
},'enableButtons':function(){
for(var _0x5d37df=0x0;
_0x5d37df<this['buttons']['length'];
_0x5d37df++){
var _0x6b0e9e=this['buttons'][_0x5d37df];
_0x6b0e9e['enable']instanceof Function&&_0x6b0e9e['enable']();

}
},'showCommentPanel':function(_0x8bc218){
this['isCommentPanelShow']=!0x0,this['tween']({
'commentPanelSize':{
'x':ig['system']['width']
}
},0.5,{
'onComplete':function(){
this['isCommentTextShow']=!0x0,_0x8bc218&&_0x8bc218();

}['bind'](this)
})['start']();

},'hideCommentPanel':function(_0x422370){
this['isCommentTextShow']=!0x1,this['tween']({
'commentPanelSize':{
'x':0x0
}
},0.5,{
'onComplete':function(){
this['isCommentPanelShow']=!0x1,_0x422370&&_0x422370();

}['bind'](this)
})['start']();

},'setState':function(_0x74692b,_0x261e38){
this['state'][_0x74692b]!=_0x261e38&&(this['state'][_0x74692b]=_0x261e38,this['checkState'](_0x74692b));

},'checkState':function(){
switch(this['step']){
case 0x1:this['state']['moveLeft']&&this['state']['moveRight']&&this['nextStep']();
break;
case 0x2:this['state']['collectable']&&this['nextStep']();
break;
case 0x3:this['state']['obstacle']&&this['nextStep']();

}
},'pause':function(){
this['pauseTweens']();

},'resume':function(){
this['resumeTweens']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent'](),this['drawTitle'](),this['drawCommentPanel']();

},'drawCommentText':function(){
if(this['isCommentTextShow']){
var _0x52da5c,_0x1da3bd,_0x6e8334,_0x14dca5,_0x49da2b=ig['system']['context'];
_0x52da5c=this['commentPanelSize']['y'],fontSize=0x3c,spaceY=-0x7,_0x6e8334=ig['system']['width']/0x2,_0x1da3bd=ig['system']['height']-_0x52da5c,_0x1da3bd+=_0x52da5c/0x2,_0x49da2b['save'](),_0x52da5c=this['commentText']['split']('\x0a'),_0x1da3bd-=(_0x52da5c['length']-0x1)*((fontSize+spaceY)/0x2),_0x49da2b['fillStyle']='white',_0x49da2b['font']=fontSize+'px\x20rajdhani',_0x49da2b['textAlign']='center',_0x49da2b['textBaseline']='middle';
for(var _0x4c1d67=0x0;
_0x4c1d67<_0x52da5c['length'];
_0x4c1d67++)_0x14dca5=_0x52da5c[_0x4c1d67],_0x49da2b['fillText'](_0x14dca5,_0x6e8334,_0x1da3bd),_0x1da3bd+=fontSize+spaceY;
_0x49da2b['restore']();

}
},'drawTitle':function(){
var _0x3965a6,_0x338e16;
_0x3965a6=ig['system']['width']/0x2,_0x338e16=ig['system']['width']>ig['system']['height']?0x1e:0xa5;
var _0x22af02=ig['system']['context'];
_0x22af02['save']();
var _0x596de7=ig['hexToRgb']('#231f20'),_0x248e96=_0x22af02['createLinearGradient'](_0x3965a6-0x12c,0x0,_0x3965a6+0x12c,0x0);
_0x248e96['addColorStop'](0x0,'rgba('+[_0x596de7['r'],_0x596de7['g'],_0x596de7['b']]['join']()+',0)'),_0x248e96['addColorStop'](0.4,'#231f20'),_0x248e96['addColorStop'](0.6,'#231f20'),_0x248e96['addColorStop'](0x1,'rgba('+[_0x596de7['r'],_0x596de7['g'],_0x596de7['b']]['join']()+',0)'),_0x22af02['fillStyle']=_0x248e96,_0x22af02['fillRect'](_0x3965a6-0x12c,_0x338e16,0x258,0x78),_0x22af02['fillStyle']='white',_0x22af02['font']='100px\x20rajdhani',_0x22af02['textAlign']='center',_0x22af02['textBaseline']='middle',_0x22af02['fillText'](this['titleTutorial'],_0x3965a6,_0x338e16+0x3c+0x9),_0x22af02['restore']();

},'drawCommentPanel':function(){
if(this['isCommentPanelShow']){
var _0x125c9d,_0x63a8c2,_0x11e167,_0x27f234,_0xbb42bc=ig['system']['context'];
_0x125c9d=this['commentPanelSize']['x'],_0x63a8c2=this['commentPanelSize']['y'],_0x11e167=ig['system']['width']/0x2,_0x27f234=ig['system']['height']-_0x63a8c2,_0x11e167-=_0x125c9d/0x2,_0xbb42bc['save']();
var _0x14cc18=ig['hexToRgb']('#000'),_0xa8ee16=_0xbb42bc['createLinearGradient'](0x0,0x0,ig['system']['width'],0x0);
_0xa8ee16['addColorStop'](0x0,'rgba('+[_0x14cc18['r'],_0x14cc18['g'],_0x14cc18['b']]['join']()+',0)'),_0xa8ee16['addColorStop'](0.4,'#000'),_0xa8ee16['addColorStop'](0.6,'#000'),_0xa8ee16['addColorStop'](0x1,'rgba('+[_0x14cc18['r'],_0x14cc18['g'],_0x14cc18['b']]['join']()+',0)'),_0xbb42bc['fillStyle']=_0xa8ee16,_0xbb42bc['fillRect'](_0x11e167,_0x27f234,_0x125c9d,_0x63a8c2),_0xbb42bc['restore'](),this['drawCommentText']();

}
},'isHandSwipeControlLeft':!0x1,'drawHandControl':function(){
if(0x1==this['step']){
var _0x5bd611,_0x30670c,_0x12c656,_0x950278=ig['system']['context'];
_0x5bd611=this['hand']['width'],_0x30670c=this['hand']['height'],_0x12c656=ig['system']['width']/0x2,_0x30670c=ig['system']['height']/0x2-_0x30670c/0x2,_0x5bd611=_0x12c656-_0x5bd611/0x2,_0x950278['save'](),_0x5bd611=_0x5bd611+(this['isHandSwipeControlLeft']?-0x28:0x14)+this['handOffset']['x'],_0x12c656=_0x5bd611+0x21;
var _0x47e4e8=_0x30670c+0xe;
_0x950278['fillStyle']='#fff',_0x950278['beginPath']();
for(_0x950278['arc'](_0x12c656,_0x47e4e8,0xd,0x0,0x2*Math['PI']);
_0x12c656!=_0x5bd611;
)_0x12c656;
this['hand']['draw'](_0x5bd611,_0x30670c),_0x950278['restore'](),this['handOffset']['x']=this['isHandSwipeControlLeft']?this['handOffset']['x']-0x5:this['handOffset']['x']+0x5,0x12c<this['handOffset']['x']?(this['isHandSwipeControlLeft']=!0x0,this['handOffset']['x']=0x0):-0x12c>this['handOffset']['x']&&(this['isHandSwipeControlLeft']=!0x1,this['handOffset']['x']=0x0);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controller.gameplay')['requires']('impact.entity','game.entities.buttons.button','game.entities.buttons.button-sound','game.entities.buttons.button-text','game.entities.objects.car','game.entities.objects.road-item','game.entities.popup.paused','game.entities.popup.revive','game.entities.popup.gameover','game.entities.controller.tutorial','game.entities.controller.road')['defines'](function(){
EntityGameManager=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['BOTH'],'bg':new ig['Image']('media/graphics/backgrounds/game.png'),'livesIcon':new ig['Image']('media/graphics/sprites/ui/lives.png'),'coinsIcon':new ig['Image']('media/graphics/sprites/ui/coins-icon.png'),'btnPauseImg':new ig['Image']('media/graphics/sprites/ui/btn-pause.png'),'currentLaneIndex':0x1,'mouseSwipePosX':null,'initMouseSwipeSensitivity':0xc8,'mouseSwipeSensitivity':0x0,'normalSpeed':0x1388,'limitSpeed':0x1f40,'objectDistance':0x28,'lives':0x3,'currentLives':0x0,'numRevive':_SETTINGS['RewardedVideo']['limit'],'coins':0x0,'numBush':0x0,'numWheel':0x0,'isPaused':!0x1,'unReady':!0x1,'isGameOver':!0x1,'isGamePlay':!0x1,'gametimer':new ig['Timer'](),'shakeDelay':0.3,'toNormalSpeedDelay':0x3,'coinMultiply':0x64,'score':0x0,'offsetShake':{
'x':0x0,'y':0x0
},'buttons':[],'isStartingSFX':!0x1,'startSfx':'startengine','carloopSfx':'engineloop','sfxLoopType':'none','isSfxLoopPlay':!0x1,'init':function(_0x6b5988,_0x32895b,_0x30d462){
this['parent'](_0x6b5988,_0x32895b,_0x30d462),ig['game']['manager']=this,ig['global']['sfxLoop']&&(this['carloopSfx']=ig['global']['sfxLoop'],this['startSfx']='start'+this['carloopSfx']),this['initButton'](),this['road']=ig['game']['spawnEntity'](EntityRoad,0x0,0x0,{

}),this['car']=ig['game']['spawnEntity'](EntityCar,0x0,0x0,{
'road':this['road']
}),this['onResizeScreen'](),this['stopSfxLoop'](),ig['getSound'](this['carloopSfx'])['loop'](!0x0),this['speed']=0.01*this['normalSpeed'],ig['game']['hud']['reload']('gameplay',function(){
this['startRunEffect'](this['start']['bind'](this));

}['bind'](this));

},'initButton':function(){
var _0x35bd68=ig['game']['spawnEntity'](EntityButton,-0x14,0x14,{
'zIndex':this['zIndex']+0x1,'anchor':'top-right','align':'top-right','image':this['btnPauseImg'],'scale':{
'x':1.5,'y':1.5
},'onClick':this['onClickPause']['bind'](this)
});
this['buttons']['push'](_0x35bd68),_0x35bd68=ig['game']['spawnEntity'](EntityButtonSound,-0x64,0x14,{
'zIndex':this['zIndex']+0x1,'anchor':'top-right','align':'top-right','scale':{
'x':1.5,'y':1.5
}
}),this['buttons']['push'](_0x35bd68);

},'start':function(){
ig['game']['load']('tutorial')?this['startTutorial']():this['startGame']();

},'startGame':function(){
this['tutorial']=null,this['isGamePlay']=!0x0,this['currentLives']=this['lives'],this['gametimer']['reset'](),this['spawnObstacles'](),this['spawnCollectables']();

},'startTutorial':function(){
this['currentLives']=this['lives'],this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'manager':this
});

},'paused':function(){
this['pauseTweens'](),this['pauseSfxLoop'](),this['tutorial']&&this['tutorial']['pause'](),this['gametimer']['pause'](),this['isPaused']=!0x0,this['car']['paused'](),this['disableButtons']();

},'resume':function(){
this['isPaused']=!0x1,this['car']['resume'](),this['gametimer']['unpause'](),this['tutorial']&&this['tutorial']['resume'](),this['resumeTweens'](),this['resumeSfxLoop'](),this['enableButtons']();

},'gameover':function(){
this['stopSfxLoop'](),this['paused'](),ig['game']['coins']=this['coins'],ig['game']['score']=Math['floor'](this['getScore']()),ig['game']['score']>ig['game']['load']('best')&&ig['game']['save']('best',ig['game']['score']),this['isGameOver']=!0x0,this['popupGameover']=ig['game']['spawnEntity'](PopupGameover,0x0,0x0,{

});

},'update':function(){
this['road']['sunPos']={
'x':ig['system']['width']/0x2,'y':this['road']['endViewPosY']-0xa
},!this['isPaused']&&!this['isGameOver']&&(this['parent'](),this['checkKeyboardInput'](),this['road']['updatePosition'](this['speed']),this['updateSound'](),!this['tutorial']&&this['isGamePlay']&&(this['score']+=ig['system']['tick']*this['speed'],this['updateSpeed'](),this['updateSpawnTimer']()));

},'disableButtons':function(){
for(var _0x1e8292=0x0;
_0x1e8292<this['buttons']['length'];
_0x1e8292++){
var _0x48b053=this['buttons'][_0x1e8292];
_0x48b053['disable']instanceof Function&&_0x48b053['disable']();

}
},'enableButtons':function(){
for(var _0x3e23f2=0x0;
_0x3e23f2<this['buttons']['length'];
_0x3e23f2++){
var _0x3b30cc=this['buttons'][_0x3e23f2];
_0x3b30cc['enable']instanceof Function&&_0x3b30cc['enable']();

}
},'getScore':function(){
return(this['score']/0x3e8)['toFixed'](0x2);

},'updateSound':function(){
this['isSfxLoopPlay']&&(ig['getSound'](this['startSfx'])['_sounds'][0x0]['_ended']&&this['isStartingSFX']?this['playSfxLoop'](this['carloopSfx']):ig['getSound'](this['carloopSfx']));

},'playSfxLoop':function(_0x56a747){
ig['game']['playSfx'](_0x56a747),this['sfxLoopType']=_0x56a747,this['isStartingSFX']=_0x56a747==this['startSfx'],this['isSfxLoopPlay']=!0x0;

},'pauseSfxLoop':function(){
this['isSfxLoopPlay']&&ig['getSound'](this['sfxLoopType'])['pause']();

},'resumeSfxLoop':function(){
this['isSfxLoopPlay']&&ig['getSound'](this['sfxLoopType'])['play']();

},'stopSfxLoop':function(){
ig['getSound'](this['startSfx'])['stop'](),ig['getSound'](this['carloopSfx'])['stop'](),this['isSfxLoopPlay']=!0x1;

},'spawnObstacleTimer':0x0,'spawnObstacleDelay':0.8,'spawnCollectableTimer':0x0,'spawnCollectableDelay':0x2,'updateSpawnTimer':function(){
var _0x475d28=Math['floor'](this['score']/0x3e8),_0x475d28=0x0<_0x475d28?Math['floor'](_0x475d28/0x64):0x0;
this['spawnObstacleTimer']+=ig['system']['tick']*(this['speed']/0x2710),this['spawnCollectableTimer']+=ig['system']['tick']*(this['speed']/0x2710),this['spawnObstacleTimer']>this['spawnObstacleDelay']&&(this['spawnObstacles'](),this['spawnObstacleTimer']=0x0,this['spawnObstacleDelay']=0.8-_0x475d28/0xa,0.5>this['spawnObstacleDelay']&&(this['spawnObstacleDelay']=0.5)),this['spawnCollectableTimer']>this['spawnCollectableDelay']&&(this['spawnCollectables'](),this['spawnCollectableTimer']=0x0,this['spawnCollectableDelay']=0x2-_0x475d28/0xa,0x1>this['spawnCollectableDelay']&&(this['spawnCollectableDelay']=0x1));

},'spawnObstacles':function(){
if(this['road']){
for(var _0x5d16ad=0x0;
0x3>_0x5d16ad;
_0x5d16ad++){
var _0x2f935f=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']-_0x5d16ad)),_0xf2e16e=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+_0x5d16ad));
if(0x0!=_0x2f935f['items']['length']||0x0!=_0xf2e16e['items']['length'])return;

}var _0x5d16ad=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*this['objectDistance']),_0x2f935f=[0x0,0x1,0x2],_0x1fa87d=_0x2f935f[ig['random'](0x0,_0x2f935f['length']-0x1)];
_0x2f935f['splice'](_0x1fa87d,0x1);
var _0x543f17=this['road']['lanesPosX'][_0x1fa87d],_0xf2e16e=_0x5d16ad['index']*this['road']['segmentLength'],_0x1fa87d=ig['game']['spawnEntity'](EntityObstacle,-0x3e8,-0x3e8,{
'segment':_0x5d16ad,'currentLaneIndex':_0x1fa87d,'offset':_0x543f17,'z':_0xf2e16e,'onHitCallback':this['onHitCallback']['bind'](this)
});
_0x5d16ad['items']['push'](_0x1fa87d),_0x1fa87d=~~(this['score']/0x3e8),_0x1fa87d=(0.5<_0x1fa87d/0x3e8?0.51:_0x1fa87d/0x3e8)+0.2,Math['random']()>_0x1fa87d||(_0x1fa87d=_0x2f935f[ig['random'](0x0,_0x2f935f['length']-0x1)],_0x543f17=this['road']['lanesPosX'][_0x1fa87d],_0x1fa87d=ig['game']['spawnEntity'](EntityObstacle,-0x3e8,-0x3e8,{
'segment':_0x5d16ad,'currentLaneIndex':_0x1fa87d,'offset':_0x543f17,'z':_0xf2e16e,'onHitCallback':this['onHitCallback']['bind'](this)
}),_0x5d16ad['items']['push'](_0x1fa87d));

}
},'spawnCollectables':function(){
if(this['road']){
var _0x2c7cf9=ig['randomInt'](0x2,0x3);
this['tutorial']&&(_0x2c7cf9=0x1);
for(var _0x549a5d=-0x2;
_0x549a5d<0x3*_0x2c7cf9;
_0x549a5d++){
var _0x4e827e=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+_0x549a5d));
if(0x0!=_0x4e827e['items']['length'])return;

}for(var _0x4e827e=[0x0,0x1,0x2],_0x549a5d=_0x4e827e[ig['random'](0x0,_0x4e827e['length']-0x1)],_0x5aad91=this['road']['lanesPosX'][_0x549a5d],_0x25ee9d=0x0;
_0x25ee9d<_0x2c7cf9;
_0x25ee9d++){
var _0x4e827e=this['road']['findSegment'](this['road']['position']+this['road']['segmentLength']*(this['objectDistance']+0x3*_0x25ee9d)),_0x23eb5e=ig['game']['spawnEntity'](EntityCollectable,-0x3e8,-0x3e8,{
'currentLaneIndex':_0x549a5d,'offset':_0x5aad91,'z':_0x4e827e['index']*this['road']['segmentLength'],'segment':_0x4e827e,'onHitCallback':this['onHitCallback']['bind'](this)
});
_0x4e827e['items']['push'](_0x23eb5e);

}
}
},'clicked':function(){
if(!this['car']['isSwitchingLane']&&!this['isPaused']&&!this['isGameOver']){
var _0x1f214f=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'];
null==this['mouseSwipePosX']&&(this['mouseSwipePosX']=_0x1f214f);

}
},'clicking':function(){
if(null!=this['mouseSwipePosX']){
var _0x10c6b4=ig['game']['io']['mouse']['pos']['x']+ig['game']['screen']['x'];
_0x10c6b4>this['mouseSwipePosX']+this['mouseSwipeSensitivity']?this['moveRight']():_0x10c6b4<this['mouseSwipePosX']-this['mouseSwipeSensitivity']&&this['moveLeft']();

}
},'released':function(){
this['mouseSwipePosX']=null;

},'checkKeyboardInput':function(){
this['car']['isSwitchingLane']||(ig['input']['pressed']('left')?this['moveLeft']():ig['input']['pressed']('right')&&this['moveRight']());

},'moveLeft':function(){
this['tutorial']&&0x1>this['tutorial']['step']||(this['mouseSwipePosX']=null,0x0!=this['currentLaneIndex']&&(this['currentLaneIndex']--,this['car']['moveTo'](this['road']['lanesPosX'][this['currentLaneIndex']],0x1),this['tutorial']&&this['tutorial']['setState']('moveLeft',!0x0)));

},'moveRight':function(){
this['tutorial']&&0x1>this['tutorial']['step']||(this['mouseSwipePosX']=null,0x2!=this['currentLaneIndex']&&(this['currentLaneIndex']++,this['car']['moveTo'](this['road']['lanesPosX'][this['currentLaneIndex']],0x2),this['tutorial']&&this['tutorial']['setState']('moveRight',!0x0)));

},'updaterSpeedCD':0x3,'updateSpeed':function(){
if(this['speed']>=this['limitSpeed'])this['speed']=this['normalSpeed']=this['limitSpeed'];
else{
if(!(this['normalSpeed']>=this['limitSpeed'])){
var _0x4a8da8=Math['floor'](this['score']/0x3e8);
0x64<=_0x4a8da8&&0x0==_0x4a8da8%0x64&&0x0>this['updaterSpeedCD']&&(this['speed']=this['normalSpeed']+=0x2bc,this['updaterSpeedCD']=0x3,ig['game']['hud']['showNotif'](_STRINGS['Game']['speedup'])),0x0>this['updaterSpeedCD']||(this['updaterSpeedCD']-=ig['system']['tick']);

}
}
},'onHitByObstacle':function(){
this['currentLives']--,0x0==this['currentLives']?0x0<this['numRevive']?(this['numRevive']--,this['startHitEffect'](this['showRevivePopup']['bind'](this))):this['startHitEffect'](this['gameover']['bind'](this)):this['startHitEffect'](this['startRunEffect']['bind'](this)),this['unReady']=!0x0;

},'onHitByCollectable':function(){
this['coins']++;

},'startHitEffect':function(_0xf14818){
this['stopSfxLoop'](),this['speed']=0.1*this['normalSpeed'],this['stopTweens'](),this['tween']({

},this['shakeDelay'],{
'onUpdate':function(){
var _0x4e898b={
'x':ig['randomInt'](0xa,0x14),'y':ig['randomInt'](0xa,0x14)
};
this['offsetShake']={
'x':_0x4e898b['x']/0xa,'y':_0x4e898b['y']/0xa
},this['road']['startShake'](_0x4e898b),this['car']['startShake'](_0x4e898b);

}['bind'](this),'onComplete':function(){
this['offsetShake']={
'x':0x0,'y':0x0
},this['unReady']&&(this['unReady']=!0x1),this['road']['stopShake'](),this['car']['stopShake'](),_0xf14818&&_0xf14818();

}['bind'](this)
})['start']();

},'startRunEffect':function(_0x5f4f65){
this['playSfxLoop'](this['startSfx']),this['stopTweens'](),this['tween']({
'speed':this['normalSpeed']
},this['toNormalSpeedDelay'],{
'easing':ig['Tween']['Easing']['Sinusoidal']['EaseIn'],'onComplete':function(){
this['speed']=this['normalSpeed'],_0x5f4f65&&_0x5f4f65();

}['bind'](this)
})['start']();

},'onHitCallback':function(_0x5ef0cd,_0x1585c4){
var _0x4c5258=this['road']['findSegment'](_0x5ef0cd['z']);
void 0x0!=_0x4c5258&&(_0x4c5258['items']['splice'](_0x4c5258['items']['indexOf'](_0x5ef0cd),0x1),'obstacle'==_0x5ef0cd['tag']?_0x1585c4?(ig['game']['playSfx']('bump'),this['unReady']||(this['onHitByObstacle'](),this['tutorial']&&this['tutorial']['hitByObstacleSection']())):this['tutorial']&&this['tutorial']['setState']('obstacle',!0x0):'collectable'==_0x5ef0cd['tag']&&(_0x1585c4?(ig['game']['playSfx']('coin'),this['onHitByCollectable'](),this['tutorial']&&this['tutorial']['setState']('collectable',!0x0)):this['tutorial']&&this['spawnCollectables']()));

},'showRevivePopup':function(){
this['paused'](),this['popupRevive']=ig['game']['spawnEntity'](PopupRevive,0x0,0x0,{
'onRefuse':this['gameover']['bind'](this),'numChance':this['numRevive']+0x1,'onGiveReward':this['onCloseRevivePopup']['bind'](this)
});

},'onCloseRevivePopup':function(){
this['popupRevive']['kill'](),this['currentLives']++,this['resume'](),this['startRunEffect']();

},'onClosePopupPause':function(){
this['popupPaused']['kill'](),this['resume']();

},'onClickPause':function(){
this['isGameOver']||(this['popupPaused']=ig['game']['spawnEntity'](PopupPaused,0x0,0x0,{
'onClose':this['onClosePopupPause']['bind'](this)
}),this['paused']());

},'onResizeScreen':function(){
this['updateItemPos'](),this['road']['resizeShadowLayer'](),this['size']={
'x':ig['system']['width'],'y':ig['system']['height']
},null==this['mouseSwipePosX'],this['mouseSwipeSensitivity']=this['initMouseSwipeSensitivity']*(ig['responsive']['originalWidth']/ ig['system']['width']);

},'updateItemPos':function(){
var _0x235ab7=ig['responsive']['toAnchor'](0x0,0x0,'middle-center');
Math['min'](Math['min'](ig['system']['width']/0x21c,ig['system']['height']/0x3c0),Math['min'](ig['system']['width']/0x3c0,ig['system']['height']/0x21c)),_0x235ab7=_0x235ab7['y']+0.5*ig['responsive']['originalHeight']-(this['road']['size']['y']+0xc8),_0x235ab7=0xc8>=_0x235ab7?0xc8:_0x235ab7,this['road']['setAnchoredPosition'](0.5*-this['road']['size']['x'],-this['road']['size']['y']-_0x235ab7,'bottom-center'),this['road']['scanEndView']=0x0,this['car']['scale']=0x1<_0x235ab7/0xc8?0x1+(_0x235ab7-0xc8)/this['car']['image']['width']:0x1;

},'draw':function(){
this['parent'](),this['road']['renderRoad'](this['car']['currentLanePosX']),this['drawScore']();

},'drawBackground':function(_0x1840fb){
var _0x557054,_0x178cf1=0x0,_0x5ba9af=_0x1840fb?_0x1840fb:ig['system']['context'];
_0x5ba9af['save']();
var _0x533f36=ig['system']['width']/this['bg']['width'];
_0x1840fb=this['bg']['width']*_0x533f36,_0x557054=this['bg']['height']*_0x533f36,ig['system']['height']>ig['system']['width']&&this['bg']['height']*_0x533f36-0x64<this['road']['endViewPosY']?(_0x557054=this['road']['endViewPosY']+0x64,_0x533f36=_0x557054/this['bg']['height'],_0x1840fb=this['bg']['width']*_0x533f36):_0x557054/0x2>this['road']['endViewPosY']&&(_0x178cf1=this['road']['endViewPosY']-_0x557054/0x2),this['bg']['drawImageCtx'](_0x5ba9af,0x0,0x0,this['bg']['width'],this['bg']['height'],ig['system']['width']/0x2-_0x1840fb/0x2+this['offsetShake']['x'],_0x178cf1+this['offsetShake']['y'],_0x1840fb,_0x557054),_0x5ba9af['restore']();

},'drawScore':function(){
if(!this['tutorial']){
var _0x3e4464;
_0x3e4464=ig['system']['width']/0x2;
var _0x2314d1=ig['system']['context'];
_0x2314d1['save']();
var _0x27b436=ig['hexToRgb']('#231f20'),_0x4f56c5=_0x2314d1['createLinearGradient'](_0x3e4464-0xc8,0x0,_0x3e4464+0xc8,0x0);
_0x4f56c5['addColorStop'](0x0,'rgba('+[_0x27b436['r'],_0x27b436['g'],_0x27b436['b']]['join']()+',0)'),_0x4f56c5['addColorStop'](0.4,'#231f20'),_0x4f56c5['addColorStop'](0.6,'#231f20'),_0x4f56c5['addColorStop'](0x1,'rgba('+[_0x27b436['r'],_0x27b436['g'],_0x27b436['b']]['join']()+',0)'),_0x2314d1['fillStyle']=_0x4f56c5,_0x2314d1['fillRect'](_0x3e4464-0xc8,0x1e,0x190,0x78),_0x2314d1['fillStyle']='white',_0x2314d1['font']='120px\x20rajdhani',_0x2314d1['textAlign']='center',_0x2314d1['textBaseline']='middle',_0x27b436=this['getScore']()['split']('.'),_0x2314d1['fillText'](_0x27b436[0x0]+'.',_0x3e4464,0x63),_0x3e4464+=_0x2314d1['measureText'](_0x27b436[0x0])['width']/0x2,_0x2314d1['font']='60px\x20rajdhani',_0x2314d1['textAlign']='left',_0x2314d1['fillText'](_0x27b436[0x1],_0x3e4464+0xf,0x6f),_0x2314d1['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controller.gameplay','game.entities.pointer')['defines'](function(){
LevelGameplay={
'entities':[{
'type':'EntityGameManager','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x1d0,'y':0xb4
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.packer.packer-plugin','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.costum.ducle-plugins','plugins.costum.common','plugins.costum.texture-pattern','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.game')['defines'](function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['$$_$']+_['_$']+_['$$__']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'.\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['__$']+_['__$']+_['$$$']+_['$$$$']+'(\x5c\x22\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)<'+_['___']+'){
\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'!=\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+(![]+'')[_['_$_']]+_['_$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'(\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['$__']+_['___']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['$__']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+'\x5c'+_['__$']+_['$$$']+_['__$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+'...\x5c\x22);
$(\x5c\x22#'+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c\x22).\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'();
'+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+_['$$__']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+');

}
}'+'\x22')())(),MyGame=ig['Game']['extend']({
'name':'MJS-Countryside-Truck-Drive','version':'1.0.0','frameworkVersion':'1.1.2','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['loadAudio'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'tutorial':!![],'audio':!![],'sound':!![],'music':!![],'level':0x1,'coins':0x0,'score':0x0,'best':0x0
};

},'loadAudio':function(){
!ig['game']['load']('sound')&&ig['soundHandler']['sfxPlayer']['mute'](),!ig['game']['load']('music')&&ig['soundHandler']['bgmPlayer']['mute'](),!ig['game']['load']('audio')&&ig['soundHandler']['muteAll']();

},'playSfx':function(_0x3aba23){
ig['soundHandler']['sfxPlayer']['play'](_0x3aba23);

},'stopSfx':function(_0x6a813d){
ig['soundHandler']['sfxPlayer']['stop'](_0x6a813d);

},'onResizeScreen':function(){
for(var _0x1e1e01=0x0;
_0x1e1e01<this['entities']['length'];
_0x1e1e01++){
this['entities'][_0x1e1e01]['onResizeScreen']instanceof Function&&this['entities'][_0x1e1e01]['onResizeScreen']();

}
},'setupInput':function(){
ig['input']['bind'](ig['KEY']['A'],'LEFT'),ig['input']['bind'](ig['KEY']['LEFT_ARROW'],'LEFT'),ig['input']['bind'](ig['KEY']['D'],'RIGHT'),ig['input']['bind'](ig['KEY']['RIGHT_ARROW'],'RIGHT');

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x5ea475=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x5ea475,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x5ea475);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x24668e){
console['log'](_0x24668e);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]):this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGameplay]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1e31fd){
console['log'](_0x1e31fd),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x2feb5c){
for(i=0x0;
i<_0x2feb5c['length'];
i++){
if($('#'+_0x2feb5c[i]))$('#'+_0x2feb5c[i])['show']();
if(document['getElementById'](_0x2feb5c[i]))document['getElementById'](_0x2feb5c[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x2e881d){
for(i=0x0;
i<_0x2e881d['length'];
i++){
if($('#'+_0x2e881d[i]))$('#'+_0x2e881d[i])['hide']();
if(document['getElementById'](_0x2e881d[i]))document['getElementById'](_0x2e881d[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':1.2,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x5d0496=0x0;
_0x5d0496<this['entities']['length'];
_0x5d0496++){
this['entities'][_0x5d0496]['ignorePause']&&this['entities'][_0x5d0496]['update']();

}
},'checkWhilePaused':function(){
var _0x242e56={

};
for(var _0x43122c=0x0;
_0x43122c<this['entities']['length'];
_0x43122c++){
var _0x7e78c3=this['entities'][_0x43122c];
if(_0x7e78c3['ignorePause']){
if(_0x7e78c3['type']==ig['Entity']['TYPE']['NONE']&&_0x7e78c3['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x7e78c3['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x427d62={

},_0x21667d=Math['floor'](_0x7e78c3['pos']['x']/this['cellSize']),_0x52732a=Math['floor'](_0x7e78c3['pos']['y']/this['cellSize']),_0x15b3c5=Math['floor']((_0x7e78c3['pos']['x']+_0x7e78c3['size']['x'])/this['cellSize'])+0x1,_0x5715ab=Math['floor']((_0x7e78c3['pos']['y']+_0x7e78c3['size']['y'])/this['cellSize'])+0x1;
for(var _0x9c03e1=_0x21667d;
_0x9c03e1<_0x15b3c5;
_0x9c03e1++){
for(var _0x5937d6=_0x52732a;
_0x5937d6<_0x5715ab;
_0x5937d6++){
if(!_0x242e56[_0x9c03e1])_0x242e56[_0x9c03e1]={

},_0x242e56[_0x9c03e1][_0x5937d6]=[_0x7e78c3];
else{
if(!_0x242e56[_0x9c03e1][_0x5937d6])_0x242e56[_0x9c03e1][_0x5937d6]=[_0x7e78c3];
else{
var _0x52ef51=_0x242e56[_0x9c03e1][_0x5937d6];
for(var _0x196345=0x0;
_0x196345<_0x52ef51['length'];
_0x196345++){
_0x7e78c3['touches'](_0x52ef51[_0x196345])&&!_0x427d62[_0x52ef51[_0x196345]['id']]&&(_0x427d62[_0x52ef51[_0x196345]['id']]=!![],ig['Entity']['checkPair'](_0x7e78c3,_0x52ef51[_0x196345]));

}_0x52ef51['push'](_0x7e78c3);

}
}
}
}
}
}
},'draw':function(){
this['parent'](),this['dctf']();

},'dctf':function(){
_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$__']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x29c40a,_0x2e7a0c,_0x404724){
var _0x2e388c=_0x29c40a['canvas'];
_0x29c40a['clearRect'](0x0,0x0,_0x2e7a0c,_0x404724),_0x2e388c['style']['display']='none',_0x2e388c['offsetHeight'],_0x2e388c['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000',ig['system']['context']['globalAlpha']=0.35,ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']),ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0)for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20Arial',ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
},'debugCL':function(_0xb63abc){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0xb63abc)):(this['debug']['length']<0x32?this['debug']['push'](_0xb63abc):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0xb63abc)),this['debugLine']++),console['log'](_0xb63abc);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0x576905=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x576905['save'](),_0x576905['textBaseline']='bottom',_0x576905['textAlign']='left',_0x576905['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x576905['fillStyle']=fillStyle||'#ffffff',_0x576905['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x576905['restore']();

}
}
}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x1d0b63=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x1d0b63,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x1d0b63,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

}['bind'](this)),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
