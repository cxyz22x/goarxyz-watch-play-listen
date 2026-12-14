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
'Loading':'LOADING','LogoLine1':'Some\x20text\x20here','LogoLine2':'','LogoLine3':'none','TapToStart':'TAP\x20TO\x20START'
},'Game':{
'Best':'BEST','Score':'SCORE','Settings':'SETTINGS','Paused':'PAUSED','TimeUp':'Time\x20Up','GameOver':'Level\x20Completed','TutorialText':'Tutorial\x20Completed','TapToStart':'TAP\x20TO\x20START','Level':'LEVEL','SelectLevel':'Select\x20Level','Tutorial':'Tutorial','ContinueRV':'Continue\x20Without\x20Restart!','Success':'Reward\x20Success!','Sweet':'Sweet!','Fail':'Reward\x20is\x20not\x20available\x0aPlease\x20try\x20again\x20later!','OK':'OK'
},'Name_Item':{
'TOMATO':'tomato','SPINACH':'spinach','CHEESE':'cheese','RED_CABBAGE':'red_cabbage','LETTUCE':'lettuce','CARROT':'carrot','BEEF':'beef','WALNUT':'walnut','ARUGULA':'arugula','SALMON':'salmon','AVOCADO':'avocado','ONION':'onion','CUCUMBER':'cucumber','BLACK_OLIVE':'black_olive','EGG':'egg','TOFU':'tofu','EGG_PLANT':'egg_plant','BELL_PEPPER':'bell_pepper','PASTA':'pasta','BROCCOLI':'broccoli','MUSHROOM':'mushroom','MOZZARELLA':'mozzarella'
},'Results':{
'Title':'High\x20score'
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
},'Versioning':{
'Version':'1.0.0','Build':'3','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'25px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x408d4b=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x2834fe=_0x408d4b['MobileAdInGamePreroll'],_0x3e74b0=_0x2834fe+_0x408d4b['MobileAdInGamePreroll2'],_0x408d4b=_0x3e74b0+_0x408d4b['MobileAdInGamePreroll3'],_0x52d0b4=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x52d0b4),_0x52d0b4<=_0x2834fe?this['selectedOverlayName']='MobileAdInGamePreroll':_0x52d0b4<=_0x3e74b0?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x52d0b4<=_0x408d4b&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x298f2c){
var _0x582a66=_0x298f2c,_0x199aba=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x582a66+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x582a66--,0x0>_0x582a66&&(clearInterval(_0x199aba),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x1d3cb2=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x45f954=_0x1d3cb2['MobileAdInGameHeader'],_0x2eafa4=_0x45f954+_0x1d3cb2['MobileAdInGameHeader2'],_0x1d3cb2=_0x2eafa4+_0x1d3cb2['MobileAdInGameHeader3'],_0xda98fe=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xda98fe),_0xda98fe<=_0x45f954?this['selectedOverlayName']='MobileAdInGameHeader':_0xda98fe<=_0x2eafa4?this['selectedOverlayName']='MobileAdInGameHeader2':_0xda98fe<=_0x1d3cb2&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5db983){
var _0x12c52e=setInterval(function(){
_0x5db983--,0x0>_0x5db983&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x12c52e));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x5e7a38=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x208ccd=_0x5e7a38['MobileAdInGameFooter'],_0x2214c6=_0x208ccd+_0x5e7a38['MobileAdInGameFooter2'],_0x5e7a38=_0x2214c6+_0x5e7a38['MobileAdInGameFooter3'],_0x1bda92=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1bda92),_0x1bda92<=_0x208ccd?this['selectedOverlayName']='MobileAdInGameFooter':_0x1bda92<=_0x2214c6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x1bda92<=_0x5e7a38&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x58b599){
var _0x3bcaf9=setInterval(function(){
_0x58b599--,0x0>_0x58b599&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x3bcaf9));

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
var _0x1f038a=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3d242e=_0x1f038a['MobileAdInGameEnd'],_0x4dcc58=_0x3d242e+_0x1f038a['MobileAdInGameEnd2'],_0x1f038a=_0x4dcc58+_0x1f038a['MobileAdInGameEnd3'],_0x554ffd=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x554ffd),_0x554ffd<=_0x3d242e?this['selectedOverlayName']='MobileAdInGameEnd':_0x554ffd<=_0x4dcc58?this['selectedOverlayName']='MobileAdInGameEnd2':_0x554ffd<=_0x1f038a&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x43f873){
var _0x4ae1bd=_0x43f873,_0x2fbe72=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x4ae1bd+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x4ae1bd--,0x0>_0x4ae1bd&&(clearInterval(_0x2fbe72),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x37ede3,_0x9f05c1){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x37ede3['document']?_0x9f05c1(_0x37ede3,!0x0):function(_0x336f88){
if(!_0x336f88['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x9f05c1(_0x336f88);

}:_0x9f05c1(_0x37ede3);

}('undefined'!=typeof window?window:this,function(_0x39534d,_0x52715f){
function _0x22f7f2(_0x332c22,_0x45ce26){
_0x45ce26=_0x45ce26||_0x2f5f57;
var _0x3277c0=_0x45ce26['createElement']('script');
_0x3277c0['text']=_0x332c22,_0x45ce26['head']['appendChild'](_0x3277c0)['parentNode']['removeChild'](_0x3277c0);

}function _0x2bd552(_0x3e8c46){
var _0x2a0cf8=!!_0x3e8c46&&'length'in _0x3e8c46&&_0x3e8c46['length'],_0x262b0c=_0x48795c['type'](_0x3e8c46);
return'function'!==_0x262b0c&&!_0x48795c['isWindow'](_0x3e8c46)&&('array'===_0x262b0c||0x0===_0x2a0cf8||'number'==typeof _0x2a0cf8&&0x0<_0x2a0cf8&&_0x2a0cf8-0x1 in _0x3e8c46);

}function _0x4c24eb(_0x421491,_0x8bfe3){
return _0x421491['nodeName']&&_0x421491['nodeName']['toLowerCase']()===_0x8bfe3['toLowerCase']();

}function _0x5c9260(_0x3bf339,_0x446881,_0x25683c){
return _0x48795c['isFunction'](_0x446881)?_0x48795c['grep'](_0x3bf339,function(_0xcedc2f,_0x351af4){
return!!_0x446881['call'](_0xcedc2f,_0x351af4,_0xcedc2f)!==_0x25683c;

}):_0x446881['nodeType']?_0x48795c['grep'](_0x3bf339,function(_0x586a6f){
return _0x586a6f===_0x446881!==_0x25683c;

}):'string'!=typeof _0x446881?_0x48795c['grep'](_0x3bf339,function(_0x158227){
return-0x1<_0x25efe0['call'](_0x446881,_0x158227)!==_0x25683c;

}):_0x28a67c['test'](_0x446881)?_0x48795c['filter'](_0x446881,_0x3bf339,_0x25683c):(_0x446881=_0x48795c['filter'](_0x446881,_0x3bf339),_0x48795c['grep'](_0x3bf339,function(_0x2bf3f8){
return-0x1<_0x25efe0['call'](_0x446881,_0x2bf3f8)!==_0x25683c&&0x1===_0x2bf3f8['nodeType'];

}));

}function _0x5c31cb(_0x2d63c6,_0xeb3e74){
for(;
(_0x2d63c6=_0x2d63c6[_0xeb3e74])&&0x1!==_0x2d63c6['nodeType'];
);
return _0x2d63c6;

}function _0x141c12(_0x3e3c0f){
return _0x3e3c0f;

}function _0x36d825(_0x11cca4){
throw _0x11cca4;

}function _0x499b06(_0x1caeb3,_0x399d0d,_0x4aa98d,_0x3b1a28){
var _0x386522;
try{
_0x1caeb3&&_0x48795c['isFunction'](_0x386522=_0x1caeb3['promise'])?_0x386522['call'](_0x1caeb3)['done'](_0x399d0d)['fail'](_0x4aa98d):_0x1caeb3&&_0x48795c['isFunction'](_0x386522=_0x1caeb3['then'])?_0x386522['call'](_0x1caeb3,_0x399d0d,_0x4aa98d):_0x399d0d['apply'](void 0x0,[_0x1caeb3]['slice'](_0x3b1a28));

}catch(_0x56c22a){
_0x4aa98d['apply'](void 0x0,[_0x56c22a]);

}
}function _0x5d63e6(){
_0x2f5f57['removeEventListener']('DOMContentLoaded',_0x5d63e6),_0x39534d['removeEventListener']('load',_0x5d63e6),_0x48795c['ready']();

}function _0x3e8d28(){
this['expando']=_0x48795c['expando']+_0x3e8d28['uid']++;

}function _0xf0e093(_0x11c99d,_0xa72970,_0x18b689){
var _0x5335bf;
if(void 0x0===_0x18b689&&0x1===_0x11c99d['nodeType']){
if(_0x5335bf='data-'+_0xa72970['replace'](_0x1d5d8c,'-$&')['toLowerCase'](),_0x18b689=_0x11c99d['getAttribute'](_0x5335bf),'string'==typeof _0x18b689){
try{
_0x18b689='true'===_0x18b689||'false'!==_0x18b689&&('null'===_0x18b689?null:_0x18b689===+_0x18b689+''?+_0x18b689:_0x4f0833['test'](_0x18b689)?JSON['parse'](_0x18b689):_0x18b689);

}catch(_0x45baf9){

}_0x5c1d66['set'](_0x11c99d,_0xa72970,_0x18b689);

}else _0x18b689=void 0x0;

}return _0x18b689;

}function _0x505d23(_0x5d1e2f,_0x9e429,_0x43d97d,_0x22f0de){
var _0x5d923a,_0x369cf1=0x1,_0x18fddc=0x14,_0x20e434=_0x22f0de?function(){
return _0x22f0de['cur']();

}:function(){
return _0x48795c['css'](_0x5d1e2f,_0x9e429,'');

},_0x5e1f58=_0x20e434(),_0xba7398=_0x43d97d&&_0x43d97d[0x3]||(_0x48795c['cssNumber'][_0x9e429]?'':'px'),_0x20e07f=(_0x48795c['cssNumber'][_0x9e429]||'px'!==_0xba7398&&+_0x5e1f58)&&_0x2f6e01['exec'](_0x48795c['css'](_0x5d1e2f,_0x9e429));
if(_0x20e07f&&_0x20e07f[0x3]!==_0xba7398){
_0xba7398=_0xba7398||_0x20e07f[0x3],_0x43d97d=_0x43d97d||[],_0x20e07f=+_0x5e1f58||0x1;
do _0x369cf1=_0x369cf1||'.5',_0x20e07f/=_0x369cf1,_0x48795c['style'](_0x5d1e2f,_0x9e429,_0x20e07f+_0xba7398);
while(_0x369cf1!==(_0x369cf1=_0x20e434()/_0x5e1f58)&&0x1!==_0x369cf1&&--_0x18fddc);

}return _0x43d97d&&(_0x20e07f=+_0x20e07f||+_0x5e1f58||0x0,_0x5d923a=_0x43d97d[0x1]?_0x20e07f+(_0x43d97d[0x1]+0x1)*_0x43d97d[0x2]:+_0x43d97d[0x2],_0x22f0de&&(_0x22f0de['unit']=_0xba7398,_0x22f0de['start']=_0x20e07f,_0x22f0de['end']=_0x5d923a)),_0x5d923a;

}function _0x1b3678(_0x24ec3b,_0x11648f){
for(var _0x24d96b,_0x413e1c,_0x435d94=[],_0x350fc1=0x0,_0x27424f=_0x24ec3b['length'];
_0x350fc1<_0x27424f;
_0x350fc1++)if(_0x413e1c=_0x24ec3b[_0x350fc1],_0x413e1c['style']){
if(_0x24d96b=_0x413e1c['style']['display'],_0x11648f){
if('none'===_0x24d96b&&(_0x435d94[_0x350fc1]=_0x23b0d5['get'](_0x413e1c,'display')||null,_0x435d94[_0x350fc1]||(_0x413e1c['style']['display']='')),''===_0x413e1c['style']['display']&&_0x271b65(_0x413e1c)){
_0x24d96b=_0x435d94;
var _0x46a8a7=_0x350fc1,_0xb3443d,_0x1d6c33=void 0x0;
_0xb3443d=_0x413e1c['ownerDocument'];
var _0x9a668a=_0x413e1c['nodeName'];
_0xb3443d=(_0x413e1c=_0x40c844[_0x9a668a])?_0x413e1c:(_0x1d6c33=_0xb3443d['body']['appendChild'](_0xb3443d['createElement'](_0x9a668a)),_0x413e1c=_0x48795c['css'](_0x1d6c33,'display'),_0x1d6c33['parentNode']['removeChild'](_0x1d6c33),'none'===_0x413e1c&&(_0x413e1c='block'),_0x40c844[_0x9a668a]=_0x413e1c,_0x413e1c),_0x24d96b[_0x46a8a7]=_0xb3443d;

}
}else'none'!==_0x24d96b&&(_0x435d94[_0x350fc1]='none',_0x23b0d5['set'](_0x413e1c,'display',_0x24d96b));

}for(_0x350fc1=0x0;
_0x350fc1<_0x27424f;
_0x350fc1++)null!=_0x435d94[_0x350fc1]&&(_0x24ec3b[_0x350fc1]['style']['display']=_0x435d94[_0x350fc1]);
return _0x24ec3b;

}function _0x38a829(_0x4f665c,_0x49a098){
var _0x257b7a;
return _0x257b7a='undefined'!=typeof _0x4f665c['getElementsByTagName']?_0x4f665c['getElementsByTagName'](_0x49a098||'*'):'undefined'!=typeof _0x4f665c['querySelectorAll']?_0x4f665c['querySelectorAll'](_0x49a098||'*'):[],void 0x0===_0x49a098||_0x49a098&&_0x4c24eb(_0x4f665c,_0x49a098)?_0x48795c['merge']([_0x4f665c],_0x257b7a):_0x257b7a;

}function _0x5cac9b(_0x4362ea,_0x2d4730){
for(var _0x525136=0x0,_0x1d1c86=_0x4362ea['length'];
_0x525136<_0x1d1c86;
_0x525136++)_0x23b0d5['set'](_0x4362ea[_0x525136],'globalEval',!_0x2d4730||_0x23b0d5['get'](_0x2d4730[_0x525136],'globalEval'));

}function _0x34a4ac(_0x2c2a9b,_0x4aa711,_0xa2fb15,_0x1fcc8a,_0x28b3cf){
for(var _0x3c2d0e,_0x2cc759,_0x170b83,_0x4e30a9,_0x14d41c=_0x4aa711['createDocumentFragment'](),_0x2946c0=[],_0x4e7727=0x0,_0x1ce426=_0x2c2a9b['length'];
_0x4e7727<_0x1ce426;
_0x4e7727++)if(_0x3c2d0e=_0x2c2a9b[_0x4e7727],_0x3c2d0e||0x0===_0x3c2d0e){
if('object'===_0x48795c['type'](_0x3c2d0e))_0x48795c['merge'](_0x2946c0,_0x3c2d0e['nodeType']?[_0x3c2d0e]:_0x3c2d0e);
else{
if(_0x403ee5['test'](_0x3c2d0e)){
_0x2cc759=_0x2cc759||_0x14d41c['appendChild'](_0x4aa711['createElement']('div')),_0x170b83=(_0x3a1c13['exec'](_0x3c2d0e)||['',''])[0x1]['toLowerCase'](),_0x170b83=_0x5a14dc[_0x170b83]||_0x5a14dc['_default'],_0x2cc759['innerHTML']=_0x170b83[0x1]+_0x48795c['htmlPrefilter'](_0x3c2d0e)+_0x170b83[0x2];
for(_0x170b83=_0x170b83[0x0];
_0x170b83--;
)_0x2cc759=_0x2cc759['lastChild'];
_0x48795c['merge'](_0x2946c0,_0x2cc759['childNodes']),_0x2cc759=_0x14d41c['firstChild'],_0x2cc759['textContent']='';

}else _0x2946c0['push'](_0x4aa711['createTextNode'](_0x3c2d0e));

}
}_0x14d41c['textContent']='';
for(_0x4e7727=0x0;
_0x3c2d0e=_0x2946c0[_0x4e7727++];
)if(_0x1fcc8a&&-0x1<_0x48795c['inArray'](_0x3c2d0e,_0x1fcc8a))_0x28b3cf&&_0x28b3cf['push'](_0x3c2d0e);
else{
if(_0x4e30a9=_0x48795c['contains'](_0x3c2d0e['ownerDocument'],_0x3c2d0e),_0x2cc759=_0x38a829(_0x14d41c['appendChild'](_0x3c2d0e),'script'),_0x4e30a9&&_0x5cac9b(_0x2cc759),_0xa2fb15){
for(_0x170b83=0x0;
_0x3c2d0e=_0x2cc759[_0x170b83++];
)_0x3dd8a7['test'](_0x3c2d0e['type']||'')&&_0xa2fb15['push'](_0x3c2d0e);

}
}return _0x14d41c;

}function _0x47e4fc(){
return!0x0;

}function _0x1c63ec(){
return!0x1;

}function _0x4885de(){
try{
return _0x2f5f57['activeElement'];

}catch(_0x557fe2){

}
}function _0x16a30f(_0x338bc5,_0x2e5871,_0x3b4f99,_0x4ad7ef,_0x52015c,_0x438111){
var _0x436277,_0x4203bd;
if('object'==typeof _0x2e5871){
'string'!=typeof _0x3b4f99&&(_0x4ad7ef=_0x4ad7ef||_0x3b4f99,_0x3b4f99=void 0x0);
for(_0x4203bd in _0x2e5871)_0x16a30f(_0x338bc5,_0x4203bd,_0x3b4f99,_0x4ad7ef,_0x2e5871[_0x4203bd],_0x438111);
return _0x338bc5;

}if(null==_0x4ad7ef&&null==_0x52015c?(_0x52015c=_0x3b4f99,_0x4ad7ef=_0x3b4f99=void 0x0):null==_0x52015c&&('string'==typeof _0x3b4f99?(_0x52015c=_0x4ad7ef,_0x4ad7ef=void 0x0):(_0x52015c=_0x4ad7ef,_0x4ad7ef=_0x3b4f99,_0x3b4f99=void 0x0)),!0x1===_0x52015c)_0x52015c=_0x1c63ec;
else{
if(!_0x52015c)return _0x338bc5;

}return 0x1===_0x438111&&(_0x436277=_0x52015c,_0x52015c=function(_0x4fe86d){
return _0x48795c()['off'](_0x4fe86d),_0x436277['apply'](this,arguments);

},_0x52015c['guid']=_0x436277['guid']||(_0x436277['guid']=_0x48795c['guid']++)),_0x338bc5['each'](function(){
_0x48795c['event']['add'](this,_0x2e5871,_0x52015c,_0x4ad7ef,_0x3b4f99);

});

}function _0x211c06(_0x1a36d7,_0x38eb1c){
return _0x4c24eb(_0x1a36d7,'table')&&_0x4c24eb(0xb!==_0x38eb1c['nodeType']?_0x38eb1c:_0x38eb1c['firstChild'],'tr')?_0x48795c('>tbody',_0x1a36d7)[0x0]||_0x1a36d7:_0x1a36d7;

}function _0x384cd3(_0x40e52d){
return _0x40e52d['type']=(null!==_0x40e52d['getAttribute']('type'))+'/'+_0x40e52d['type'],_0x40e52d;

}function _0x4b3ee1(_0x36569b){
var _0x1a50d8=_0x1f5978['exec'](_0x36569b['type']);
return _0x1a50d8?_0x36569b['type']=_0x1a50d8[0x1]:_0x36569b['removeAttribute']('type'),_0x36569b;

}function _0x727b7e(_0x511343,_0x198d38){
var _0x4abc28,_0x3a4b6a,_0x596b9d,_0x58c1d2,_0x2aed0c,_0x381283;
if(0x1===_0x198d38['nodeType']){
if(_0x23b0d5['hasData'](_0x511343)&&(_0x4abc28=_0x23b0d5['access'](_0x511343),_0x3a4b6a=_0x23b0d5['set'](_0x198d38,_0x4abc28),_0x381283=_0x4abc28['events']))for(_0x596b9d in(delete _0x3a4b6a['handle'],_0x3a4b6a['events']={

},_0x381283)){
_0x4abc28=0x0;
for(_0x3a4b6a=_0x381283[_0x596b9d]['length'];
_0x4abc28<_0x3a4b6a;
_0x4abc28++)_0x48795c['event']['add'](_0x198d38,_0x596b9d,_0x381283[_0x596b9d][_0x4abc28]);

}_0x5c1d66['hasData'](_0x511343)&&(_0x58c1d2=_0x5c1d66['access'](_0x511343),_0x2aed0c=_0x48795c['extend']({

},_0x58c1d2),_0x5c1d66['set'](_0x198d38,_0x2aed0c));

}
}function _0x495020(_0x462432,_0x1377fb,_0x2a42a1,_0x4d4b6a){
_0x1377fb=_0x409b0f['apply']([],_0x1377fb);
var _0x34b050,_0x9dc950,_0x238887,_0x30fcc2,_0x430911=0x0,_0x3c9d47=_0x462432['length'],_0x183f86=_0x3c9d47-0x1,_0x433f5e=_0x1377fb[0x0],_0x561d5c=_0x48795c['isFunction'](_0x433f5e);
if(_0x561d5c||0x1<_0x3c9d47&&'string'==typeof _0x433f5e&&!_0x16d565['checkClone']&&_0x44cdd4['test'](_0x433f5e))return _0x462432['each'](function(_0x53a4a2){
var _0x3176e1=_0x462432['eq'](_0x53a4a2);
_0x561d5c&&(_0x1377fb[0x0]=_0x433f5e['call'](this,_0x53a4a2,_0x3176e1['html']())),_0x495020(_0x3176e1,_0x1377fb,_0x2a42a1,_0x4d4b6a);

});
if(_0x3c9d47&&(_0x34b050=_0x34a4ac(_0x1377fb,_0x462432[0x0]['ownerDocument'],!0x1,_0x462432,_0x4d4b6a),_0x9dc950=_0x34b050['firstChild'],0x1===_0x34b050['childNodes']['length']&&(_0x34b050=_0x9dc950),_0x9dc950||_0x4d4b6a)){
_0x9dc950=_0x48795c['map'](_0x38a829(_0x34b050,'script'),_0x384cd3);
for(_0x238887=_0x9dc950['length'];
_0x430911<_0x3c9d47;
_0x430911++)_0x30fcc2=_0x34b050,_0x430911!==_0x183f86&&(_0x30fcc2=_0x48795c['clone'](_0x30fcc2,!0x0,!0x0),_0x238887&&_0x48795c['merge'](_0x9dc950,_0x38a829(_0x30fcc2,'script'))),_0x2a42a1['call'](_0x462432[_0x430911],_0x30fcc2,_0x430911);
if(_0x238887){
_0x34b050=_0x9dc950[_0x9dc950['length']-0x1]['ownerDocument'],_0x48795c['map'](_0x9dc950,_0x4b3ee1);
for(_0x430911=0x0;
_0x430911<_0x238887;
_0x430911++)_0x30fcc2=_0x9dc950[_0x430911],_0x3dd8a7['test'](_0x30fcc2['type']||'')&&!_0x23b0d5['access'](_0x30fcc2,'globalEval')&&_0x48795c['contains'](_0x34b050,_0x30fcc2)&&(_0x30fcc2['src']?_0x48795c['_evalUrl']&&_0x48795c['_evalUrl'](_0x30fcc2['src']):_0x22f7f2(_0x30fcc2['textContent']['replace'](_0x1df725,''),_0x34b050));

}
}return _0x462432;

}function _0x53db20(_0x3d230b,_0x490c34,_0x56caa8){
for(var _0x2bbddc=_0x490c34?_0x48795c['filter'](_0x490c34,_0x3d230b):_0x3d230b,_0x26c9ce=0x0;
null!=(_0x490c34=_0x2bbddc[_0x26c9ce]);
_0x26c9ce++)_0x56caa8||0x1!==_0x490c34['nodeType']||_0x48795c['cleanData'](_0x38a829(_0x490c34)),_0x490c34['parentNode']&&(_0x56caa8&&_0x48795c['contains'](_0x490c34['ownerDocument'],_0x490c34)&&_0x5cac9b(_0x38a829(_0x490c34,'script')),_0x490c34['parentNode']['removeChild'](_0x490c34));
return _0x3d230b;

}function _0x37b1a2(_0x2be825,_0x22b0cb,_0x19fd3b){
var _0x5c56a3,_0x1df903,_0x59b9af,_0x5132e7,_0x5eeaa7=_0x2be825['style'];
return _0x19fd3b=_0x19fd3b||_0x2dd115(_0x2be825),_0x19fd3b&&(_0x5132e7=_0x19fd3b['getPropertyValue'](_0x22b0cb)||_0x19fd3b[_0x22b0cb],''!==_0x5132e7||_0x48795c['contains'](_0x2be825['ownerDocument'],_0x2be825)||(_0x5132e7=_0x48795c['style'](_0x2be825,_0x22b0cb)),!_0x16d565['pixelMarginRight']()&&_0x595ee3['test'](_0x5132e7)&&_0x4a979a['test'](_0x22b0cb)&&(_0x5c56a3=_0x5eeaa7['width'],_0x1df903=_0x5eeaa7['minWidth'],_0x59b9af=_0x5eeaa7['maxWidth'],_0x5eeaa7['minWidth']=_0x5eeaa7['maxWidth']=_0x5eeaa7['width']=_0x5132e7,_0x5132e7=_0x19fd3b['width'],_0x5eeaa7['width']=_0x5c56a3,_0x5eeaa7['minWidth']=_0x1df903,_0x5eeaa7['maxWidth']=_0x59b9af)),void 0x0!==_0x5132e7?_0x5132e7+'':_0x5132e7;

}function _0x3d9805(_0x144082,_0x6d03cc){
return{
'get':function(){
return _0x144082()?void delete this['get']:(this['get']=_0x6d03cc)['apply'](this,arguments);

}
};

}function _0x3d6dfe(_0x268684){
var _0x52c608=_0x48795c['cssProps'][_0x268684];
if(!_0x52c608){
var _0x52c608=_0x48795c['cssProps'],_0x288d89;
_0x53d1f5:if(_0x288d89=_0x268684,!(_0x288d89 in _0x40427b)){
for(var _0x4bce1a=_0x288d89[0x0]['toUpperCase']()+_0x288d89['slice'](0x1),_0x778171=_0x1c49e9['length'];
_0x778171--;
)if(_0x288d89=_0x1c49e9[_0x778171]+_0x4bce1a,_0x288d89 in _0x40427b)break _0x53d1f5;
_0x288d89=void 0x0;

}_0x52c608=_0x52c608[_0x268684]=_0x288d89||_0x268684;

}return _0x52c608;

}function _0x57044a(_0xc0559e,_0x1450d9,_0x5d2f71){
return(_0xc0559e=_0x2f6e01['exec'](_0x1450d9))?Math['max'](0x0,_0xc0559e[0x2]-(_0x5d2f71||0x0))+(_0xc0559e[0x3]||'px'):_0x1450d9;

}function _0x12e7e3(_0x55df15,_0xdb5cb2,_0x16884d,_0x1148a5,_0x1f7068){
var _0x2c4af6=0x0;
for(_0xdb5cb2=_0x16884d===(_0x1148a5?'border':'content')?0x4:'width'===_0xdb5cb2?0x1:0x0;
0x4>_0xdb5cb2;
_0xdb5cb2+=0x2)'margin'===_0x16884d&&(_0x2c4af6+=_0x48795c['css'](_0x55df15,_0x16884d+_0x4a7c32[_0xdb5cb2],!0x0,_0x1f7068)),_0x1148a5?('content'===_0x16884d&&(_0x2c4af6-=_0x48795c['css'](_0x55df15,'padding'+_0x4a7c32[_0xdb5cb2],!0x0,_0x1f7068)),'margin'!==_0x16884d&&(_0x2c4af6-=_0x48795c['css'](_0x55df15,'border'+_0x4a7c32[_0xdb5cb2]+'Width',!0x0,_0x1f7068))):(_0x2c4af6+=_0x48795c['css'](_0x55df15,'padding'+_0x4a7c32[_0xdb5cb2],!0x0,_0x1f7068),'padding'!==_0x16884d&&(_0x2c4af6+=_0x48795c['css'](_0x55df15,'border'+_0x4a7c32[_0xdb5cb2]+'Width',!0x0,_0x1f7068)));
return _0x2c4af6;

}function _0x201af5(_0x5f58d8,_0x1a01df,_0x3ba7cd){
var _0x5e8b00,_0x25a22c=_0x2dd115(_0x5f58d8),_0x1a06ef=_0x37b1a2(_0x5f58d8,_0x1a01df,_0x25a22c),_0x21fe01='border-box'===_0x48795c['css'](_0x5f58d8,'boxSizing',!0x1,_0x25a22c);
return _0x595ee3['test'](_0x1a06ef)?_0x1a06ef:(_0x5e8b00=_0x21fe01&&(_0x16d565['boxSizingReliable']()||_0x1a06ef===_0x5f58d8['style'][_0x1a01df]),'auto'===_0x1a06ef&&(_0x1a06ef=_0x5f58d8['offset'+_0x1a01df[0x0]['toUpperCase']()+_0x1a01df['slice'](0x1)]),_0x1a06ef=parseFloat(_0x1a06ef)||0x0,_0x1a06ef+_0x12e7e3(_0x5f58d8,_0x1a01df,_0x3ba7cd||(_0x21fe01?'border':'content'),_0x5e8b00,_0x25a22c)+'px');

}function _0x243b63(_0x2819bd,_0x329539,_0x4b1b1f,_0xdc305f,_0x1dc3d9){
return new _0x243b63['prototype']['init'](_0x2819bd,_0x329539,_0x4b1b1f,_0xdc305f,_0x1dc3d9);

}function _0x58d618(){
_0x915ed0&&(!0x1===_0x2f5f57['hidden']&&_0x39534d['requestAnimationFrame']?_0x39534d['requestAnimationFrame'](_0x58d618):_0x39534d['setTimeout'](_0x58d618,_0x48795c['fx']['interval']),_0x48795c['fx']['tick']());

}function _0xe69da7(){
return _0x39534d['setTimeout'](function(){
_0x2b2d9c=void 0x0;

}),_0x2b2d9c=_0x48795c['now']();

}function _0x42ba26(_0x1369e7,_0x515835){
var _0x43ba70,_0x4dfdd1=0x0,_0x4a225b={
'height':_0x1369e7
};
for(_0x515835=_0x515835?0x1:0x0;
0x4>_0x4dfdd1;
_0x4dfdd1+=0x2-_0x515835)_0x43ba70=_0x4a7c32[_0x4dfdd1],_0x4a225b['margin'+_0x43ba70]=_0x4a225b['padding'+_0x43ba70]=_0x1369e7;
return _0x515835&&(_0x4a225b['opacity']=_0x4a225b['width']=_0x1369e7),_0x4a225b;

}function _0x17cdae(_0xb46147,_0x40e2d1,_0x59590e){
for(var _0x333492,_0x5d5af6=(_0x159474['tweeners'][_0x40e2d1]||[])['concat'](_0x159474['tweeners']['*']),_0x5e6d0c=0x0,_0x160432=_0x5d5af6['length'];
_0x5e6d0c<_0x160432;
_0x5e6d0c++)if(_0x333492=_0x5d5af6[_0x5e6d0c]['call'](_0x59590e,_0x40e2d1,_0xb46147))return _0x333492;

}function _0x159474(_0x470e7b,_0x28a242,_0x5790c0){
var _0x44d51b,_0x64cfd1,_0x338300=0x0,_0x5b2736=_0x159474['prefilters']['length'],_0x265a03=_0x48795c['Deferred']()['always'](function(){
delete _0x4562ae['elem'];

}),_0x4562ae=function(){
if(_0x64cfd1)return!0x1;
for(var _0x5009f5=_0x2b2d9c||_0xe69da7(),_0x5009f5=Math['max'](0x0,_0x57e377['startTime']+_0x57e377['duration']-_0x5009f5),_0x2ba9e0=0x1-(_0x5009f5/_0x57e377['duration']||0x0),_0x559457=0x0,_0x341a42=_0x57e377['tweens']['length'];
_0x559457<_0x341a42;
_0x559457++)_0x57e377['tweens'][_0x559457]['run'](_0x2ba9e0);
return _0x265a03['notifyWith'](_0x470e7b,[_0x57e377,_0x2ba9e0,_0x5009f5]),0x1>_0x2ba9e0&&_0x341a42?_0x5009f5:(_0x341a42||_0x265a03['notifyWith'](_0x470e7b,[_0x57e377,0x1,0x0]),_0x265a03['resolveWith'](_0x470e7b,[_0x57e377]),!0x1);

},_0x57e377=_0x265a03['promise']({
'elem':_0x470e7b,'props':_0x48795c['extend']({

},_0x28a242),'opts':_0x48795c['extend'](!0x0,{
'specialEasing':{

},'easing':_0x48795c['easing']['_default']
},_0x5790c0),'originalProperties':_0x28a242,'originalOptions':_0x5790c0,'startTime':_0x2b2d9c||_0xe69da7(),'duration':_0x5790c0['duration'],'tweens':[],'createTween':function(_0x5c3cad,_0x56e65c){
var _0x148c33=_0x48795c['Tween'](_0x470e7b,_0x57e377['opts'],_0x5c3cad,_0x56e65c,_0x57e377['opts']['specialEasing'][_0x5c3cad]||_0x57e377['opts']['easing']);
return _0x57e377['tweens']['push'](_0x148c33),_0x148c33;

},'stop':function(_0x4ac7bf){
var _0x58a764=0x0,_0xd005ee=_0x4ac7bf?_0x57e377['tweens']['length']:0x0;
if(_0x64cfd1)return this;
for(_0x64cfd1=!0x0;
_0x58a764<_0xd005ee;
_0x58a764++)_0x57e377['tweens'][_0x58a764]['run'](0x1);
return _0x4ac7bf?(_0x265a03['notifyWith'](_0x470e7b,[_0x57e377,0x1,0x0]),_0x265a03['resolveWith'](_0x470e7b,[_0x57e377,_0x4ac7bf])):_0x265a03['rejectWith'](_0x470e7b,[_0x57e377,_0x4ac7bf]),this;

}
});
_0x28a242=_0x57e377['props'],_0x5790c0=_0x57e377['opts']['specialEasing'];
var _0x1384b8,_0x127c39,_0x168ea0,_0x5ceb0f;
for(_0x44d51b in _0x28a242)if(_0x1384b8=_0x48795c['camelCase'](_0x44d51b),_0x127c39=_0x5790c0[_0x1384b8],_0x168ea0=_0x28a242[_0x44d51b],Array['isArray'](_0x168ea0)&&(_0x127c39=_0x168ea0[0x1],_0x168ea0=_0x28a242[_0x44d51b]=_0x168ea0[0x0]),_0x44d51b!==_0x1384b8&&(_0x28a242[_0x1384b8]=_0x168ea0,delete _0x28a242[_0x44d51b]),_0x5ceb0f=_0x48795c['cssHooks'][_0x1384b8],_0x5ceb0f&&'expand'in _0x5ceb0f){
for(_0x44d51b in(_0x168ea0=_0x5ceb0f['expand'](_0x168ea0),delete _0x28a242[_0x1384b8],_0x168ea0))_0x44d51b in _0x28a242||(_0x28a242[_0x44d51b]=_0x168ea0[_0x44d51b],_0x5790c0[_0x44d51b]=_0x127c39);

}else _0x5790c0[_0x1384b8]=_0x127c39;
for(;
_0x338300<_0x5b2736;
_0x338300++)if(_0x44d51b=_0x159474['prefilters'][_0x338300]['call'](_0x57e377,_0x470e7b,_0x28a242,_0x57e377['opts']))return _0x48795c['isFunction'](_0x44d51b['stop'])&&(_0x48795c['_queueHooks'](_0x57e377['elem'],_0x57e377['opts']['queue'])['stop']=_0x48795c['proxy'](_0x44d51b['stop'],_0x44d51b)),_0x44d51b;
return _0x48795c['map'](_0x28a242,_0x17cdae,_0x57e377),_0x48795c['isFunction'](_0x57e377['opts']['start'])&&_0x57e377['opts']['start']['call'](_0x470e7b,_0x57e377),_0x57e377['progress'](_0x57e377['opts']['progress'])['done'](_0x57e377['opts']['done'],_0x57e377['opts']['complete'])['fail'](_0x57e377['opts']['fail'])['always'](_0x57e377['opts']['always']),_0x48795c['fx']['timer'](_0x48795c['extend'](_0x4562ae,{
'elem':_0x470e7b,'anim':_0x57e377,'queue':_0x57e377['opts']['queue']
})),_0x57e377;

}function _0xbe4bde(_0x57aaf9){
return(_0x57aaf9['match'](_0xe63c11)||[])['join']('\x20');

}function _0x35b7b1(_0x516596){
return _0x516596['getAttribute']&&_0x516596['getAttribute']('class')||'';

}function _0xc6c17(_0x5c2bc4,_0x107c90,_0x13246b,_0x49ec99){
var _0x3d225c;
if(Array['isArray'](_0x107c90))_0x48795c['each'](_0x107c90,function(_0x4a237d,_0x1e9f98){
_0x13246b||_0xfb5c68['test'](_0x5c2bc4)?_0x49ec99(_0x5c2bc4,_0x1e9f98):_0xc6c17(_0x5c2bc4+'['+('object'==typeof _0x1e9f98&&null!=_0x1e9f98?_0x4a237d:'')+']',_0x1e9f98,_0x13246b,_0x49ec99);

});
else{
if(_0x13246b||'object'!==_0x48795c['type'](_0x107c90))_0x49ec99(_0x5c2bc4,_0x107c90);
else{
for(_0x3d225c in _0x107c90)_0xc6c17(_0x5c2bc4+'['+_0x3d225c+']',_0x107c90[_0x3d225c],_0x13246b,_0x49ec99);

}
}
}function _0x3d498d(_0x348a92){
return function(_0xefd7dc,_0x5df1c4){
'string'!=typeof _0xefd7dc&&(_0x5df1c4=_0xefd7dc,_0xefd7dc='*');
var _0x4305cd,_0x460710=0x0,_0x377a90=_0xefd7dc['toLowerCase']()['match'](_0xe63c11)||[];
if(_0x48795c['isFunction'](_0x5df1c4)){
for(;
_0x4305cd=_0x377a90[_0x460710++];
)'+'===_0x4305cd[0x0]?(_0x4305cd=_0x4305cd['slice'](0x1)||'*',(_0x348a92[_0x4305cd]=_0x348a92[_0x4305cd]||[])['unshift'](_0x5df1c4)):(_0x348a92[_0x4305cd]=_0x348a92[_0x4305cd]||[])['push'](_0x5df1c4);

}
};

}function _0x5743a4(_0x26b530,_0x5f5cd0,_0x2d1461,_0xce038a){
function _0x17fc14(_0x45e94f){
var _0x23f254;
return _0x4324a3[_0x45e94f]=!0x0,_0x48795c['each'](_0x26b530[_0x45e94f]||[],function(_0x1b514a,_0x2eb026){
var _0x31fd9b=_0x2eb026(_0x5f5cd0,_0x2d1461,_0xce038a);
return'string'!=typeof _0x31fd9b||_0x16d121||_0x4324a3[_0x31fd9b]?_0x16d121?!(_0x23f254=_0x31fd9b):void 0x0:(_0x5f5cd0['dataTypes']['unshift'](_0x31fd9b),_0x17fc14(_0x31fd9b),!0x1);

}),_0x23f254;

}var _0x4324a3={

},_0x16d121=_0x26b530===_0x3da488;
return _0x17fc14(_0x5f5cd0['dataTypes'][0x0])||!_0x4324a3['*']&&_0x17fc14('*');

}function _0x2d35fb(_0x1773b5,_0x457200){
var _0xe3fe3e,_0xf9a04,_0x509906=_0x48795c['ajaxSettings']['flatOptions']||{

};
for(_0xe3fe3e in _0x457200)void 0x0!==_0x457200[_0xe3fe3e]&&((_0x509906[_0xe3fe3e]?_0x1773b5:_0xf9a04||(_0xf9a04={

}))[_0xe3fe3e]=_0x457200[_0xe3fe3e]);
return _0xf9a04&&_0x48795c['extend'](!0x0,_0x1773b5,_0xf9a04),_0x1773b5;

}var _0x139d15=[],_0x2f5f57=_0x39534d['document'],_0x290ef9=Object['getPrototypeOf'],_0x1e5af8=_0x139d15['slice'],_0x409b0f=_0x139d15['concat'],_0x302aba=_0x139d15['push'],_0x25efe0=_0x139d15['indexOf'],_0x1efe83={

},_0x10662a=_0x1efe83['toString'],_0x2fdd4a=_0x1efe83['hasOwnProperty'],_0x2a3098=_0x2fdd4a['toString'],_0x3182c3=_0x2a3098['call'](Object),_0x16d565={

},_0x48795c=function(_0x36771f,_0x4a1303){
return new _0x48795c['fn']['init'](_0x36771f,_0x4a1303);

},_0x695070=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1c67b0=/^-ms-/,_0x3040f3=/-([a-z])/g,_0x4545ac=function(_0x29cb14,_0x2400b1){
return _0x2400b1['toUpperCase']();

};
_0x48795c['fn']=_0x48795c['prototype']={
'jquery':'3.2.1','constructor':_0x48795c,'length':0x0,'toArray':function(){
return _0x1e5af8['call'](this);

},'get':function(_0x2c18df){
return null==_0x2c18df?_0x1e5af8['call'](this):0x0>_0x2c18df?this[_0x2c18df+this['length']]:this[_0x2c18df];

},'pushStack':function(_0x20cfde){
return _0x20cfde=_0x48795c['merge'](this['constructor'](),_0x20cfde),(_0x20cfde['prevObject']=this,_0x20cfde);

},'each':function(_0x352288){
return _0x48795c['each'](this,_0x352288);

},'map':function(_0x24e11b){
return this['pushStack'](_0x48795c['map'](this,function(_0x347e81,_0x31629a){
return _0x24e11b['call'](_0x347e81,_0x31629a,_0x347e81);

}));

},'slice':function(){
return this['pushStack'](_0x1e5af8['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4001e8){
var _0x2b2804=this['length'];
return _0x4001e8=+_0x4001e8+(0x0>_0x4001e8?_0x2b2804:0x0),this['pushStack'](0x0<=_0x4001e8&&_0x4001e8<_0x2b2804?[this[_0x4001e8]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x302aba,'sort':_0x139d15['sort'],'splice':_0x139d15['splice']
},_0x48795c['extend']=_0x48795c['fn']['extend']=function(){
var _0x230fc3,_0x3dd793,_0x281915,_0x1d1542,_0x315d7c,_0xa71eee,_0x44e972=arguments[0x0]||{

},_0x37e1a0=0x1,_0x124ba9=arguments['length'],_0xd0ebfa=!0x1;
'boolean'==typeof _0x44e972&&(_0xd0ebfa=_0x44e972,_0x44e972=arguments[_0x37e1a0]||{

},_0x37e1a0++),'object'==typeof _0x44e972||_0x48795c['isFunction'](_0x44e972)||(_0x44e972={

});
for(_0x37e1a0===_0x124ba9&&(_0x44e972=this,_0x37e1a0--);
_0x37e1a0<_0x124ba9;
_0x37e1a0++)if(null!=(_0x230fc3=arguments[_0x37e1a0])){
for(_0x3dd793 in _0x230fc3)_0x281915=_0x44e972[_0x3dd793],_0x1d1542=_0x230fc3[_0x3dd793],_0x44e972!==_0x1d1542&&(_0xd0ebfa&&_0x1d1542&&(_0x48795c['isPlainObject'](_0x1d1542)||(_0x315d7c=Array['isArray'](_0x1d1542)))?(_0x315d7c?(_0x315d7c=!0x1,_0xa71eee=_0x281915&&Array['isArray'](_0x281915)?_0x281915:[]):_0xa71eee=_0x281915&&_0x48795c['isPlainObject'](_0x281915)?_0x281915:{

},_0x44e972[_0x3dd793]=_0x48795c['extend'](_0xd0ebfa,_0xa71eee,_0x1d1542)):void 0x0!==_0x1d1542&&(_0x44e972[_0x3dd793]=_0x1d1542));

}return _0x44e972;

},_0x48795c['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x35ed77){
throw Error(_0x35ed77);

},'noop':function(){

},'isFunction':function(_0x299aa7){
return'function'===_0x48795c['type'](_0x299aa7);

},'isWindow':function(_0x430e57){
return null!=_0x430e57&&_0x430e57===_0x430e57['window'];

},'isNumeric':function(_0x28c4ca){
var _0x2280b4=_0x48795c['type'](_0x28c4ca);
return('number'===_0x2280b4||'string'===_0x2280b4)&&!isNaN(_0x28c4ca-parseFloat(_0x28c4ca));

},'isPlainObject':function(_0x3c0a59){
var _0x4284f7,_0x22c7a4;
return!(!_0x3c0a59||'[object\x20Object]'!==_0x10662a['call'](_0x3c0a59))&&(!(_0x4284f7=_0x290ef9(_0x3c0a59))||(_0x22c7a4=_0x2fdd4a['call'](_0x4284f7,'constructor')&&_0x4284f7['constructor'],'function'==typeof _0x22c7a4&&_0x2a3098['call'](_0x22c7a4)===_0x3182c3));

},'isEmptyObject':function(_0x28993e){
for(var _0x1f1937 in _0x28993e)return!0x1;
return!0x0;

},'type':function(_0xf86826){
return null==_0xf86826?_0xf86826+'':'object'==typeof _0xf86826||'function'==typeof _0xf86826?_0x1efe83[_0x10662a['call'](_0xf86826)]||'object':typeof _0xf86826;

},'globalEval':function(_0xe270ed){
_0x22f7f2(_0xe270ed);

},'camelCase':function(_0x409d5d){
return _0x409d5d['replace'](_0x1c67b0,'ms-')['replace'](_0x3040f3,_0x4545ac);

},'each':function(_0x44b475,_0x3c6e3d){
var _0x57b236,_0x29796d=0x0;
if(_0x2bd552(_0x44b475)){
for(_0x57b236=_0x44b475['length'];
_0x29796d<_0x57b236&&!0x1!==_0x3c6e3d['call'](_0x44b475[_0x29796d],_0x29796d,_0x44b475[_0x29796d]);
_0x29796d++);

}else{
for(_0x29796d in _0x44b475)if(!0x1===_0x3c6e3d['call'](_0x44b475[_0x29796d],_0x29796d,_0x44b475[_0x29796d]))break;

}return _0x44b475;

},'trim':function(_0x5f2487){
return null==_0x5f2487?'':(_0x5f2487+'')['replace'](_0x695070,'');

},'makeArray':function(_0x34978d,_0x522199){
var _0x531c8a=_0x522199||[];
return null!=_0x34978d&&(_0x2bd552(Object(_0x34978d))?_0x48795c['merge'](_0x531c8a,'string'==typeof _0x34978d?[_0x34978d]:_0x34978d):_0x302aba['call'](_0x531c8a,_0x34978d)),_0x531c8a;

},'inArray':function(_0x35983a,_0x2dc40b,_0x1b9cb8){
return null==_0x2dc40b?-0x1:_0x25efe0['call'](_0x2dc40b,_0x35983a,_0x1b9cb8);

},'merge':function(_0x5bc166,_0x2144be){
for(var _0xc5e641=+_0x2144be['length'],_0x139a1a=0x0,_0x488a3b=_0x5bc166['length'];
_0x139a1a<_0xc5e641;
_0x139a1a++)_0x5bc166[_0x488a3b++]=_0x2144be[_0x139a1a];
return _0x5bc166['length']=_0x488a3b,_0x5bc166;

},'grep':function(_0x10c8c6,_0x211f9b,_0x5f2231){
for(var _0x1ea161=[],_0x14f3b2=0x0,_0x40451f=_0x10c8c6['length'],_0x2539d1=!_0x5f2231;
_0x14f3b2<_0x40451f;
_0x14f3b2++)_0x5f2231=!_0x211f9b(_0x10c8c6[_0x14f3b2],_0x14f3b2),_0x5f2231!==_0x2539d1&&_0x1ea161['push'](_0x10c8c6[_0x14f3b2]);
return _0x1ea161;

},'map':function(_0x2af453,_0x4349c6,_0x97e846){
var _0x4383c7,_0x529266,_0x346c12=0x0,_0x30afd2=[];
if(_0x2bd552(_0x2af453)){
for(_0x4383c7=_0x2af453['length'];
_0x346c12<_0x4383c7;
_0x346c12++)_0x529266=_0x4349c6(_0x2af453[_0x346c12],_0x346c12,_0x97e846),null!=_0x529266&&_0x30afd2['push'](_0x529266);

}else{
for(_0x346c12 in _0x2af453)_0x529266=_0x4349c6(_0x2af453[_0x346c12],_0x346c12,_0x97e846),null!=_0x529266&&_0x30afd2['push'](_0x529266);

}return _0x409b0f['apply']([],_0x30afd2);

},'guid':0x1,'proxy':function(_0x1e2dfb,_0x4c472a){
var _0x25f4c3,_0x306605,_0x255791;
if('string'==typeof _0x4c472a&&(_0x25f4c3=_0x1e2dfb[_0x4c472a],_0x4c472a=_0x1e2dfb,_0x1e2dfb=_0x25f4c3),_0x48795c['isFunction'](_0x1e2dfb))return _0x306605=_0x1e5af8['call'](arguments,0x2),_0x255791=function(){
return _0x1e2dfb['apply'](_0x4c472a||this,_0x306605['concat'](_0x1e5af8['call'](arguments)));

},_0x255791['guid']=_0x1e2dfb['guid']=_0x1e2dfb['guid']||_0x48795c['guid']++,_0x255791;

},'now':Date['now'],'support':_0x16d565
}),'function'==typeof Symbol&&(_0x48795c['fn'][Symbol['iterator']]=_0x139d15[Symbol['iterator']]),_0x48795c['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x3c89ee,_0x394faa){
_0x1efe83['[object\x20'+_0x394faa+']']=_0x394faa['toLowerCase']();

});
var _0x1a9f8c,_0x5a56ab=_0x39534d,_0x36ec27=function(_0x5a546e,_0x407318,_0x439f9a,_0x3cabd1){
var _0x1007ca,_0x34d744,_0x3e6aa6,_0x32fe5d,_0x30ade9,_0x411dfb=_0x407318&&_0x407318['ownerDocument'],_0x449e20=_0x407318?_0x407318['nodeType']:0x9;
if(_0x439f9a=_0x439f9a||[],'string'!=typeof _0x5a546e||!_0x5a546e||0x1!==_0x449e20&&0x9!==_0x449e20&&0xb!==_0x449e20)return _0x439f9a;
if(!_0x3cabd1&&((_0x407318?_0x407318['ownerDocument']||_0x407318:_0x50f86b)!==_0x56f783&&_0x2c2ac1(_0x407318),_0x407318=_0x407318||_0x56f783,_0x5c8490)){
if(0xb!==_0x449e20&&(_0x32fe5d=_0x20f08f['exec'](_0x5a546e))){
if(_0x1007ca=_0x32fe5d[0x1]){
if(0x9===_0x449e20){
if(!(_0x34d744=_0x407318['getElementById'](_0x1007ca)))return _0x439f9a;
if(_0x34d744['id']===_0x1007ca)return _0x439f9a['push'](_0x34d744),_0x439f9a;

}else{
if(_0x411dfb&&(_0x34d744=_0x411dfb['getElementById'](_0x1007ca))&&_0x1ab37d(_0x407318,_0x34d744)&&_0x34d744['id']===_0x1007ca)return _0x439f9a['push'](_0x34d744),_0x439f9a;

}
}else{
if(_0x32fe5d[0x2])return _0x4a0fa4['apply'](_0x439f9a,_0x407318['getElementsByTagName'](_0x5a546e)),_0x439f9a;
if((_0x1007ca=_0x32fe5d[0x3])&&_0x335bfb['getElementsByClassName']&&_0x407318['getElementsByClassName'])return _0x4a0fa4['apply'](_0x439f9a,_0x407318['getElementsByClassName'](_0x1007ca)),_0x439f9a;

}
}if(_0x335bfb['qsa']&&!_0x464269[_0x5a546e+'\x20']&&(!_0x20fb65||!_0x20fb65['test'](_0x5a546e))){
if(0x1!==_0x449e20)_0x411dfb=_0x407318,_0x30ade9=_0x5a546e;
else{
if('object'!==_0x407318['nodeName']['toLowerCase']()){
(_0x3e6aa6=_0x407318['getAttribute']('id'))?_0x3e6aa6=_0x3e6aa6['replace'](_0x852816,_0x20b1b7):_0x407318['setAttribute']('id',_0x3e6aa6=_0x368fbf),_0x34d744=_0x3437f3(_0x5a546e);
for(_0x1007ca=_0x34d744['length'];
_0x1007ca--;
)_0x34d744[_0x1007ca]='#'+_0x3e6aa6+'\x20'+_0x16c314(_0x34d744[_0x1007ca]);
_0x30ade9=_0x34d744['join'](','),_0x411dfb=_0x543b8b['test'](_0x5a546e)&&_0x56d3bf(_0x407318['parentNode'])||_0x407318;

}
}if(_0x30ade9)try{
return _0x4a0fa4['apply'](_0x439f9a,_0x411dfb['querySelectorAll'](_0x30ade9)),_0x439f9a;

}catch(_0x48372b){

}finally{
_0x3e6aa6===_0x368fbf&&_0x407318['removeAttribute']('id');

}
}
}return _0x25a225(_0x5a546e['replace'](_0x497dae,'$1'),_0x407318,_0x439f9a,_0x3cabd1);

},_0x2a6c19=function(){
function _0x272842(_0x25f558,_0x5a6e61){
return _0x17b9aa['push'](_0x25f558+'\x20')>_0x19be5f['cacheLength']&&delete _0x272842[_0x17b9aa['shift']()],_0x272842[_0x25f558+'\x20']=_0x5a6e61;

}var _0x17b9aa=[];
return _0x272842;

},_0x3f7a65=function(_0x24fc17){
return _0x24fc17[_0x368fbf]=!0x0,_0x24fc17;

},_0x5eb840=function(_0x2452e4){
var _0x48b990=_0x56f783['createElement']('fieldset');
try{
return!!_0x2452e4(_0x48b990);

}catch(_0x466235){
return!0x1;

}finally{
_0x48b990['parentNode']&&_0x48b990['parentNode']['removeChild'](_0x48b990);

}
},_0x54d0ea=function(_0x15e5c7,_0x1d3325){
for(var _0x5e344d=_0x15e5c7['split']('|'),_0xae6d0e=_0x5e344d['length'];
_0xae6d0e--;
)_0x19be5f['attrHandle'][_0x5e344d[_0xae6d0e]]=_0x1d3325;

},_0x246ca1=function(_0x46dec6,_0x15542e){
var _0x2c4408=_0x15542e&&_0x46dec6,_0x27aa31=_0x2c4408&&0x1===_0x46dec6['nodeType']&&0x1===_0x15542e['nodeType']&&_0x46dec6['sourceIndex']-_0x15542e['sourceIndex'];
if(_0x27aa31)return _0x27aa31;
if(_0x2c4408){
for(;
_0x2c4408=_0x2c4408['nextSibling'];
)if(_0x2c4408===_0x15542e)return-0x1;

}return _0x46dec6?0x1:-0x1;

},_0x320d0d=function(_0x1c413d){
return function(_0x386789){
return'input'===_0x386789['nodeName']['toLowerCase']()&&_0x386789['type']===_0x1c413d;

};

},_0x15428a=function(_0x24f10e){
return function(_0xc4cca0){
var _0x302a1a=_0xc4cca0['nodeName']['toLowerCase']();
return('input'===_0x302a1a||'button'===_0x302a1a)&&_0xc4cca0['type']===_0x24f10e;

};

},_0x35fa17=function(_0x3ee619){
return function(_0x2477e1){
return'form'in _0x2477e1?_0x2477e1['parentNode']&&!0x1===_0x2477e1['disabled']?'label'in _0x2477e1?'label'in _0x2477e1['parentNode']?_0x2477e1['parentNode']['disabled']===_0x3ee619:_0x2477e1['disabled']===_0x3ee619:_0x2477e1['isDisabled']===_0x3ee619||_0x2477e1['isDisabled']!==!_0x3ee619&&_0x2a512e(_0x2477e1)===_0x3ee619:_0x2477e1['disabled']===_0x3ee619:'label'in _0x2477e1&&_0x2477e1['disabled']===_0x3ee619;

};

},_0x3e5cc4=function(_0x17689f){
return _0x3f7a65(function(_0x596534){
return _0x596534=+_0x596534,_0x3f7a65(function(_0x13f603,_0xfcc69b){
for(var _0x59b940,_0x1a74d2=_0x17689f([],_0x13f603['length'],_0x596534),_0x5bf256=_0x1a74d2['length'];
_0x5bf256--;
)_0x13f603[_0x59b940=_0x1a74d2[_0x5bf256]]&&(_0x13f603[_0x59b940]=!(_0xfcc69b[_0x59b940]=_0x13f603[_0x59b940]));

});

});

},_0x56d3bf=function(_0x584b3e){
return _0x584b3e&&'undefined'!=typeof _0x584b3e['getElementsByTagName']&&_0x584b3e;

},_0x2ef3b8=function(){

},_0x16c314=function(_0x91278e){
for(var _0x109137=0x0,_0x389671=_0x91278e['length'],_0x3fb8cd='';
_0x109137<_0x389671;
_0x109137++)_0x3fb8cd+=_0x91278e[_0x109137]['value'];
return _0x3fb8cd;

},_0x407f25=function(_0x1e4a8e,_0x484c64,_0x1b5499){
var _0x25e137=_0x484c64['dir'],_0x44d154=_0x484c64['next'],_0x28896d=_0x44d154||_0x25e137,_0x5d7833=_0x1b5499&&'parentNode'===_0x28896d,_0x123b36=_0x249667++;
return _0x484c64['first']?function(_0x32b965,_0xc4df4d,_0x1a9be8){
for(;
_0x32b965=_0x32b965[_0x25e137];
)if(0x1===_0x32b965['nodeType']||_0x5d7833)return _0x1e4a8e(_0x32b965,_0xc4df4d,_0x1a9be8);
return!0x1;

}:function(_0xefb612,_0x16923a,_0x4ca47a){
var _0x530eab,_0xa00b8b,_0x44bbed,_0x535a34=[_0x4cc288,_0x123b36];
if(_0x4ca47a)for(;
_0xefb612=_0xefb612[_0x25e137];
){
if((0x1===_0xefb612['nodeType']||_0x5d7833)&&_0x1e4a8e(_0xefb612,_0x16923a,_0x4ca47a))return!0x0;

}else{
for(;
_0xefb612=_0xefb612[_0x25e137];
)if(0x1===_0xefb612['nodeType']||_0x5d7833){
if(_0x44bbed=_0xefb612[_0x368fbf]||(_0xefb612[_0x368fbf]={

}),_0xa00b8b=_0x44bbed[_0xefb612['uniqueID']]||(_0x44bbed[_0xefb612['uniqueID']]={

}),_0x44d154&&_0x44d154===_0xefb612['nodeName']['toLowerCase']())_0xefb612=_0xefb612[_0x25e137]||_0xefb612;
else{
if((_0x530eab=_0xa00b8b[_0x28896d])&&_0x530eab[0x0]===_0x4cc288&&_0x530eab[0x1]===_0x123b36)return _0x535a34[0x2]=_0x530eab[0x2];
if(_0xa00b8b[_0x28896d]=_0x535a34,_0x535a34[0x2]=_0x1e4a8e(_0xefb612,_0x16923a,_0x4ca47a))return!0x0;

}
}
}return!0x1;

};

},_0x4c6470=function(_0x30c5c){
return 0x1<_0x30c5c['length']?function(_0x15056c,_0x36ee15,_0xa909c8){
for(var _0x17f9bd=_0x30c5c['length'];
_0x17f9bd--;
)if(!_0x30c5c[_0x17f9bd](_0x15056c,_0x36ee15,_0xa909c8))return!0x1;
return!0x0;

}:_0x30c5c[0x0];

},_0x1c6438=function(_0x1f3154,_0x2525b2,_0x43e489,_0x268303,_0x24ca8f){
for(var _0x4bd7aa,_0x4e182b=[],_0x23ff4a=0x0,_0x2a0046=_0x1f3154['length'],_0x4a46d7=null!=_0x2525b2;
_0x23ff4a<_0x2a0046;
_0x23ff4a++)(_0x4bd7aa=_0x1f3154[_0x23ff4a])&&(_0x43e489&&!_0x43e489(_0x4bd7aa,_0x268303,_0x24ca8f)||(_0x4e182b['push'](_0x4bd7aa),_0x4a46d7&&_0x2525b2['push'](_0x23ff4a)));
return _0x4e182b;

},_0x2b2403=function(_0x27c633,_0x348e51,_0x589880,_0x311eb5,_0x117e82,_0x1cb169){
return _0x311eb5&&!_0x311eb5[_0x368fbf]&&(_0x311eb5=_0x2b2403(_0x311eb5)),_0x117e82&&!_0x117e82[_0x368fbf]&&(_0x117e82=_0x2b2403(_0x117e82,_0x1cb169)),_0x3f7a65(function(_0x34d5c9,_0x3cf069,_0x3aa743,_0x30c807){
var _0xe4b01d,_0x2ab093,_0x40a174=[],_0x10e31d=[],_0x2eedbc=_0x3cf069['length'],_0x2f200a;
if(!(_0x2f200a=_0x34d5c9)){
_0x2f200a=_0x348e51||'*';
for(var _0x19aa27=_0x3aa743['nodeType']?[_0x3aa743]:_0x3aa743,_0x11838e=[],_0x282670=0x0,_0x487160=_0x19aa27['length'];
_0x282670<_0x487160;
_0x282670++)_0x36ec27(_0x2f200a,_0x19aa27[_0x282670],_0x11838e);
_0x2f200a=_0x11838e;

}_0x2f200a=!_0x27c633||!_0x34d5c9&&_0x348e51?_0x2f200a:_0x1c6438(_0x2f200a,_0x40a174,_0x27c633,_0x3aa743,_0x30c807),_0x19aa27=_0x589880?_0x117e82||(_0x34d5c9?_0x27c633:_0x2eedbc||_0x311eb5)?[]:_0x3cf069:_0x2f200a;
if(_0x589880&&_0x589880(_0x2f200a,_0x19aa27,_0x3aa743,_0x30c807),_0x311eb5){
_0xe4b01d=_0x1c6438(_0x19aa27,_0x10e31d),_0x311eb5(_0xe4b01d,[],_0x3aa743,_0x30c807);
for(_0x3aa743=_0xe4b01d['length'];
_0x3aa743--;
)(_0x2ab093=_0xe4b01d[_0x3aa743])&&(_0x19aa27[_0x10e31d[_0x3aa743]]=!(_0x2f200a[_0x10e31d[_0x3aa743]]=_0x2ab093));

}if(_0x34d5c9){
if(_0x117e82||_0x27c633){
if(_0x117e82){
_0xe4b01d=[];
for(_0x3aa743=_0x19aa27['length'];
_0x3aa743--;
)(_0x2ab093=_0x19aa27[_0x3aa743])&&_0xe4b01d['push'](_0x2f200a[_0x3aa743]=_0x2ab093);
_0x117e82(null,_0x19aa27=[],_0xe4b01d,_0x30c807);

}for(_0x3aa743=_0x19aa27['length'];
_0x3aa743--;
)(_0x2ab093=_0x19aa27[_0x3aa743])&&-0x1<(_0xe4b01d=_0x117e82?_0x2a5ff2(_0x34d5c9,_0x2ab093):_0x40a174[_0x3aa743])&&(_0x34d5c9[_0xe4b01d]=!(_0x3cf069[_0xe4b01d]=_0x2ab093));

}
}else _0x19aa27=_0x1c6438(_0x19aa27===_0x3cf069?_0x19aa27['splice'](_0x2eedbc,_0x19aa27['length']):_0x19aa27),_0x117e82?_0x117e82(null,_0x3cf069,_0x19aa27,_0x30c807):_0x4a0fa4['apply'](_0x3cf069,_0x19aa27);

});

},_0x516694=function(_0xbb4ab2){
var _0x594a8e,_0x3293d1,_0x222564,_0x5cb8f8=_0xbb4ab2['length'],_0x4a0852=_0x19be5f['relative'][_0xbb4ab2[0x0]['type']];
_0x3293d1=_0x4a0852||_0x19be5f['relative']['\x20'];
for(var _0x32f104=_0x4a0852?0x1:0x0,_0x47d0b6=_0x407f25(function(_0x35c5d4){
return _0x35c5d4===_0x594a8e;

},_0x3293d1,!0x0),_0x955348=_0x407f25(function(_0x44735d){
return-0x1<_0x2a5ff2(_0x594a8e,_0x44735d);

},_0x3293d1,!0x0),_0x52d0c3=[function(_0x4ad3ba,_0x58d608,_0x32b484){
return _0x4ad3ba=!_0x4a0852&&(_0x32b484||_0x58d608!==_0x17aef0)||((_0x594a8e=_0x58d608)['nodeType']?_0x47d0b6(_0x4ad3ba,_0x58d608,_0x32b484):_0x955348(_0x4ad3ba,_0x58d608,_0x32b484)),(_0x594a8e=null,_0x4ad3ba);

}];
_0x32f104<_0x5cb8f8;
_0x32f104++)if(_0x3293d1=_0x19be5f['relative'][_0xbb4ab2[_0x32f104]['type']])_0x52d0c3=[_0x407f25(_0x4c6470(_0x52d0c3),_0x3293d1)];
else{
if(_0x3293d1=_0x19be5f['filter'][_0xbb4ab2[_0x32f104]['type']]['apply'](null,_0xbb4ab2[_0x32f104]['matches']),_0x3293d1[_0x368fbf]){
for(_0x222564=++_0x32f104;
_0x222564<_0x5cb8f8&&!_0x19be5f['relative'][_0xbb4ab2[_0x222564]['type']];
_0x222564++);
return _0x2b2403(0x1<_0x32f104&&_0x4c6470(_0x52d0c3),0x1<_0x32f104&&_0x16c314(_0xbb4ab2['slice'](0x0,_0x32f104-0x1)['concat']({
'value':'\x20'===_0xbb4ab2[_0x32f104-0x2]['type']?'*':''
}))['replace'](_0x497dae,'$1'),_0x3293d1,_0x32f104<_0x222564&&_0x516694(_0xbb4ab2['slice'](_0x32f104,_0x222564)),_0x222564<_0x5cb8f8&&_0x516694(_0xbb4ab2=_0xbb4ab2['slice'](_0x222564)),_0x222564<_0x5cb8f8&&_0x16c314(_0xbb4ab2));

}_0x52d0c3['push'](_0x3293d1);

}return _0x4c6470(_0x52d0c3);

},_0x3d9ec6,_0x335bfb,_0x19be5f,_0x13f163,_0x13ac71,_0x3437f3,_0x464d80,_0x25a225,_0x17aef0,_0x2c39a2,_0x4546f1,_0x2c2ac1,_0x56f783,_0x1da376,_0x5c8490,_0x20fb65,_0x31265c,_0x63398,_0x1ab37d,_0x368fbf='sizzle'+0x1*new Date(),_0x50f86b=_0x5a56ab['document'],_0x4cc288=0x0,_0x249667=0x0,_0x3ff452=_0x2a6c19(),_0x40dc87=_0x2a6c19(),_0x464269=_0x2a6c19(),_0x5a8bde=function(_0x5494bf,_0x1ec56b){
return _0x5494bf===_0x1ec56b&&(_0x4546f1=!0x0),0x0;

},_0x589e8b={

}['hasOwnProperty'],_0x333816=[],_0x4a73cc=_0x333816['pop'],_0x1f7be0=_0x333816['push'],_0x4a0fa4=_0x333816['push'],_0x22777e=_0x333816['slice'],_0x2a5ff2=function(_0x23fce6,_0x1ecf85){
for(var _0x4c8278=0x0,_0xa8cf92=_0x23fce6['length'];
_0x4c8278<_0xa8cf92;
_0x4c8278++)if(_0x23fce6[_0x4c8278]===_0x1ecf85)return _0x4c8278;
return-0x1;

},_0xf821f=/[\x20\t\r\n\f]+/g,_0x497dae=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x334714=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x2e45df=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x433839=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x552f82=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x39be03=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x41b5b9={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x4d003b=/^(?:input|select|textarea|button)$/i,_0x45c211=/^h\d$/i,_0x3c49a3=/^[^{
]+\{
\s*\[native \w/,_0x20f08f=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x543b8b=/[+~]/,_0x2b2407=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x40f4d0=function(_0x1e7d42,_0x14c3e8,_0x26884c){
return _0x1e7d42='0x'+_0x14c3e8-0x10000,_0x1e7d42!==_0x1e7d42||_0x26884c?_0x14c3e8:0x0>_0x1e7d42?String['fromCharCode'](_0x1e7d42+0x10000):String['fromCharCode'](_0x1e7d42>>0xa|0xd800,0x3ff&_0x1e7d42|0xdc00);

},_0x852816=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x20b1b7=function(_0xe4450,_0x405aae){
return _0x405aae?'\x00'===_0xe4450?'�':_0xe4450['slice'](0x0,-0x1)+'\x5c'+_0xe4450['charCodeAt'](_0xe4450['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0xe4450;

},_0x1774ab=function(){
_0x2c2ac1();

},_0x2a512e=_0x407f25(function(_0x229144){
return!0x0===_0x229144['disabled']&&('form'in _0x229144||'label'in _0x229144);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x4a0fa4['apply'](_0x333816=_0x22777e['call'](_0x50f86b['childNodes']),_0x50f86b['childNodes']),_0x333816[_0x50f86b['childNodes']['length']]['nodeType'];

}catch(_0x174a24){
_0x4a0fa4={
'apply':_0x333816['length']?function(_0x31d8a0,_0x19cdbc){
_0x1f7be0['apply'](_0x31d8a0,_0x22777e['call'](_0x19cdbc));

}:function(_0x4036ae,_0x1b353a){
for(var _0x54847b=_0x4036ae['length'],_0x550388=0x0;
_0x4036ae[_0x54847b++]=_0x1b353a[_0x550388++];
);
_0x4036ae['length']=_0x54847b-0x1;

}
};

}_0x335bfb=_0x36ec27['support']={

},_0x13ac71=_0x36ec27['isXML']=function(_0x5af3b9){
return _0x5af3b9=_0x5af3b9&&(_0x5af3b9['ownerDocument']||_0x5af3b9)['documentElement'],!!_0x5af3b9&&'HTML'!==_0x5af3b9['nodeName'];

},_0x2c2ac1=_0x36ec27['setDocument']=function(_0x3ed465){
var _0x14f3d9,_0x98d458;
return _0x3ed465=_0x3ed465?_0x3ed465['ownerDocument']||_0x3ed465:_0x50f86b,_0x3ed465!==_0x56f783&&0x9===_0x3ed465['nodeType']&&_0x3ed465['documentElement']?(_0x56f783=_0x3ed465,_0x1da376=_0x56f783['documentElement'],_0x5c8490=!_0x13ac71(_0x56f783),_0x50f86b!==_0x56f783&&(_0x98d458=_0x56f783['defaultView'])&&_0x98d458['top']!==_0x98d458&&(_0x98d458['addEventListener']?_0x98d458['addEventListener']('unload',_0x1774ab,!0x1):_0x98d458['attachEvent']&&_0x98d458['attachEvent']('onunload',_0x1774ab)),_0x335bfb['attributes']=_0x5eb840(function(_0x5dbebc){
return _0x5dbebc['className']='i',!_0x5dbebc['getAttribute']('className');

}),_0x335bfb['getElementsByTagName']=_0x5eb840(function(_0x52dba3){
return _0x52dba3['appendChild'](_0x56f783['createComment']('')),!_0x52dba3['getElementsByTagName']('*')['length'];

}),_0x335bfb['getElementsByClassName']=_0x3c49a3['test'](_0x56f783['getElementsByClassName']),_0x335bfb['getById']=_0x5eb840(function(_0x5d373c){
return _0x1da376['appendChild'](_0x5d373c)['id']=_0x368fbf,!_0x56f783['getElementsByName']||!_0x56f783['getElementsByName'](_0x368fbf)['length'];

}),_0x335bfb['getById']?(_0x19be5f['filter']['ID']=function(_0x25eae4){
var _0x5765d7=_0x25eae4['replace'](_0x2b2407,_0x40f4d0);
return function(_0x12a537){
return _0x12a537['getAttribute']('id')===_0x5765d7;

};

},_0x19be5f['find']['ID']=function(_0x46558d,_0x2a1956){
if('undefined'!=typeof _0x2a1956['getElementById']&&_0x5c8490){
var _0x1910b6=_0x2a1956['getElementById'](_0x46558d);
return _0x1910b6?[_0x1910b6]:[];

}
}):(_0x19be5f['filter']['ID']=function(_0x28e69d){
var _0x197211=_0x28e69d['replace'](_0x2b2407,_0x40f4d0);
return function(_0x2ec431){
return(_0x2ec431='undefined'!=typeof _0x2ec431['getAttributeNode']&&_0x2ec431['getAttributeNode']('id'))&&_0x2ec431['value']===_0x197211;

};

},_0x19be5f['find']['ID']=function(_0xccaf13,_0x5d205c){
if('undefined'!=typeof _0x5d205c['getElementById']&&_0x5c8490){
var _0x178a53,_0x4eb1c4,_0x590380,_0x2d34fd=_0x5d205c['getElementById'](_0xccaf13);
if(_0x2d34fd){
if(_0x178a53=_0x2d34fd['getAttributeNode']('id'),_0x178a53&&_0x178a53['value']===_0xccaf13)return[_0x2d34fd];
_0x590380=_0x5d205c['getElementsByName'](_0xccaf13);
for(_0x4eb1c4=0x0;
_0x2d34fd=_0x590380[_0x4eb1c4++];
)if(_0x178a53=_0x2d34fd['getAttributeNode']('id'),_0x178a53&&_0x178a53['value']===_0xccaf13)return[_0x2d34fd];

}return[];

}
}),_0x19be5f['find']['TAG']=_0x335bfb['getElementsByTagName']?function(_0x216b5b,_0x53b714){
return'undefined'!=typeof _0x53b714['getElementsByTagName']?_0x53b714['getElementsByTagName'](_0x216b5b):_0x335bfb['qsa']?_0x53b714['querySelectorAll'](_0x216b5b):void 0x0;

}:function(_0x5c1c8e,_0x3c0caf){
var _0x3e376c,_0x447662=[],_0x324f25=0x0,_0x12a68c=_0x3c0caf['getElementsByTagName'](_0x5c1c8e);
if('*'===_0x5c1c8e){
for(;
_0x3e376c=_0x12a68c[_0x324f25++];
)0x1===_0x3e376c['nodeType']&&_0x447662['push'](_0x3e376c);
return _0x447662;

}return _0x12a68c;

},_0x19be5f['find']['CLASS']=_0x335bfb['getElementsByClassName']&&function(_0x858583,_0x48b695){
if('undefined'!=typeof _0x48b695['getElementsByClassName']&&_0x5c8490)return _0x48b695['getElementsByClassName'](_0x858583);

},_0x31265c=[],_0x20fb65=[],(_0x335bfb['qsa']=_0x3c49a3['test'](_0x56f783['querySelectorAll']))&&(_0x5eb840(function(_0x875c7c){
_0x1da376['appendChild'](_0x875c7c)['innerHTML']='<a\x20id=\x27'+_0x368fbf+'\x27></a><select\x20id=\x27'+_0x368fbf+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x875c7c['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x20fb65['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x875c7c['querySelectorAll']('[selected]')['length']||_0x20fb65['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x875c7c['querySelectorAll']('[id~='+_0x368fbf+'-]')['length']||_0x20fb65['push']('~='),_0x875c7c['querySelectorAll'](':checked')['length']||_0x20fb65['push'](':checked'),_0x875c7c['querySelectorAll']('a#'+_0x368fbf+'+*')['length']||_0x20fb65['push']('.#.+[+~]');

}),_0x5eb840(function(_0x2bc3ba){
_0x2bc3ba['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0xc7f8bd=_0x56f783['createElement']('input');
_0xc7f8bd['setAttribute']('type','hidden'),_0x2bc3ba['appendChild'](_0xc7f8bd)['setAttribute']('name','D'),_0x2bc3ba['querySelectorAll']('[name=d]')['length']&&_0x20fb65['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x2bc3ba['querySelectorAll'](':enabled')['length']&&_0x20fb65['push'](':enabled',':disabled'),_0x1da376['appendChild'](_0x2bc3ba)['disabled']=!0x0,0x2!==_0x2bc3ba['querySelectorAll'](':disabled')['length']&&_0x20fb65['push'](':enabled',':disabled'),_0x2bc3ba['querySelectorAll']('*,:x'),_0x20fb65['push'](',.*:');

})),(_0x335bfb['matchesSelector']=_0x3c49a3['test'](_0x63398=_0x1da376['matches']||_0x1da376['webkitMatchesSelector']||_0x1da376['mozMatchesSelector']||_0x1da376['oMatchesSelector']||_0x1da376['msMatchesSelector']))&&_0x5eb840(function(_0x38ac1a){
_0x335bfb['disconnectedMatch']=_0x63398['call'](_0x38ac1a,'*'),_0x63398['call'](_0x38ac1a,'[s!=\x27\x27]:x'),_0x31265c['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x20fb65=_0x20fb65['length']&&RegExp(_0x20fb65['join']('|')),_0x31265c=_0x31265c['length']&&RegExp(_0x31265c['join']('|')),_0x14f3d9=_0x3c49a3['test'](_0x1da376['compareDocumentPosition']),_0x1ab37d=_0x14f3d9||_0x3c49a3['test'](_0x1da376['contains'])?function(_0x119a18,_0x47f2c5){
var _0xc75c7a=0x9===_0x119a18['nodeType']?_0x119a18['documentElement']:_0x119a18,_0x283656=_0x47f2c5&&_0x47f2c5['parentNode'];
return _0x119a18===_0x283656||!(!_0x283656||0x1!==_0x283656['nodeType']||!(_0xc75c7a['contains']?_0xc75c7a['contains'](_0x283656):_0x119a18['compareDocumentPosition']&&0x10&_0x119a18['compareDocumentPosition'](_0x283656)));

}:function(_0x4951da,_0x20feb1){
if(_0x20feb1){
for(;
_0x20feb1=_0x20feb1['parentNode'];
)if(_0x20feb1===_0x4951da)return!0x0;

}return!0x1;

},_0x5a8bde=_0x14f3d9?function(_0x394e9f,_0x77cd66){
if(_0x394e9f===_0x77cd66)return _0x4546f1=!0x0,0x0;
var _0x12d6b4=!_0x394e9f['compareDocumentPosition']-!_0x77cd66['compareDocumentPosition'];
return _0x12d6b4?_0x12d6b4:(_0x12d6b4=(_0x394e9f['ownerDocument']||_0x394e9f)===(_0x77cd66['ownerDocument']||_0x77cd66)?_0x394e9f['compareDocumentPosition'](_0x77cd66):0x1,0x1&_0x12d6b4||!_0x335bfb['sortDetached']&&_0x77cd66['compareDocumentPosition'](_0x394e9f)===_0x12d6b4?_0x394e9f===_0x56f783||_0x394e9f['ownerDocument']===_0x50f86b&&_0x1ab37d(_0x50f86b,_0x394e9f)?-0x1:_0x77cd66===_0x56f783||_0x77cd66['ownerDocument']===_0x50f86b&&_0x1ab37d(_0x50f86b,_0x77cd66)?0x1:_0x2c39a2?_0x2a5ff2(_0x2c39a2,_0x394e9f)-_0x2a5ff2(_0x2c39a2,_0x77cd66):0x0:0x4&_0x12d6b4?-0x1:0x1);

}:function(_0x23be22,_0x38260f){
if(_0x23be22===_0x38260f)return _0x4546f1=!0x0,0x0;
var _0x5b1ff2,_0x5a903e=0x0;
_0x5b1ff2=_0x23be22['parentNode'];
var _0x16108c=_0x38260f['parentNode'],_0xae3a06=[_0x23be22],_0x429fdf=[_0x38260f];
if(!_0x5b1ff2||!_0x16108c)return _0x23be22===_0x56f783?-0x1:_0x38260f===_0x56f783?0x1:_0x5b1ff2?-0x1:_0x16108c?0x1:_0x2c39a2?_0x2a5ff2(_0x2c39a2,_0x23be22)-_0x2a5ff2(_0x2c39a2,_0x38260f):0x0;
if(_0x5b1ff2===_0x16108c)return _0x246ca1(_0x23be22,_0x38260f);
for(_0x5b1ff2=_0x23be22;
_0x5b1ff2=_0x5b1ff2['parentNode'];
)_0xae3a06['unshift'](_0x5b1ff2);
for(_0x5b1ff2=_0x38260f;
_0x5b1ff2=_0x5b1ff2['parentNode'];
)_0x429fdf['unshift'](_0x5b1ff2);
for(;
_0xae3a06[_0x5a903e]===_0x429fdf[_0x5a903e];
)_0x5a903e++;
return _0x5a903e?_0x246ca1(_0xae3a06[_0x5a903e],_0x429fdf[_0x5a903e]):_0xae3a06[_0x5a903e]===_0x50f86b?-0x1:_0x429fdf[_0x5a903e]===_0x50f86b?0x1:0x0;

},_0x56f783):_0x56f783;

},_0x36ec27['matches']=function(_0x1b8a90,_0x320f35){
return _0x36ec27(_0x1b8a90,null,null,_0x320f35);

},_0x36ec27['matchesSelector']=function(_0x43af20,_0x2057c6){
if((_0x43af20['ownerDocument']||_0x43af20)!==_0x56f783&&_0x2c2ac1(_0x43af20),_0x2057c6=_0x2057c6['replace'](_0x433839,'=\x27$1\x27]'),_0x335bfb['matchesSelector']&&_0x5c8490&&!_0x464269[_0x2057c6+'\x20']&&(!_0x31265c||!_0x31265c['test'](_0x2057c6))&&(!_0x20fb65||!_0x20fb65['test'](_0x2057c6)))try{
var _0x4a5d18=_0x63398['call'](_0x43af20,_0x2057c6);
if(_0x4a5d18||_0x335bfb['disconnectedMatch']||_0x43af20['document']&&0xb!==_0x43af20['document']['nodeType'])return _0x4a5d18;

}catch(_0x150673){

}return 0x0<_0x36ec27(_0x2057c6,_0x56f783,null,[_0x43af20])['length'];

},_0x36ec27['contains']=function(_0x47f072,_0x176622){
return(_0x47f072['ownerDocument']||_0x47f072)!==_0x56f783&&_0x2c2ac1(_0x47f072),_0x1ab37d(_0x47f072,_0x176622);

},_0x36ec27['attr']=function(_0x41e24c,_0x448226){
(_0x41e24c['ownerDocument']||_0x41e24c)!==_0x56f783&&_0x2c2ac1(_0x41e24c);
var _0x1aef90=_0x19be5f['attrHandle'][_0x448226['toLowerCase']()],_0x1aef90=_0x1aef90&&_0x589e8b['call'](_0x19be5f['attrHandle'],_0x448226['toLowerCase']())?_0x1aef90(_0x41e24c,_0x448226,!_0x5c8490):void 0x0;
return void 0x0!==_0x1aef90?_0x1aef90:_0x335bfb['attributes']||!_0x5c8490?_0x41e24c['getAttribute'](_0x448226):(_0x1aef90=_0x41e24c['getAttributeNode'](_0x448226))&&_0x1aef90['specified']?_0x1aef90['value']:null;

},_0x36ec27['escape']=function(_0x3eaccb){
return(_0x3eaccb+'')['replace'](_0x852816,_0x20b1b7);

},_0x36ec27['error']=function(_0x5ee138){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5ee138);

},_0x36ec27['uniqueSort']=function(_0x332772){
var _0x119e9d,_0x558976=[],_0xf62fcf=0x0,_0x49eb95=0x0;
if(_0x4546f1=!_0x335bfb['detectDuplicates'],_0x2c39a2=!_0x335bfb['sortStable']&&_0x332772['slice'](0x0),_0x332772['sort'](_0x5a8bde),_0x4546f1){
for(;
_0x119e9d=_0x332772[_0x49eb95++];
)_0x119e9d===_0x332772[_0x49eb95]&&(_0xf62fcf=_0x558976['push'](_0x49eb95));
for(;
_0xf62fcf--;
)_0x332772['splice'](_0x558976[_0xf62fcf],0x1);

}return _0x2c39a2=null,_0x332772;

},_0x13f163=_0x36ec27['getText']=function(_0x4a0786){
var _0x474a8b,_0x3357eb='',_0x469470=0x0;
if(_0x474a8b=_0x4a0786['nodeType']){
if(0x1===_0x474a8b||0x9===_0x474a8b||0xb===_0x474a8b){
if('string'==typeof _0x4a0786['textContent'])return _0x4a0786['textContent'];
for(_0x4a0786=_0x4a0786['firstChild'];
_0x4a0786;
_0x4a0786=_0x4a0786['nextSibling'])_0x3357eb+=_0x13f163(_0x4a0786);

}else{
if(0x3===_0x474a8b||0x4===_0x474a8b)return _0x4a0786['nodeValue'];

}
}else{
for(;
_0x474a8b=_0x4a0786[_0x469470++];
)_0x3357eb+=_0x13f163(_0x474a8b);

}return _0x3357eb;

},_0x19be5f=_0x36ec27['selectors']={
'cacheLength':0x32,'createPseudo':_0x3f7a65,'match':_0x41b5b9,'attrHandle':{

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
'ATTR':function(_0x4bd945){
return _0x4bd945[0x1]=_0x4bd945[0x1]['replace'](_0x2b2407,_0x40f4d0),_0x4bd945[0x3]=(_0x4bd945[0x3]||_0x4bd945[0x4]||_0x4bd945[0x5]||'')['replace'](_0x2b2407,_0x40f4d0),'~='===_0x4bd945[0x2]&&(_0x4bd945[0x3]='\x20'+_0x4bd945[0x3]+'\x20'),_0x4bd945['slice'](0x0,0x4);

},'CHILD':function(_0x4b427f){
return _0x4b427f[0x1]=_0x4b427f[0x1]['toLowerCase'](),'nth'===_0x4b427f[0x1]['slice'](0x0,0x3)?(_0x4b427f[0x3]||_0x36ec27['error'](_0x4b427f[0x0]),_0x4b427f[0x4]=+(_0x4b427f[0x4]?_0x4b427f[0x5]+(_0x4b427f[0x6]||0x1):0x2*('even'===_0x4b427f[0x3]||'odd'===_0x4b427f[0x3])),_0x4b427f[0x5]=+(_0x4b427f[0x7]+_0x4b427f[0x8]||'odd'===_0x4b427f[0x3])):_0x4b427f[0x3]&&_0x36ec27['error'](_0x4b427f[0x0]),_0x4b427f;

},'PSEUDO':function(_0x3bbb99){
var _0x4c47a7,_0x577a2d=!_0x3bbb99[0x6]&&_0x3bbb99[0x2];
return _0x41b5b9['CHILD']['test'](_0x3bbb99[0x0])?null:(_0x3bbb99[0x3]?_0x3bbb99[0x2]=_0x3bbb99[0x4]||_0x3bbb99[0x5]||'':_0x577a2d&&_0x552f82['test'](_0x577a2d)&&(_0x4c47a7=_0x3437f3(_0x577a2d,!0x0))&&(_0x4c47a7=_0x577a2d['indexOf'](')',_0x577a2d['length']-_0x4c47a7)-_0x577a2d['length'])&&(_0x3bbb99[0x0]=_0x3bbb99[0x0]['slice'](0x0,_0x4c47a7),_0x3bbb99[0x2]=_0x577a2d['slice'](0x0,_0x4c47a7)),_0x3bbb99['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0xe806ba){
var _0x1fa1dd=_0xe806ba['replace'](_0x2b2407,_0x40f4d0)['toLowerCase']();
return'*'===_0xe806ba?function(){
return!0x0;

}:function(_0x16e6ed){
return _0x16e6ed['nodeName']&&_0x16e6ed['nodeName']['toLowerCase']()===_0x1fa1dd;

};

},'CLASS':function(_0x266954){
var _0x3254c2=_0x3ff452[_0x266954+'\x20'];
return _0x3254c2||(_0x3254c2=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x266954+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x3ff452(_0x266954,function(_0x29f281){
return _0x3254c2['test']('string'==typeof _0x29f281['className']&&_0x29f281['className']||'undefined'!=typeof _0x29f281['getAttribute']&&_0x29f281['getAttribute']('class')||'');

});

},'ATTR':function(_0x566b51,_0x32ae19,_0xe922c){
return function(_0x238679){
return _0x238679=_0x36ec27['attr'](_0x238679,_0x566b51),null==_0x238679?'!='===_0x32ae19:!_0x32ae19||(_0x238679+='','='===_0x32ae19?_0x238679===_0xe922c:'!='===_0x32ae19?_0x238679!==_0xe922c:'^='===_0x32ae19?_0xe922c&&0x0===_0x238679['indexOf'](_0xe922c):'*='===_0x32ae19?_0xe922c&&-0x1<_0x238679['indexOf'](_0xe922c):'$='===_0x32ae19?_0xe922c&&_0x238679['slice'](-_0xe922c['length'])===_0xe922c:'~='===_0x32ae19?-0x1<('\x20'+_0x238679['replace'](_0xf821f,'\x20')+'\x20')['indexOf'](_0xe922c):'|='===_0x32ae19&&(_0x238679===_0xe922c||_0x238679['slice'](0x0,_0xe922c['length']+0x1)===_0xe922c+'-'));

};

},'CHILD':function(_0x3b446b,_0xd658cb,_0x1ca513,_0xe75fc9,_0x235628){
var _0x6f716e='nth'!==_0x3b446b['slice'](0x0,0x3),_0x59f972='last'!==_0x3b446b['slice'](-0x4),_0xc8c8bd='of-type'===_0xd658cb;
return 0x1===_0xe75fc9&&0x0===_0x235628?function(_0x465261){
return!!_0x465261['parentNode'];

}:function(_0xdce3d2,_0x403bf2,_0x5e9919){
var _0x3c07b0,_0x1fd0c9,_0x3ad6a6,_0x4acf3c,_0x19335d,_0x2e8344;
_0x403bf2=_0x6f716e!==_0x59f972?'nextSibling':'previousSibling';
var _0x57baa0=_0xdce3d2['parentNode'],_0x35e402=_0xc8c8bd&&_0xdce3d2['nodeName']['toLowerCase']();
_0x5e9919=!_0x5e9919&&!_0xc8c8bd;
var _0x293cb0=!0x1;
if(_0x57baa0){
if(_0x6f716e){
for(;
_0x403bf2;
){
for(_0x4acf3c=_0xdce3d2;
_0x4acf3c=_0x4acf3c[_0x403bf2];
)if(_0xc8c8bd?_0x4acf3c['nodeName']['toLowerCase']()===_0x35e402:0x1===_0x4acf3c['nodeType'])return!0x1;
_0x2e8344=_0x403bf2='only'===_0x3b446b&&!_0x2e8344&&'nextSibling';

}return!0x0;

}if(_0x2e8344=[_0x59f972?_0x57baa0['firstChild']:_0x57baa0['lastChild']],_0x59f972&&_0x5e9919){
_0x4acf3c=_0x57baa0,_0x3ad6a6=_0x4acf3c[_0x368fbf]||(_0x4acf3c[_0x368fbf]={

}),_0x1fd0c9=_0x3ad6a6[_0x4acf3c['uniqueID']]||(_0x3ad6a6[_0x4acf3c['uniqueID']]={

}),_0x3c07b0=_0x1fd0c9[_0x3b446b]||[],_0x293cb0=(_0x19335d=_0x3c07b0[0x0]===_0x4cc288&&_0x3c07b0[0x1])&&_0x3c07b0[0x2];
for(_0x4acf3c=_0x19335d&&_0x57baa0['childNodes'][_0x19335d];
_0x4acf3c=++_0x19335d&&_0x4acf3c&&_0x4acf3c[_0x403bf2]||(_0x293cb0=_0x19335d=0x0)||_0x2e8344['pop']();
)if(0x1===_0x4acf3c['nodeType']&&++_0x293cb0&&_0x4acf3c===_0xdce3d2){
_0x1fd0c9[_0x3b446b]=[_0x4cc288,_0x19335d,_0x293cb0];
break;

}
}else{
if(_0x5e9919&&(_0x4acf3c=_0xdce3d2,_0x3ad6a6=_0x4acf3c[_0x368fbf]||(_0x4acf3c[_0x368fbf]={

}),_0x1fd0c9=_0x3ad6a6[_0x4acf3c['uniqueID']]||(_0x3ad6a6[_0x4acf3c['uniqueID']]={

}),_0x3c07b0=_0x1fd0c9[_0x3b446b]||[],_0x19335d=_0x3c07b0[0x0]===_0x4cc288&&_0x3c07b0[0x1],_0x293cb0=_0x19335d),!0x1===_0x293cb0){
for(;
(_0x4acf3c=++_0x19335d&&_0x4acf3c&&_0x4acf3c[_0x403bf2]||(_0x293cb0=_0x19335d=0x0)||_0x2e8344['pop']())&&(!(_0xc8c8bd?_0x4acf3c['nodeName']['toLowerCase']()===_0x35e402:0x1===_0x4acf3c['nodeType'])||!++_0x293cb0||!(_0x5e9919&&(_0x3ad6a6=_0x4acf3c[_0x368fbf]||(_0x4acf3c[_0x368fbf]={

}),_0x1fd0c9=_0x3ad6a6[_0x4acf3c['uniqueID']]||(_0x3ad6a6[_0x4acf3c['uniqueID']]={

}),_0x1fd0c9[_0x3b446b]=[_0x4cc288,_0x293cb0]),_0x4acf3c===_0xdce3d2));
);

}
}return _0x293cb0-=_0x235628,_0x293cb0===_0xe75fc9||0x0===_0x293cb0%_0xe75fc9&&0x0<=_0x293cb0/_0xe75fc9;

}
};

},'PSEUDO':function(_0x35731c,_0x299bf4){
var _0x2e3a94,_0x545ed9=_0x19be5f['pseudos'][_0x35731c]||_0x19be5f['setFilters'][_0x35731c['toLowerCase']()]||_0x36ec27['error']('unsupported\x20pseudo:\x20'+_0x35731c);
return _0x545ed9[_0x368fbf]?_0x545ed9(_0x299bf4):0x1<_0x545ed9['length']?(_0x2e3a94=[_0x35731c,_0x35731c,'',_0x299bf4],_0x19be5f['setFilters']['hasOwnProperty'](_0x35731c['toLowerCase']())?_0x3f7a65(function(_0x414e58,_0x3c2520){
for(var _0x4f798b,_0x3a9c83=_0x545ed9(_0x414e58,_0x299bf4),_0x4d95da=_0x3a9c83['length'];
_0x4d95da--;
)_0x4f798b=_0x2a5ff2(_0x414e58,_0x3a9c83[_0x4d95da]),_0x414e58[_0x4f798b]=!(_0x3c2520[_0x4f798b]=_0x3a9c83[_0x4d95da]);

}):function(_0x533082){
return _0x545ed9(_0x533082,0x0,_0x2e3a94);

}):_0x545ed9;

}
},'pseudos':{
'not':_0x3f7a65(function(_0x1e064a){
var _0x135e1c=[],_0xeaf6f4=[],_0x2d8e79=_0x464d80(_0x1e064a['replace'](_0x497dae,'$1'));
return _0x2d8e79[_0x368fbf]?_0x3f7a65(function(_0x4c6329,_0x3f430d,_0x43e141,_0x1ca02c){
var _0x1e3dea;
_0x43e141=_0x2d8e79(_0x4c6329,null,_0x1ca02c,[]);
for(_0x1ca02c=_0x4c6329['length'];
_0x1ca02c--;
)(_0x1e3dea=_0x43e141[_0x1ca02c])&&(_0x4c6329[_0x1ca02c]=!(_0x3f430d[_0x1ca02c]=_0x1e3dea));

}):function(_0x1818d1,_0x2e1809,_0x1b21a3){
return _0x135e1c[0x0]=_0x1818d1,_0x2d8e79(_0x135e1c,null,_0x1b21a3,_0xeaf6f4),_0x135e1c[0x0]=null,!_0xeaf6f4['pop']();

};

}),'has':_0x3f7a65(function(_0x4cafa8){
return function(_0x3e24a0){
return 0x0<_0x36ec27(_0x4cafa8,_0x3e24a0)['length'];

};

}),'contains':_0x3f7a65(function(_0x3d3c57){
return _0x3d3c57=_0x3d3c57['replace'](_0x2b2407,_0x40f4d0),function(_0x624beb){
return-0x1<(_0x624beb['textContent']||_0x624beb['innerText']||_0x13f163(_0x624beb))['indexOf'](_0x3d3c57);

};

}),'lang':_0x3f7a65(function(_0x20441b){
return _0x39be03['test'](_0x20441b||'')||_0x36ec27['error']('unsupported\x20lang:\x20'+_0x20441b),_0x20441b=_0x20441b['replace'](_0x2b2407,_0x40f4d0)['toLowerCase'](),function(_0x5e3825){
var _0x2472a0;
do if(_0x2472a0=_0x5c8490?_0x5e3825['lang']:_0x5e3825['getAttribute']('xml:lang')||_0x5e3825['getAttribute']('lang'))return _0x2472a0=_0x2472a0['toLowerCase'](),_0x2472a0===_0x20441b||0x0===_0x2472a0['indexOf'](_0x20441b+'-');
while((_0x5e3825=_0x5e3825['parentNode'])&&0x1===_0x5e3825['nodeType']);
return!0x1;

};

}),'target':function(_0x24f2dd){
var _0x5b3c3a=_0x5a56ab['location']&&_0x5a56ab['location']['hash'];
return _0x5b3c3a&&_0x5b3c3a['slice'](0x1)===_0x24f2dd['id'];

},'root':function(_0x42a4cb){
return _0x42a4cb===_0x1da376;

},'focus':function(_0x5c5352){
return _0x5c5352===_0x56f783['activeElement']&&(!_0x56f783['hasFocus']||_0x56f783['hasFocus']())&&!(!_0x5c5352['type']&&!_0x5c5352['href']&&!~_0x5c5352['tabIndex']);

},'enabled':_0x35fa17(!0x1),'disabled':_0x35fa17(!0x0),'checked':function(_0x3466c7){
var _0x20896f=_0x3466c7['nodeName']['toLowerCase']();
return'input'===_0x20896f&&!!_0x3466c7['checked']||'option'===_0x20896f&&!!_0x3466c7['selected'];

},'selected':function(_0x1e2fcc){
return _0x1e2fcc['parentNode']&&_0x1e2fcc['parentNode']['selectedIndex'],!0x0===_0x1e2fcc['selected'];

},'empty':function(_0x4c4e86){
for(_0x4c4e86=_0x4c4e86['firstChild'];
_0x4c4e86;
_0x4c4e86=_0x4c4e86['nextSibling'])if(0x6>_0x4c4e86['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x52246b){
return!_0x19be5f['pseudos']['empty'](_0x52246b);

},'header':function(_0x156bf0){
return _0x45c211['test'](_0x156bf0['nodeName']);

},'input':function(_0x2337ef){
return _0x4d003b['test'](_0x2337ef['nodeName']);

},'button':function(_0x1bd751){
var _0x36716a=_0x1bd751['nodeName']['toLowerCase']();
return'input'===_0x36716a&&'button'===_0x1bd751['type']||'button'===_0x36716a;

},'text':function(_0x43f212){
var _0x3b6666;
return'input'===_0x43f212['nodeName']['toLowerCase']()&&'text'===_0x43f212['type']&&(null==(_0x3b6666=_0x43f212['getAttribute']('type'))||'text'===_0x3b6666['toLowerCase']());

},'first':_0x3e5cc4(function(){
return[0x0];

}),'last':_0x3e5cc4(function(_0x556bec,_0x40d088){
return[_0x40d088-0x1];

}),'eq':_0x3e5cc4(function(_0xf57711,_0xd9eaa4,_0x1d7086){
return[0x0>_0x1d7086?_0x1d7086+_0xd9eaa4:_0x1d7086];

}),'even':_0x3e5cc4(function(_0x533a6c,_0x5e8719){
for(var _0x55865c=0x0;
_0x55865c<_0x5e8719;
_0x55865c+=0x2)_0x533a6c['push'](_0x55865c);
return _0x533a6c;

}),'odd':_0x3e5cc4(function(_0x16b0ff,_0x26b80f){
for(var _0x66909=0x1;
_0x66909<_0x26b80f;
_0x66909+=0x2)_0x16b0ff['push'](_0x66909);
return _0x16b0ff;

}),'lt':_0x3e5cc4(function(_0x3ac377,_0x43097c,_0x2d1b80){
for(_0x43097c=0x0>_0x2d1b80?_0x2d1b80+_0x43097c:_0x2d1b80;
0x0<=--_0x43097c;
)_0x3ac377['push'](_0x43097c);
return _0x3ac377;

}),'gt':_0x3e5cc4(function(_0x2185b9,_0x324755,_0x1cf5ac){
for(_0x1cf5ac=0x0>_0x1cf5ac?_0x1cf5ac+_0x324755:_0x1cf5ac;
++_0x1cf5ac<_0x324755;
)_0x2185b9['push'](_0x1cf5ac);
return _0x2185b9;

})
}
},_0x19be5f['pseudos']['nth']=_0x19be5f['pseudos']['eq'];
for(_0x3d9ec6 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x19be5f['pseudos'][_0x3d9ec6]=_0x320d0d(_0x3d9ec6);
for(_0x3d9ec6 in{
'submit':!0x0,'reset':!0x0
})_0x19be5f['pseudos'][_0x3d9ec6]=_0x15428a(_0x3d9ec6);
_0x2ef3b8['prototype']=_0x19be5f['filters']=_0x19be5f['pseudos'],_0x19be5f['setFilters']=new _0x2ef3b8(),_0x3437f3=_0x36ec27['tokenize']=function(_0x4fd3cb,_0x4d4d45){
var _0x4db87c,_0x21a2fb,_0x1a41ca,_0x198fa9,_0x10ca07,_0x17feb8,_0x421770;
if(_0x10ca07=_0x40dc87[_0x4fd3cb+'\x20'])return _0x4d4d45?0x0:_0x10ca07['slice'](0x0);
_0x10ca07=_0x4fd3cb,_0x17feb8=[];
for(_0x421770=_0x19be5f['preFilter'];
_0x10ca07;
){
_0x4db87c&&!(_0x21a2fb=_0x334714['exec'](_0x10ca07))||(_0x21a2fb&&(_0x10ca07=_0x10ca07['slice'](_0x21a2fb[0x0]['length'])||_0x10ca07),_0x17feb8['push'](_0x1a41ca=[])),_0x4db87c=!0x1,(_0x21a2fb=_0x2e45df['exec'](_0x10ca07))&&(_0x4db87c=_0x21a2fb['shift'](),_0x1a41ca['push']({
'value':_0x4db87c,'type':_0x21a2fb[0x0]['replace'](_0x497dae,'\x20')
}),_0x10ca07=_0x10ca07['slice'](_0x4db87c['length']));
for(_0x198fa9 in _0x19be5f['filter'])!(_0x21a2fb=_0x41b5b9[_0x198fa9]['exec'](_0x10ca07))||_0x421770[_0x198fa9]&&!(_0x21a2fb=_0x421770[_0x198fa9](_0x21a2fb))||(_0x4db87c=_0x21a2fb['shift'](),_0x1a41ca['push']({
'value':_0x4db87c,'type':_0x198fa9,'matches':_0x21a2fb
}),_0x10ca07=_0x10ca07['slice'](_0x4db87c['length']));
if(!_0x4db87c)break;

}return _0x4d4d45?_0x10ca07['length']:_0x10ca07?_0x36ec27['error'](_0x4fd3cb):_0x40dc87(_0x4fd3cb,_0x17feb8)['slice'](0x0);

},_0x1a9f8c=(_0x464d80=_0x36ec27['compile']=function(_0x3e9755,_0x58b7fc){
var _0x452ee3,_0x28b87a=[],_0x38e115=[],_0x40dc5a=_0x464269[_0x3e9755+'\x20'];
if(!_0x40dc5a){
_0x58b7fc||(_0x58b7fc=_0x3437f3(_0x3e9755));
for(_0x452ee3=_0x58b7fc['length'];
_0x452ee3--;
)_0x40dc5a=_0x516694(_0x58b7fc[_0x452ee3]),_0x40dc5a[_0x368fbf]?_0x28b87a['push'](_0x40dc5a):_0x38e115['push'](_0x40dc5a);
_0x452ee3=_0x464269;
var _0x5e9c88=0x0<_0x28b87a['length'],_0x509100=0x0<_0x38e115['length'],_0x40dc5a=function(_0x59c37a,_0xb04468,_0x19c32c,_0x505cdd,_0x589118){
var _0x35cc5f,_0x237e47,_0x211f90,_0x47c4d9=0x0,_0x272a87='0',_0x2b5e07=_0x59c37a&&[],_0x58045a=[],_0x1ec83f=_0x17aef0,_0x20c625=_0x59c37a||_0x509100&&_0x19be5f['find']['TAG']('*',_0x589118),_0x47df93=_0x4cc288+=null==_0x1ec83f?0x1:Math['random']()||0.1,_0x54e05b=_0x20c625['length'];
for(_0x589118&&(_0x17aef0=_0xb04468===_0x56f783||_0xb04468||_0x589118);
_0x272a87!==_0x54e05b&&null!=(_0x35cc5f=_0x20c625[_0x272a87]);
_0x272a87++){
if(_0x509100&&_0x35cc5f){
_0x237e47=0x0;
for(_0xb04468||_0x35cc5f['ownerDocument']===_0x56f783||(_0x2c2ac1(_0x35cc5f),_0x19c32c=!_0x5c8490);
_0x211f90=_0x38e115[_0x237e47++];
)if(_0x211f90(_0x35cc5f,_0xb04468||_0x56f783,_0x19c32c)){
_0x505cdd['push'](_0x35cc5f);
break;

}_0x589118&&(_0x4cc288=_0x47df93);

}_0x5e9c88&&((_0x35cc5f=!_0x211f90&&_0x35cc5f)&&_0x47c4d9--,_0x59c37a&&_0x2b5e07['push'](_0x35cc5f));

}if(_0x47c4d9+=_0x272a87,_0x5e9c88&&_0x272a87!==_0x47c4d9){
for(_0x237e47=0x0;
_0x211f90=_0x28b87a[_0x237e47++];
)_0x211f90(_0x2b5e07,_0x58045a,_0xb04468,_0x19c32c);
if(_0x59c37a){
if(0x0<_0x47c4d9){
for(;
_0x272a87--;
)_0x2b5e07[_0x272a87]||_0x58045a[_0x272a87]||(_0x58045a[_0x272a87]=_0x4a73cc['call'](_0x505cdd));

}_0x58045a=_0x1c6438(_0x58045a);

}_0x4a0fa4['apply'](_0x505cdd,_0x58045a),_0x589118&&!_0x59c37a&&0x0<_0x58045a['length']&&0x1<_0x47c4d9+_0x28b87a['length']&&_0x36ec27['uniqueSort'](_0x505cdd);

}return _0x589118&&(_0x4cc288=_0x47df93,_0x17aef0=_0x1ec83f),_0x2b5e07;

},_0x40dc5a=_0x5e9c88?_0x3f7a65(_0x40dc5a):_0x40dc5a,_0x40dc5a=_0x452ee3(_0x3e9755,_0x40dc5a);
_0x40dc5a['selector']=_0x3e9755;

}return _0x40dc5a;

},_0x25a225=_0x36ec27['select']=function(_0x5ae5f6,_0x4b5431,_0x4b6ae0,_0x12ea3c){
var _0x140cac,_0x163b15,_0x1f4e09,_0x2320aa,_0x403e41,_0x251e60='function'==typeof _0x5ae5f6&&_0x5ae5f6,_0x2d786a=!_0x12ea3c&&_0x3437f3(_0x5ae5f6=_0x251e60['selector']||_0x5ae5f6);
if(_0x4b6ae0=_0x4b6ae0||[],0x1===_0x2d786a['length']){
if(_0x163b15=_0x2d786a[0x0]=_0x2d786a[0x0]['slice'](0x0),0x2<_0x163b15['length']&&'ID'===(_0x1f4e09=_0x163b15[0x0])['type']&&0x9===_0x4b5431['nodeType']&&_0x5c8490&&_0x19be5f['relative'][_0x163b15[0x1]['type']]){
if(_0x4b5431=(_0x19be5f['find']['ID'](_0x1f4e09['matches'][0x0]['replace'](_0x2b2407,_0x40f4d0),_0x4b5431)||[])[0x0],!_0x4b5431)return _0x4b6ae0;
_0x251e60&&(_0x4b5431=_0x4b5431['parentNode']),_0x5ae5f6=_0x5ae5f6['slice'](_0x163b15['shift']()['value']['length']);

}for(_0x140cac=_0x41b5b9['needsContext']['test'](_0x5ae5f6)?0x0:_0x163b15['length'];
_0x140cac--&&!(_0x1f4e09=_0x163b15[_0x140cac],_0x19be5f['relative'][_0x2320aa=_0x1f4e09['type']]);
)if((_0x403e41=_0x19be5f['find'][_0x2320aa])&&(_0x12ea3c=_0x403e41(_0x1f4e09['matches'][0x0]['replace'](_0x2b2407,_0x40f4d0),_0x543b8b['test'](_0x163b15[0x0]['type'])&&_0x56d3bf(_0x4b5431['parentNode'])||_0x4b5431))){
if(_0x163b15['splice'](_0x140cac,0x1),_0x5ae5f6=_0x12ea3c['length']&&_0x16c314(_0x163b15),!_0x5ae5f6)return _0x4a0fa4['apply'](_0x4b6ae0,_0x12ea3c),_0x4b6ae0;
break;

}
}return(_0x251e60||_0x464d80(_0x5ae5f6,_0x2d786a))(_0x12ea3c,_0x4b5431,!_0x5c8490,_0x4b6ae0,!_0x4b5431||_0x543b8b['test'](_0x5ae5f6)&&_0x56d3bf(_0x4b5431['parentNode'])||_0x4b5431),_0x4b6ae0;

},_0x335bfb['sortStable']=_0x368fbf['split']('')['sort'](_0x5a8bde)['join']('')===_0x368fbf,_0x335bfb['detectDuplicates']=!!_0x4546f1,_0x2c2ac1(),_0x335bfb['sortDetached']=_0x5eb840(function(_0x43e8d2){
return 0x1&_0x43e8d2['compareDocumentPosition'](_0x56f783['createElement']('fieldset'));

}),_0x5eb840(function(_0x28aff7){
return _0x28aff7['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x28aff7['firstChild']['getAttribute']('href');

})||_0x54d0ea('type|href|height|width',function(_0x512d4b,_0x38e7a1,_0x38f7dc){
if(!_0x38f7dc)return _0x512d4b['getAttribute'](_0x38e7a1,'type'===_0x38e7a1['toLowerCase']()?0x1:0x2);

}),_0x335bfb['attributes']&&_0x5eb840(function(_0x48c890){
return _0x48c890['innerHTML']='<input/>',_0x48c890['firstChild']['setAttribute']('value',''),''===_0x48c890['firstChild']['getAttribute']('value');

})||_0x54d0ea('value',function(_0x385de6,_0x3dd853,_0xed6555){
if(!_0xed6555&&'input'===_0x385de6['nodeName']['toLowerCase']())return _0x385de6['defaultValue'];

}),_0x5eb840(function(_0x585798){
return null==_0x585798['getAttribute']('disabled');

})||_0x54d0ea('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x395ab3,_0x1a0707,_0x471edc){
var _0x6ce04b;
if(!_0x471edc)return!0x0===_0x395ab3[_0x1a0707]?_0x1a0707['toLowerCase']():(_0x6ce04b=_0x395ab3['getAttributeNode'](_0x1a0707))&&_0x6ce04b['specified']?_0x6ce04b['value']:null;

}),_0x36ec27),_0x48795c['find']=_0x1a9f8c,_0x48795c['expr']=_0x1a9f8c['selectors'],_0x48795c['expr'][':']=_0x48795c['expr']['pseudos'],_0x48795c['uniqueSort']=_0x48795c['unique']=_0x1a9f8c['uniqueSort'],_0x48795c['text']=_0x1a9f8c['getText'],_0x48795c['isXMLDoc']=_0x1a9f8c['isXML'],_0x48795c['contains']=_0x1a9f8c['contains'],_0x48795c['escapeSelector']=_0x1a9f8c['escape'];
var _0xee0151=function(_0x335bef,_0x541334,_0x2a1f92){
for(var _0x2948af=[],_0x2d3595=void 0x0!==_0x2a1f92;
(_0x335bef=_0x335bef[_0x541334])&&0x9!==_0x335bef['nodeType'];
)if(0x1===_0x335bef['nodeType']){
if(_0x2d3595&&_0x48795c(_0x335bef)['is'](_0x2a1f92))break;
_0x2948af['push'](_0x335bef);

}return _0x2948af;

},_0x4f387d=function(_0x1d4244,_0x2f8f49){
for(var _0x33d61e=[];
_0x1d4244;
_0x1d4244=_0x1d4244['nextSibling'])0x1===_0x1d4244['nodeType']&&_0x1d4244!==_0x2f8f49&&_0x33d61e['push'](_0x1d4244);
return _0x33d61e;

},_0x516cf1=_0x48795c['expr']['match']['needsContext'],_0x464e53=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x28a67c=/^.[^:#\[\.,]*$/;
_0x48795c['filter']=function(_0xe5623,_0x20febf,_0x3e3a8d){
var _0x4a5e13=_0x20febf[0x0];
return _0x3e3a8d&&(_0xe5623=':not('+_0xe5623+')'),0x1===_0x20febf['length']&&0x1===_0x4a5e13['nodeType']?_0x48795c['find']['matchesSelector'](_0x4a5e13,_0xe5623)?[_0x4a5e13]:[]:_0x48795c['find']['matches'](_0xe5623,_0x48795c['grep'](_0x20febf,function(_0x598367){
return 0x1===_0x598367['nodeType'];

}));

},_0x48795c['fn']['extend']({
'find':function(_0x5c47f0){
var _0x12ebd,_0x25654a,_0xb67165=this['length'],_0x39ab18=this;
if('string'!=typeof _0x5c47f0)return this['pushStack'](_0x48795c(_0x5c47f0)['filter'](function(){
for(_0x12ebd=0x0;
_0x12ebd<_0xb67165;
_0x12ebd++)if(_0x48795c['contains'](_0x39ab18[_0x12ebd],this))return!0x0;

}));
_0x25654a=this['pushStack']([]);
for(_0x12ebd=0x0;
_0x12ebd<_0xb67165;
_0x12ebd++)_0x48795c['find'](_0x5c47f0,_0x39ab18[_0x12ebd],_0x25654a);
return 0x1<_0xb67165?_0x48795c['uniqueSort'](_0x25654a):_0x25654a;

},'filter':function(_0x525c29){
return this['pushStack'](_0x5c9260(this,_0x525c29||[],!0x1));

},'not':function(_0x5502b7){
return this['pushStack'](_0x5c9260(this,_0x5502b7||[],!0x0));

},'is':function(_0x4ac98d){
return!!_0x5c9260(this,'string'==typeof _0x4ac98d&&_0x516cf1['test'](_0x4ac98d)?_0x48795c(_0x4ac98d):_0x4ac98d||[],!0x1)['length'];

}
});
var _0x572e49,_0x272138=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x48795c['fn']['init']=function(_0x457a52,_0x37dae1,_0x3e6a03){
var _0xe204b2,_0x57920d;
if(!_0x457a52)return this;
if(_0x3e6a03=_0x3e6a03||_0x572e49,'string'==typeof _0x457a52){
if(_0xe204b2='<'===_0x457a52[0x0]&&'>'===_0x457a52[_0x457a52['length']-0x1]&&0x3<=_0x457a52['length']?[null,_0x457a52,null]:_0x272138['exec'](_0x457a52),!_0xe204b2||!_0xe204b2[0x1]&&_0x37dae1)return!_0x37dae1||_0x37dae1['jquery']?(_0x37dae1||_0x3e6a03)['find'](_0x457a52):this['constructor'](_0x37dae1)['find'](_0x457a52);
if(_0xe204b2[0x1]){
if(_0x37dae1=_0x37dae1 instanceof _0x48795c?_0x37dae1[0x0]:_0x37dae1,_0x48795c['merge'](this,_0x48795c['parseHTML'](_0xe204b2[0x1],_0x37dae1&&_0x37dae1['nodeType']?_0x37dae1['ownerDocument']||_0x37dae1:_0x2f5f57,!0x0)),_0x464e53['test'](_0xe204b2[0x1])&&_0x48795c['isPlainObject'](_0x37dae1)){
for(_0xe204b2 in _0x37dae1)_0x48795c['isFunction'](this[_0xe204b2])?this[_0xe204b2](_0x37dae1[_0xe204b2]):this['attr'](_0xe204b2,_0x37dae1[_0xe204b2]);

}return this;

}return _0x57920d=_0x2f5f57['getElementById'](_0xe204b2[0x2]),_0x57920d&&(this[0x0]=_0x57920d,this['length']=0x1),this;

}return _0x457a52['nodeType']?(this[0x0]=_0x457a52,this['length']=0x1,this):_0x48795c['isFunction'](_0x457a52)?void 0x0!==_0x3e6a03['ready']?_0x3e6a03['ready'](_0x457a52):_0x457a52(_0x48795c):_0x48795c['makeArray'](_0x457a52,this);

})['prototype']=_0x48795c['fn'],_0x572e49=_0x48795c(_0x2f5f57);
var _0x4861fa=/^(?:parents|prev(?:Until|All))/,_0x102c37={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x48795c['fn']['extend']({
'has':function(_0x161654){
var _0x21f578=_0x48795c(_0x161654,this),_0x4fc00b=_0x21f578['length'];
return this['filter'](function(){
for(var _0x531ce8=0x0;
_0x531ce8<_0x4fc00b;
_0x531ce8++)if(_0x48795c['contains'](this,_0x21f578[_0x531ce8]))return!0x0;

});

},'closest':function(_0x6357e1,_0x3e7955){
var _0x4662c9,_0x4aa15e=0x0,_0x4ed63f=this['length'],_0x240e13=[],_0x259aa8='string'!=typeof _0x6357e1&&_0x48795c(_0x6357e1);
if(!_0x516cf1['test'](_0x6357e1)){
for(;
_0x4aa15e<_0x4ed63f;
_0x4aa15e++)for(_0x4662c9=this[_0x4aa15e];
_0x4662c9&&_0x4662c9!==_0x3e7955;
_0x4662c9=_0x4662c9['parentNode'])if(0xb>_0x4662c9['nodeType']&&(_0x259aa8?-0x1<_0x259aa8['index'](_0x4662c9):0x1===_0x4662c9['nodeType']&&_0x48795c['find']['matchesSelector'](_0x4662c9,_0x6357e1))){
_0x240e13['push'](_0x4662c9);
break;

}
}return this['pushStack'](0x1<_0x240e13['length']?_0x48795c['uniqueSort'](_0x240e13):_0x240e13);

},'index':function(_0x115b0f){
return _0x115b0f?'string'==typeof _0x115b0f?_0x25efe0['call'](_0x48795c(_0x115b0f),this[0x0]):_0x25efe0['call'](this,_0x115b0f['jquery']?_0x115b0f[0x0]:_0x115b0f):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x99ef0a,_0x1d0ce2){
return this['pushStack'](_0x48795c['uniqueSort'](_0x48795c['merge'](this['get'](),_0x48795c(_0x99ef0a,_0x1d0ce2))));

},'addBack':function(_0x5a961c){
return this['add'](null==_0x5a961c?this['prevObject']:this['prevObject']['filter'](_0x5a961c));

}
}),_0x48795c['each']({
'parent':function(_0x279d6f){
return(_0x279d6f=_0x279d6f['parentNode'])&&0xb!==_0x279d6f['nodeType']?_0x279d6f:null;

},'parents':function(_0x72ef6f){
return _0xee0151(_0x72ef6f,'parentNode');

},'parentsUntil':function(_0x430274,_0x5d1533,_0x4ce02b){
return _0xee0151(_0x430274,'parentNode',_0x4ce02b);

},'next':function(_0x19d03d){
return _0x5c31cb(_0x19d03d,'nextSibling');

},'prev':function(_0x19127f){
return _0x5c31cb(_0x19127f,'previousSibling');

},'nextAll':function(_0x2d658a){
return _0xee0151(_0x2d658a,'nextSibling');

},'prevAll':function(_0x1c2519){
return _0xee0151(_0x1c2519,'previousSibling');

},'nextUntil':function(_0x19a6d5,_0x37752,_0x2acd87){
return _0xee0151(_0x19a6d5,'nextSibling',_0x2acd87);

},'prevUntil':function(_0x371334,_0xf99ebb,_0x24c5b2){
return _0xee0151(_0x371334,'previousSibling',_0x24c5b2);

},'siblings':function(_0x2de42e){
return _0x4f387d((_0x2de42e['parentNode']||{

})['firstChild'],_0x2de42e);

},'children':function(_0x2f58a0){
return _0x4f387d(_0x2f58a0['firstChild']);

},'contents':function(_0x30524f){
return _0x4c24eb(_0x30524f,'iframe')?_0x30524f['contentDocument']:(_0x4c24eb(_0x30524f,'template')&&(_0x30524f=_0x30524f['content']||_0x30524f),_0x48795c['merge']([],_0x30524f['childNodes']));

}
},function(_0x4d6b92,_0x54a716){
_0x48795c['fn'][_0x4d6b92]=function(_0x597e2d,_0x4f20c1){
var _0x5535a3=_0x48795c['map'](this,_0x54a716,_0x597e2d);
return'Until'!==_0x4d6b92['slice'](-0x5)&&(_0x4f20c1=_0x597e2d),_0x4f20c1&&'string'==typeof _0x4f20c1&&(_0x5535a3=_0x48795c['filter'](_0x4f20c1,_0x5535a3)),0x1<this['length']&&(_0x102c37[_0x4d6b92]||_0x48795c['uniqueSort'](_0x5535a3),_0x4861fa['test'](_0x4d6b92)&&_0x5535a3['reverse']()),this['pushStack'](_0x5535a3);

};

});
var _0xe63c11=/[^\x20\t\r\n\f]+/g;
_0x48795c['Callbacks']=function(_0x4b79ca){
var _0x4d071c;
if('string'==typeof _0x4b79ca){
var _0x3edff1={

};
_0x4d071c=(_0x48795c['each'](_0x4b79ca['match'](_0xe63c11)||[],function(_0x33dff6,_0x22eaa9){
_0x3edff1[_0x22eaa9]=!0x0;

}),_0x3edff1);

}else _0x4d071c=_0x48795c['extend']({

},_0x4b79ca);
_0x4b79ca=_0x4d071c;
var _0x9ab232,_0x41cac7,_0x5eb94a,_0x1fb710,_0x14b1cf=[],_0x395163=[],_0x34315b=-0x1,_0x159523=function(){
_0x1fb710=_0x1fb710||_0x4b79ca['once'];
for(_0x5eb94a=_0x9ab232=!0x0;
_0x395163['length'];
_0x34315b=-0x1)for(_0x41cac7=_0x395163['shift']();
++_0x34315b<_0x14b1cf['length'];
)!0x1===_0x14b1cf[_0x34315b]['apply'](_0x41cac7[0x0],_0x41cac7[0x1])&&_0x4b79ca['stopOnFalse']&&(_0x34315b=_0x14b1cf['length'],_0x41cac7=!0x1);
_0x4b79ca['memory']||(_0x41cac7=!0x1),_0x9ab232=!0x1,_0x1fb710&&(_0x14b1cf=_0x41cac7?[]:'');

},_0x5be0e8={
'add':function(){
return _0x14b1cf&&(_0x41cac7&&!_0x9ab232&&(_0x34315b=_0x14b1cf['length']-0x1,_0x395163['push'](_0x41cac7)),function _0x2097fb(_0x1e2d63){
_0x48795c['each'](_0x1e2d63,function(_0x5930f9,_0xbfd72f){
_0x48795c['isFunction'](_0xbfd72f)?_0x4b79ca['unique']&&_0x5be0e8['has'](_0xbfd72f)||_0x14b1cf['push'](_0xbfd72f):_0xbfd72f&&_0xbfd72f['length']&&'string'!==_0x48795c['type'](_0xbfd72f)&&_0x2097fb(_0xbfd72f);

});

}(arguments),_0x41cac7&&!_0x9ab232&&_0x159523()),this;

},'remove':function(){
return _0x48795c['each'](arguments,function(_0x49086e,_0x3cc24c){
for(var _0x27d552;
-0x1<(_0x27d552=_0x48795c['inArray'](_0x3cc24c,_0x14b1cf,_0x27d552));
)_0x14b1cf['splice'](_0x27d552,0x1),_0x27d552<=_0x34315b&&_0x34315b--;

}),this;

},'has':function(_0x378ac9){
return _0x378ac9?-0x1<_0x48795c['inArray'](_0x378ac9,_0x14b1cf):0x0<_0x14b1cf['length'];

},'empty':function(){
return _0x14b1cf&&(_0x14b1cf=[]),this;

},'disable':function(){
return _0x1fb710=_0x395163=[],_0x14b1cf=_0x41cac7='',this;

},'disabled':function(){
return!_0x14b1cf;

},'lock':function(){
return _0x1fb710=_0x395163=[],_0x41cac7||_0x9ab232||(_0x14b1cf=_0x41cac7=''),this;

},'locked':function(){
return!!_0x1fb710;

},'fireWith':function(_0xd7c6fc,_0x495001){
return _0x1fb710||(_0x495001=_0x495001||[],_0x495001=[_0xd7c6fc,_0x495001['slice']?_0x495001['slice']():_0x495001],_0x395163['push'](_0x495001),_0x9ab232||_0x159523()),this;

},'fire':function(){
return _0x5be0e8['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x5eb94a;

}
};
return _0x5be0e8;

},_0x48795c['extend']({
'Deferred':function(_0x4ecfe3){
var _0xd61cd5=[['notify','progress',_0x48795c['Callbacks']('memory'),_0x48795c['Callbacks']('memory'),0x2],['resolve','done',_0x48795c['Callbacks']('once\x20memory'),_0x48795c['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x48795c['Callbacks']('once\x20memory'),_0x48795c['Callbacks']('once\x20memory'),0x1,'rejected']],_0x1a9380='pending',_0x58650e={
'state':function(){
return _0x1a9380;

},'always':function(){
return _0x5c0e97['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x53cd5f){
return _0x58650e['then'](null,_0x53cd5f);

},'pipe':function(){
var _0x2a2e81=arguments;
return _0x48795c['Deferred'](function(_0x4f3e99){
_0x48795c['each'](_0xd61cd5,function(_0x2c30dc,_0x439e57){
var _0xdf9c2d=_0x48795c['isFunction'](_0x2a2e81[_0x439e57[0x4]])&&_0x2a2e81[_0x439e57[0x4]];
_0x5c0e97[_0x439e57[0x1]](function(){
var _0x2fe2d4=_0xdf9c2d&&_0xdf9c2d['apply'](this,arguments);
_0x2fe2d4&&_0x48795c['isFunction'](_0x2fe2d4['promise'])?_0x2fe2d4['promise']()['progress'](_0x4f3e99['notify'])['done'](_0x4f3e99['resolve'])['fail'](_0x4f3e99['reject']):_0x4f3e99[_0x439e57[0x0]+'With'](this,_0xdf9c2d?[_0x2fe2d4]:arguments);

});

}),_0x2a2e81=null;

})['promise']();

},'then':function(_0x2cdce1,_0x546317,_0x494d8a){
function _0x3b4ae4(_0x38dd00,_0x5007ea,_0x389e7f,_0x4bd3db){
return function(){
var _0x219bf0=this,_0x3fee86=arguments,_0x588b05=function(){
var _0x4dad87,_0x3cf2ff;
if(!(_0x38dd00<_0x3308d3)){
if(_0x4dad87=_0x389e7f['apply'](_0x219bf0,_0x3fee86),_0x4dad87===_0x5007ea['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x3cf2ff=_0x4dad87&&('object'==typeof _0x4dad87||'function'==typeof _0x4dad87)&&_0x4dad87['then'],_0x48795c['isFunction'](_0x3cf2ff)?_0x4bd3db?_0x3cf2ff['call'](_0x4dad87,_0x3b4ae4(_0x3308d3,_0x5007ea,_0x141c12,_0x4bd3db),_0x3b4ae4(_0x3308d3,_0x5007ea,_0x36d825,_0x4bd3db)):(_0x3308d3++,_0x3cf2ff['call'](_0x4dad87,_0x3b4ae4(_0x3308d3,_0x5007ea,_0x141c12,_0x4bd3db),_0x3b4ae4(_0x3308d3,_0x5007ea,_0x36d825,_0x4bd3db),_0x3b4ae4(_0x3308d3,_0x5007ea,_0x141c12,_0x5007ea['notifyWith']))):(_0x389e7f!==_0x141c12&&(_0x219bf0=void 0x0,_0x3fee86=[_0x4dad87]),(_0x4bd3db||_0x5007ea['resolveWith'])(_0x219bf0,_0x3fee86));

}
},_0x52a9b7=_0x4bd3db?_0x588b05:function(){
try{
_0x588b05();

}catch(_0x23f2e5){
_0x48795c['Deferred']['exceptionHook']&&_0x48795c['Deferred']['exceptionHook'](_0x23f2e5,_0x52a9b7['stackTrace']),_0x38dd00+0x1>=_0x3308d3&&(_0x389e7f!==_0x36d825&&(_0x219bf0=void 0x0,_0x3fee86=[_0x23f2e5]),_0x5007ea['rejectWith'](_0x219bf0,_0x3fee86));

}
};
_0x38dd00?_0x52a9b7():(_0x48795c['Deferred']['getStackHook']&&(_0x52a9b7['stackTrace']=_0x48795c['Deferred']['getStackHook']()),_0x39534d['setTimeout'](_0x52a9b7));

};

}var _0x3308d3=0x0;
return _0x48795c['Deferred'](function(_0x2ea30e){
_0xd61cd5[0x0][0x3]['add'](_0x3b4ae4(0x0,_0x2ea30e,_0x48795c['isFunction'](_0x494d8a)?_0x494d8a:_0x141c12,_0x2ea30e['notifyWith'])),_0xd61cd5[0x1][0x3]['add'](_0x3b4ae4(0x0,_0x2ea30e,_0x48795c['isFunction'](_0x2cdce1)?_0x2cdce1:_0x141c12)),_0xd61cd5[0x2][0x3]['add'](_0x3b4ae4(0x0,_0x2ea30e,_0x48795c['isFunction'](_0x546317)?_0x546317:_0x36d825));

})['promise']();

},'promise':function(_0x357a01){
return null!=_0x357a01?_0x48795c['extend'](_0x357a01,_0x58650e):_0x58650e;

}
},_0x5c0e97={

};
return _0x48795c['each'](_0xd61cd5,function(_0x4768c7,_0x49a604){
var _0x3ba819=_0x49a604[0x2],_0x5a8a9c=_0x49a604[0x5];
_0x58650e[_0x49a604[0x1]]=_0x3ba819['add'],_0x5a8a9c&&_0x3ba819['add'](function(){
_0x1a9380=_0x5a8a9c;

},_0xd61cd5[0x3-_0x4768c7][0x2]['disable'],_0xd61cd5[0x0][0x2]['lock']),_0x3ba819['add'](_0x49a604[0x3]['fire']),_0x5c0e97[_0x49a604[0x0]]=function(){
return _0x5c0e97[_0x49a604[0x0]+'With'](this===_0x5c0e97?void 0x0:this,arguments),this;

},_0x5c0e97[_0x49a604[0x0]+'With']=_0x3ba819['fireWith'];

}),_0x58650e['promise'](_0x5c0e97),_0x4ecfe3&&_0x4ecfe3['call'](_0x5c0e97,_0x5c0e97),_0x5c0e97;

},'when':function(_0x5e9e71){
var _0xeb6717=arguments['length'],_0x1d586d=_0xeb6717,_0x52291b=Array(_0x1d586d),_0x1a9ac7=_0x1e5af8['call'](arguments),_0x1c9cb1=_0x48795c['Deferred'](),_0x393b33=function(_0x55ee41){
return function(_0x81848b){
_0x52291b[_0x55ee41]=this,_0x1a9ac7[_0x55ee41]=0x1<arguments['length']?_0x1e5af8['call'](arguments):_0x81848b,--_0xeb6717||_0x1c9cb1['resolveWith'](_0x52291b,_0x1a9ac7);

};

};
if(0x1>=_0xeb6717&&(_0x499b06(_0x5e9e71,_0x1c9cb1['done'](_0x393b33(_0x1d586d))['resolve'],_0x1c9cb1['reject'],!_0xeb6717),'pending'===_0x1c9cb1['state']()||_0x48795c['isFunction'](_0x1a9ac7[_0x1d586d]&&_0x1a9ac7[_0x1d586d]['then'])))return _0x1c9cb1['then']();
for(;
_0x1d586d--;
)_0x499b06(_0x1a9ac7[_0x1d586d],_0x393b33(_0x1d586d),_0x1c9cb1['reject']);
return _0x1c9cb1['promise']();

}
});
var _0x263d1b=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x48795c['Deferred']['exceptionHook']=function(_0xc6c468,_0x425bf6){
_0x39534d['console']&&_0x39534d['console']['warn']&&_0xc6c468&&_0x263d1b['test'](_0xc6c468['name'])&&_0x39534d['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0xc6c468['message'],_0xc6c468['stack'],_0x425bf6);

},_0x48795c['readyException']=function(_0x1b9dcb){
_0x39534d['setTimeout'](function(){
throw _0x1b9dcb;

});

};
var _0x2bb365=_0x48795c['Deferred']();
_0x48795c['fn']['ready']=function(_0x31e527){
return _0x2bb365['then'](_0x31e527)['catch'](function(_0x14d757){
_0x48795c['readyException'](_0x14d757);

}),this;

},_0x48795c['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2d3367){
(!0x0===_0x2d3367?--_0x48795c['readyWait']:_0x48795c['isReady'])||(_0x48795c['isReady']=!0x0,!0x0!==_0x2d3367&&0x0<--_0x48795c['readyWait']||_0x2bb365['resolveWith'](_0x2f5f57,[_0x48795c]));

}
}),_0x48795c['ready']['then']=_0x2bb365['then'],'complete'===_0x2f5f57['readyState']||'loading'!==_0x2f5f57['readyState']&&!_0x2f5f57['documentElement']['doScroll']?_0x39534d['setTimeout'](_0x48795c['ready']):(_0x2f5f57['addEventListener']('DOMContentLoaded',_0x5d63e6),_0x39534d['addEventListener']('load',_0x5d63e6));
var _0x8ffa56=function(_0x817c37,_0x184a80,_0x157da4,_0x36ffbf,_0x30688c,_0x2888e3,_0x473b05){
var _0x1610f4=0x0,_0x374686=_0x817c37['length'],_0x464cfc=null==_0x157da4;
if('object'===_0x48795c['type'](_0x157da4)){
for(_0x1610f4 in(_0x30688c=!0x0,_0x157da4))_0x8ffa56(_0x817c37,_0x184a80,_0x1610f4,_0x157da4[_0x1610f4],!0x0,_0x2888e3,_0x473b05);

}else{
if(void 0x0!==_0x36ffbf&&(_0x30688c=!0x0,_0x48795c['isFunction'](_0x36ffbf)||(_0x473b05=!0x0),_0x464cfc&&(_0x473b05?(_0x184a80['call'](_0x817c37,_0x36ffbf),_0x184a80=null):(_0x464cfc=_0x184a80,_0x184a80=function(_0x2391e0,_0x3313e1,_0x2f03cd){
return _0x464cfc['call'](_0x48795c(_0x2391e0),_0x2f03cd);

})),_0x184a80)){
for(;
_0x1610f4<_0x374686;
_0x1610f4++)_0x184a80(_0x817c37[_0x1610f4],_0x157da4,_0x473b05?_0x36ffbf:_0x36ffbf['call'](_0x817c37[_0x1610f4],_0x1610f4,_0x184a80(_0x817c37[_0x1610f4],_0x157da4)));

}
}return _0x30688c?_0x817c37:_0x464cfc?_0x184a80['call'](_0x817c37):_0x374686?_0x184a80(_0x817c37[0x0],_0x157da4):_0x2888e3;

},_0x28d8a3=function(_0x51b6a9){
return 0x1===_0x51b6a9['nodeType']||0x9===_0x51b6a9['nodeType']||!+_0x51b6a9['nodeType'];

};
_0x3e8d28['uid']=0x1,_0x3e8d28['prototype']={
'cache':function(_0x31b3f5){
var _0x1f6ad6=_0x31b3f5[this['expando']];
return _0x1f6ad6||(_0x1f6ad6={

},_0x28d8a3(_0x31b3f5)&&(_0x31b3f5['nodeType']?_0x31b3f5[this['expando']]=_0x1f6ad6:Object['defineProperty'](_0x31b3f5,this['expando'],{
'value':_0x1f6ad6,'configurable':!0x0
}))),_0x1f6ad6;

},'set':function(_0x395521,_0x577294,_0x9ec85a){
var _0x529515;
_0x395521=this['cache'](_0x395521);
if('string'==typeof _0x577294)_0x395521[_0x48795c['camelCase'](_0x577294)]=_0x9ec85a;
else{
for(_0x529515 in _0x577294)_0x395521[_0x48795c['camelCase'](_0x529515)]=_0x577294[_0x529515];

}return _0x395521;

},'get':function(_0x2f023d,_0x38c721){
return void 0x0===_0x38c721?this['cache'](_0x2f023d):_0x2f023d[this['expando']]&&_0x2f023d[this['expando']][_0x48795c['camelCase'](_0x38c721)];

},'access':function(_0x450264,_0x2df6c4,_0x1a0fc7){
return void 0x0===_0x2df6c4||_0x2df6c4&&'string'==typeof _0x2df6c4&&void 0x0===_0x1a0fc7?this['get'](_0x450264,_0x2df6c4):(this['set'](_0x450264,_0x2df6c4,_0x1a0fc7),void 0x0!==_0x1a0fc7?_0x1a0fc7:_0x2df6c4);

},'remove':function(_0x13406d,_0x101728){
var _0x547269,_0x41f69c=_0x13406d[this['expando']];
if(void 0x0!==_0x41f69c){
if(void 0x0!==_0x101728){
Array['isArray'](_0x101728)?_0x101728=_0x101728['map'](_0x48795c['camelCase']):(_0x101728=_0x48795c['camelCase'](_0x101728),_0x101728=_0x101728 in _0x41f69c?[_0x101728]:_0x101728['match'](_0xe63c11)||[]);
for(_0x547269=_0x101728['length'];
_0x547269--;
)delete _0x41f69c[_0x101728[_0x547269]];

}(void 0x0===_0x101728||_0x48795c['isEmptyObject'](_0x41f69c))&&(_0x13406d['nodeType']?_0x13406d[this['expando']]=void 0x0:delete _0x13406d[this['expando']]);

}
},'hasData':function(_0x5e08b1){
return _0x5e08b1=_0x5e08b1[this['expando']],void 0x0!==_0x5e08b1&&!_0x48795c['isEmptyObject'](_0x5e08b1);

}
};
var _0x23b0d5=new _0x3e8d28(),_0x5c1d66=new _0x3e8d28(),_0x4f0833=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x1d5d8c=/[A-Z]/g;
_0x48795c['extend']({
'hasData':function(_0xf432c6){
return _0x5c1d66['hasData'](_0xf432c6)||_0x23b0d5['hasData'](_0xf432c6);

},'data':function(_0x34cbe8,_0x5b64f3,_0x16d31c){
return _0x5c1d66['access'](_0x34cbe8,_0x5b64f3,_0x16d31c);

},'removeData':function(_0x181705,_0x1088ed){
_0x5c1d66['remove'](_0x181705,_0x1088ed);

},'_data':function(_0x55d63b,_0x10657d,_0x2cdb56){
return _0x23b0d5['access'](_0x55d63b,_0x10657d,_0x2cdb56);

},'_removeData':function(_0x476316,_0x203785){
_0x23b0d5['remove'](_0x476316,_0x203785);

}
}),_0x48795c['fn']['extend']({
'data':function(_0x300ea8,_0x413e79){
var _0x3215af,_0x48d465,_0x1a9386,_0x891ce9=this[0x0],_0x2ad2bb=_0x891ce9&&_0x891ce9['attributes'];
if(void 0x0===_0x300ea8){
if(this['length']&&(_0x1a9386=_0x5c1d66['get'](_0x891ce9),0x1===_0x891ce9['nodeType']&&!_0x23b0d5['get'](_0x891ce9,'hasDataAttrs'))){
for(_0x3215af=_0x2ad2bb['length'];
_0x3215af--;
)_0x2ad2bb[_0x3215af]&&(_0x48d465=_0x2ad2bb[_0x3215af]['name'],0x0===_0x48d465['indexOf']('data-')&&(_0x48d465=_0x48795c['camelCase'](_0x48d465['slice'](0x5)),_0xf0e093(_0x891ce9,_0x48d465,_0x1a9386[_0x48d465])));
_0x23b0d5['set'](_0x891ce9,'hasDataAttrs',!0x0);

}return _0x1a9386;

}return'object'==typeof _0x300ea8?this['each'](function(){
_0x5c1d66['set'](this,_0x300ea8);

}):_0x8ffa56(this,function(_0x347c9e){
var _0x2cb88a;
if(_0x891ce9&&void 0x0===_0x347c9e){
if((_0x2cb88a=_0x5c1d66['get'](_0x891ce9,_0x300ea8),void 0x0!==_0x2cb88a)||(_0x2cb88a=_0xf0e093(_0x891ce9,_0x300ea8),void 0x0!==_0x2cb88a))return _0x2cb88a;

}else this['each'](function(){
_0x5c1d66['set'](this,_0x300ea8,_0x347c9e);

});

},null,_0x413e79,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0xf9ad60){
return this['each'](function(){
_0x5c1d66['remove'](this,_0xf9ad60);

});

}
}),_0x48795c['extend']({
'queue':function(_0x17fab8,_0x2bd82a,_0x111cd0){
var _0x19ea87;
if(_0x17fab8)return _0x2bd82a=(_0x2bd82a||'fx')+'queue',_0x19ea87=_0x23b0d5['get'](_0x17fab8,_0x2bd82a),_0x111cd0&&(!_0x19ea87||Array['isArray'](_0x111cd0)?_0x19ea87=_0x23b0d5['access'](_0x17fab8,_0x2bd82a,_0x48795c['makeArray'](_0x111cd0)):_0x19ea87['push'](_0x111cd0)),_0x19ea87||[];

},'dequeue':function(_0x2a77dc,_0x491f83){
_0x491f83=_0x491f83||'fx';
var _0x1a86c1=_0x48795c['queue'](_0x2a77dc,_0x491f83),_0x3c8512=_0x1a86c1['length'],_0x39a124=_0x1a86c1['shift'](),_0x2109b8=_0x48795c['_queueHooks'](_0x2a77dc,_0x491f83),_0x3b302d=function(){
_0x48795c['dequeue'](_0x2a77dc,_0x491f83);

};
'inprogress'===_0x39a124&&(_0x39a124=_0x1a86c1['shift'](),_0x3c8512--),_0x39a124&&('fx'===_0x491f83&&_0x1a86c1['unshift']('inprogress'),delete _0x2109b8['stop'],_0x39a124['call'](_0x2a77dc,_0x3b302d,_0x2109b8)),!_0x3c8512&&_0x2109b8&&_0x2109b8['empty']['fire']();

},'_queueHooks':function(_0x269704,_0x458f6e){
var _0x2d714f=_0x458f6e+'queueHooks';
return _0x23b0d5['get'](_0x269704,_0x2d714f)||_0x23b0d5['access'](_0x269704,_0x2d714f,{
'empty':_0x48795c['Callbacks']('once\x20memory')['add'](function(){
_0x23b0d5['remove'](_0x269704,[_0x458f6e+'queue',_0x2d714f]);

})
});

}
}),_0x48795c['fn']['extend']({
'queue':function(_0x1a461b,_0x4aaaf1){
var _0x5b1b62=0x2;
return'string'!=typeof _0x1a461b&&(_0x4aaaf1=_0x1a461b,_0x1a461b='fx',_0x5b1b62--),arguments['length']<_0x5b1b62?_0x48795c['queue'](this[0x0],_0x1a461b):void 0x0===_0x4aaaf1?this:this['each'](function(){
var _0x89b64e=_0x48795c['queue'](this,_0x1a461b,_0x4aaaf1);
_0x48795c['_queueHooks'](this,_0x1a461b),'fx'===_0x1a461b&&'inprogress'!==_0x89b64e[0x0]&&_0x48795c['dequeue'](this,_0x1a461b);

});

},'dequeue':function(_0x4b6a32){
return this['each'](function(){
_0x48795c['dequeue'](this,_0x4b6a32);

});

},'clearQueue':function(_0x34cc66){
return this['queue'](_0x34cc66||'fx',[]);

},'promise':function(_0x4f5b69,_0x530774){
var _0x20d8a1,_0x46d2ff=0x1,_0x2fc662=_0x48795c['Deferred'](),_0x7ebe97=this,_0x285011=this['length'],_0x4235b6=function(){
--_0x46d2ff||_0x2fc662['resolveWith'](_0x7ebe97,[_0x7ebe97]);

};
'string'!=typeof _0x4f5b69&&(_0x530774=_0x4f5b69,_0x4f5b69=void 0x0);
for(_0x4f5b69=_0x4f5b69||'fx';
_0x285011--;
)(_0x20d8a1=_0x23b0d5['get'](_0x7ebe97[_0x285011],_0x4f5b69+'queueHooks'))&&_0x20d8a1['empty']&&(_0x46d2ff++,_0x20d8a1['empty']['add'](_0x4235b6));
return _0x4235b6(),_0x2fc662['promise'](_0x530774);

}
});
var _0x40f6f0=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x2f6e01=RegExp('^(?:([+-])=|)('+_0x40f6f0+')([a-z%]*)$','i'),_0x4a7c32=['Top','Right','Bottom','Left'],_0x271b65=function(_0x4d2336,_0x5a80d5){
return _0x4d2336=_0x5a80d5||_0x4d2336,'none'===_0x4d2336['style']['display']||''===_0x4d2336['style']['display']&&_0x48795c['contains'](_0x4d2336['ownerDocument'],_0x4d2336)&&'none'===_0x48795c['css'](_0x4d2336,'display');

},_0x32a1ff=function(_0x41211c,_0x39f7c7,_0xf89020,_0x219be2){
var _0x1a5f31,_0x3c4e1c={

};
for(_0x1a5f31 in _0x39f7c7)_0x3c4e1c[_0x1a5f31]=_0x41211c['style'][_0x1a5f31],_0x41211c['style'][_0x1a5f31]=_0x39f7c7[_0x1a5f31];
_0xf89020=_0xf89020['apply'](_0x41211c,_0x219be2||[]);
for(_0x1a5f31 in _0x39f7c7)_0x41211c['style'][_0x1a5f31]=_0x3c4e1c[_0x1a5f31];
return _0xf89020;

},_0x40c844={

};
_0x48795c['fn']['extend']({
'show':function(){
return _0x1b3678(this,!0x0);

},'hide':function(){
return _0x1b3678(this);

},'toggle':function(_0x15ecd4){
return'boolean'==typeof _0x15ecd4?_0x15ecd4?this['show']():this['hide']():this['each'](function(){
_0x271b65(this)?_0x48795c(this)['show']():_0x48795c(this)['hide']();

});

}
});
var _0xe78e9a=/^(?:checkbox|radio)$/i,_0x3a1c13=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x3dd8a7=/^$|\/(?:java|ecma)script/i,_0x5a14dc={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x5a14dc['optgroup']=_0x5a14dc['option'],_0x5a14dc['tbody']=_0x5a14dc['tfoot']=_0x5a14dc['colgroup']=_0x5a14dc['caption']=_0x5a14dc['thead'],_0x5a14dc['th']=_0x5a14dc['td'];
var _0x403ee5=/<|&#?\w+;
/,_0x1cfbe8=_0x2f5f57['createDocumentFragment']()['appendChild'](_0x2f5f57['createElement']('div')),_0xdb6aa0=_0x2f5f57['createElement']('input');
_0xdb6aa0['setAttribute']('type','radio'),_0xdb6aa0['setAttribute']('checked','checked'),_0xdb6aa0['setAttribute']('name','t'),_0x1cfbe8['appendChild'](_0xdb6aa0),_0x16d565['checkClone']=_0x1cfbe8['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x1cfbe8['innerHTML']='<textarea>x</textarea>',_0x16d565['noCloneChecked']=!!_0x1cfbe8['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0x212222=_0x2f5f57['documentElement'],_0x1ce8e3=/^key/,_0xa03acf=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x1c387f=/^([^.]*)(?:\.(.+)|)/;
_0x48795c['event']={
'global':{

},'add':function(_0x55935b,_0x2b09a3,_0x534e60,_0x6e275a,_0x58603f){
var _0x4b01df,_0x325cd9,_0x1d2bea,_0x372509,_0x4c0c32,_0x4b192e,_0x5091f8,_0xd54918,_0x4709f9,_0x45f3b3;
if(_0x4c0c32=_0x23b0d5['get'](_0x55935b)){
_0x534e60['handler']&&(_0x4b01df=_0x534e60,_0x534e60=_0x4b01df['handler'],_0x58603f=_0x4b01df['selector']),_0x58603f&&_0x48795c['find']['matchesSelector'](_0x212222,_0x58603f),_0x534e60['guid']||(_0x534e60['guid']=_0x48795c['guid']++),(_0x372509=_0x4c0c32['events'])||(_0x372509=_0x4c0c32['events']={

}),(_0x325cd9=_0x4c0c32['handle'])||(_0x325cd9=_0x4c0c32['handle']=function(_0x275766){
return'undefined'!=typeof _0x48795c&&_0x48795c['event']['triggered']!==_0x275766['type']?_0x48795c['event']['dispatch']['apply'](_0x55935b,arguments):void 0x0;

}),_0x2b09a3=(_0x2b09a3||'')['match'](_0xe63c11)||[''];
for(_0x4c0c32=_0x2b09a3['length'];
_0x4c0c32--;
)_0x1d2bea=_0x1c387f['exec'](_0x2b09a3[_0x4c0c32])||[],_0x4709f9=_0x45f3b3=_0x1d2bea[0x1],_0x1d2bea=(_0x1d2bea[0x2]||'')['split']('.')['sort'](),_0x4709f9&&(_0x5091f8=_0x48795c['event']['special'][_0x4709f9]||{

},_0x4709f9=(_0x58603f?_0x5091f8['delegateType']:_0x5091f8['bindType'])||_0x4709f9,_0x5091f8=_0x48795c['event']['special'][_0x4709f9]||{

},_0x4b192e=_0x48795c['extend']({
'type':_0x4709f9,'origType':_0x45f3b3,'data':_0x6e275a,'handler':_0x534e60,'guid':_0x534e60['guid'],'selector':_0x58603f,'needsContext':_0x58603f&&_0x48795c['expr']['match']['needsContext']['test'](_0x58603f),'namespace':_0x1d2bea['join']('.')
},_0x4b01df),(_0xd54918=_0x372509[_0x4709f9])||(_0xd54918=_0x372509[_0x4709f9]=[],_0xd54918['delegateCount']=0x0,_0x5091f8['setup']&&!0x1!==_0x5091f8['setup']['call'](_0x55935b,_0x6e275a,_0x1d2bea,_0x325cd9)||_0x55935b['addEventListener']&&_0x55935b['addEventListener'](_0x4709f9,_0x325cd9)),_0x5091f8['add']&&(_0x5091f8['add']['call'](_0x55935b,_0x4b192e),_0x4b192e['handler']['guid']||(_0x4b192e['handler']['guid']=_0x534e60['guid'])),_0x58603f?_0xd54918['splice'](_0xd54918['delegateCount']++,0x0,_0x4b192e):_0xd54918['push'](_0x4b192e),_0x48795c['event']['global'][_0x4709f9]=!0x0);

}
},'remove':function(_0x10f604,_0x19ec20,_0x4c4bfb,_0x459813,_0x267c04){
var _0x1ba23f,_0x1ea7ea,_0x1283fd,_0x5c44d7,_0x7dba6e,_0x59e1bd,_0x1b6c22,_0x34c523,_0x4c5255,_0x47fb67,_0x5d41b0,_0x1f9b8e=_0x23b0d5['hasData'](_0x10f604)&&_0x23b0d5['get'](_0x10f604);
if(_0x1f9b8e&&(_0x5c44d7=_0x1f9b8e['events'])){
_0x19ec20=(_0x19ec20||'')['match'](_0xe63c11)||[''];
for(_0x7dba6e=_0x19ec20['length'];
_0x7dba6e--;
)if(_0x1283fd=_0x1c387f['exec'](_0x19ec20[_0x7dba6e])||[],_0x4c5255=_0x5d41b0=_0x1283fd[0x1],_0x47fb67=(_0x1283fd[0x2]||'')['split']('.')['sort'](),_0x4c5255){
_0x1b6c22=_0x48795c['event']['special'][_0x4c5255]||{

},_0x4c5255=(_0x459813?_0x1b6c22['delegateType']:_0x1b6c22['bindType'])||_0x4c5255,_0x34c523=_0x5c44d7[_0x4c5255]||[],_0x1283fd=_0x1283fd[0x2]&&RegExp('(^|\x5c.)'+_0x47fb67['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x1ea7ea=_0x1ba23f=_0x34c523['length'];
_0x1ba23f--;
)_0x59e1bd=_0x34c523[_0x1ba23f],!_0x267c04&&_0x5d41b0!==_0x59e1bd['origType']||_0x4c4bfb&&_0x4c4bfb['guid']!==_0x59e1bd['guid']||_0x1283fd&&!_0x1283fd['test'](_0x59e1bd['namespace'])||_0x459813&&_0x459813!==_0x59e1bd['selector']&&('**'!==_0x459813||!_0x59e1bd['selector'])||(_0x34c523['splice'](_0x1ba23f,0x1),_0x59e1bd['selector']&&_0x34c523['delegateCount']--,_0x1b6c22['remove']&&_0x1b6c22['remove']['call'](_0x10f604,_0x59e1bd));
_0x1ea7ea&&!_0x34c523['length']&&(_0x1b6c22['teardown']&&!0x1!==_0x1b6c22['teardown']['call'](_0x10f604,_0x47fb67,_0x1f9b8e['handle'])||_0x48795c['removeEvent'](_0x10f604,_0x4c5255,_0x1f9b8e['handle']),delete _0x5c44d7[_0x4c5255]);

}else{
for(_0x4c5255 in _0x5c44d7)_0x48795c['event']['remove'](_0x10f604,_0x4c5255+_0x19ec20[_0x7dba6e],_0x4c4bfb,_0x459813,!0x0);

}_0x48795c['isEmptyObject'](_0x5c44d7)&&_0x23b0d5['remove'](_0x10f604,'handle\x20events');

}
},'dispatch':function(_0x3a4835){
var _0xe15f48=_0x48795c['event']['fix'](_0x3a4835),_0x583a0a,_0x31b58a,_0x2563ad,_0x5c0448,_0x350eac,_0x274d04,_0x5d68f9=Array(arguments['length']);
_0x31b58a=(_0x23b0d5['get'](this,'events')||{

})[_0xe15f48['type']]||[];
var _0x586a00=_0x48795c['event']['special'][_0xe15f48['type']]||{

};
_0x5d68f9[0x0]=_0xe15f48;
for(_0x583a0a=0x1;
_0x583a0a<arguments['length'];
_0x583a0a++)_0x5d68f9[_0x583a0a]=arguments[_0x583a0a];
if(_0xe15f48['delegateTarget']=this,!_0x586a00['preDispatch']||!0x1!==_0x586a00['preDispatch']['call'](this,_0xe15f48)){
_0x274d04=_0x48795c['event']['handlers']['call'](this,_0xe15f48,_0x31b58a);
for(_0x583a0a=0x0;
(_0x5c0448=_0x274d04[_0x583a0a++])&&!_0xe15f48['isPropagationStopped']();
){
_0xe15f48['currentTarget']=_0x5c0448['elem'];
for(_0x31b58a=0x0;
(_0x350eac=_0x5c0448['handlers'][_0x31b58a++])&&!_0xe15f48['isImmediatePropagationStopped']();
)_0xe15f48['rnamespace']&&!_0xe15f48['rnamespace']['test'](_0x350eac['namespace'])||(_0xe15f48['handleObj']=_0x350eac,_0xe15f48['data']=_0x350eac['data'],_0x2563ad=((_0x48795c['event']['special'][_0x350eac['origType']]||{

})['handle']||_0x350eac['handler'])['apply'](_0x5c0448['elem'],_0x5d68f9),void 0x0!==_0x2563ad&&!0x1===(_0xe15f48['result']=_0x2563ad)&&(_0xe15f48['preventDefault'](),_0xe15f48['stopPropagation']()));

}return _0x586a00['postDispatch']&&_0x586a00['postDispatch']['call'](this,_0xe15f48),_0xe15f48['result'];

}
},'handlers':function(_0xa669f4,_0x143900){
var _0x5a9691,_0xf05e8d,_0x397042,_0xedfd4,_0x55cd77,_0x1ee7e2=[],_0x20e65b=_0x143900['delegateCount'],_0x2da20a=_0xa669f4['target'];
if(_0x20e65b&&_0x2da20a['nodeType']&&!('click'===_0xa669f4['type']&&0x1<=_0xa669f4['button'])){
for(;
_0x2da20a!==this;
_0x2da20a=_0x2da20a['parentNode']||this)if(0x1===_0x2da20a['nodeType']&&('click'!==_0xa669f4['type']||!0x0!==_0x2da20a['disabled'])){
_0xedfd4=[],_0x55cd77={

};
for(_0x5a9691=0x0;
_0x5a9691<_0x20e65b;
_0x5a9691++)_0xf05e8d=_0x143900[_0x5a9691],_0x397042=_0xf05e8d['selector']+'\x20',void 0x0===_0x55cd77[_0x397042]&&(_0x55cd77[_0x397042]=_0xf05e8d['needsContext']?-0x1<_0x48795c(_0x397042,this)['index'](_0x2da20a):_0x48795c['find'](_0x397042,this,null,[_0x2da20a])['length']),_0x55cd77[_0x397042]&&_0xedfd4['push'](_0xf05e8d);
_0xedfd4['length']&&_0x1ee7e2['push']({
'elem':_0x2da20a,'handlers':_0xedfd4
});

}
}return _0x2da20a=this,_0x20e65b<_0x143900['length']&&_0x1ee7e2['push']({
'elem':_0x2da20a,'handlers':_0x143900['slice'](_0x20e65b)
}),_0x1ee7e2;

},'addProp':function(_0x2c6be4,_0x3f2a4c){
Object['defineProperty'](_0x48795c['Event']['prototype'],_0x2c6be4,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x48795c['isFunction'](_0x3f2a4c)?function(){
if(this['originalEvent'])return _0x3f2a4c(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x2c6be4];

},'set':function(_0xea7aea){
Object['defineProperty'](this,_0x2c6be4,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0xea7aea
});

}
});

},'fix':function(_0x2e0b0e){
return _0x2e0b0e[_0x48795c['expando']]?_0x2e0b0e:new _0x48795c['Event'](_0x2e0b0e);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4885de()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4885de()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x4c24eb(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x545460){
return _0x4c24eb(_0x545460['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x20574d){
void 0x0!==_0x20574d['result']&&_0x20574d['originalEvent']&&(_0x20574d['originalEvent']['returnValue']=_0x20574d['result']);

}
}
}
},_0x48795c['removeEvent']=function(_0xf70f59,_0x4e41b1,_0x1fb8e7){
_0xf70f59['removeEventListener']&&_0xf70f59['removeEventListener'](_0x4e41b1,_0x1fb8e7);

},_0x48795c['Event']=function(_0x30daf9,_0xf26cb8){
return this instanceof _0x48795c['Event']?(_0x30daf9&&_0x30daf9['type']?(this['originalEvent']=_0x30daf9,this['type']=_0x30daf9['type'],this['isDefaultPrevented']=_0x30daf9['defaultPrevented']||void 0x0===_0x30daf9['defaultPrevented']&&!0x1===_0x30daf9['returnValue']?_0x47e4fc:_0x1c63ec,this['target']=_0x30daf9['target']&&0x3===_0x30daf9['target']['nodeType']?_0x30daf9['target']['parentNode']:_0x30daf9['target'],this['currentTarget']=_0x30daf9['currentTarget'],this['relatedTarget']=_0x30daf9['relatedTarget']):this['type']=_0x30daf9,_0xf26cb8&&_0x48795c['extend'](this,_0xf26cb8),this['timeStamp']=_0x30daf9&&_0x30daf9['timeStamp']||_0x48795c['now'](),void(this[_0x48795c['expando']]=!0x0)):new _0x48795c['Event'](_0x30daf9,_0xf26cb8);

},_0x48795c['Event']['prototype']={
'constructor':_0x48795c['Event'],'isDefaultPrevented':_0x1c63ec,'isPropagationStopped':_0x1c63ec,'isImmediatePropagationStopped':_0x1c63ec,'isSimulated':!0x1,'preventDefault':function(){
var _0x3d5e5e=this['originalEvent'];
this['isDefaultPrevented']=_0x47e4fc,_0x3d5e5e&&!this['isSimulated']&&_0x3d5e5e['preventDefault']();

},'stopPropagation':function(){
var _0x3fa721=this['originalEvent'];
this['isPropagationStopped']=_0x47e4fc,_0x3fa721&&!this['isSimulated']&&_0x3fa721['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x2198b1=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x47e4fc,_0x2198b1&&!this['isSimulated']&&_0x2198b1['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x48795c['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x29de8){
var _0x39fdaa=_0x29de8['button'];
return null==_0x29de8['which']&&_0x1ce8e3['test'](_0x29de8['type'])?null!=_0x29de8['charCode']?_0x29de8['charCode']:_0x29de8['keyCode']:!_0x29de8['which']&&void 0x0!==_0x39fdaa&&_0xa03acf['test'](_0x29de8['type'])?0x1&_0x39fdaa?0x1:0x2&_0x39fdaa?0x3:0x4&_0x39fdaa?0x2:0x0:_0x29de8['which'];

}
},_0x48795c['event']['addProp']),_0x48795c['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3493f0,_0x50296a){
_0x48795c['event']['special'][_0x3493f0]={
'delegateType':_0x50296a,'bindType':_0x50296a,'handle':function(_0x2ba1c6){
var _0x4cb624,_0x2e05ca=_0x2ba1c6['relatedTarget'],_0x532d97=_0x2ba1c6['handleObj'];
return _0x2e05ca&&(_0x2e05ca===this||_0x48795c['contains'](this,_0x2e05ca))||(_0x2ba1c6['type']=_0x532d97['origType'],_0x4cb624=_0x532d97['handler']['apply'](this,arguments),_0x2ba1c6['type']=_0x50296a),_0x4cb624;

}
};

}),_0x48795c['fn']['extend']({
'on':function(_0x19e06f,_0x33023e,_0x2763c5,_0x22cde3){
return _0x16a30f(this,_0x19e06f,_0x33023e,_0x2763c5,_0x22cde3);

},'one':function(_0x560feb,_0x5e3e61,_0x13d61d,_0x5a3cef){
return _0x16a30f(this,_0x560feb,_0x5e3e61,_0x13d61d,_0x5a3cef,0x1);

},'off':function(_0x193839,_0x271328,_0x351c2e){
var _0xdd1ac2,_0x512620;
if(_0x193839&&_0x193839['preventDefault']&&_0x193839['handleObj'])return _0xdd1ac2=_0x193839['handleObj'],_0x48795c(_0x193839['delegateTarget'])['off'](_0xdd1ac2['namespace']?_0xdd1ac2['origType']+'.'+_0xdd1ac2['namespace']:_0xdd1ac2['origType'],_0xdd1ac2['selector'],_0xdd1ac2['handler']),this;
if('object'==typeof _0x193839){
for(_0x512620 in _0x193839)this['off'](_0x512620,_0x271328,_0x193839[_0x512620]);
return this;

}return!0x1!==_0x271328&&'function'!=typeof _0x271328||(_0x351c2e=_0x271328,_0x271328=void 0x0),!0x1===_0x351c2e&&(_0x351c2e=_0x1c63ec),this['each'](function(){
_0x48795c['event']['remove'](this,_0x193839,_0x351c2e,_0x271328);

});

}
});
var _0x44be7=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x32d86c=/<script|<style|<link/i,_0x44cdd4=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x1f5978=/^true\/(.*)/,_0x1df725=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x48795c['extend']({
'htmlPrefilter':function(_0x45fcc9){
return _0x45fcc9['replace'](_0x44be7,'<$1></$2>');

},'clone':function(_0x460604,_0x20a72f,_0xbc3ed8){
var _0x5e62ad,_0x3717d2,_0x2c1dce,_0x4f6fe7,_0x2ca495=_0x460604['cloneNode'](!0x0),_0x12a82e=_0x48795c['contains'](_0x460604['ownerDocument'],_0x460604);
if(!_0x16d565['noCloneChecked']&&!(0x1!==_0x460604['nodeType']&&0xb!==_0x460604['nodeType']||_0x48795c['isXMLDoc'](_0x460604))){
_0x4f6fe7=_0x38a829(_0x2ca495),_0x2c1dce=_0x38a829(_0x460604),_0x5e62ad=0x0;
for(_0x3717d2=_0x2c1dce['length'];
_0x5e62ad<_0x3717d2;
_0x5e62ad++){
var _0x1f3bca=_0x2c1dce[_0x5e62ad],_0x59d08d=_0x4f6fe7[_0x5e62ad],_0x225357=_0x59d08d['nodeName']['toLowerCase']();
'input'===_0x225357&&_0xe78e9a['test'](_0x1f3bca['type'])?_0x59d08d['checked']=_0x1f3bca['checked']:'input'!==_0x225357&&'textarea'!==_0x225357||(_0x59d08d['defaultValue']=_0x1f3bca['defaultValue']);

}
}if(_0x20a72f){
if(_0xbc3ed8){
_0x2c1dce=_0x2c1dce||_0x38a829(_0x460604),_0x4f6fe7=_0x4f6fe7||_0x38a829(_0x2ca495),_0x5e62ad=0x0;
for(_0x3717d2=_0x2c1dce['length'];
_0x5e62ad<_0x3717d2;
_0x5e62ad++)_0x727b7e(_0x2c1dce[_0x5e62ad],_0x4f6fe7[_0x5e62ad]);

}else _0x727b7e(_0x460604,_0x2ca495);

}return _0x4f6fe7=_0x38a829(_0x2ca495,'script'),0x0<_0x4f6fe7['length']&&_0x5cac9b(_0x4f6fe7,!_0x12a82e&&_0x38a829(_0x460604,'script')),_0x2ca495;

},'cleanData':function(_0x875bb0){
for(var _0x2c5fb0,_0x5d8113,_0x5b2f9b,_0x13e57b=_0x48795c['event']['special'],_0x3fba36=0x0;
void 0x0!==(_0x5d8113=_0x875bb0[_0x3fba36]);
_0x3fba36++)if(_0x28d8a3(_0x5d8113)){
if(_0x2c5fb0=_0x5d8113[_0x23b0d5['expando']]){
if(_0x2c5fb0['events']){
for(_0x5b2f9b in _0x2c5fb0['events'])_0x13e57b[_0x5b2f9b]?_0x48795c['event']['remove'](_0x5d8113,_0x5b2f9b):_0x48795c['removeEvent'](_0x5d8113,_0x5b2f9b,_0x2c5fb0['handle']);

}_0x5d8113[_0x23b0d5['expando']]=void 0x0;

}_0x5d8113[_0x5c1d66['expando']]&&(_0x5d8113[_0x5c1d66['expando']]=void 0x0);

}
}
}),_0x48795c['fn']['extend']({
'detach':function(_0x169bb6){
return _0x53db20(this,_0x169bb6,!0x0);

},'remove':function(_0x37115f){
return _0x53db20(this,_0x37115f);

},'text':function(_0x1cf00a){
return _0x8ffa56(this,function(_0x57693a){
return void 0x0===_0x57693a?_0x48795c['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x57693a);

});

},null,_0x1cf00a,arguments['length']);

},'append':function(){
return _0x495020(this,arguments,function(_0x2e76e2){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x211c06(this,_0x2e76e2)['appendChild'](_0x2e76e2);

});

},'prepend':function(){
return _0x495020(this,arguments,function(_0x52465d){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x23b26a=_0x211c06(this,_0x52465d);
_0x23b26a['insertBefore'](_0x52465d,_0x23b26a['firstChild']);

}
});

},'before':function(){
return _0x495020(this,arguments,function(_0x3a0f83){
this['parentNode']&&this['parentNode']['insertBefore'](_0x3a0f83,this);

});

},'after':function(){
return _0x495020(this,arguments,function(_0x56213d){
this['parentNode']&&this['parentNode']['insertBefore'](_0x56213d,this['nextSibling']);

});

},'empty':function(){
for(var _0x1f98d7,_0x27f98f=0x0;
null!=(_0x1f98d7=this[_0x27f98f]);
_0x27f98f++)0x1===_0x1f98d7['nodeType']&&(_0x48795c['cleanData'](_0x38a829(_0x1f98d7,!0x1)),_0x1f98d7['textContent']='');
return this;

},'clone':function(_0x56684f,_0x4e34bf){
return _0x56684f=null!=_0x56684f&&_0x56684f,_0x4e34bf=null==_0x4e34bf?_0x56684f:_0x4e34bf,this['map'](function(){
return _0x48795c['clone'](this,_0x56684f,_0x4e34bf);

});

},'html':function(_0xe878b3){
return _0x8ffa56(this,function(_0x4cf1bc){
var _0x53dfc9=this[0x0]||{

},_0x228b42=0x0,_0x144579=this['length'];
if(void 0x0===_0x4cf1bc&&0x1===_0x53dfc9['nodeType'])return _0x53dfc9['innerHTML'];
if('string'==typeof _0x4cf1bc&&!_0x32d86c['test'](_0x4cf1bc)&&!_0x5a14dc[(_0x3a1c13['exec'](_0x4cf1bc)||['',''])[0x1]['toLowerCase']()]){
_0x4cf1bc=_0x48795c['htmlPrefilter'](_0x4cf1bc);
try{
for(;
_0x228b42<_0x144579;
_0x228b42++)_0x53dfc9=this[_0x228b42]||{

},0x1===_0x53dfc9['nodeType']&&(_0x48795c['cleanData'](_0x38a829(_0x53dfc9,!0x1)),_0x53dfc9['innerHTML']=_0x4cf1bc);
_0x53dfc9=0x0;

}catch(_0x7817db){

}
}_0x53dfc9&&this['empty']()['append'](_0x4cf1bc);

},null,_0xe878b3,arguments['length']);

},'replaceWith':function(){
var _0x55d620=[];
return _0x495020(this,arguments,function(_0x6719e2){
var _0x4317ce=this['parentNode'];
0x0>_0x48795c['inArray'](this,_0x55d620)&&(_0x48795c['cleanData'](_0x38a829(this)),_0x4317ce&&_0x4317ce['replaceChild'](_0x6719e2,this));

},_0x55d620);

}
}),_0x48795c['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x36e460,_0x491311){
_0x48795c['fn'][_0x36e460]=function(_0xf6f297){
for(var _0x58173a=[],_0x5380fc=_0x48795c(_0xf6f297),_0x2c7534=_0x5380fc['length']-0x1,_0xed979a=0x0;
_0xed979a<=_0x2c7534;
_0xed979a++)_0xf6f297=_0xed979a===_0x2c7534?this:this['clone'](!0x0),_0x48795c(_0x5380fc[_0xed979a])[_0x491311](_0xf6f297),_0x302aba['apply'](_0x58173a,_0xf6f297['get']());
return this['pushStack'](_0x58173a);

};

});
var _0x4a979a=/^margin/,_0x595ee3=RegExp('^('+_0x40f6f0+')(?!px)[a-z%]+$','i'),_0x2dd115=function(_0x1a8006){
var _0x384e7a=_0x1a8006['ownerDocument']['defaultView'];
return _0x384e7a&&_0x384e7a['opener']||(_0x384e7a=_0x39534d),_0x384e7a['getComputedStyle'](_0x1a8006);

},_0x286ec2=function(){
if(_0x295945){
_0x295945['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x295945['innerHTML']='',_0x212222['appendChild'](_0x4116ae);
var _0x267b75=_0x39534d['getComputedStyle'](_0x295945);
_0x36fc11='1%'!==_0x267b75['top'],_0x907d25='2px'===_0x267b75['marginLeft'],_0x2bc2a2='4px'===_0x267b75['width'],_0x295945['style']['marginRight']='50%',_0x5b4958='4px'===_0x267b75['marginRight'],_0x212222['removeChild'](_0x4116ae),_0x295945=null;

}
},_0x36fc11,_0x2bc2a2,_0x5b4958,_0x907d25,_0x4116ae=_0x2f5f57['createElement']('div'),_0x295945=_0x2f5f57['createElement']('div');
_0x295945['style']&&(_0x295945['style']['backgroundClip']='content-box',_0x295945['cloneNode'](!0x0)['style']['backgroundClip']='',_0x16d565['clearCloneStyle']='content-box'===_0x295945['style']['backgroundClip'],_0x4116ae['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x4116ae['appendChild'](_0x295945),_0x48795c['extend'](_0x16d565,{
'pixelPosition':function(){
return _0x286ec2(),_0x36fc11;

},'boxSizingReliable':function(){
return _0x286ec2(),_0x2bc2a2;

},'pixelMarginRight':function(){
return _0x286ec2(),_0x5b4958;

},'reliableMarginLeft':function(){
return _0x286ec2(),_0x907d25;

}
})),!0x0;
var _0x21a507=/^(none|table(?!-c[ea]).+)/,_0x5e18af=/^--/,_0x1d478e={
'position':'absolute','visibility':'hidden','display':'block'
},_0x10b453={
'letterSpacing':'0','fontWeight':'400'
},_0x1c49e9=['Webkit','Moz','ms'],_0x40427b=_0x2f5f57['createElement']('div')['style'];
_0x48795c['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1c4bde,_0x1af394){
if(_0x1af394){
var _0x4c90e6=_0x37b1a2(_0x1c4bde,'opacity');
return''===_0x4c90e6?'1':_0x4c90e6;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x23c966,_0x29fecd,_0x1a34be,_0x3ec8c6){
if(_0x23c966&&0x3!==_0x23c966['nodeType']&&0x8!==_0x23c966['nodeType']&&_0x23c966['style']){
var _0x3ba3dc,_0x3b3ea0,_0xb6a8a6,_0x1506fb=_0x48795c['camelCase'](_0x29fecd),_0x47d134=_0x5e18af['test'](_0x29fecd),_0x502016=_0x23c966['style'];
return _0x47d134||(_0x29fecd=_0x3d6dfe(_0x1506fb)),_0xb6a8a6=_0x48795c['cssHooks'][_0x29fecd]||_0x48795c['cssHooks'][_0x1506fb],void 0x0===_0x1a34be?_0xb6a8a6&&'get'in _0xb6a8a6&&void 0x0!==(_0x3ba3dc=_0xb6a8a6['get'](_0x23c966,!0x1,_0x3ec8c6))?_0x3ba3dc:_0x502016[_0x29fecd]:(_0x3b3ea0=typeof _0x1a34be,'string'===_0x3b3ea0&&(_0x3ba3dc=_0x2f6e01['exec'](_0x1a34be))&&_0x3ba3dc[0x1]&&(_0x1a34be=_0x505d23(_0x23c966,_0x29fecd,_0x3ba3dc),_0x3b3ea0='number'),null!=_0x1a34be&&_0x1a34be===_0x1a34be&&('number'===_0x3b3ea0&&(_0x1a34be+=_0x3ba3dc&&_0x3ba3dc[0x3]||(_0x48795c['cssNumber'][_0x1506fb]?'':'px')),_0x16d565['clearCloneStyle']||''!==_0x1a34be||0x0!==_0x29fecd['indexOf']('background')||(_0x502016[_0x29fecd]='inherit'),_0xb6a8a6&&'set'in _0xb6a8a6&&void 0x0===(_0x1a34be=_0xb6a8a6['set'](_0x23c966,_0x1a34be,_0x3ec8c6))||(_0x47d134?_0x502016['setProperty'](_0x29fecd,_0x1a34be):_0x502016[_0x29fecd]=_0x1a34be)),void 0x0);

}
},'css':function(_0x2e09f0,_0x8b77cc,_0x5e6b68,_0x14b05a){
var _0x244a74,_0x5b46f9,_0x3bd200,_0x3a4eee=_0x48795c['camelCase'](_0x8b77cc);
return _0x5e18af['test'](_0x8b77cc)||(_0x8b77cc=_0x3d6dfe(_0x3a4eee)),_0x3bd200=_0x48795c['cssHooks'][_0x8b77cc]||_0x48795c['cssHooks'][_0x3a4eee],_0x3bd200&&'get'in _0x3bd200&&(_0x244a74=_0x3bd200['get'](_0x2e09f0,!0x0,_0x5e6b68)),void 0x0===_0x244a74&&(_0x244a74=_0x37b1a2(_0x2e09f0,_0x8b77cc,_0x14b05a)),'normal'===_0x244a74&&_0x8b77cc in _0x10b453&&(_0x244a74=_0x10b453[_0x8b77cc]),''===_0x5e6b68||_0x5e6b68?(_0x5b46f9=parseFloat(_0x244a74),!0x0===_0x5e6b68||isFinite(_0x5b46f9)?_0x5b46f9||0x0:_0x244a74):_0x244a74;

}
}),_0x48795c['each'](['height','width'],function(_0x3fdf37,_0x438547){
_0x48795c['cssHooks'][_0x438547]={
'get':function(_0x1cb862,_0x537c1f,_0x4828c2){
if(_0x537c1f)return!_0x21a507['test'](_0x48795c['css'](_0x1cb862,'display'))||_0x1cb862['getClientRects']()['length']&&_0x1cb862['getBoundingClientRect']()['width']?_0x201af5(_0x1cb862,_0x438547,_0x4828c2):_0x32a1ff(_0x1cb862,_0x1d478e,function(){
return _0x201af5(_0x1cb862,_0x438547,_0x4828c2);

});

},'set':function(_0x25054f,_0x41913c,_0x4d8437){
var _0x407a5f,_0x5c4e11=_0x4d8437&&_0x2dd115(_0x25054f);
return _0x4d8437=_0x4d8437&&_0x12e7e3(_0x25054f,_0x438547,_0x4d8437,'border-box'===_0x48795c['css'](_0x25054f,'boxSizing',!0x1,_0x5c4e11),_0x5c4e11),(_0x4d8437&&(_0x407a5f=_0x2f6e01['exec'](_0x41913c))&&'px'!==(_0x407a5f[0x3]||'px')&&(_0x25054f['style'][_0x438547]=_0x41913c,_0x41913c=_0x48795c['css'](_0x25054f,_0x438547)),_0x57044a(_0x25054f,_0x41913c,_0x4d8437));

}
};

}),_0x48795c['cssHooks']['marginLeft']=_0x3d9805(_0x16d565['reliableMarginLeft'],function(_0x5b2946,_0x77bd06){
if(_0x77bd06)return(parseFloat(_0x37b1a2(_0x5b2946,'marginLeft'))||_0x5b2946['getBoundingClientRect']()['left']-_0x32a1ff(_0x5b2946,{
'marginLeft':0x0
},function(){
return _0x5b2946['getBoundingClientRect']()['left'];

}))+'px';

}),_0x48795c['each']({
'margin':'','padding':'','border':'Width'
},function(_0x31bd63,_0x5cacd5){
_0x48795c['cssHooks'][_0x31bd63+_0x5cacd5]={
'expand':function(_0xef023c){
var _0x553585=0x0,_0x5bb9cd={

};
for(_0xef023c='string'==typeof _0xef023c?_0xef023c['split']('\x20'):[_0xef023c];
0x4>_0x553585;
_0x553585++)_0x5bb9cd[_0x31bd63+_0x4a7c32[_0x553585]+_0x5cacd5]=_0xef023c[_0x553585]||_0xef023c[_0x553585-0x2]||_0xef023c[0x0];
return _0x5bb9cd;

}
},_0x4a979a['test'](_0x31bd63)||(_0x48795c['cssHooks'][_0x31bd63+_0x5cacd5]['set']=_0x57044a);

}),_0x48795c['fn']['extend']({
'css':function(_0x99cb51,_0x5be8c8){
return _0x8ffa56(this,function(_0x4ab75a,_0x61014f,_0x7ee8c5){
var _0x29e932,_0x397726={

},_0x435fff=0x0;
if(Array['isArray'](_0x61014f)){
_0x7ee8c5=_0x2dd115(_0x4ab75a);
for(_0x29e932=_0x61014f['length'];
_0x435fff<_0x29e932;
_0x435fff++)_0x397726[_0x61014f[_0x435fff]]=_0x48795c['css'](_0x4ab75a,_0x61014f[_0x435fff],!0x1,_0x7ee8c5);
return _0x397726;

}return void 0x0!==_0x7ee8c5?_0x48795c['style'](_0x4ab75a,_0x61014f,_0x7ee8c5):_0x48795c['css'](_0x4ab75a,_0x61014f);

},_0x99cb51,_0x5be8c8,0x1<arguments['length']);

}
}),_0x48795c['Tween']=_0x243b63,_0x243b63['prototype']={
'constructor':_0x243b63,'init':function(_0x376ab0,_0x15c6fb,_0x2e5a3a,_0x3fb9e3,_0x1474f8,_0x2f1e8c){
this['elem']=_0x376ab0,this['prop']=_0x2e5a3a,this['easing']=_0x1474f8||_0x48795c['easing']['_default'],this['options']=_0x15c6fb,this['start']=this['now']=this['cur'](),this['end']=_0x3fb9e3,this['unit']=_0x2f1e8c||(_0x48795c['cssNumber'][_0x2e5a3a]?'':'px');

},'cur':function(){
var _0x2eb524=_0x243b63['propHooks'][this['prop']];
return _0x2eb524&&_0x2eb524['get']?_0x2eb524['get'](this):_0x243b63['propHooks']['_default']['get'](this);

},'run':function(_0x5eca8d){
var _0x99153e,_0x31db7e=_0x243b63['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x99153e=_0x48795c['easing'][this['easing']](_0x5eca8d,this['options']['duration']*_0x5eca8d,0x0,0x1,this['options']['duration']):this['pos']=_0x99153e=_0x5eca8d,this['now']=(this['end']-this['start'])*_0x99153e+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x31db7e&&_0x31db7e['set']?_0x31db7e['set'](this):_0x243b63['propHooks']['_default']['set'](this),this;

}
},_0x243b63['prototype']['init']['prototype']=_0x243b63['prototype'],_0x243b63['propHooks']={
'_default':{
'get':function(_0x149d46){
var _0x35006;
return 0x1!==_0x149d46['elem']['nodeType']||null!=_0x149d46['elem'][_0x149d46['prop']]&&null==_0x149d46['elem']['style'][_0x149d46['prop']]?_0x149d46['elem'][_0x149d46['prop']]:(_0x35006=_0x48795c['css'](_0x149d46['elem'],_0x149d46['prop'],''),_0x35006&&'auto'!==_0x35006?_0x35006:0x0);

},'set':function(_0x3d91a3){
_0x48795c['fx']['step'][_0x3d91a3['prop']]?_0x48795c['fx']['step'][_0x3d91a3['prop']](_0x3d91a3):0x1!==_0x3d91a3['elem']['nodeType']||null==_0x3d91a3['elem']['style'][_0x48795c['cssProps'][_0x3d91a3['prop']]]&&!_0x48795c['cssHooks'][_0x3d91a3['prop']]?_0x3d91a3['elem'][_0x3d91a3['prop']]=_0x3d91a3['now']:_0x48795c['style'](_0x3d91a3['elem'],_0x3d91a3['prop'],_0x3d91a3['now']+_0x3d91a3['unit']);

}
}
},_0x243b63['propHooks']['scrollTop']=_0x243b63['propHooks']['scrollLeft']={
'set':function(_0xf63380){
_0xf63380['elem']['nodeType']&&_0xf63380['elem']['parentNode']&&(_0xf63380['elem'][_0xf63380['prop']]=_0xf63380['now']);

}
},_0x48795c['easing']={
'linear':function(_0x1378b6){
return _0x1378b6;

},'swing':function(_0xd33a3f){
return 0.5-Math['cos'](_0xd33a3f*Math['PI'])/0x2;

},'_default':'swing'
},_0x48795c['fx']=_0x243b63['prototype']['init'],_0x48795c['fx']['step']={

};
var _0x2b2d9c,_0x915ed0,_0x3384bc=/^(?:toggle|show|hide)$/,_0x8fdbc0=/queueHooks$/;
_0x48795c['Animation']=_0x48795c['extend'](_0x159474,{
'tweeners':{
'*':[function(_0x1ed30e,_0x3d232e){
var _0x44560c=this['createTween'](_0x1ed30e,_0x3d232e);
return _0x505d23(_0x44560c['elem'],_0x1ed30e,_0x2f6e01['exec'](_0x3d232e),_0x44560c),_0x44560c;

}]
},'tweener':function(_0x1f3da2,_0x257d30){
_0x48795c['isFunction'](_0x1f3da2)?(_0x257d30=_0x1f3da2,_0x1f3da2=['*']):_0x1f3da2=_0x1f3da2['match'](_0xe63c11);
for(var _0x567ee5,_0x3d4e40=0x0,_0x1255a3=_0x1f3da2['length'];
_0x3d4e40<_0x1255a3;
_0x3d4e40++)_0x567ee5=_0x1f3da2[_0x3d4e40],_0x159474['tweeners'][_0x567ee5]=_0x159474['tweeners'][_0x567ee5]||[],_0x159474['tweeners'][_0x567ee5]['unshift'](_0x257d30);

},'prefilters':[function(_0x474c66,_0x67e95c,_0x3650f7){
var _0x1a7916,_0x5e6f14,_0x1940aa,_0x58ef41,_0x556840,_0x3ec09d,_0x26f8a6,_0x233310,_0x2121ae='width'in _0x67e95c||'height'in _0x67e95c,_0x49bc6c=this,_0x88b6f2={

},_0x3406b3=_0x474c66['style'],_0x4a1f69=_0x474c66['nodeType']&&_0x271b65(_0x474c66),_0x590b25=_0x23b0d5['get'](_0x474c66,'fxshow');
_0x3650f7['queue']||(_0x58ef41=_0x48795c['_queueHooks'](_0x474c66,'fx'),null==_0x58ef41['unqueued']&&(_0x58ef41['unqueued']=0x0,_0x556840=_0x58ef41['empty']['fire'],_0x58ef41['empty']['fire']=function(){
_0x58ef41['unqueued']||_0x556840();

}),_0x58ef41['unqueued']++,_0x49bc6c['always'](function(){
_0x49bc6c['always'](function(){
_0x58ef41['unqueued']--,_0x48795c['queue'](_0x474c66,'fx')['length']||_0x58ef41['empty']['fire']();

});

}));
for(_0x1a7916 in _0x67e95c)if(_0x5e6f14=_0x67e95c[_0x1a7916],_0x3384bc['test'](_0x5e6f14)){
if(delete _0x67e95c[_0x1a7916],_0x1940aa=_0x1940aa||'toggle'===_0x5e6f14,_0x5e6f14===(_0x4a1f69?'hide':'show')){
if('show'!==_0x5e6f14||!_0x590b25||void 0x0===_0x590b25[_0x1a7916])continue;
_0x4a1f69=!0x0;

}_0x88b6f2[_0x1a7916]=_0x590b25&&_0x590b25[_0x1a7916]||_0x48795c['style'](_0x474c66,_0x1a7916);

}if(_0x3ec09d=!_0x48795c['isEmptyObject'](_0x67e95c),_0x3ec09d||!_0x48795c['isEmptyObject'](_0x88b6f2)){
for(_0x1a7916 in(_0x2121ae&&0x1===_0x474c66['nodeType']&&(_0x3650f7['overflow']=[_0x3406b3['overflow'],_0x3406b3['overflowX'],_0x3406b3['overflowY']],_0x26f8a6=_0x590b25&&_0x590b25['display'],null==_0x26f8a6&&(_0x26f8a6=_0x23b0d5['get'](_0x474c66,'display')),_0x233310=_0x48795c['css'](_0x474c66,'display'),'none'===_0x233310&&(_0x26f8a6?_0x233310=_0x26f8a6:(_0x1b3678([_0x474c66],!0x0),_0x26f8a6=_0x474c66['style']['display']||_0x26f8a6,_0x233310=_0x48795c['css'](_0x474c66,'display'),_0x1b3678([_0x474c66]))),('inline'===_0x233310||'inline-block'===_0x233310&&null!=_0x26f8a6)&&'none'===_0x48795c['css'](_0x474c66,'float')&&(_0x3ec09d||(_0x49bc6c['done'](function(){
_0x3406b3['display']=_0x26f8a6;

}),null==_0x26f8a6&&(_0x233310=_0x3406b3['display'],_0x26f8a6='none'===_0x233310?'':_0x233310)),_0x3406b3['display']='inline-block')),_0x3650f7['overflow']&&(_0x3406b3['overflow']='hidden',_0x49bc6c['always'](function(){
_0x3406b3['overflow']=_0x3650f7['overflow'][0x0],_0x3406b3['overflowX']=_0x3650f7['overflow'][0x1],_0x3406b3['overflowY']=_0x3650f7['overflow'][0x2];

})),_0x3ec09d=!0x1,_0x88b6f2))_0x3ec09d||(_0x590b25?'hidden'in _0x590b25&&(_0x4a1f69=_0x590b25['hidden']):_0x590b25=_0x23b0d5['access'](_0x474c66,'fxshow',{
'display':_0x26f8a6
}),_0x1940aa&&(_0x590b25['hidden']=!_0x4a1f69),_0x4a1f69&&_0x1b3678([_0x474c66],!0x0),_0x49bc6c['done'](function(){
_0x4a1f69||_0x1b3678([_0x474c66]),_0x23b0d5['remove'](_0x474c66,'fxshow');
for(_0x1a7916 in _0x88b6f2)_0x48795c['style'](_0x474c66,_0x1a7916,_0x88b6f2[_0x1a7916]);

})),_0x3ec09d=_0x17cdae(_0x4a1f69?_0x590b25[_0x1a7916]:0x0,_0x1a7916,_0x49bc6c),_0x1a7916 in _0x590b25||(_0x590b25[_0x1a7916]=_0x3ec09d['start'],_0x4a1f69&&(_0x3ec09d['end']=_0x3ec09d['start'],_0x3ec09d['start']=0x0));

}
}],'prefilter':function(_0x1929fb,_0x4a48c0){
_0x4a48c0?_0x159474['prefilters']['unshift'](_0x1929fb):_0x159474['prefilters']['push'](_0x1929fb);

}
}),_0x48795c['speed']=function(_0x5b5d46,_0x448d04,_0x2b4f38){
var _0x28934b=_0x5b5d46&&'object'==typeof _0x5b5d46?_0x48795c['extend']({

},_0x5b5d46):{
'complete':_0x2b4f38||!_0x2b4f38&&_0x448d04||_0x48795c['isFunction'](_0x5b5d46)&&_0x5b5d46,'duration':_0x5b5d46,'easing':_0x2b4f38&&_0x448d04||_0x448d04&&!_0x48795c['isFunction'](_0x448d04)&&_0x448d04
};
return _0x48795c['fx']['off']?_0x28934b['duration']=0x0:'number'!=typeof _0x28934b['duration']&&(_0x28934b['duration']in _0x48795c['fx']['speeds']?_0x28934b['duration']=_0x48795c['fx']['speeds'][_0x28934b['duration']]:_0x28934b['duration']=_0x48795c['fx']['speeds']['_default']),null!=_0x28934b['queue']&&!0x0!==_0x28934b['queue']||(_0x28934b['queue']='fx'),_0x28934b['old']=_0x28934b['complete'],_0x28934b['complete']=function(){
_0x48795c['isFunction'](_0x28934b['old'])&&_0x28934b['old']['call'](this),_0x28934b['queue']&&_0x48795c['dequeue'](this,_0x28934b['queue']);

},_0x28934b;

},_0x48795c['fn']['extend']({
'fadeTo':function(_0x38f855,_0x1d4fce,_0x2761ec,_0x1e89ee){
return this['filter'](_0x271b65)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1d4fce
},_0x38f855,_0x2761ec,_0x1e89ee);

},'animate':function(_0x152a3e,_0x5839f5,_0x5c66aa,_0x596538){
var _0x504f4c=_0x48795c['isEmptyObject'](_0x152a3e),_0x1f27c8=_0x48795c['speed'](_0x5839f5,_0x5c66aa,_0x596538);
return _0x5839f5=function(){
var _0x577290=_0x159474(this,_0x48795c['extend']({

},_0x152a3e),_0x1f27c8);
(_0x504f4c||_0x23b0d5['get'](this,'finish'))&&_0x577290['stop'](!0x0);

},(_0x5839f5['finish']=_0x5839f5,_0x504f4c||!0x1===_0x1f27c8['queue']?this['each'](_0x5839f5):this['queue'](_0x1f27c8['queue'],_0x5839f5));

},'stop':function(_0x414025,_0x5dab31,_0x206ce2){
var _0x7e1226=function(_0x5b322f){
var _0x2e935a=_0x5b322f['stop'];
delete _0x5b322f['stop'],_0x2e935a(_0x206ce2);

};
return'string'!=typeof _0x414025&&(_0x206ce2=_0x5dab31,_0x5dab31=_0x414025,_0x414025=void 0x0),_0x5dab31&&!0x1!==_0x414025&&this['queue'](_0x414025||'fx',[]),this['each'](function(){
var _0xd8f8a=!0x0,_0x2cbdfc=null!=_0x414025&&_0x414025+'queueHooks',_0x35aa49=_0x48795c['timers'],_0xec14cb=_0x23b0d5['get'](this);
if(_0x2cbdfc)_0xec14cb[_0x2cbdfc]&&_0xec14cb[_0x2cbdfc]['stop']&&_0x7e1226(_0xec14cb[_0x2cbdfc]);
else{
for(_0x2cbdfc in _0xec14cb)_0xec14cb[_0x2cbdfc]&&_0xec14cb[_0x2cbdfc]['stop']&&_0x8fdbc0['test'](_0x2cbdfc)&&_0x7e1226(_0xec14cb[_0x2cbdfc]);

}for(_0x2cbdfc=_0x35aa49['length'];
_0x2cbdfc--;
)_0x35aa49[_0x2cbdfc]['elem']!==this||null!=_0x414025&&_0x35aa49[_0x2cbdfc]['queue']!==_0x414025||(_0x35aa49[_0x2cbdfc]['anim']['stop'](_0x206ce2),_0xd8f8a=!0x1,_0x35aa49['splice'](_0x2cbdfc,0x1));
!_0xd8f8a&&_0x206ce2||_0x48795c['dequeue'](this,_0x414025);

});

},'finish':function(_0x393861){
return!0x1!==_0x393861&&(_0x393861=_0x393861||'fx'),this['each'](function(){
var _0x16295c,_0x33d789=_0x23b0d5['get'](this),_0x3bc0ac=_0x33d789[_0x393861+'queue'];
_0x16295c=_0x33d789[_0x393861+'queueHooks'];
var _0x11d719=_0x48795c['timers'],_0x1da194=_0x3bc0ac?_0x3bc0ac['length']:0x0;
_0x33d789['finish']=!0x0,_0x48795c['queue'](this,_0x393861,[]),_0x16295c&&_0x16295c['stop']&&_0x16295c['stop']['call'](this,!0x0);
for(_0x16295c=_0x11d719['length'];
_0x16295c--;
)_0x11d719[_0x16295c]['elem']===this&&_0x11d719[_0x16295c]['queue']===_0x393861&&(_0x11d719[_0x16295c]['anim']['stop'](!0x0),_0x11d719['splice'](_0x16295c,0x1));
for(_0x16295c=0x0;
_0x16295c<_0x1da194;
_0x16295c++)_0x3bc0ac[_0x16295c]&&_0x3bc0ac[_0x16295c]['finish']&&_0x3bc0ac[_0x16295c]['finish']['call'](this);
delete _0x33d789['finish'];

});

}
}),_0x48795c['each'](['toggle','show','hide'],function(_0xe7713c,_0x5752d7){
var _0x309be4=_0x48795c['fn'][_0x5752d7];
_0x48795c['fn'][_0x5752d7]=function(_0x13b358,_0x16331b,_0x1f5070){
return null==_0x13b358||'boolean'==typeof _0x13b358?_0x309be4['apply'](this,arguments):this['animate'](_0x42ba26(_0x5752d7,!0x0),_0x13b358,_0x16331b,_0x1f5070);

};

}),_0x48795c['each']({
'slideDown':_0x42ba26('show'),'slideUp':_0x42ba26('hide'),'slideToggle':_0x42ba26('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x1da127,_0x482129){
_0x48795c['fn'][_0x1da127]=function(_0x5cb1a3,_0x1c8784,_0x220a24){
return this['animate'](_0x482129,_0x5cb1a3,_0x1c8784,_0x220a24);

};

}),_0x48795c['timers']=[],_0x48795c['fx']['tick']=function(){
var _0x196c7f,_0x11aa64=0x0,_0x29495e=_0x48795c['timers'];
for(_0x2b2d9c=_0x48795c['now']();
_0x11aa64<_0x29495e['length'];
_0x11aa64++)_0x196c7f=_0x29495e[_0x11aa64],_0x196c7f()||_0x29495e[_0x11aa64]!==_0x196c7f||_0x29495e['splice'](_0x11aa64--,0x1);
_0x29495e['length']||_0x48795c['fx']['stop'](),_0x2b2d9c=void 0x0;

},_0x48795c['fx']['timer']=function(_0x3f74a2){
_0x48795c['timers']['push'](_0x3f74a2),_0x48795c['fx']['start']();

},_0x48795c['fx']['interval']=0xd,_0x48795c['fx']['start']=function(){
_0x915ed0||(_0x915ed0=!0x0,_0x58d618());

},_0x48795c['fx']['stop']=function(){
_0x915ed0=null;

},_0x48795c['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x48795c['fn']['delay']=function(_0x950e1d,_0x122af6){
return _0x950e1d=_0x48795c['fx']?_0x48795c['fx']['speeds'][_0x950e1d]||_0x950e1d:_0x950e1d,_0x122af6=_0x122af6||'fx',this['queue'](_0x122af6,function(_0x264794,_0x73e15){
var _0x1bcc4a=_0x39534d['setTimeout'](_0x264794,_0x950e1d);
_0x73e15['stop']=function(){
_0x39534d['clearTimeout'](_0x1bcc4a);

};

});

};
var _0x27b275=_0x2f5f57['createElement']('input'),_0x8fb81b=_0x2f5f57['createElement']('select')['appendChild'](_0x2f5f57['createElement']('option'));
_0x27b275['type']='checkbox',_0x16d565['checkOn']=''!==_0x27b275['value'],_0x16d565['optSelected']=_0x8fb81b['selected'],_0x27b275=_0x2f5f57['createElement']('input'),_0x27b275['value']='t',_0x27b275['type']='radio',_0x16d565['radioValue']='t'===_0x27b275['value'];
var _0x3f1a77,_0x18aa35=_0x48795c['expr']['attrHandle'];
_0x48795c['fn']['extend']({
'attr':function(_0x3a1379,_0x24095b){
return _0x8ffa56(this,_0x48795c['attr'],_0x3a1379,_0x24095b,0x1<arguments['length']);

},'removeAttr':function(_0x168c38){
return this['each'](function(){
_0x48795c['removeAttr'](this,_0x168c38);

});

}
}),_0x48795c['extend']({
'attr':function(_0x50a042,_0x63e7fa,_0x57f013){
var _0x518711,_0x355cdc,_0x91cc2e=_0x50a042['nodeType'];
if(0x3!==_0x91cc2e&&0x8!==_0x91cc2e&&0x2!==_0x91cc2e)return'undefined'==typeof _0x50a042['getAttribute']?_0x48795c['prop'](_0x50a042,_0x63e7fa,_0x57f013):(0x1===_0x91cc2e&&_0x48795c['isXMLDoc'](_0x50a042)||(_0x355cdc=_0x48795c['attrHooks'][_0x63e7fa['toLowerCase']()]||(_0x48795c['expr']['match']['bool']['test'](_0x63e7fa)?_0x3f1a77:void 0x0)),void 0x0!==_0x57f013?null===_0x57f013?void _0x48795c['removeAttr'](_0x50a042,_0x63e7fa):_0x355cdc&&'set'in _0x355cdc&&void 0x0!==(_0x518711=_0x355cdc['set'](_0x50a042,_0x57f013,_0x63e7fa))?_0x518711:(_0x50a042['setAttribute'](_0x63e7fa,_0x57f013+''),_0x57f013):_0x355cdc&&'get'in _0x355cdc&&null!==(_0x518711=_0x355cdc['get'](_0x50a042,_0x63e7fa))?_0x518711:(_0x518711=_0x48795c['find']['attr'](_0x50a042,_0x63e7fa),null==_0x518711?void 0x0:_0x518711));

},'attrHooks':{
'type':{
'set':function(_0x139e7a,_0x8edd2f){
if(!_0x16d565['radioValue']&&'radio'===_0x8edd2f&&_0x4c24eb(_0x139e7a,'input')){
var _0x329fb7=_0x139e7a['value'];
return _0x139e7a['setAttribute']('type',_0x8edd2f),_0x329fb7&&(_0x139e7a['value']=_0x329fb7),_0x8edd2f;

}
}
}
},'removeAttr':function(_0x35e8ed,_0x82f482){
var _0x13e309,_0x3e796b=0x0,_0x56ed2a=_0x82f482&&_0x82f482['match'](_0xe63c11);
if(_0x56ed2a&&0x1===_0x35e8ed['nodeType']){
for(;
_0x13e309=_0x56ed2a[_0x3e796b++];
)_0x35e8ed['removeAttribute'](_0x13e309);

}
}
}),_0x3f1a77={
'set':function(_0x5a7074,_0x7671da,_0x107c7d){
return!0x1===_0x7671da?_0x48795c['removeAttr'](_0x5a7074,_0x107c7d):_0x5a7074['setAttribute'](_0x107c7d,_0x107c7d),_0x107c7d;

}
},_0x48795c['each'](_0x48795c['expr']['match']['bool']['source']['match'](/\w+/g),function(_0xa259ea,_0xebf114){
var _0x1fdea1=_0x18aa35[_0xebf114]||_0x48795c['find']['attr'];
_0x18aa35[_0xebf114]=function(_0x14f96a,_0x2ed327,_0x3d4cb8){
var _0x2ed770,_0x2c0736,_0x173280=_0x2ed327['toLowerCase']();
return _0x3d4cb8||(_0x2c0736=_0x18aa35[_0x173280],_0x18aa35[_0x173280]=_0x2ed770,_0x2ed770=null!=_0x1fdea1(_0x14f96a,_0x2ed327,_0x3d4cb8)?_0x173280:null,_0x18aa35[_0x173280]=_0x2c0736),_0x2ed770;

};

});
var _0x4923cf=/^(?:input|select|textarea|button)$/i,_0x2d6764=/^(?:a|area)$/i;
_0x48795c['fn']['extend']({
'prop':function(_0x304759,_0x1d4804){
return _0x8ffa56(this,_0x48795c['prop'],_0x304759,_0x1d4804,0x1<arguments['length']);

},'removeProp':function(_0x31ca14){
return this['each'](function(){
delete this[_0x48795c['propFix'][_0x31ca14]||_0x31ca14];

});

}
}),_0x48795c['extend']({
'prop':function(_0x328b44,_0x439b33,_0x91f8ec){
var _0x7ee4f6,_0x24f6f6,_0x763448=_0x328b44['nodeType'];
if(0x3!==_0x763448&&0x8!==_0x763448&&0x2!==_0x763448)return 0x1===_0x763448&&_0x48795c['isXMLDoc'](_0x328b44)||(_0x439b33=_0x48795c['propFix'][_0x439b33]||_0x439b33,_0x24f6f6=_0x48795c['propHooks'][_0x439b33]),void 0x0!==_0x91f8ec?_0x24f6f6&&'set'in _0x24f6f6&&void 0x0!==(_0x7ee4f6=_0x24f6f6['set'](_0x328b44,_0x91f8ec,_0x439b33))?_0x7ee4f6:_0x328b44[_0x439b33]=_0x91f8ec:_0x24f6f6&&'get'in _0x24f6f6&&null!==(_0x7ee4f6=_0x24f6f6['get'](_0x328b44,_0x439b33))?_0x7ee4f6:_0x328b44[_0x439b33];

},'propHooks':{
'tabIndex':{
'get':function(_0x21382c){
var _0x35e0c5=_0x48795c['find']['attr'](_0x21382c,'tabindex');
return _0x35e0c5?parseInt(_0x35e0c5,0xa):_0x4923cf['test'](_0x21382c['nodeName'])||_0x2d6764['test'](_0x21382c['nodeName'])&&_0x21382c['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x16d565['optSelected']||(_0x48795c['propHooks']['selected']={
'get':function(_0x3baeba){
return _0x3baeba=_0x3baeba['parentNode'],(_0x3baeba&&_0x3baeba['parentNode']&&_0x3baeba['parentNode']['selectedIndex'],null);

},'set':function(_0x278907){
_0x278907=_0x278907['parentNode'],_0x278907&&(_0x278907['selectedIndex'],_0x278907['parentNode']&&_0x278907['parentNode']['selectedIndex']);

}
}),_0x48795c['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x48795c['propFix'][this['toLowerCase']()]=this;

}),_0x48795c['fn']['extend']({
'addClass':function(_0xb98145){
var _0x4c8f8f,_0x5e9a58,_0x244e9d,_0xef1fc7,_0x51cfed,_0x150ada,_0xe716fb=0x0;
if(_0x48795c['isFunction'](_0xb98145))return this['each'](function(_0x3188f4){
_0x48795c(this)['addClass'](_0xb98145['call'](this,_0x3188f4,_0x35b7b1(this)));

});
if('string'==typeof _0xb98145&&_0xb98145){
for(_0x4c8f8f=_0xb98145['match'](_0xe63c11)||[];
_0x5e9a58=this[_0xe716fb++];
)if(_0xef1fc7=_0x35b7b1(_0x5e9a58),_0x244e9d=0x1===_0x5e9a58['nodeType']&&'\x20'+_0xbe4bde(_0xef1fc7)+'\x20'){
for(_0x150ada=0x0;
_0x51cfed=_0x4c8f8f[_0x150ada++];
)0x0>_0x244e9d['indexOf']('\x20'+_0x51cfed+'\x20')&&(_0x244e9d+=_0x51cfed+'\x20');
_0x244e9d=_0xbe4bde(_0x244e9d),_0xef1fc7!==_0x244e9d&&_0x5e9a58['setAttribute']('class',_0x244e9d);

}
}return this;

},'removeClass':function(_0x4fdb50){
var _0x5965cd,_0x5658c8,_0x36a5d9,_0x463452,_0x43c8fd,_0x25cb91,_0x446d61=0x0;
if(_0x48795c['isFunction'](_0x4fdb50))return this['each'](function(_0x22beaf){
_0x48795c(this)['removeClass'](_0x4fdb50['call'](this,_0x22beaf,_0x35b7b1(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x4fdb50&&_0x4fdb50){
for(_0x5965cd=_0x4fdb50['match'](_0xe63c11)||[];
_0x5658c8=this[_0x446d61++];
)if(_0x463452=_0x35b7b1(_0x5658c8),_0x36a5d9=0x1===_0x5658c8['nodeType']&&'\x20'+_0xbe4bde(_0x463452)+'\x20'){
for(_0x25cb91=0x0;
_0x43c8fd=_0x5965cd[_0x25cb91++];
)for(;
-0x1<_0x36a5d9['indexOf']('\x20'+_0x43c8fd+'\x20');
)_0x36a5d9=_0x36a5d9['replace']('\x20'+_0x43c8fd+'\x20','\x20');
_0x36a5d9=_0xbe4bde(_0x36a5d9),_0x463452!==_0x36a5d9&&_0x5658c8['setAttribute']('class',_0x36a5d9);

}
}return this;

},'toggleClass':function(_0x1dff30,_0x173343){
var _0x1a5894=typeof _0x1dff30;
return'boolean'==typeof _0x173343&&'string'===_0x1a5894?_0x173343?this['addClass'](_0x1dff30):this['removeClass'](_0x1dff30):_0x48795c['isFunction'](_0x1dff30)?this['each'](function(_0x4c7620){
_0x48795c(this)['toggleClass'](_0x1dff30['call'](this,_0x4c7620,_0x35b7b1(this),_0x173343),_0x173343);

}):this['each'](function(){
var _0x1a3288,_0x1e4967,_0x3f9090,_0x2d2da8;
if('string'===_0x1a5894){
_0x1e4967=0x0,_0x3f9090=_0x48795c(this);
for(_0x2d2da8=_0x1dff30['match'](_0xe63c11)||[];
_0x1a3288=_0x2d2da8[_0x1e4967++];
)_0x3f9090['hasClass'](_0x1a3288)?_0x3f9090['removeClass'](_0x1a3288):_0x3f9090['addClass'](_0x1a3288);

}else void 0x0!==_0x1dff30&&'boolean'!==_0x1a5894||(_0x1a3288=_0x35b7b1(this),_0x1a3288&&_0x23b0d5['set'](this,'__className__',_0x1a3288),this['setAttribute']&&this['setAttribute']('class',_0x1a3288||!0x1===_0x1dff30?'':_0x23b0d5['get'](this,'__className__')||''));

});

},'hasClass':function(_0x5e93f3){
var _0x1d5c80,_0x43d308=0x0;
for(_0x5e93f3='\x20'+_0x5e93f3+'\x20';
_0x1d5c80=this[_0x43d308++];
)if(0x1===_0x1d5c80['nodeType']&&-0x1<('\x20'+_0xbe4bde(_0x35b7b1(_0x1d5c80))+'\x20')['indexOf'](_0x5e93f3))return!0x0;
return!0x1;

}
});
var _0x28cad2=/\r/g;
_0x48795c['fn']['extend']({
'val':function(_0x45e1c4){
var _0x26ac6c,_0x3b0ec0,_0xbbe52d,_0xc65a81=this[0x0];
if(arguments['length'])return _0xbbe52d=_0x48795c['isFunction'](_0x45e1c4),this['each'](function(_0x3a1f50){
var _0x4a8311;
0x1===this['nodeType']&&(_0x4a8311=_0xbbe52d?_0x45e1c4['call'](this,_0x3a1f50,_0x48795c(this)['val']()):_0x45e1c4,null==_0x4a8311?_0x4a8311='':'number'==typeof _0x4a8311?_0x4a8311+='':Array['isArray'](_0x4a8311)&&(_0x4a8311=_0x48795c['map'](_0x4a8311,function(_0x4f5b80){
return null==_0x4f5b80?'':_0x4f5b80+'';

})),_0x26ac6c=_0x48795c['valHooks'][this['type']]||_0x48795c['valHooks'][this['nodeName']['toLowerCase']()],_0x26ac6c&&'set'in _0x26ac6c&&void 0x0!==_0x26ac6c['set'](this,_0x4a8311,'value')||(this['value']=_0x4a8311));

});
if(_0xc65a81)return _0x26ac6c=_0x48795c['valHooks'][_0xc65a81['type']]||_0x48795c['valHooks'][_0xc65a81['nodeName']['toLowerCase']()],_0x26ac6c&&'get'in _0x26ac6c&&void 0x0!==(_0x3b0ec0=_0x26ac6c['get'](_0xc65a81,'value'))?_0x3b0ec0:(_0x3b0ec0=_0xc65a81['value'],'string'==typeof _0x3b0ec0?_0x3b0ec0['replace'](_0x28cad2,''):null==_0x3b0ec0?'':_0x3b0ec0);

}
}),_0x48795c['extend']({
'valHooks':{
'option':{
'get':function(_0x413994){
var _0x319b61=_0x48795c['find']['attr'](_0x413994,'value');
return null!=_0x319b61?_0x319b61:_0xbe4bde(_0x48795c['text'](_0x413994));

}
},'select':{
'get':function(_0xfb4e3f){
var _0x2f1605,_0x433d33,_0xe593f5=_0xfb4e3f['options'],_0x250e04=_0xfb4e3f['selectedIndex'],_0x1fed4b='select-one'===_0xfb4e3f['type'],_0x42ae57=_0x1fed4b?null:[],_0xa526d2=_0x1fed4b?_0x250e04+0x1:_0xe593f5['length'];
for(_0x433d33=0x0>_0x250e04?_0xa526d2:_0x1fed4b?_0x250e04:0x0;
_0x433d33<_0xa526d2;
_0x433d33++)if(_0x2f1605=_0xe593f5[_0x433d33],(_0x2f1605['selected']||_0x433d33===_0x250e04)&&!_0x2f1605['disabled']&&(!_0x2f1605['parentNode']['disabled']||!_0x4c24eb(_0x2f1605['parentNode'],'optgroup'))){
if(_0xfb4e3f=_0x48795c(_0x2f1605)['val'](),_0x1fed4b)return _0xfb4e3f;
_0x42ae57['push'](_0xfb4e3f);

}return _0x42ae57;

},'set':function(_0x2c5caa,_0x54f8b8){
for(var _0xaba4ed,_0x4bd94d,_0x329def=_0x2c5caa['options'],_0x4daff9=_0x48795c['makeArray'](_0x54f8b8),_0xce4ae=_0x329def['length'];
_0xce4ae--;
)_0x4bd94d=_0x329def[_0xce4ae],(_0x4bd94d['selected']=-0x1<_0x48795c['inArray'](_0x48795c['valHooks']['option']['get'](_0x4bd94d),_0x4daff9))&&(_0xaba4ed=!0x0);
return _0xaba4ed||(_0x2c5caa['selectedIndex']=-0x1),_0x4daff9;

}
}
}
}),_0x48795c['each'](['radio','checkbox'],function(){
_0x48795c['valHooks'][this]={
'set':function(_0x4f25fa,_0x5e3453){
if(Array['isArray'](_0x5e3453))return _0x4f25fa['checked']=-0x1<_0x48795c['inArray'](_0x48795c(_0x4f25fa)['val'](),_0x5e3453);

}
},_0x16d565['checkOn']||(_0x48795c['valHooks'][this]['get']=function(_0x2aeca5){
return null===_0x2aeca5['getAttribute']('value')?'on':_0x2aeca5['value'];

});

});
var _0x4ae859=/^(?:focusinfocus|focusoutblur)$/;
_0x48795c['extend'](_0x48795c['event'],{
'trigger':function(_0x20de30,_0x26c161,_0x61004,_0xa25b43){
var _0x43bb85,_0x237264,_0x2f01af,_0x3e3a61,_0x42ae15,_0x2b6209,_0x2e8d11,_0x4db130=[_0x61004||_0x2f5f57],_0x2e0359=_0x2fdd4a['call'](_0x20de30,'type')?_0x20de30['type']:_0x20de30;
_0x43bb85=_0x2fdd4a['call'](_0x20de30,'namespace')?_0x20de30['namespace']['split']('.'):[];
if(_0x237264=_0x2f01af=_0x61004=_0x61004||_0x2f5f57,0x3!==_0x61004['nodeType']&&0x8!==_0x61004['nodeType']&&!_0x4ae859['test'](_0x2e0359+_0x48795c['event']['triggered'])&&(-0x1<_0x2e0359['indexOf']('.')&&(_0x43bb85=_0x2e0359['split']('.'),_0x2e0359=_0x43bb85['shift'](),_0x43bb85['sort']()),_0x42ae15=0x0>_0x2e0359['indexOf'](':')&&'on'+_0x2e0359,_0x20de30=_0x20de30[_0x48795c['expando']]?_0x20de30:new _0x48795c['Event'](_0x2e0359,'object'==typeof _0x20de30&&_0x20de30),_0x20de30['isTrigger']=_0xa25b43?0x2:0x3,_0x20de30['namespace']=_0x43bb85['join']('.'),_0x20de30['rnamespace']=_0x20de30['namespace']?RegExp('(^|\x5c.)'+_0x43bb85['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x20de30['result']=void 0x0,_0x20de30['target']||(_0x20de30['target']=_0x61004),_0x26c161=null==_0x26c161?[_0x20de30]:_0x48795c['makeArray'](_0x26c161,[_0x20de30]),_0x2e8d11=_0x48795c['event']['special'][_0x2e0359]||{

},_0xa25b43||!_0x2e8d11['trigger']||!0x1!==_0x2e8d11['trigger']['apply'](_0x61004,_0x26c161))){
if(!_0xa25b43&&!_0x2e8d11['noBubble']&&!_0x48795c['isWindow'](_0x61004)){
_0x3e3a61=_0x2e8d11['delegateType']||_0x2e0359;
for(_0x4ae859['test'](_0x3e3a61+_0x2e0359)||(_0x237264=_0x237264['parentNode']);
_0x237264;
_0x237264=_0x237264['parentNode'])_0x4db130['push'](_0x237264),_0x2f01af=_0x237264;
_0x2f01af===(_0x61004['ownerDocument']||_0x2f5f57)&&_0x4db130['push'](_0x2f01af['defaultView']||_0x2f01af['parentWindow']||_0x39534d);

}for(_0x43bb85=0x0;
(_0x237264=_0x4db130[_0x43bb85++])&&!_0x20de30['isPropagationStopped']();
)_0x20de30['type']=0x1<_0x43bb85?_0x3e3a61:_0x2e8d11['bindType']||_0x2e0359,(_0x2b6209=(_0x23b0d5['get'](_0x237264,'events')||{

})[_0x20de30['type']]&&_0x23b0d5['get'](_0x237264,'handle'))&&_0x2b6209['apply'](_0x237264,_0x26c161),(_0x2b6209=_0x42ae15&&_0x237264[_0x42ae15])&&_0x2b6209['apply']&&_0x28d8a3(_0x237264)&&(_0x20de30['result']=_0x2b6209['apply'](_0x237264,_0x26c161),!0x1===_0x20de30['result']&&_0x20de30['preventDefault']());
return _0x20de30['type']=_0x2e0359,_0xa25b43||_0x20de30['isDefaultPrevented']()||_0x2e8d11['_default']&&!0x1!==_0x2e8d11['_default']['apply'](_0x4db130['pop'](),_0x26c161)||!_0x28d8a3(_0x61004)||_0x42ae15&&_0x48795c['isFunction'](_0x61004[_0x2e0359])&&!_0x48795c['isWindow'](_0x61004)&&(_0x2f01af=_0x61004[_0x42ae15],_0x2f01af&&(_0x61004[_0x42ae15]=null),_0x48795c['event']['triggered']=_0x2e0359,_0x61004[_0x2e0359](),_0x48795c['event']['triggered']=void 0x0,_0x2f01af&&(_0x61004[_0x42ae15]=_0x2f01af)),_0x20de30['result'];

}
},'simulate':function(_0xdaf2f7,_0x3cbd8e,_0x45a754){
_0xdaf2f7=_0x48795c['extend'](new _0x48795c['Event'](),_0x45a754,{
'type':_0xdaf2f7,'isSimulated':!0x0
}),_0x48795c['event']['trigger'](_0xdaf2f7,null,_0x3cbd8e);

}
}),_0x48795c['fn']['extend']({
'trigger':function(_0x5a7dd8,_0x54be64){
return this['each'](function(){
_0x48795c['event']['trigger'](_0x5a7dd8,_0x54be64,this);

});

},'triggerHandler':function(_0x1af022,_0x3e7d24){
var _0x408ecf=this[0x0];
if(_0x408ecf)return _0x48795c['event']['trigger'](_0x1af022,_0x3e7d24,_0x408ecf,!0x0);

}
}),_0x48795c['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x324fab,_0x67f488){
_0x48795c['fn'][_0x67f488]=function(_0x4649a6,_0x405af3){
return 0x0<arguments['length']?this['on'](_0x67f488,null,_0x4649a6,_0x405af3):this['trigger'](_0x67f488);

};

}),_0x48795c['fn']['extend']({
'hover':function(_0x409346,_0x5db44e){
return this['mouseenter'](_0x409346)['mouseleave'](_0x5db44e||_0x409346);

}
}),_0x16d565['focusin']='onfocusin'in _0x39534d,_0x16d565['focusin']||_0x48795c['each']({
'focus':'focusin','blur':'focusout'
},function(_0x1506ed,_0x2a5d31){
var _0x208dce=function(_0x4551b7){
_0x48795c['event']['simulate'](_0x2a5d31,_0x4551b7['target'],_0x48795c['event']['fix'](_0x4551b7));

};
_0x48795c['event']['special'][_0x2a5d31]={
'setup':function(){
var _0x256ff9=this['ownerDocument']||this,_0x561366=_0x23b0d5['access'](_0x256ff9,_0x2a5d31);
_0x561366||_0x256ff9['addEventListener'](_0x1506ed,_0x208dce,!0x0),_0x23b0d5['access'](_0x256ff9,_0x2a5d31,(_0x561366||0x0)+0x1);

},'teardown':function(){
var _0x136362=this['ownerDocument']||this,_0x52ba2d=_0x23b0d5['access'](_0x136362,_0x2a5d31)-0x1;
_0x52ba2d?_0x23b0d5['access'](_0x136362,_0x2a5d31,_0x52ba2d):(_0x136362['removeEventListener'](_0x1506ed,_0x208dce,!0x0),_0x23b0d5['remove'](_0x136362,_0x2a5d31));

}
};

});
var _0x34ce6a=_0x39534d['location'],_0x20c565=_0x48795c['now'](),_0x27254b=/\?/;
_0x48795c['parseXML']=function(_0x4f6e68){
var _0x1bf1df;
if(!_0x4f6e68||'string'!=typeof _0x4f6e68)return null;
try{
_0x1bf1df=new _0x39534d['DOMParser']()['parseFromString'](_0x4f6e68,'text/xml');

}catch(_0x46afa3){
_0x1bf1df=void 0x0;

}return _0x1bf1df&&!_0x1bf1df['getElementsByTagName']('parsererror')['length']||_0x48795c['error']('Invalid\x20XML:\x20'+_0x4f6e68),_0x1bf1df;

};
var _0xfb5c68=/\[\]$/,_0x2b9617=/\r?\n/g,_0x26b72a=/^(?:submit|button|image|reset|file)$/i,_0x1c3dd3=/^(?:input|select|textarea|keygen)/i;
_0x48795c['param']=function(_0x53a3c9,_0x7c72a8){
var _0x1582ce,_0x50ab96=[],_0x22452a=function(_0x27868f,_0x9ac45a){
var _0x500619=_0x48795c['isFunction'](_0x9ac45a)?_0x9ac45a():_0x9ac45a;
_0x50ab96[_0x50ab96['length']]=encodeURIComponent(_0x27868f)+'='+encodeURIComponent(null==_0x500619?'':_0x500619);

};
if(Array['isArray'](_0x53a3c9)||_0x53a3c9['jquery']&&!_0x48795c['isPlainObject'](_0x53a3c9))_0x48795c['each'](_0x53a3c9,function(){
_0x22452a(this['name'],this['value']);

});
else{
for(_0x1582ce in _0x53a3c9)_0xc6c17(_0x1582ce,_0x53a3c9[_0x1582ce],_0x7c72a8,_0x22452a);

}return _0x50ab96['join']('&');

},_0x48795c['fn']['extend']({
'serialize':function(){
return _0x48795c['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xf3cff5=_0x48795c['prop'](this,'elements');
return _0xf3cff5?_0x48795c['makeArray'](_0xf3cff5):this;

})['filter'](function(){
var _0x38fb5a=this['type'];
return this['name']&&!_0x48795c(this)['is'](':disabled')&&_0x1c3dd3['test'](this['nodeName'])&&!_0x26b72a['test'](_0x38fb5a)&&(this['checked']||!_0xe78e9a['test'](_0x38fb5a));

})['map'](function(_0xe5f312,_0x3013a6){
var _0x9860b8=_0x48795c(this)['val']();
return null==_0x9860b8?null:Array['isArray'](_0x9860b8)?_0x48795c['map'](_0x9860b8,function(_0x37318e){
return{
'name':_0x3013a6['name'],'value':_0x37318e['replace'](_0x2b9617,'\x0d\x0a')
};

}):{
'name':_0x3013a6['name'],'value':_0x9860b8['replace'](_0x2b9617,'\x0d\x0a')
};

})['get']();

}
});
var _0x1ec218=/%20/g,_0x54b101=/#.*$/,_0x2058a4=/([?&])_=[^&]*/,_0x4be3d8=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x31d467=/^(?:GET|HEAD)$/,_0x38f82b=/^\/\//,_0x23a850={

},_0x3da488={

},_0x347c7a='*/'['concat']('*'),_0x190204=_0x2f5f57['createElement']('a');
_0x190204['href']=_0x34ce6a['href'],_0x48795c['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x34ce6a['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x34ce6a['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x347c7a,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x48795c['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x162e08,_0x3bf706){
return _0x3bf706?_0x2d35fb(_0x2d35fb(_0x162e08,_0x48795c['ajaxSettings']),_0x3bf706):_0x2d35fb(_0x48795c['ajaxSettings'],_0x162e08);

},'ajaxPrefilter':_0x3d498d(_0x23a850),'ajaxTransport':_0x3d498d(_0x3da488),'ajax':function(_0x5c4244,_0xc19c3a){
function _0x560999(_0x3c2e0b,_0x107cab,_0x4c7709,_0xbb387a){
var _0x15a960,_0x3f6302,_0x29089a,_0x226302,_0x409b24=_0x107cab;
if(!_0x5704f0){
_0x5704f0=!0x0,_0x5e80ae&&_0x39534d['clearTimeout'](_0x5e80ae),_0x144e8f=void 0x0,_0xb12a2e=_0xbb387a||'',_0x40acc3['readyState']=0x0<_0x3c2e0b?0x4:0x0,_0xbb387a=0xc8<=_0x3c2e0b&&0x12c>_0x3c2e0b||0x130===_0x3c2e0b;
if(_0x4c7709){
_0x29089a=_0x1ed3e6;
for(var _0x3d969a=_0x40acc3,_0x44068c,_0x4c1427,_0x3136bb,_0x37ae9a,_0x185365=_0x29089a['contents'],_0x177148=_0x29089a['dataTypes'];
'*'===_0x177148[0x0];
)_0x177148['shift'](),void 0x0===_0x44068c&&(_0x44068c=_0x29089a['mimeType']||_0x3d969a['getResponseHeader']('Content-Type'));
if(_0x44068c){
for(_0x4c1427 in _0x185365)if(_0x185365[_0x4c1427]&&_0x185365[_0x4c1427]['test'](_0x44068c)){
_0x177148['unshift'](_0x4c1427);
break;

}
}if(_0x177148[0x0]in _0x4c7709)_0x3136bb=_0x177148[0x0];
else{
for(_0x4c1427 in _0x4c7709){
if(!_0x177148[0x0]||_0x29089a['converters'][_0x4c1427+'\x20'+_0x177148[0x0]]){
_0x3136bb=_0x4c1427;
break;

}_0x37ae9a||(_0x37ae9a=_0x4c1427);

}_0x3136bb=_0x3136bb||_0x37ae9a;

}_0x29089a=_0x4c7709=_0x3136bb?(_0x3136bb!==_0x177148[0x0]&&_0x177148['unshift'](_0x3136bb),_0x4c7709[_0x3136bb]):void 0x0;

}var _0x3d3203;
_0x1267cf:{
_0x4c7709=_0x1ed3e6,_0x44068c=_0x29089a,_0x4c1427=_0x40acc3,_0x3136bb=_0xbb387a;
var _0x8f21ce,_0x3fbbce,_0x5af18d;
_0x29089a={

},_0x3d969a=_0x4c7709['dataTypes']['slice']();
if(_0x3d969a[0x1]){
for(_0x8f21ce in _0x4c7709['converters'])_0x29089a[_0x8f21ce['toLowerCase']()]=_0x4c7709['converters'][_0x8f21ce];

}for(_0x37ae9a=_0x3d969a['shift']();
_0x37ae9a;
)if(_0x4c7709['responseFields'][_0x37ae9a]&&(_0x4c1427[_0x4c7709['responseFields'][_0x37ae9a]]=_0x44068c),!_0x5af18d&&_0x3136bb&&_0x4c7709['dataFilter']&&(_0x44068c=_0x4c7709['dataFilter'](_0x44068c,_0x4c7709['dataType'])),_0x5af18d=_0x37ae9a,_0x37ae9a=_0x3d969a['shift']()){
if('*'===_0x37ae9a)_0x37ae9a=_0x5af18d;
else{
if('*'!==_0x5af18d&&_0x5af18d!==_0x37ae9a){
if(_0x8f21ce=_0x29089a[_0x5af18d+'\x20'+_0x37ae9a]||_0x29089a['*\x20'+_0x37ae9a],!_0x8f21ce){
for(_0x3d3203 in _0x29089a)if(_0x3fbbce=_0x3d3203['split']('\x20'),_0x3fbbce[0x1]===_0x37ae9a&&(_0x8f21ce=_0x29089a[_0x5af18d+'\x20'+_0x3fbbce[0x0]]||_0x29089a['*\x20'+_0x3fbbce[0x0]])){
!0x0===_0x8f21ce?_0x8f21ce=_0x29089a[_0x3d3203]:!0x0!==_0x29089a[_0x3d3203]&&(_0x37ae9a=_0x3fbbce[0x0],_0x3d969a['unshift'](_0x3fbbce[0x1]));
break;

}
}if(!0x0!==_0x8f21ce){
if(_0x8f21ce&&_0x4c7709['throws'])_0x44068c=_0x8f21ce(_0x44068c);
else try{
_0x44068c=_0x8f21ce(_0x44068c);

}catch(_0x441982){
_0x3d3203={
'state':'parsererror','error':_0x8f21ce?_0x441982:'No\x20conversion\x20from\x20'+_0x5af18d+'\x20to\x20'+_0x37ae9a
};
break _0x1267cf;

}
}
}
}
}_0x3d3203={
'state':'success','data':_0x44068c
};

}_0x29089a=_0x3d3203,_0xbb387a?(_0x1ed3e6['ifModified']&&(_0x226302=_0x40acc3['getResponseHeader']('Last-Modified'),_0x226302&&(_0x48795c['lastModified'][_0x5c3d18]=_0x226302),_0x226302=_0x40acc3['getResponseHeader']('etag'),_0x226302&&(_0x48795c['etag'][_0x5c3d18]=_0x226302)),0xcc===_0x3c2e0b||'HEAD'===_0x1ed3e6['type']?_0x409b24='nocontent':0x130===_0x3c2e0b?_0x409b24='notmodified':(_0x409b24=_0x29089a['state'],_0x15a960=_0x29089a['data'],_0x3f6302=_0x29089a['error'],_0xbb387a=!_0x3f6302)):(_0x3f6302=_0x409b24,!_0x3c2e0b&&_0x409b24||(_0x409b24='error',0x0>_0x3c2e0b&&(_0x3c2e0b=0x0))),_0x40acc3['status']=_0x3c2e0b,_0x40acc3['statusText']=(_0x107cab||_0x409b24)+'',_0xbb387a?_0x2f129e['resolveWith'](_0xe69a4a,[_0x15a960,_0x409b24,_0x40acc3]):_0x2f129e['rejectWith'](_0xe69a4a,[_0x40acc3,_0x409b24,_0x3f6302]),_0x40acc3['statusCode'](_0x4a3270),_0x4a3270=void 0x0,_0x29cce8&&_0x839192['trigger'](_0xbb387a?'ajaxSuccess':'ajaxError',[_0x40acc3,_0x1ed3e6,_0xbb387a?_0x15a960:_0x3f6302]),_0x2c8b1d['fireWith'](_0xe69a4a,[_0x40acc3,_0x409b24]),_0x29cce8&&(_0x839192['trigger']('ajaxComplete',[_0x40acc3,_0x1ed3e6]),--_0x48795c['active']||_0x48795c['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x5c4244&&(_0xc19c3a=_0x5c4244,_0x5c4244=void 0x0),_0xc19c3a=_0xc19c3a||{

};
var _0x144e8f,_0x5c3d18,_0xb12a2e,_0x290c1a,_0x5e80ae,_0x5b1b44,_0x5704f0,_0x29cce8,_0x4b0385,_0x4763d3,_0x1ed3e6=_0x48795c['ajaxSetup']({

},_0xc19c3a),_0xe69a4a=_0x1ed3e6['context']||_0x1ed3e6,_0x839192=_0x1ed3e6['context']&&(_0xe69a4a['nodeType']||_0xe69a4a['jquery'])?_0x48795c(_0xe69a4a):_0x48795c['event'],_0x2f129e=_0x48795c['Deferred'](),_0x2c8b1d=_0x48795c['Callbacks']('once\x20memory'),_0x4a3270=_0x1ed3e6['statusCode']||{

},_0x3f31c1={

},_0x563070={

},_0x32d51a='canceled',_0x40acc3={
'readyState':0x0,'getResponseHeader':function(_0x4f21c2){
var _0x1ef3c1;
if(_0x5704f0){
if(!_0x290c1a){
for(_0x290c1a={

};
_0x1ef3c1=_0x4be3d8['exec'](_0xb12a2e);
)_0x290c1a[_0x1ef3c1[0x1]['toLowerCase']()]=_0x1ef3c1[0x2];

}_0x1ef3c1=_0x290c1a[_0x4f21c2['toLowerCase']()];

}return null==_0x1ef3c1?null:_0x1ef3c1;

},'getAllResponseHeaders':function(){
return _0x5704f0?_0xb12a2e:null;

},'setRequestHeader':function(_0x18e581,_0x4e4b9e){
return null==_0x5704f0&&(_0x18e581=_0x563070[_0x18e581['toLowerCase']()]=_0x563070[_0x18e581['toLowerCase']()]||_0x18e581,_0x3f31c1[_0x18e581]=_0x4e4b9e),this;

},'overrideMimeType':function(_0x46761c){
return null==_0x5704f0&&(_0x1ed3e6['mimeType']=_0x46761c),this;

},'statusCode':function(_0x5c0cd9){
var _0x363cdb;
if(_0x5c0cd9){
if(_0x5704f0)_0x40acc3['always'](_0x5c0cd9[_0x40acc3['status']]);
else{
for(_0x363cdb in _0x5c0cd9)_0x4a3270[_0x363cdb]=[_0x4a3270[_0x363cdb],_0x5c0cd9[_0x363cdb]];

}
}return this;

},'abort':function(_0x47323f){
return _0x47323f=_0x47323f||_0x32d51a,(_0x144e8f&&_0x144e8f['abort'](_0x47323f),_0x560999(0x0,_0x47323f),this);

}
};
if(_0x2f129e['promise'](_0x40acc3),_0x1ed3e6['url']=((_0x5c4244||_0x1ed3e6['url']||_0x34ce6a['href'])+'')['replace'](_0x38f82b,_0x34ce6a['protocol']+'//'),_0x1ed3e6['type']=_0xc19c3a['method']||_0xc19c3a['type']||_0x1ed3e6['method']||_0x1ed3e6['type'],_0x1ed3e6['dataTypes']=(_0x1ed3e6['dataType']||'*')['toLowerCase']()['match'](_0xe63c11)||[''],null==_0x1ed3e6['crossDomain']){
_0x5b1b44=_0x2f5f57['createElement']('a');
try{
_0x5b1b44['href']=_0x1ed3e6['url'],_0x5b1b44['href']=_0x5b1b44['href'],_0x1ed3e6['crossDomain']=_0x190204['protocol']+'//'+_0x190204['host']!=_0x5b1b44['protocol']+'//'+_0x5b1b44['host'];

}catch(_0x12da10){
_0x1ed3e6['crossDomain']=!0x0;

}
}if(_0x1ed3e6['data']&&_0x1ed3e6['processData']&&'string'!=typeof _0x1ed3e6['data']&&(_0x1ed3e6['data']=_0x48795c['param'](_0x1ed3e6['data'],_0x1ed3e6['traditional'])),_0x5743a4(_0x23a850,_0x1ed3e6,_0xc19c3a,_0x40acc3),_0x5704f0)return _0x40acc3;
(_0x29cce8=_0x48795c['event']&&_0x1ed3e6['global'])&&0x0===_0x48795c['active']++&&_0x48795c['event']['trigger']('ajaxStart'),_0x1ed3e6['type']=_0x1ed3e6['type']['toUpperCase'](),_0x1ed3e6['hasContent']=!_0x31d467['test'](_0x1ed3e6['type']),_0x5c3d18=_0x1ed3e6['url']['replace'](_0x54b101,''),_0x1ed3e6['hasContent']?_0x1ed3e6['data']&&_0x1ed3e6['processData']&&0x0===(_0x1ed3e6['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x1ed3e6['data']=_0x1ed3e6['data']['replace'](_0x1ec218,'+')):(_0x4763d3=_0x1ed3e6['url']['slice'](_0x5c3d18['length']),_0x1ed3e6['data']&&(_0x5c3d18+=(_0x27254b['test'](_0x5c3d18)?'&':'?')+_0x1ed3e6['data'],delete _0x1ed3e6['data']),!0x1===_0x1ed3e6['cache']&&(_0x5c3d18=_0x5c3d18['replace'](_0x2058a4,'$1'),_0x4763d3=(_0x27254b['test'](_0x5c3d18)?'&':'?')+'_='+_0x20c565++ +_0x4763d3),_0x1ed3e6['url']=_0x5c3d18+_0x4763d3),_0x1ed3e6['ifModified']&&(_0x48795c['lastModified'][_0x5c3d18]&&_0x40acc3['setRequestHeader']('If-Modified-Since',_0x48795c['lastModified'][_0x5c3d18]),_0x48795c['etag'][_0x5c3d18]&&_0x40acc3['setRequestHeader']('If-None-Match',_0x48795c['etag'][_0x5c3d18])),(_0x1ed3e6['data']&&_0x1ed3e6['hasContent']&&!0x1!==_0x1ed3e6['contentType']||_0xc19c3a['contentType'])&&_0x40acc3['setRequestHeader']('Content-Type',_0x1ed3e6['contentType']),_0x40acc3['setRequestHeader']('Accept',_0x1ed3e6['dataTypes'][0x0]&&_0x1ed3e6['accepts'][_0x1ed3e6['dataTypes'][0x0]]?_0x1ed3e6['accepts'][_0x1ed3e6['dataTypes'][0x0]]+('*'!==_0x1ed3e6['dataTypes'][0x0]?',\x20'+_0x347c7a+';
\x20q=0.01':''):_0x1ed3e6['accepts']['*']);
for(_0x4b0385 in _0x1ed3e6['headers'])_0x40acc3['setRequestHeader'](_0x4b0385,_0x1ed3e6['headers'][_0x4b0385]);
if(_0x1ed3e6['beforeSend']&&(!0x1===_0x1ed3e6['beforeSend']['call'](_0xe69a4a,_0x40acc3,_0x1ed3e6)||_0x5704f0))return _0x40acc3['abort']();
if(_0x32d51a='abort',_0x2c8b1d['add'](_0x1ed3e6['complete']),_0x40acc3['done'](_0x1ed3e6['success']),_0x40acc3['fail'](_0x1ed3e6['error']),_0x144e8f=_0x5743a4(_0x3da488,_0x1ed3e6,_0xc19c3a,_0x40acc3)){
if(_0x40acc3['readyState']=0x1,_0x29cce8&&_0x839192['trigger']('ajaxSend',[_0x40acc3,_0x1ed3e6]),_0x5704f0)return _0x40acc3;
_0x1ed3e6['async']&&0x0<_0x1ed3e6['timeout']&&(_0x5e80ae=_0x39534d['setTimeout'](function(){
_0x40acc3['abort']('timeout');

},_0x1ed3e6['timeout']));
try{
_0x5704f0=!0x1,_0x144e8f['send'](_0x3f31c1,_0x560999);

}catch(_0x4d67ad){
if(_0x5704f0)throw _0x4d67ad;
_0x560999(-0x1,_0x4d67ad);

}
}else _0x560999(-0x1,'No\x20Transport');
return _0x40acc3;

},'getJSON':function(_0x113de7,_0x59d150,_0x7fe3e7){
return _0x48795c['get'](_0x113de7,_0x59d150,_0x7fe3e7,'json');

},'getScript':function(_0x55c3f9,_0x117c68){
return _0x48795c['get'](_0x55c3f9,void 0x0,_0x117c68,'script');

}
}),_0x48795c['each'](['get','post'],function(_0x56e85f,_0xf6f1e4){
_0x48795c[_0xf6f1e4]=function(_0x1241fc,_0x50f369,_0x5f5b10,_0x352165){
return _0x48795c['isFunction'](_0x50f369)&&(_0x352165=_0x352165||_0x5f5b10,_0x5f5b10=_0x50f369,_0x50f369=void 0x0),_0x48795c['ajax'](_0x48795c['extend']({
'url':_0x1241fc,'type':_0xf6f1e4,'dataType':_0x352165,'data':_0x50f369,'success':_0x5f5b10
},_0x48795c['isPlainObject'](_0x1241fc)&&_0x1241fc));

};

}),_0x48795c['_evalUrl']=function(_0x43ba7e){
return _0x48795c['ajax']({
'url':_0x43ba7e,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x48795c['fn']['extend']({
'wrapAll':function(_0x2b1a2a){
var _0x5db6cd;
return this[0x0]&&(_0x48795c['isFunction'](_0x2b1a2a)&&(_0x2b1a2a=_0x2b1a2a['call'](this[0x0])),_0x5db6cd=_0x48795c(_0x2b1a2a,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x5db6cd['insertBefore'](this[0x0]),_0x5db6cd['map'](function(){
for(var _0x36baaf=this;
_0x36baaf['firstElementChild'];
)_0x36baaf=_0x36baaf['firstElementChild'];
return _0x36baaf;

})['append'](this)),this;

},'wrapInner':function(_0x2364d4){
return _0x48795c['isFunction'](_0x2364d4)?this['each'](function(_0x5e3a5c){
_0x48795c(this)['wrapInner'](_0x2364d4['call'](this,_0x5e3a5c));

}):this['each'](function(){
var _0x363801=_0x48795c(this),_0x490ff9=_0x363801['contents']();
_0x490ff9['length']?_0x490ff9['wrapAll'](_0x2364d4):_0x363801['append'](_0x2364d4);

});

},'wrap':function(_0x5179ae){
var _0x2a9bd7=_0x48795c['isFunction'](_0x5179ae);
return this['each'](function(_0x3cf4b1){
_0x48795c(this)['wrapAll'](_0x2a9bd7?_0x5179ae['call'](this,_0x3cf4b1):_0x5179ae);

});

},'unwrap':function(_0x59b217){
return this['parent'](_0x59b217)['not']('body')['each'](function(){
_0x48795c(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x48795c['expr']['pseudos']['hidden']=function(_0x18f137){
return!_0x48795c['expr']['pseudos']['visible'](_0x18f137);

},_0x48795c['expr']['pseudos']['visible']=function(_0x9bfe52){
return!(!_0x9bfe52['offsetWidth']&&!_0x9bfe52['offsetHeight']&&!_0x9bfe52['getClientRects']()['length']);

},_0x48795c['ajaxSettings']['xhr']=function(){
try{
return new _0x39534d['XMLHttpRequest']();

}catch(_0x1f633d){

}
};
var _0x1c6286={
'0':0xc8,0x4c7:0xcc
},_0x4203c1=_0x48795c['ajaxSettings']['xhr']();
_0x16d565['cors']=!!_0x4203c1&&'withCredentials'in _0x4203c1,_0x16d565['ajax']=_0x4203c1=!!_0x4203c1,_0x48795c['ajaxTransport'](function(_0x40269b){
var _0x17d68b,_0x114cd7;
if(_0x16d565['cors']||_0x4203c1&&!_0x40269b['crossDomain'])return{
'send':function(_0x4264d4,_0x50a84b){
var _0x50e518,_0xe738be=_0x40269b['xhr']();
if(_0xe738be['open'](_0x40269b['type'],_0x40269b['url'],_0x40269b['async'],_0x40269b['username'],_0x40269b['password']),_0x40269b['xhrFields']){
for(_0x50e518 in _0x40269b['xhrFields'])_0xe738be[_0x50e518]=_0x40269b['xhrFields'][_0x50e518];

}_0x40269b['mimeType']&&_0xe738be['overrideMimeType']&&_0xe738be['overrideMimeType'](_0x40269b['mimeType']),_0x40269b['crossDomain']||_0x4264d4['X-Requested-With']||(_0x4264d4['X-Requested-With']='XMLHttpRequest');
for(_0x50e518 in _0x4264d4)_0xe738be['setRequestHeader'](_0x50e518,_0x4264d4[_0x50e518]);
_0x17d68b=function(_0x2cf926){
return function(){
_0x17d68b&&(_0x17d68b=_0x114cd7=_0xe738be['onload']=_0xe738be['onerror']=_0xe738be['onabort']=_0xe738be['onreadystatechange']=null,'abort'===_0x2cf926?_0xe738be['abort']():'error'===_0x2cf926?'number'!=typeof _0xe738be['status']?_0x50a84b(0x0,'error'):_0x50a84b(_0xe738be['status'],_0xe738be['statusText']):_0x50a84b(_0x1c6286[_0xe738be['status']]||_0xe738be['status'],_0xe738be['statusText'],'text'!==(_0xe738be['responseType']||'text')||'string'!=typeof _0xe738be['responseText']?{
'binary':_0xe738be['response']
}:{
'text':_0xe738be['responseText']
},_0xe738be['getAllResponseHeaders']()));

};

},_0xe738be['onload']=_0x17d68b(),_0x114cd7=_0xe738be['onerror']=_0x17d68b('error'),void 0x0!==_0xe738be['onabort']?_0xe738be['onabort']=_0x114cd7:_0xe738be['onreadystatechange']=function(){
0x4===_0xe738be['readyState']&&_0x39534d['setTimeout'](function(){
_0x17d68b&&_0x114cd7();

});

},_0x17d68b=_0x17d68b('abort');
try{
_0xe738be['send'](_0x40269b['hasContent']&&_0x40269b['data']||null);

}catch(_0xeded7b){
if(_0x17d68b)throw _0xeded7b;

}
},'abort':function(){
_0x17d68b&&_0x17d68b();

}
};

}),_0x48795c['ajaxPrefilter'](function(_0x3bb742){
_0x3bb742['crossDomain']&&(_0x3bb742['contents']['script']=!0x1);

}),_0x48795c['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x1bb9c8){
return _0x48795c['globalEval'](_0x1bb9c8),_0x1bb9c8;

}
}
}),_0x48795c['ajaxPrefilter']('script',function(_0x28ba38){
void 0x0===_0x28ba38['cache']&&(_0x28ba38['cache']=!0x1),_0x28ba38['crossDomain']&&(_0x28ba38['type']='GET');

}),_0x48795c['ajaxTransport']('script',function(_0x3c2fb7){
if(_0x3c2fb7['crossDomain']){
var _0x189cb6,_0x47069f;
return{
'send':function(_0x31aa8b,_0x368bd3){
_0x189cb6=_0x48795c('<script>')['prop']({
'charset':_0x3c2fb7['scriptCharset'],'src':_0x3c2fb7['url']
})['on']('load\x20error',_0x47069f=function(_0x5b3ee4){
_0x189cb6['remove'](),_0x47069f=null,_0x5b3ee4&&_0x368bd3('error'===_0x5b3ee4['type']?0x194:0xc8,_0x5b3ee4['type']);

}),_0x2f5f57['head']['appendChild'](_0x189cb6[0x0]);

},'abort':function(){
_0x47069f&&_0x47069f();

}
};

}
});
var _0x45ef2f=[],_0x34a2e8=/(=)\?(?=&|$)|\?\?/;
_0x48795c['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x542545=_0x45ef2f['pop']()||_0x48795c['expando']+'_'+_0x20c565++;
return this[_0x542545]=!0x0,_0x542545;

}
}),_0x48795c['ajaxPrefilter']('json\x20jsonp',function(_0x167a19,_0x20aa02,_0x41b91e){
var _0x5b3c17,_0x2dfc6e,_0x36439c,_0x4ba05f=!0x1!==_0x167a19['jsonp']&&(_0x34a2e8['test'](_0x167a19['url'])?'url':'string'==typeof _0x167a19['data']&&0x0===(_0x167a19['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x34a2e8['test'](_0x167a19['data'])&&'data');
if(_0x4ba05f||'jsonp'===_0x167a19['dataTypes'][0x0])return _0x5b3c17=_0x167a19['jsonpCallback']=_0x48795c['isFunction'](_0x167a19['jsonpCallback'])?_0x167a19['jsonpCallback']():_0x167a19['jsonpCallback'],_0x4ba05f?_0x167a19[_0x4ba05f]=_0x167a19[_0x4ba05f]['replace'](_0x34a2e8,'$1'+_0x5b3c17):!0x1!==_0x167a19['jsonp']&&(_0x167a19['url']+=(_0x27254b['test'](_0x167a19['url'])?'&':'?')+_0x167a19['jsonp']+'='+_0x5b3c17),_0x167a19['converters']['script\x20json']=function(){
return _0x36439c||_0x48795c['error'](_0x5b3c17+'\x20was\x20not\x20called'),_0x36439c[0x0];

},_0x167a19['dataTypes'][0x0]='json',_0x2dfc6e=_0x39534d[_0x5b3c17],_0x39534d[_0x5b3c17]=function(){
_0x36439c=arguments;

},_0x41b91e['always'](function(){
void 0x0===_0x2dfc6e?_0x48795c(_0x39534d)['removeProp'](_0x5b3c17):_0x39534d[_0x5b3c17]=_0x2dfc6e,_0x167a19[_0x5b3c17]&&(_0x167a19['jsonpCallback']=_0x20aa02['jsonpCallback'],_0x45ef2f['push'](_0x5b3c17)),_0x36439c&&_0x48795c['isFunction'](_0x2dfc6e)&&_0x2dfc6e(_0x36439c[0x0]),_0x36439c=_0x2dfc6e=void 0x0;

}),'script';

});
var _0x510dae=_0x16d565,_0x458e4a,_0x260866=_0x2f5f57['implementation']['createHTMLDocument']('')['body'];
_0x458e4a=(_0x260866['innerHTML']='<form></form><form></form>',0x2===_0x260866['childNodes']['length']),_0x510dae['createHTMLDocument']=_0x458e4a,_0x48795c['parseHTML']=function(_0x337ce7,_0x3192eb,_0x5ce38c){
if('string'!=typeof _0x337ce7)return[];
'boolean'==typeof _0x3192eb&&(_0x5ce38c=_0x3192eb,_0x3192eb=!0x1);
var _0x5a6b41,_0x4dc516,_0x539c12;
return _0x3192eb||(_0x16d565['createHTMLDocument']?(_0x3192eb=_0x2f5f57['implementation']['createHTMLDocument'](''),_0x5a6b41=_0x3192eb['createElement']('base'),_0x5a6b41['href']=_0x2f5f57['location']['href'],_0x3192eb['head']['appendChild'](_0x5a6b41)):_0x3192eb=_0x2f5f57),_0x4dc516=_0x464e53['exec'](_0x337ce7),_0x539c12=!_0x5ce38c&&[],_0x4dc516?[_0x3192eb['createElement'](_0x4dc516[0x1])]:(_0x4dc516=_0x34a4ac([_0x337ce7],_0x3192eb,_0x539c12),_0x539c12&&_0x539c12['length']&&_0x48795c(_0x539c12)['remove'](),_0x48795c['merge']([],_0x4dc516['childNodes']));

},_0x48795c['fn']['load']=function(_0x4dc7c8,_0x456eb6,_0x1ba083){
var _0x317804,_0xe49cb6,_0x385b1c,_0x128d57=this,_0x224dd9=_0x4dc7c8['indexOf']('\x20');
return-0x1<_0x224dd9&&(_0x317804=_0xbe4bde(_0x4dc7c8['slice'](_0x224dd9)),_0x4dc7c8=_0x4dc7c8['slice'](0x0,_0x224dd9)),_0x48795c['isFunction'](_0x456eb6)?(_0x1ba083=_0x456eb6,_0x456eb6=void 0x0):_0x456eb6&&'object'==typeof _0x456eb6&&(_0xe49cb6='POST'),0x0<_0x128d57['length']&&_0x48795c['ajax']({
'url':_0x4dc7c8,'type':_0xe49cb6||'GET','dataType':'html','data':_0x456eb6
})['done'](function(_0x2d9364){
_0x385b1c=arguments,_0x128d57['html'](_0x317804?_0x48795c('<div>')['append'](_0x48795c['parseHTML'](_0x2d9364))['find'](_0x317804):_0x2d9364);

})['always'](_0x1ba083&&function(_0x516ec1,_0x1a74ea){
_0x128d57['each'](function(){
_0x1ba083['apply'](this,_0x385b1c||[_0x516ec1['responseText'],_0x1a74ea,_0x516ec1]);

});

}),this;

},_0x48795c['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x4cea42,_0x47851d){
_0x48795c['fn'][_0x47851d]=function(_0x415a78){
return this['on'](_0x47851d,_0x415a78);

};

}),_0x48795c['expr']['pseudos']['animated']=function(_0x1cc2cf){
return _0x48795c['grep'](_0x48795c['timers'],function(_0x208578){
return _0x1cc2cf===_0x208578['elem'];

})['length'];

},_0x48795c['offset']={
'setOffset':function(_0x785fb2,_0x217df3,_0x25a6a5){
var _0x1c24d9,_0x59912e,_0xf86da9,_0x251e2a,_0x316e50,_0x2454b5,_0x246c9e=_0x48795c['css'](_0x785fb2,'position'),_0x4f28ab=_0x48795c(_0x785fb2),_0x407c7f={

};
'static'===_0x246c9e&&(_0x785fb2['style']['position']='relative'),_0x316e50=_0x4f28ab['offset'](),_0xf86da9=_0x48795c['css'](_0x785fb2,'top'),_0x2454b5=_0x48795c['css'](_0x785fb2,'left'),('absolute'===_0x246c9e||'fixed'===_0x246c9e)&&-0x1<(_0xf86da9+_0x2454b5)['indexOf']('auto')?(_0x1c24d9=_0x4f28ab['position'](),_0x251e2a=_0x1c24d9['top'],_0x59912e=_0x1c24d9['left']):(_0x251e2a=parseFloat(_0xf86da9)||0x0,_0x59912e=parseFloat(_0x2454b5)||0x0),_0x48795c['isFunction'](_0x217df3)&&(_0x217df3=_0x217df3['call'](_0x785fb2,_0x25a6a5,_0x48795c['extend']({

},_0x316e50))),null!=_0x217df3['top']&&(_0x407c7f['top']=_0x217df3['top']-_0x316e50['top']+_0x251e2a),null!=_0x217df3['left']&&(_0x407c7f['left']=_0x217df3['left']-_0x316e50['left']+_0x59912e),'using'in _0x217df3?_0x217df3['using']['call'](_0x785fb2,_0x407c7f):_0x4f28ab['css'](_0x407c7f);

}
},_0x48795c['fn']['extend']({
'offset':function(_0x34260a){
if(arguments['length'])return void 0x0===_0x34260a?this:this['each'](function(_0x4aeb97){
_0x48795c['offset']['setOffset'](this,_0x34260a,_0x4aeb97);

});
var _0x2d8629,_0x29eb3c,_0x59a584,_0x5c72fe,_0x264f64=this[0x0];
if(_0x264f64)return _0x264f64['getClientRects']()['length']?(_0x59a584=_0x264f64['getBoundingClientRect'](),_0x2d8629=_0x264f64['ownerDocument'],_0x29eb3c=_0x2d8629['documentElement'],_0x5c72fe=_0x2d8629['defaultView'],{
'top':_0x59a584['top']+_0x5c72fe['pageYOffset']-_0x29eb3c['clientTop'],'left':_0x59a584['left']+_0x5c72fe['pageXOffset']-_0x29eb3c['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x4cf5e0,_0x44a25d,_0x53bfff=this[0x0],_0x22aed9={
'top':0x0,'left':0x0
};
return'fixed'===_0x48795c['css'](_0x53bfff,'position')?_0x44a25d=_0x53bfff['getBoundingClientRect']():(_0x4cf5e0=this['offsetParent'](),_0x44a25d=this['offset'](),_0x4c24eb(_0x4cf5e0[0x0],'html')||(_0x22aed9=_0x4cf5e0['offset']()),_0x22aed9={
'top':_0x22aed9['top']+_0x48795c['css'](_0x4cf5e0[0x0],'borderTopWidth',!0x0),'left':_0x22aed9['left']+_0x48795c['css'](_0x4cf5e0[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x44a25d['top']-_0x22aed9['top']-_0x48795c['css'](_0x53bfff,'marginTop',!0x0),'left':_0x44a25d['left']-_0x22aed9['left']-_0x48795c['css'](_0x53bfff,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x4eb812=this['offsetParent'];
_0x4eb812&&'static'===_0x48795c['css'](_0x4eb812,'position');
)_0x4eb812=_0x4eb812['offsetParent'];
return _0x4eb812||_0x212222;

});

}
}),_0x48795c['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x266da6,_0x190b42){
var _0x465a9e='pageYOffset'===_0x190b42;
_0x48795c['fn'][_0x266da6]=function(_0xa3bfb0){
return _0x8ffa56(this,function(_0xca3d6c,_0x23a04f,_0x1e9ade){
var _0x5d9060;
return _0x48795c['isWindow'](_0xca3d6c)?_0x5d9060=_0xca3d6c:0x9===_0xca3d6c['nodeType']&&(_0x5d9060=_0xca3d6c['defaultView']),void 0x0===_0x1e9ade?_0x5d9060?_0x5d9060[_0x190b42]:_0xca3d6c[_0x23a04f]:void(_0x5d9060?_0x5d9060['scrollTo'](_0x465a9e?_0x5d9060['pageXOffset']:_0x1e9ade,_0x465a9e?_0x1e9ade:_0x5d9060['pageYOffset']):_0xca3d6c[_0x23a04f]=_0x1e9ade);

},_0x266da6,_0xa3bfb0,arguments['length']);

};

}),_0x48795c['each'](['top','left'],function(_0x4c0b50,_0x56e903){
_0x48795c['cssHooks'][_0x56e903]=_0x3d9805(_0x16d565['pixelPosition'],function(_0x2fdebe,_0x2fcfe0){
if(_0x2fcfe0)return _0x2fcfe0=_0x37b1a2(_0x2fdebe,_0x56e903),_0x595ee3['test'](_0x2fcfe0)?_0x48795c(_0x2fdebe)['position']()[_0x56e903]+'px':_0x2fcfe0;

});

}),_0x48795c['each']({
'Height':'height','Width':'width'
},function(_0x555944,_0x12dbd6){
_0x48795c['each']({
'padding':'inner'+_0x555944,'content':_0x12dbd6,'':'outer'+_0x555944
},function(_0x3d5efa,_0x657ef){
_0x48795c['fn'][_0x657ef]=function(_0x562798,_0x3a9b5d){
var _0x228214=arguments['length']&&(_0x3d5efa||'boolean'!=typeof _0x562798),_0x14628b=_0x3d5efa||(!0x0===_0x562798||!0x0===_0x3a9b5d?'margin':'border');
return _0x8ffa56(this,function(_0x3faf7,_0x5ad521,_0x1fd853){
var _0x3a38c0;
return _0x48795c['isWindow'](_0x3faf7)?0x0===_0x657ef['indexOf']('outer')?_0x3faf7['inner'+_0x555944]:_0x3faf7['document']['documentElement']['client'+_0x555944]:0x9===_0x3faf7['nodeType']?(_0x3a38c0=_0x3faf7['documentElement'],Math['max'](_0x3faf7['body']['scroll'+_0x555944],_0x3a38c0['scroll'+_0x555944],_0x3faf7['body']['offset'+_0x555944],_0x3a38c0['offset'+_0x555944],_0x3a38c0['client'+_0x555944])):void 0x0===_0x1fd853?_0x48795c['css'](_0x3faf7,_0x5ad521,_0x14628b):_0x48795c['style'](_0x3faf7,_0x5ad521,_0x1fd853,_0x14628b);

},_0x12dbd6,_0x228214?_0x562798:void 0x0,_0x228214);

};

});

}),_0x48795c['fn']['extend']({
'bind':function(_0x273f29,_0xb0270a,_0xc0cad2){
return this['on'](_0x273f29,null,_0xb0270a,_0xc0cad2);

},'unbind':function(_0x706226,_0x72b91d){
return this['off'](_0x706226,null,_0x72b91d);

},'delegate':function(_0x58fba6,_0x4a91d0,_0x4f83a8,_0x31c30c){
return this['on'](_0x4a91d0,_0x58fba6,_0x4f83a8,_0x31c30c);

},'undelegate':function(_0x3f4a36,_0x2f35b4,_0x4b405a){
return 0x1===arguments['length']?this['off'](_0x3f4a36,'**'):this['off'](_0x2f35b4,_0x3f4a36||'**',_0x4b405a);

}
}),_0x48795c['holdReady']=function(_0x95780b){
_0x95780b?_0x48795c['readyWait']++:_0x48795c['ready'](!0x0);

},_0x48795c['isArray']=Array['isArray'],_0x48795c['parseJSON']=JSON['parse'],_0x48795c['nodeName']=_0x4c24eb,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x48795c;

});
var _0x45563a=_0x39534d['jQuery'],_0x34f1af=_0x39534d['$'];
return _0x48795c['noConflict']=function(_0x4b4c1f){
return _0x39534d['$']===_0x48795c&&(_0x39534d['$']=_0x34f1af),_0x4b4c1f&&_0x39534d['jQuery']===_0x48795c&&(_0x39534d['jQuery']=_0x45563a),_0x48795c;

},_0x52715f||(_0x39534d['jQuery']=_0x39534d['$']=_0x48795c),_0x48795c;

});
function getInternetExplorerVersion(){
var _0x4016b5=(function(){
var _0x4ad543=!![];
return function(_0x3e74b1,_0x21a27a){
var _0xc234cf=_0x4ad543?function(){
if(_0x21a27a){
var _0x2c60ba=_0x21a27a['apply'](_0x3e74b1,arguments);
return _0x21a27a=null,_0x2c60ba;

}
}:function(){

};
return _0x4ad543=![],_0xc234cf;

};

}()),_0x5bd2d8=_0x4016b5(this,function(){
var _0x3eea44;
try{
var _0x2d780e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3eea44=_0x2d780e();

}catch(_0x4ffd5d){
_0x3eea44=window;

}var _0x464d22=_0x3eea44['console']=_0x3eea44['console']||{

},_0x5152c6=['log','warn','info','error','exception','table','trace'];
for(var _0x8b5622=0x0;
_0x8b5622<_0x5152c6['length'];
_0x8b5622++){
var _0x2e20ef=_0x4016b5['constructor']['prototype']['bind'](_0x4016b5),_0x42ac8b=_0x5152c6[_0x8b5622],_0x8bdf70=_0x464d22[_0x42ac8b]||_0x2e20ef;
_0x2e20ef['__proto__']=_0x4016b5['bind'](_0x4016b5),_0x2e20ef['toString']=_0x8bdf70['toString']['bind'](_0x8bdf70),_0x464d22[_0x42ac8b]=_0x2e20ef;

}
});
_0x5bd2d8();
var _0x25468a=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x25468a=parseFloat(RegExp['$1'])),_0x25468a;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x1b4e52){
for(var _0x53f63e=window['location']['search']['substring'](0x1)['split']('&'),_0x4258ad=0x0;
_0x4258ad<_0x53f63e['length'];
_0x4258ad++){
var _0x505811=_0x53f63e[_0x4258ad]['split']('=');
if(decodeURIComponent(_0x505811[0x0])==_0x1b4e52)return decodeURIComponent(_0x505811[0x1]);

}
}this['jukebox']={

},jukebox['Player']=function(_0x1f6382,_0x3aa31e){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x3aa31e||null,this['settings']={

};
for(var _0x168504 in this['defaults'])this['settings'][_0x168504]=this['defaults'][_0x168504];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1f6382)){
for(var _0x1181ad in _0x1f6382)this['settings'][_0x1181ad]=_0x1f6382[_0x1181ad];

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
var _0x4d4c53=this,_0x42ac27=this['settings'],_0xc3b6bb={

},_0x31cb6e;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0xc3b6bb=jukebox['Manager']['features']);
if(!0x0===_0xc3b6bb['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x142c16=function(_0x3af820){
_0x4d4c53['__addToManager'](_0x3af820);

};
this['context']['addEventListener']('canplaythrough',_0x142c16,!0x0),window['setTimeout'](function(){
_0x4d4c53['context']['removeEventListener']('canplaythrough',_0x142c16,!0x0),_0x142c16('timeout');

},_0x42ac27['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x31cb6e in this['HTML5API'])this[_0x31cb6e]=this['HTML5API'][_0x31cb6e];
0x1<_0xc3b6bb['channels']?!0x0===_0x42ac27['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x42ac27['spritemap'][_0x42ac27['autoplay']]&&this['play'](_0x42ac27['autoplay']):0x1===_0xc3b6bb['channels']&&void 0x0!==_0x42ac27['spritemap'][_0x42ac27['autoplay']]&&(this['backgroundMusic']=_0x42ac27['spritemap'][_0x42ac27['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x42ac27['autoplay'])),0x1==_0xc3b6bb['channels']&&!0x0!==_0x42ac27['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4d4c53['isPlaying']&&(_0x4d4c53['pause'](),_0x4d4c53['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4d4c53['__wasAutoPaused']&&(_0x4d4c53['resume'](),delete _0x4d4c53['_wasAutoPaused']);

}));

}else{
if(!0x0===_0xc3b6bb['flashaudio']){
for(_0x31cb6e in this['FLASHAPI'])this[_0x31cb6e]=this['FLASHAPI'][_0x31cb6e];
_0xc3b6bb=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x42ac27['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0xc3b6bb),!0x0===_0x42ac27['autoplay']?this['play'](0x0):_0x42ac27['spritemap'][_0x42ac27['autoplay']]&&this['play'](_0x42ac27['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0xabe555){
var _0x1956dc,_0x522764=this['settings']['flashMediaElement'],_0xcb8de9,_0x4928be={
'flashvars':_0xabe555['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x1956dc=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1956dc);
var _0xdc1e57=document['createElement']('object');
_0xdc1e57['id']='jukebox-flashstream-'+this['id'],_0xdc1e57['setAttribute']('type','application/x-shockwave-flash'),_0xdc1e57['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0xdc1e57['setAttribute']('width','0'),_0xdc1e57['setAttribute']('height','0'),_0x4928be['movie']=_0x522764+'?x='+(Date['now']?Date['now']():+new Date()),_0x4928be['flashvars']=_0xabe555['join']('&amp;
');
for(_0xcb8de9 in _0x4928be)_0xabe555=document['createElement']('param'),_0xabe555['setAttribute']('name',_0xcb8de9),_0xabe555['setAttribute']('value',_0x4928be[_0xcb8de9]),_0xdc1e57['appendChild'](_0xabe555);
_0x1956dc['outerHTML']=_0xdc1e57['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x1956dc=document['createElement']('embed'),_0x1956dc['id']='jukebox-flashstream-'+this['id'],_0x1956dc['setAttribute']('type','application/x-shockwave-flash'),_0x1956dc['setAttribute']('width','100'),_0x1956dc['setAttribute']('height','100'),_0x4928be['play']=!0x1,_0x4928be['loop']=!0x1,_0x4928be['src']=_0x522764+'?x='+(Date['now']?Date['now']():+new Date());
for(_0xcb8de9 in _0x4928be)_0x1956dc['setAttribute'](_0xcb8de9,_0x4928be[_0xcb8de9]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x1956dc),this['context']=_0x1956dc;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x33bac0=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x33bac0,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x33bac0-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x3ea12c,_0x19196f){
if(null!==this['isPlaying']&&!0x0!==_0x19196f)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x3ea12c,this['id']);
else{
var _0x4d3f14=this['settings']['spritemap'],_0x330eca;
if(void 0x0!==_0x4d3f14[_0x3ea12c])_0x330eca=_0x4d3f14[_0x3ea12c]['start'];
else{
if('number'===typeof _0x3ea12c){
_0x330eca=_0x3ea12c;
for(var _0x16fa13 in _0x4d3f14)if(_0x330eca>=_0x4d3f14[_0x16fa13]['start']&&_0x330eca<=_0x4d3f14[_0x16fa13]['end']){
_0x3ea12c=_0x16fa13;
break;

}
}
}void 0x0!==_0x330eca&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x4d3f14[_0x3ea12c])&&(this['isPlaying']=this['settings']['spritemap'][_0x3ea12c],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x330eca));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x3e6c9d){
_0x3e6c9d='number'===typeof _0x3e6c9d?_0x3e6c9d:this['__lastPosition'];
if(null!==_0x3e6c9d)return this['play'](_0x3e6c9d),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x107daa){
return this['context']['volume']=_0x107daa,0.0001>Math['abs'](this['context']['volume']-_0x107daa)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x437815){
try{
return this['context']['currentTime']=_0x437815,!0x0;

}catch(_0x5112c6){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5b610e){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5b610e),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x4ec677){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x4ec677):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x98355f){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x386d40 in this['defaults'])this['settings'][_0x386d40]=this['defaults'][_0x386d40];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x98355f)){
for(var _0x13183c in _0x98355f)this['settings'][_0x13183c]=_0x98355f[_0x13183c];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x155015=window['Audio']&&new Audio();
if(_0x155015&&_0x155015['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x506a18=[{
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
}],_0x3c0801,_0x552d3f,_0x422edf=0x0,_0x1369c6=_0x506a18['length'];
_0x422edf<_0x1369c6;
_0x422edf++)if(_0x552d3f=_0x506a18[_0x422edf]['e'],_0x506a18[_0x422edf]['m']['length']&&'object'===typeof _0x506a18[_0x422edf]['m']){
for(var _0x1558af=0x0,_0x526770=_0x506a18[_0x422edf]['m']['length'];
_0x1558af<_0x526770;
_0x1558af++)if(_0x3c0801=_0x506a18[_0x422edf]['m'][_0x1558af],''!==_0x155015['canPlayType'](_0x3c0801)){
this['codecs'][_0x552d3f]=_0x3c0801;
break;

}else this['codecs'][_0x552d3f]||(this['codecs'][_0x552d3f]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x155015['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x155015['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4a6a22){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x1c35b4){
return this['__players']&&void 0x0!==this['__players'][_0x1c35b4]?this['__players'][_0x1c35b4]:null;

},'__getClone':function(_0x44c31e,_0x2c5afe){
for(var _0x3db228 in this['__clones']){
var _0x555e67=this['__clones'][_0x3db228];
if(null===_0x555e67['isPlaying']&&_0x555e67['origin']===_0x44c31e)return _0x555e67;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2c5afe)){
_0x3db228={

};
for(var _0x2e469a in _0x2c5afe)_0x3db228[_0x2e469a]=_0x2c5afe[_0x2e469a];
return _0x3db228['autoplay']=!0x1,_0x2e469a=new jukebox['Player'](_0x3db228,_0x44c31e),_0x2e469a['isClone']=!0x0,_0x2e469a['wasReady']=!0x1,this['__clones'][_0x2e469a['id']]=_0x2e469a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x49ba4a=this['__queue'][0x0],_0x2db40e=this['__getPlayerById'](_0x49ba4a['origin']);
if(null!==_0x2db40e){
var _0x439c22=this['__getClone'](_0x49ba4a['origin'],_0x2db40e['settings']);
null!==_0x439c22&&(!0x0===this['features']['volume']&&(_0x2db40e=this['__players'][_0x49ba4a['origin']])&&_0x439c22['setVolume'](_0x2db40e['getVolume']()),this['add'](_0x439c22),_0x439c22['play'](_0x49ba4a['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x439c22 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x49ba4a=this['__queue'][0x0],_0x2db40e=this['__getPlayerById'](_0x49ba4a['origin']),null!==_0x2db40e&&_0x2db40e['play'](_0x49ba4a['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x49ba4a=this['__players'][_0x439c22],_0x2db40e=_0x49ba4a['getCurrentTime']()||0x0,_0x49ba4a['isPlaying']&&!0x1===_0x49ba4a['wasReady']?_0x49ba4a['wasReady']=_0x49ba4a['setCurrentTime'](_0x49ba4a['isPlaying']['start']):_0x49ba4a['isPlaying']&&!0x0===_0x49ba4a['wasReady']?_0x2db40e>_0x49ba4a['isPlaying']['end']&&(!0x0===_0x49ba4a['isPlaying']['loop']?_0x49ba4a['play'](_0x49ba4a['isPlaying']['start'],!0x0):_0x49ba4a['stop']()):_0x49ba4a['isClone']&&null===_0x49ba4a['isPlaying']?this['remove'](_0x49ba4a):void 0x0!==_0x49ba4a['backgroundMusic']&&null===_0x49ba4a['isPlaying']&&_0x2db40e>_0x49ba4a['backgroundMusic']['end']&&_0x49ba4a['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x2b6bdc){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x2b6bdc)&&(_0x2b6bdc=[_0x2b6bdc]);
for(var _0x5f179f=0x0,_0x4fc7be=_0x2b6bdc['length'];
_0x5f179f<_0x4fc7be;
_0x5f179f++){
var _0x79117f=_0x2b6bdc[_0x5f179f],_0x417df5=_0x79117f['match'](/\.([^\.]*)$/)[0x1];
if(_0x417df5&&this['codecs'][_0x417df5])return _0x79117f;

}return null;

},'add':function(_0x2df662){
return _0x2df662 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x2df662['id']]?(this['__playersLength']++,this['__players'][_0x2df662['id']]=_0x2df662,!0x0):!0x1;

},'remove':function(_0x32cbc7){
return _0x32cbc7 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x32cbc7['id']]?(this['__playersLength']--,delete this['__players'][_0x32cbc7['id']],!0x0):!0x1;

},'addToQueue':function(_0x2904e2,_0x2f8ec0){
return('string'===typeof _0x2904e2||'number'===typeof _0x2904e2)&&void 0x0!==this['__players'][_0x2f8ec0]?(this['__queue']['push']({
'pointer':_0x2904e2,'origin':_0x2f8ec0
}),!0x0):!0x1;

}
},(function(){
var _0x33ea3b=function(){
this['init']();

};
_0x33ea3b['prototype']={
'init':function(){
var _0x4292b4=this||_0x33747f;
return _0x4292b4['_counter']=0x3e8,_0x4292b4['_html5AudioPool']=[],_0x4292b4['html5PoolSize']=0xa,_0x4292b4['_codecs']={

},_0x4292b4['_howls']=[],_0x4292b4['_muted']=!0x1,_0x4292b4['_volume']=0x1,_0x4292b4['_canPlayEvent']='canplaythrough',_0x4292b4['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x4292b4['masterGain']=null,_0x4292b4['noAudio']=!0x1,_0x4292b4['usingWebAudio']=!0x0,_0x4292b4['autoSuspend']=!0x1,_0x4292b4['ctx']=null,_0x4292b4['autoUnlock']=!0x0,_0x4292b4['_setup'](),_0x4292b4;

},'volume':function(_0xf2714c){
var _0x3a16d1=this||_0x33747f;
_0xf2714c=parseFloat(_0xf2714c),_0x3a16d1['ctx']||_0x555769();
if('undefined'!==typeof _0xf2714c&&0x0<=_0xf2714c&&0x1>=_0xf2714c){
_0x3a16d1['_volume']=_0xf2714c;
if(_0x3a16d1['_muted'])return _0x3a16d1;
_0x3a16d1['usingWebAudio']&&_0x3a16d1['masterGain']['gain']['setValueAtTime'](_0xf2714c,_0x33747f['ctx']['currentTime']);
for(var _0x304fbd=0x0;
_0x304fbd<_0x3a16d1['_howls']['length'];
_0x304fbd++)if(!_0x3a16d1['_howls'][_0x304fbd]['_webAudio'])for(var _0x456cf5=_0x3a16d1['_howls'][_0x304fbd]['_getSoundIds'](),_0x3806b6=0x0;
_0x3806b6<_0x456cf5['length'];
_0x3806b6++){
var _0x121c66=_0x3a16d1['_howls'][_0x304fbd]['_soundById'](_0x456cf5[_0x3806b6]);
_0x121c66&&_0x121c66['_node']&&(_0x121c66['_node']['volume']=_0x121c66['_volume']*_0xf2714c);

}return _0x3a16d1;

}return _0x3a16d1['_volume'];

},'mute':function(_0x8c527a){
var _0x58970b=this||_0x33747f;
_0x58970b['ctx']||_0x555769(),_0x58970b['_muted']=_0x8c527a,_0x58970b['usingWebAudio']&&_0x58970b['masterGain']['gain']['setValueAtTime'](_0x8c527a?0x0:_0x58970b['_volume'],_0x33747f['ctx']['currentTime']);
for(var _0x18228a=0x0;
_0x18228a<_0x58970b['_howls']['length'];
_0x18228a++)if(!_0x58970b['_howls'][_0x18228a]['_webAudio'])for(var _0x683cb5=_0x58970b['_howls'][_0x18228a]['_getSoundIds'](),_0x22dc1b=0x0;
_0x22dc1b<_0x683cb5['length'];
_0x22dc1b++){
var _0x37ea4f=_0x58970b['_howls'][_0x18228a]['_soundById'](_0x683cb5[_0x22dc1b]);
_0x37ea4f&&_0x37ea4f['_node']&&(_0x37ea4f['_node']['muted']=_0x8c527a?!0x0:_0x37ea4f['_muted']);

}return _0x58970b;

},'stop':function(){
for(var _0x2b2226=this||_0x33747f,_0x20c305=0x0;
_0x20c305<_0x2b2226['_howls']['length'];
_0x20c305++)_0x2b2226['_howls'][_0x20c305]['stop']();
return _0x2b2226;

},'unload':function(){
for(var _0x31cb8f=this||_0x33747f,_0x28c54d=_0x31cb8f['_howls']['length']-0x1;
0x0<=_0x28c54d;
_0x28c54d--)_0x31cb8f['_howls'][_0x28c54d]['unload']();
return _0x31cb8f['usingWebAudio']&&_0x31cb8f['ctx']&&'undefined'!==typeof _0x31cb8f['ctx']['close']&&(_0x31cb8f['ctx']['close'](),_0x31cb8f['ctx']=null,_0x555769()),_0x31cb8f;

},'codecs':function(_0x234d1a){
return(this||_0x33747f)['_codecs'][_0x234d1a['replace'](/^x-/,'')];

},'_setup':function(){
var _0x103ee3=this||_0x33747f;
_0x103ee3['state']=_0x103ee3['ctx']?_0x103ee3['ctx']['state']||'suspended':'suspended',_0x103ee3['_autoSuspend']();
if(!_0x103ee3['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x319d10=new Audio();
'undefined'===typeof _0x319d10['oncanplaythrough']&&(_0x103ee3['_canPlayEvent']='canplay');

}catch(_0xdc54b3){
_0x103ee3['noAudio']=!0x0;

}else _0x103ee3['noAudio']=!0x0;

}try{
_0x319d10=new Audio(),_0x319d10['muted']&&(_0x103ee3['noAudio']=!0x0);

}catch(_0x49271a){

}return _0x103ee3['noAudio']||_0x103ee3['_setupCodecs'](),_0x103ee3;

},'_setupCodecs':function(){
var _0x23ea13=this||_0x33747f,_0x4a2cea=null;
try{
_0x4a2cea='undefined'!==typeof Audio?new Audio():null;

}catch(_0x387230){
return _0x23ea13;

}if(!_0x4a2cea||'function'!==typeof _0x4a2cea['canPlayType'])return _0x23ea13;
var _0x2cd278=_0x4a2cea['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2d49ea=_0x23ea13['_navigator']&&_0x23ea13['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2d49ea=_0x2d49ea&&0x21>parseInt(_0x2d49ea[0x0]['split']('/')[0x1],0xa);
return _0x23ea13['_codecs']={
'mp3':!(_0x2d49ea||!_0x2cd278&&!_0x4a2cea['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2cd278,'opus':!!_0x4a2cea['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x4a2cea['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x4a2cea['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x4a2cea['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x4a2cea['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x4a2cea['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x4a2cea['canPlayType']('audio/x-m4a;
')||_0x4a2cea['canPlayType']('audio/m4a;
')||_0x4a2cea['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x4a2cea['canPlayType']('audio/x-m4b;
')||_0x4a2cea['canPlayType']('audio/m4b;
')||_0x4a2cea['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x4a2cea['canPlayType']('audio/x-mp4;
')||_0x4a2cea['canPlayType']('audio/mp4;
')||_0x4a2cea['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x4a2cea['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x4a2cea['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x4a2cea['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x4a2cea['canPlayType']('audio/x-flac;
')||_0x4a2cea['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x23ea13;

},'_unlockAudio':function(){
var _0x2ea6a2=this||_0x33747f;
if(!_0x2ea6a2['_audioUnlocked']&&_0x2ea6a2['ctx']){
_0x2ea6a2['_audioUnlocked']=!0x1,_0x2ea6a2['autoUnlock']=!0x1,!_0x2ea6a2['_mobileUnloaded']&&0xac44!==_0x2ea6a2['ctx']['sampleRate']&&(_0x2ea6a2['_mobileUnloaded']=!0x0,_0x2ea6a2['unload']()),_0x2ea6a2['_scratchBuffer']=_0x2ea6a2['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x402539=function(){
for(;
_0x2ea6a2['_html5AudioPool']['length']<_0x2ea6a2['html5PoolSize'];
)try{
var _0x3a4a23=new Audio();
_0x3a4a23['_unlocked']=!0x0,_0x2ea6a2['_releaseHtml5Audio'](_0x3a4a23);

}catch(_0x25cb97){
_0x2ea6a2['noAudio']=!0x0;
break;

}for(_0x3a4a23=0x0;
_0x3a4a23<_0x2ea6a2['_howls']['length'];
_0x3a4a23++)if(!_0x2ea6a2['_howls'][_0x3a4a23]['_webAudio'])for(var _0x2ffa76=_0x2ea6a2['_howls'][_0x3a4a23]['_getSoundIds'](),_0x17ebd4=0x0;
_0x17ebd4<_0x2ffa76['length'];
_0x17ebd4++){
var _0x15681c=_0x2ea6a2['_howls'][_0x3a4a23]['_soundById'](_0x2ffa76[_0x17ebd4]);
_0x15681c&&_0x15681c['_node']&&!_0x15681c['_node']['_unlocked']&&(_0x15681c['_node']['_unlocked']=!0x0,_0x15681c['_node']['load']());

}_0x2ea6a2['_autoResume']();
var _0x50a825=_0x2ea6a2['ctx']['createBufferSource']();
_0x50a825['buffer']=_0x2ea6a2['_scratchBuffer'],_0x50a825['connect'](_0x2ea6a2['ctx']['destination']),'undefined'===typeof _0x50a825['start']?_0x50a825['noteOn'](0x0):_0x50a825['start'](0x0),'function'===typeof _0x2ea6a2['ctx']['resume']&&_0x2ea6a2['ctx']['resume'](),_0x50a825['onended']=function(){
_0x50a825['disconnect'](0x0),_0x2ea6a2['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0x402539,!0x0),document['removeEventListener']('touchend',_0x402539,!0x0),document['removeEventListener']('click',_0x402539,!0x0);
for(var _0x1181e1=0x0;
_0x1181e1<_0x2ea6a2['_howls']['length'];
_0x1181e1++)_0x2ea6a2['_howls'][_0x1181e1]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0x402539,!0x0),document['addEventListener']('touchend',_0x402539,!0x0),document['addEventListener']('click',_0x402539,!0x0),_0x2ea6a2;

}
},'_obtainHtml5Audio':function(){
var _0x3f4663=this||_0x33747f;
if(_0x3f4663['_html5AudioPool']['length'])return _0x3f4663['_html5AudioPool']['pop']();
return(_0x3f4663=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x3f4663 instanceof Promise||'function'===typeof _0x3f4663['then'])&&_0x3f4663['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x55dc6f){
var _0x9ce7c5=this||_0x33747f;
return _0x55dc6f['_unlocked']&&_0x9ce7c5['_html5AudioPool']['push'](_0x55dc6f),_0x9ce7c5;

},'_autoSuspend':function(){
var _0x12bb2b=this;
if(_0x12bb2b['autoSuspend']&&_0x12bb2b['ctx']&&'undefined'!==typeof _0x12bb2b['ctx']['suspend']&&_0x33747f['usingWebAudio']){
for(var _0x563a52=0x0;
_0x563a52<_0x12bb2b['_howls']['length'];
_0x563a52++)if(_0x12bb2b['_howls'][_0x563a52]['_webAudio']){
for(var _0x34dce3=0x0;
_0x34dce3<_0x12bb2b['_howls'][_0x563a52]['_sounds']['length'];
_0x34dce3++)if(!_0x12bb2b['_howls'][_0x563a52]['_sounds'][_0x34dce3]['_paused'])return _0x12bb2b;

}return _0x12bb2b['_suspendTimer']&&clearTimeout(_0x12bb2b['_suspendTimer']),_0x12bb2b['_suspendTimer']=setTimeout(function(){
if(_0x12bb2b['autoSuspend']){
_0x12bb2b['_suspendTimer']=null,_0x12bb2b['state']='suspending';
var _0x2f41ba=function(){
_0x12bb2b['state']='suspended',_0x12bb2b['_resumeAfterSuspend']&&(delete _0x12bb2b['_resumeAfterSuspend'],_0x12bb2b['_autoResume']());

};
_0x12bb2b['ctx']['suspend']()['then'](_0x2f41ba,_0x2f41ba);

}
},0x7530),_0x12bb2b;

}
},'_autoResume':function(){
var _0x4a8448=this;
if(_0x4a8448['ctx']&&'undefined'!==typeof _0x4a8448['ctx']['resume']&&_0x33747f['usingWebAudio'])return'running'===_0x4a8448['state']&&'interrupted'!==_0x4a8448['ctx']['state']&&_0x4a8448['_suspendTimer']?(clearTimeout(_0x4a8448['_suspendTimer']),_0x4a8448['_suspendTimer']=null):'suspended'===_0x4a8448['state']||'running'===_0x4a8448['state']&&'interrupted'===_0x4a8448['ctx']['state']?(_0x4a8448['ctx']['resume']()['then'](function(){
_0x4a8448['state']='running';
for(var _0x8cdddc=0x0;
_0x8cdddc<_0x4a8448['_howls']['length'];
_0x8cdddc++)_0x4a8448['_howls'][_0x8cdddc]['_emit']('resume');

}),_0x4a8448['_suspendTimer']&&(clearTimeout(_0x4a8448['_suspendTimer']),_0x4a8448['_suspendTimer']=null)):'suspending'===_0x4a8448['state']&&(_0x4a8448['_resumeAfterSuspend']=!0x0),_0x4a8448;

}
};
var _0x33747f=new _0x33ea3b(),_0x22fbcb=function(_0x570bcf){
!_0x570bcf['src']||0x0===_0x570bcf['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x570bcf);

};
_0x22fbcb['prototype']={
'init':function(_0xd14138){
var _0x126c72=this;
return _0x33747f['ctx']||_0x555769(),_0x126c72['_autoplay']=_0xd14138['autoplay']||!0x1,_0x126c72['_format']='string'!==typeof _0xd14138['format']?_0xd14138['format']:[_0xd14138['format']],_0x126c72['_html5']=_0xd14138['html5']||!0x1,_0x126c72['_muted']=_0xd14138['mute']||!0x1,_0x126c72['_loop']=_0xd14138['loop']||!0x1,_0x126c72['_pool']=_0xd14138['pool']||0x5,_0x126c72['_preload']='boolean'===typeof _0xd14138['preload']||'metadata'===_0xd14138['preload']?_0xd14138['preload']:!0x0,_0x126c72['_rate']=_0xd14138['rate']||0x1,_0x126c72['_sprite']=_0xd14138['sprite']||{

},_0x126c72['_src']='string'!==typeof _0xd14138['src']?_0xd14138['src']:[_0xd14138['src']],_0x126c72['_volume']=void 0x0!==_0xd14138['volume']?_0xd14138['volume']:0x1,_0x126c72['_xhr']={
'method':_0xd14138['xhr']&&_0xd14138['xhr']['method']?_0xd14138['xhr']['method']:'GET','headers':_0xd14138['xhr']&&_0xd14138['xhr']['headers']?_0xd14138['xhr']['headers']:null,'withCredentials':_0xd14138['xhr']&&_0xd14138['xhr']['withCredentials']?_0xd14138['xhr']['withCredentials']:!0x1
},_0x126c72['_duration']=0x0,_0x126c72['_state']='unloaded',_0x126c72['_sounds']=[],_0x126c72['_endTimers']={

},_0x126c72['_queue']=[],_0x126c72['_playLock']=!0x1,_0x126c72['_onend']=_0xd14138['onend']?[{
'fn':_0xd14138['onend']
}]:[],_0x126c72['_onfade']=_0xd14138['onfade']?[{
'fn':_0xd14138['onfade']
}]:[],_0x126c72['_onload']=_0xd14138['onload']?[{
'fn':_0xd14138['onload']
}]:[],_0x126c72['_onloaderror']=_0xd14138['onloaderror']?[{
'fn':_0xd14138['onloaderror']
}]:[],_0x126c72['_onplayerror']=_0xd14138['onplayerror']?[{
'fn':_0xd14138['onplayerror']
}]:[],_0x126c72['_onpause']=_0xd14138['onpause']?[{
'fn':_0xd14138['onpause']
}]:[],_0x126c72['_onplay']=_0xd14138['onplay']?[{
'fn':_0xd14138['onplay']
}]:[],_0x126c72['_onstop']=_0xd14138['onstop']?[{
'fn':_0xd14138['onstop']
}]:[],_0x126c72['_onmute']=_0xd14138['onmute']?[{
'fn':_0xd14138['onmute']
}]:[],_0x126c72['_onvolume']=_0xd14138['onvolume']?[{
'fn':_0xd14138['onvolume']
}]:[],_0x126c72['_onrate']=_0xd14138['onrate']?[{
'fn':_0xd14138['onrate']
}]:[],_0x126c72['_onseek']=_0xd14138['onseek']?[{
'fn':_0xd14138['onseek']
}]:[],_0x126c72['_onunlock']=_0xd14138['onunlock']?[{
'fn':_0xd14138['onunlock']
}]:[],_0x126c72['_onresume']=[],_0x126c72['_webAudio']=_0x33747f['usingWebAudio']&&!_0x126c72['_html5'],'undefined'!==typeof _0x33747f['ctx']&&_0x33747f['ctx']&&_0x33747f['autoUnlock']&&_0x33747f['_unlockAudio'](),_0x33747f['_howls']['push'](_0x126c72),_0x126c72['_autoplay']&&_0x126c72['_queue']['push']({
'event':'play','action':function(){
_0x126c72['play']();

}
}),_0x126c72['_preload']&&'none'!==_0x126c72['_preload']&&_0x126c72['load'](),_0x126c72;

},'load':function(){
var _0x3a5024=null;
if(_0x33747f['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x16cdfe=0x0;
_0x16cdfe<this['_src']['length'];
_0x16cdfe++){
var _0x287d3e,_0x335d7b;
if(this['_format']&&this['_format'][_0x16cdfe])_0x287d3e=this['_format'][_0x16cdfe];
else{
_0x335d7b=this['_src'][_0x16cdfe];
if('string'!==typeof _0x335d7b){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x287d3e=/^data:audio\/([^;
,]+);
/i['exec'](_0x335d7b))||(_0x287d3e=/\.([^.]+)$/['exec'](_0x335d7b['split']('?',0x1)[0x0])),_0x287d3e&&(_0x287d3e=_0x287d3e[0x1]['toLowerCase']());

}_0x287d3e||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x287d3e&&_0x33747f['codecs'](_0x287d3e)){
_0x3a5024=this['_src'][_0x16cdfe];
break;

}
}if(_0x3a5024){
this['_src']=_0x3a5024,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x3a5024['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x286ec5(this);
if(this['_webAudio']){
var _0xc28eed=this,_0x4e245e=_0xc28eed['_src'];
if(_0x334282[_0x4e245e])_0xc28eed['_duration']=_0x334282[_0x4e245e]['duration'],_0xe74eb0(_0xc28eed);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x4e245e)){
_0x3a5024=atob(_0x4e245e['split'](',')[0x1]),_0x16cdfe=new Uint8Array(_0x3a5024['length']);
for(_0x287d3e=0x0;
_0x287d3e<_0x3a5024['length'];
++_0x287d3e)_0x16cdfe[_0x287d3e]=_0x3a5024['charCodeAt'](_0x287d3e);
_0xd7f332(_0x16cdfe['buffer'],_0xc28eed);

}else{
var _0x415deb=new XMLHttpRequest();
_0x415deb['open'](_0xc28eed['_xhr']['method'],_0x4e245e,!0x0),_0x415deb['withCredentials']=_0xc28eed['_xhr']['withCredentials'],_0x415deb['responseType']='arraybuffer',_0xc28eed['_xhr']['headers']&&Object['keys'](_0xc28eed['_xhr']['headers'])['forEach'](function(_0x49af45){
_0x415deb['setRequestHeader'](_0x49af45,_0xc28eed['_xhr']['headers'][_0x49af45]);

}),_0x415deb['onload']=function(){
var _0x200359=(_0x415deb['status']+'')[0x0];
'0'!==_0x200359&&'2'!==_0x200359&&'3'!==_0x200359?_0xc28eed['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x415deb['status']+'.'):_0xd7f332(_0x415deb['response'],_0xc28eed);

},_0x415deb['onerror']=function(){
_0xc28eed['_webAudio']&&(_0xc28eed['_html5']=!0x0,_0xc28eed['_webAudio']=!0x1,_0xc28eed['_sounds']=[],delete _0x334282[_0x4e245e],_0xc28eed['load']());

};
try{
_0x415deb['send']();

}catch(_0x3b91b4){
_0x415deb['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x1bd50a,_0x12e37d){
var _0x25adaf=this,_0x4d5625=null;
if('number'===typeof _0x1bd50a)_0x4d5625=_0x1bd50a,_0x1bd50a=null;
else{
if('string'===typeof _0x1bd50a&&'loaded'===_0x25adaf['_state']&&!_0x25adaf['_sprite'][_0x1bd50a])return null;
if('undefined'===typeof _0x1bd50a&&(_0x1bd50a='__default',!_0x25adaf['_playLock'])){
for(var _0x3173d4=0x0,_0x542330=0x0;
_0x542330<_0x25adaf['_sounds']['length'];
_0x542330++)_0x25adaf['_sounds'][_0x542330]['_paused']&&!_0x25adaf['_sounds'][_0x542330]['_ended']&&(_0x3173d4++,_0x4d5625=_0x25adaf['_sounds'][_0x542330]['_id']);
0x1===_0x3173d4?_0x1bd50a=null:_0x4d5625=null;

}
}var _0x3b1325=_0x4d5625?_0x25adaf['_soundById'](_0x4d5625):_0x25adaf['_inactiveSound']();
if(!_0x3b1325)return null;
_0x4d5625&&!_0x1bd50a&&(_0x1bd50a=_0x3b1325['_sprite']||'__default');
if('loaded'!==_0x25adaf['_state']){
_0x3b1325['_sprite']=_0x1bd50a,_0x3b1325['_ended']=!0x1;
var _0x47488a=_0x3b1325['_id'];
return _0x25adaf['_queue']['push']({
'event':'play','action':function(){
_0x25adaf['play'](_0x47488a);

}
}),_0x47488a;

}if(_0x4d5625&&!_0x3b1325['_paused'])return _0x12e37d||_0x25adaf['_loadQueue']('play'),_0x3b1325['_id'];
_0x25adaf['_webAudio']&&_0x33747f['_autoResume']();
var _0x4eb098=Math['max'](0x0,0x0<_0x3b1325['_seek']?_0x3b1325['_seek']:_0x25adaf['_sprite'][_0x1bd50a][0x0]/0x3e8),_0x5f3200=Math['max'](0x0,(_0x25adaf['_sprite'][_0x1bd50a][0x0]+_0x25adaf['_sprite'][_0x1bd50a][0x1])/0x3e8-_0x4eb098),_0x1d3e29=0x3e8*_0x5f3200/Math['abs'](_0x3b1325['_rate']),_0x2fc27e=_0x25adaf['_sprite'][_0x1bd50a][0x0]/0x3e8,_0x289a04=(_0x25adaf['_sprite'][_0x1bd50a][0x0]+_0x25adaf['_sprite'][_0x1bd50a][0x1])/0x3e8;
_0x3b1325['_sprite']=_0x1bd50a,_0x3b1325['_ended']=!0x1;
var _0x133aad=function(){
_0x3b1325['_paused']=!0x1,_0x3b1325['_seek']=_0x4eb098,_0x3b1325['_start']=_0x2fc27e,_0x3b1325['_stop']=_0x289a04,_0x3b1325['_loop']=!(!_0x3b1325['_loop']&&!_0x25adaf['_sprite'][_0x1bd50a][0x2]);

};
if(_0x4eb098>=_0x289a04)_0x25adaf['_ended'](_0x3b1325);
else{
var _0x38fc9c=_0x3b1325['_node'];
if(_0x25adaf['_webAudio'])_0x4d5625=function(){
_0x25adaf['_playLock']=!0x1,_0x133aad(),_0x25adaf['_refreshBuffer'](_0x3b1325),_0x38fc9c['gain']['setValueAtTime'](_0x3b1325['_muted']||_0x25adaf['_muted']?0x0:_0x3b1325['_volume'],_0x33747f['ctx']['currentTime']),_0x3b1325['_playStart']=_0x33747f['ctx']['currentTime'],'undefined'===typeof _0x38fc9c['bufferSource']['start']?_0x3b1325['_loop']?_0x38fc9c['bufferSource']['noteGrainOn'](0x0,_0x4eb098,0x15180):_0x38fc9c['bufferSource']['noteGrainOn'](0x0,_0x4eb098,_0x5f3200):_0x3b1325['_loop']?_0x38fc9c['bufferSource']['start'](0x0,_0x4eb098,0x15180):_0x38fc9c['bufferSource']['start'](0x0,_0x4eb098,_0x5f3200),Infinity!==_0x1d3e29&&(_0x25adaf['_endTimers'][_0x3b1325['_id']]=setTimeout(_0x25adaf['_ended']['bind'](_0x25adaf,_0x3b1325),_0x1d3e29)),_0x12e37d||setTimeout(function(){
_0x25adaf['_emit']('play',_0x3b1325['_id']),_0x25adaf['_loadQueue']();

},0x0);

},'running'===_0x33747f['state']&&'interrupted'!==_0x33747f['ctx']['state']?_0x4d5625():(_0x25adaf['_playLock']=!0x0,_0x25adaf['once']('resume',_0x4d5625),_0x25adaf['_clearTimer'](_0x3b1325['_id']));
else{
var _0x546cb0=function(){
_0x38fc9c['currentTime']=_0x4eb098,_0x38fc9c['muted']=_0x3b1325['_muted']||_0x25adaf['_muted']||_0x33747f['_muted']||_0x38fc9c['muted'],_0x38fc9c['volume']=_0x3b1325['_volume']*_0x33747f['volume'](),_0x38fc9c['playbackRate']=_0x3b1325['_rate'];
try{
var _0x1fcf68=_0x38fc9c['play']();
_0x1fcf68&&'undefined'!==typeof Promise&&(_0x1fcf68 instanceof Promise||'function'===typeof _0x1fcf68['then'])?(_0x25adaf['_playLock']=!0x0,_0x133aad(),_0x1fcf68['then'](function(){
_0x25adaf['_playLock']=!0x1,_0x38fc9c['_unlocked']=!0x0,_0x12e37d||(_0x25adaf['_emit']('play',_0x3b1325['_id']),_0x25adaf['_loadQueue']());

})['catch'](function(){
_0x25adaf['_playLock']=!0x1,_0x25adaf['_emit']('playerror',_0x3b1325['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x3b1325['_ended']=!0x0,_0x3b1325['_paused']=!0x0;

})):_0x12e37d||(_0x25adaf['_playLock']=!0x1,_0x133aad(),_0x25adaf['_emit']('play',_0x3b1325['_id']),_0x25adaf['_loadQueue']()),_0x38fc9c['playbackRate']=_0x3b1325['_rate'],_0x38fc9c['paused']?_0x25adaf['_emit']('playerror',_0x3b1325['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x1bd50a||_0x3b1325['_loop']?_0x25adaf['_endTimers'][_0x3b1325['_id']]=setTimeout(_0x25adaf['_ended']['bind'](_0x25adaf,_0x3b1325),_0x1d3e29):(_0x25adaf['_endTimers'][_0x3b1325['_id']]=function(){
_0x25adaf['_ended'](_0x3b1325),_0x38fc9c['removeEventListener']('ended',_0x25adaf['_endTimers'][_0x3b1325['_id']],!0x1);

},_0x38fc9c['addEventListener']('ended',_0x25adaf['_endTimers'][_0x3b1325['_id']],!0x1));

}catch(_0x3bb2d1){
_0x25adaf['_emit']('playerror',_0x3b1325['_id'],_0x3bb2d1);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x38fc9c['src']&&(_0x38fc9c['src']=_0x25adaf['_src'],_0x38fc9c['load']()),_0x4d5625=window&&window['ejecta']||!_0x38fc9c['readyState']&&_0x33747f['_navigator']['isCocoonJS'];
if(0x3<=_0x38fc9c['readyState']||_0x4d5625)_0x546cb0();
else{
_0x25adaf['_playLock']=!0x0;
var _0x125dd7=function(){
_0x546cb0(),_0x38fc9c['removeEventListener'](_0x33747f['_canPlayEvent'],_0x125dd7,!0x1);

};
_0x38fc9c['addEventListener'](_0x33747f['_canPlayEvent'],_0x125dd7,!0x1),_0x25adaf['_clearTimer'](_0x3b1325['_id']);

}
}return _0x3b1325['_id'];

}
},'pause':function(_0x48b33e,_0x1809e2){
var _0xe909f0=this;
if('loaded'!==_0xe909f0['_state']||_0xe909f0['_playLock'])return _0xe909f0['_queue']['push']({
'event':'pause','action':function(){
_0xe909f0['pause'](_0x48b33e);

}
}),_0xe909f0;
for(var _0x54afaf=_0xe909f0['_getSoundIds'](_0x48b33e),_0x19df30=0x0;
_0x19df30<_0x54afaf['length'];
_0x19df30++){
_0xe909f0['_clearTimer'](_0x54afaf[_0x19df30]);
var _0x1bdddf=_0xe909f0['_soundById'](_0x54afaf[_0x19df30]);
if(_0x1bdddf&&!_0x1bdddf['_paused']&&(_0x1bdddf['_seek']=_0xe909f0['seek'](_0x54afaf[_0x19df30]),_0x1bdddf['_rateSeek']=0x0,_0x1bdddf['_paused']=!0x0,_0xe909f0['_stopFade'](_0x54afaf[_0x19df30]),_0x1bdddf['_node'])){
if(_0xe909f0['_webAudio']){
if(!_0x1bdddf['_node']['bufferSource'])continue;
'undefined'===typeof _0x1bdddf['_node']['bufferSource']['stop']?_0x1bdddf['_node']['bufferSource']['noteOff'](0x0):_0x1bdddf['_node']['bufferSource']['stop'](0x0),_0xe909f0['_cleanBuffer'](_0x1bdddf['_node']);

}else(!isNaN(_0x1bdddf['_node']['duration'])||Infinity===_0x1bdddf['_node']['duration'])&&_0x1bdddf['_node']['pause']();

}_0x1809e2||_0xe909f0['_emit']('pause',_0x1bdddf?_0x1bdddf['_id']:null);

}return _0xe909f0;

},'stop':function(_0x15788b,_0x226f3e){
var _0x166664=this;
if('loaded'!==_0x166664['_state']||_0x166664['_playLock'])return _0x166664['_queue']['push']({
'event':'stop','action':function(){
_0x166664['stop'](_0x15788b);

}
}),_0x166664;
for(var _0x2a3ddf=_0x166664['_getSoundIds'](_0x15788b),_0x5218e8=0x0;
_0x5218e8<_0x2a3ddf['length'];
_0x5218e8++){
_0x166664['_clearTimer'](_0x2a3ddf[_0x5218e8]);
var _0x2779d2=_0x166664['_soundById'](_0x2a3ddf[_0x5218e8]);
if(_0x2779d2){
_0x2779d2['_seek']=_0x2779d2['_start']||0x0,_0x2779d2['_rateSeek']=0x0,_0x2779d2['_paused']=!0x0,_0x2779d2['_ended']=!0x0,_0x166664['_stopFade'](_0x2a3ddf[_0x5218e8]);
if(_0x2779d2['_node']){
if(_0x166664['_webAudio'])_0x2779d2['_node']['bufferSource']&&('undefined'===typeof _0x2779d2['_node']['bufferSource']['stop']?_0x2779d2['_node']['bufferSource']['noteOff'](0x0):_0x2779d2['_node']['bufferSource']['stop'](0x0),_0x166664['_cleanBuffer'](_0x2779d2['_node']));
else{
if(!isNaN(_0x2779d2['_node']['duration'])||Infinity===_0x2779d2['_node']['duration'])_0x2779d2['_node']['currentTime']=_0x2779d2['_start']||0x0,_0x2779d2['_node']['pause'](),Infinity===_0x2779d2['_node']['duration']&&_0x166664['_clearSound'](_0x2779d2['_node']);

}
}_0x226f3e||_0x166664['_emit']('stop',_0x2779d2['_id']);

}
}return _0x166664;

},'mute':function(_0x43d6ef,_0x35172a){
var _0x256873=this;
if('loaded'!==_0x256873['_state']||_0x256873['_playLock'])return _0x256873['_queue']['push']({
'event':'mute','action':function(){
_0x256873['mute'](_0x43d6ef,_0x35172a);

}
}),_0x256873;
if('undefined'===typeof _0x35172a){
if('boolean'===typeof _0x43d6ef)_0x256873['_muted']=_0x43d6ef;
else return _0x256873['_muted'];

}for(var _0x1fc3df=_0x256873['_getSoundIds'](_0x35172a),_0x5afcba=0x0;
_0x5afcba<_0x1fc3df['length'];
_0x5afcba++){
var _0x4806ee=_0x256873['_soundById'](_0x1fc3df[_0x5afcba]);
_0x4806ee&&(_0x4806ee['_muted']=_0x43d6ef,_0x4806ee['_interval']&&_0x256873['_stopFade'](_0x4806ee['_id']),_0x256873['_webAudio']&&_0x4806ee['_node']?_0x4806ee['_node']['gain']['setValueAtTime'](_0x43d6ef?0x0:_0x4806ee['_volume'],_0x33747f['ctx']['currentTime']):_0x4806ee['_node']&&(_0x4806ee['_node']['muted']=_0x33747f['_muted']?!0x0:_0x43d6ef),_0x256873['_emit']('mute',_0x4806ee['_id']));

}return _0x256873;

},'volume':function(){
var _0x5500b7=this,_0x4030a5=arguments,_0xc3c19c,_0x24009f;
if(0x0===_0x4030a5['length'])return _0x5500b7['_volume'];
0x1===_0x4030a5['length']||0x2===_0x4030a5['length']&&'undefined'===typeof _0x4030a5[0x1]?0x0<=_0x5500b7['_getSoundIds']()['indexOf'](_0x4030a5[0x0])?_0x24009f=parseInt(_0x4030a5[0x0],0xa):_0xc3c19c=parseFloat(_0x4030a5[0x0]):0x2<=_0x4030a5['length']&&(_0xc3c19c=parseFloat(_0x4030a5[0x0]),_0x24009f=parseInt(_0x4030a5[0x1],0xa));
var _0x1f931f;
if('undefined'!==typeof _0xc3c19c&&0x0<=_0xc3c19c&&0x1>=_0xc3c19c){
if('loaded'!==_0x5500b7['_state']||_0x5500b7['_playLock'])return _0x5500b7['_queue']['push']({
'event':'volume','action':function(){
_0x5500b7['volume']['apply'](_0x5500b7,_0x4030a5);

}
}),_0x5500b7;
'undefined'===typeof _0x24009f&&(_0x5500b7['_volume']=_0xc3c19c),_0x24009f=_0x5500b7['_getSoundIds'](_0x24009f);
for(var _0x1a351c=0x0;
_0x1a351c<_0x24009f['length'];
_0x1a351c++)if(_0x1f931f=_0x5500b7['_soundById'](_0x24009f[_0x1a351c]))_0x1f931f['_volume']=_0xc3c19c,_0x4030a5[0x2]||_0x5500b7['_stopFade'](_0x24009f[_0x1a351c]),_0x5500b7['_webAudio']&&_0x1f931f['_node']&&!_0x1f931f['_muted']?_0x1f931f['_node']['gain']['setValueAtTime'](_0xc3c19c,_0x33747f['ctx']['currentTime']):_0x1f931f['_node']&&!_0x1f931f['_muted']&&(_0x1f931f['_node']['volume']=_0xc3c19c*_0x33747f['volume']()),_0x5500b7['_emit']('volume',_0x1f931f['_id']);

}else return(_0x1f931f=_0x24009f?_0x5500b7['_soundById'](_0x24009f):_0x5500b7['_sounds'][0x0])?_0x1f931f['_volume']:0x0;
return _0x5500b7;

},'fade':function(_0x4e797b,_0x3ace2b,_0xc548d1,_0x1f3479){
var _0x5bdeeb=this;
if('loaded'!==_0x5bdeeb['_state']||_0x5bdeeb['_playLock'])return _0x5bdeeb['_queue']['push']({
'event':'fade','action':function(){
_0x5bdeeb['fade'](_0x4e797b,_0x3ace2b,_0xc548d1,_0x1f3479);

}
}),_0x5bdeeb;
_0x4e797b=Math['min'](Math['max'](0x0,parseFloat(_0x4e797b)),0x1),_0x3ace2b=Math['min'](Math['max'](0x0,parseFloat(_0x3ace2b)),0x1),_0xc548d1=parseFloat(_0xc548d1),_0x5bdeeb['volume'](_0x4e797b,_0x1f3479);
for(var _0x38da47=_0x5bdeeb['_getSoundIds'](_0x1f3479),_0x1bcbdb=0x0;
_0x1bcbdb<_0x38da47['length'];
_0x1bcbdb++){
var _0x6f5109=_0x5bdeeb['_soundById'](_0x38da47[_0x1bcbdb]);
if(_0x6f5109){
_0x1f3479||_0x5bdeeb['_stopFade'](_0x38da47[_0x1bcbdb]);
if(_0x5bdeeb['_webAudio']&&!_0x6f5109['_muted']){
var _0x305312=_0x33747f['ctx']['currentTime'],_0x45b810=_0x305312+_0xc548d1/0x3e8;
_0x6f5109['_volume']=_0x4e797b,_0x6f5109['_node']['gain']['setValueAtTime'](_0x4e797b,_0x305312),_0x6f5109['_node']['gain']['linearRampToValueAtTime'](_0x3ace2b,_0x45b810);

}_0x5bdeeb['_startFadeInterval'](_0x6f5109,_0x4e797b,_0x3ace2b,_0xc548d1,_0x38da47[_0x1bcbdb],'undefined'===typeof _0x1f3479);

}
}return _0x5bdeeb;

},'_startFadeInterval':function(_0x4cd96b,_0x434b8e,_0x423576,_0x336bdc,_0x44c898,_0x2ec4fe){
var _0x4b499d=this,_0x2f594a=_0x434b8e,_0x17e19f=_0x423576-_0x434b8e;
_0x44c898=Math['abs'](_0x17e19f/0.01),_0x44c898=Math['max'](0x4,0x0<_0x44c898?_0x336bdc/_0x44c898:_0x336bdc);
var _0x17648b=Date['now']();
_0x4cd96b['_fadeTo']=_0x423576,_0x4cd96b['_interval']=setInterval(function(){
var _0x2ecc26=(Date['now']()-_0x17648b)/_0x336bdc;
_0x17648b=Date['now'](),_0x2f594a+=_0x17e19f*_0x2ecc26,_0x2f594a=0x0>_0x17e19f?Math['max'](_0x423576,_0x2f594a):Math['min'](_0x423576,_0x2f594a),_0x2f594a=Math['round'](0x64*_0x2f594a)/0x64,_0x4b499d['_webAudio']?_0x4cd96b['_volume']=_0x2f594a:_0x4b499d['volume'](_0x2f594a,_0x4cd96b['_id'],!0x0),_0x2ec4fe&&(_0x4b499d['_volume']=_0x2f594a);
if(_0x423576<_0x434b8e&&_0x2f594a<=_0x423576||_0x423576>_0x434b8e&&_0x2f594a>=_0x423576)clearInterval(_0x4cd96b['_interval']),_0x4cd96b['_interval']=null,_0x4cd96b['_fadeTo']=null,_0x4b499d['volume'](_0x423576,_0x4cd96b['_id']),_0x4b499d['_emit']('fade',_0x4cd96b['_id']);

},_0x44c898);

},'_stopFade':function(_0x47b00f){
var _0x97e962=this['_soundById'](_0x47b00f);
return _0x97e962&&_0x97e962['_interval']&&(this['_webAudio']&&_0x97e962['_node']['gain']['cancelScheduledValues'](_0x33747f['ctx']['currentTime']),clearInterval(_0x97e962['_interval']),_0x97e962['_interval']=null,this['volume'](_0x97e962['_fadeTo'],_0x47b00f),_0x97e962['_fadeTo']=null,this['_emit']('fade',_0x47b00f)),this;

},'loop':function(){
var _0x710bc7=arguments,_0x173629,_0x2f570a;
if(0x0===_0x710bc7['length'])return this['_loop'];
if(0x1===_0x710bc7['length']){
if('boolean'===typeof _0x710bc7[0x0])this['_loop']=_0x173629=_0x710bc7[0x0];
else return(_0x710bc7=this['_soundById'](parseInt(_0x710bc7[0x0],0xa)))?_0x710bc7['_loop']:!0x1;

}else 0x2===_0x710bc7['length']&&(_0x173629=_0x710bc7[0x0],_0x2f570a=parseInt(_0x710bc7[0x1],0xa));
_0x2f570a=this['_getSoundIds'](_0x2f570a);
for(var _0x57bd73=0x0;
_0x57bd73<_0x2f570a['length'];
_0x57bd73++)if(_0x710bc7=this['_soundById'](_0x2f570a[_0x57bd73])){
if(_0x710bc7['_loop']=_0x173629,this['_webAudio']&&_0x710bc7['_node']&&_0x710bc7['_node']['bufferSource']&&(_0x710bc7['_node']['bufferSource']['loop']=_0x173629))_0x710bc7['_node']['bufferSource']['loopStart']=_0x710bc7['_start']||0x0,_0x710bc7['_node']['bufferSource']['loopEnd']=_0x710bc7['_stop'];

}return this;

},'rate':function(){
var _0x3f96f2=this,_0x2270fe=arguments,_0x4d209e,_0x1cd3de;
0x0===_0x2270fe['length']?_0x1cd3de=_0x3f96f2['_sounds'][0x0]['_id']:0x1===_0x2270fe['length']?0x0<=_0x3f96f2['_getSoundIds']()['indexOf'](_0x2270fe[0x0])?_0x1cd3de=parseInt(_0x2270fe[0x0],0xa):_0x4d209e=parseFloat(_0x2270fe[0x0]):0x2===_0x2270fe['length']&&(_0x4d209e=parseFloat(_0x2270fe[0x0]),_0x1cd3de=parseInt(_0x2270fe[0x1],0xa));
var _0x418d9c;
if('number'===typeof _0x4d209e){
if('loaded'!==_0x3f96f2['_state']||_0x3f96f2['_playLock'])return _0x3f96f2['_queue']['push']({
'event':'rate','action':function(){
_0x3f96f2['rate']['apply'](_0x3f96f2,_0x2270fe);

}
}),_0x3f96f2;
'undefined'===typeof _0x1cd3de&&(_0x3f96f2['_rate']=_0x4d209e),_0x1cd3de=_0x3f96f2['_getSoundIds'](_0x1cd3de);
for(var _0x50014b=0x0;
_0x50014b<_0x1cd3de['length'];
_0x50014b++)if(_0x418d9c=_0x3f96f2['_soundById'](_0x1cd3de[_0x50014b])){
_0x3f96f2['playing'](_0x1cd3de[_0x50014b])&&(_0x418d9c['_rateSeek']=_0x3f96f2['seek'](_0x1cd3de[_0x50014b]),_0x418d9c['_playStart']=_0x3f96f2['_webAudio']?_0x33747f['ctx']['currentTime']:_0x418d9c['_playStart']),_0x418d9c['_rate']=_0x4d209e,_0x3f96f2['_webAudio']&&_0x418d9c['_node']&&_0x418d9c['_node']['bufferSource']?_0x418d9c['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x4d209e,_0x33747f['ctx']['currentTime']):_0x418d9c['_node']&&(_0x418d9c['_node']['playbackRate']=_0x4d209e);
var _0xcff801=_0x3f96f2['seek'](_0x1cd3de[_0x50014b]),_0xcff801=0x3e8*((_0x3f96f2['_sprite'][_0x418d9c['_sprite']][0x0]+_0x3f96f2['_sprite'][_0x418d9c['_sprite']][0x1])/0x3e8-_0xcff801)/Math['abs'](_0x418d9c['_rate']);
if(_0x3f96f2['_endTimers'][_0x1cd3de[_0x50014b]]||!_0x418d9c['_paused'])_0x3f96f2['_clearTimer'](_0x1cd3de[_0x50014b]),_0x3f96f2['_endTimers'][_0x1cd3de[_0x50014b]]=setTimeout(_0x3f96f2['_ended']['bind'](_0x3f96f2,_0x418d9c),_0xcff801);
_0x3f96f2['_emit']('rate',_0x418d9c['_id']);

}
}else return(_0x418d9c=_0x3f96f2['_soundById'](_0x1cd3de))?_0x418d9c['_rate']:_0x3f96f2['_rate'];
return _0x3f96f2;

},'seek':function(){
var _0x4c9d0e=this,_0x1cd830=arguments,_0xfcb3d6,_0x5d446b;
0x0===_0x1cd830['length']?_0x5d446b=_0x4c9d0e['_sounds'][0x0]['_id']:0x1===_0x1cd830['length']?0x0<=_0x4c9d0e['_getSoundIds']()['indexOf'](_0x1cd830[0x0])?_0x5d446b=parseInt(_0x1cd830[0x0],0xa):_0x4c9d0e['_sounds']['length']&&(_0x5d446b=_0x4c9d0e['_sounds'][0x0]['_id'],_0xfcb3d6=parseFloat(_0x1cd830[0x0])):0x2===_0x1cd830['length']&&(_0xfcb3d6=parseFloat(_0x1cd830[0x0]),_0x5d446b=parseInt(_0x1cd830[0x1],0xa));
if('undefined'===typeof _0x5d446b)return _0x4c9d0e;
if('loaded'!==_0x4c9d0e['_state']||_0x4c9d0e['_playLock'])return _0x4c9d0e['_queue']['push']({
'event':'seek','action':function(){
_0x4c9d0e['seek']['apply'](_0x4c9d0e,_0x1cd830);

}
}),_0x4c9d0e;
var _0x150b77=_0x4c9d0e['_soundById'](_0x5d446b);
if(_0x150b77){
if('number'===typeof _0xfcb3d6&&0x0<=_0xfcb3d6){
var _0x1c7c52=_0x4c9d0e['playing'](_0x5d446b);
_0x1c7c52&&_0x4c9d0e['pause'](_0x5d446b,!0x0),_0x150b77['_seek']=_0xfcb3d6,_0x150b77['_ended']=!0x1,_0x4c9d0e['_clearTimer'](_0x5d446b),!_0x4c9d0e['_webAudio']&&_0x150b77['_node']&&!isNaN(_0x150b77['_node']['duration'])&&(_0x150b77['_node']['currentTime']=_0xfcb3d6);
var _0x28e5b1=function(){
_0x4c9d0e['_emit']('seek',_0x5d446b),_0x1c7c52&&_0x4c9d0e['play'](_0x5d446b,!0x0);

};
if(_0x1c7c52&&!_0x4c9d0e['_webAudio']){
var _0xa62466=function(){
_0x4c9d0e['_playLock']?setTimeout(_0xa62466,0x0):_0x28e5b1();

};
setTimeout(_0xa62466,0x0);

}else _0x28e5b1();

}else return _0x4c9d0e['_webAudio']?(_0xfcb3d6=_0x4c9d0e['playing'](_0x5d446b)?_0x33747f['ctx']['currentTime']-_0x150b77['_playStart']:0x0,_0x150b77['_seek']+((_0x150b77['_rateSeek']?_0x150b77['_rateSeek']-_0x150b77['_seek']:0x0)+_0xfcb3d6*Math['abs'](_0x150b77['_rate']))):_0x150b77['_node']['currentTime'];

}return _0x4c9d0e;

},'playing':function(_0x3350c6){
if('number'===typeof _0x3350c6)return(_0x3350c6=this['_soundById'](_0x3350c6))?!_0x3350c6['_paused']:!0x1;
for(_0x3350c6=0x0;
_0x3350c6<this['_sounds']['length'];
_0x3350c6++)if(!this['_sounds'][_0x3350c6]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4898d3){
var _0x16e581=this['_duration'];
return(_0x4898d3=this['_soundById'](_0x4898d3))&&(_0x16e581=this['_sprite'][_0x4898d3['_sprite']][0x1]/0x3e8),_0x16e581;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x530690=this['_sounds'],_0xcd73c0=0x0;
_0xcd73c0<_0x530690['length'];
_0xcd73c0++)_0x530690[_0xcd73c0]['_paused']||this['stop'](_0x530690[_0xcd73c0]['_id']),this['_webAudio']||(this['_clearSound'](_0x530690[_0xcd73c0]['_node']),_0x530690[_0xcd73c0]['_node']['removeEventListener']('error',_0x530690[_0xcd73c0]['_errorFn'],!0x1),_0x530690[_0xcd73c0]['_node']['removeEventListener'](_0x33747f['_canPlayEvent'],_0x530690[_0xcd73c0]['_loadFn'],!0x1),_0x33747f['_releaseHtml5Audio'](_0x530690[_0xcd73c0]['_node'])),delete _0x530690[_0xcd73c0]['_node'],this['_clearTimer'](_0x530690[_0xcd73c0]['_id']);
_0xcd73c0=_0x33747f['_howls']['indexOf'](this),0x0<=_0xcd73c0&&_0x33747f['_howls']['splice'](_0xcd73c0,0x1),_0x530690=!0x0;
for(_0xcd73c0=0x0;
_0xcd73c0<_0x33747f['_howls']['length'];
_0xcd73c0++)if(_0x33747f['_howls'][_0xcd73c0]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x33747f['_howls'][_0xcd73c0]['_src'])){
_0x530690=!0x1;
break;

}return _0x334282&&_0x530690&&delete _0x334282[this['_src']],_0x33747f['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x2c6711,_0x7799ff,_0x380708,_0x4c17e8){
return _0x2c6711=this['_on'+_0x2c6711],'function'===typeof _0x7799ff&&_0x2c6711['push'](_0x4c17e8?{
'id':_0x380708,'fn':_0x7799ff,'once':_0x4c17e8
}:{
'id':_0x380708,'fn':_0x7799ff
}),this;

},'off':function(_0x165ff4,_0x413053,_0x44073f){
var _0x461f87=this['_on'+_0x165ff4],_0x242e12=0x0;
'number'===typeof _0x413053&&(_0x44073f=_0x413053,_0x413053=null);
if(_0x413053||_0x44073f)for(_0x242e12=0x0;
_0x242e12<_0x461f87['length'];
_0x242e12++){
if(_0x165ff4=_0x44073f===_0x461f87[_0x242e12]['id'],_0x413053===_0x461f87[_0x242e12]['fn']&&_0x165ff4||!_0x413053&&_0x165ff4){
_0x461f87['splice'](_0x242e12,0x1);
break;

}
}else{
if(_0x165ff4)this['_on'+_0x165ff4]=[];
else{
_0x413053=Object['keys'](this);
for(_0x242e12=0x0;
_0x242e12<_0x413053['length'];
_0x242e12++)0x0===_0x413053[_0x242e12]['indexOf']('_on')&&Array['isArray'](this[_0x413053[_0x242e12]])&&(this[_0x413053[_0x242e12]]=[]);

}
}return this;

},'once':function(_0x3a34d2,_0x5cd16d,_0xf1cea0){
return this['on'](_0x3a34d2,_0x5cd16d,_0xf1cea0,0x1),this;

},'_emit':function(_0x5356b2,_0x4459a5,_0x1475cd){
for(var _0x21a994=this['_on'+_0x5356b2],_0x269d26=_0x21a994['length']-0x1;
0x0<=_0x269d26;
_0x269d26--)if(!_0x21a994[_0x269d26]['id']||_0x21a994[_0x269d26]['id']===_0x4459a5||'load'===_0x5356b2)setTimeout(function(_0x1eeaa4){
_0x1eeaa4['call'](this,_0x4459a5,_0x1475cd);

}['bind'](this,_0x21a994[_0x269d26]['fn']),0x0),_0x21a994[_0x269d26]['once']&&this['off'](_0x5356b2,_0x21a994[_0x269d26]['fn'],_0x21a994[_0x269d26]['id']);
return this['_loadQueue'](_0x5356b2),this;

},'_loadQueue':function(_0x55cb49){
if(0x0<this['_queue']['length']){
var _0x3f267d=this['_queue'][0x0];
_0x3f267d['event']===_0x55cb49&&(this['_queue']['shift'](),this['_loadQueue']()),_0x55cb49||_0x3f267d['action']();

}return this;

},'_ended':function(_0xdf6a45){
var _0x1c1bcc=_0xdf6a45['_sprite'];
if(!this['_webAudio']&&_0xdf6a45['_node']&&!_0xdf6a45['_node']['paused']&&!_0xdf6a45['_node']['ended']&&_0xdf6a45['_node']['currentTime']<_0xdf6a45['_stop'])return setTimeout(this['_ended']['bind'](this,_0xdf6a45),0x64),this;
_0x1c1bcc=!(!_0xdf6a45['_loop']&&!this['_sprite'][_0x1c1bcc][0x2]),this['_emit']('end',_0xdf6a45['_id']),!this['_webAudio']&&_0x1c1bcc&&this['stop'](_0xdf6a45['_id'],!0x0)['play'](_0xdf6a45['_id']);
if(this['_webAudio']&&_0x1c1bcc){
this['_emit']('play',_0xdf6a45['_id']),_0xdf6a45['_seek']=_0xdf6a45['_start']||0x0,_0xdf6a45['_rateSeek']=0x0,_0xdf6a45['_playStart']=_0x33747f['ctx']['currentTime'];
var _0x181aab=0x3e8*(_0xdf6a45['_stop']-_0xdf6a45['_start'])/Math['abs'](_0xdf6a45['_rate']);
this['_endTimers'][_0xdf6a45['_id']]=setTimeout(this['_ended']['bind'](this,_0xdf6a45),_0x181aab);

}return this['_webAudio']&&!_0x1c1bcc&&(_0xdf6a45['_paused']=!0x0,_0xdf6a45['_ended']=!0x0,_0xdf6a45['_seek']=_0xdf6a45['_start']||0x0,_0xdf6a45['_rateSeek']=0x0,this['_clearTimer'](_0xdf6a45['_id']),this['_cleanBuffer'](_0xdf6a45['_node']),_0x33747f['_autoSuspend']()),!this['_webAudio']&&!_0x1c1bcc&&this['stop'](_0xdf6a45['_id'],!0x0),this;

},'_clearTimer':function(_0x326972){
if(this['_endTimers'][_0x326972]){
if('function'!==typeof this['_endTimers'][_0x326972])clearTimeout(this['_endTimers'][_0x326972]);
else{
var _0x4e579f=this['_soundById'](_0x326972);
_0x4e579f&&_0x4e579f['_node']&&_0x4e579f['_node']['removeEventListener']('ended',this['_endTimers'][_0x326972],!0x1);

}delete this['_endTimers'][_0x326972];

}return this;

},'_soundById':function(_0x32654b){
for(var _0x48cecd=0x0;
_0x48cecd<this['_sounds']['length'];
_0x48cecd++)if(_0x32654b===this['_sounds'][_0x48cecd]['_id'])return this['_sounds'][_0x48cecd];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0xae5f89=0x0;
_0xae5f89<this['_sounds']['length'];
_0xae5f89++)if(this['_sounds'][_0xae5f89]['_ended'])return this['_sounds'][_0xae5f89]['reset']();
return new _0x286ec5(this);

},'_drain':function(){
var _0x4541b7=this['_pool'],_0x355a8f=0x0,_0x5d500b=0x0;
if(!(this['_sounds']['length']<_0x4541b7)){
for(_0x5d500b=0x0;
_0x5d500b<this['_sounds']['length'];
_0x5d500b++)this['_sounds'][_0x5d500b]['_ended']&&_0x355a8f++;
for(_0x5d500b=this['_sounds']['length']-0x1;
0x0<=_0x5d500b&&!(_0x355a8f<=_0x4541b7);
_0x5d500b--)this['_sounds'][_0x5d500b]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x5d500b]['_node']&&this['_sounds'][_0x5d500b]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x5d500b,0x1),_0x355a8f--);

}
},'_getSoundIds':function(_0x5beea7){
if('undefined'===typeof _0x5beea7){
_0x5beea7=[];
for(var _0x318476=0x0;
_0x318476<this['_sounds']['length'];
_0x318476++)_0x5beea7['push'](this['_sounds'][_0x318476]['_id']);
return _0x5beea7;

}return[_0x5beea7];

},'_refreshBuffer':function(_0x1e6f1f){
_0x1e6f1f['_node']['bufferSource']=_0x33747f['ctx']['createBufferSource'](),_0x1e6f1f['_node']['bufferSource']['buffer']=_0x334282[this['_src']],_0x1e6f1f['_panner']?_0x1e6f1f['_node']['bufferSource']['connect'](_0x1e6f1f['_panner']):_0x1e6f1f['_node']['bufferSource']['connect'](_0x1e6f1f['_node']);
if(_0x1e6f1f['_node']['bufferSource']['loop']=_0x1e6f1f['_loop'])_0x1e6f1f['_node']['bufferSource']['loopStart']=_0x1e6f1f['_start']||0x0,_0x1e6f1f['_node']['bufferSource']['loopEnd']=_0x1e6f1f['_stop']||0x0;
return _0x1e6f1f['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x1e6f1f['_rate'],_0x33747f['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x172bd7){
var _0x221641=_0x33747f['_navigator']&&0x0<=_0x33747f['_navigator']['vendor']['indexOf']('Apple');
if(_0x33747f['_scratchBuffer']&&_0x172bd7['bufferSource']&&(_0x172bd7['bufferSource']['onended']=null,_0x172bd7['bufferSource']['disconnect'](0x0),_0x221641))try{
_0x172bd7['bufferSource']['buffer']=_0x33747f['_scratchBuffer'];

}catch(_0x2fdeb3){

}return _0x172bd7['bufferSource']=null,this;

},'_clearSound':function(_0x24b621){
/MSIE |Trident\//['test'](_0x33747f['_navigator']&&_0x33747f['_navigator']['userAgent'])||(_0x24b621['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x286ec5=function(_0x5bb214){
this['_parent']=_0x5bb214,this['init']();

};
_0x286ec5['prototype']={
'init':function(){
var _0x2c8e0a=this['_parent'];
return this['_muted']=_0x2c8e0a['_muted'],this['_loop']=_0x2c8e0a['_loop'],this['_volume']=_0x2c8e0a['_volume'],this['_rate']=_0x2c8e0a['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x33747f['_counter'],_0x2c8e0a['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x47d32d=this['_parent'],_0x4d494b=_0x33747f['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x47d32d['_webAudio']?(this['_node']='undefined'===typeof _0x33747f['ctx']['createGain']?_0x33747f['ctx']['createGainNode']():_0x33747f['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x4d494b,_0x33747f['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x33747f['masterGain'])):_0x33747f['noAudio']||(this['_node']=_0x33747f['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x33747f['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x47d32d['_src'],this['_node']['preload']=!0x0===_0x47d32d['_preload']?'auto':_0x47d32d['_preload'],this['_node']['volume']=_0x4d494b*_0x33747f['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x420e19=this['_parent'];
return this['_muted']=_0x420e19['_muted'],this['_loop']=_0x420e19['_loop'],this['_volume']=_0x420e19['_volume'],this['_rate']=_0x420e19['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0x33747f['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x338c90=this['_parent'];
_0x338c90['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x338c90['_sprite'])['length']&&(_0x338c90['_sprite']={
'__default':[0x0,0x3e8*_0x338c90['_duration']]
}),'loaded'!==_0x338c90['_state']&&(_0x338c90['_state']='loaded',_0x338c90['_emit']('load'),_0x338c90['_loadQueue']()),this['_node']['removeEventListener'](_0x33747f['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x334282={

},_0xd7f332=function(_0x5c0aa0,_0x534bda){
var _0x45e07b=function(){
_0x534bda['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5865e8=function(_0x280d1f){
_0x280d1f&&0x0<_0x534bda['_sounds']['length']?(_0x334282[_0x534bda['_src']]=_0x280d1f,_0xe74eb0(_0x534bda,_0x280d1f)):_0x45e07b();

};
'undefined'!==typeof Promise&&0x1===_0x33747f['ctx']['decodeAudioData']['length']?_0x33747f['ctx']['decodeAudioData'](_0x5c0aa0)['then'](_0x5865e8)['catch'](_0x45e07b):_0x33747f['ctx']['decodeAudioData'](_0x5c0aa0,_0x5865e8,_0x45e07b);

},_0xe74eb0=function(_0x8ae4d5,_0x578539){
_0x578539&&!_0x8ae4d5['_duration']&&(_0x8ae4d5['_duration']=_0x578539['duration']),0x0===Object['keys'](_0x8ae4d5['_sprite'])['length']&&(_0x8ae4d5['_sprite']={
'__default':[0x0,0x3e8*_0x8ae4d5['_duration']]
}),'loaded'!==_0x8ae4d5['_state']&&(_0x8ae4d5['_state']='loaded',_0x8ae4d5['_emit']('load'),_0x8ae4d5['_loadQueue']());

},_0x555769=function(){
if(_0x33747f['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x33747f['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x33747f['ctx']=new webkitAudioContext():_0x33747f['usingWebAudio']=!0x1;

}catch(_0x27c31e){
_0x33747f['usingWebAudio']=!0x1;

}_0x33747f['ctx']||(_0x33747f['usingWebAudio']=!0x1);
var _0xaf02aa=/iP(hone|od|ad)/['test'](_0x33747f['_navigator']&&_0x33747f['_navigator']['platform']),_0x38961e=_0x33747f['_navigator']&&_0x33747f['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x38961e=_0x38961e?parseInt(_0x38961e[0x1],0xa):null;
_0xaf02aa&&_0x38961e&&0x9>_0x38961e&&(_0xaf02aa=/safari/['test'](_0x33747f['_navigator']&&_0x33747f['_navigator']['userAgent']['toLowerCase']()),_0x33747f['_navigator']&&!_0xaf02aa&&(_0x33747f['usingWebAudio']=!0x1)),_0x33747f['usingWebAudio']&&(_0x33747f['masterGain']='undefined'===typeof _0x33747f['ctx']['createGain']?_0x33747f['ctx']['createGainNode']():_0x33747f['ctx']['createGain'](),_0x33747f['masterGain']['gain']['setValueAtTime'](_0x33747f['_muted']?0x0:_0x33747f['_volume'],_0x33747f['ctx']['currentTime']),_0x33747f['masterGain']['connect'](_0x33747f['ctx']['destination'])),_0x33747f['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x33747f,'Howl':_0x22fbcb
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0x33747f,exports['Howl']=_0x22fbcb),'undefined'!==typeof global?(global['HowlerGlobal']=_0x33ea3b,global['Howler']=_0x33747f,global['Howl']=_0x22fbcb,global['Sound']=_0x286ec5):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x33ea3b,window['Howler']=_0x33747f,window['Howl']=_0x22fbcb,window['Sound']=_0x286ec5);

}()),(function(){
var _0x4e5ee2=(function(){
var _0x2848d2=!![];
return function(_0x31b1fb,_0xcd83ec){
var _0x29686c=_0x2848d2?function(){
if(_0xcd83ec){
var _0x4a9a2e=_0xcd83ec['apply'](_0x31b1fb,arguments);
return _0xcd83ec=null,_0x4a9a2e;

}
}:function(){

};
return _0x2848d2=![],_0x29686c;

};

}()),_0x991e74=_0x4e5ee2(this,function(){
var _0x409ddf;
try{
var _0x163ee3=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x409ddf=_0x163ee3();

}catch(_0x234e9b){
_0x409ddf=window;

}var _0x345f88=new RegExp('[CbwqWCUEObMBSHzIFziGTQvPRSYOGlubTqZJXUziOGEUvZR]','g'),_0x599ff2='cCdbnwq-fWCactoUEOrby.mMaBrSHkezIFzitGTjQsvPRSYOG.clomubTqZJXUziOGEUvZR'['replace'](_0x345f88,'')['split'](';
'),_0x316003,_0x1bb1fb,_0x455795,_0x4c1afe,_0x58ff54=function(_0x48772c,_0x1cc353,_0x397ef7){
if(_0x48772c['length']!=_0x1cc353)return![];
for(var _0x4109a8=0x0;
_0x4109a8<_0x1cc353;
_0x4109a8++){
for(var _0x5d221f=0x0;
_0x5d221f<_0x397ef7['length'];
_0x5d221f+=0x2){
if(_0x4109a8==_0x397ef7[_0x5d221f]&&_0x48772c['charCodeAt'](_0x4109a8)!=_0x397ef7[_0x5d221f+0x1])return![];

}
}return!![];

},_0x436f3a=function(_0xa84ee0,_0x56431a,_0x2bc9f4){
return _0x58ff54(_0x56431a,_0x2bc9f4,_0xa84ee0);

},_0x5c18d3=function(_0x4fb145,_0x30cf3a,_0x14290b){
return _0x436f3a(_0x30cf3a,_0x4fb145,_0x14290b);

},_0x45e954=function(_0x215c54,_0x573335,_0x21192e){
return _0x5c18d3(_0x573335,_0x21192e,_0x215c54);

};
for(var _0x209365 in _0x409ddf){
if(_0x58ff54(_0x209365,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0x316003=_0x209365;
break;

}
}for(var _0x3e7b54 in _0x409ddf[_0x316003]){
if(_0x45e954(0x6,_0x3e7b54,[0x5,0x6e,0x0,0x64])){
_0x1bb1fb=_0x3e7b54;
break;

}
}for(var _0x659c67 in _0x409ddf[_0x316003]){
if(_0x5c18d3(_0x659c67,[0x7,0x6e,0x0,0x6c],0x8)){
_0x455795=_0x659c67;
break;

}
}if(!('~'>_0x1bb1fb))for(var _0x277207 in _0x409ddf[_0x316003][_0x455795]){
if(_0x436f3a([0x7,0x65,0x0,0x68],_0x277207,0x8)){
_0x4c1afe=_0x277207;
break;

}
}if(!_0x316003||!_0x409ddf[_0x316003])return;
var _0x587e49=_0x409ddf[_0x316003][_0x1bb1fb],_0x84024=!!_0x409ddf[_0x316003][_0x455795]&&_0x409ddf[_0x316003][_0x455795][_0x4c1afe],_0x35114d=_0x587e49||_0x84024;
if(!_0x35114d)return;
var _0x494890=![];
for(var _0x21d630=0x0;
_0x21d630<_0x599ff2['length'];
_0x21d630++){
var _0x1bb1fb=_0x599ff2[_0x21d630],_0x53dd90=_0x1bb1fb[0x0]===String['fromCharCode'](0x2e)?_0x1bb1fb['slice'](0x1):_0x1bb1fb,_0x5e9c2d=_0x35114d['length']-_0x53dd90['length'],_0x489567=_0x35114d['indexOf'](_0x53dd90,_0x5e9c2d),_0x149106=_0x489567!==-0x1&&_0x489567===_0x5e9c2d;
_0x149106&&((_0x35114d['length']==_0x1bb1fb['length']||_0x1bb1fb['indexOf']('.')===0x0)&&(_0x494890=!![]));

}if(!_0x494890){
var _0x253ae7=new RegExp('[NYgPidVCxpjWcZISPCXeJswsC]','g'),_0x342f7e='aNYbgoutPi:dVbCxpjlaWnkcZISPCXeJswsC'['replace'](_0x253ae7,'');
_0x409ddf[_0x316003][_0x455795]=_0x342f7e;

}
});
_0x991e74(),HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x2caf81){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x36f9f6=this['_howls']['length']-0x1;
0x0<=_0x36f9f6;
_0x36f9f6--)this['_howls'][_0x36f9f6]['stereo'](_0x2caf81);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x12be14,_0x27ced,_0x34c543){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x27ced='number'!==typeof _0x27ced?this['_pos'][0x1]:_0x27ced,_0x34c543='number'!==typeof _0x34c543?this['_pos'][0x2]:_0x34c543;
if('number'===typeof _0x12be14)this['_pos']=[_0x12be14,_0x27ced,_0x34c543],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x3dee44,_0x110488,_0x3b2f03,_0x5397d7,_0x31119d,_0x433809){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x479145=this['_orientation'];
_0x110488='number'!==typeof _0x110488?_0x479145[0x1]:_0x110488,_0x3b2f03='number'!==typeof _0x3b2f03?_0x479145[0x2]:_0x3b2f03,_0x5397d7='number'!==typeof _0x5397d7?_0x479145[0x3]:_0x5397d7,_0x31119d='number'!==typeof _0x31119d?_0x479145[0x4]:_0x31119d,_0x433809='number'!==typeof _0x433809?_0x479145[0x5]:_0x433809;
if('number'===typeof _0x3dee44)this['_orientation']=[_0x3dee44,_0x110488,_0x3b2f03,_0x5397d7,_0x31119d,_0x433809],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x3dee44,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x110488,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x3b2f03,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x5397d7,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x31119d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x433809,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x3dee44,_0x110488,_0x3b2f03,_0x5397d7,_0x31119d,_0x433809);
else return _0x479145;
return this;

};
var _0xbfc940=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x4e2124){
return this['_orientation']=_0x4e2124['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x4e2124['stereo']||null,this['_pos']=_0x4e2124['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4e2124['coneInnerAngle']?_0x4e2124['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x4e2124['coneOuterAngle']?_0x4e2124['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x4e2124['coneOuterGain']?_0x4e2124['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x4e2124['distanceModel']?_0x4e2124['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x4e2124['maxDistance']?_0x4e2124['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x4e2124['panningModel']?_0x4e2124['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x4e2124['refDistance']?_0x4e2124['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x4e2124['rolloffFactor']?_0x4e2124['rolloffFactor']:0x1
},this['_onstereo']=_0x4e2124['onstereo']?[{
'fn':_0x4e2124['onstereo']
}]:[],this['_onpos']=_0x4e2124['onpos']?[{
'fn':_0x4e2124['onpos']
}]:[],this['_onorientation']=_0x4e2124['onorientation']?[{
'fn':_0x4e2124['onorientation']
}]:[],_0xbfc940['call'](this,_0x4e2124);

},Howl['prototype']['stereo']=function(_0x37e398,_0x5da731){
var _0x57065d=this;
if(!_0x57065d['_webAudio'])return _0x57065d;
if('loaded'!==_0x57065d['_state'])return _0x57065d['_queue']['push']({
'event':'stereo','action':function(){
_0x57065d['stereo'](_0x37e398,_0x5da731);

}
}),_0x57065d;
var _0x337d3a='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x5da731){
if('number'===typeof _0x37e398)_0x57065d['_stereo']=_0x37e398,_0x57065d['_pos']=[_0x37e398,0x0,0x0];
else return _0x57065d['_stereo'];

}for(var _0x367478=_0x57065d['_getSoundIds'](_0x5da731),_0x1aa858=0x0;
_0x1aa858<_0x367478['length'];
_0x1aa858++){
var _0xc7d9f9=_0x57065d['_soundById'](_0x367478[_0x1aa858]);
if(_0xc7d9f9){
if('number'===typeof _0x37e398)_0xc7d9f9['_stereo']=_0x37e398,_0xc7d9f9['_pos']=[_0x37e398,0x0,0x0],_0xc7d9f9['_node']&&(_0xc7d9f9['_pannerAttr']['panningModel']='equalpower',(!_0xc7d9f9['_panner']||!_0xc7d9f9['_panner']['pan'])&&_0x5da683(_0xc7d9f9,_0x337d3a),'spatial'===_0x337d3a?'undefined'!==typeof _0xc7d9f9['_panner']['positionX']?(_0xc7d9f9['_panner']['positionX']['setValueAtTime'](_0x37e398,Howler['ctx']['currentTime']),_0xc7d9f9['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xc7d9f9['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xc7d9f9['_panner']['setPosition'](_0x37e398,0x0,0x0):_0xc7d9f9['_panner']['pan']['setValueAtTime'](_0x37e398,Howler['ctx']['currentTime'])),_0x57065d['_emit']('stereo',_0xc7d9f9['_id']);
else return _0xc7d9f9['_stereo'];

}
}return _0x57065d;

},Howl['prototype']['pos']=function(_0xb4bcd1,_0x4b9dbc,_0x434dc3,_0x57cd28){
var _0x1db592=this;
if(!_0x1db592['_webAudio'])return _0x1db592;
if('loaded'!==_0x1db592['_state'])return _0x1db592['_queue']['push']({
'event':'pos','action':function(){
_0x1db592['pos'](_0xb4bcd1,_0x4b9dbc,_0x434dc3,_0x57cd28);

}
}),_0x1db592;
_0x4b9dbc='number'!==typeof _0x4b9dbc?0x0:_0x4b9dbc,_0x434dc3='number'!==typeof _0x434dc3?-0.5:_0x434dc3;
if('undefined'===typeof _0x57cd28){
if('number'===typeof _0xb4bcd1)_0x1db592['_pos']=[_0xb4bcd1,_0x4b9dbc,_0x434dc3];
else return _0x1db592['_pos'];

}for(var _0x555e01=_0x1db592['_getSoundIds'](_0x57cd28),_0x8f8419=0x0;
_0x8f8419<_0x555e01['length'];
_0x8f8419++){
var _0x2df25e=_0x1db592['_soundById'](_0x555e01[_0x8f8419]);
if(_0x2df25e){
if('number'===typeof _0xb4bcd1)_0x2df25e['_pos']=[_0xb4bcd1,_0x4b9dbc,_0x434dc3],_0x2df25e['_node']&&((!_0x2df25e['_panner']||_0x2df25e['_panner']['pan'])&&_0x5da683(_0x2df25e,'spatial'),'undefined'!==typeof _0x2df25e['_panner']['positionX']?(_0x2df25e['_panner']['positionX']['setValueAtTime'](_0xb4bcd1,Howler['ctx']['currentTime']),_0x2df25e['_panner']['positionY']['setValueAtTime'](_0x4b9dbc,Howler['ctx']['currentTime']),_0x2df25e['_panner']['positionZ']['setValueAtTime'](_0x434dc3,Howler['ctx']['currentTime'])):_0x2df25e['_panner']['setPosition'](_0xb4bcd1,_0x4b9dbc,_0x434dc3)),_0x1db592['_emit']('pos',_0x2df25e['_id']);
else return _0x2df25e['_pos'];

}
}return _0x1db592;

},Howl['prototype']['orientation']=function(_0x221526,_0x484656,_0x38cf52,_0x13b77a){
var _0x5ccdfd=this;
if(!_0x5ccdfd['_webAudio'])return _0x5ccdfd;
if('loaded'!==_0x5ccdfd['_state'])return _0x5ccdfd['_queue']['push']({
'event':'orientation','action':function(){
_0x5ccdfd['orientation'](_0x221526,_0x484656,_0x38cf52,_0x13b77a);

}
}),_0x5ccdfd;
_0x484656='number'!==typeof _0x484656?_0x5ccdfd['_orientation'][0x1]:_0x484656,_0x38cf52='number'!==typeof _0x38cf52?_0x5ccdfd['_orientation'][0x2]:_0x38cf52;
if('undefined'===typeof _0x13b77a){
if('number'===typeof _0x221526)_0x5ccdfd['_orientation']=[_0x221526,_0x484656,_0x38cf52];
else return _0x5ccdfd['_orientation'];

}for(var _0x17b840=_0x5ccdfd['_getSoundIds'](_0x13b77a),_0x3829f0=0x0;
_0x3829f0<_0x17b840['length'];
_0x3829f0++){
var _0x110d22=_0x5ccdfd['_soundById'](_0x17b840[_0x3829f0]);
if(_0x110d22){
if('number'===typeof _0x221526)_0x110d22['_orientation']=[_0x221526,_0x484656,_0x38cf52],_0x110d22['_node']&&(_0x110d22['_panner']||(_0x110d22['_pos']||(_0x110d22['_pos']=_0x5ccdfd['_pos']||[0x0,0x0,-0.5]),_0x5da683(_0x110d22,'spatial')),'undefined'!==typeof _0x110d22['_panner']['orientationX']?(_0x110d22['_panner']['orientationX']['setValueAtTime'](_0x221526,Howler['ctx']['currentTime']),_0x110d22['_panner']['orientationY']['setValueAtTime'](_0x484656,Howler['ctx']['currentTime']),_0x110d22['_panner']['orientationZ']['setValueAtTime'](_0x38cf52,Howler['ctx']['currentTime'])):_0x110d22['_panner']['setOrientation'](_0x221526,_0x484656,_0x38cf52)),_0x5ccdfd['_emit']('orientation',_0x110d22['_id']);
else return _0x110d22['_orientation'];

}
}return _0x5ccdfd;

},Howl['prototype']['pannerAttr']=function(){
var _0x4fc8a7=arguments,_0x5aef86,_0x427a55;
if(!this['_webAudio'])return this;
if(0x0===_0x4fc8a7['length'])return this['_pannerAttr'];
if(0x1===_0x4fc8a7['length']){
if('object'===typeof _0x4fc8a7[0x0])_0x5aef86=_0x4fc8a7[0x0],'undefined'===typeof _0x427a55&&(_0x5aef86['pannerAttr']||(_0x5aef86['pannerAttr']={
'coneInnerAngle':_0x5aef86['coneInnerAngle'],'coneOuterAngle':_0x5aef86['coneOuterAngle'],'coneOuterGain':_0x5aef86['coneOuterGain'],'distanceModel':_0x5aef86['distanceModel'],'maxDistance':_0x5aef86['maxDistance'],'refDistance':_0x5aef86['refDistance'],'rolloffFactor':_0x5aef86['rolloffFactor'],'panningModel':_0x5aef86['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5aef86['pannerAttr']['coneInnerAngle']?_0x5aef86['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5aef86['pannerAttr']['coneOuterAngle']?_0x5aef86['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5aef86['pannerAttr']['coneOuterGain']?_0x5aef86['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5aef86['pannerAttr']['distanceModel']?_0x5aef86['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5aef86['pannerAttr']['maxDistance']?_0x5aef86['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5aef86['pannerAttr']['refDistance']?_0x5aef86['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5aef86['pannerAttr']['rolloffFactor']?_0x5aef86['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5aef86['pannerAttr']['panningModel']?_0x5aef86['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x4fc8a7=this['_soundById'](parseInt(_0x4fc8a7[0x0],0xa)))?_0x4fc8a7['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x4fc8a7['length']&&(_0x5aef86=_0x4fc8a7[0x0],_0x427a55=parseInt(_0x4fc8a7[0x1],0xa));
_0x427a55=this['_getSoundIds'](_0x427a55);
for(var _0x809313=0x0;
_0x809313<_0x427a55['length'];
_0x809313++)if(_0x4fc8a7=this['_soundById'](_0x427a55[_0x809313])){
var _0x26c3cf=_0x4fc8a7['_pannerAttr'],_0x26c3cf={
'coneInnerAngle':'undefined'!==typeof _0x5aef86['coneInnerAngle']?_0x5aef86['coneInnerAngle']:_0x26c3cf['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5aef86['coneOuterAngle']?_0x5aef86['coneOuterAngle']:_0x26c3cf['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5aef86['coneOuterGain']?_0x5aef86['coneOuterGain']:_0x26c3cf['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5aef86['distanceModel']?_0x5aef86['distanceModel']:_0x26c3cf['distanceModel'],'maxDistance':'undefined'!==typeof _0x5aef86['maxDistance']?_0x5aef86['maxDistance']:_0x26c3cf['maxDistance'],'refDistance':'undefined'!==typeof _0x5aef86['refDistance']?_0x5aef86['refDistance']:_0x26c3cf['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5aef86['rolloffFactor']?_0x5aef86['rolloffFactor']:_0x26c3cf['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5aef86['panningModel']?_0x5aef86['panningModel']:_0x26c3cf['panningModel']
},_0x19c9ec=_0x4fc8a7['_panner'];
_0x19c9ec?(_0x19c9ec['coneInnerAngle']=_0x26c3cf['coneInnerAngle'],_0x19c9ec['coneOuterAngle']=_0x26c3cf['coneOuterAngle'],_0x19c9ec['coneOuterGain']=_0x26c3cf['coneOuterGain'],_0x19c9ec['distanceModel']=_0x26c3cf['distanceModel'],_0x19c9ec['maxDistance']=_0x26c3cf['maxDistance'],_0x19c9ec['refDistance']=_0x26c3cf['refDistance'],_0x19c9ec['rolloffFactor']=_0x26c3cf['rolloffFactor'],_0x19c9ec['panningModel']=_0x26c3cf['panningModel']):(_0x4fc8a7['_pos']||(_0x4fc8a7['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5da683(_0x4fc8a7,'spatial'));

}return this;

};
var _0x20b373=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x475f7c=this['_parent'];
this['_orientation']=_0x475f7c['_orientation'],this['_stereo']=_0x475f7c['_stereo'],this['_pos']=_0x475f7c['_pos'],this['_pannerAttr']=_0x475f7c['_pannerAttr'],_0x20b373['call'](this),this['_stereo']?_0x475f7c['stereo'](this['_stereo']):this['_pos']&&_0x475f7c['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4ce8bc=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x244de9=this['_parent'];
return this['_orientation']=_0x244de9['_orientation'],this['_stereo']=_0x244de9['_stereo'],this['_pos']=_0x244de9['_pos'],this['_pannerAttr']=_0x244de9['_pannerAttr'],this['_stereo']?_0x244de9['stereo'](this['_stereo']):this['_pos']?_0x244de9['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x244de9['_refreshBuffer'](this)),_0x4ce8bc['call'](this);

};
var _0x5da683=function(_0x2b4f35,_0x17904b){
'spatial'===(_0x17904b||'spatial')?(_0x2b4f35['_panner']=Howler['ctx']['createPanner'](),_0x2b4f35['_panner']['coneInnerAngle']=_0x2b4f35['_pannerAttr']['coneInnerAngle'],_0x2b4f35['_panner']['coneOuterAngle']=_0x2b4f35['_pannerAttr']['coneOuterAngle'],_0x2b4f35['_panner']['coneOuterGain']=_0x2b4f35['_pannerAttr']['coneOuterGain'],_0x2b4f35['_panner']['distanceModel']=_0x2b4f35['_pannerAttr']['distanceModel'],_0x2b4f35['_panner']['maxDistance']=_0x2b4f35['_pannerAttr']['maxDistance'],_0x2b4f35['_panner']['refDistance']=_0x2b4f35['_pannerAttr']['refDistance'],_0x2b4f35['_panner']['rolloffFactor']=_0x2b4f35['_pannerAttr']['rolloffFactor'],_0x2b4f35['_panner']['panningModel']=_0x2b4f35['_pannerAttr']['panningModel'],'undefined'!==typeof _0x2b4f35['_panner']['positionX']?(_0x2b4f35['_panner']['positionX']['setValueAtTime'](_0x2b4f35['_pos'][0x0],Howler['ctx']['currentTime']),_0x2b4f35['_panner']['positionY']['setValueAtTime'](_0x2b4f35['_pos'][0x1],Howler['ctx']['currentTime']),_0x2b4f35['_panner']['positionZ']['setValueAtTime'](_0x2b4f35['_pos'][0x2],Howler['ctx']['currentTime'])):_0x2b4f35['_panner']['setPosition'](_0x2b4f35['_pos'][0x0],_0x2b4f35['_pos'][0x1],_0x2b4f35['_pos'][0x2]),'undefined'!==typeof _0x2b4f35['_panner']['orientationX']?(_0x2b4f35['_panner']['orientationX']['setValueAtTime'](_0x2b4f35['_orientation'][0x0],Howler['ctx']['currentTime']),_0x2b4f35['_panner']['orientationY']['setValueAtTime'](_0x2b4f35['_orientation'][0x1],Howler['ctx']['currentTime']),_0x2b4f35['_panner']['orientationZ']['setValueAtTime'](_0x2b4f35['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x2b4f35['_panner']['setOrientation'](_0x2b4f35['_orientation'][0x0],_0x2b4f35['_orientation'][0x1],_0x2b4f35['_orientation'][0x2])):(_0x2b4f35['_panner']=Howler['ctx']['createStereoPanner'](),_0x2b4f35['_panner']['pan']['setValueAtTime'](_0x2b4f35['_stereo'],Howler['ctx']['currentTime'])),_0x2b4f35['_panner']['connect'](_0x2b4f35['_node']),_0x2b4f35['_paused']||_0x2b4f35['_parent']['pause'](_0x2b4f35['_id'],!0x0)['play'](_0x2b4f35['_id'],!0x0);

};

}()),!function(_0x47a040,_0xf4c8b6){
'object'==typeof exports&&'undefined'!=typeof module?_0xf4c8b6():'function'==typeof define&&define['amd']?define(_0xf4c8b6):_0xf4c8b6();

}(0x0,function(){
function _0x1a7d1d(_0xef9d58){
var _0x17a163=this['constructor'];
return this['then'](function(_0xe4ef21){
return _0x17a163['resolve'](_0xef9d58())['then'](function(){
return _0xe4ef21;

});

},function(_0x37b025){
return _0x17a163['resolve'](_0xef9d58())['then'](function(){
return _0x17a163['reject'](_0x37b025);

});

});

}function _0x4ee42a(){

}function _0x442c6c(_0x4476ee){
if(!(this instanceof _0x442c6c))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x4476ee)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x542942(_0x4476ee,this);

}function _0xe5cac3(_0x59c52e,_0x45558c){
for(;
0x3===_0x59c52e['_state'];
)_0x59c52e=_0x59c52e['_value'];
0x0!==_0x59c52e['_state']?(_0x59c52e['_handled']=!0x0,_0x442c6c['_immediateFn'](function(){
var _0x2d7a57=0x1===_0x59c52e['_state']?_0x45558c['onFulfilled']:_0x45558c['onRejected'];
if(null!==_0x2d7a57){
var _0x286f56;
try{
_0x286f56=_0x2d7a57(_0x59c52e['_value']);

}catch(_0x331de0){
return void _0x365890(_0x45558c['promise'],_0x331de0);

}_0x4e8a03(_0x45558c['promise'],_0x286f56);

}else(0x1===_0x59c52e['_state']?_0x4e8a03:_0x365890)(_0x45558c['promise'],_0x59c52e['_value']);

})):_0x59c52e['_deferreds']['push'](_0x45558c);

}function _0x4e8a03(_0x3a3147,_0x3cd7a7){
try{
if(_0x3cd7a7===_0x3a3147)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x3cd7a7&&('object'==typeof _0x3cd7a7||'function'==typeof _0x3cd7a7)){
var _0x217e07=_0x3cd7a7['then'];
if(_0x3cd7a7 instanceof _0x442c6c)return _0x3a3147['_state']=0x3,_0x3a3147['_value']=_0x3cd7a7,void _0x4552c9(_0x3a3147);
if('function'==typeof _0x217e07)return void _0x542942(function(){
_0x217e07['apply'](_0x3cd7a7,arguments);

},_0x3a3147);

}_0x3a3147['_state']=0x1,_0x3a3147['_value']=_0x3cd7a7,_0x4552c9(_0x3a3147);

}catch(_0x2cbffb){
_0x365890(_0x3a3147,_0x2cbffb);

}
}function _0x365890(_0x2c1957,_0x162840){
_0x2c1957['_state']=0x2,_0x2c1957['_value']=_0x162840,_0x4552c9(_0x2c1957);

}function _0x4552c9(_0x46eaa1){
0x2===_0x46eaa1['_state']&&0x0===_0x46eaa1['_deferreds']['length']&&_0x442c6c['_immediateFn'](function(){
_0x46eaa1['_handled']||_0x442c6c['_unhandledRejectionFn'](_0x46eaa1['_value']);

});
for(var _0x23ba66=0x0,_0x35605e=_0x46eaa1['_deferreds']['length'];
_0x35605e>_0x23ba66;
_0x23ba66++)_0xe5cac3(_0x46eaa1,_0x46eaa1['_deferreds'][_0x23ba66]);
_0x46eaa1['_deferreds']=null;

}function _0x542942(_0x27d9ed,_0x3f7db7){
var _0x3959d3=!0x1;
try{
_0x27d9ed(function(_0x3c3fa8){
_0x3959d3||(_0x3959d3=!0x0,_0x4e8a03(_0x3f7db7,_0x3c3fa8));

},function(_0x2e69de){
_0x3959d3||(_0x3959d3=!0x0,_0x365890(_0x3f7db7,_0x2e69de));

});

}catch(_0x27b21c){
_0x3959d3||(_0x3959d3=!0x0,_0x365890(_0x3f7db7,_0x27b21c));

}
}var _0x363f8f=setTimeout;
_0x442c6c['prototype']['catch']=function(_0x29b747){
return this['then'](null,_0x29b747);

},_0x442c6c['prototype']['then']=function(_0x4558a2,_0x11021f){
var _0x41892d=new this['constructor'](_0x4ee42a);
return _0xe5cac3(this,new function(_0x5125fe,_0x4806b3,_0x36fc7e){
this['onFulfilled']='function'==typeof _0x5125fe?_0x5125fe:null,this['onRejected']='function'==typeof _0x4806b3?_0x4806b3:null,this['promise']=_0x36fc7e;

}(_0x4558a2,_0x11021f,_0x41892d)),_0x41892d;

},_0x442c6c['prototype']['finally']=_0x1a7d1d,_0x442c6c['all']=function(_0x3b1596){
return new _0x442c6c(function(_0x24e06b,_0x90e5f1){
function _0x253ec7(_0x5e773c,_0xb33b16){
try{
if(_0xb33b16&&('object'==typeof _0xb33b16||'function'==typeof _0xb33b16)){
var _0x3eec30=_0xb33b16['then'];
if('function'==typeof _0x3eec30)return void _0x3eec30['call'](_0xb33b16,function(_0x1b3a62){
_0x253ec7(_0x5e773c,_0x1b3a62);

},_0x90e5f1);

}_0x5e35db[_0x5e773c]=_0xb33b16,0x0==--_0x4b8853&&_0x24e06b(_0x5e35db);

}catch(_0x2afebc){
_0x90e5f1(_0x2afebc);

}
}if(!_0x3b1596||'undefined'==typeof _0x3b1596['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x5e35db=Array['prototype']['slice']['call'](_0x3b1596);
if(0x0===_0x5e35db['length'])return _0x24e06b([]);
for(var _0x4b8853=_0x5e35db['length'],_0x4fe862=0x0;
_0x5e35db['length']>_0x4fe862;
_0x4fe862++)_0x253ec7(_0x4fe862,_0x5e35db[_0x4fe862]);

});

},_0x442c6c['resolve']=function(_0x335524){
return _0x335524&&'object'==typeof _0x335524&&_0x335524['constructor']===_0x442c6c?_0x335524:new _0x442c6c(function(_0x2dfef5){
_0x2dfef5(_0x335524);

});

},_0x442c6c['reject']=function(_0x848206){
return new _0x442c6c(function(_0x9b8fb8,_0x21eaa5){
_0x21eaa5(_0x848206);

});

},_0x442c6c['race']=function(_0xc847e4){
return new _0x442c6c(function(_0x11d42a,_0x788a26){
for(var _0x28ffb0=0x0,_0x422713=_0xc847e4['length'];
_0x422713>_0x28ffb0;
_0x28ffb0++)_0xc847e4[_0x28ffb0]['then'](_0x11d42a,_0x788a26);

});

},_0x442c6c['_immediateFn']='function'==typeof setImmediate&&function(_0x2aff89){
setImmediate(_0x2aff89);

}||function(_0x55ed8f){
_0x363f8f(_0x55ed8f,0x0);

},_0x442c6c['_unhandledRejectionFn']=function(_0x4189b4){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x4189b4);

};
var _0x44ff2d=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x44ff2d?_0x44ff2d['Promise']['prototype']['finally']||(_0x44ff2d['Promise']['prototype']['finally']=_0x1a7d1d):_0x44ff2d['Promise']=_0x442c6c;

}),(function(){
function _0x56ec46(_0x204cb8,_0x57e0cb){
document['addEventListener']?_0x204cb8['addEventListener']('scroll',_0x57e0cb,!0x1):_0x204cb8['attachEvent']('scroll',_0x57e0cb);

}function _0x16cd8d(_0x479f7c){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x479f7c)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0xd9c3c7(_0x296d57,_0x1a3708){
_0x296d57['a']['style']['cssText']='max-width:none;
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
font:'+_0x1a3708+';
';

}function _0x3e3db0(_0x3af907){
var _0x169c48=_0x3af907['a']['offsetWidth'],_0x10d511=_0x169c48+0x64;
return _0x3af907['f']['style']['width']=_0x10d511+'px',_0x3af907['c']['scrollLeft']=_0x10d511,_0x3af907['b']['scrollLeft']=_0x3af907['b']['scrollWidth']+0x64,_0x3af907['g']!==_0x169c48?(_0x3af907['g']=_0x169c48,!0x0):!0x1;

}function _0x48e7d9(_0x271ce9,_0x3f87a5){
function _0x54e223(){
var _0x244e93=_0x2174b0;
_0x3e3db0(_0x244e93)&&_0x244e93['a']['parentNode']&&_0x3f87a5(_0x244e93['g']);

}var _0x2174b0=_0x271ce9;
_0x56ec46(_0x271ce9['b'],_0x54e223),_0x56ec46(_0x271ce9['c'],_0x54e223),_0x3e3db0(_0x271ce9);

}function _0x2c59ee(_0x598ad9,_0x15023f){
var _0x4b76eb=_0x15023f||{

};
this['family']=_0x598ad9,this['style']=_0x4b76eb['style']||'normal',this['weight']=_0x4b76eb['weight']||'normal',this['stretch']=_0x4b76eb['stretch']||'normal';

}function _0x314d6e(){
return null===_0x4c6385&&(_0x4c6385=!!document['fonts']),_0x4c6385;

}function _0x51b47e(){
if(null===_0x4d31b9){
var _0x455131=document['createElement']('div');
try{
_0x455131['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x2b6f93){

}_0x4d31b9=''!==_0x455131['style']['font'];

}return _0x4d31b9;

}function _0x386996(_0x34cfd0,_0x26017a){
return[_0x34cfd0['style'],_0x34cfd0['weight'],_0x51b47e()?_0x34cfd0['stretch']:'','100px',_0x26017a]['join']('\x20');

}var _0x27d5a2=null,_0x1a69b2=null,_0x4d31b9=null,_0x4c6385=null;
_0x2c59ee['prototype']['load']=function(_0x29d1d1,_0x9ef8df){
var _0x2a0dbd=this,_0x2f3778=_0x29d1d1||'BESbswy',_0x35f20f=0x0,_0x38b394=_0x9ef8df||0xbb8,_0x3845f3=new Date()['getTime']();
return new Promise(function(_0x484f95,_0x3ceb84){
var _0x555d74;
if(_0x555d74=_0x314d6e())null===_0x1a69b2&&(_0x314d6e()&&/Apple/['test'](window['navigator']['vendor'])?(_0x555d74=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x1a69b2=!!_0x555d74&&0x25b>parseInt(_0x555d74[0x1],0xa)):_0x1a69b2=!0x1),_0x555d74=!_0x1a69b2;
if(_0x555d74){
_0x555d74=new Promise(function(_0x29a82d,_0x5572c2){
function _0x51533f(){
new Date()['getTime']()-_0x3845f3>=_0x38b394?_0x5572c2(Error(''+_0x38b394+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x386996(_0x2a0dbd,'\x22'+_0x2a0dbd['family']+'\x22'),_0x2f3778)['then'](function(_0x5f3176){
0x1<=_0x5f3176['length']?_0x29a82d():setTimeout(_0x51533f,0x19);

},_0x5572c2);

}_0x51533f();

});
var _0x1e5cbc=new Promise(function(_0x27d8d3,_0x4157c7){
_0x35f20f=setTimeout(function(){
_0x4157c7(Error(''+_0x38b394+'ms\x20timeout\x20exceeded'));

},_0x38b394);

});
Promise['race']([_0x1e5cbc,_0x555d74])['then'](function(){
clearTimeout(_0x35f20f),_0x484f95(_0x2a0dbd);

},_0x3ceb84);

}else{
var _0x5d40dd=function(){
function _0x3b1f4e(){
var _0x3d2138;
if(_0x3d2138=-0x1!=_0x38d476&&-0x1!=_0x2dc36b||-0x1!=_0x38d476&&-0x1!=_0x1e8b0c||-0x1!=_0x2dc36b&&-0x1!=_0x1e8b0c)(_0x3d2138=_0x38d476!=_0x2dc36b&&_0x38d476!=_0x1e8b0c&&_0x2dc36b!=_0x1e8b0c)||(null===_0x27d5a2&&(_0x3d2138=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x27d5a2=!!_0x3d2138&&(0x218>parseInt(_0x3d2138[0x1],0xa)||0x218===parseInt(_0x3d2138[0x1],0xa)&&0xb>=parseInt(_0x3d2138[0x2],0xa))),_0x3d2138=_0x27d5a2&&(_0x38d476==_0x29fac7&&_0x2dc36b==_0x29fac7&&_0x1e8b0c==_0x29fac7||_0x38d476==_0x477e2e&&_0x2dc36b==_0x477e2e&&_0x1e8b0c==_0x477e2e||_0x38d476==_0x2744d3&&_0x2dc36b==_0x2744d3&&_0x1e8b0c==_0x2744d3)),_0x3d2138=!_0x3d2138;
_0x3d2138&&(_0x3a0ead['parentNode']&&_0x3a0ead['parentNode']['removeChild'](_0x3a0ead),clearTimeout(_0x35f20f),_0x484f95(_0x2a0dbd));

}function _0x5c72c2(){
if(new Date()['getTime']()-_0x3845f3>=_0x38b394)_0x3a0ead['parentNode']&&_0x3a0ead['parentNode']['removeChild'](_0x3a0ead),_0x3ceb84(Error(''+_0x38b394+'ms\x20timeout\x20exceeded'));
else{
var _0xa065ea=document['hidden'];
if(!0x0===_0xa065ea||void 0x0===_0xa065ea)_0x38d476=_0xf7b7ad['a']['offsetWidth'],_0x2dc36b=_0x23d826['a']['offsetWidth'],_0x1e8b0c=_0x9798fe['a']['offsetWidth'],_0x3b1f4e();
_0x35f20f=setTimeout(_0x5c72c2,0x32);

}
}var _0xf7b7ad=new _0x16cd8d(_0x2f3778),_0x23d826=new _0x16cd8d(_0x2f3778),_0x9798fe=new _0x16cd8d(_0x2f3778),_0x38d476=-0x1,_0x2dc36b=-0x1,_0x1e8b0c=-0x1,_0x29fac7=-0x1,_0x477e2e=-0x1,_0x2744d3=-0x1,_0x3a0ead=document['createElement']('div');
_0x3a0ead['dir']='ltr',_0xd9c3c7(_0xf7b7ad,_0x386996(_0x2a0dbd,'sans-serif')),_0xd9c3c7(_0x23d826,_0x386996(_0x2a0dbd,'serif')),_0xd9c3c7(_0x9798fe,_0x386996(_0x2a0dbd,'monospace')),_0x3a0ead['appendChild'](_0xf7b7ad['a']),_0x3a0ead['appendChild'](_0x23d826['a']),_0x3a0ead['appendChild'](_0x9798fe['a']),document['body']['appendChild'](_0x3a0ead),_0x29fac7=_0xf7b7ad['a']['offsetWidth'],_0x477e2e=_0x23d826['a']['offsetWidth'],_0x2744d3=_0x9798fe['a']['offsetWidth'],_0x5c72c2(),_0x48e7d9(_0xf7b7ad,function(_0x39b91b){
_0x38d476=_0x39b91b,_0x3b1f4e();

}),_0xd9c3c7(_0xf7b7ad,_0x386996(_0x2a0dbd,'\x22'+_0x2a0dbd['family']+'\x22,sans-serif')),_0x48e7d9(_0x23d826,function(_0x49c21f){
_0x2dc36b=_0x49c21f,_0x3b1f4e();

}),_0xd9c3c7(_0x23d826,_0x386996(_0x2a0dbd,'\x22'+_0x2a0dbd['family']+'\x22,serif')),_0x48e7d9(_0x9798fe,function(_0x4d788e){
_0x1e8b0c=_0x4d788e,_0x3b1f4e();

}),_0xd9c3c7(_0x9798fe,_0x386996(_0x2a0dbd,'\x22'+_0x2a0dbd['family']+'\x22,monospace'));

};
document['body']?_0x5d40dd():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4a39f2(){
document['removeEventListener']('DOMContentLoaded',_0x4a39f2),_0x5d40dd();

}):document['attachEvent']('onreadystatechange',function _0x149046(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x149046),_0x5d40dd();

});

}
});

},'object'===typeof module?module['exports']=_0x2c59ee:(window['FontFaceObserver']=_0x2c59ee,window['FontFaceObserver']['prototype']['load']=_0x2c59ee['prototype']['load']);

}()),function(_0x179d52){
Number['prototype']['map']=function(_0x5dd97c,_0x703068,_0x4487e0,_0x22e088){
return _0x4487e0+(_0x22e088-_0x4487e0)*((this-_0x5dd97c)/(_0x703068-_0x5dd97c));

},Number['prototype']['limit']=function(_0xae6a6c,_0x5e9e00){
return Math['min'](_0x5e9e00,Math['max'](_0xae6a6c,this));

},Number['prototype']['round']=function(_0x41dec9){
return _0x41dec9=Math['pow'](0xa,_0x41dec9||0x0),Math['round'](this*_0x41dec9)/_0x41dec9;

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

},Array['prototype']['erase']=function(_0x49b8f0){
for(var _0x811a4c=this['length'];
_0x811a4c--;
)this[_0x811a4c]===_0x49b8f0&&this['splice'](_0x811a4c,0x1);
return this;

},Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

},Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2b0d1a){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x520bca=Array['prototype']['slice']['call'](arguments,0x1),_0x229d50=this,_0x3632ff=function(){

},_0x4cef70=function(){
return _0x229d50['apply'](this instanceof _0x3632ff&&_0x2b0d1a?this:_0x2b0d1a,_0x520bca['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x3632ff['prototype']=this['prototype'],_0x4cef70['prototype']=new _0x3632ff(),_0x4cef70;

},_0x179d52['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x179d52,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x179d52['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x241f99){
return'#'==_0x241f99['charAt'](0x0)?document['getElementById'](_0x241f99['substr'](0x1)):document['getElementsByTagName'](_0x241f99);

},'$new':function(_0x4074a2){
return document['createElement'](_0x4074a2);

},'copy':function(_0x1e1029){
if(!_0x1e1029||'object'!=typeof _0x1e1029||_0x1e1029 instanceof HTMLElement||_0x1e1029 instanceof ig['Class'])return _0x1e1029;
if(_0x1e1029 instanceof Array){
for(var _0x22c06e=[],_0x47fb29=0x0,_0x4c7d2d=_0x1e1029['length'];
_0x47fb29<_0x4c7d2d;
_0x47fb29++)_0x22c06e[_0x47fb29]=ig['copy'](_0x1e1029[_0x47fb29]);

}else{
for(_0x47fb29 in(_0x22c06e={

},_0x1e1029))_0x22c06e[_0x47fb29]=ig['copy'](_0x1e1029[_0x47fb29]);

}return _0x22c06e;

},'merge':function(_0xaa5af,_0x10c1cf){
for(var _0x14da69 in _0x10c1cf){
var _0x4af14f=_0x10c1cf[_0x14da69];
if('object'!=typeof _0x4af14f||_0x4af14f instanceof HTMLElement||_0x4af14f instanceof ig['Class']||null===_0x4af14f)_0xaa5af[_0x14da69]=_0x4af14f;
else{
if(!_0xaa5af[_0x14da69]||'object'!=typeof _0xaa5af[_0x14da69])_0xaa5af[_0x14da69]=_0x4af14f instanceof Array?[]:{

};
ig['merge'](_0xaa5af[_0x14da69],_0x4af14f);

}
}return _0xaa5af;

},'ksort':function(_0x25fe64){
if(!_0x25fe64||'object'!=typeof _0x25fe64)return[];
var _0x3dcbcd=[],_0x4f662=[],_0x2e8409;
for(_0x2e8409 in _0x25fe64)_0x3dcbcd['push'](_0x2e8409);
_0x3dcbcd['sort']();
for(_0x2e8409=0x0;
_0x2e8409<_0x3dcbcd['length'];
_0x2e8409++)_0x4f662['push'](_0x25fe64[_0x3dcbcd[_0x2e8409]]);
return _0x4f662;

},'setVendorAttribute':function(_0xc61371,_0x2aa408,_0x163545){
var _0x5a1f93=_0x2aa408['charAt'](0x0)['toUpperCase']()+_0x2aa408['substr'](0x1);
_0xc61371[_0x2aa408]='undefined'!==typeof _0xc61371['imageSmoothingEnabled']?_0xc61371['ms'+_0x5a1f93]=_0xc61371['moz'+_0x5a1f93]=_0xc61371['o'+_0x5a1f93]=_0x163545:_0xc61371['ms'+_0x5a1f93]=_0xc61371['moz'+_0x5a1f93]=_0xc61371['webkit'+_0x5a1f93]=_0xc61371['o'+_0x5a1f93]=_0x163545;

},'getVendorAttribute':function(_0x25d3d0,_0x46ebd5){
var _0x103750=_0x46ebd5['charAt'](0x0)['toUpperCase']()+_0x46ebd5['substr'](0x1);
return'undefined'!==typeof _0x25d3d0['imageSmoothingEnabled']?_0x25d3d0[_0x46ebd5]||_0x25d3d0['ms'+_0x103750]||_0x25d3d0['moz'+_0x103750]||_0x25d3d0['o'+_0x103750]:_0x25d3d0[_0x46ebd5]||_0x25d3d0['ms'+_0x103750]||_0x25d3d0['moz'+_0x103750]||_0x25d3d0['webkit'+_0x103750]||_0x25d3d0['o'+_0x103750];

},'normalizeVendorAttribute':function(_0x2193a5,_0x14502c){
var _0x24092d=ig['getVendorAttribute'](_0x2193a5,_0x14502c);
!_0x2193a5[_0x14502c]&&_0x24092d&&(_0x2193a5[_0x14502c]=_0x24092d);

},'getImagePixels':function(_0x23ca58,_0x565535,_0x14e7f4,_0x4216dc,_0x37a7f3){
var _0x2243c3=ig['$new']('canvas');
_0x2243c3['width']=_0x23ca58['width'],_0x2243c3['height']=_0x23ca58['height'];
var _0xe5c0f3=_0x2243c3['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x2243c3,_0xe5c0f3);
var _0x4c6ee9=ig['getVendorAttribute'](_0xe5c0f3,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0xe5c0f3,'getImageDataHD');
var _0x2b18c3=_0x23ca58['width']/_0x4c6ee9,_0x468116=_0x23ca58['height']/_0x4c6ee9;
return _0x2243c3['width']=Math['ceil'](_0x2b18c3),_0x2243c3['height']=Math['ceil'](_0x468116),_0xe5c0f3['drawImage'](_0x23ca58,0x0,0x0,_0x2b18c3,_0x468116),0x1===_0x4c6ee9?_0xe5c0f3['getImageData'](_0x565535,_0x14e7f4,_0x4216dc,_0x37a7f3):_0xe5c0f3['getImageDataHD'](_0x565535,_0x14e7f4,_0x4216dc,_0x37a7f3);

},'module':function(_0x18e7ee){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x18e7ee]&&ig['modules'][_0x18e7ee]['body'])throw'Module\x20\x27'+_0x18e7ee+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x18e7ee,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x18e7ee]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x3a8374){
ig['_current']['body']=_0x3a8374,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x275722){
ig['resources']['push'](_0x275722);

},'setNocache':function(_0x25bf03){
ig['nocache']=_0x25bf03?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x2c0675,_0x2a459d){
ig['modules'][_0x2c0675]={
'name':_0x2c0675,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x1a671c=ig['prefix']+ig['lib']+_0x2c0675['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2c05f8=ig['$new']('script');
_0x2c05f8['type']='text/javascript',_0x2c05f8['src']=_0x1a671c,_0x2c05f8['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x2c05f8['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x2c0675+'\x20at\x20'+_0x1a671c+'\x20required\x20from\x20'+_0x2a459d;

},ig['$']('head')[0x0]['appendChild'](_0x2c05f8);

},'_execModules':function(){
for(var _0x76116c=!0x1,_0x36950a=0x0;
_0x36950a<ig['_loadQueue']['length'];
_0x36950a++){
for(var _0x20a91f=ig['_loadQueue'][_0x36950a],_0x102ac5=!0x0,_0x56d680=0x0;
_0x56d680<_0x20a91f['requires']['length'];
_0x56d680++){
var _0x27b803=_0x20a91f['requires'][_0x56d680];
ig['modules'][_0x27b803]?ig['modules'][_0x27b803]['loaded']||(_0x102ac5=!0x1):(_0x102ac5=!0x1,ig['_loadScript'](_0x27b803,_0x20a91f['name']));

}_0x102ac5&&_0x20a91f['body']&&(ig['_loadQueue']['splice'](_0x36950a,0x1),_0x20a91f['loaded']=!0x0,_0x20a91f['body'](),_0x76116c=!0x0,_0x36950a--);

}if(_0x76116c)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x76116c=[];
for(_0x36950a=0x0;
_0x36950a<ig['_loadQueue']['length'];
_0x36950a++){
_0x102ac5=[],_0x27b803=ig['_loadQueue'][_0x36950a]['requires'];
for(_0x56d680=0x0;
_0x56d680<_0x27b803['length'];
_0x56d680++)_0x20a91f=ig['modules'][_0x27b803[_0x56d680]],(!_0x20a91f||!_0x20a91f['loaded'])&&_0x102ac5['push'](_0x27b803[_0x56d680]);
_0x76116c['push'](ig['_loadQueue'][_0x36950a]['name']+'\x20(requires:\x20'+_0x102ac5['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x76116c['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x179d52['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x179d52['innerWidth'],'height':_0x179d52['innerHeight']
},ig['ua']['screen']={
'width':_0x179d52['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x179d52['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x179d52||_0x179d52['navigator']['msMaxTouchPoints'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x179d52['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x179d52,'requestAnimationFrame');
if(_0x179d52['requestAnimationFrame']){
var _0xd0e55=0x1,_0x262798={

};
_0x179d52['ig']['setAnimation']=function(_0x1100c9,_0x5974b3){
var _0x2e3101=_0xd0e55++;
_0x262798[_0x2e3101]=!0x0;
var _0x3c90fb=function(){
_0x262798[_0x2e3101]&&(_0x179d52['requestAnimationFrame'](_0x3c90fb,_0x5974b3),_0x1100c9());

};
return _0x179d52['requestAnimationFrame'](_0x3c90fb,_0x5974b3),_0x2e3101;

},_0x179d52['ig']['clearAnimation']=function(_0x35275f){
delete _0x262798[_0x35275f];

};

}else _0x179d52['ig']['setAnimation']=function(_0x170a88){
return _0x179d52['setInterval'](_0x170a88,0x3e8/0x3c);

},_0x179d52['ig']['clearAnimation']=function(_0x45794f){
_0x179d52['clearInterval'](_0x45794f);

};
var _0x20b1c5=!0x1,_0x349010=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x3e24dc=0x0;
_0x179d52['ig']['Class']=function(){

};
var _0x22ca13=function(_0x519006){
var _0x2b88cd=this['prototype'],_0x29aaef={

},_0x19dba0;
for(_0x19dba0 in _0x519006)'function'==typeof _0x519006[_0x19dba0]&&'function'==typeof _0x2b88cd[_0x19dba0]&&_0x349010['test'](_0x519006[_0x19dba0])?(_0x29aaef[_0x19dba0]=_0x2b88cd[_0x19dba0],_0x2b88cd[_0x19dba0]=function(_0x18aa39,_0x35b04a){
return function(){
var _0x17de44=this['parent'];
this['parent']=_0x29aaef[_0x18aa39];
var _0x3c8d2a=_0x35b04a['apply'](this,arguments);
return this['parent']=_0x17de44,_0x3c8d2a;

};

}(_0x19dba0,_0x519006[_0x19dba0])):_0x2b88cd[_0x19dba0]=_0x519006[_0x19dba0];

};
_0x179d52['ig']['Class']['extend']=function(_0x159784){
function _0x136c59(){
if(!_0x20b1c5){
if(this['staticInstantiate']){
var _0x208ecb=this['staticInstantiate']['apply'](this,arguments);
if(_0x208ecb)return _0x208ecb;

}for(var _0x2874ab in this)'object'==typeof this[_0x2874ab]&&(this[_0x2874ab]=ig['copy'](this[_0x2874ab]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x338809=this['prototype'];
_0x20b1c5=!0x0;
var _0xe17825=new this();
_0x20b1c5=!0x1;
for(var _0x1935aa in _0x159784)_0xe17825[_0x1935aa]='function'==typeof _0x159784[_0x1935aa]&&'function'==typeof _0x338809[_0x1935aa]&&_0x349010['test'](_0x159784[_0x1935aa])?function(_0x429c1f,_0x1f3b97){
return function(){
var _0x2cf562=this['parent'];
this['parent']=_0x338809[_0x429c1f];
var _0x4651d4=_0x1f3b97['apply'](this,arguments);
return this['parent']=_0x2cf562,_0x4651d4;

};

}(_0x1935aa,_0x159784[_0x1935aa]):_0x159784[_0x1935aa];
return _0x136c59['prototype']=_0xe17825,_0x136c59['prototype']['constructor']=_0x136c59,_0x136c59['extend']=_0x179d52['ig']['Class']['extend'],_0x136c59['inject']=_0x22ca13,_0x136c59['classId']=_0xe17825['classId']=++_0x3e24dc,_0x136c59;

},_0x179d52['ImpactMixin']&&ig['merge'](ig,_0x179d52['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x439802){
return ig['Image']['cache'][_0x439802]||null;

},'init':function(_0x16f105){
this['path']=_0x16f105,this['load']();

},'load':function(_0x5bd853){
this['loaded']?_0x5bd853&&_0x5bd853(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5bd853||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x5522bc){
var _0x2bbdb1=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1a46be=this['width']*_0x5522bc,_0x22c263=this['height']*_0x5522bc,_0x240333=ig['$new']('canvas');
_0x240333['width']=_0x1a46be,_0x240333['height']=_0x22c263;
for(var _0x3e0200=_0x240333['getContext']('2d'),_0x8e2d7c=_0x3e0200['getImageData'](0x0,0x0,_0x1a46be,_0x22c263),_0x5deada=0x0;
_0x5deada<_0x22c263;
_0x5deada++)for(var _0x4c5aff=0x0;
_0x4c5aff<_0x1a46be;
_0x4c5aff++){
var _0x32de30=0x4*(Math['floor'](_0x5deada/_0x5522bc)*this['width']+Math['floor'](_0x4c5aff/_0x5522bc)),_0x3693ab=0x4*(_0x5deada*_0x1a46be+_0x4c5aff);
_0x8e2d7c['data'][_0x3693ab]=_0x2bbdb1['data'][_0x32de30],_0x8e2d7c['data'][_0x3693ab+0x1]=_0x2bbdb1['data'][_0x32de30+0x1],_0x8e2d7c['data'][_0x3693ab+0x2]=_0x2bbdb1['data'][_0x32de30+0x2],_0x8e2d7c['data'][_0x3693ab+0x3]=_0x2bbdb1['data'][_0x32de30+0x3];

}_0x3e0200['putImageData'](_0x8e2d7c,0x0,0x0),this['data']=_0x240333;

},'draw':function(_0x2bcee9,_0x294e78,_0x423ae3,_0x3f6489,_0x293190,_0x37f40e){
if(this['loaded']){
var _0x346f21=ig['system']['scale'];
_0x293190=(_0x293190?_0x293190:this['width'])*_0x346f21,_0x37f40e=(_0x37f40e?_0x37f40e:this['height'])*_0x346f21,ig['system']['context']['drawImage'](this['data'],_0x423ae3?_0x423ae3*_0x346f21:0x0,_0x3f6489?_0x3f6489*_0x346f21:0x0,_0x293190,_0x37f40e,ig['system']['getDrawPos'](_0x2bcee9),ig['system']['getDrawPos'](_0x294e78),_0x293190,_0x37f40e),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x245bd4,_0x236fcf,_0x3349ee,_0x34ad05,_0x2e1c5f,_0x25d7f8,_0x556bf5){
_0x2e1c5f=_0x2e1c5f?_0x2e1c5f:_0x34ad05;
if(this['loaded']&&!(_0x34ad05>this['width']||_0x2e1c5f>this['height'])){
var _0x1f8ea7=ig['system']['scale'],_0x47efbb=Math['floor'](_0x34ad05*_0x1f8ea7),_0x54bcc8=Math['floor'](_0x2e1c5f*_0x1f8ea7),_0x293f69=_0x25d7f8?-0x1:0x1,_0xf83cd4=_0x556bf5?-0x1:0x1;
if(_0x25d7f8||_0x556bf5)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x293f69,_0xf83cd4);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x3349ee*_0x34ad05)%this['width']*_0x1f8ea7,Math['floor'](_0x3349ee*_0x34ad05/this['width'])*_0x2e1c5f*_0x1f8ea7,_0x47efbb,_0x54bcc8,ig['system']['getDrawPos'](_0x245bd4)*_0x293f69-(_0x25d7f8?_0x47efbb:0x0),ig['system']['getDrawPos'](_0x236fcf)*_0xf83cd4-(_0x556bf5?_0x54bcc8:0x0),_0x47efbb,_0x54bcc8),(_0x25d7f8||_0x556bf5)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x151810 in ig['Image']['cache'])ig['Image']['cache'][_0x151810]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5b27c3){
this['_loadMetrics'](this['data']),this['parent'](_0x5b27c3);

},'widthForString':function(_0x82e961){
if(-0x1!==_0x82e961['indexOf']('\x0a')){
_0x82e961=_0x82e961['split']('\x0a');
for(var _0x25a7d0=0x0,_0x46b677=0x0;
_0x46b677<_0x82e961['length'];
_0x46b677++)_0x25a7d0=Math['max'](_0x25a7d0,this['_widthForLine'](_0x82e961[_0x46b677]));
return _0x25a7d0;

}return this['_widthForLine'](_0x82e961);

},'_widthForLine':function(_0x59f60a){
for(var _0x2311c1=0x0,_0x442acb=0x0;
_0x442acb<_0x59f60a['length'];
_0x442acb++)_0x2311c1+=this['widthMap'][_0x59f60a['charCodeAt'](_0x442acb)-this['firstChar']]+this['letterSpacing'];
return _0x2311c1;

},'heightForString':function(_0x5d045e){
return _0x5d045e['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x2783a8,_0x147fb6,_0xd6d5d7,_0x20a9cd){
'string'!=typeof _0x2783a8&&(_0x2783a8=_0x2783a8['toString']());
if(-0x1!==_0x2783a8['indexOf']('\x0a')){
_0x2783a8=_0x2783a8['split']('\x0a');
for(var _0x16278a=this['height']+this['lineSpacing'],_0x47d278=0x0;
_0x47d278<_0x2783a8['length'];
_0x47d278++)this['draw'](_0x2783a8[_0x47d278],_0x147fb6,_0xd6d5d7+_0x47d278*_0x16278a,_0x20a9cd);

}else{
if(_0x20a9cd==ig['Font']['ALIGN']['RIGHT']||_0x20a9cd==ig['Font']['ALIGN']['CENTER'])_0x47d278=this['_widthForLine'](_0x2783a8),_0x147fb6-=_0x20a9cd==ig['Font']['ALIGN']['CENTER']?_0x47d278/0x2:_0x47d278;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x47d278=0x0;
_0x47d278<_0x2783a8['length'];
_0x47d278++)_0x20a9cd=_0x2783a8['charCodeAt'](_0x47d278),_0x147fb6+=this['_drawChar'](_0x20a9cd-this['firstChar'],_0x147fb6,_0xd6d5d7);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x2783a8['length'];

}
},'_drawChar':function(_0x5a081f,_0x5d0e72,_0x2c4ca2){
if(!this['loaded']||0x0>_0x5a081f||_0x5a081f>=this['indices']['length'])return 0x0;
var _0x377305=ig['system']['scale'],_0x33650f=this['widthMap'][_0x5a081f]*_0x377305,_0x5091cb=(this['height']-0x2)*_0x377305;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0x5a081f]*_0x377305,0x0,_0x33650f,_0x5091cb,ig['system']['getDrawPos'](_0x5d0e72),ig['system']['getDrawPos'](_0x2c4ca2),_0x33650f,_0x5091cb),this['widthMap'][_0x5a081f]+this['letterSpacing'];

},'_loadMetrics':function(_0x35f367){
this['height']=_0x35f367['height']-0x1,this['widthMap']=[],this['indices']=[];
for(var _0x128000=ig['getImagePixels'](_0x35f367,0x0,_0x35f367['height']-0x1,_0x35f367['width'],0x1),_0x488340=0x0,_0x240bc7=0x0,_0x294388=0x0;
_0x294388<_0x35f367['width'];
_0x294388++){
var _0x11dd84=0x4*_0x294388+0x3;
0x7f<_0x128000['data'][_0x11dd84]?_0x240bc7++:0x80>_0x128000['data'][_0x11dd84]&&_0x240bc7&&(this['widthMap']['push'](_0x240bc7),this['indices']['push'](_0x294388-_0x240bc7),_0x488340++,_0x240bc7=0x0);

}this['widthMap']['push'](_0x240bc7),this['indices']['push'](_0x294388-_0x240bc7);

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
for(var _0x28066c=new Audio(),_0x2f9d90=0x0;
_0x2f9d90<ig['Sound']['use']['length'];
_0x2f9d90++){
var _0x422c88=ig['Sound']['use'][_0x2f9d90];
if(_0x28066c['canPlayType'](_0x422c88['mime'])){
this['format']=_0x422c88;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x3114b9,_0x142ca8,_0x2922fa){
var _0x18e3ff=ig['prefix']+_0x3114b9['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x3114b9]){
if(_0x142ca8&&this['clips'][_0x3114b9]['length']<ig['Sound']['channels'])for(_0x142ca8=this['clips'][_0x3114b9]['length'];
_0x142ca8<ig['Sound']['channels'];
_0x142ca8++){
var _0x32a96f=new Audio(_0x18e3ff);
_0x32a96f['load'](),this['clips'][_0x3114b9]['push'](_0x32a96f);

}return this['clips'][_0x3114b9][0x0];

}var _0x95d31f=new Audio(_0x18e3ff);
_0x2922fa&&(_0x95d31f['addEventListener']('canplaythrough',function _0xa476f3(_0x3e3c2b){
_0x95d31f['removeEventListener']('canplaythrough',_0xa476f3,!0x1),_0x2922fa(_0x3114b9,!0x0,_0x3e3c2b);

},!0x1),_0x95d31f['addEventListener']('error',function(_0x366409){
_0x2922fa(_0x3114b9,!0x1,_0x366409);

},!0x1)),_0x95d31f['preload']='auto',_0x95d31f['load'](),this['clips'][_0x3114b9]=[_0x95d31f];
if(_0x142ca8){
for(_0x142ca8=0x1;
_0x142ca8<ig['Sound']['channels'];
_0x142ca8++)_0x32a96f=new Audio(_0x18e3ff),_0x32a96f['load'](),this['clips'][_0x3114b9]['push'](_0x32a96f);

}return _0x95d31f;

},'get':function(_0x5da1a3){
_0x5da1a3=this['clips'][_0x5da1a3];
for(var _0x1ec530=0x0,_0x3aab2c;
_0x3aab2c=_0x5da1a3[_0x1ec530++];
)if(_0x3aab2c['paused']||_0x3aab2c['ended'])return _0x3aab2c['ended']&&(_0x3aab2c['currentTime']=0x0),_0x3aab2c;
return _0x5da1a3[0x0]['pause'](),_0x5da1a3[0x0]['currentTime']=0x0,_0x5da1a3[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x23288d,_0x113927){
if(ig['Sound']['enabled']){
var _0x26666d=ig['soundManager']['load'](_0x23288d instanceof ig['Sound']?_0x23288d['path']:_0x23288d,!0x1);
_0x26666d['loop']=this['_loop'],_0x26666d['volume']=this['_volume'],_0x26666d['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x26666d),_0x113927&&(this['namedTracks'][_0x113927]=_0x26666d),this['currentTrack']||(this['currentTrack']=_0x26666d);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x419ce4){
if(_0x419ce4&&this['namedTracks'][_0x419ce4])_0x419ce4=this['namedTracks'][_0x419ce4],_0x419ce4!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x419ce4);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x6ade5e){
this['_loop']=_0x6ade5e;
for(var _0x1204c1 in this['tracks'])this['tracks'][_0x1204c1]['loop']=_0x6ade5e;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5279e7){
this['_volume']=_0x5279e7['limit'](0x0,0x1);
for(var _0x2437a8 in this['tracks'])this['tracks'][_0x2437a8]['volume']=this['_volume'];

},'fadeOut':function(_0x1af1c4){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x1af1c4),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x34024b=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x34024b?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x34024b;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x3520dc,_0x4f72d0){
this['path']=_0x3520dc,this['multiChannel']=!0x1!==_0x4f72d0,this['load']();

},'load':function(_0x20fe80){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x20fe80):ig['addResource'](this):_0x20fe80&&_0x20fe80(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
}),ig['Sound']['FORMAT']={
'MP3':{
'ext':'mp3','mime':'audio/mpeg'
},'M4A':{
'ext':'m4a','mime':'audio/mp4;
\x20codecs=mp4a'
},'OGG':{
'ext':'ogg','mime':'audio/ogg;
\x20codecs=vorbis'
},'WEBM':{
'ext':'webm','mime':'audio/webm;
\x20codecs=vorbis'
},'CAF':{
'ext':'caf','mime':'audio/x-caf'
}
},ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']],ig['Sound']['channels']=0x4,ig['Sound']['enabled']=!0x0;

}),ig['baked']=!0x0,ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3387b7,_0x210bd1){
this['gameClass']=_0x3387b7,this['resources']=_0x210bd1,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x1b728b=0x0;
_0x1b728b<this['resources']['length'];
_0x1b728b++)this['_unloaded']['push'](this['resources'][_0x1b728b]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x4a200a=0x0;
_0x4a200a<this['resources']['length'];
_0x4a200a++)this['loadResource'](this['resources'][_0x4a200a]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x545316){
_0x545316['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x4096de,_0x2acca8){
if(_0x2acca8)this['_unloaded']['erase'](_0x4096de);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x4096de;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x48c44b){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x48c44b||0x0;

},'set':function(_0x3fcb29){
this['target']=_0x3fcb29||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x227281=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x227281;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x18ed4=Date['now']();
ig['Timer']['time']+=Math['min']((_0x18ed4-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x18ed4;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0xb2859a,_0x2c86a0,_0x46f463,_0x1d167f,_0x159f6b){
this['fps']=_0x2c86a0,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0xb2859a),this['resize'](_0x46f463,_0x1d167f,_0x159f6b),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x33ce62,_0x312cb1,_0xe38f84){
this['width']=_0x33ce62,this['height']=_0x312cb1,this['scale']=_0xe38f84||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x180658){
this['running']?this['newGameClass']=_0x180658:this['setGameNow'](_0x180658);

},'setGameNow':function(_0x2cdc29){
ig['game']=new _0x2cdc29(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x2e5296){
if('function'==typeof _0x2e5296['run'])this['delegate']=_0x2e5296,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']),this['running']=!0x0;

},'clear':function(_0x45f06f){
this['context']['fillStyle']=_0x45f06f,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x2c3c10){
return Math['round'](_0x2c3c10)*this['scale'];

},'SMOOTH':function(_0x2a551b){
return Math['round'](_0x2a551b*this['scale']);

},'SUBPIXEL':function(_0x11ec77){
return _0x11ec77*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x435ef8,_0x3bf09a){
ig['setVendorAttribute'](_0x3bf09a,'imageSmoothingEnabled',!0x1),_0x435ef8['style']['imageRendering']='-moz-crisp-edges',_0x435ef8['style']['imageRendering']='-o-crisp-edges',_0x435ef8['style']['imageRendering']='-webkit-optimize-contrast',_0x435ef8['style']['imageRendering']='crisp-edges',_0x435ef8['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x448288,_0x39d23a){
ig['setVendorAttribute'](_0x39d23a,'imageSmoothingEnabled',!0x0),_0x448288['style']['imageRendering']='',_0x448288['style']['msInterpolationMode']='';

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
if(!this['isUsingMouse']){
this['isUsingMouse']=!0x0;
var _0x486be5=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x486be5,!0x1),ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x486be5,!0x1),ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1),ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x315a92){
var _0x57b4f9=this['bindings'][0x0<(_0x315a92['wheelDelta']?_0x315a92['wheelDelta']:-0x1*_0x315a92['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x57b4f9&&(this['actions'][_0x57b4f9]=!0x0,this['presses'][_0x57b4f9]=!0x0,this['delayedKeyup'][_0x57b4f9]=!0x0,_0x315a92['stopPropagation'](),_0x315a92['preventDefault']());

},'mousemove':function(_0x3d2d61){
var _0x25d21e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x25d21e=ig['system']['scale']*(_0x25d21e/ ig['system']['realWidth']),_0x3100bb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3100bb=ig['system']['canvas']['getBoundingClientRect']()),_0x3d2d61=_0x3d2d61['touches']?_0x3d2d61['touches'][0x0]:_0x3d2d61,this['mouse']['x']=(_0x3d2d61['clientX']-_0x3100bb['left'])/_0x25d21e,this['mouse']['y']=(_0x3d2d61['clientY']-_0x3100bb['top'])/_0x25d21e;

},'contextmenu':function(_0x5b3745){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x5b3745['stopPropagation'](),_0x5b3745['preventDefault']());

},'keydown':function(_0xee92){
var _0x2dd246=_0xee92['target']['tagName'];
if(!('INPUT'==_0x2dd246||'TEXTAREA'==_0x2dd246)){
if(_0x2dd246='keydown'==_0xee92['type']?_0xee92['keyCode']:0x2==_0xee92['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0xee92['type']||'mousedown'==_0xee92['type'])&&this['mousemove'](_0xee92),_0x2dd246=this['bindings'][_0x2dd246])this['actions'][_0x2dd246]=!0x0,this['locks'][_0x2dd246]||(this['presses'][_0x2dd246]=!0x0,this['locks'][_0x2dd246]=!0x0),_0xee92['stopPropagation'](),_0xee92['preventDefault']();

}
},'keyup':function(_0x24d803){
var _0x17f931=_0x24d803['target']['tagName'];
if(!('INPUT'==_0x17f931||'TEXTAREA'==_0x17f931)){
if(_0x17f931=this['bindings']['keyup'==_0x24d803['type']?_0x24d803['keyCode']:0x2==_0x24d803['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x17f931]=!0x0,_0x24d803['stopPropagation'](),_0x24d803['preventDefault']();

}
},'devicemotion':function(_0x41b1db){
this['accel']=_0x41b1db['accelerationIncludingGravity'];

},'bind':function(_0x43f9c5,_0x1067b0){
0x0>_0x43f9c5?this['initMouse']():0x0<_0x43f9c5&&this['initKeyboard'](),this['bindings'][_0x43f9c5]=_0x1067b0;

},'bindTouch':function(_0x4a1c89,_0x105091){
var _0x575fad=ig['$'](_0x4a1c89),_0x2f346e=this;
_0x575fad['addEventListener']('touchstart',function(_0x5d0be4){
_0x2f346e['touchStart'](_0x5d0be4,_0x105091);

},!0x1),_0x575fad['addEventListener']('touchend',function(_0x186619){
_0x2f346e['touchEnd'](_0x186619,_0x105091);

},!0x1),_0x575fad['addEventListener']('MSPointerDown',function(_0x5dca0e){
_0x2f346e['touchStart'](_0x5dca0e,_0x105091);

},!0x1),_0x575fad['addEventListener']('MSPointerUp',function(_0x42966f){
_0x2f346e['touchEnd'](_0x42966f,_0x105091);

},!0x1);

},'unbind':function(_0x2e533f){
this['delayedKeyup'][this['bindings'][_0x2e533f]]=!0x0,this['bindings'][_0x2e533f]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x17fdd2){
return this['actions'][_0x17fdd2];

},'pressed':function(_0x54f61e){
return this['presses'][_0x54f61e];

},'released':function(_0x2e5840){
return!!this['delayedKeyup'][_0x2e5840];

},'clearPressed':function(){
for(var _0x3729a4 in this['delayedKeyup'])this['actions'][_0x3729a4]=!0x1,this['locks'][_0x3729a4]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x3fecf0,_0xf12e9b){
return this['actions'][_0xf12e9b]=!0x0,this['presses'][_0xf12e9b]=!0x0,_0x3fecf0['stopPropagation'](),_0x3fecf0['preventDefault'](),!0x1;

},'touchEnd':function(_0x47679c,_0x547b7d){
return this['delayedKeyup'][_0x547b7d]=!0x0,_0x47679c['stopPropagation'](),_0x47679c['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x3d3a48,_0x5f2cbd,_0xe510a1,_0x2e0c4f,_0x4d09e5,_0x44d532,_0x42ad4d){
ig['system']=new ig['System'](_0x3d3a48,_0xe510a1,_0x2e0c4f,_0x4d09e5,_0x44d532||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,ig['loader']=new(_0x42ad4d||ig['Loader'])(_0x5f2cbd,ig['resources']),ig['loader']['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x37ad6c,_0x5211f3,_0x241ed6){
this['width']=_0x5211f3,this['height']=_0x241ed6,this['image']=new ig['Image'](_0x37ad6c);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x294de0,_0x40edb5,_0x30083c,_0x4d87e6){
this['sheet']=_0x294de0,this['pivot']={
'x':_0x294de0['width']/0x2,'y':_0x294de0['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x40edb5,this['sequence']=_0x30083c,this['stop']=!!_0x4d87e6,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x27b037){
this['timer']['set'](this['frameTime']*-_0x27b037-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3f051a=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3f051a/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3f051a%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x465f5b,_0x2f64be){
var _0x18e5e0=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x465f5b>ig['system']['width']||_0x2f64be>ig['system']['height']||(0x0>_0x465f5b+_0x18e5e0||0x0>_0x2f64be+_0x18e5e0)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x465f5b,_0x2f64be,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x465f5b+this['pivot']['x']),ig['system']['getDrawPos'](_0x2f64be+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x57f921,_0xc4cf8c,_0x3e963d){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x57f921,this['pos']['y']=this['last']['y']=_0xc4cf8c,ig['merge'](this,_0x3e963d);

},'reset':function(_0x130e02,_0x5e15d0,_0x1db57b){
var _0x37f94a=this['constructor']['prototype'];
this['pos']['x']=_0x130e02,this['pos']['y']=_0x5e15d0,this['last']['x']=_0x130e02,this['last']['y']=_0x5e15d0,this['vel']['x']=_0x37f94a['vel']['x'],this['vel']['y']=_0x37f94a['vel']['y'],this['accel']['x']=_0x37f94a['accel']['x'],this['accel']['y']=_0x37f94a['accel']['y'],this['health']=_0x37f94a['health'],this['_killed']=_0x37f94a['_killed'],this['standing']=_0x37f94a['standing'],this['type']=_0x37f94a['type'],this['checkAgainst']=_0x37f94a['checkAgainst'],this['collides']=_0x37f94a['collides'],ig['merge'](this,_0x1db57b);

},'addAnim':function(_0x3fa434,_0x384a61,_0xefa712,_0x4e3069){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3fa434+'\x20to.';
return _0x384a61=new ig['Animation'](this['animSheet'],_0x384a61,_0xefa712,_0x4e3069),this['anims'][_0x3fa434]=_0x384a61,this['currentAnim']||(this['currentAnim']=_0x384a61),_0x384a61;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x2097e4=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x2097e4),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0xe68587,_0x7265a0,_0x3f1a94,_0x42d982){
return _0x7265a0?(_0xe68587+_0x7265a0*ig['system']['tick'])['limit'](-_0x42d982,_0x42d982):_0x3f1a94?(_0x7265a0=_0x3f1a94*ig['system']['tick'],0x0<_0xe68587-_0x7265a0?_0xe68587-_0x7265a0:0x0>_0xe68587+_0x7265a0?_0xe68587+_0x7265a0:0x0):_0xe68587['limit'](-_0x42d982,_0x42d982);

},'handleMovementTrace':function(_0x5b5475){
this['standing']=!0x1,_0x5b5475['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x5b5475['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5b5475['collision']['slope']){
var _0x17e143=_0x5b5475['collision']['slope'];
if(0x0<this['bounciness']){
var _0xf37b57=this['vel']['x']*_0x17e143['nx']+this['vel']['y']*_0x17e143['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x17e143['nx']*_0xf37b57)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x17e143['ny']*_0xf37b57)*this['bounciness'];

}else _0xf37b57=(this['vel']['x']*_0x17e143['x']+this['vel']['y']*_0x17e143['y'])/(_0x17e143['x']*_0x17e143['x']+_0x17e143['y']*_0x17e143['y']),this['vel']['x']=_0x17e143['x']*_0xf37b57,this['vel']['y']=_0x17e143['y']*_0xf37b57,_0x17e143=Math['atan2'](_0x17e143['x'],_0x17e143['y']),_0x17e143>this['slopeStanding']['min']&&_0x17e143<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5b5475['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x43dc2b){
this['health']-=_0x43dc2b,0x0>=this['health']&&this['kill']();

},'touches':function(_0x2c92e5){
return!(this['pos']['x']>=_0x2c92e5['pos']['x']+_0x2c92e5['size']['x']||this['pos']['x']+this['size']['x']<=_0x2c92e5['pos']['x']||this['pos']['y']>=_0x2c92e5['pos']['y']+_0x2c92e5['size']['y']||this['pos']['y']+this['size']['y']<=_0x2c92e5['pos']['y']);

},'distanceTo':function(_0x4f229a){
var _0x36cbe7=this['pos']['x']+this['size']['x']/0x2-(_0x4f229a['pos']['x']+_0x4f229a['size']['x']/0x2);
return _0x4f229a=this['pos']['y']+this['size']['y']/0x2-(_0x4f229a['pos']['y']+_0x4f229a['size']['y']/0x2),Math['sqrt'](_0x36cbe7*_0x36cbe7+_0x4f229a*_0x4f229a);

},'angleTo':function(_0x3d36c6){
return Math['atan2'](_0x3d36c6['pos']['y']+_0x3d36c6['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x3d36c6['pos']['x']+_0x3d36c6['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x1159d5,_0x12b4f4){
_0x1159d5['checkAgainst']&_0x12b4f4['type']&&_0x1159d5['check'](_0x12b4f4),_0x12b4f4['checkAgainst']&_0x1159d5['type']&&_0x12b4f4['check'](_0x1159d5),_0x1159d5['collides']&&_0x12b4f4['collides']&&_0x1159d5['collides']+_0x12b4f4['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1159d5,_0x12b4f4);

},ig['Entity']['solveCollision']=function(_0x3cdedd,_0x2789a1){
var _0x571b48=null;
if(_0x3cdedd['collides']==ig['Entity']['COLLIDES']['LITE']||_0x2789a1['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x571b48=_0x3cdedd;
else{
if(_0x2789a1['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3cdedd['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x571b48=_0x2789a1;

}_0x3cdedd['last']['x']+_0x3cdedd['size']['x']>_0x2789a1['last']['x']&&_0x3cdedd['last']['x']<_0x2789a1['last']['x']+_0x2789a1['size']['x']?(_0x3cdedd['last']['y']<_0x2789a1['last']['y']?ig['Entity']['seperateOnYAxis'](_0x3cdedd,_0x2789a1,_0x571b48):ig['Entity']['seperateOnYAxis'](_0x2789a1,_0x3cdedd,_0x571b48),_0x3cdedd['collideWith'](_0x2789a1,'y'),_0x2789a1['collideWith'](_0x3cdedd,'y')):_0x3cdedd['last']['y']+_0x3cdedd['size']['y']>_0x2789a1['last']['y']&&_0x3cdedd['last']['y']<_0x2789a1['last']['y']+_0x2789a1['size']['y']&&(_0x3cdedd['last']['x']<_0x2789a1['last']['x']?ig['Entity']['seperateOnXAxis'](_0x3cdedd,_0x2789a1,_0x571b48):ig['Entity']['seperateOnXAxis'](_0x2789a1,_0x3cdedd,_0x571b48),_0x3cdedd['collideWith'](_0x2789a1,'x'),_0x2789a1['collideWith'](_0x3cdedd,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x5b501d,_0x29aa95,_0x518d73){
var _0x2569b6=_0x5b501d['pos']['x']+_0x5b501d['size']['x']-_0x29aa95['pos']['x'];
_0x518d73?(_0x518d73['vel']['x']=-_0x518d73['vel']['x']*_0x518d73['bounciness']+(_0x5b501d===_0x518d73?_0x29aa95:_0x5b501d)['vel']['x'],_0x29aa95=ig['game']['collisionMap']['trace'](_0x518d73['pos']['x'],_0x518d73['pos']['y'],_0x518d73==_0x5b501d?-_0x2569b6:_0x2569b6,0x0,_0x518d73['size']['x'],_0x518d73['size']['y']),_0x518d73['pos']['x']=_0x29aa95['pos']['x']):(_0x518d73=(_0x5b501d['vel']['x']-_0x29aa95['vel']['x'])/0x2,_0x5b501d['vel']['x']=-_0x518d73,_0x29aa95['vel']['x']=_0x518d73,_0x518d73=ig['game']['collisionMap']['trace'](_0x5b501d['pos']['x'],_0x5b501d['pos']['y'],-_0x2569b6/0x2,0x0,_0x5b501d['size']['x'],_0x5b501d['size']['y']),_0x5b501d['pos']['x']=Math['floor'](_0x518d73['pos']['x']),_0x5b501d=ig['game']['collisionMap']['trace'](_0x29aa95['pos']['x'],_0x29aa95['pos']['y'],_0x2569b6/0x2,0x0,_0x29aa95['size']['x'],_0x29aa95['size']['y']),_0x29aa95['pos']['x']=Math['ceil'](_0x5b501d['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x1f9f21,_0x49b19b,_0x446047){
var _0x4abe53=_0x1f9f21['pos']['y']+_0x1f9f21['size']['y']-_0x49b19b['pos']['y'];
if(_0x446047){
_0x49b19b=_0x1f9f21===_0x446047?_0x49b19b:_0x1f9f21,_0x446047['vel']['y']=-_0x446047['vel']['y']*_0x446047['bounciness']+_0x49b19b['vel']['y'];
var _0xe9fab3=0x0;
_0x446047==_0x1f9f21&&Math['abs'](_0x446047['vel']['y']-_0x49b19b['vel']['y'])<_0x446047['minBounceVelocity']&&(_0x446047['standing']=!0x0,_0xe9fab3=_0x49b19b['vel']['x']*ig['system']['tick']),_0x1f9f21=ig['game']['collisionMap']['trace'](_0x446047['pos']['x'],_0x446047['pos']['y'],_0xe9fab3,_0x446047==_0x1f9f21?-_0x4abe53:_0x4abe53,_0x446047['size']['x'],_0x446047['size']['y']),_0x446047['pos']['y']=_0x1f9f21['pos']['y'],_0x446047['pos']['x']=_0x1f9f21['pos']['x'];

}else ig['game']['gravity']&&(_0x49b19b['standing']||0x0<_0x1f9f21['vel']['y'])?(_0x446047=ig['game']['collisionMap']['trace'](_0x1f9f21['pos']['x'],_0x1f9f21['pos']['y'],0x0,-(_0x1f9f21['pos']['y']+_0x1f9f21['size']['y']-_0x49b19b['pos']['y']),_0x1f9f21['size']['x'],_0x1f9f21['size']['y']),_0x1f9f21['pos']['y']=_0x446047['pos']['y'],0x0<_0x1f9f21['bounciness']&&_0x1f9f21['vel']['y']>_0x1f9f21['minBounceVelocity']?_0x1f9f21['vel']['y']*=-_0x1f9f21['bounciness']:(_0x1f9f21['standing']=!0x0,_0x1f9f21['vel']['y']=0x0)):(_0x446047=(_0x1f9f21['vel']['y']-_0x49b19b['vel']['y'])/0x2,_0x1f9f21['vel']['y']=-_0x446047,_0x49b19b['vel']['y']=_0x446047,_0xe9fab3=_0x49b19b['vel']['x']*ig['system']['tick'],_0x446047=ig['game']['collisionMap']['trace'](_0x1f9f21['pos']['x'],_0x1f9f21['pos']['y'],_0xe9fab3,-_0x4abe53/0x2,_0x1f9f21['size']['x'],_0x1f9f21['size']['y']),_0x1f9f21['pos']['y']=_0x446047['pos']['y'],_0x1f9f21=ig['game']['collisionMap']['trace'](_0x49b19b['pos']['x'],_0x49b19b['pos']['y'],0x0,_0x4abe53/0x2,_0x49b19b['size']['x'],_0x49b19b['size']['y']),_0x49b19b['pos']['y']=_0x1f9f21['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x2f4486,_0x1f2daf){
this['tilesize']=_0x2f4486,this['data']=_0x1f2daf,this['height']=_0x1f2daf['length'],this['width']=_0x1f2daf[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x3195c3,_0x2bbe14){
var _0x12e9ac=Math['floor'](_0x3195c3/this['tilesize']),_0x2a8a97=Math['floor'](_0x2bbe14/this['tilesize']);
return 0x0<=_0x12e9ac&&_0x12e9ac<this['width']&&0x0<=_0x2a8a97&&_0x2a8a97<this['height']?this['data'][_0x2a8a97][_0x12e9ac]:0x0;

},'setTile':function(_0x1ba130,_0x4bfea4,_0x8b518b){
_0x1ba130=Math['floor'](_0x1ba130/this['tilesize']),_0x4bfea4=Math['floor'](_0x4bfea4/this['tilesize']),0x0<=_0x1ba130&&_0x1ba130<this['width']&&0x0<=_0x4bfea4&&_0x4bfea4<this['height']&&(this['data'][_0x4bfea4][_0x1ba130]=_0x8b518b);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x50280f,_0x4e3583,_0x29a498){
this['parent'](_0x50280f,_0x4e3583),this['tiledef']=_0x29a498||ig['CollisionMap']['defaultTileDef'];
for(var _0x3b1c7e in this['tiledef'])_0x3b1c7e|0x0>this['lastSlope']&&(this['lastSlope']=_0x3b1c7e|0x0);

},'trace':function(_0x14c412,_0x2b1125,_0x314762,_0x2001d2,_0x4753e3,_0x2e0663){
var _0x27f0e5={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x14c412,'y':_0x2b1125
},'tile':{
'x':0x0,'y':0x0
}
},_0x424bea=Math['ceil'](Math['max'](Math['abs'](_0x314762),Math['abs'](_0x2001d2))/this['tilesize']);
if(0x1<_0x424bea){
for(var _0xcde0c7=_0x314762/_0x424bea,_0x33889e=_0x2001d2/_0x424bea,_0x1587bf=0x0;
_0x1587bf<_0x424bea&&(_0xcde0c7||_0x33889e)&&!(this['_traceStep'](_0x27f0e5,_0x14c412,_0x2b1125,_0xcde0c7,_0x33889e,_0x4753e3,_0x2e0663,_0x314762,_0x2001d2,_0x1587bf),_0x14c412=_0x27f0e5['pos']['x'],_0x2b1125=_0x27f0e5['pos']['y'],_0x27f0e5['collision']['x']&&(_0x314762=_0xcde0c7=0x0),_0x27f0e5['collision']['y']&&(_0x2001d2=_0x33889e=0x0),_0x27f0e5['collision']['slope']);
_0x1587bf++);

}else this['_traceStep'](_0x27f0e5,_0x14c412,_0x2b1125,_0x314762,_0x2001d2,_0x4753e3,_0x2e0663,_0x314762,_0x2001d2,0x0);
return _0x27f0e5;

},'_traceStep':function(_0x27aacf,_0x36ed35,_0x73b720,_0x21b1f6,_0x124735,_0x23dbb7,_0x436ab5,_0x1614d9,_0x42c078,_0x2f6de2){
_0x27aacf['pos']['x']+=_0x21b1f6,_0x27aacf['pos']['y']+=_0x124735;
var _0x2eb2dc=0x0;
if(_0x21b1f6){
var _0x5988fa=0x0<_0x21b1f6?_0x23dbb7:0x0,_0x2b97a2=0x0>_0x21b1f6?this['tilesize']:0x0,_0x2eb2dc=Math['max'](Math['floor'](_0x73b720/this['tilesize']),0x0),_0x2af047=Math['min'](Math['ceil']((_0x73b720+_0x436ab5)/this['tilesize']),this['height']);
_0x21b1f6=Math['floor']((_0x27aacf['pos']['x']+_0x5988fa)/this['tilesize']);
var _0x1cc6e1=Math['floor']((_0x36ed35+_0x5988fa)/this['tilesize']);
if(0x0<_0x2f6de2||_0x21b1f6==_0x1cc6e1||0x0>_0x1cc6e1||_0x1cc6e1>=this['width'])_0x1cc6e1=-0x1;
if(0x0<=_0x21b1f6&&_0x21b1f6<this['width']){
for(var _0x35aa09=_0x2eb2dc;
_0x35aa09<_0x2af047&&!(-0x1!=_0x1cc6e1&&(_0x2eb2dc=this['data'][_0x35aa09][_0x1cc6e1],0x1<_0x2eb2dc&&_0x2eb2dc<=this['lastSlope']&&this['_checkTileDef'](_0x27aacf,_0x2eb2dc,_0x36ed35,_0x73b720,_0x1614d9,_0x42c078,_0x23dbb7,_0x436ab5,_0x1cc6e1,_0x35aa09)));
_0x35aa09++)if(_0x2eb2dc=this['data'][_0x35aa09][_0x21b1f6],0x1==_0x2eb2dc||_0x2eb2dc>this['lastSlope']||0x1<_0x2eb2dc&&this['_checkTileDef'](_0x27aacf,_0x2eb2dc,_0x36ed35,_0x73b720,_0x1614d9,_0x42c078,_0x23dbb7,_0x436ab5,_0x21b1f6,_0x35aa09)){
if(0x1<_0x2eb2dc&&_0x2eb2dc<=this['lastSlope']&&_0x27aacf['collision']['slope'])break;
_0x27aacf['collision']['x']=!0x0,_0x27aacf['tile']['x']=_0x2eb2dc,_0x36ed35=_0x27aacf['pos']['x']=_0x21b1f6*this['tilesize']-_0x5988fa+_0x2b97a2,_0x1614d9=0x0;
break;

}
}
}if(_0x124735){
_0x5988fa=0x0<_0x124735?_0x436ab5:0x0,_0x124735=0x0>_0x124735?this['tilesize']:0x0,_0x2eb2dc=Math['max'](Math['floor'](_0x27aacf['pos']['x']/this['tilesize']),0x0),_0x2b97a2=Math['min'](Math['ceil']((_0x27aacf['pos']['x']+_0x23dbb7)/this['tilesize']),this['width']),_0x35aa09=Math['floor']((_0x27aacf['pos']['y']+_0x5988fa)/this['tilesize']),_0x2af047=Math['floor']((_0x73b720+_0x5988fa)/this['tilesize']);
if(0x0<_0x2f6de2||_0x35aa09==_0x2af047||0x0>_0x2af047||_0x2af047>=this['height'])_0x2af047=-0x1;
if(0x0<=_0x35aa09&&_0x35aa09<this['height']){
for(_0x21b1f6=_0x2eb2dc;
_0x21b1f6<_0x2b97a2&&!(-0x1!=_0x2af047&&(_0x2eb2dc=this['data'][_0x2af047][_0x21b1f6],0x1<_0x2eb2dc&&_0x2eb2dc<=this['lastSlope']&&this['_checkTileDef'](_0x27aacf,_0x2eb2dc,_0x36ed35,_0x73b720,_0x1614d9,_0x42c078,_0x23dbb7,_0x436ab5,_0x21b1f6,_0x2af047)));
_0x21b1f6++)if(_0x2eb2dc=this['data'][_0x35aa09][_0x21b1f6],0x1==_0x2eb2dc||_0x2eb2dc>this['lastSlope']||0x1<_0x2eb2dc&&this['_checkTileDef'](_0x27aacf,_0x2eb2dc,_0x36ed35,_0x73b720,_0x1614d9,_0x42c078,_0x23dbb7,_0x436ab5,_0x21b1f6,_0x35aa09)){
if(0x1<_0x2eb2dc&&_0x2eb2dc<=this['lastSlope']&&_0x27aacf['collision']['slope'])break;
_0x27aacf['collision']['y']=!0x0,_0x27aacf['tile']['y']=_0x2eb2dc,_0x27aacf['pos']['y']=_0x35aa09*this['tilesize']-_0x5988fa+_0x124735;
break;

}
}
}
},'_checkTileDef':function(_0x36af5c,_0x2c36f6,_0x318d92,_0x3cb0d7,_0x1eb1cd,_0x3a11c2,_0x3a5768,_0x292906,_0x14bbfd,_0x132908){
var _0x3c167a=this['tiledef'][_0x2c36f6];
if(!_0x3c167a)return!0x1;
_0x2c36f6=(_0x3c167a[0x2]-_0x3c167a[0x0])*this['tilesize'];
var _0x2f10f8=(_0x3c167a[0x3]-_0x3c167a[0x1])*this['tilesize'],_0x41b145=_0x3c167a[0x4];
_0x3a5768=_0x318d92+_0x1eb1cd+(0x0>_0x2f10f8?_0x3a5768:0x0)-(_0x14bbfd+_0x3c167a[0x0])*this['tilesize'],_0x292906=_0x3cb0d7+_0x3a11c2+(0x0<_0x2c36f6?_0x292906:0x0)-(_0x132908+_0x3c167a[0x1])*this['tilesize'];
if(0x0<_0x2c36f6*_0x292906-_0x2f10f8*_0x3a5768){
if(0x0>_0x1eb1cd*-_0x2f10f8+_0x3a11c2*_0x2c36f6)return _0x41b145;
_0x14bbfd=Math['sqrt'](_0x2c36f6*_0x2c36f6+_0x2f10f8*_0x2f10f8),_0x132908=_0x2f10f8/_0x14bbfd,_0x14bbfd=-_0x2c36f6/_0x14bbfd;
var _0x1925a0=_0x3a5768*_0x132908+_0x292906*_0x14bbfd,_0x3c167a=_0x132908*_0x1925a0,_0x1925a0=_0x14bbfd*_0x1925a0;
if(_0x3c167a*_0x3c167a+_0x1925a0*_0x1925a0>=_0x1eb1cd*_0x1eb1cd+_0x3a11c2*_0x3a11c2)return _0x41b145||0.5>_0x2c36f6*(_0x292906-_0x3a11c2)-_0x2f10f8*(_0x3a5768-_0x1eb1cd);
return _0x36af5c['pos']['x']=_0x318d92+_0x1eb1cd-_0x3c167a,_0x36af5c['pos']['y']=_0x3cb0d7+_0x3a11c2-_0x1925a0,_0x36af5c['collision']['slope']={
'x':_0x2c36f6,'y':_0x2f10f8,'nx':_0x132908,'ny':_0x14bbfd
},!0x0;

}return!0x1;

}
});
var _0x12c128=0x1/0x3,_0x35fe77=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x35fe77,!0x0],0x6:[0x0,_0x35fe77,0x1,_0x12c128,!0x0],0x7:[0x0,_0x12c128,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x35fe77,0x1,0x1,0x0,!0x0],0x2b:[_0x12c128,0x1,_0x35fe77,0x0,!0x0],0x36:[0x0,0x1,_0x12c128,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x12c128,!0x0],0x1c:[0x0,_0x12c128,0x1,_0x35fe77,!0x0],0x1d:[0x0,_0x35fe77,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x12c128,0x1,!0x0],0x2c:[_0x12c128,0x0,_0x35fe77,0x1,!0x0],0x37:[_0x35fe77,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x12c128,0x0,0x0,!0x0],0x11:[0x1,_0x35fe77,0x0,_0x12c128,!0x0],0x12:[0x1,0x1,0x0,_0x35fe77,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x12c128,0x1,0x0,0x0,!0x0],0x29:[_0x35fe77,0x1,_0x12c128,0x0,!0x0],0x34:[0x1,0x1,_0x35fe77,0x0,!0x0],0x26:[0x1,_0x35fe77,0x0,0x1,!0x0],0x27:[0x1,_0x12c128,0x0,_0x35fe77,!0x0],0x28:[0x1,0x0,0x0,_0x12c128,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x35fe77,0x1,!0x0],0x2a:[_0x35fe77,0x0,_0x12c128,0x1,!0x0],0x35:[_0x12c128,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x844998,_0x1425c2,_0x2ee5b0,_0x48a9cd){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x844998+_0x2ee5b0,'y':_0x1425c2+_0x48a9cd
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

},'init':function(_0x4a35d7,_0x955a9e,_0x1aabdd){
this['parent'](_0x4a35d7,_0x955a9e),this['setTileset'](_0x1aabdd);

},'setTileset':function(_0x48bea9){
this['tilesetName']=_0x48bea9 instanceof ig['Image']?_0x48bea9['path']:_0x48bea9,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4b6a3e,_0x382377){
this['scroll']['x']=_0x4b6a3e/this['distance'],this['scroll']['y']=_0x382377/this['distance'];

},'preRenderMapToChunks':function(){
var _0x93ef53=this['width']*this['tilesize']*ig['system']['scale'],_0x56c9ca=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x93ef53,_0x56c9ca),this['chunkSize']);
var _0x591835=Math['ceil'](_0x93ef53/this['chunkSize']),_0x59c787=Math['ceil'](_0x56c9ca/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x42a0e9=0x0;
_0x42a0e9<_0x59c787;
_0x42a0e9++){
this['preRenderedChunks'][_0x42a0e9]=[];
for(var _0x4428de=0x0;
_0x4428de<_0x591835;
_0x4428de++)this['preRenderedChunks'][_0x42a0e9][_0x4428de]=this['preRenderChunk'](_0x4428de,_0x42a0e9,_0x4428de==_0x591835-0x1?_0x93ef53-_0x4428de*this['chunkSize']:this['chunkSize'],_0x42a0e9==_0x59c787-0x1?_0x56c9ca-_0x42a0e9*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x3c75b0,_0x4ac7ea,_0x86ed58,_0x205ab1){
var _0x4c0459=_0x86ed58/this['tilesize']/ ig['system']['scale']+0x1,_0x13a0bb=_0x205ab1/this['tilesize']/ ig['system']['scale']+0x1,_0x17d143=_0x3c75b0*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x139725=_0x4ac7ea*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x3c75b0=Math['floor'](_0x3c75b0*this['chunkSize']/this['tilesize']/ ig['system']['scale']),_0x4ac7ea=Math['floor'](_0x4ac7ea*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x902012=ig['$new']('canvas');
_0x902012['width']=_0x86ed58,_0x902012['height']=_0x205ab1,_0x902012['retinaResolutionEnabled']=!0x1,_0x205ab1=_0x902012['getContext']('2d'),ig['System']['scaleMode'](_0x902012,_0x205ab1),_0x86ed58=ig['system']['context'],ig['system']['context']=_0x205ab1;
for(_0x205ab1=0x0;
_0x205ab1<_0x4c0459;
_0x205ab1++)for(var _0x479556=0x0;
_0x479556<_0x13a0bb;
_0x479556++)if(_0x205ab1+_0x3c75b0<this['width']&&_0x479556+_0x4ac7ea<this['height']){
var _0x567069=this['data'][_0x479556+_0x4ac7ea][_0x205ab1+_0x3c75b0];
_0x567069&&this['tiles']['drawTile'](_0x205ab1*this['tilesize']-_0x17d143,_0x479556*this['tilesize']-_0x139725,_0x567069-0x1,this['tilesize']);

}return ig['system']['context']=_0x86ed58,_0x902012;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5e3f08=ig['system']['getDrawPos'](this['scroll']['x']),_0x17fa86=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xb37f8a=this['width']*this['tilesize']*ig['system']['scale'],_0x5e3f08=(_0x5e3f08%_0xb37f8a+_0xb37f8a)%_0xb37f8a,_0xb37f8a=this['height']*this['tilesize']*ig['system']['scale'],_0x17fa86=(_0x17fa86%_0xb37f8a+_0xb37f8a)%_0xb37f8a;
var _0xb37f8a=Math['max'](Math['floor'](_0x5e3f08/this['chunkSize']),0x0),_0xa43b4f=Math['max'](Math['floor'](_0x17fa86/this['chunkSize']),0x0),_0x5a53ff=Math['ceil']((_0x5e3f08+ig['system']['realWidth'])/this['chunkSize']),_0x1bfa32=Math['ceil']((_0x17fa86+ig['system']['realHeight'])/this['chunkSize']),_0x3beffc=this['preRenderedChunks'][0x0]['length'],_0x4bd184=this['preRenderedChunks']['length'];
this['repeat']||(_0x5a53ff=Math['min'](_0x5a53ff,_0x3beffc),_0x1bfa32=Math['min'](_0x1bfa32,_0x4bd184));
for(var _0x72df7d=0x0;
_0xa43b4f<_0x1bfa32;
_0xa43b4f++){
for(var _0x1fbcaf=0x0,_0x56a57d=_0xb37f8a;
_0x56a57d<_0x5a53ff;
_0x56a57d++){
var _0x323fa8=this['preRenderedChunks'][_0xa43b4f%_0x4bd184][_0x56a57d%_0x3beffc],_0x103ad0=-_0x5e3f08+_0x56a57d*this['chunkSize']-_0x1fbcaf,_0x43a760=-_0x17fa86+_0xa43b4f*this['chunkSize']-_0x72df7d;
ig['system']['context']['drawImage'](_0x323fa8,_0x103ad0,_0x43a760),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x103ad0,_0x43a760,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x323fa8['width']<this['chunkSize']&&_0x103ad0+_0x323fa8['width']<ig['system']['realWidth']&&(_0x1fbcaf+=this['chunkSize']-_0x323fa8['width'],_0x5a53ff++);

}this['repeat']&&_0x323fa8['height']<this['chunkSize']&&_0x43a760+_0x323fa8['height']<ig['system']['realHeight']&&(_0x72df7d+=this['chunkSize']-_0x323fa8['height'],_0x1bfa32++);

}
},'drawTiled':function(){
for(var _0xfdac77=0x0,_0x4d7118=null,_0x4d1447=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x328088=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x500146=this['scroll']['x']%this['tilesize'],_0x297ce7=this['scroll']['y']%this['tilesize'],_0x4c38eb=-_0x500146-this['tilesize'],_0x500146=ig['system']['width']+this['tilesize']-_0x500146,_0x5e6cca=ig['system']['height']+this['tilesize']-_0x297ce7,_0x1b1063=-0x1,_0x297ce7=-_0x297ce7-this['tilesize'];
_0x297ce7<_0x5e6cca;
_0x1b1063++,_0x297ce7+=this['tilesize']){
var _0x328971=_0x1b1063+_0x328088;
if(_0x328971>=this['height']||0x0>_0x328971){
if(!this['repeat'])continue;
_0x328971=(_0x328971%this['height']+this['height'])%this['height'];

}for(var _0x403d05=-0x1,_0x5f5890=_0x4c38eb;
_0x5f5890<_0x500146;
_0x403d05++,_0x5f5890+=this['tilesize']){
_0xfdac77=_0x403d05+_0x4d1447;
if(_0xfdac77>=this['width']||0x0>_0xfdac77){
if(!this['repeat'])continue;
_0xfdac77=(_0xfdac77%this['width']+this['width'])%this['width'];

}if(_0xfdac77=this['data'][_0x328971][_0xfdac77])(_0x4d7118=this['anims'][_0xfdac77-0x1])?_0x4d7118['draw'](_0x5f5890,_0x297ce7):this['tiles']['drawTile'](_0x5f5890,_0x297ce7,_0xfdac77-0x1,this['tilesize']);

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

},'loadLevel':function(_0x433484){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x25fd6b=0x0;
_0x25fd6b<_0x433484['entities']['length'];
_0x25fd6b++){
var _0x5bec57=_0x433484['entities'][_0x25fd6b];
this['spawnEntity'](_0x5bec57['type'],_0x5bec57['x'],_0x5bec57['y'],_0x5bec57['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x25fd6b=0x0;
_0x25fd6b<_0x433484['layer']['length'];
_0x25fd6b++)if(_0x5bec57=_0x433484['layer'][_0x25fd6b],'collision'==_0x5bec57['name'])this['collisionMap']=new ig['CollisionMap'](_0x5bec57['tilesize'],_0x5bec57['data']);
else{
var _0xfeda11=new ig['BackgroundMap'](_0x5bec57['tilesize'],_0x5bec57['data'],_0x5bec57['tilesetName']);
_0xfeda11['anims']=this['backgroundAnims'][_0x5bec57['tilesetName']]||{

},_0xfeda11['repeat']=_0x5bec57['repeat'],_0xfeda11['distance']=_0x5bec57['distance'],_0xfeda11['foreground']=!!_0x5bec57['foreground'],_0xfeda11['preRender']=!!_0x5bec57['preRender'],_0xfeda11['name']=_0x5bec57['name'],this['backgroundMaps']['push'](_0xfeda11);

}for(_0x25fd6b=0x0;
_0x25fd6b<this['entities']['length'];
_0x25fd6b++)this['entities'][_0x25fd6b]['ready']();

},'loadLevelDeferred':function(_0x2a8bbd){
this['_levelToLoad']=_0x2a8bbd;

},'getMapByName':function(_0x1b4c13){
if('collision'==_0x1b4c13)return this['collisionMap'];
for(var _0x2aaf80=0x0;
_0x2aaf80<this['backgroundMaps']['length'];
_0x2aaf80++)if(this['backgroundMaps'][_0x2aaf80]['name']==_0x1b4c13)return this['backgroundMaps'][_0x2aaf80];
return null;

},'getEntityByName':function(_0xa3c4af){
return this['namedEntities'][_0xa3c4af];

},'getEntitiesByType':function(_0x490f5e){
_0x490f5e='string'===typeof _0x490f5e?ig['global'][_0x490f5e]:_0x490f5e;
for(var _0xc6ca9b=[],_0x23359a=0x0;
_0x23359a<this['entities']['length'];
_0x23359a++){
var _0x722db7=this['entities'][_0x23359a];
_0x722db7 instanceof _0x490f5e&&!_0x722db7['_killed']&&_0xc6ca9b['push'](_0x722db7);

}return _0xc6ca9b;

},'spawnEntity':function(_0x56c126,_0x43a12f,_0x1affe0,_0x17e1db){
var _0x4f1816='string'===typeof _0x56c126?ig['global'][_0x56c126]:_0x56c126;
if(!_0x4f1816)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x56c126;
return _0x56c126=new _0x4f1816(_0x43a12f,_0x1affe0,_0x17e1db||{

}),this['entities']['push'](_0x56c126),_0x56c126['name']&&(this['namedEntities'][_0x56c126['name']]=_0x56c126),_0x56c126;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3cdba5){
_0x3cdba5['name']&&delete this['namedEntities'][_0x3cdba5['name']],_0x3cdba5['_killed']=!0x0,_0x3cdba5['type']=ig['Entity']['TYPE']['NONE'],_0x3cdba5['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x3cdba5['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x3cdba5);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x46aa1b=0x0;
_0x46aa1b<this['_deferredKill']['length'];
_0x46aa1b++)this['_deferredKill'][_0x46aa1b]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x46aa1b]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5cb62d in this['backgroundAnims']){
var _0x46aa1b=this['backgroundAnims'][_0x5cb62d],_0x3ff5bc;
for(_0x3ff5bc in _0x46aa1b)_0x46aa1b[_0x3ff5bc]['update']();

}
},'updateEntities':function(){
for(var _0x11e188=0x0;
_0x11e188<this['entities']['length'];
_0x11e188++){
var _0x561a90=this['entities'][_0x11e188];
_0x561a90['_killed']||_0x561a90['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x477176;
for(_0x477176=0x0;
_0x477176<this['backgroundMaps']['length'];
_0x477176++){
var _0x513ed3=this['backgroundMaps'][_0x477176];
if(_0x513ed3['foreground'])break;
_0x513ed3['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x513ed3['draw']();

}this['drawEntities']();
for(_0x477176;
_0x477176<this['backgroundMaps']['length'];
_0x477176++)_0x513ed3=this['backgroundMaps'][_0x477176],_0x513ed3['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x513ed3['draw']();

},'drawEntities':function(){
for(var _0x461f28=0x0;
_0x461f28<this['entities']['length'];
_0x461f28++)this['entities'][_0x461f28]['draw']();

},'checkEntities':function(){
for(var _0x4b88b3={

},_0xe6ea=0x0;
_0xe6ea<this['entities']['length'];
_0xe6ea++){
var _0x4d88b6=this['entities'][_0xe6ea];
if(!(_0x4d88b6['type']==ig['Entity']['TYPE']['NONE']&&_0x4d88b6['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4d88b6['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x3524f7={

},_0x5f24b0=Math['floor'](_0x4d88b6['pos']['y']/this['cellSize']),_0x35cda8=Math['floor']((_0x4d88b6['pos']['x']+_0x4d88b6['size']['x'])/this['cellSize'])+0x1,_0x506cf4=Math['floor']((_0x4d88b6['pos']['y']+_0x4d88b6['size']['y'])/this['cellSize'])+0x1,_0x104850=Math['floor'](_0x4d88b6['pos']['x']/this['cellSize']);
_0x104850<_0x35cda8;
_0x104850++)for(var _0x2d9473=_0x5f24b0;
_0x2d9473<_0x506cf4;
_0x2d9473++)if(_0x4b88b3[_0x104850]){
if(_0x4b88b3[_0x104850][_0x2d9473]){
for(var _0x4ee009=_0x4b88b3[_0x104850][_0x2d9473],_0x2dfb20=0x0;
_0x2dfb20<_0x4ee009['length'];
_0x2dfb20++)_0x4d88b6['touches'](_0x4ee009[_0x2dfb20])&&!_0x3524f7[_0x4ee009[_0x2dfb20]['id']]&&(_0x3524f7[_0x4ee009[_0x2dfb20]['id']]=!0x0,ig['Entity']['checkPair'](_0x4d88b6,_0x4ee009[_0x2dfb20]));
_0x4ee009['push'](_0x4d88b6);

}else _0x4b88b3[_0x104850][_0x2d9473]=[_0x4d88b6];

}else _0x4b88b3[_0x104850]={

},_0x4b88b3[_0x104850][_0x2d9473]=[_0x4d88b6];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0x4d6d47,_0x112027){
return _0x4d6d47['zIndex']-_0x112027['zIndex'];

},'POS_X':function(_0xdfdf4f,_0x16faa9){
return _0xdfdf4f['pos']['x']+_0xdfdf4f['size']['x']-(_0x16faa9['pos']['x']+_0x16faa9['size']['x']);

},'POS_Y':function(_0x1aec21,_0x291624){
return _0x1aec21['pos']['y']+_0x1aec21['size']['y']-(_0x291624['pos']['y']+_0x291624['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x43f241,_0x4012a6){
_0x4012a6['imageSmoothingEnabled']=_0x4012a6['msImageSmoothingEnabled']=_0x4012a6['mozImageSmoothingEnabled']=_0x4012a6['oImageSmoothingEnabled']=!0x1,_0x43f241['style']['imageRendering']='-moz-crisp-edges',_0x43f241['style']['imageRendering']='-o-crisp-edges',_0x43f241['style']['imageRendering']='-webkit-optimize-contrast',_0x43f241['style']['imageRendering']='crisp-edges',_0x43f241['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x219be6,_0x20ec0d){
_0x20ec0d['imageSmoothingEnabled']=_0x20ec0d['msImageSmoothingEnabled']=_0x20ec0d['mozImageSmoothingEnabled']=_0x20ec0d['oImageSmoothingEnabled']=!0x0,_0x219be6['style']['imageRendering']='',_0x219be6['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x2aced5=!0x1;
try{
_0x2aced5=window['self']!==window['top'],!0x1===_0x2aced5&&(_0x2aced5=0x0<window['frames']['length']);

}catch(_0x338224){
_0x2aced5=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x3b9c80){
var _0x1735a7=_0x3b9c80['target']['tagName'];
if(!('INPUT'==_0x1735a7||'TEXTAREA'==_0x1735a7)){
if(_0x1735a7='keydown'==_0x3b9c80['type']?_0x3b9c80['keyCode']:0x2==_0x3b9c80['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x2aced5&&0x0>_0x1735a7&&window['focus'](),('touchstart'==_0x3b9c80['type']||'mousedown'==_0x3b9c80['type'])&&this['mousemove'](_0x3b9c80),_0x1735a7=this['bindings'][_0x1735a7])this['actions'][_0x1735a7]=!0x0,this['locks'][_0x1735a7]||(this['presses'][_0x1735a7]=!0x0,this['locks'][_0x1735a7]=!0x0),_0x3b9c80['stopPropagation'](),_0x3b9c80['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x1bcd12){
var _0xb1e295=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x4a7be2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4a7be2=ig['system']['canvas']['getBoundingClientRect']()),_0x1bcd12=_0x1bcd12['touches']?_0x1bcd12['touches'][0x0]:_0x1bcd12,this['mouse']['x']=(_0x1bcd12['clientX']-_0x4a7be2['left'])/_0xb1e295,this['mouse']['y']=(_0x1bcd12['clientY']-_0x4a7be2['top'])/_0xb1e295;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x33455e){

}
},'keyup':function(_0x2f0b04){
var _0x4c40c7=_0x2f0b04['target']['tagName'];
if(!('INPUT'==_0x4c40c7||'TEXTAREA'==_0x4c40c7)){
if(_0x4c40c7=this['bindings']['keyup'==_0x2f0b04['type']?_0x2f0b04['keyCode']:0x2==_0x2f0b04['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x4c40c7]=!0x0,_0x2f0b04['stopPropagation'](),_0x2f0b04['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x296972){

}
}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'floane-bold','source':'media/fonts/floane-bold'
},{
'name':'floane-regular','source':'media/fonts/floane-regular'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x3f44d8=document['createElement']('style');
_0x3f44d8['type']='text/css';
for(var _0x3daca4='',_0x3fc6b6=0x0;
_0x3fc6b6<this['fonts']['length'];
_0x3fc6b6++)var _0x10e60e=this['fonts'][_0x3fc6b6],_0x3daca4=_0x3daca4+('@font-face\x20{
font-family:\x20\x27'+_0x10e60e['name']+'\x27;
\x20src:\x20url(\x27'+_0x10e60e['source']+'.otf\x27)\x20format(\x27OpenType\x27)
}');
_0x3f44d8['appendChild'](document['createTextNode'](_0x3daca4)),document['head']['appendChild'](_0x3f44d8);

}
},'isValid':function(){
for(var _0x4cfae3=0x0;
_0x4cfae3<this['fonts']['length'];
_0x4cfae3++)if(!this['_isValidName'](this['fonts'][_0x4cfae3]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x4b71d8){
return-0x1==_0x4b71d8['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x55cc5a,_0x124c68){
this['onload']=_0x55cc5a,this['onerror']=_0x124c68;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5b9003=[],_0x30682d=0x0;
_0x30682d<this['fontInfo']['fonts']['length'];
_0x30682d++){
var _0x23b1e7=new FontFaceObserver(this['fontInfo']['fonts'][_0x30682d]['name']);
_0x5b9003['push'](_0x23b1e7['load']());

}Promise['all'](_0x5b9003)['then'](this['onload'])['catch'](this['onerror']);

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
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x2feda7,_0x1ef009,_0x329f30,_0x179208){
if(this['JQUERYAVAILABLE'])_0x2feda7['on'](_0x1ef009,_0x329f30);
else _0x2feda7['addEventListener'](_0x1ef009,_0x329f30,_0x179208);

},'create':function(_0x1dc310){
return this['JQUERYAVAILABLE']?$('<'+_0x1dc310+'>'):ig['$new'](_0x1dc310);

},'getElementByClass':function(_0x4f74d1){
return this['JQUERYAVAILABLE']?$('.'+_0x4f74d1):document['getElementsByClassName'](_0x4f74d1);

},'getElementById':function(_0x56aeb7){
return this['JQUERYAVAILABLE']?0x0<$(_0x56aeb7)['length']?$(_0x56aeb7):null:ig['$'](_0x56aeb7);

},'appendChild':function(_0x712e7b,_0x58f556){
this['JQUERYAVAILABLE']?_0x712e7b['append'](_0x58f556):_0x712e7b['appendChild'](_0x58f556);

},'appendToBody':function(_0x79532b){
this['JQUERYAVAILABLE']?$('body')['append'](_0x79532b):document['body']['appendChild'](_0x79532b);

},'resize':function(_0x3ce34c,_0x8f9abd,_0x3158ad){
if(this['JQUERYAVAILABLE'])_0x3ce34c['width'](_0x8f9abd['toFixed'](0x2)),_0x3ce34c['height'](_0x3158ad['toFixed'](0x2));
else{
var _0x1ad26d=_0x3ce34c['style']['visibility'];
_0x8f9abd='width:'+_0x8f9abd['toFixed'](0x2)+'px;
\x20height:'+_0x3158ad['toFixed'](0x2)+'px;
',this['attr'](_0x3ce34c,'style',_0x8f9abd),_0x3ce34c['style']['visibility']=_0x1ad26d;

}
},'resizeOffsetLeft':function(_0x3a6cb1,_0x279c2b,_0x46081a,_0x3a8562){
if(this['JQUERYAVAILABLE'])_0x3a6cb1['width'](_0x279c2b['toFixed'](0x2)),_0x3a6cb1['height'](_0x46081a['toFixed'](0x2)),_0x3a6cb1['css']('left',_0x3a8562);
else{
var _0x26ecc7=_0x3a6cb1['style']['visibility'];
_0x279c2b='width:'+_0x279c2b['toFixed'](0x2)+'px;
\x20height:'+_0x46081a['toFixed'](0x2)+'px;
\x20left:\x20'+_0x3a8562['toFixed'](0x2)+'px;
',this['attr'](_0x3a6cb1,'style',_0x279c2b),_0x3a6cb1['style']['visibility']=_0x26ecc7;

}
},'resizeOffset':function(_0x4855d4,_0x1e05ca,_0x3717c3,_0xe6d54d,_0x8e613b){
if(this['JQUERYAVAILABLE'])_0x4855d4['width'](_0x1e05ca['toFixed'](0x2)),_0x4855d4['height'](_0x3717c3['toFixed'](0x2)),_0x4855d4['css']('left',_0xe6d54d),_0x4855d4['css']('top',_0x8e613b);
else{
var _0x1409b1=_0x4855d4['style']['visibility'];
_0x1e05ca='width:'+_0x1e05ca['toFixed'](0x2)+'px;
\x20height:'+_0x3717c3['toFixed'](0x2)+'px;
\x20left:\x20'+_0xe6d54d['toFixed'](0x2)+'px;
\x20top:\x20'+_0x8e613b['toFixed'](0x2)+'px;
',this['attr'](_0x4855d4,'style',_0x1e05ca),_0x4855d4['style']['visibility']=_0x1409b1;

}
},'css':function(_0x244b9a,_0x435539){
if(this['JQUERYAVAILABLE'])_0x244b9a['css'](_0x435539);
else{
var _0x3457f9='',_0x127ae4;
for(_0x127ae4 in _0x435539)_0x3457f9+=_0x127ae4+':'+_0x435539[_0x127ae4]+';
';
this['attr'](_0x244b9a,'style',_0x3457f9);

}
},'getOffsets':function(_0x57712f){
return this['JQUERYAVAILABLE']?(_0x57712f=_0x57712f['offset'](),{
'left':_0x57712f['left'],'top':_0x57712f['top']
}):{
'left':_0x57712f['offsetLeft'],'top':_0x57712f['offsetTop']
};

},'attr':function(_0x36245e,_0x4ac31e,_0x20bff8){
if('undefined'===typeof _0x20bff8)return this['JQUERYAVAILABLE']?_0x36245e['attr'](_0x4ac31e):_0x36245e['getAttribute'](_0x4ac31e);
this['JQUERYAVAILABLE']?_0x36245e['attr'](_0x4ac31e,_0x20bff8):_0x36245e['setAttribute'](_0x4ac31e,_0x20bff8);

},'show':function(_0x2cafb4){
_0x2cafb4&&'undefined'!==typeof _0x2cafb4&&(this['JQUERYAVAILABLE']?(_0x2cafb4['show'](),_0x2cafb4['css']('visibility','visible')):_0x2cafb4&&(_0x2cafb4['style']?_0x2cafb4['style']['visibility']='visible':_0x2cafb4[0x0]&&(_0x2cafb4[0x0]['style']['visibility']='visible')));

},'hide':function(_0x52701c){
_0x52701c&&'undefined'!==typeof _0x52701c&&(this['JQUERYAVAILABLE']?(_0x52701c['hide'](),_0x52701c['css']('visibility','hidden')):_0x52701c&&(_0x52701c['style']?_0x52701c['style']['visibility']='hidden':_0x52701c[0x0]&&(_0x52701c[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x14d0b5){
for(var _0x2d330b=window['location']['search']['substring'](0x1)['split']('&'),_0x48520b=0x0;
_0x48520b<_0x2d330b['length'];
_0x48520b++){
var _0x599a04=_0x2d330b[_0x48520b]['split']('=');
if(decodeURIComponent(_0x599a04[0x0])==_0x14d0b5)return decodeURIComponent(_0x599a04[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x447177=this['getQueryVariable']('device');
if(_0x447177)switch(_0x447177){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x1eaa15=this['getQueryVariable']('force-rotate');
if(_0x1eaa15)switch(_0x1eaa15){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x59c3d8,_0x3f2c59){
this['x']=_0x59c3d8||0x0,this['y']=_0x3f2c59||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x4a3068){
return typeof _0x4a3068===this['valType']&&(this['y']=_0x4a3068),this['y'];

},'col':function(_0x565534){
return typeof _0x565534===this['valType']&&(this['x']=_0x565534),this['x'];

},'add':function(_0x5ec127){
return _0x5ec127 instanceof Vector2?(this['x']+=_0x5ec127['x'],this['y']+=_0x5ec127['y']):(this['x']+=_0x5ec127,this['y']+=_0x5ec127),this;

},'sub':function(_0x346aed){
return _0x346aed instanceof Vector2?(this['x']-=_0x346aed['x'],this['y']-=_0x346aed['y']):(this['x']-=_0x346aed,this['y']-=_0x346aed),this;

},'mul':function(_0x171e25){
return _0x171e25 instanceof Vector2?(this['x']*=_0x171e25['x'],this['y']*=_0x171e25['y']):(this['x']*=_0x171e25,this['y']*=_0x171e25),this;

},'div':function(_0x285aeb){
return _0x285aeb instanceof Vector2?(0x0!=_0x285aeb['x']&&(this['x']/=_0x285aeb['x']),0x0!=_0x285aeb['y']&&(this['y']/=_0x285aeb['y'])):0x0!=_0x285aeb&&(this['x']/=_0x285aeb,this['y']/=_0x285aeb),this;

},'equals':function(_0x39403d){
return this['x']==_0x39403d['x']&&this['y']==_0x39403d['y'];

},'dot':function(_0x89266e){
return this['x']*_0x89266e['x']+this['y']*_0x89266e['y'];

},'cross':function(_0x134355){
return this['x']*_0x134355['y']-this['y']*_0x134355['x'];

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

},'angleTo':function(_0x78566a){
return Math['acos'](this['dot'](_0x78566a)/(this['length']()*_0x78566a['length']()));

},'toArray':function(_0x5e6ff1){
return[this['x'],this['y']]['slice'](0x0,_0x5e6ff1||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x112835,_0x24e2cb){
return this['x']=_0x112835,this['y']=_0x24e2cb,this;

},'unit':function(){
var _0x5276fd=this['length']();
if(0x0<_0x5276fd)return new Vector2(this['x']/_0x5276fd,this['y']/_0x5276fd);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x426bae=this['x'];
return this['x']=-this['y'],this['y']=_0x426bae,this;

},'turnLeft':function(){
var _0x52bfd9=this['x'];
return this['x']=this['y'],this['y']=-_0x52bfd9,this;

},'rotate':function(_0x9c1280){
var _0x4da487=this['clone']();
return this['x']=_0x4da487['x']*Math['cos'](_0x9c1280)-_0x4da487['y']*Math['sin'](_0x9c1280),this['y']=_0x4da487['x']*Math['sin'](_0x9c1280)+_0x4da487['y']*Math['cos'](_0x9c1280),this;

}
},Vector2['negative']=function(_0x2ec9de){
return new Vector2(-_0x2ec9de['x'],-_0x2ec9de['y']);

},Vector2['add']=function(_0x569614,_0x4dd1bc){
return _0x4dd1bc instanceof Vector2?new Vector2(_0x569614['x']+_0x4dd1bc['x'],_0x569614['y']+_0x4dd1bc['y']):new Vector2(_0x569614['x']+v,_0x569614['y']+v);

},Vector2['subtract']=function(_0x72036a,_0x5904f0){
return _0x5904f0 instanceof Vector2?new Vector2(_0x72036a['x']-_0x5904f0['x'],_0x72036a['y']-_0x5904f0['y']):new Vector2(_0x72036a['x']-v,_0x72036a['y']-v);

},Vector2['multiply']=function(_0x5526ff,_0x20a613){
return _0x20a613 instanceof Vector2?new Vector2(_0x5526ff['x']*_0x20a613['x'],_0x5526ff['y']*_0x20a613['y']):new Vector2(_0x5526ff['x']*v,_0x5526ff['y']*v);

},Vector2['divide']=function(_0x3828cb,_0x33de4b){
return _0x33de4b instanceof Vector2?new Vector2(_0x3828cb['x']/_0x33de4b['x'],_0x3828cb['y']/_0x33de4b['y']):new Vector2(_0x3828cb['x']/v,_0x3828cb['y']/v);

},Vector2['equals']=function(_0x1cd249,_0x37c3f6){
return _0x1cd249['x']==_0x37c3f6['x']&&_0x1cd249['y']==_0x37c3f6['y'];

},Vector2['dot']=function(_0x54bfab,_0x14d0a2){
return _0x54bfab['x']*_0x14d0a2['x']+_0x54bfab['y']*_0x14d0a2['y'];

},Vector2['cross']=function(_0x4d6805,_0x228c8d){
return _0x4d6805['x']*_0x228c8d['y']-_0x4d6805['y']*_0x228c8d['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x0,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x4b0,0x4b0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x4b0,0x4b0)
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
},'init':function(_0x485849){
this['domHandler']=_0x485849;
if('undefined'===typeof _0x485849)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x1b6544=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x1b6544['x'],this['mobile']['actualSize']['y']/_0x1b6544['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x2b810c=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x2b810c=_0x2b810c['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x1b6544['x']*_0x2b810c,this['mobile']['actualSize']['y']=_0x1b6544['y']*_0x2b810c,this['scaleRatioMultiplier']['x']=_0x2b810c,this['scaleRatioMultiplier']['y']=_0x2b810c;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x1b6544=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x1b6544['x'],this['desktop']['actualSize']['y']/_0x1b6544['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x2b810c=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x2b810c=_0x2b810c['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x1b6544['x']*_0x2b810c,this['desktop']['actualSize']['y']=_0x1b6544['y']*_0x2b810c,this['scaleRatioMultiplier']['x']=_0x2b810c,this['scaleRatioMultiplier']['y']=_0x2b810c);

},'resizeLayers':function(){
for(var _0x23a7a9=0x0;
_0x23a7a9<this['coreDivsToResize']['length'];
_0x23a7a9++){
var _0x44aba7=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x23a7a9]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0xf3e5d2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x3b2d80=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0xf3e5d2&&(_0xf3e5d2=0x0),0x0>_0x3b2d80&&(_0x3b2d80=0x0),ig['domHandler']['resizeOffset'](_0x44aba7,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0xf3e5d2,_0x3b2d80);
var _0x5a73c7=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x44aba7,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x5a73c7=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0xf3e5d2=Math['min'](_0x5a73c7['x'],_0x5a73c7['y']),_0x5a73c7=this['mobile']['actualResolution']['y']*_0xf3e5d2,_0x12cc81=this['mobile']['actualResolution']['x']*_0xf3e5d2,_0xf3e5d2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x5a73c7/0x2),_0x3b2d80=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x12cc81/0x2);
0x0>_0xf3e5d2&&(_0xf3e5d2=0x0),0x0>_0x3b2d80&&(_0x3b2d80=0x0),ig['domHandler']['resizeOffset'](_0x44aba7,Math['floor'](_0x5a73c7),Math['floor'](_0x12cc81),_0xf3e5d2,_0x3b2d80);

}
}
}else ig['domHandler']['resize'](_0x44aba7,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x44aba7,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0xf3e5d2=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3b2d80=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0xf3e5d2&&(_0xf3e5d2=0x0),0x0>_0x3b2d80&&(_0x3b2d80=0x0),ig['domHandler']['resizeOffset'](_0x44aba7,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0xf3e5d2,_0x3b2d80));

}for(var _0x2242f7 in this['adsToResize'])_0x23a7a9=ig['domHandler']['getElementById']('#'+_0x2242f7),_0x44aba7=ig['domHandler']['getElementById']('#'+_0x2242f7+'-Box'),_0x5a73c7=(window['innerWidth']-this['adsToResize'][_0x2242f7]['box-width'])/0x2+'px',_0xf3e5d2=(window['innerHeight']-this['adsToResize'][_0x2242f7]['box-height'])/0x2+'px',_0x23a7a9&&ig['domHandler']['css'](_0x23a7a9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x44aba7&&ig['domHandler']['css'](_0x44aba7,{
'left':_0x5a73c7,'top':_0xf3e5d2
});
_0x23a7a9=ig['domHandler']['getElementById']('#canvas'),_0x44aba7=ig['domHandler']['getOffsets'](_0x23a7a9),_0x23a7a9=_0x44aba7['left'],_0x44aba7=_0x44aba7['top'],_0x5a73c7=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2242f7 in this['dynamicClickableEntityDivs']){
_0xf3e5d2=ig['domHandler']['getElementById']('#'+_0x2242f7);
if(ig['ua']['mobile']){
var _0x12cc81=this['dynamicClickableEntityDivs'][_0x2242f7]['entity_pos_x'],_0x16c266=this['dynamicClickableEntityDivs'][_0x2242f7]['entity_pos_y'],_0x39f0da=this['dynamicClickableEntityDivs'][_0x2242f7]['width'],_0x3b2d80=this['dynamicClickableEntityDivs'][_0x2242f7]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x12cc81=Math['floor'](_0x23a7a9+_0x12cc81*this['scaleRatioMultiplier']['x'])+'px',_0x16c266=Math['floor'](_0x44aba7+_0x16c266*this['scaleRatioMultiplier']['y'])+'px',_0x39f0da=Math['floor'](_0x39f0da*this['scaleRatioMultiplier']['x'])+'px',_0x3b2d80=Math['floor'](_0x3b2d80*this['scaleRatioMultiplier']['y'])+'px'):(_0x12cc81=Math['floor'](_0x12cc81*this['sizeRatio']['x'])+'px',_0x16c266=Math['floor'](_0x16c266*this['sizeRatio']['y'])+'px',_0x39f0da=Math['floor'](_0x39f0da*this['sizeRatio']['x'])+'px',_0x3b2d80=Math['floor'](_0x3b2d80*this['sizeRatio']['y'])+'px');

}else _0x12cc81=this['dynamicClickableEntityDivs'][_0x2242f7]['entity_pos_x'],_0x16c266=this['dynamicClickableEntityDivs'][_0x2242f7]['entity_pos_y'],_0x39f0da=this['dynamicClickableEntityDivs'][_0x2242f7]['width'],_0x3b2d80=this['dynamicClickableEntityDivs'][_0x2242f7]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x12cc81=Math['floor'](_0x12cc81*this['sizeRatio']['x'])+'px',_0x16c266=Math['floor'](_0x16c266*this['sizeRatio']['y'])+'px',_0x39f0da=Math['floor'](_0x39f0da*this['sizeRatio']['x'])+'px',_0x3b2d80=Math['floor'](_0x3b2d80*this['sizeRatio']['y'])+'px'):(_0x12cc81=Math['floor'](_0x23a7a9+_0x12cc81*this['scaleRatioMultiplier']['x'])+'px',_0x16c266=Math['floor'](_0x44aba7+_0x16c266*this['scaleRatioMultiplier']['y'])+'px',_0x39f0da=Math['floor'](_0x39f0da*this['scaleRatioMultiplier']['x'])+'px',_0x3b2d80=Math['floor'](_0x3b2d80*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0xf3e5d2,{
'float':'left','position':'absolute','left':_0x12cc81,'top':_0x16c266,'width':_0x39f0da,'height':_0x3b2d80,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2242f7]['font-size']&&ig['domHandler']['css'](_0xf3e5d2,{
'font-size':this['dynamicClickableEntityDivs'][_0x2242f7]['font-size']*_0x5a73c7+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
if(ig['ua']['android']&&window['innerHeight']+0xc8<screen['availHeight'])return;
var _0x5a1158=!0x1,_0x5a1158=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0xfae3f6=this['domHandler']['getElementById']('#orientate'),_0x6af08f=this['domHandler']['getElementById']('#game');
_0x5a1158?(this['domHandler']['show'](_0xfae3f6),this['domHandler']['hide'](_0x6af08f),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x6af08f),this['domHandler']['hide'](_0xfae3f6),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x63407d in this['adsToResize']){
var _0x3a14e3=ig['domHandler']['getElementById']('#'+_0x63407d),_0x30a0c5=ig['domHandler']['getElementById']('#'+_0x63407d+'-Box'),_0x384afb=(window['innerWidth']-this['adsToResize'][_0x63407d]['box-width'])/0x2+'px',_0x1dba27=(window['innerHeight']-this['adsToResize'][_0x63407d]['box-height'])/0x2+'px';
_0x3a14e3&&ig['domHandler']['css'](_0x3a14e3,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x30a0c5&&ig['domHandler']['css'](_0x30a0c5,{
'left':_0x384afb,'top':_0x1dba27
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x226e9a){
return _0x226e9a['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x37f267){
return _0x37f267['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x56eaaa){
return _0x56eaaa['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):window['addEventListener']('resize',this['orientationHandler']['bind'](this)),document['ontouchmove']=function(_0x17e8d6){
window['scrollTo'](0x0,0x1),_0x17e8d6['preventDefault']();

},this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2dfac5=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x38487b='ontouchstart'in document['documentElement'];
if(_0x2dfac5&&_0x38487b){
var _0x35854e=_0x2dfac5=!0x1,_0x39c56b=0x0,_0x5c4b48=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2dfac5=!0x0);

}catch(_0x4e1837){

}try{
if(_0x2dfac5)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x17d2bd){

}_0x2dfac5=document['head']||document['body'],_0x38487b=document['createElement']('style'),_0x38487b['type']='text/css',_0x38487b['styleSheet']?_0x38487b['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x38487b['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x2dfac5['appendChild'](_0x38487b);
try{
addEventListener('test',null,{
get 'passive'(){
_0x35854e=!0x0;

}
});

}catch(_0x3c37f9){

}document['addEventListener']('touchstart',function(_0x4c81a7){
0x1===_0x4c81a7['touches']['length']&&(_0x39c56b=_0x4c81a7['touches'][0x0]['clientY'],_0x5c4b48=0x0===window['pageYOffset']);

},!!_0x35854e&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x15ea47){
var _0x38e530;
if(_0x38e530=_0x5c4b48){
_0x5c4b48=!0x1,_0x38e530=_0x15ea47['touches'][0x0]['clientY'];
var _0x5b59c5=_0x38e530-_0x39c56b;
_0x38e530=(_0x39c56b=_0x38e530,0x0<_0x5b59c5);

}if(_0x38e530)return _0x15ea47['preventDefault']();

},!!_0x35854e&&{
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
},'run':function(_0x361c07,_0x11b533){
if(this['apiAvailable'][_0x361c07])this['apiAvailable'][_0x361c07](_0x11b533);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x564b82){
this['debug']&&console['log']('play\x20sound\x20',_0x564b82);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x5a93af){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x5a93af?this['stayMuteFlag']=!0x0:_0x5a93af&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x10d4f5){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0x10d4f5?this['stayMuteFlag']=!0x1:_0x10d4f5&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x2073ac,_0x38c027){
this['parent'](_0x2073ac,_0x38c027);
for(var _0x589ecb in _0x2073ac)this['soundList'][_0x589ecb]=_0x589ecb,ig['music']['add'](_0x2073ac[_0x589ecb]['path']+'.*',_0x589ecb);
_0x38c027&&_0x38c027['loop']&&(ig['music']['loop']=_0x38c027['loop']);

},'play':function(_0x1d720a){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x1d720a?ig['music']['play'](_0x1d720a):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x33edf7){
console['log']('impactmusic:',_0x33edf7),ig['music']['volume']=0x0>_0x33edf7?0x0:isNaN(_0x33edf7)?0x1:0x1<_0x33edf7?0x1:_0x33edf7;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x2e788e){
this['parent'](_0x2e788e),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x1f9ea5){
this['parent'](_0x1f9ea5),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x1291f3,_0x1ae4d3){
this['parent'](_0x1291f3,_0x1ae4d3);
for(var _0xd0628d in _0x1291f3){
var _0xa7596b=new ig['Sound'](_0x1291f3[_0xd0628d]['path']+'.*');
this['soundList'][_0xd0628d]=_0xa7596b;

}
},'play':function(_0x4c7c2f){
this['stayMuteFlag']||('object'===typeof _0x4c7c2f?(console['log'](_0x4c7c2f+'\x20exists'),_0x4c7c2f['play']()):'string'===typeof _0x4c7c2f&&this['soundList'][_0x4c7c2f]['play']());

},'stop':function(_0x5bc26d){
this['parent'](_0x5bc26d),_0x5bc26d['stop']();

},'volume':function(_0x59e2c0){
ig['soundManager']['volume']=0x0>_0x59e2c0?0x0:isNaN(_0x59e2c0)?0x1:0x1<_0x59e2c0?0x1:_0x59e2c0;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x137e0b){
this['parent'](_0x137e0b),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x22fb4a){
this['parent'](_0x22fb4a),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x554c91,_0x3f98f4){
this['parent'](_0x554c91,_0x3f98f4);
for(var _0x491868 in _0x554c91){
var _0x52e539=_0x554c91[_0x491868]['path'],_0x52e539=new Howl({
'src':[_0x52e539+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x52e539+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x491868]=_0x52e539;

}
},'play':function(_0xc2a544){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xc2a544?_0xc2a544['play']():'string'===typeof _0xc2a544&&this['soundList'][_0xc2a544]['play']());

},'stop':function(_0x377e02){
this['parent'](_0x377e02),'object'===typeof _0x377e02?_0x377e02['stop']():'string'===typeof _0x377e02&&this['soundList'][_0x377e02]['stop']();

},'volume':function(_0x191602){
for(var _0x365dd5 in this['soundList']){
if(0x0>_0x191602){
this['soundList'][_0x365dd5]['volume'](0x0);
break;

}isNaN(_0x191602)?this['soundList'][_0x365dd5]['volume'](0x1):0x1<_0x191602?this['soundList'][_0x365dd5]['volume'](0x1):this['soundList'][_0x365dd5]['volume'](_0x191602);

}
},'getVolume':function(){
for(var _0x52a344 in this['soundList'])return this['soundList'][_0x52a344]['volume']();

},'mute':function(_0x2e6713){
this['parent'](_0x2e6713),Howler['mute'](!0x0);

},'unmute':function(_0x5c04cd){
this['parent'](_0x5c04cd),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x22f04f,_0x39962f){
this['parent'](_0x22f04f,_0x39962f);
for(var _0x2490f8 in _0x22f04f){
var _0x30ff27=_0x22f04f[_0x2490f8]['path'],_0x30ff27=new Howl({
'src':[_0x30ff27+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x30ff27+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x2490f8]=_0x30ff27;

}
},'play':function(_0x20b05e){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x20b05e)this['bgmPlaying']=!0x0,_0x20b05e['play']();
else{
if('string'===typeof _0x20b05e)this['bgmPlaying']=!0x0,this['soundList'][_0x20b05e]['play']();
else for(var _0x5b7caa in this['soundList']){
this['soundList'][_0x5b7caa]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0x22cc28){
this['parent'](_0x22cc28);
if(this['bgmPlaying']){
for(var _0x1bfb54 in this['soundList'])this['soundList'][_0x1bfb54]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x37f2d3){
console['log']('howler',_0x37f2d3);
for(var _0x8688b7 in this['soundList']){
if(0x0>_0x37f2d3){
this['soundList'][_0x8688b7]['volume'](0x0);
break;

}isNaN(_0x37f2d3)?this['soundList'][_0x8688b7]['volume'](0x1):0x1<_0x37f2d3?this['soundList'][_0x8688b7]['volume'](0x1):this['soundList'][_0x8688b7]['volume'](_0x37f2d3);

}
},'getVolume':function(){
for(var _0x2c646f in this['soundList'])return this['soundList'][_0x2c646f]['volume']();

},'mute':function(_0x25eb4d){
this['parent'](_0x25eb4d),Howler['mute'](!0x0);

},'unmute':function(_0x3d7bcf){
this['parent'](_0x3d7bcf),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x1c9cf8,_0x505d07){
this['parent'](_0x1c9cf8,_0x505d07);
for(var _0x57ca73 in _0x1c9cf8){
this['soundList'][_0x57ca73]=_0x57ca73;
var _0x469b82=_0x1c9cf8[_0x57ca73]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x469b82+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x469b82+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x1c9cf8[_0x57ca73]['startMp3'],'end':_0x1c9cf8[_0x57ca73]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x113306){
console['log']('jukebox:',_0x113306),0x0>=_0x113306?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x113306)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x113306?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x113306);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x597871){
this['parent'](_0x597871),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x1dab53){
this['parent'](_0x1dab53),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x102c9b){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x2c0e66){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x248811){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x102c9b));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x102c9b,this['initWebAudio'](_0x102c9b));

},'initWebAudio':function(_0x4a1025){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x440c8c='start',_0x30a8ee='stop',_0x4eece7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x4eece7['start']&&(_0x440c8c='noteOn'),this['webaudio']['compatibility']['start']=_0x440c8c,'function'!==typeof _0x4eece7['stop']&&(_0x30a8ee='noteOff'),this['webaudio']['compatibility']['stop']=_0x30a8ee;
for(var _0x5306f2 in _0x4a1025){
this['soundList'][_0x5306f2]=_0x5306f2;
var _0x30a8ee=_0x4a1025[_0x5306f2]['path'],_0x440c8c=_0x30a8ee+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x452564=_0x30a8ee+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x452564=_0x440c8c):(_0x30a8ee=navigator['userAgent']['toLowerCase'](),-0x1!=_0x30a8ee['indexOf']('safari')&&-0x1>=_0x30a8ee['indexOf']('chrome')&&(_0x452564=_0x440c8c),_0x30a8ee['indexOf']('win64')&&(_0x452564=_0x440c8c));
var _0x277ea5=new XMLHttpRequest();
_0x277ea5['open']('GET',_0x452564,!0x0),_0x277ea5['responseType']='arraybuffer',_0x277ea5['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x277ea5['response'],function(_0x55a52f){
this['webaudio']['buffer']=_0x55a52f,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x452564+'\x22.');

});

}['bind'](this),_0x277ea5['send']();
if(0x4==_0x277ea5['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x431b2e){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x4a1025));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x5c43ab=function(){
var _0x4e72e6=webaudio['context'],_0x2a6773=_0x4e72e6['createBuffer'](0x1,0x1,0x5622),_0x1ae905=_0x4e72e6['createBufferSource']();
_0x1ae905['buffer']=_0x2a6773,_0x1ae905['connect'](_0x4e72e6['destination']),'undefined'===typeof _0x1ae905['start']?_0x1ae905['noteOn'](0x0):_0x1ae905['start'](0x0),setTimeout(function(){
(_0x1ae905['playbackState']===_0x1ae905['PLAYING_STATE']||_0x1ae905['playbackState']===_0x1ae905['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x5c43ab,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x5c43ab,!0x1);

}
},'initHTML5Audio':function(_0x47288a){
if(this['useHTML5Audio']&&this['audio']){
var _0x114cc0=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x114cc0['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x114cc0['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x114cc0['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x114cc0['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x114cc0['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x114cc0['canPlayType']('audio/x-m4a;
')||_0x114cc0['canPlayType']('audio/m4a;
')||_0x114cc0['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x114cc0['canPlayType']('audio/x-mp4;
')||_0x114cc0['canPlayType']('audio/mp4;
')||_0x114cc0['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x114cc0['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0xe462b5 in _0x47288a){
this['soundList'][_0xe462b5]=_0xe462b5;
var _0x33a1dd=_0x47288a[_0xe462b5]['path'],_0x114cc0=_0x33a1dd+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x33a1dd=_0x33a1dd+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x55b393=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x55b393=_0x114cc0:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x55b393=_0x33a1dd);
if(_0x55b393){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x55b393=_0x33a1dd):(_0x47288a=navigator['userAgent']['toLowerCase'](),-0x1!=_0x47288a['indexOf']('safari')&&-0x1>=_0x47288a['indexOf']('chrome')&&(_0x55b393=_0x33a1dd)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x55b393,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x55b393,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x2b63d8=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x2b63d8,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x2b63d8,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x49e318,_0x5cdd4f){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x5cdd4f&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x192a26='start',_0xc2a7c='stop',_0x399422=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x399422['start']&&(_0x192a26='noteOn'),this['webaudio']['compatibility']['start']=_0x192a26,'function'!==typeof _0x399422['stop']&&(_0xc2a7c='noteOff'),this['webaudio']['compatibility']['stop']=_0xc2a7c,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x3a39d8){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x49e318||isNaN(_0x49e318))_0x49e318=0x0,this['pausedTime']&&(_0x49e318=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x49e318,this['webaudio']['buffer']['duration']-_0x49e318),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x49e318));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x49e318);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x53617d=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x49e318)&&(_0x49e318=0x0,this['pausedTime']&&(_0x49e318=this['pausedTime'])),_0x192a26=this['_duration']-_0x49e318,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1b028a=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x1b028a;

}this['play']();

}['bind'](this),0x3e8*_0x192a26+this['playDelay']),0x4===_0x53617d['readyState']||!_0x53617d['readyState']&&navigator['isCocoonJS'])_0x53617d['readyState']=0x4,_0x53617d['currentTime']=_0x49e318,_0x53617d['muted']=this['muteFlag']||_0x53617d['muted'],_0x53617d['volume']=this['_volume'],setTimeout(function(){
_0x53617d['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x52fbcb=function(){
typeof('function'==this['play'])&&(this['play'](),_0x53617d['removeEventListener']('canplaythrough',_0x52fbcb,!0x1));

}['bind'](this);
_0x53617d['addEventListener']('canplaythrough',_0x52fbcb,!0x1);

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
var _0x2bcd9e=this['audio'];
0x4==_0x2bcd9e['readyState']&&(this['pausedTime']=_0x2bcd9e['currentTime'],_0x2bcd9e['currentTime']=0x0,_0x2bcd9e['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0xfa3b1d){
if(isNaN(_0xfa3b1d)||null==_0xfa3b1d)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xfa3b1d,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x5c76e4){
this['parent'](_0x5c76e4),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3d7e82){
this['parent'](_0x3d7e82),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'clickButton':{
'path':'media/audio/button'
},'popup':{
'path':'media/audio/popup'
},'select':{
'path':'media/audio/select'
},'merge':{
'path':'media/audio/merge'
},'win':{
'path':'media/audio/win'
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

},'muteSFX':function(_0x3f96e4){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3f96e4);

},'muteBGM':function(_0x5e401a){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5e401a);

},'unmuteSFX':function(_0x19023a){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x19023a);

},'unmuteBGM':function(_0x65f04b){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x65f04b);

},'muteAll':function(_0xf87557){
this['muteSFX'](_0xf87557),this['muteBGM'](_0xf87557);

},'unmuteAll':function(_0xe1f9ec){
this['unlockWebAudio'](),this['unmuteSFX'](_0xe1f9ec),this['unmuteBGM'](_0xe1f9ec);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x4da18c;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x1f08ee=this['bgmPlayer']['jukeboxPlayer'];
if(_0x1f08ee){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4da18c=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x2d696c=0.1;
ig['ua']['mobile']&&(_0x2d696c=0.115,ig['ua']['android']&&(_0x2d696c=0.45,_0x4da18c&&(_0x2d696c=0.3))),_0x1f08ee['settings']['spritemap']['music']&&(_0x4da18c=_0x1f08ee['settings']['spritemap']['music']['end']-_0x2d696c,_0x1f08ee['getCurrentTime']()>=_0x4da18c&&(_0x4da18c=_0x1f08ee['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x1f08ee['play'](_0x4da18c,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2d696c)):_0x1f08ee['setCurrentTime'](_0x4da18c)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4da18c=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x2d696c=0.1,ig['ua']['mobile']&&(_0x2d696c=0.115,ig['ua']['android']&&(_0x2d696c=0.45,_0x4da18c&&(_0x2d696c=0.3))),_0x1f08ee=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x1f08ee=0.05),ig['music']['currentTrack']&&(_0x4da18c=ig['music']['currentTrack']['duration']-_0x2d696c,ig['music']['currentTrack']['currentTime']>=_0x4da18c&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x1f08ee,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x2d696c)):ig['music']['currentTrack']['currentTime']=_0x1f08ee)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.0.2','config':{
'allowResumeWithoutFocus':{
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
ig['game']&&ig['game']['pauseGame'](),ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
ig['game']&&ig['game']['resumeGame'](),ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix'](),this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']),this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']),this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']),this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('blur',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0),window['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focus',this['onChange']['bind'](this),!0x0),document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0),window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x1b44b5=null;
return this['browserPrefixes']['forEach'](function(_0x2dba16){
if(this['getHiddenPropertyName'](_0x2dba16)in document)return _0x1b44b5=_0x2dba16;

}['bind'](this)),_0x1b44b5;

},'getHiddenPropertyName':function(_0x4f3b13){
return _0x4f3b13?_0x4f3b13+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x21b9aa){
return(_0x21b9aa?_0x21b9aa:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x2406ae){
return _0x2406ae?_0x2406ae+'VisibilityState':'visibilityState';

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

},'focus':function(_0x1105bd){
window['focus']&&_0x1105bd&&window['focus']();

},'handleDelayedEvent':function(_0x373f0f){
if(!this['hasView']()||'pause'===_0x373f0f['type']||'pageHide'===_0x373f0f['type']||'blur'===_0x373f0f['type']||'focusout'===_0x373f0f['type']){
if('blur'===_0x373f0f['type']||'focusout'===_0x373f0f['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x373f0f);

}if('focus'===_0x373f0f['type']||'focusin'===_0x373f0f['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x373f0f);

},'startDelayedEventHandler':function(_0xa627b2){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x408dc9){
this['handleDelayedEvent'](_0x408dc9);

}['bind'](this,_0xa627b2),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xa627b2):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0xd68749){
this['handleDelayedEvent'](_0xd68749);

}['bind'](this,_0xa627b2),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0xa627b2):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x5a0f29){
this['handleDelayedEvent'](_0x5a0f29);

}['bind'](this,_0xa627b2),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0xa627b2);

},'onChange':function(_0xb64563){
this['startDelayedEventHandler'](_0xb64563);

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

},'isSet':function(_0x3b5c5b){
return null!==this['get'](_0x3b5c5b);

},'initUnset':function(_0x44409a,_0x3a41ea){
null===this['get'](_0x44409a)&&this['set'](_0x44409a,_0x3a41ea);

},'get':function(_0x33413c){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x33413c));

}catch(_0x1dc81f){
return window['localStorage']['getItem'](_0x33413c);

}
},'getInt':function(_0x4db78d){
return~~this['get'](_0x4db78d);

},'getFloat':function(_0x4e4967){
return parseFloat(this['get'](_0x4e4967));

},'getBool':function(_0x3b3591){
return!!this['get'](_0x3b3591);

},'key':function(_0x437f51){
return this['isCapable']()?window['localStorage']['key'](_0x437f51):null;

},'set':function(_0x40ce45,_0x182958){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x40ce45,JSON['stringify'](_0x182958));

}catch(_0x5d8fd8){
console['log'](_0x5d8fd8);

}
},'setHighest':function(_0x3b1c86,_0x31216d){
_0x31216d>this['getFloat'](_0x3b1c86)&&this['set'](_0x3b1c86,_0x31216d);

},'remove':function(_0x56aa05){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x56aa05);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x1f4526 in this['bindings']){
this[_0x1f4526]=_0x1f4526;
for(var _0x58127a=0x0;
_0x58127a<this['bindings'][_0x1f4526]['length'];
_0x58127a++)ig['input']['bind'](this['bindings'][_0x1f4526][_0x58127a],_0x1f4526);

}
},'getPos':function(){
return this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x3a21b4 in this['bindings']){
this[_0x3a21b4]=_0x3a21b4;
for(var _0x4470a9=0x0;
_0x4470a9<this['bindings'][_0x3a21b4]['length'];
_0x4470a9++)ig['input']['bind'](this['bindings'][_0x3a21b4][_0x4470a9],_0x3a21b4);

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
var _0x2f2d89=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2f2d89&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x2f2d89;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x51527a){
return'object'==typeof _0x51527a?_0x51527a['pressed']:0x1==_0x51527a;

},'buttonDown':function(_0x5b9636){
if(_0x5b9636=this['bindings'][_0x5b9636])this['states'][_0x5b9636]=!0x0,this['downLocks'][_0x5b9636]||(this['presses'][_0x5b9636]=!0x0,this['downLocks'][_0x5b9636]=!0x0);

},'buttonUp':function(_0x1cc7a7){
if((_0x1cc7a7=this['bindings'][_0x1cc7a7])&&this['downLocks'][_0x1cc7a7]&&!this['upLocks'][_0x1cc7a7])this['states'][_0x1cc7a7]=!0x1,this['releases'][_0x1cc7a7]=!0x0,this['upLocks'][_0x1cc7a7]=!0x0;

},'clearPressed':function(){
for(var _0x574b13 in this['releases'])this['states'][_0x574b13]=!0x1,this['downLocks'][_0x574b13]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x57059f,_0x3fef4c){
this['bindings'][_0x57059f]=_0x3fef4c;

},'unbind':function(_0x2bc7c5){
this['releases'][this['bindings'][_0x2bc7c5]]=!0x0,this['bindings'][_0x2bc7c5]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x45a832){
return this['states'][_0x45a832];

},'pressed':function(_0x512b64){
return this['presses'][_0x512b64];

},'released':function(_0x539bef){
return this['releases'][_0x539bef];

},'clamp':function(_0x5eeb94,_0x4b9b0c,_0x1a7e92){
return _0x5eeb94<_0x4b9b0c?_0x4b9b0c:_0x5eeb94>_0x1a7e92?_0x1a7e92:_0x5eeb94;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0xa9d45b in this['bindings']){
for(var _0xd53221=!0x1,_0x551cb1=0x0;
_0x551cb1<this['list']['length'];
_0x551cb1++){
var _0x65ac8a=this['list'][_0x551cb1];
if(_0x65ac8a&&_0x65ac8a['buttons']&&this['buttonPressed'](_0x65ac8a['buttons'][_0xa9d45b])){
_0xd53221=!0x0;
break;

}
}_0xd53221?this['buttonDown'](_0xa9d45b):this['buttonUp'](_0xa9d45b);

}for(_0x551cb1=0x0;
_0x551cb1<this['list']['length'];
_0x551cb1++)if((_0x65ac8a=this['list'][_0x551cb1])&&_0x65ac8a['axes']){
_0xa9d45b=_0x65ac8a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0xd53221=_0x65ac8a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x54e6ea=_0x65ac8a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x65ac8a=_0x65ac8a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0xa9d45b)?0x0:_0xa9d45b,this['leftStick']['y']+=isNaN(_0xd53221)?0x0:_0xd53221,this['rightStick']['x']+=isNaN(_0x54e6ea)?0x0:_0x54e6ea,this['rightStick']['y']+=isNaN(_0x65ac8a)?0x0:_0x65ac8a;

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
for(var _0x4e73c1 in this['bindings'])for(var _0x26d839=0x0;
_0x26d839<this['bindings'][_0x4e73c1]['length'];
_0x26d839++)ig['gamepadInput']['bind'](this['bindings'][_0x4e73c1][_0x26d839],_0x4e73c1);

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
for(var _0x2a0c67=[],_0x1b6138=0x0;
_0x1b6138<ig['multitouchInput']['touches']['length'];
_0x1b6138++){
var _0x20cc82=ig['multitouchInput']['touches'][_0x1b6138];
_0x2a0c67['push']({
'x':_0x20cc82['x'],'y':_0x20cc82['y']
});

}return _0x2a0c67;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4e35c6){
if(ig['ua']['touchDevice']){
var _0x249a0a=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x52ca7c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x249a0a=ig['system']['scale']*(_0x249a0a/ ig['system']['realWidth']),_0x52ca7c=ig['system']['scale']*(_0x52ca7c/ ig['system']['realHeight']);
if(_0x4e35c6['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4e35c6['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x51079c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x51079c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3491ae=0x0;
_0x3491ae<_0x4e35c6['touches']['length'];
_0x3491ae++){
var _0x3bad11=_0x4e35c6['touches'][_0x3491ae];
_0x3bad11&&this['touches']['push']({
'x':(_0x3bad11['clientX']-_0x51079c['left'])/_0x249a0a,'y':(_0x3bad11['clientY']-_0x51079c['top'])/_0x52ca7c
});

}
}else this['windowMove'](_0x4e35c6);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4673d2){

}
},'touchdown':function(_0x3760c2){
var _0x223106=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xf24efb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x223106=ig['system']['scale']*(_0x223106/ ig['system']['realWidth']),_0xf24efb=ig['system']['scale']*(_0xf24efb/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x3760c2);
else{
if(ig['ua']['touchDevice']&&_0x3760c2['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x3760c2['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x7b59d6={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x7b59d6=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5355ad=0x0;
_0x5355ad<_0x3760c2['touches']['length'];
_0x5355ad++){
var _0x2144ca=_0x3760c2['touches'][_0x5355ad];
_0x2144ca&&this['touches']['push']({
'x':(_0x2144ca['clientX']-_0x7b59d6['left'])/_0x223106,'y':(_0x2144ca['clientY']-_0x7b59d6['top'])/_0xf24efb
});

}
}
}
},'touchup':function(_0x43efce){
var _0x36ebe1=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x36ebe1=ig['system']['scale']*(_0x36ebe1/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x43efce);
else{
this['lastEventUp']=_0x43efce;
var _0x44327c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x44327c=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x43efce=(_0x43efce['changedTouches'][0x0]['clientX']-_0x44327c['left'])/_0x36ebe1;
for(_0x36ebe1=0x0;
_0x36ebe1<this['touches']['length'];
_0x36ebe1++)this['touches'][_0x36ebe1]['x']>=_0x43efce-0x28&&this['touches'][_0x36ebe1]['x']<=_0x43efce+0x28&&this['touches']['splice'](_0x36ebe1,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2c949c){

}
},'windowKeyDown':function(_0x8b6995){
var _0x12ca9d=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x8731f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x12ca9d=ig['system']['scale']*(_0x12ca9d/ ig['system']['realWidth']),_0x8731f=ig['system']['scale']*(_0x8731f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x170f73={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x170f73=ig['system']['canvas']['getBoundingClientRect']()),_0x8b6995=_0x8b6995['changedTouches']?_0x8b6995['changedTouches']:[_0x8b6995];
for(var _0x6f64a4=0x0;
_0x6f64a4<_0x8b6995['length'];
++_0x6f64a4){
for(var _0x1f1ec7=_0x8b6995[_0x6f64a4],_0x2492c4='undefined'!=typeof _0x1f1ec7['identifier']?_0x1f1ec7['identifier']:'undefined'!=typeof _0x1f1ec7['pointerId']?_0x1f1ec7['pointerId']:0x1,_0x1f4058=(_0x1f1ec7['clientX']-_0x170f73['left'])/_0x12ca9d,_0x1f1ec7=(_0x1f1ec7['clientY']-_0x170f73['top'])/_0x8731f,_0x36f853=0x0;
_0x36f853<this['touches']['length'];
++_0x36f853)this['touches'][_0x36f853]['identifier']==_0x2492c4&&this['touches']['splice'](_0x36f853,0x1);
this['touches']['push']({
'x':_0x1f4058,'y':_0x1f1ec7,'identifier':_0x2492c4
});

}for(_0x12ca9d=0x0;
_0x12ca9d<this['touches']['length'];
_0x12ca9d++);

}
},'windowKeyUp':function(_0x39149d){
_0x39149d='undefined'!=typeof _0x39149d['identifier']?_0x39149d['identifier']:'undefined'!=typeof _0x39149d['pointerId']?_0x39149d['pointerId']:0x1;
for(var _0x33e448=0x0;
_0x33e448<this['touches']['length'];
++_0x33e448)this['touches'][_0x33e448]['identifier']==_0x39149d&&this['touches']['splice'](_0x33e448,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3ec2f0){

}
},'windowMove':function(_0x4ee799){
var _0x308c14=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x30b6fb=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x308c14=ig['system']['scale']*(_0x308c14/ ig['system']['realWidth']),_0x30b6fb=ig['system']['scale']*(_0x30b6fb/ ig['system']['realHeight']),_0x5acc5e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5acc5e=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x30c6c7='undefined'!=typeof _0x4ee799['identifier']?_0x4ee799['identifier']:'undefined'!=typeof _0x4ee799['pointerId']?_0x4ee799['pointerId']:0x1,_0xfc3d81=0x0;
_0xfc3d81<this['touches']['length'];
++_0xfc3d81)if(this['touches'][_0xfc3d81]['identifier']==_0x30c6c7){
var _0x2367d2=(_0x4ee799['clientY']-_0x5acc5e['top'])/_0x30b6fb;
this['touches'][_0xfc3d81]['x']=(_0x4ee799['clientX']-_0x5acc5e['left'])/_0x308c14,this['touches'][_0xfc3d81]['y']=_0x2367d2;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x291306){

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x42bc46,_0x248e28){
null===this['get'](_0x42bc46)&&this['set'](_0x42bc46,_0x248e28);

},'set':function(_0x51092f,_0x3b3205){
this['tempData'][_0x51092f]=JSON['stringify'](_0x3b3205);

},'setHighest':function(_0xaffb8b,_0x122837){
_0x122837>this['getFloat'](_0xaffb8b)&&this['set'](_0xaffb8b,_0x122837);

},'get':function(_0x4f25e3){
return'undefined'==typeof this['tempData'][_0x4f25e3]?null:JSON['parse'](this['tempData'][_0x4f25e3]);

},'getInt':function(_0xdadd18){
return~~this['get'](_0xdadd18);

},'getFloat':function(_0x2c5ba2){
return parseFloat(this['get'](_0x2c5ba2));

},'getBool':function(_0x32e4da){
return!!this['get'](_0x32e4da);

},'isSet':function(_0x45fd09){
return null!==this['get'](_0x45fd09);

},'remove':function(_0x481a3b){
delete this['tempData'][_0x481a3b];

},'clear':function(){
this['tempData']={

};

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput'](),ig['gamepadInput']=new ig['GamepadInput'](),this['unbindAll'](),this['initStorage'](),this['initMouse'](),this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll'](),ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x1e310a){
console['log']('using\x20fake\x20storage'),this['storage']=new ig['FakeStorage']();

}finally{
window['localStorage']['removeItem']('test');

}
},'initMouse':function(){
this['mouse']=new Mouse();

},'initKeyboard':function(){
this['keyboard']=new Keyboard();

},'initMultitouch':function(){
this['multitouch']=new Multitouch();

},'initGamepad':function(){
this['gamepad']=new Gamepad();

},'press':function(_0x533ada){
return ig['input']['pressed'](_0x533ada)||this['gamepad']&&this['gamepad']['press'](_0x533ada)?!0x0:!0x1;

},'held':function(_0x357716){
return ig['input']['state'](_0x357716)||this['gamepad']&&this['gamepad']['state'](_0x357716)?!0x0:!0x1;

},'release':function(_0x32130e){
return ig['input']['released'](_0x32130e)||this['gamepad']&&this['gamepad']['released'](_0x32130e)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x1c21cf,_0xdfbfce,_0x120674,_0x1bfa8a,_0x5ca93d){
return _0x1c21cf['x']>_0xdfbfce+_0x1bfa8a||_0x1c21cf['x']<_0xdfbfce||_0x1c21cf['y']>_0x120674+_0x5ca93d||_0x1c21cf['y']<_0x120674?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2da259){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x196ccd){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x196ccd);

},'storageGet':function(_0xedfac2){
return!this['localStorageSupport']?null:this['storage']['get'](_0xedfac2);

},'storageSet':function(_0x4d12b6,_0x4646f2){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x4d12b6,_0x4646f2);

},'assert':function(_0xd5f416,_0x1be803,_0x1d98ac){
if(_0x1be803!==_0x1d98ac)throw'actualValue:'+_0x1be803+'\x20not\x20equal\x20to\x20testValue:'+_0x1d98ac+'\x20at\x20'+_0xd5f416;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game',ig['Game']['prototype']['version']='1.0.0',ig['Game']['prototype']['sessionData']={

},ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'soundSortTheTrash':0.5,'music':0.5,'level':0x1,'score':0x0,'sound':!0x0,'showInstruction':!0x0
};

},ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

},ig['Game']['prototype']['loadAll']=function(){
var _0x125f93=this['storage']['get'](this['storageName']);
if(null===_0x125f93||'undefined'===typeof _0x125f93)_0x125f93=this['initData']();
for(var _0x3903b7 in _0x125f93)this['sessionData'][_0x3903b7]=_0x125f93[_0x3903b7];
this['storage']['set'](this['storageName'],_0x125f93);

},ig['Game']['prototype']['saveAll']=function(){
var _0x236516=this['storage']['get'](this['storageName']),_0x225003;
for(_0x225003 in _0x236516)_0x236516[_0x225003]=this['sessionData'][_0x225003];
this['storage']['set'](this['storageName'],_0x236516);

},ig['Game']['prototype']['load']=function(_0x3a604b){
return this['storage']['get'](this['storageName'])[_0x3a604b];

},ig['Game']['prototype']['save']=function(_0x1fa9f0,_0x3a9657){
var _0x38bb4=this['storage']['get'](this['storageName']);
_0x38bb4[_0x1fa9f0]=_0x3a9657,this['storage']['set'](this['storageName'],_0x38bb4);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background.png'),'sizeBg':{
'x':0x4b0,'y':0x4b0
},'splashDesktop':new ig['Image']('media/graphics/sprites/title/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/title/title.png'),'frameIm':new ig['Image']('media/graphics/sprites/background2.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading-bar0.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading-bar1.png'),'loadingBarSize':{
'x':0x190,'y':0x64
},'loadingImageSize':{
'x':0x190,'y':0x64
},'ITEM_LEVEL1':{
'0':new ig['Image']('media/graphics/sprites/items/level1/cheese.png'),0x1:new ig['Image']('media/graphics/sprites/items/level1/onion.png'),0x2:new ig['Image']('media/graphics/sprites/items/level1/red_cabbage.png'),0x3:new ig['Image']('media/graphics/sprites/items/level1/spinach.png'),0x4:new ig['Image']('media/graphics/sprites/items/level1/tomato.png'),0x5:new ig['Image']('media/graphics/sprites/items/level1/avocado.png'),0x6:new ig['Image']('media/graphics/sprites/items/level1/beef.png'),0x7:new ig['Image']('media/graphics/sprites/items/level1/bell-pepper.png'),0x8:new ig['Image']('media/graphics/sprites/items/level1/black-olive.png'),0x9:new ig['Image']('media/graphics/sprites/items/level1/broccoli.png'),0xa:new ig['Image']('media/graphics/sprites/items/level1/carrot.png'),0xb:new ig['Image']('media/graphics/sprites/items/level1/cucumber.png'),0xc:new ig['Image']('media/graphics/sprites/items/level1/egg.png'),0xd:new ig['Image']('media/graphics/sprites/items/level1/egg-plant.png'),0xe:new ig['Image']('media/graphics/sprites/items/level1/mozzarella.png'),0xf:new ig['Image']('media/graphics/sprites/items/level1/mushroom.png'),0x10:new ig['Image']('media/graphics/sprites/items/level1/pasta.png'),0x11:new ig['Image']('media/graphics/sprites/items/level1/salmon.png'),0x12:new ig['Image']('media/graphics/sprites/items/level1/tofu.png'),0x13:new ig['Image']('media/graphics/sprites/items/level1/walnut.png'),0x14:new ig['Image']('media/graphics/sprites/items/level1/arugula.png'),0x15:new ig['Image']('media/graphics/sprites/items/level1/lettuce.png')
},'ITEM_LEVEL2':{
'0':new ig['Image']('media/graphics/sprites/items/level2/cheese.png'),0x1:new ig['Image']('media/graphics/sprites/items/level2/onion.png'),0x2:new ig['Image']('media/graphics/sprites/items/level2/red_cabbage.png'),0x3:new ig['Image']('media/graphics/sprites/items/level2/spinach.png'),0x4:new ig['Image']('media/graphics/sprites/items/level2/tomato.png'),0x5:new ig['Image']('media/graphics/sprites/items/level2/avocado.png'),0x6:new ig['Image']('media/graphics/sprites/items/level2/beef.png'),0x7:new ig['Image']('media/graphics/sprites/items/level2/bell-pepper.png'),0x8:new ig['Image']('media/graphics/sprites/items/level2/black-olive.png'),0x9:new ig['Image']('media/graphics/sprites/items/level2/broccoli.png'),0xa:new ig['Image']('media/graphics/sprites/items/level2/carrot.png'),0xb:new ig['Image']('media/graphics/sprites/items/level2/cucumber.png'),0xc:new ig['Image']('media/graphics/sprites/items/level2/egg.png'),0xd:new ig['Image']('media/graphics/sprites/items/level2/egg-plant.png'),0xe:new ig['Image']('media/graphics/sprites/items/level2/mozzarella.png'),0xf:new ig['Image']('media/graphics/sprites/items/level2/mushroom.png'),0x10:new ig['Image']('media/graphics/sprites/items/level2/pasta.png'),0x11:new ig['Image']('media/graphics/sprites/items/level2/salmon.png'),0x12:new ig['Image']('media/graphics/sprites/items/level2/tofu.png'),0x13:new ig['Image']('media/graphics/sprites/items/level2/walnut.png'),0x14:new ig['Image']('media/graphics/sprites/items/level2/arugula.png'),0x15:new ig['Image']('media/graphics/sprites/items/level2/lettuce.png')
},'init':function(_0x38ad11,_0x526388){
this['parent'](_0x38ad11,_0x526388),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0xfc7cc3){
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
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x178e21){
console['log'](_0x178e21);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0xfc7cc3&&_0xfc7cc3();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0xf,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#433233',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x5a4252=ig['responsive']['toAnchor'](0x0,0x0,'center-middle');
this['scaleX']=ig['system']['width']/this['sizeBg']['x'],this['scaleY']=ig['system']['height']/this['sizeBg']['y'],this['frameIm']['draw'](_0x5a4252['x']-this['sizeBg']['x']/0x2,_0x5a4252['y']-this['sizeBg']['x']/0x2),ig['ua']['mobile']?(this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-0x15e),ig['responsive']['drawScaledImage'](this['loadingFrameImage'],ig['system']['width']/0x2-this['loadingFrameImage']['width']/0x2,0.75*ig['system']['height'],0x1,0x1,0x0,0x0),ig['responsive']['drawScaledImage'](this['loadingBarImage'],ig['system']['width']/0x2-this['loadingBarImage']['width']/0x2,0.75*ig['system']['height']-0.7,this['_drawStatus'],0x1,0x0,0x0)):(this['splashDesktop']['draw'](ig['system']['width']/0x2-this['splashDesktop']['width']/0x2,ig['system']['height']/0x2-0x15e),ig['responsive']['drawScaledImage'](this['loadingFrameImage'],ig['system']['width']/0x2-this['loadingFrameImage']['width']/0x2,0.75*ig['system']['height'],0x1,0x1,0x0,0x0),ig['responsive']['drawScaledImage'](this['loadingBarImage'],ig['system']['width']/0x2-this['loadingBarImage']['width']/0x2,0.75*ig['system']['height'],this['_drawStatus'],0x1,0x0,0x0)),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x475cb6=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x475cb6['save'](),_0x475cb6['textBaseline']='bottom',_0x475cb6['textAlign']='left',_0x475cb6['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x475cb6['fillStyle']=fillStyle||'#ffffff',_0x475cb6['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x475cb6['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x6ef150){
for(var _0x1712b1=0x0;
_0x1712b1<this['length'];
++_0x1712b1)if(this[_0x1712b1]===_0x6ef150)return _0x1712b1;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x5d7307=[],_0x17ab7d=0x0;
_0x17ab7d<this['tweens']['length'];
_0x17ab7d++)this['tweens'][_0x17ab7d]['update'](),this['tweens'][_0x17ab7d]['complete']||_0x5d7307['push'](this['tweens'][_0x17ab7d]);
this['tweens']=_0x5d7307;

}
},ig['Entity']['prototype']['tween']=function(_0x5576f6,_0x47d016,_0x34bd86){
return _0x5576f6=new ig['Tween'](this,_0x5576f6,_0x47d016,_0x34bd86),this['tweens']['push'](_0x5576f6),_0x5576f6;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x5bc759=0x0;
_0x5bc759<this['tweens']['length'];
_0x5bc759++)this['tweens'][_0x5bc759]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x1d5bc8=0x0;
_0x1d5bc8<this['tweens']['length'];
_0x1d5bc8++)this['tweens'][_0x1d5bc8]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x543fb6){
for(var _0x176952=0x0;
_0x176952<this['tweens']['length'];
_0x176952++)this['tweens'][_0x176952]['stop'](_0x543fb6);

},ig['Tween']=function(_0x1665ef,_0x17b2ca,_0x2f5235,_0x3288af){
var _0x5d9067={

},_0x96226b={

},_0xed90e5={

},_0x58e5ea=0x0,_0x2c6370=!0x1,_0x2b4444=!0x1,_0x431607=!0x1;
this['duration']=_0x2f5235,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=this['onUpdate']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3288af),this['loopNum']=this['loopCount'],this['chain']=function(_0x143022){
_0x431607=_0x143022;

},this['initEnd']=function(_0xe0790b,_0x464266,_0x3d58d6){
if('object'!==typeof _0x464266[_0xe0790b])_0x3d58d6[_0xe0790b]=_0x464266[_0xe0790b];
else{
for(subprop in _0x464266[_0xe0790b])_0x3d58d6[_0xe0790b]||(_0x3d58d6[_0xe0790b]={

}),this['initEnd'](subprop,_0x464266[_0xe0790b],_0x3d58d6[_0xe0790b]);

}
},this['initStart']=function(_0x1fb24a,_0x1c6bae,_0x1e5944,_0x5ab656){
if('object'!==typeof _0x1e5944[_0x1fb24a])'undefined'!==typeof _0x1c6bae[_0x1fb24a]&&(_0x5ab656[_0x1fb24a]=_0x1e5944[_0x1fb24a]);
else{
for(subprop in _0x1e5944[_0x1fb24a])_0x5ab656[_0x1fb24a]||(_0x5ab656[_0x1fb24a]={

}),'undefined'!==typeof _0x1c6bae[_0x1fb24a]&&this['initStart'](subprop,_0x1c6bae[_0x1fb24a],_0x1e5944[_0x1fb24a],_0x5ab656[_0x1fb24a]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0x58e5ea=0x0,-0x1==_0x1665ef['tweens']['indexOf'](this)&&_0x1665ef['tweens']['push'](this),_0x2b4444=!0x0,_0x2c6370=new ig['Timer']();
for(var _0x4e1ae4 in _0x17b2ca)this['initEnd'](_0x4e1ae4,_0x17b2ca,_0x96226b);
for(_0x4e1ae4 in _0x96226b)this['initStart'](_0x4e1ae4,_0x96226b,_0x1665ef,_0x5d9067),this['initDelta'](_0x4e1ae4,_0xed90e5,_0x1665ef,_0x96226b);

},this['initDelta']=function(_0x48e613,_0x39c49a,_0x2a2428,_0x2c6dcf){
if('object'!==typeof _0x2c6dcf[_0x48e613])_0x39c49a[_0x48e613]=_0x2c6dcf[_0x48e613]-_0x2a2428[_0x48e613];
else{
for(subprop in _0x2c6dcf[_0x48e613])_0x39c49a[_0x48e613]||(_0x39c49a[_0x48e613]={

}),this['initDelta'](subprop,_0x39c49a[_0x48e613],_0x2a2428[_0x48e613],_0x2c6dcf[_0x48e613]);

}
},this['propUpdate']=function(_0x2cc773,_0x30f0cc,_0xc473b0,_0x18bba7,_0x4ce295){
if('object'!==typeof _0xc473b0[_0x2cc773])_0x30f0cc[_0x2cc773]='undefined'!=typeof _0xc473b0[_0x2cc773]?_0xc473b0[_0x2cc773]+_0x18bba7[_0x2cc773]*_0x4ce295:_0x30f0cc[_0x2cc773];
else{
for(subprop in _0xc473b0[_0x2cc773])this['propUpdate'](subprop,_0x30f0cc[_0x2cc773],_0xc473b0[_0x2cc773],_0x18bba7[_0x2cc773],_0x4ce295);

}
},this['propSet']=function(_0x5c0c9b,_0x5e30b7,_0xbf7a75){
if('object'!==typeof _0x5e30b7[_0x5c0c9b])_0xbf7a75[_0x5c0c9b]=_0x5e30b7[_0x5c0c9b];
else{
for(subprop in _0x5e30b7[_0x5c0c9b])_0xbf7a75[_0x5c0c9b]||(_0xbf7a75[_0x5c0c9b]={

}),this['propSet'](subprop,_0x5e30b7[_0x5c0c9b],_0xbf7a75[_0x5c0c9b]);

}
},this['update']=function(){
if(!_0x2b4444)return!0x1;
if(this['delay']){
if(_0x2c6370['delta']()<this['delay'])return;
this['delay']=0x0,_0x2c6370['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x18167c=(_0x2c6370['delta']()+_0x58e5ea)/this['duration'],_0x18167c=0x1<_0x18167c?0x1:_0x18167c,_0x126ec3=this['easing'](_0x18167c);
for(property in _0xed90e5)this['propUpdate'](property,_0x1665ef,_0x5d9067,_0xed90e5,_0x126ec3);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x18167c){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x431607&&_0x431607['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x5d9067)this['propSet'](property,_0x5d9067,_0x1665ef);
_0x58e5ea=0x0,_0x2c6370['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x18167c={

},_0x126ec3={

},ig['merge'](_0x18167c,_0x96226b),ig['merge'](_0x126ec3,_0x5d9067),ig['merge'](_0x5d9067,_0x18167c),ig['merge'](_0x96226b,_0x126ec3);
for(property in _0x96226b)this['initDelta'](property,_0xed90e5,_0x1665ef,_0x96226b);
_0x58e5ea=0x0,_0x2c6370['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x2c6370&&_0x2c6370['delta']&&(_0x58e5ea+=_0x2c6370['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x2c6370&&_0x2c6370['reset']&&_0x2c6370['reset']();

},this['stop']=function(_0x386e8b){
_0x386e8b&&(this['loop']=this['complete']=this['paused']=!0x1,_0x58e5ea+=_0x2f5235,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x4b9f7e){
return _0x4b9f7e;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0xf24891){
return _0xf24891*_0xf24891;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x1b102f){
return-_0x1b102f*(_0x1b102f-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x2cb196){
return 0x1>(_0x2cb196*=0x2)?0.5*_0x2cb196*_0x2cb196:-0.5*(--_0x2cb196*(_0x2cb196-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x21933e){
return _0x21933e*_0x21933e*_0x21933e;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x4964e1){
return--_0x4964e1*_0x4964e1*_0x4964e1+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3a0338){
return 0x1>(_0x3a0338*=0x2)?0.5*_0x3a0338*_0x3a0338*_0x3a0338:0.5*((_0x3a0338-=0x2)*_0x3a0338*_0x3a0338+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1180f8){
return _0x1180f8*_0x1180f8*_0x1180f8*_0x1180f8;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x4f3714){
return-(--_0x4f3714*_0x4f3714*_0x4f3714*_0x4f3714-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x4fe12f){
return 0x1>(_0x4fe12f*=0x2)?0.5*_0x4fe12f*_0x4fe12f*_0x4fe12f*_0x4fe12f:-0.5*((_0x4fe12f-=0x2)*_0x4fe12f*_0x4fe12f*_0x4fe12f-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x185197){
return _0x185197*_0x185197*_0x185197*_0x185197*_0x185197;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x2eab3b){
return(_0x2eab3b-=0x1)*_0x2eab3b*_0x2eab3b*_0x2eab3b*_0x2eab3b+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x238e2b){
return 0x1>(_0x238e2b*=0x2)?0.5*_0x238e2b*_0x238e2b*_0x238e2b*_0x238e2b*_0x238e2b:0.5*((_0x238e2b-=0x2)*_0x238e2b*_0x238e2b*_0x238e2b*_0x238e2b+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5dabbf){
return-Math['cos'](_0x5dabbf*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x1090c0){
return Math['sin'](_0x1090c0*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x4428f5){
return-0.5*(Math['cos'](Math['PI']*_0x4428f5)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x389dfe){
return 0x0==_0x389dfe?0x0:Math['pow'](0x2,0xa*(_0x389dfe-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0xf10486){
return 0x1==_0xf10486?0x1:-Math['pow'](0x2,-0xa*_0xf10486)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x108fe6){
return 0x0==_0x108fe6?0x0:0x1==_0x108fe6?0x1:0x1>(_0x108fe6*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x108fe6-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x108fe6-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x36f633){
return-(Math['sqrt'](0x1-_0x36f633*_0x36f633)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x13a53d){
return Math['sqrt'](0x1- --_0x13a53d*_0x13a53d);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x7c8872){
return 0x1>(_0x7c8872/=0.5)?-0.5*(Math['sqrt'](0x1-_0x7c8872*_0x7c8872)-0x1):0.5*(Math['sqrt'](0x1-(_0x7c8872-=0x2)*_0x7c8872)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1382d6){
var _0x485282,_0x38dfd5=0.1,_0x28ae63=0.4;
if(0x0==_0x1382d6)return 0x0;
if(0x1==_0x1382d6)return 0x1;
return _0x28ae63||(_0x28ae63=0.3),!_0x38dfd5||0x1>_0x38dfd5?(_0x38dfd5=0x1,_0x485282=_0x28ae63/0x4):_0x485282=_0x28ae63/(0x2*Math['PI'])*Math['asin'](0x1/_0x38dfd5),-(_0x38dfd5*Math['pow'](0x2,0xa*(_0x1382d6-=0x1))*Math['sin'](0x2*(_0x1382d6-_0x485282)*Math['PI']/_0x28ae63));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x1b065f){
var _0x20a698,_0x287ed0=0.1,_0x2faffe=0.4;
if(0x0==_0x1b065f)return 0x0;
if(0x1==_0x1b065f)return 0x1;
return _0x2faffe||(_0x2faffe=0.3),!_0x287ed0||0x1>_0x287ed0?(_0x287ed0=0x1,_0x20a698=_0x2faffe/0x4):_0x20a698=_0x2faffe/(0x2*Math['PI'])*Math['asin'](0x1/_0x287ed0),_0x287ed0*Math['pow'](0x2,-0xa*_0x1b065f)*Math['sin'](0x2*(_0x1b065f-_0x20a698)*Math['PI']/_0x2faffe)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x25ddbd){
var _0x51fa1f,_0x29817b=0.1,_0x4bbcf2=0.4;
if(0x0==_0x25ddbd)return 0x0;
if(0x1==_0x25ddbd)return 0x1;
return _0x4bbcf2||(_0x4bbcf2=0.3),!_0x29817b||0x1>_0x29817b?(_0x29817b=0x1,_0x51fa1f=_0x4bbcf2/0x4):_0x51fa1f=_0x4bbcf2/(0x2*Math['PI'])*Math['asin'](0x1/_0x29817b),0x1>(_0x25ddbd*=0x2)?-0.5*_0x29817b*Math['pow'](0x2,0xa*(_0x25ddbd-=0x1))*Math['sin'](0x2*(_0x25ddbd-_0x51fa1f)*Math['PI']/_0x4bbcf2):0.5*_0x29817b*Math['pow'](0x2,-0xa*(_0x25ddbd-=0x1))*Math['sin'](0x2*(_0x25ddbd-_0x51fa1f)*Math['PI']/_0x4bbcf2)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x1c1bc2){
return _0x1c1bc2*_0x1c1bc2*(2.70158*_0x1c1bc2-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0x504112){
return(_0x504112-=0x1)*_0x504112*(2.70158*_0x504112+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x27812d){
return 0x1>(_0x27812d*=0x2)?0.5*_0x27812d*_0x27812d*(3.5949095*_0x27812d-2.5949095):0.5*((_0x27812d-=0x2)*_0x27812d*(3.5949095*_0x27812d+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x5483b2){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x5483b2);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x5db0b8){
return(_0x5db0b8/=0x1)<0x1/2.75?7.5625*_0x5db0b8*_0x5db0b8:_0x5db0b8<0x2/2.75?7.5625*(_0x5db0b8-=1.5/2.75)*_0x5db0b8+0.75:_0x5db0b8<2.5/2.75?7.5625*(_0x5db0b8-=2.25/2.75)*_0x5db0b8+0.9375:7.5625*(_0x5db0b8-=2.625/2.75)*_0x5db0b8+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x52c8c4){
return 0.5>_0x52c8c4?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x52c8c4):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x52c8c4-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x491208,_0x4cbb26){
var _0x90f3ef=_0x491208['length']-0x1,_0x43cd05=_0x90f3ef*_0x4cbb26,_0x1c6948=Math['floor'](_0x43cd05),_0x3aa585=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x4cbb26?_0x3aa585(_0x491208[0x0],_0x491208[0x1],_0x43cd05):0x1<_0x4cbb26?_0x3aa585(_0x491208[_0x90f3ef],_0x491208[_0x90f3ef-0x1],_0x90f3ef-_0x43cd05):_0x3aa585(_0x491208[_0x1c6948],_0x491208[_0x1c6948+0x1>_0x90f3ef?_0x90f3ef:_0x1c6948+0x1],_0x43cd05-_0x1c6948);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3c5d31){
this['standing']=!0x1,_0x3c5d31['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x3c5d31['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3c5d31['collision']['slope']){
var _0x225f46=_0x3c5d31['collision']['slope'];
if(0x0<this['bounciness']){
var _0x371b97=this['vel']['x']*_0x225f46['nx']+this['vel']['y']*_0x225f46['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x225f46['nx']*_0x371b97)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x225f46['ny']*_0x371b97)*this['bounciness'];

}else _0x371b97=(this['vel']['x']*_0x225f46['x']+this['vel']['y']*_0x225f46['y'])/(_0x225f46['x']*_0x225f46['x']+_0x225f46['y']*_0x225f46['y']),this['vel']['x']=_0x225f46['x']*_0x371b97,this['vel']['y']=_0x225f46['y']*_0x371b97,_0x225f46=Math['atan2'](_0x225f46['x'],_0x225f46['y']),_0x225f46>this['slopeStanding']['min']&&_0x225f46<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3c5d31['pos']['x'],this['pos']['y']=_0x3c5d31['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x55527b){
for(var _0x24ae2c=0x0;
_0x24ae2c<this['length'];
++_0x24ae2c)if(this[_0x24ae2c]===_0x55527b)return _0x24ae2c;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x2de612){
this['_tweens']['push'](_0x2de612);

},'remove':function(_0x2df99d){
_0x2df99d=this['_tweens']['indexOf'](_0x2df99d),-0x1!==_0x2df99d&&this['_tweens']['splice'](_0x2df99d,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2ed755=0x0,_0x47d750=null;
_0x2ed755<this['_tweens']['length'];
)_0x47d750=this['_tweens'][_0x2ed755],_0x47d750['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x47d750),_0x47d750['pause']()),_0x2ed755++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x3d78f3=0x0;
_0x3d78f3<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x3d78f3]['resume'](),_0x3d78f3++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x3a6ea7,_0x367128){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x476307=0x0;
for(_0x3a6ea7=void 0x0!==_0x3a6ea7?_0x3a6ea7:ig['game']['tweens']['now']();
_0x476307<this['_tweens']['length'];
)this['_tweens'][_0x476307]['update'](_0x3a6ea7)||_0x367128?_0x476307++:this['_tweens']['splice'](_0x476307,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5669b0){
this['_object']=_0x5669b0;

},'to':function(_0x38f122,_0x3fa021){
return this['_valuesEnd']=_0x38f122,void 0x0!==_0x3fa021&&(this['_duration']=_0x3fa021),this;

},'start':function(_0x540edf){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x540edf?_0x540edf:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x26226b in this['_valuesEnd']){
if(this['_valuesEnd'][_0x26226b]instanceof Array){
if(0x0===this['_valuesEnd'][_0x26226b]['length'])continue;
this['_valuesEnd'][_0x26226b]=[this['_object'][_0x26226b]]['concat'](this['_valuesEnd'][_0x26226b]);

}void 0x0!==this['_object'][_0x26226b]&&(this['_valuesStart'][_0x26226b]=this['_object'][_0x26226b],!0x1===this['_valuesStart'][_0x26226b]instanceof Array&&(this['_valuesStart'][_0x26226b]*=0x1),this['_valuesStartRepeat'][_0x26226b]=this['_valuesStart'][_0x26226b]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x2f4d71=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x2f4d71,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x4d11a1=0x0,_0x111c73=this['_chainedTweens']['length'];
_0x4d11a1<_0x111c73;
_0x4d11a1++)this['_chainedTweens'][_0x4d11a1]['stop']();

},'delay':function(_0x3acd32){
return this['_delayTime']=_0x3acd32,this;

},'repeat':function(_0x483825){
return this['_repeat']=_0x483825,this;

},'repeatDelay':function(_0x10f55b){
return this['_repeatDelayTime']=_0x10f55b,this;

},'yoyo':function(_0x5f1f56){
return this['_yoyo']=_0x5f1f56,this;

},'easing':function(_0xcff193){
return this['_easingFunction']=_0xcff193,this;

},'interpolation':function(_0x417ac5){
return this['_interpolationFunction']=_0x417ac5,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x249b15){
return this['_onStartCallback']=_0x249b15,this;

},'onUpdate':function(_0x209788){
return this['_onUpdateCallback']=_0x209788,this;

},'onComplete':function(_0x2a5aa7){
return this['_onCompleteCallback']=_0x2a5aa7,this;

},'onStop':function(_0x411140){
return this['_onStopCallback']=_0x411140,this;

},'onPause':function(_0x37735c){
return this['_onPauseCallback']=_0x37735c,this;

},'onResume':function(_0x4aee81){
return this['_onResumeCallback']=_0x4aee81,this;

},'update':function(_0x518695){
var _0x61cfdc,_0x3e0ef8,_0x340d9c;
if(_0x518695<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x3e0ef8=(_0x518695-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x3e0ef8=0x1<_0x3e0ef8?0x1:_0x3e0ef8,_0x340d9c=this['_easingFunction'](_0x3e0ef8);
for(_0x61cfdc in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x61cfdc]){
var _0x51c063=this['_valuesStart'][_0x61cfdc]||0x0,_0x43ebcb=this['_valuesEnd'][_0x61cfdc];
_0x43ebcb instanceof Array?this['_object'][_0x61cfdc]=this['_interpolationFunction'](_0x43ebcb,_0x340d9c):('string'===typeof _0x43ebcb&&(_0x43ebcb='+'===_0x43ebcb['charAt'](0x0)||'-'===_0x43ebcb['charAt'](0x0)?_0x51c063+parseFloat(_0x43ebcb):parseFloat(_0x43ebcb)),'number'===typeof _0x43ebcb&&(this['_object'][_0x61cfdc]=_0x51c063+(_0x43ebcb-_0x51c063)*_0x340d9c));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x340d9c);
if(0x1===_0x3e0ef8){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x61cfdc in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x61cfdc]&&(this['_valuesStartRepeat'][_0x61cfdc]=_valuesStartRepeat[_0x61cfdc]+parseFloat(_valuesEnd[_0x61cfdc])),this['_yoyo']&&(_0x3e0ef8=this['_valuesStartRepeat'][_0x61cfdc],this['_valuesStartRepeat'][_0x61cfdc]=this['_valuesEnd'][_0x61cfdc],this['_valuesEnd'][_0x61cfdc]=_0x3e0ef8),this['_valuesStart'][_0x61cfdc]=this['_valuesStartRepeat'][_0x61cfdc];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x518695+this['_repeatDelayTime']:_0x518695+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x518695=0x0;
for(_0x61cfdc=this['_chainedTweens']['length'];
_0x518695<_0x61cfdc;
_0x518695++)this['_chainedTweens'][_0x518695]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x15f29e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x33f983,_0x2bff80){
var _0x22d237=_0x33f983['length']-0x1,_0x10f6ec=_0x22d237*_0x2bff80,_0x426157=Math['floor'](_0x10f6ec),_0x114257=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x2bff80?_0x114257(_0x33f983[0x0],_0x33f983[0x1],_0x10f6ec):0x1<_0x2bff80?_0x114257(_0x33f983[_0x22d237],_0x33f983[_0x22d237-0x1],_0x22d237-_0x10f6ec):_0x114257(_0x33f983[_0x426157],_0x33f983[_0x426157+0x1>_0x22d237?_0x22d237:_0x426157+0x1],_0x10f6ec-_0x426157);

},'Bezier':function(_0x3b8f0f,_0x2a3b97){
for(var _0x4a9a88=0x0,_0x39bca4=_0x3b8f0f['length']-0x1,_0x44f55b=Math['pow'],_0x48cf52=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4367ff=0x0;
_0x4367ff<=_0x39bca4;
_0x4367ff++)_0x4a9a88+=_0x44f55b(0x1-_0x2a3b97,_0x39bca4-_0x4367ff)*_0x44f55b(_0x2a3b97,_0x4367ff)*_0x3b8f0f[_0x4367ff]*_0x48cf52(_0x39bca4,_0x4367ff);
return _0x4a9a88;

},'CatmullRom':function(_0x5eb9aa,_0x263100){
var _0x3f31dd=_0x5eb9aa['length']-0x1,_0x347666=_0x3f31dd*_0x263100,_0x3a7902=Math['floor'](_0x347666),_0x2ab1a1=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x5eb9aa[0x0]===_0x5eb9aa[_0x3f31dd]?(0x0>_0x263100&&(_0x3a7902=Math['floor'](_0x347666=_0x3f31dd*(0x1+_0x263100))),_0x2ab1a1(_0x5eb9aa[(_0x3a7902-0x1+_0x3f31dd)%_0x3f31dd],_0x5eb9aa[_0x3a7902],_0x5eb9aa[(_0x3a7902+0x1)%_0x3f31dd],_0x5eb9aa[(_0x3a7902+0x2)%_0x3f31dd],_0x347666-_0x3a7902)):0x0>_0x263100?_0x5eb9aa[0x0]-(_0x2ab1a1(_0x5eb9aa[0x0],_0x5eb9aa[0x0],_0x5eb9aa[0x1],_0x5eb9aa[0x1],-_0x347666)-_0x5eb9aa[0x0]):0x1<_0x263100?_0x5eb9aa[_0x3f31dd]-(_0x2ab1a1(_0x5eb9aa[_0x3f31dd],_0x5eb9aa[_0x3f31dd],_0x5eb9aa[_0x3f31dd-0x1],_0x5eb9aa[_0x3f31dd-0x1],_0x347666-_0x3f31dd)-_0x5eb9aa[_0x3f31dd]):_0x2ab1a1(_0x5eb9aa[_0x3a7902?_0x3a7902-0x1:0x0],_0x5eb9aa[_0x3a7902],_0x5eb9aa[_0x3f31dd<_0x3a7902+0x1?_0x3f31dd:_0x3a7902+0x1],_0x5eb9aa[_0x3f31dd<_0x3a7902+0x2?_0x3f31dd:_0x3a7902+0x2],_0x347666-_0x3a7902);

},'Utils':{
'Linear':function(_0x335aec,_0x100e25,_0x239f7b){
return(_0x100e25-_0x335aec)*_0x239f7b+_0x335aec;

},'Bernstein':function(_0x49e709,_0xbef9f4){
var _0x47000a=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x47000a(_0x49e709)/_0x47000a(_0xbef9f4)/_0x47000a(_0x49e709-_0xbef9f4);

},'Factorial':function(_0x40a510){
var _0x3eda13=0x1;
if(_0x15f29e[_0x40a510])return _0x15f29e[_0x40a510];
for(var _0x3760d9=_0x40a510;
0x1<_0x3760d9;
_0x3760d9--)_0x3eda13*=_0x3760d9;
return _0x15f29e[_0x40a510]=_0x3eda13;

},'CatmullRom':function(_0x311190,_0x2377ce,_0x5d6877,_0x5ad837,_0x5d0cca){
_0x311190=0.5*(_0x5d6877-_0x311190),_0x5ad837=0.5*(_0x5ad837-_0x2377ce);
var _0x22b6a3=_0x5d0cca*_0x5d0cca;
return(0x2*_0x2377ce-0x2*_0x5d6877+_0x311190+_0x5ad837)*_0x5d0cca*_0x22b6a3+(-0x3*_0x2377ce+0x3*_0x5d6877-0x2*_0x311190-_0x5ad837)*_0x22b6a3+_0x311190*_0x5d0cca+_0x2377ce;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x5ea9e6=getQueryVariable('webview');
if(_0x5ea9e6)switch(_0x5ea9e6){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x5ea9e6=getQueryVariable('debug'))switch(_0x5ea9e6){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0xc66151,_0x3d7931){
this['game']=_0xc66151,this['levels']=[],this['currentLevel']=0x0,this['append'](_0x3d7931);

},'loadLevel':function(_0x2ed530){
for(var _0x82f9ad in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x3ee4f9=ig['domHandler']['getElementById']('#'+_0x82f9ad);
ig['domHandler']['hide'](_0x3ee4f9);

}return this['currentLevel']=_0x2ed530,this['game']['loadLevel'](this['levels'][_0x2ed530]),!0x0;

},'loadLevelWithoutEntities':function(_0x1a097b){
return this['currentLevel']=_0x1a097b,this['game']['loadLevelWithoutEntities'](this['levels'][_0x1a097b]),!0x0;

},'append':function(_0x372436){
return newLevels=[],'object'===typeof _0x372436?(_0x372436['constructor']===[]['constructor']?newLevels=_0x372436:newLevels[0x0]=_0x372436,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x32b910){
var _0x4e126e=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x32b910&&(_0x4e126e=i);
return 0x0<=_0x4e126e?this['loadLevel'](_0x4e126e):!0x1;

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

},'isSet':function(_0x2b355d){
return null!==this['get'](_0x2b355d);

},'initUnset':function(_0x2c500a,_0x2b2fcb){
null===this['get'](_0x2c500a)&&this['set'](_0x2c500a,_0x2b2fcb);

},'get':function(_0x32a622){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x32a622));

}catch(_0x1ee572){
return window['localStorage']['getItem'](_0x32a622);

}
},'getInt':function(_0x31b921){
return~~this['get'](_0x31b921);

},'getFloat':function(_0x40f054){
return parseFloat(this['get'](_0x40f054));

},'getBool':function(_0x4c00ff){
return!!this['get'](_0x4c00ff);

},'key':function(_0x13f1ee){
return this['isCapable']()?window['localStorage']['key'](_0x13f1ee):null;

},'set':function(_0x131cee,_0x4d90ec){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x131cee,JSON['stringify'](_0x4d90ec));

}catch(_0x30735e){
console['log'](_0x30735e);

}
},'setHighest':function(_0x57d97d,_0x442e01){
_0x442e01>this['getFloat'](_0x57d97d)&&this['set'](_0x57d97d,_0x442e01);

},'remove':function(_0x563ce4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x563ce4);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
return'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1),this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen'](),ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x29709e){

}
},'requestFullscreen':function(){
var _0x24e81f=document['documentElement'];
_0x24e81f['requestFullscreen']?_0x24e81f['requestFullscreen']():_0x24e81f['webkitRequestFullscreen']?_0x24e81f['webkitRequestFullscreen']():_0x24e81f['mozRequestFullScreen']?_0x24e81f['mozRequestFullScreen']():_0x24e81f['msRequestFullscreen']?_0x24e81f['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x4e7e41){
var _0x31684e=ig['Fullscreen']['divs'],_0x44ade0;
for(_0x44ade0 in _0x31684e)_0x31684e=ig['domHandler']['getElementById']('#'+_0x44ade0),ig['domHandler']['hide'](_0x31684e);
return this['parent'](_0x4e7e41);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x449946=ig['Fullscreen']['divs'],_0x3c5b1d;
for(_0x3c5b1d in _0x449946){
var _0x4de1df=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x2636d6=ig['domHandler']['getElementById']('#'+_0x3c5b1d),_0x9298e0=_0x449946[_0x3c5b1d]['entity_pos_x'],_0x2ab565=_0x449946[_0x3c5b1d]['entity_pos_y'],_0x40b68b=_0x449946[_0x3c5b1d]['width'],_0x16436a=_0x449946[_0x3c5b1d]['height'],_0x6664d4=ig['domHandler']['getElementById']('#canvas'),_0x22d361=ig['domHandler']['getOffsets'](_0x6664d4);
ig['ua']['mobile']?(_0x6664d4=_0x22d361['left'],_0x22d361=_0x22d361['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x9298e0=Math['floor'](_0x6664d4+_0x9298e0*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2ab565=Math['floor'](_0x22d361+_0x2ab565*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x40b68b=Math['floor'](_0x40b68b*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x16436a=Math['floor'](_0x16436a*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x9298e0=Math['floor'](_0x9298e0*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2ab565=Math['floor'](_0x2ab565*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x40b68b=Math['floor'](_0x40b68b*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x16436a=Math['floor'](_0x16436a*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x6664d4=_0x22d361['left'],_0x22d361=_0x22d361['top'],_0x9298e0=Math['floor'](_0x6664d4+_0x9298e0*_0x4de1df)+'px',_0x2ab565=Math['floor'](_0x22d361+_0x2ab565*_0x4de1df)+'px',_0x40b68b=Math['floor'](_0x40b68b*_0x4de1df)+'px',_0x16436a=Math['floor'](_0x16436a*_0x4de1df)+'px'),ig['domHandler']['css'](_0x2636d6,{
'float':'left','position':'absolute','left':_0x9298e0,'top':_0x2ab565,'width':_0x40b68b,'height':_0x16436a,'z-index':0x3
}),_0x449946[_0x3c5b1d]['font-size']&&ig['domHandler']['css'](_0x2636d6,{
'font-size':_0x449946[_0x3c5b1d]['font-size']*_0x4de1df+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x35a773,_0x46f05a,_0x16bb35){
this['parent'](_0x35a773,_0x46f05a,_0x16bb35),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x180859=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x180859&&ig['domHandler']['show'](_0x180859);

},'hide':function(){
var _0x2f8fad=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x2f8fad&&ig['domHandler']['hide'](_0x2f8fad);

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent'](),console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['createClickableLayer'](),this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0xeaffc6=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xeaffc6?(ig['domHandler']['show'](_0xeaffc6),ig['domHandler']['attr'](_0xeaffc6,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x10ba84,_0x1dbfc2){
_0x10ba84=this['pos']['x'],_0x1dbfc2=this['pos']['y'],this['size']['x']=this['enterImage']['width'],this['size']['y']=this['enterImage']['height'],this['isReady']&&!(this['prevPos']['x']===_0x10ba84&&this['prevPos']['y']===_0x1dbfc2)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x10ba84,this['prevPos']['y']=_0x1dbfc2);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x2bb2a6=this['identifier'],_0x18fcb3=this['invisImagePath'],_0x13bc41=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x13bc41,'id',_0x2bb2a6),ig['domHandler']['attr'](_0x13bc41,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x43f61f=ig['domHandler']['create']('a'),_0x2c5175=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x2c5175,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2c5175,'src',_0x18fcb3),_0x18fcb3=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x295bdb=ig['domHandler']['getElementById']('#canvas'),_0x295bdb=ig['domHandler']['getOffsets'](_0x295bdb),_0x13ce77=_0x295bdb['left'],_0xf71f1a=_0x295bdb['top'];
console['log'](_0x295bdb['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x295bdb=Math['floor'](_0x13ce77+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xf71f1a=Math['floor'](_0xf71f1a+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x13ce77=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x18fcb3=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x295bdb=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xf71f1a=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x13ce77=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x18fcb3=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x295bdb=ig['domHandler']['getElementById']('#canvas'),_0x295bdb=ig['domHandler']['getOffsets'](_0x295bdb),_0x13ce77=_0x295bdb['left'],_0xf71f1a=_0x295bdb['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x295bdb=Math['floor'](_0x13ce77+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xf71f1a=Math['floor'](_0xf71f1a+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x13ce77=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x18fcb3=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x295bdb=Math['floor'](_0x13ce77+this['pos']['x']*_0x18fcb3)+'px',_0xf71f1a=Math['floor'](_0xf71f1a+this['pos']['y']*_0x18fcb3)+'px',_0x13ce77=Math['floor'](this['size']['x']*_0x18fcb3)+'px',_0x18fcb3=Math['floor'](this['size']['y']*_0x18fcb3)+'px');
ig['domHandler']['css'](_0x13bc41,{
'float':'left','position':'absolute','left':_0x295bdb,'top':_0xf71f1a,'width':_0x13ce77,'height':_0x18fcb3,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x13bc41,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x43f61f,_0x2c5175),ig['domHandler']['appendChild'](_0x13bc41,_0x43f61f),ig['domHandler']['appendToBody'](_0x13bc41),ig['Fullscreen']['divs'][_0x2bb2a6]={

},ig['Fullscreen']['divs'][_0x2bb2a6]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x2bb2a6]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x2bb2a6]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x2bb2a6]['entity_pos_y']=this['pos']['y'];

},'updateLayerPosition':function(_0x4cfde5,_0x5c55f1){
var _0x45a727='#'+this['identifier'],_0x27b026=ig['domHandler']['getElementById']('#canvas'),_0x4aee83=ig['domHandler']['getOffsets'](_0x27b026),_0x27b026=_0x4aee83['left'],_0x4aee83=_0x4aee83['top'];
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x27b026=Math['floor'](_0x27b026+_0x4cfde5*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4aee83=Math['floor'](_0x4aee83+_0x5c55f1*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x27b026=Math['floor'](_0x4cfde5*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4aee83=Math['floor'](_0x5c55f1*ig['sizeHandler']['sizeRatio']['y'])+'px'),$(_0x45a727)['css']({
'left':_0x27b026,'top':_0x4aee83
});

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-image-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Image']['inject']({
'tintCache':{

},'load':function(_0x4e40dc){
ig['packer']&&ig['packer']['isImageInAtlas'](this['path'])?(this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],this['loaded']=!0x0,_0x4e40dc&&_0x4e40dc(this['path'],!0x0)):this['parent'](_0x4e40dc);

},'reload':function(){
ig['packer']['isImageInAtlas'](this['path'])||this['parent']();

},'resize':function(_0x55aa89){
ig['packer']['isImageInAtlas'](this['path'])?console['warn']('PACKER\x20PLUGIN\x20WARNING!\x20:\x20image.scale\x20is\x20not\x20supported,\x20\x0aImage\x20path:'+this['path']):this['parent'](_0x55aa89);

},'draw':function(_0x5c5292,_0x16a9be,_0x8af6af,_0x30d3ea,_0x1bc71d,_0x454a92,_0x30bd15,_0x318711){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(!this['atlasImage']&&(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage']))return;
_0x1bc71d=_0x1bc71d?_0x1bc71d:this['width'],_0x454a92=_0x454a92?_0x454a92:this['height'],ig['system']['context']['drawImage'](this['atlasImage'],(_0x8af6af?_0x8af6af:0x0)+this['frameData']['frame']['x'],(_0x30d3ea?_0x30d3ea:0x0)+this['frameData']['frame']['y'],_0x1bc71d,_0x454a92,ig['system']['getDrawPos'](_0x5c5292),ig['system']['getDrawPos'](_0x16a9be),_0x30bd15?_0x30bd15:_0x1bc71d,_0x318711?_0x318711:_0x454a92);

}else _0x1bc71d=_0x1bc71d?_0x1bc71d:this['width'],_0x454a92=_0x454a92?_0x454a92:this['height'],ig['system']['context']['drawImage'](this['data'],_0x8af6af?_0x8af6af:0x0,_0x30d3ea?_0x30d3ea:0x0,_0x1bc71d,_0x454a92,ig['system']['getDrawPos'](_0x5c5292),ig['system']['getDrawPos'](_0x16a9be),_0x30bd15?_0x30bd15:_0x1bc71d,_0x318711?_0x318711:_0x454a92);
ig['Image']['drawCount']++;

},'drawImage':function(_0x58ced0,_0x2b788f,_0xecde68,_0x1a5b00,_0x2a05b3,_0x391187,_0xb43339,_0x4f8524){
_0x58ced0=_0x58ced0?_0x58ced0:0x0,_0x2b788f=_0x2b788f?_0x2b788f:0x0,0x2>=arguments['length']?this['draw'](_0x58ced0,_0x2b788f):0x4>=arguments['length']?(_0xecde68=_0xecde68?_0xecde68:this['width'],_0x1a5b00=_0x1a5b00?_0x1a5b00:this['height'],this['draw'](_0x58ced0,_0x2b788f,0x0,0x0,this['width'],this['height'],_0xecde68,_0x1a5b00)):(_0xecde68=_0xecde68?_0xecde68:this['width'],_0x1a5b00=_0x1a5b00?_0x1a5b00:this['height'],_0xb43339=_0xb43339?_0xb43339:this['width'],_0x4f8524=_0x4f8524?_0x4f8524:this['height'],this['draw'](_0x2a05b3?_0x2a05b3:0x0,_0x391187?_0x391187:0x0,_0x58ced0,_0x2b788f,_0xecde68,_0x1a5b00,_0xb43339,_0x4f8524));

},'drawTile':function(_0x2d46b4,_0x19bc80,_0x5ccb4f,_0x23ba9b,_0x3c942f,_0x311a75,_0x5f3540){
if(ig['packer']['isImageInAtlas'](this['path'])){
if(this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
_0x3c942f=_0x3c942f?_0x3c942f:_0x23ba9b;
var _0x580e85=Math['floor'](_0x23ba9b),_0x3d0a73=Math['floor'](_0x3c942f),_0x2cd1e7=_0x311a75?-0x1:0x1,_0x555f79=_0x5f3540?-0x1:0x1;
if(_0x311a75||_0x5f3540)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x2cd1e7,_0x555f79);
ig['system']['context']['drawImage'](this['atlasImage'],Math['floor'](_0x5ccb4f*_0x23ba9b)%this['width']+this['frameData']['frame']['x'],Math['floor'](_0x5ccb4f*_0x23ba9b/this['width'])*_0x3c942f+this['frameData']['frame']['y'],_0x580e85,_0x3d0a73,ig['system']['getDrawPos'](_0x2d46b4)*_0x2cd1e7-(_0x311a75?_0x580e85:0x0),ig['system']['getDrawPos'](_0x19bc80)*_0x555f79-(_0x5f3540?_0x3d0a73:0x0),_0x580e85,_0x3d0a73),(_0x311a75||_0x5f3540)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}else this['parent'](_0x2d46b4,_0x19bc80,_0x5ccb4f,_0x23ba9b,_0x3c942f,_0x311a75,_0x5f3540);

},'drawTileTint':function(_0x10a007,_0x5bc628,_0x1c6a95,_0x173340,_0x1f21c8,_0x475016,_0x45f02a,_0x4b8cc2){
if(_0x10a007=this['getTintedImageCanvas'](_0x10a007)){
if(_0x475016=_0x475016?_0x475016:_0x1f21c8,this['loaded']&&!(_0x1f21c8>this['width']||_0x475016>this['height'])){
var _0x3d7e67=ig['system']['scale'],_0x2eced7=Math['floor'](_0x1f21c8*_0x3d7e67),_0x5881f1=Math['floor'](_0x475016*_0x3d7e67),_0x1b97f0=_0x45f02a?-0x1:0x1,_0x4294dd=_0x4b8cc2?-0x1:0x1;
if(_0x45f02a||_0x4b8cc2)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1b97f0,_0x4294dd);
ig['system']['context']['drawImage'](_0x10a007,Math['floor'](_0x173340*_0x1f21c8)%this['width']*_0x3d7e67,Math['floor'](_0x173340*_0x1f21c8/this['width'])*_0x475016*_0x3d7e67,_0x2eced7,_0x5881f1,ig['system']['getDrawPos'](_0x5bc628)*_0x1b97f0-(_0x45f02a?_0x2eced7:0x0),ig['system']['getDrawPos'](_0x1c6a95)*_0x4294dd-(_0x4b8cc2?_0x5881f1:0x0),_0x2eced7,_0x5881f1),(_0x45f02a||_0x4b8cc2)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
},'drawTint':function(_0xe2331f,_0x4bb682,_0x2c8d06,_0x24f1be,_0x6f5f17,_0x270aba,_0x5a6320,_0x567965,_0x388e6b){
if(_0xe2331f=this['getTintedImageCanvas'](_0xe2331f))_0x270aba=_0x270aba?_0x270aba:this['width'],_0x5a6320=_0x5a6320?_0x5a6320:this['height'],ig['system']['context']['drawImage'](_0xe2331f,_0x24f1be?_0x24f1be:0x0,_0x6f5f17?_0x6f5f17:0x0,_0x270aba,_0x5a6320,ig['system']['getDrawPos'](_0x4bb682),ig['system']['getDrawPos'](_0x2c8d06),_0x567965?_0x567965:_0x270aba,_0x388e6b?_0x388e6b:_0x5a6320),ig['Image']['drawCount']++;

},'getTintedImageCanvas':function(_0x27d35b){
if(this['tintCache'][_0x27d35b])return this['tintCache'][_0x27d35b];
if(!ig['packer']['isImageInAtlas'](this['path'])||this['atlasImage']||!(this['atlasImage']=ig['packer']['getAtlasImage'](this['path']),this['frameData']=ig['packer']['getFrameData'](this['path']),this['width']=this['frameData']['frame']['w'],this['height']=this['frameData']['frame']['h'],!this['atlasImage'])){
var _0x3849e2=ig['$new']('canvas');
_0x3849e2['width']=this['width'],_0x3849e2['height']=this['height'];
if(!(0x0==_0x3849e2['width']||0x0==_0x3849e2['height'])){
this['atlasImage']?_0x3849e2['getContext']('2d')['drawImage'](this['atlasImage'],this['frameData']['frame']['x'],this['frameData']['frame']['y'],this['width'],this['height'],0x0,0x0,this['width'],this['height']):_0x3849e2['getContext']('2d')['drawImage'](this['data'],0x0,0x0,this['width'],this['height'],0x0,0x0,this['width'],this['height']);
for(var _0x23ec7f=_0x3849e2['getContext']('2d'),_0x37734a=_0x23ec7f['getImageData'](0x0,0x0,this['width'],this['height']),_0x267732=_0x37734a['data'],_0x5bb075,_0x113f15=_0x267732['length'],_0x364674,_0x5d0da8,_0x5f06c6,_0x586842,_0x309b21=parseInt(_0x27d35b['substr'](0x1,0x2),0x10)/0xff,_0x51f7fc=parseInt(_0x27d35b['substr'](0x3,0x2),0x10)/0xff,_0x261fc2=parseInt(_0x27d35b['substr'](0x5,0x2),0x10)/0xff,_0x39fac2=0x0;
_0x39fac2<_0x113f15;
_0x39fac2+=0x4)_0x5bb075=_0x267732[_0x39fac2+0x3]/0xff,_0x586842=_0x5bb075+0x1-0x1*_0x5bb075,_0x364674=_0x267732[_0x39fac2]/0xff*_0x5bb075,_0x5d0da8=_0x267732[_0x39fac2+0x1]/0xff*_0x5bb075,_0x5f06c6=_0x267732[_0x39fac2+0x2]/0xff*_0x5bb075,_0x586842=0xff/_0x586842,_0x267732[_0x39fac2]=(_0x364674*_0x309b21+_0x309b21*(0x1-_0x5bb075))*_0x586842,_0x267732[_0x39fac2+0x1]=(_0x5d0da8*_0x51f7fc+_0x51f7fc*(0x1-_0x5bb075))*_0x586842,_0x267732[_0x39fac2+0x2]=(_0x5f06c6*_0x261fc2+_0x261fc2*(0x1-_0x5bb075))*_0x586842;
return _0x23ec7f['putImageData'](_0x37734a,0x0,0x0),this['tintCache'][_0x27d35b]=_0x3849e2,this['tintCache'][_0x27d35b];

}
}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-animation-injector')['requires']('impact.image','impact.animation')['defines'](function(){
ig['Animation']['inject']({
'tint':null,'draw':function(_0x392b71,_0x3fc3ac){
if(this['tint']){
var _0x4a783b=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x392b71>ig['system']['width']||_0x3fc3ac>ig['system']['height']||(0x0>_0x392b71+_0x4a783b||0x0>_0x3fc3ac+_0x4a783b)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTileTint'](this['tint'],_0x392b71,_0x3fc3ac,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x392b71+this['pivot']['x']),ig['system']['getDrawPos'](_0x3fc3ac+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTileTint'](this['tint'],-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}else this['parent'](_0x392b71,_0x3fc3ac);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.packer.packer-plugin')['requires']('plugins.packer.packer-image-injector','plugins.packer.packer-animation-injector')['defines'](function(){
ig['AtlasImage']=ig['Class']['extend']({
'init':function(_0x67c905){
this['path']=_0x67c905;

},'load':function(_0x36ef2d){
this['loadCallback']=_0x36ef2d||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache'];

},'onload':function(){
this['loaded']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['error']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

}
}),ig['packer']={
'textureJson':[],'textureAtlas':[],'jsonLoadStatus':[],'atlasLoadStatus':[],'textureExistStatus':[],'pathMap':{

},'initCallback':null,'initPacker':function(_0x51cbdf){
if(window['packerplugin']&&0x0<packerplugin['textures']['length']){
console['log']('Packer\x20Plugin\x201.0.9\x20is\x20enabled,\x20loading\x20'+packerplugin['textures']['length']+'\x20texture\x20atlases...'),ig['packer']['initCallback']=_0x51cbdf;
for(_0x51cbdf=0x0;
_0x51cbdf<packerplugin['textures']['length'];
_0x51cbdf++)this['textureExistStatus']['push'](0x1);
this['loadAllJson']();

}else console['log']('Packer\x20Plugin\x201.0.9\x20is\x20disabled,\x20loading\x20individual\x20images...'),_0x51cbdf();

},'loadAllJson':function(){
for(var _0x2f9732=0x0;
_0x2f9732<ig['packer']['textureExistStatus']['length'];
_0x2f9732++)0x1==ig['packer']['textureExistStatus'][_0x2f9732]&&(ig['packer']['textureJson']['push'](null),ig['packer']['textureAtlas']['push'](null),ig['packer']['jsonLoadStatus']['push'](0x1),ig['packer']['atlasLoadStatus']['push'](0x0),ig['packer']['textureJson'][_0x2f9732]=JSON['parse'](window['packerplugin']['json'][packerplugin['textures'][_0x2f9732]]));
ig['packer']['onLoadJsonComplete']();

},'onLoadJsonComplete':function(){
for(var _0x1eac48=0x0;
_0x1eac48<ig['packer']['textureJson']['length'];
_0x1eac48++){
var _0x479ade=ig['packer']['textureJson'][_0x1eac48],_0xa1b424;
for(_0xa1b424 in _0x479ade['frames'])ig['packer']['pathMap'][_0xa1b424]={
'path':_0xa1b424,'textureIndex':_0x1eac48
};
_0x479ade=new ig['AtlasImage']('media/graphics/packed/'+packerplugin['textures'][_0x1eac48]+'.png'),ig['packer']['textureAtlas'][_0x1eac48]=_0x479ade,ig['addResource'](_0x479ade);

}ig['packer']['initCallback']();

},'isImageInAtlas':function(_0x2e1061){
return Object['hasOwnProperty']['call'](ig['packer']['pathMap'],_0x2e1061)?!0x0:!0x1;

},'getAtlasImage':function(_0x5775be){
return _0x5775be=ig['packer']['pathMap'][_0x5775be]['textureIndex'],!ig['packer']['textureAtlas'][_0x5775be]['loaded']?null:ig['packer']['textureAtlas'][_0x5775be]['data'];

},'getFrameData':function(_0x3f5528){
return ig['packer']['textureJson'][ig['packer']['pathMap'][_0x3f5528]['textureIndex']]['frames'][_0x3f5528];

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x44c1c9,_0x186792,_0x25e4dd){
switch(_0x25e4dd){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x44c1c9,_0x186792);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x44c1c9,_0x186792);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x44c1c9,_0x186792);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x44c1c9,_0x186792);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x44c1c9,_0x186792);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x44c1c9,_0x186792);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x44c1c9,_0x186792);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x44c1c9,_0x186792);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x44c1c9,_0x186792);
default:return this['toAnchorDefault'](_0x44c1c9,_0x186792);

}
},'toAnchorDefault':function(_0x2273dc,_0x3bc24f){
return{
'x':_0x2273dc+(this['width']-this['originalWidth'])/0x2,'y':_0x3bc24f+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x3a41da,_0x23665e){
return{
'x':_0x3a41da+this['halfWidth'],'y':_0x23665e+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x4caf6e,_0x18b8cf){
return{
'x':_0x4caf6e,'y':_0x18b8cf+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x373621,_0x595455){
return{
'x':_0x373621+this['halfWidth'],'y':_0x595455
};

},'toAnchorRightMiddle':function(_0x31522d,_0x15da3d){
return{
'x':_0x31522d+this['width'],'y':_0x15da3d+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x355507,_0xc4f09e){
return{
'x':_0x355507+this['halfWidth'],'y':_0xc4f09e+this['height']
};

},'toAnchorTopLeft':function(_0x30e9e8,_0x4e7940){
return{
'x':_0x30e9e8,'y':_0x4e7940
};

},'toAnchorBottomLeft':function(_0x5e1e4d,_0x13dc19){
return{
'x':_0x5e1e4d,'y':_0x13dc19+this['height']
};

},'toAnchorTopRight':function(_0x2d46cc,_0x3dd2eb){
return{
'x':_0x2d46cc+this['width'],'y':_0x3dd2eb
};

},'toAnchorBottomRight':function(_0x57d6a6,_0x31b48b){
return{
'x':_0x57d6a6+this['width'],'y':_0x31b48b+this['height']
};

},'drawScaledImage':function(_0x42208f,_0xa5fd5f,_0x2bfd74,_0x12a326,_0x469b53,_0x2f5ae9,_0x4936e6,_0x2fc8d3,_0x314995){
_0x2f5ae9||(_0x2f5ae9=0x0),_0x4936e6||(_0x4936e6=0x0);
var _0x17aa50=ig['system']['context'];
_0x17aa50['save'](),_0x17aa50['translate'](_0xa5fd5f,_0x2bfd74),(0x1!=_0x12a326||0x1!=_0x469b53)&&_0x17aa50['scale'](_0x12a326,_0x469b53),_0x2fc8d3||(_0x2fc8d3=_0x42208f['width']),_0x314995||(_0x314995=_0x42208f['height']),_0x42208f['draw'](-_0x42208f['width']*_0x2f5ae9,-_0x42208f['height']*_0x4936e6,0x0,0x0,_0x2fc8d3,_0x314995),_0x17aa50['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0xcfaf08=window['innerWidth'],_0x4a6da9=window['innerHeight'],_0x30ec53=_0xcfaf08/_0x4a6da9,_0x218642=this['originalResolution']['x']/this['originalResolution']['y'],_0x560933=0x0,_0x26600a=0x0;
this['windowSize']=new Vector2(_0xcfaf08,_0x4a6da9),_0x30ec53<_0x218642?(_0x560933=this['originalResolution']['x'],_0x26600a=_0x560933/_0x30ec53,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x26600a/this['originalResolution']['y']):(_0x26600a=this['originalResolution']['y'],_0x560933=_0x26600a*_0x30ec53,ig['responsive']['scaleX']=_0x560933/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0xcfaf08/_0x560933,_0x4a6da9/_0x26600a),this['desktop']['actualResolution']=new Vector2(_0x560933,_0x26600a),this['mobile']['actualResolution']=new Vector2(_0x560933,_0x26600a),this['desktop']['actualSize']=new Vector2(_0xcfaf08,_0x4a6da9),this['mobile']['actualSize']=new Vector2(_0xcfaf08,_0x4a6da9),ig['responsive']['width']=_0x560933,ig['responsive']['height']=_0x26600a,ig['responsive']['halfWidth']=_0x560933/0x2,ig['responsive']['halfHeight']=_0x26600a/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0xac3848=0x0;
_0xac3848<this['coreDivsToResize']['length'];
_0xac3848++){
var _0x1e7f63=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xac3848]),_0x2377d6=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x353564=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x2377d6&&(_0x2377d6=0x0),0x0>_0x353564&&(_0x353564=0x0),ig['domHandler']['resizeOffset'](_0x1e7f63,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x2377d6,_0x353564);

}for(var _0x520b5a in this['adsToResize'])_0xac3848=ig['domHandler']['getElementById']('#'+_0x520b5a),_0x1e7f63=ig['domHandler']['getElementById']('#'+_0x520b5a+'-Box'),_0x2377d6=(window['innerWidth']-this['adsToResize'][_0x520b5a]['box-width'])/0x2+'px',_0x353564=(window['innerHeight']-this['adsToResize'][_0x520b5a]['box-height'])/0x2+'px',_0xac3848&&ig['domHandler']['css'](_0xac3848,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1e7f63&&ig['domHandler']['css'](_0x1e7f63,{
'left':_0x2377d6,'top':_0x353564
});
_0xac3848=ig['domHandler']['getElementById']('#canvas'),_0x1e7f63=ig['domHandler']['getOffsets'](_0xac3848),_0xac3848=_0x1e7f63['left'],_0x1e7f63=_0x1e7f63['top'],_0x2377d6=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x520b5a in this['dynamicClickableEntityDivs'])_0x353564=ig['domHandler']['getElementById']('#'+_0x520b5a),ig['domHandler']['css'](_0x353564,{
'float':'left','position':'absolute','left':Math['floor'](_0xac3848+this['dynamicClickableEntityDivs'][_0x520b5a]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x1e7f63+this['dynamicClickableEntityDivs'][_0x520b5a]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x520b5a]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x520b5a]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x520b5a]['font-size']&&ig['domHandler']['css'](_0x353564,{
'font-size':this['dynamicClickableEntityDivs'][_0x520b5a]['font-size']*_0x2377d6+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']()),0x1==ig['loader']['_drawStatus']&&(console['log']('redraw\x20loader'),ig['loader']['draw']());

},'resizeBabylon':function(){
var _0x1498e2=window['innerWidth'],_0x448041=window['innerHeight'],_0x152b81=_0x1498e2/_0x448041,_0x5954d5=ig['responsive']['originalWidth'],_0x1680a7=ig['responsive']['originalHeight'],_0x745af8=_0x5954d5/_0x1680a7,_0x48785b=Math['max'](_0x5954d5,_0x1680a7);
ig['ua']['mobile']&&(_0x48785b=0x280),minSize=Math['min'](_0x5954d5,_0x1680a7),_0x152b81>_0x745af8?(_0x448041>_0x1680a7&&(_0x448041=_0x1680a7),_0x1498e2=Math['floor'](window['innerWidth']/window['innerHeight']*_0x448041),_0x1498e2>_0x48785b&&(_0x1498e2=_0x48785b),_0x448041=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1498e2)):(_0x1498e2>_0x5954d5&&(_0x1498e2=_0x5954d5),_0x448041=Math['floor'](window['innerHeight']/window['innerWidth']*_0x1498e2),_0x448041>_0x48785b&&(_0x448041=_0x48785b),_0x1498e2=Math['floor'](window['innerWidth']/window['innerHeight']*_0x448041)),_0x5954d5=_0x152b81=0x1,window['innerWidth']>_0x48785b&&(_0x152b81=window['innerWidth']/_0x48785b),window['innerHeight']>_0x48785b&&(_0x5954d5=window['innerHeight']/_0x48785b),wgl['system']['engine']['setSize'](_0x1498e2,_0x448041),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x152b81,_0x5954d5)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x48785b&&(ig['gameScene']['zoomFactor']=_0x48785b/minSize),ig['wglW']=_0x1498e2,ig['wglH']=_0x448041,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x3a94db,_0x1d75b7,_0x365304){
this['parent'](_0x3a94db,_0x1d75b7,_0x365304),this['anchorType']='none',this['anchoredPositionX']=_0x3a94db,this['anchoredPositionY']=_0x1d75b7;

},'setAnchoredPosition':function(_0x85bcb1,_0x3756f7,_0x27a9cf){
_0x27a9cf||(_0x27a9cf='default'),this['anchorType']=_0x27a9cf,this['anchoredPositionX']=_0x85bcb1,this['anchoredPositionY']=_0x3756f7;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x1136b9=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x1136b9['x'],this['pos']['y']=_0x1136b9['y'];

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x3fe806,_0x37e5ef,_0x75c042,_0x63aa74){
this['r']=_0x3fe806||0x0,this['g']=_0x37e5ef||0x0,this['b']=_0x75c042||0x0,this['a']=_0x63aa74||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x355d0c=this['r']['toString'](0x10),_0x4b9899=this['g']['toString'](0x10),_0x5a1d6d=this['b']['toString'](0x10);
0x2>_0x355d0c['length'];
)_0x355d0c='0'+_0x355d0c;
for(;
0x2>_0x4b9899['length'];
)_0x4b9899='0'+_0x4b9899;
for(;
0x2>_0x5a1d6d['length'];
)_0x5a1d6d='0'+_0x5a1d6d;
return'#'+_0x355d0c+_0x4b9899+_0x5a1d6d;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

}),this['START_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0),console['log']('spawn\x20branding');

}
}),EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x2ba53c,_0x5cc5dd,_0x12c6d6){
this['parent'](_0x2ba53c,_0x5cc5dd,_0x12c6d6),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x2ba53c=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x5cc5dd=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x2ba53c['chain'](_0x5cc5dd),_0x2ba53c['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0xde4c51){
for(k in dynamicClickableEntityDivs)if(k==_0xde4c51)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4a922c,_0x204014,_0x50c1a7){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4a922c)?(ig['game']['showOverlay']([_0x4a922c]),$('#'+_0x4a922c)['find']('[href]')['attr']('href',_0x204014)):this['createClickableOutboundLayer'](_0x4a922c,_0x204014,'media/graphics/misc/invisible.png',_0x50c1a7));

},'createClickableOutboundLayer':function(_0x1f93c9,_0x7c69ff,_0x12c5fd,_0x365918){
var _0x4beb26=ig['$new']('div');
_0x4beb26['id']=_0x1f93c9,document['body']['appendChild'](_0x4beb26),_0x4beb26=$('#'+_0x4beb26['id']),_0x4beb26['css']('float','left'),_0x4beb26['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x1b3064=window['innerHeight']/mobileHeight,_0x1cd2d4=window['innerWidth']/mobileWidth;
_0x4beb26['css']('left',this['pos']['x']*_0x1cd2d4),_0x4beb26['css']('top',this['pos']['y']*_0x1b3064),_0x4beb26['css']('width',this['size']['x']*_0x1cd2d4),_0x4beb26['css']('height',this['size']['y']*_0x1b3064);

}else _0x1b3064=w/0x2-destW/0x2,_0x1cd2d4=h/0x2-destH/0x2,console['log'](_0x1b3064,_0x1cd2d4),_0x4beb26['css']('left',_0x1b3064+this['pos']['x']*multiplier),_0x4beb26['css']('top',_0x1cd2d4+this['pos']['y']*multiplier),_0x4beb26['css']('width',this['size']['x']*multiplier),_0x4beb26['css']('height',this['size']['y']*multiplier);
_0x365918?_0x4beb26['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x7c69ff+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x12c5fd+'\x27></a>'):_0x4beb26['html']('<a\x20href=\x27'+_0x7c69ff+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x12c5fd+'\x27></a>'),dynamicClickableEntityDivs[_0x1f93c9]={

},dynamicClickableEntityDivs[_0x1f93c9]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x1f93c9]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x1f93c9]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x1f93c9]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0x140168,_0x16d22d,_0x5b96da){
this['parent'](_0x140168,_0x16d22d,_0x5b96da),!ig['global']['wm']&&!isNaN(_0x5b96da['zIndex'])&&(this['zIndex']=_0x5b96da['zIndex']),_0x140168=Math['floor'](0x100*Math['random']()),_0x16d22d=Math['floor'](0x100*Math['random']()),_0x5b96da=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x140168+','+_0x5b96da+','+_0x16d22d+',1)';

},'clicked':function(_0x25620b){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x1e,this['releaseCallBack']=_0x25620b,this['checkCompleted']=!0x1;

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x5a18af){
this['pos']=new Vector2(_0x5a18af['pos']['x'],_0x5a18af['pos']['y']),this['size']=new Vector2(_0x5a18af['size']['x'],_0x5a18af['size']['y']);
var _0x4ced9c='more-games',_0x1e104d='www.google.com',_0xb6f4dc=!0x1;
_0x5a18af['div_layer_name']&&(_0x4ced9c=_0x5a18af['div_layer_name']),_0x5a18af['link']&&(_0x1e104d=_0x5a18af['link']),_0x5a18af['newWindow']&&(_0xb6f4dc=_0x5a18af['newWindow']),this['createClickableLayer'](_0x4ced9c,_0x1e104d,_0xb6f4dc);

},'createClickableLayer':function(_0x497899,_0x253431,_0x28c6d0){
this['identifier']=_0x497899;
var _0x266d32=ig['domHandler']['getElementById']('#'+_0x497899);
_0x266d32?(ig['domHandler']['show'](_0x266d32),ig['domHandler']['attr'](_0x266d32,'href',_0x253431)):this['createClickableOutboundLayer'](_0x497899,_0x253431,this['invisImagePath'],_0x28c6d0);

},'update':function(_0x250692,_0x2a8b18){
this['pos']['x']===_0x250692&&this['pos']['y']===_0x2a8b18||(this['pos']['x']=_0x250692,this['pos']['y']=_0x2a8b18,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x29cf6c,_0x286de3){
this['size']['x']=_0x29cf6c,this['size']['y']=_0x286de3;

},'createClickableOutboundLayer':function(_0x154282,_0x2afae5,_0x59d3ba,_0x5d6740){
var _0x229208=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x229208,'id',_0x154282);
var _0x585e3d=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x229208,'mousedown',function(_0x20b059){
_0x20b059['preventDefault']();

}),_0x5d6740?(ig['domHandler']['attr'](_0x585e3d,'href',_0x2afae5),ig['domHandler']['attr'](_0x585e3d,'target','_blank')):ig['domHandler']['attr'](_0x585e3d,'href',_0x2afae5),_0x2afae5=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x2afae5,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x2afae5,'src',_0x59d3ba),_0x59d3ba=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x5d6740=ig['domHandler']['getElementById']('#canvas'),_0x5d6740=ig['domHandler']['getOffsets'](_0x5d6740);
var _0x33b549=_0x5d6740['left'],_0x4ff6d0=_0x5d6740['top'];
console['log'](_0x5d6740['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5d6740=Math['floor'](_0x33b549+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4ff6d0=Math['floor'](_0x4ff6d0+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x33b549=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x59d3ba=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5d6740=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ff6d0=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x33b549=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59d3ba=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5d6740=ig['domHandler']['getElementById']('#canvas'),_0x5d6740=ig['domHandler']['getOffsets'](_0x5d6740),_0x33b549=_0x5d6740['left'],_0x4ff6d0=_0x5d6740['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5d6740=Math['floor'](_0x33b549+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ff6d0=Math['floor'](_0x4ff6d0+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x33b549=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x59d3ba=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5d6740=Math['floor'](_0x33b549+this['pos']['x']*_0x59d3ba)+'px',_0x4ff6d0=Math['floor'](_0x4ff6d0+this['pos']['y']*_0x59d3ba)+'px',_0x33b549=Math['floor'](this['size']['x']*_0x59d3ba)+'px',_0x59d3ba=Math['floor'](this['size']['y']*_0x59d3ba)+'px');
ig['domHandler']['css'](_0x229208,{
'float':'left','position':'absolute','left':_0x5d6740,'top':_0x4ff6d0,'width':_0x33b549,'height':_0x59d3ba,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x229208,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x585e3d,_0x2afae5),ig['domHandler']['appendChild'](_0x229208,_0x585e3d),ig['domHandler']['appendToBody'](_0x229208),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x154282]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x154282]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x154282]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x154282]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x154282]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x3a0b73,_0x5b9ac0,_0x3dda39){
this['parent'](_0x3a0b73,_0x5b9ac0,_0x3dda39);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x3dda39&&_0x3dda39['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x3dda39['div_layer_name']?_0x3dda39['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x23b5bd=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x23b5bd);

},'hide':function(){
var _0x2b0844=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x2b0844);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1ba952,_0x1c6bab,_0x440d70){
this['parent'](_0x1ba952,_0x1c6bab,_0x440d70);
if(_0x440d70)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1ba952=_0x440d70['div_layer_name'],console['log']('settings.centralize:',_0x440d70['centralize']),_0x440d70['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1ba952='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1ba952,'centralize':centralize
});

}catch(_0x4861de){
console['log'](_0x4861de);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'size':{
'x':0x64,'y':0x64
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x3cbc62,_0x533f34,_0x1907fe){
this['parent'](_0x3cbc62,_0x533f34,_0x1907fe),ig['global']['wm']||(this['div_layer_name']=_0x1907fe['div_layer_name']?_0x1907fe['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0xd6e9c3=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xd6e9c3&&ig['domHandler']['show'](_0xd6e9c3);

},'hide':function(){
var _0x1d677c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1d677c&&ig['domHandler']['hide'](_0x1d677c);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'name':'pointer','checkAgainst':ig['Entity']['TYPE']['BOTH'],'type':ig['Entity']['TYPE']['B'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'clicking':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5532ff){
this['objectArray']['push'](_0x5532ff);

},'clickObject':function(_0x34af13){
this['isFirstPressed']&&'function'==typeof _0x34af13['clicked']&&(_0x34af13['clicked'](),this['addToClickedObjectList'](_0x34af13)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x34af13['clicking']&&(_0x34af13['clicking'](),this['clicking']=!0x0),this['isReleased']&&'function'==typeof _0x34af13['released']&&(_0x34af13['released'](),this['removeFromClickedObjectList'](_0x34af13),this['clicking']=!0x1);

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x8ec356=null,_0x58d332=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x58d332&&(_0x58d332=this['objectArray'][a]['zIndex'],_0x8ec356=this['objectArray'][a]);
if(null!=_0x8ec356)null!=this['hoveringItem']?this['hoveringItem']!=_0x8ec356&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x8ec356['over']&&_0x8ec356['over']()):'function'==typeof _0x8ec356['over']&&_0x8ec356['over'](),this['hoveringItem']=_0x8ec356,this['clickObject'](_0x8ec356),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x8ec356=0x0;
_0x8ec356<this['clickedObjectList']['length'];
_0x8ec356++)_0x58d332=this['clickedObjectList'][_0x8ec356],'function'==typeof _0x58d332['releasedOutside']&&_0x58d332['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click');
if(this['isPressed']=ig['input']['state']('click'))this['clicking']=!0x0;
this['isReleased']&&(this['clicking']=!0x1);

},'addToClickedObjectList':function(_0x4d0549){
this['clickedObjectList']['push'](_0x4d0549);

},'removeFromClickedObjectList':function(_0x24760d){
for(var _0x87e40d=[],_0x20f6fd=0x0;
_0x20f6fd<this['clickedObjectList']['length'];
_0x20f6fd++){
var _0x328d1c=this['clickedObjectList'][_0x20f6fd];
_0x328d1c!=_0x24760d&&_0x87e40d['push'](_0x328d1c);

}this['clickedObjectList']=_0x87e40d;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x2036ea,_0x9afb08,_0x31e6e9){
this['parent'](_0x2036ea,_0x9afb08,_0x31e6e9);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x4eb1c5,_0x4a5a82,_0x53f579){
this['parent'](_0x4eb1c5,_0x4a5a82,_0x53f579),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x421e83){
for(k in dynamicClickableEntityDivs)if(k==_0x421e83)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x23c406,_0x3672ee,_0x132afe){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x23c406)?(ig['game']['showOverlay']([_0x23c406]),$('#'+_0x23c406)['find']('[href]')['attr']('href',_0x3672ee)):this['createClickableOutboundLayer'](_0x23c406,_0x3672ee,'media/graphics/misc/invisible.png',_0x132afe));

},'createClickableOutboundLayer':function(_0x3a58f7,_0x5c2ebc,_0x4d9b2d,_0x395689){
var _0x39ede5=ig['$new']('div');
_0x39ede5['id']=_0x3a58f7,document['body']['appendChild'](_0x39ede5),$('#'+_0x39ede5['id'])['css']('float','left'),$('#'+_0x39ede5['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x39ede5['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x39ede5['id'])['css']('position','absolute');
var _0x24ac49=w/0x2-destW/0x2,_0x52d8cf=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x39ede5['id'])['css']('left',this['pos']['x']),$('#'+_0x39ede5['id'])['css']('top',this['pos']['y'])):($('#'+_0x39ede5['id'])['css']('left',_0x24ac49+this['pos']['x']*multiplier),$('#'+_0x39ede5['id'])['css']('top',_0x52d8cf+this['pos']['y']*multiplier)),_0x395689?$('#'+_0x39ede5['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5c2ebc+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4d9b2d+'\x27></a>'):$('#'+_0x39ede5['id'])['html']('<a\x20href=\x27'+_0x5c2ebc+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4d9b2d+'\x27></a>'),dynamicClickableEntityDivs[_0x3a58f7]={

},dynamicClickableEntityDivs[_0x3a58f7]['width']=$('#'+_0x39ede5['id'])['width'](),dynamicClickableEntityDivs[_0x3a58f7]['height']=$('#'+_0x39ede5['id'])['height'](),dynamicClickableEntityDivs[_0x3a58f7]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x3a58f7]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x25ca9e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x25ca9e['length'];
i++)_0x25ca9e[i]!=this&&(_0x25ca9e[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x43313e=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x43313e['length'];
i++)_0x43313e[i]!=this&&(_0x43313e[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x5e383c,_0x209e91,_0x1eb61a){
this['parent'](_0x5e383c,_0x209e91,_0x1eb61a),console['log']('Opening\x20v1.0.4'),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['logoCacheSize']=Math['round'](0x2*logoSize),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0x3efcfd,_0x123abb,_0x4b0ae6,_0x7ee049,_0x426821){
return _0x3efcfd={
'x':_0x123abb,'y':_0x4b0ae6,'width':_0x7ee049,'height':_0x426821,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0x3efcfd
},this['objects']['push'](_0x3efcfd),_0x3efcfd;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x11b349=ig['system']['tick'];
_0x11b349>0x1/0x3c&&(_0x11b349=0x1/0x3c),this['updateLocalTween'](_0x11b349),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x59df60){

}
},'addLocalDelayedCall':function(_0x55a07c,_0x3f4b7f){
this['addLocalTweenTo'](null,{

},_0x55a07c,this['easeNone'],0x0,_0x3f4b7f);

},'addLocalTweenTo':function(_0x27a3c9,_0x14328e,_0x346dbf,_0x1457f6,_0x14e24d,_0x5efd3b){
'undefined'==typeof _0x14e24d&&(_0x14e24d=0x0),'undefined'==typeof _0x1457f6&&(_0x1457f6=this['easeNone']),'undefined'==typeof _0x5efd3b&&(_0x5efd3b=null),_0x346dbf={
'obj':_0x27a3c9,'endProperties':_0x14328e,'duration':_0x346dbf,'easing':_0x1457f6,'delay':_0x14e24d,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x5efd3b
};
for(var _0x5c1dc6 in _0x14328e)Object['hasOwnProperty']['call'](_0x14328e,_0x5c1dc6)&&(_0x346dbf['startProperties'][_0x5c1dc6]=_0x27a3c9[_0x5c1dc6],_0x346dbf['deltaProperties'][_0x5c1dc6]=_0x14328e[_0x5c1dc6]-_0x27a3c9[_0x5c1dc6]);
this['localTweens']['push'](_0x346dbf);

},'updateLocalTween':function(_0x1d1f83){
for(var _0x55b9d8=0x0;
_0x55b9d8<this['localTweens']['length'];
_0x55b9d8++){
var _0x344c69=this['localTweens'][_0x55b9d8];
if(0x0<_0x344c69['delay'])_0x344c69['delay']-=_0x1d1f83;
else{
_0x344c69['elapsed']+=_0x1d1f83;
for(var _0x5afe19 in _0x344c69['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x344c69['deltaProperties'],_0x5afe19)){
var _0x43c2eb=_0x344c69['deltaProperties'][_0x5afe19],_0x2b8bea=_0x344c69['startProperties'][_0x5afe19],_0x4404d5=_0x344c69['easing'],_0x44dbf2=_0x344c69['elapsed']/_0x344c69['duration'];
0x1<_0x44dbf2&&(_0x44dbf2=0x1),_0x44dbf2=_0x4404d5(_0x44dbf2),_0x344c69['obj'][_0x5afe19]=_0x2b8bea+_0x43c2eb*_0x44dbf2;

}if(_0x344c69['elapsed']>=_0x344c69['duration']&&(this['localTweens']['splice'](_0x55b9d8,0x1),_0x55b9d8--,_0x344c69['onComplete']))_0x344c69['onComplete']();

}
}
},'quadOut':function(_0x32e0a1){
return-_0x32e0a1*(_0x32e0a1-0x2);

},'quartOut':function(_0x5426e6){
return-(--_0x5426e6*_0x5426e6*_0x5426e6*_0x5426e6-0x1);

},'backOut':function(_0x5ee50a){
return(_0x5ee50a-=0x1)*_0x5ee50a*(2.70158*_0x5ee50a+1.70158)+0x1;

},'easeNone':function(_0x592ad2){
return _0x592ad2;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x484299=ig['system']['context'];
_0x484299['fillStyle']='#ffffff',_0x484299['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x484299=0x0;
_0x484299<this['objects']['length'];
_0x484299++){
var _0xc4b05d=this['objects'][_0x484299];
0x1<_0xc4b05d['alpha']&&(_0xc4b05d['alpha']=0x1);
if(0x0!=_0xc4b05d['scaleX']&&0x0!=_0xc4b05d['scaleY']&&0x0<_0xc4b05d['alpha'])this[_0xc4b05d['drawFunctionName']](_0xc4b05d);

}
}
},'drawLogoShield':function(_0x5cfe82){
if(!this['logoCanvas']){
this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=this['logoCacheSize'],this['logoCanvas']['height']=this['logoCacheSize'];
var _0x1d8567=this['logoCanvas']['getContext']('2d'),_0x3a158a=this['logoCacheSize'],_0x4f57a7=this['logoCacheSize'],_0x30de9b=0x0,_0xaab8e0=0x0;
_0x1d8567['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x1d8567['save'](),_0x1d8567['fillStyle']='#e35026',_0x1d8567['beginPath'](),_0x1d8567['moveTo'](_0x30de9b+0.06*_0x3a158a,_0xaab8e0),_0x1d8567['lineTo'](_0x30de9b+0.94*_0x3a158a,_0xaab8e0),_0x1d8567['lineTo'](_0x30de9b+0.86*_0x3a158a,_0xaab8e0+0.89*_0x4f57a7),_0x1d8567['lineTo'](_0x30de9b+0.5*_0x3a158a,_0xaab8e0+_0x4f57a7),_0x1d8567['lineTo'](_0x30de9b+0.14*_0x3a158a,_0xaab8e0+0.89*_0x4f57a7),_0x1d8567['closePath'](),_0x1d8567['fill'](),_0x1d8567['fillStyle']='#ee652b',_0x1d8567['beginPath'](),_0x1d8567['moveTo'](_0x30de9b+0.5*_0x3a158a,_0xaab8e0+0.07*_0x4f57a7),_0x1d8567['lineTo'](_0x30de9b+0.86*_0x3a158a,_0xaab8e0+0.07*_0x4f57a7),_0x1d8567['lineTo'](_0x30de9b+0.79*_0x3a158a,_0xaab8e0+0.84*_0x4f57a7),_0x1d8567['lineTo'](_0x30de9b+0.5*_0x3a158a,_0xaab8e0+0.92*_0x4f57a7),_0x1d8567['closePath'](),_0x1d8567['fill'](),_0x1d8567['restore']();

}_0x3a158a=_0x5cfe82['width']*_0x5cfe82['scaleX'],_0x4f57a7=_0x5cfe82['height']*_0x5cfe82['scaleY'],_0x30de9b=ig['system']['width']/0x2+_0x5cfe82['x']-_0x3a158a/0x2,_0xaab8e0=ig['system']['height']/0x2+_0x5cfe82['y']-_0x4f57a7/0x2,_0x1d8567=ig['system']['context'],_0x1d8567['globalAlpha']=_0x5cfe82['alpha'],_0x1d8567['drawImage'](this['logoCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x30de9b,_0xaab8e0,_0x3a158a,_0x4f57a7),_0x1d8567['globalAlpha']=0x1;

},'drawLetterM':function(_0x28f6b2){
if(!this['mCanvas']){
this['mCanvas']=ig['$new']('canvas'),this['mCanvas']['width']=this['logoCacheSize'],this['mCanvas']['height']=this['logoCacheSize'];
var _0x250cec=this['mCanvas']['getContext']('2d'),_0x4dec07=this['logoCacheSize'],_0x4b3be7=this['logoCacheSize'],_0x593c88=0x0,_0x1dacb6=0x0;
_0x250cec['save'](),_0x250cec['fillStyle']='#ffffff',_0x250cec['beginPath'](),_0x250cec['moveTo'](_0x593c88+0.25*_0x4dec07,_0x1dacb6+0.2*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.4*_0x4dec07,_0x1dacb6+0.2*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.5*_0x4dec07,_0x1dacb6+0.37*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.6*_0x4dec07,_0x1dacb6+0.2*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.75*_0x4dec07,_0x1dacb6+0.2*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.75*_0x4dec07,_0x1dacb6+0.7*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.6*_0x4dec07,_0x1dacb6+0.7*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.6*_0x4dec07,_0x1dacb6+0.45*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.5*_0x4dec07,_0x1dacb6+0.63*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.4*_0x4dec07,_0x1dacb6+0.45*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.4*_0x4dec07,_0x1dacb6+0.7*_0x4b3be7),_0x250cec['lineTo'](_0x593c88+0.25*_0x4dec07,_0x1dacb6+0.7*_0x4b3be7),_0x250cec['closePath'](),_0x250cec['fill'](),_0x250cec['restore']();

}_0x250cec=ig['system']['context'],_0x4dec07=_0x28f6b2['width']*_0x28f6b2['scaleX'],_0x4b3be7=_0x28f6b2['height']*_0x28f6b2['scaleY'],_0x593c88=ig['system']['width']/0x2+_0x28f6b2['x']-_0x4dec07/0x2,_0x1dacb6=ig['system']['height']/0x2+_0x28f6b2['y']-_0x4b3be7/0x2,_0x250cec['globalAlpha']=_0x28f6b2['alpha'],_0x250cec['drawImage'](this['mCanvas'],0x0,0x0,this['logoCacheSize'],this['logoCacheSize'],_0x593c88,_0x1dacb6,_0x4dec07,_0x4b3be7),_0x250cec['globalAlpha']=0x1;

},'drawText':function(_0x284183){
if(ig['splashLogoFontLoaded']){
var _0x2aefee=ig['system']['context'],_0x537a02=_0x284183['height']*_0x284183['scaleY'],_0x382560=ig['system']['width']/0x2+_0x284183['x'],_0x4a4724=ig['system']['height']/0x2+_0x284183['y'];
_0x2aefee['save'](),_0x2aefee['globalAlpha']=_0x284183['alpha'],_0x284183=Math['round'](0x73/0x98*_0x537a02);
var _0x55f70f=Math['round'](0x3e/0x98*_0x537a02);
_0x2aefee['textAlign']='left',_0x2aefee['fillStyle']='#316198',_0x2aefee['font']=_0x284183+'px\x20logofont',_0x2aefee_0x2aefee['font']=_0x55f70f+'px\x20logofont',_0x2aefee['fillText']('HTML5\x20gaming\x20solutions',_0x382560-0.02*_0x55f70f,_0x4a4724+_0x537a02-0.1*_0x55f70f),_0x2aefee['globalAlpha']=0x1,_0x2aefee['restore']();

}
},'drawCover':function(_0x209eaf){
var _0x5cb90e=ig['system']['context'],_0x43f417=ig['system']['width']/0x2+_0x209eaf['x'],_0x573e59=ig['system']['height']/0x2+_0x209eaf['y'];
_0x5cb90e['save'](),_0x5cb90e['globalAlpha']=_0x209eaf['alpha'],_0x5cb90e['fillStyle']='#ffffff',_0x5cb90e['fillRect'](_0x43f417-ig['system']['width']/0x2,_0x573e59-this['logoCacheSize']/0x2,ig['system']['width']/0x2,this['logoCacheSize']),_0x5cb90e['globalAlpha']=0x1,_0x5cb90e['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0xf228df=function(_0x1881ca,_0x6bcc4b){
document['addEventListener']?_0x1881ca['addEventListener']('scroll',_0x6bcc4b,!0x1):_0x1881ca['attachEvent']('scroll',_0x6bcc4b);

},_0x13f43a=function(_0x3189e2){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x3189e2)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x4ab35c=function(_0x1d7bdc,_0x2e0d89){
_0x1d7bdc['a']['style']['cssText']='max-width:none;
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
font:'+_0x2e0d89+';
';

},_0x2d9816=function(_0x1af26e){
var _0x4d1a86=_0x1af26e['a']['offsetWidth'],_0x2efb1b=_0x4d1a86+0x64;
return _0x1af26e['f']['style']['width']=_0x2efb1b+'px',_0x1af26e['c']['scrollLeft']=_0x2efb1b,_0x1af26e['b']['scrollLeft']=_0x1af26e['b']['scrollWidth']+0x64,_0x1af26e['g']!==_0x4d1a86?(_0x1af26e['g']=_0x4d1a86,!0x0):!0x1;

},_0x562bf8=function(_0x7d59a4,_0x56f0b2){
function _0x425fc0(){
var _0x34a5d4=_0x420e70;
_0x2d9816(_0x34a5d4)&&_0x34a5d4['a']['parentNode']&&_0x56f0b2(_0x34a5d4['g']);

}var _0x420e70=_0x7d59a4;
_0xf228df(_0x7d59a4['b'],_0x425fc0),_0xf228df(_0x7d59a4['c'],_0x425fc0),_0x2d9816(_0x7d59a4);

},_0x50ea99=function(_0x56a2af,_0x4826bf){
var _0x335525=_0x4826bf||{

};
this['family']=_0x56a2af,this['style']=_0x335525['style']||'normal',this['weight']=_0x335525['weight']||'normal',this['stretch']=_0x335525['stretch']||'normal';

},_0x44e6a4=function(){
return null===_0x1b22aa&&(_0x1b22aa=!!document['fonts']),_0x1b22aa;

},_0xa01c7f=function(){
if(null===_0x22804b){
var _0x562b43=document['createElement']('div');
try{
_0x562b43['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x38a4ca){

}_0x22804b=''!==_0x562b43['style']['font'];

}return _0x22804b;

},_0x2b3e34=function(_0x4336cd,_0x45d905){
return[_0x4336cd['style'],_0x4336cd['weight'],_0xa01c7f()?_0x4336cd['stretch']:'','100px',_0x45d905]['join']('\x20');

},_0x4f4590=null,_0x35245a=null,_0x22804b=null,_0x1b22aa=null;
_0x50ea99['prototype']['load']=function(_0x5719ec,_0x20decd){
var _0x36da4c=this,_0x15fb91=_0x5719ec||'BESbswy',_0x336655=0x0,_0x2f9274=_0x20decd||0xbb8,_0x3e992d=new Date()['getTime']();
return new Promise(function(_0x34d6d7,_0x8e4aa9){
var _0x4bda37;
if(_0x4bda37=_0x44e6a4())null===_0x35245a&&(_0x44e6a4()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4bda37=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x35245a=!!_0x4bda37&&0x25b>parseInt(_0x4bda37[0x1],0xa)):_0x35245a=!0x1),_0x4bda37=!_0x35245a;
if(_0x4bda37){
_0x4bda37=new Promise(function(_0x1f92b9,_0x3f6b5e){
function _0x1d9399(){
new Date()['getTime']()-_0x3e992d>=_0x2f9274?_0x3f6b5e(Error(''+_0x2f9274+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x2b3e34(_0x36da4c,'\x22'+_0x36da4c['family']+'\x22'),_0x15fb91)['then'](function(_0x4d6da6){
0x1<=_0x4d6da6['length']?_0x1f92b9():setTimeout(_0x1d9399,0x19);

},_0x3f6b5e);

}_0x1d9399();

});
var _0x1a36b3=new Promise(function(_0x55f5dd,_0x788437){
_0x336655=setTimeout(function(){
_0x788437(Error(''+_0x2f9274+'ms\x20timeout\x20exceeded'));

},_0x2f9274);

});
Promise['race']([_0x1a36b3,_0x4bda37])['then'](function(){
clearTimeout(_0x336655),_0x34d6d7(_0x36da4c);

},_0x8e4aa9);

}else{
var _0x4a2296=function(){
function _0x5b77f6(){
var _0x2db59b;
if(_0x2db59b=-0x1!=_0x57c54a&&-0x1!=_0x44e756||-0x1!=_0x57c54a&&-0x1!=_0x3155ef||-0x1!=_0x44e756&&-0x1!=_0x3155ef)(_0x2db59b=_0x57c54a!=_0x44e756&&_0x57c54a!=_0x3155ef&&_0x44e756!=_0x3155ef)||(null===_0x4f4590&&(_0x2db59b=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x4f4590=!!_0x2db59b&&(0x218>parseInt(_0x2db59b[0x1],0xa)||0x218===parseInt(_0x2db59b[0x1],0xa)&&0xb>=parseInt(_0x2db59b[0x2],0xa))),_0x2db59b=_0x4f4590&&(_0x57c54a==_0xc1d63d&&_0x44e756==_0xc1d63d&&_0x3155ef==_0xc1d63d||_0x57c54a==_0x440782&&_0x44e756==_0x440782&&_0x3155ef==_0x440782||_0x57c54a==_0x2fc39b&&_0x44e756==_0x2fc39b&&_0x3155ef==_0x2fc39b)),_0x2db59b=!_0x2db59b;
_0x2db59b&&(_0x5d1e88['parentNode']&&_0x5d1e88['parentNode']['removeChild'](_0x5d1e88),clearTimeout(_0x336655),_0x34d6d7(_0x36da4c));

}function _0x26815d(){
if(new Date()['getTime']()-_0x3e992d>=_0x2f9274)_0x5d1e88['parentNode']&&_0x5d1e88['parentNode']['removeChild'](_0x5d1e88),_0x8e4aa9(Error(''+_0x2f9274+'ms\x20timeout\x20exceeded'));
else{
var _0x3f70c2=document['hidden'];
if(!0x0===_0x3f70c2||void 0x0===_0x3f70c2)_0x57c54a=_0x5fcf1e['a']['offsetWidth'],_0x44e756=_0x2ba4d7['a']['offsetWidth'],_0x3155ef=_0x1b5e97['a']['offsetWidth'],_0x5b77f6();
_0x336655=setTimeout(_0x26815d,0x32);

}
}var _0x5fcf1e=new _0x13f43a(_0x15fb91),_0x2ba4d7=new _0x13f43a(_0x15fb91),_0x1b5e97=new _0x13f43a(_0x15fb91),_0x57c54a=-0x1,_0x44e756=-0x1,_0x3155ef=-0x1,_0xc1d63d=-0x1,_0x440782=-0x1,_0x2fc39b=-0x1,_0x5d1e88=document['createElement']('div');
_0x5d1e88['dir']='ltr',_0x4ab35c(_0x5fcf1e,_0x2b3e34(_0x36da4c,'sans-serif')),_0x4ab35c(_0x2ba4d7,_0x2b3e34(_0x36da4c,'serif')),_0x4ab35c(_0x1b5e97,_0x2b3e34(_0x36da4c,'monospace')),_0x5d1e88['appendChild'](_0x5fcf1e['a']),_0x5d1e88['appendChild'](_0x2ba4d7['a']),_0x5d1e88['appendChild'](_0x1b5e97['a']),document['body']['appendChild'](_0x5d1e88),_0xc1d63d=_0x5fcf1e['a']['offsetWidth'],_0x440782=_0x2ba4d7['a']['offsetWidth'],_0x2fc39b=_0x1b5e97['a']['offsetWidth'],_0x26815d(),_0x562bf8(_0x5fcf1e,function(_0x97cc0){
_0x57c54a=_0x97cc0,_0x5b77f6();

}),_0x4ab35c(_0x5fcf1e,_0x2b3e34(_0x36da4c,'\x22'+_0x36da4c['family']+'\x22,sans-serif')),_0x562bf8(_0x2ba4d7,function(_0x783647){
_0x44e756=_0x783647,_0x5b77f6();

}),_0x4ab35c(_0x2ba4d7,_0x2b3e34(_0x36da4c,'\x22'+_0x36da4c['family']+'\x22,serif')),_0x562bf8(_0x1b5e97,function(_0x52a024){
_0x3155ef=_0x52a024,_0x5b77f6();

}),_0x4ab35c(_0x1b5e97,_0x2b3e34(_0x36da4c,'\x22'+_0x36da4c['family']+'\x22,monospace'));

};
document['body']?_0x4a2296():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x4f3b99(){
document['removeEventListener']('DOMContentLoaded',_0x4f3b99),_0x4a2296();

}):document['attachEvent']('onreadystatechange',function _0x4d2653(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x4d2653),_0x4a2296();

});

}
});

},'object'===typeof module?module['exports']=_0x50ea99:(window['FontFaceObserver']=_0x50ea99,window['FontFaceObserver']['prototype']['load']=_0x50ea99['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x50ea99=document['createElement']('style'),_0x50ea99['type']='text/css',_0x50ea99['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x50ea99),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.controller')['requires']('impact.entity')['defines'](function(){
EntityController=ig['Entity']['extend']({
'_arrayButtons':[],'init':function(_0x5e9345,_0x441f15,_0x465a7a){
this['parent'](_0x5e9345,_0x441f15,_0x465a7a);

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'addButtonToArray':function(_0x4b30a7){
this['_arrayButtons']['push'](_0x4b30a7);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x39892a=0x0;
_0x39892a<this['_arrayButtons']['length'];
_0x39892a++)this['_arrayButtons'][_0x39892a]['enableClick']();

},'disableAllButtons':function(){
for(var _0x43b7ee=0x0;
_0x43b7ee<this['_arrayButtons']['length'];
_0x43b7ee++)this['_arrayButtons'][_0x43b7ee]['disableClick']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'_arrayText':[],'_globalAlpha':0x1,'_shadow':!0x1,'_alignLeft':!0x1,'init':function(_0x1290b7,_0x48d423,_0x1eac41){
this['parent'](_0x1290b7,_0x48d423,_0x1eac41),'undefined'==typeof wm&&_0x1eac41&&(this['name']=_0x1eac41['name'],this['useLanguageFile']=_0x1eac41['useLanguageFile'],this['languageFileSectionName']=_0x1eac41['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x1eac41['text']]:_0x1eac41['text'],this['fontSize']=_0x1eac41['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x1eac41['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x1eac41['fontWeight'],this['fontWeight']||(this['fontWeight']='normal'),this['fontColor']=_0x1eac41['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x1eac41['backgroundBorderColor'],this['backgroundColor']=_0x1eac41['backgroundColor'],this['backgroundHeight']=_0x1eac41['backgroundHeight']),this['modifyText']();

},'modifyText':function(){
this['_arrayText']=(this['text']+'')['split']('\x0a');

},'update':function(){
this['parent'](),0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill'](),this['modifyText']();

},'makeBlur':function(_0x238031,_0x5ec3d9){
this['tween']({
'_globalAlpha':_0x238031
},_0x5ec3d9,{
'onUpdate':function(){
this['_globalAlpha']=this['_globalAlpha'];

}['bind'](this),'onComplete':function(){
this['kill']();

}['bind'](this),'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['globalAlpha']=this['_globalAlpha'],this['_alignLeft']&&(ig['system']['context']['textAlign']='start'),this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa)),this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
if('undefined'==typeof wm){
if(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],0x0==this['_arrayText']['length'])this['_shadow']&&(ig['system']['context']['shadowColor']='black',ig['system']['context']['shadowOffsetX']=0x5,ig['system']['context']['shadowOffsetY']=0x6,ig['system']['context']['shadowBlur']=0x3),this['_alignLeft']?ig['system']['context']['fillText'](this['text'],this['pos']['x'],this['pos']['y']+this['size']['y']):ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']);
else{
for(var _0x1d1ffe=0x0;
_0x1d1ffe<this['_arrayText']['length'];
_0x1d1ffe++)this['_shadow']&&(ig['system']['context']['shadowColor']='black',ig['system']['context']['shadowOffsetX']=0x5,ig['system']['context']['shadowOffsetY']=0x6,ig['system']['context']['shadowBlur']=0x3),this['_alignLeft']?ig['system']['context']['fillText'](this['_arrayText'][_0x1d1ffe],this['pos']['x']-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']+_0x1d1ffe*this['fontSize']-ig['game']['screen']['y']):ig['system']['context']['fillText'](this['_arrayText'][_0x1d1ffe],this['pos']['x']-ig['system']['context']['measureText'](this['_arrayText'][_0x1d1ffe])['width']/0x2-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']+_0x1d1ffe*this['fontSize']-ig['game']['screen']['y']);

}
}ig['system']['context']['restore']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.cell')['requires']('impact.entity')['defines'](function(){
EntityCell=ig['Entity']['extend']({
'leftCell':null,'rightCell':null,'upCell':null,'downCell':null,'posOnBoard':{
'row':0x0,'col':0x0
},'scaleResponsive':0x1,'originAnchoredPosition':{
'x':0x0,'y':0x0
},'init':function(_0x56f404,_0x3125cb,_0x42ada3){
this['parent'](_0x56f404,_0x3125cb,_0x42ada3);

},'show':function(_0x3e8e80,_0x3cb772,_0x154b90,_0x1528b7){
this['tween']({
'currentAnim':{
'alpha':_0x154b90||0x1
}
},_0x3e8e80||0.1,{
'delay':_0x3cb772||0x0,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
_0x1528b7&&_0x1528b7();

}
})['start']();

},'hide':function(_0x31b8e1,_0x59e6a9,_0x53da09){
this['tween']({
'currentAnim':{
'alpha':_0x53da09||0x0
}
},_0x31b8e1||0.1,{
'delay':_0x59e6a9||0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'setLeftCell':function(_0x2677f8){
this['leftCell']=_0x2677f8;

},'setRightCell':function(_0x201769){
this['rightCell']=_0x201769;

},'setUpCell':function(_0x4f2a24){
this['upCell']=_0x4f2a24;

},'setDownCell':function(_0x1d2a35){
this['downCell']=_0x1d2a35;

},'getLeftCell':function(){
return this['leftCell'];

},'getRightCell':function(){
return this['rightCell'];

},'getUpCell':function(){
return this['upCell'];

},'getDownCell':function(){
return this['downCell'];

},'haveUpCell':function(){
return this['upCell']?!0x0:!0x1;

},'haveRightCell':function(){
return this['rightCell']?!0x0:!0x1;

},'haveLeftCell':function(){
return this['leftCell']?!0x0:!0x1;

},'haveDownCell':function(){
return this['downCell']?!0x0:!0x1;

},'isSameCell':function(_0x10e735){
return null==_0x10e735?!0x1:this['posOnBoard']['row']==_0x10e735['posOnBoard']['row']&&this['posOnBoard']['col']==_0x10e735['posOnBoard']['col']?!0x0:!0x1;

},'getAllCellsAround':function(){
var _0x3545e8=[];
return _0x3545e8['push'](null),_0x3545e8['push'](null),_0x3545e8['push'](null),_0x3545e8['push'](null),_0x3545e8['push'](null),_0x3545e8['push'](null),_0x3545e8['push'](null),_0x3545e8['push'](null),this['upCell']&&(_0x3545e8[0x1]=this['upCell'],this['upCell']['leftCell']&&(_0x3545e8[0x0]=this['upCell']['leftCell']),this['upCell']['rightCell']&&(_0x3545e8[0x2]=this['upCell']['rightCell'])),this['rightCell']&&(_0x3545e8[0x3]=this['rightCell'],this['rightCell']['upCell']&&(_0x3545e8[0x2]=this['rightCell']['upCell']),this['rightCell']['downCell']&&(_0x3545e8[0x4]=this['rightCell']['downCell'])),this['downCell']&&(_0x3545e8[0x5]=this['downCell'],this['downCell']['rightCell']&&(_0x3545e8[0x4]=this['downCell']['rightCell']),this['downCell']['leftCell']&&(_0x3545e8[0x6]=this['downCell']['leftCell'])),this['leftCell']&&(_0x3545e8[0x7]=this['leftCell'],this['leftCell']['upCell']&&(_0x3545e8[0x0]=this['leftCell']['upCell']),this['leftCell']['downCell']&&(_0x3545e8[0x6]=this['leftCell']['downCell'])),_0x3545e8;

},'get4CellArounds':function(){
var _0x3be7fc=[];
return this['leftCell']&&_0x3be7fc['push'](this['leftCell']),this['upCell']&&_0x3be7fc['push'](this['upCell']),this['rightCell']&&_0x3be7fc['push'](this['rightCell']),this['downCell']&&_0x3be7fc['push'](this['downCell']),_0x3be7fc;

},'isNeighborOf':function(_0x4c8f7c){
_0x4c8f7c=_0x4c8f7c['getAllCellsAround']();
for(var _0x2b6ce0=0x0;
_0x2b6ce0<_0x4c8f7c['length'];
_0x2b6ce0++)if(this['isSameCell'](_0x4c8f7c[_0x2b6ce0]))return!0x0;
return!0x1;

},'highlight':function(){
this['enableHighlight']=!0x0;

},'draw':function(){
this['parent']();
if(this['enableHighlight']){
var _0x5c7568=ig['system']['context'];
_0x5c7568['save'](),_0x5c7568['fillStyle']='rgba(70,70,70,0.3)',_0x5c7568['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']),_0x5c7568['restore'](),this['enableHighlight']=!0x1;

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.cell-normal')['requires']('game.entities.ingame.cell')['defines'](function(){
EntityCellNormal=EntityCell['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/maps/cell.png',0xaa,0xaa),'size':{
'x':0xaa,'y':0xaa
},'item':null,'canMoveItemToThis':!0x0,'init':function(_0x94d95a,_0x4dab91,_0x58467f){
this['parent'](_0x94d95a,_0x4dab91,_0x58467f),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'updateScaleResponsive':function(_0x5c5e50){
this['scaleResponsive']=_0x5c5e50,this['setScale'](this['scaleResponsive'],this['scaleResponsive']),this['anchoredPositionX']=this['originAnchoredPosition']['x']*this['scaleResponsive'],this['anchoredPositionY']=this['originAnchoredPosition']['y']*this['scaleResponsive'],this['item']&&this['item']['updateScaleResponsive'](this['scaleResponsive']);

},'clicked':function(){
this['isClicked']=!0x1,!this['isClicked']&&this['_parent']&&(this['isClicked']=!0x0,this['_parent']['clickCell'](this));

},'enableMove':function(){

},'disableMove':function(){

},'setItem':function(_0x2a1b06){
this['item']=_0x2a1b06;

},'removeItem':function(){
this['item']=null,this['canMoveItemToThis']=!0x0;

},'getItem':function(){
return this['item'];

},'haveItem':function(){
return this['item']?!0x0:!0x1;

},'killItem':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.item')['requires']('impact.entity')['defines'](function(){
EntityItem=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['NEVER'],'level':0x1,'nameItem':'tomato','cell':null,'pointer':null,'zIndex':0x5,'enableClicked':!0x0,'preCellTutor':null,'tarCellTutor':null,'enableTweenItem':!0x1,'init':function(_0x4a7d7e,_0xd0a4fb,_0x18a8b3){
this['parent'](_0x4a7d7e,_0xd0a4fb,_0x18a8b3),scaleValue=ig['ua']['mobile']?ig['game']['scaleOnMobile']:ig['game']['scaleOnDesktop'],this['_size']=this['size'],this['setScale'](scaleValue[ig['game']['numberCellWidthOfMap']],scaleValue[ig['game']['numberCellWidthOfMap']]);

},'update':function(){
this['parent'](),this['updatePos']();

},'updatePos':function(){
this['cell']&&(this['pos']={
'x':this['cell']['pos']['x']+this['cell']['size']['x']/0x2-this['size']['x']/0x2,'y':this['cell']['pos']['y']+this['cell']['size']['y']/0x2-this['size']['y']/0x2
});

},'getNameItem':function(){
return this['nameItem'];

},'getLevel':function(){
return this['level'];

},'setCell':function(_0x4b1dc2){
this['cell']=_0x4b1dc2,_0x4b1dc2['item']=this;

},'removeCell':function(){
this['cell']&&(this['cell']['item']=null),this['cell']=null;

},'isSameItem':function(_0x1a6a6a){
var _0xc6e717=!0x1;
return 0x1==this['getLevel']()&&0x1==_0x1a6a6a['getLevel']()?this['getNameItem']()==_0x1a6a6a['getNameItem']()&&(_0xc6e717=!0x0):0x2==this['getLevel']()&&0x2==_0x1a6a6a['getLevel']()&&(_0xc6e717=!0x0),_0xc6e717;

},'tweenItem':function(_0x5e7a50){
_0x5e7a50['_size']['x']=0x96,_0x5e7a50['_size']['y']=0x96,_0x5e7a50['tween']({
'scale':{
'x':1.05,'y':1.05
}
},0.3,{
'onUpdate':function(_0x4cde07){
this['enableTweenItem']&&_0x4cde07['setScale'](_0x4cde07['scale']['x'],_0x4cde07['scale']['y']);

}['bind'](this,_0x5e7a50),'onComplete':function(_0x2e6e47){
_0x2e6e47['tween']({
'scale':{
'x':0.95,'y':0.95
}
},0.3,{
'onUpdate':function(_0x52df3a){
this['enableTweenItem']&&_0x52df3a['setScale'](_0x52df3a['scale']['x'],_0x52df3a['scale']['y']);

}['bind'](this,_0x2e6e47),'onComplete':function(_0x1ca474){
_0x1ca474['stopTweens'](),this['tweenItem'](_0x1ca474),this['enableTweenItem']=!0x1;

}['bind'](this,_0x2e6e47)
})['start']();

}['bind'](this,_0x5e7a50)
})['start']();

},'clicked':function(){
!ig['game']['isWin']&&!ig['game']['isPaused']&&(!ig['game']['isGameover']&&this['enableClicked'])&&(this['cell']&&(this['cell']['item']=null),this['cell']=null,this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0],this['zIndex']=0x270f,ig['game']['sortEntitiesDeferred'](),ig['soundHandler']['sfxPlayer']['play']('select'));

},'clicking':function(){
if(!ig['game']['isWin']&&!ig['game']['isPaused']){
if(ig['game']['isGameover'])this['released']();
else{
if(this['enableClicked']&&this['pointer']){
this['pos']={
'x':this['pointer']['pos']['x']-this['size']['x']/0x2,'y':this['pointer']['pos']['y']-this['size']['y']/0x2
};
var _0x3b54bd=null,_0x22a260=ig['game']['getEntitiesByType'](EntityMap)[0x0];
_0x22a260||(_0x22a260=ig['game']['getEntitiesByType'](EntityTutorial)[0x0]);
if(_0x22a260){
var _0x224330=_0x22a260['listRows'][0x0][0x0],_0x3b54bd=Math['floor']((this['pos']['x']+this['size']['x']/0x2-_0x224330['pos']['x'])/_0x224330['size']['x']),_0x224330=Math['floor']((this['pos']['y']+this['size']['y']/0x2-_0x224330['pos']['y'])/_0x224330['size']['y']);
0x0>_0x3b54bd?_0x3b54bd=0x0:_0x3b54bd>_0x22a260['listRows'][0x0]['length']-0x1&&(_0x3b54bd=_0x22a260['listRows'][0x0]['length']-0x1),0x0>_0x224330?_0x224330=0x0:_0x224330>_0x22a260['listRows']['length']-0x1&&(_0x224330=_0x22a260['listRows']['length']-0x1),_0x3b54bd=_0x22a260['listRows'][_0x224330][_0x3b54bd];

}if(this['tarCellTutor']){
if(_0x3b54bd['isSameCell'](this['tarCellTutor'])){
if(_0x224330=ig['game']['getEntitiesByType'](EntityTutorial)[0x0])_0x224330['enableTweenItem']=!0x0;

}else{
if(_0x224330=ig['game']['getEntitiesByType'](EntityTutorial)[0x0])_0x224330['enableTweenItem']=!0x1;

}
}_0x3b54bd['highlight']();
if(_0x3b54bd&&!_0x3b54bd['getItem']()){
_0x224330=0x3;
if(0x1!=this['getLevel']()&&(_0x22a260=ig['game']['getEntitiesByType'](EntityMap)[0x0]))_0x224330=_0x22a260['infoMap']['numberTypeItems'];
for(var _0x186db0=0x1,_0x47b598=null,_0x22a260=[],_0x47b598=_0x3b54bd;
_0x47b598['haveUpCell']();
){
var _0x47b598=_0x47b598['getUpCell'](),_0x33a7d2=_0x47b598['getItem']();
if(null!=_0x33a7d2){
if(this['isSameItem'](_0x33a7d2))_0x186db0++,_0x22a260['push'](_0x33a7d2);
else break;

}else break;

}for(_0x47b598=_0x3b54bd;
_0x47b598['haveDownCell']();
)if(_0x47b598=_0x47b598['getDownCell'](),_0x33a7d2=_0x47b598['getItem'](),null!=_0x33a7d2){
if(this['isSameItem'](_0x33a7d2))_0x186db0++,_0x22a260['push'](_0x33a7d2);
else break;

}else break;
if(_0x186db0==_0x224330){
for(_0x3b54bd=0x0;
_0x3b54bd<_0x22a260['length'];
_0x3b54bd++)_0x22a260[_0x3b54bd]['enableTweenItem']=!0x0;

}else{
_0x186db0=0x1,_0x22a260=[];
for(_0x47b598=_0x3b54bd;
_0x47b598['haveLeftCell']();
)if(_0x47b598=_0x47b598['getLeftCell'](),_0x33a7d2=_0x47b598['getItem'](),null!=_0x33a7d2){
if(this['isSameItem'](_0x33a7d2))_0x186db0++,_0x22a260['push'](_0x33a7d2);
else break;

}else break;
for(_0x47b598=_0x3b54bd;
_0x47b598['haveRightCell']();
)if(_0x47b598=_0x47b598['getRightCell'](),_0x33a7d2=_0x47b598['getItem'](),null!=_0x33a7d2){
if(this['isSameItem'](_0x33a7d2))_0x186db0++,_0x22a260['push'](_0x33a7d2);
else break;

}else break;
if(_0x186db0==_0x224330){
for(_0x3b54bd=0x0;
_0x3b54bd<_0x22a260['length'];
_0x3b54bd++)_0x22a260[_0x3b54bd]['enableTweenItem']=!0x0;

}
}
}
}
}
}
},'released':function(){
if(!ig['game']['isWin']&&this['enableClicked']){
ig['game']['isGameover']||ig['soundHandler']['sfxPlayer']['play']('select'),this['removeCell']();
var _0x307197=null;
this['pointer']=null,this['zIndex']=0xa;
var _0x20fd56=ig['game']['getEntitiesByType'](EntityMap)[0x0];
_0x20fd56||(_0x20fd56=ig['game']['getEntitiesByType'](EntityTutorial)[0x0]);
if(_0x20fd56){
var _0x3120b7=_0x20fd56['listRows'][0x0][0x0],_0x5a5e51=Math['floor']((this['pos']['x']+this['size']['x']/0x2-_0x3120b7['pos']['x'])/_0x3120b7['size']['x']),_0x3120b7=Math['floor']((this['pos']['y']+this['size']['y']/0x2-_0x3120b7['pos']['y'])/_0x3120b7['size']['y']);
0x0>_0x5a5e51?_0x5a5e51=0x0:_0x5a5e51>_0x20fd56['listRows'][0x0]['length']-0x1&&(_0x5a5e51=_0x20fd56['listRows'][0x0]['length']-0x1),0x0>_0x3120b7?_0x3120b7=0x0:_0x3120b7>_0x20fd56['listRows']['length']-0x1&&(_0x3120b7=_0x20fd56['listRows']['length']-0x1),_0x307197=_0x20fd56['listRows'][_0x3120b7][_0x5a5e51];

}if(null!=this['preCellTutor']&&this['tarCellTutor']&&!_0x307197['isSameCell'](this['tarCellTutor']))this['setCell'](this['preCellTutor']);
else{
if(_0x307197['haveItem']()){
_0x5a5e51=null,_0x3120b7=_0x307197['get4CellArounds']();
for(_0x307197=0x0;
_0x307197<_0x3120b7['length'];
_0x307197++)if(_0x3120b7[_0x307197]['haveItem']()){
for(var _0x45f573=_0x3120b7[_0x307197]['get4CellArounds'](),_0x58dc52=0x0;
_0x58dc52<_0x45f573['length'];
_0x58dc52++)_0x3120b7['push'](_0x45f573[_0x58dc52]);

}else{
_0x5a5e51=_0x3120b7[_0x307197];
break;

}_0x307197=_0x5a5e51;

}this['setCell'](_0x307197),_0x20fd56&&_0x20fd56['checkMerge'](_0x307197);

}
}
},'enableClick':function(){
this['enableClicked']=!0x0;

},'disableClick':function(){
this['enableClicked']=!0x1;

},'show':function(_0x5f0285,_0x5a7f0d,_0x2d7204,_0x4ccc76){
this['tween']({
'currentAnim':{
'alpha':_0x2d7204||0x1
}
},_0x5f0285||0.1,{
'delay':_0x5a7f0d||0x0,'easing':ig['Tween']['Easing']['Back']['EaseOut'],'onComplete':function(){
_0x4ccc76&&_0x4ccc76();

}
})['start']();

},'hide':function(_0x4bcf7b,_0x3df422,_0x1f1038){
this['tween']({
'currentAnim':{
'alpha':_0x1f1038||0x0
}
},_0x4bcf7b||0.1,{
'delay':_0x3df422||0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.item-level1')['requires']('game.entities.ingame.item')['defines'](function(){
EntityItemLevel1=EntityItem['extend']({
'level':0x1,'nameItem':'tomato','images':{
'0':new ig['Image']('media/graphics/sprites/items/level1/cheese.png'),0x1:new ig['Image']('media/graphics/sprites/items/level1/onion.png'),0x2:new ig['Image']('media/graphics/sprites/items/level1/red_cabbage.png'),0x3:new ig['Image']('media/graphics/sprites/items/level1/spinach.png'),0x4:new ig['Image']('media/graphics/sprites/items/level1/tomato.png'),0x5:new ig['Image']('media/graphics/sprites/items/level1/avocado.png'),0x6:new ig['Image']('media/graphics/sprites/items/level1/beef.png'),0x7:new ig['Image']('media/graphics/sprites/items/level1/bell-pepper.png'),0x8:new ig['Image']('media/graphics/sprites/items/level1/black-olive.png'),0x9:new ig['Image']('media/graphics/sprites/items/level1/broccoli.png'),0xa:new ig['Image']('media/graphics/sprites/items/level1/carrot.png'),0xb:new ig['Image']('media/graphics/sprites/items/level1/cucumber.png'),0xc:new ig['Image']('media/graphics/sprites/items/level1/egg.png'),0xd:new ig['Image']('media/graphics/sprites/items/level1/egg-plant.png'),0xe:new ig['Image']('media/graphics/sprites/items/level1/mozzarella.png'),0xf:new ig['Image']('media/graphics/sprites/items/level1/mushroom.png'),0x10:new ig['Image']('media/graphics/sprites/items/level1/pasta.png'),0x11:new ig['Image']('media/graphics/sprites/items/level1/salmon.png'),0x12:new ig['Image']('media/graphics/sprites/items/level1/tofu.png'),0x13:new ig['Image']('media/graphics/sprites/items/level1/walnut.png'),0x14:new ig['Image']('media/graphics/sprites/items/level1/arugula.png'),0x15:new ig['Image']('media/graphics/sprites/items/level1/lettuce.png')
},'init':function(_0x466794,_0x5976d5,_0x5af2cc){
this['parent'](_0x466794,_0x5976d5,_0x5af2cc),this['initData'](),this['createImage']();

},'initData':function(){
this['imgs']={

},this['imgs'][_STRINGS['Name_Item']['CHEESE']]=this['images'][0x0],this['imgs'][_STRINGS['Name_Item']['ONION']]=this['images'][0x1],this['imgs'][_STRINGS['Name_Item']['RED_CABBAGE']]=this['images'][0x2],this['imgs'][_STRINGS['Name_Item']['SPINACH']]=this['images'][0x3],this['imgs'][_STRINGS['Name_Item']['TOMATO']]=this['images'][0x4],this['imgs'][_STRINGS['Name_Item']['AVOCADO']]=this['images'][0x5],this['imgs'][_STRINGS['Name_Item']['BEEF']]=this['images'][0x6],this['imgs'][_STRINGS['Name_Item']['BELL_PEPPER']]=this['images'][0x7],this['imgs'][_STRINGS['Name_Item']['BLACK_OLIVE']]=this['images'][0x8],this['imgs'][_STRINGS['Name_Item']['BROCCOLI']]=this['images'][0x9],this['imgs'][_STRINGS['Name_Item']['CARROT']]=this['images'][0xa],this['imgs'][_STRINGS['Name_Item']['CUCUMBER']]=this['images'][0xb],this['imgs'][_STRINGS['Name_Item']['EGG']]=this['images'][0xc],this['imgs'][_STRINGS['Name_Item']['EGG_PLANT']]=this['images'][0xd],this['imgs'][_STRINGS['Name_Item']['MOZZARELLA']]=this['images'][0xe],this['imgs'][_STRINGS['Name_Item']['MUSHROOM']]=this['images'][0xf],this['imgs'][_STRINGS['Name_Item']['PASTA']]=this['images'][0x10],this['imgs'][_STRINGS['Name_Item']['SALMON']]=this['images'][0x11],this['imgs'][_STRINGS['Name_Item']['TOFU']]=this['images'][0x12],this['imgs'][_STRINGS['Name_Item']['WALNUT']]=this['images'][0x13],this['imgs'][_STRINGS['Name_Item']['ARUGULA']]=this['images'][0x14],this['imgs'][_STRINGS['Name_Item']['LETTUCE']]=this['images'][0x15];

},'createImage':function(){
var _0x3a5d06=this['imgs'][this['nameItem']];
this['animSheet']=new ig['AnimationSheet'](_0x3a5d06['path'],_0x3a5d06['width'],_0x3a5d06['height']),this['size']={
'x':_0x3a5d06['width'],'y':_0x3a5d06['height']
},this['addAnim']('idle',0x1,[0x0]),_0x3a5d06=ig['ua']['mobile']?ig['game']['scaleOnMobile']:ig['game']['scaleOnDesktop'],this['_size']=this['size'],this['setScale'](_0x3a5d06[ig['game']['numberCellWidthOfMap']],_0x3a5d06[ig['game']['numberCellWidthOfMap']]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.item-level2')['requires']('game.entities.ingame.item')['defines'](function(){
EntityItemLevel2=EntityItem['extend']({
'level':0x2,'nameItem':'tomato','images':{
'0':new ig['Image']('media/graphics/sprites/items/level2/cheese.png'),0x1:new ig['Image']('media/graphics/sprites/items/level2/onion.png'),0x2:new ig['Image']('media/graphics/sprites/items/level2/red_cabbage.png'),0x3:new ig['Image']('media/graphics/sprites/items/level2/spinach.png'),0x4:new ig['Image']('media/graphics/sprites/items/level2/tomato.png'),0x5:new ig['Image']('media/graphics/sprites/items/level2/avocado.png'),0x6:new ig['Image']('media/graphics/sprites/items/level2/beef.png'),0x7:new ig['Image']('media/graphics/sprites/items/level2/bell-pepper.png'),0x8:new ig['Image']('media/graphics/sprites/items/level2/black-olive.png'),0x9:new ig['Image']('media/graphics/sprites/items/level2/broccoli.png'),0xa:new ig['Image']('media/graphics/sprites/items/level2/carrot.png'),0xb:new ig['Image']('media/graphics/sprites/items/level2/cucumber.png'),0xc:new ig['Image']('media/graphics/sprites/items/level2/egg.png'),0xd:new ig['Image']('media/graphics/sprites/items/level2/egg-plant.png'),0xe:new ig['Image']('media/graphics/sprites/items/level2/mozzarella.png'),0xf:new ig['Image']('media/graphics/sprites/items/level2/mushroom.png'),0x10:new ig['Image']('media/graphics/sprites/items/level2/pasta.png'),0x11:new ig['Image']('media/graphics/sprites/items/level2/salmon.png'),0x12:new ig['Image']('media/graphics/sprites/items/level2/tofu.png'),0x13:new ig['Image']('media/graphics/sprites/items/level2/walnut.png'),0x14:new ig['Image']('media/graphics/sprites/items/level2/arugula.png'),0x15:new ig['Image']('media/graphics/sprites/items/level2/lettuce.png')
},'init':function(_0x378dd8,_0x21dd53,_0x17b61c){
this['parent'](_0x378dd8,_0x21dd53,_0x17b61c),this['initData'](),this['createImage']();

},'initData':function(){
this['imgs']={

},this['imgs'][_STRINGS['Name_Item']['CHEESE']]=this['images'][0x0],this['imgs'][_STRINGS['Name_Item']['ONION']]=this['images'][0x1],this['imgs'][_STRINGS['Name_Item']['RED_CABBAGE']]=this['images'][0x2],this['imgs'][_STRINGS['Name_Item']['SPINACH']]=this['images'][0x3],this['imgs'][_STRINGS['Name_Item']['TOMATO']]=this['images'][0x4],this['imgs'][_STRINGS['Name_Item']['AVOCADO']]=this['images'][0x5],this['imgs'][_STRINGS['Name_Item']['BEEF']]=this['images'][0x6],this['imgs'][_STRINGS['Name_Item']['BELL_PEPPER']]=this['images'][0x7],this['imgs'][_STRINGS['Name_Item']['BLACK_OLIVE']]=this['images'][0x8],this['imgs'][_STRINGS['Name_Item']['BROCCOLI']]=this['images'][0x9],this['imgs'][_STRINGS['Name_Item']['CARROT']]=this['images'][0xa],this['imgs'][_STRINGS['Name_Item']['CUCUMBER']]=this['images'][0xb],this['imgs'][_STRINGS['Name_Item']['EGG']]=this['images'][0xc],this['imgs'][_STRINGS['Name_Item']['EGG_PLANT']]=this['images'][0xd],this['imgs'][_STRINGS['Name_Item']['MOZZARELLA']]=this['images'][0xe],this['imgs'][_STRINGS['Name_Item']['MUSHROOM']]=this['images'][0xf],this['imgs'][_STRINGS['Name_Item']['PASTA']]=this['images'][0x10],this['imgs'][_STRINGS['Name_Item']['SALMON']]=this['images'][0x11],this['imgs'][_STRINGS['Name_Item']['TOFU']]=this['images'][0x12],this['imgs'][_STRINGS['Name_Item']['WALNUT']]=this['images'][0x13],this['imgs'][_STRINGS['Name_Item']['ARUGULA']]=this['images'][0x14],this['imgs'][_STRINGS['Name_Item']['LETTUCE']]=this['images'][0x15];

},'createImage':function(){
var _0x55177a=this['imgs'][this['nameItem']];
this['animSheet']=new ig['AnimationSheet'](_0x55177a['path'],_0x55177a['width'],_0x55177a['height']),this['size']={
'x':_0x55177a['width'],'y':_0x55177a['height']
},this['addAnim']('idle',0x1,[0x0]),scaleValue=ig['ua']['mobile']?ig['game']['scaleOnMobile']:ig['game']['scaleOnDesktop'],this['_size']=this['size'],this['setScale'](scaleValue[ig['game']['numberCellWidthOfMap']],scaleValue[ig['game']['numberCellWidthOfMap']]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.item-level3')['requires']('game.entities.ingame.item')['defines'](function(){
EntityItemLevel3=EntityItem['extend']({
'type':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['NEVER'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/items/level2/cheese.png',0x66,0x60),'size':{
'x':0x66,'y':0x60
},'level':0x3,'currentGameLevel':0x1,'imgs':{
0x1:new ig['Image']('media/graphics/sprites/items/level3/final-level1.png'),0x2:new ig['Image']('media/graphics/sprites/items/level3/final-level2.png'),0x3:new ig['Image']('media/graphics/sprites/items/level3/final-level3.png'),0x4:new ig['Image']('media/graphics/sprites/items/level3/final-level4.png'),0x5:new ig['Image']('media/graphics/sprites/items/level3/final-level5.png'),0x6:new ig['Image']('media/graphics/sprites/items/level3/final-level6.png'),0x7:new ig['Image']('media/graphics/sprites/items/level3/final-level7.png'),0x8:new ig['Image']('media/graphics/sprites/items/level3/final-level8.png'),0x9:new ig['Image']('media/graphics/sprites/items/level3/final-level9.png'),0xa:new ig['Image']('media/graphics/sprites/items/level3/final-level10.png')
},'init':function(_0x1f3e5c,_0x4aaf3b,_0x24f610){
this['parent'](_0x1f3e5c,_0x4aaf3b,_0x24f610),this['createImage']();

},'createImage':function(){
var _0x313fbb=this['imgs'][this['currentGameLevel']];
this['animSheet']=new ig['AnimationSheet'](_0x313fbb['path'],_0x313fbb['width'],_0x313fbb['height']),this['size']={
'x':_0x313fbb['width'],'y':_0x313fbb['height']
},this['addAnim']('idle',0x1,[0x0]),scaleValue=ig['ua']['mobile']?ig['game']['scaleOnMobile']:ig['game']['scaleOnDesktop'],this['_size']=this['size'],this['setScale'](scaleValue[ig['game']['numberCellWidthOfMap']],scaleValue[ig['game']['numberCellWidthOfMap']]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.map')['requires']('impact.entity','game.entities.ingame.cell-normal','game.entities.ingame.item-level1','game.entities.ingame.item-level2','game.entities.ingame.item-level3')['defines'](function(){
EntityMap=ig['Entity']['extend']({
'width':0x0,'height':0x0,'listRows':[],'zIndexItem':0x0,'currentGameLevel':0x1,'infoMap':{
'level':0x3,'width':0x6,'height':0x6,'numberTypeItems':0x3,'nameItems':[_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['SPINACH'],_STRINGS['Name_Item']['CHEESE']]
},'itemFinal':null,'init':function(_0x5d2eb5,_0x2ec9cd,_0x1ac3f3){
this['parent'](_0x5d2eb5,_0x2ec9cd,_0x1ac3f3),this['initData'](),this['createMap'](),this['setNeighborhoodForCell']();

},'update':function(){
this['parent']();

},'initData':function(){
this['width']=this['infoMap']['width'],this['height']=this['infoMap']['height'],this['currentGameLevel']=this['infoMap']['level'],this['zIndexItem']=this['zIndex']+0x2,this['zIndexCell']=this['zIndex']+0x1;

},'createMap':function(){
for(var _0x51f215=0x0;
_0x51f215<this['height'];
_0x51f215++){
for(var _0x16a22e=[],_0x56d86b=0x0;
_0x56d86b<this['width'];
_0x56d86b++){
var _0x5dc56e=null,_0x5dc56e=ig['game']['spawnEntity'](EntityCellNormal,-0x3e7,-0x3e7,{
'zIndex':this['zIndexCell'],'_parent':this
});
scaleValue=ig['ua']['mobile']?ig['game']['scaleOnMobile']:ig['game']['scaleOnDesktop'],this['_size']=this['size'],_0x5dc56e['setScale'](scaleValue[ig['game']['numberCellWidthOfMap']],scaleValue[ig['game']['numberCellWidthOfMap']]),_0x5dc56e['hide'](),_0x16a22e['push'](_0x5dc56e);

}this['listRows']['push'](_0x16a22e);

}this['tween']({

},0.1,{
'onComplete':function(){
this['showMap']();

}['bind'](this)
})['start'](),this['tween']({

},1.5,{
'onComplete':function(){
this['_parent']['ui']&&(this['_parent']['ui']['settingsBtn']['_enable']=!0x0);

}['bind'](this)
})['start']();

},'showMap':function(){
for(var _0x4ab491=this['width'],_0x38bfda=this['height'],_0x550ff1=0x0;
_0x550ff1<this['height'];
_0x550ff1++)for(var _0x11dd06=0x0;
_0x11dd06<this['width'];
_0x11dd06++){
var _0xf19d9c=_0x11dd06-_0x4ab491/0x2,_0x598e6f=_0x550ff1-_0x38bfda/0x2,_0x2aa3cb=this['listRows'][_0x550ff1][_0x11dd06];
_0x2aa3cb['posOnBoard']={
'row':_0x550ff1,'col':_0x11dd06
},_0x2aa3cb['setAnchoredPosition'](_0xf19d9c*_0x2aa3cb['size']['x'],_0x598e6f*_0x2aa3cb['size']['y']+0x37,'center-middle'),_0x2aa3cb['originAnchoredPosition']={
'x':_0x2aa3cb['anchoredPositionX']/this['scaleResponsive'],'y':_0x2aa3cb['anchoredPositionY']/this['scaleResponsive']
},_0xf19d9c=0.09*_0x550ff1,_0x550ff1==this['listRows']['length']-0x1&&_0x11dd06==this['listRows'][_0x550ff1]['length']-0x1?_0x2aa3cb['show'](0.3,_0xf19d9c,0x1,this['allowcatedItems']['bind'](this)):_0x2aa3cb['show'](0.3,_0xf19d9c);

}
},'setNeighborhoodForCell':function(){
for(var _0x263eb4=0x0;
_0x263eb4<this['height'];
_0x263eb4++)for(var _0x3d208b=0x0;
_0x3d208b<this['width'];
_0x3d208b++){
var _0x92e320=this['listRows'][_0x263eb4][_0x3d208b],_0x3a4b52=this['listRows'][_0x263eb4][_0x3d208b+0x1];
_0x3a4b52&&_0x92e320['setRightCell'](_0x3a4b52),(_0x3a4b52=this['listRows'][_0x263eb4][_0x3d208b-0x1])&&_0x92e320['setLeftCell'](_0x3a4b52),0x0<=_0x263eb4-0x1&&(_0x3a4b52=this['listRows'][_0x263eb4-0x1][_0x3d208b])&&_0x92e320['setUpCell'](_0x3a4b52),_0x263eb4+0x1<this['listRows']['length']&&(_0x3a4b52=this['listRows'][_0x263eb4+0x1][_0x3d208b])&&_0x92e320['setDownCell'](_0x3a4b52);

}
},'preventClick':function(){
for(var _0x1722c3=0x0;
_0x1722c3<this['height'];
_0x1722c3++)for(var _0x7f0df=0x0;
_0x7f0df<this['width'];
_0x7f0df++){
var _0x5210c1=this['listRows'][_0x1722c3][_0x7f0df];
_0x5210c1['item']&&_0x5210c1['item']['disableClick']();

}
},'enableClick':function(){
for(var _0x2a203a=0x0;
_0x2a203a<this['height'];
_0x2a203a++)for(var _0x102d07=0x0;
_0x102d07<this['width'];
_0x102d07++){
var _0x27ea00=this['listRows'][_0x2a203a][_0x102d07];
_0x27ea00['item']&&_0x27ea00['item']['enableClick']();

}
},'allowcatedItems':function(){
for(var _0x569b84=0x0;
_0x569b84<this['infoMap']['numberTypeItems'];
_0x569b84++)this['createItems'](this['infoMap']['nameItems'][_0x569b84]);

},'createItems':function(_0xee067e){
for(var _0x402c40=[],_0x401a98=0x0;
0x3>_0x401a98;
_0x401a98++){
for(var _0x433ce5=ig['game']['spawnEntity'](EntityItemLevel1,0x0,0x0,{
'nameItem':_0xee067e
});
){
var _0x2410b3=this['getIntRandom'](this['width'],0x0),_0x222cc3=this['getIntRandom'](this['height'],0x0);
if(this['checkAvailableCell'](_0x2410b3,_0x222cc3,_0x402c40))break;

}_0x402c40['push'](this['listRows'][_0x2410b3][_0x222cc3]),_0x433ce5['setCell'](this['listRows'][_0x2410b3][_0x222cc3]);

}
},'checkAvailableCell':function(_0x3ca333,_0x54ece6,_0x114cd9){
var _0x437bd9=!0x0;
this['listRows'][_0x3ca333][_0x54ece6]['haveItem']()&&(_0x437bd9=!0x1);
if(0x2==_0x114cd9['length']){
var _0x4724f8=_0x114cd9[0x0]['posOnBoard']['row'],_0x1c1678=_0x114cd9[0x1]['posOnBoard']['row'],_0x49c1e5=this['listRows'][_0x3ca333][_0x54ece6]['posOnBoard']['row'],_0x405dfd=_0x114cd9[0x0]['posOnBoard']['col'];
_0x114cd9=_0x114cd9[0x1]['posOnBoard']['col'],_0x3ca333=this['listRows'][_0x3ca333][_0x54ece6]['posOnBoard']['col'];
if(_0x4724f8==_0x1c1678&&_0x4724f8==_0x49c1e5){
if(0x1==Math['abs'](_0x405dfd-_0x114cd9)&&0x1==Math['abs'](_0x405dfd-_0x3ca333)||0x1==Math['abs'](_0x114cd9-_0x405dfd)&&0x1==Math['abs'](_0x114cd9-_0x3ca333)||0x1==Math['abs'](_0x3ca333-_0x114cd9)&&0x1==Math['abs'](_0x3ca333-_0x405dfd))_0x437bd9=!0x1;

}else{
if(_0x405dfd==_0x114cd9&&_0x405dfd==_0x3ca333&&(0x1==Math['abs'](_0x4724f8-_0x1c1678)&&0x1==Math['abs'](_0x4724f8-_0x49c1e5)||0x1==Math['abs'](_0x1c1678-_0x4724f8)&&0x1==Math['abs'](_0x1c1678-_0x49c1e5)||0x1==Math['abs'](_0x49c1e5-_0x1c1678)&&0x1==Math['abs'](_0x49c1e5-_0x4724f8)))_0x437bd9=!0x1;

}
}return _0x437bd9;

},'getIntRandom':function(_0x87e94a,_0x5f4dd2){
return Math['floor'](Math['random']()*(_0x5f4dd2-_0x87e94a))+_0x87e94a;

},'checkMerge':function(_0x1e060f){
if(_0x1e060f&&_0x1e060f['getItem']()){
if(0x1==_0x1e060f['getItem']()['getLevel']())var _0x3ab58f=0x3,_0x52660b=_0x1e060f,_0x11bbc0=_0x1e060f;
else _0x3ab58f=this['infoMap']['numberTypeItems'];
_0x11bbc0=this['findFirstCell'](_0x1e060f),_0x52660b=_0x11bbc0['firstLeftCell'],_0x11bbc0=_0x11bbc0['firstUpCell'],this['checkRowCol'](_0x3ab58f,_0x52660b,_0x11bbc0,_0x1e060f);

}
},'findFirstCell':function(_0x59c682){
for(var _0x4cff91=_0x59c682;
)if(_0x4cff91['haveLeftCell']()){
if(this['isSameItem'](_0x4cff91['getLeftCell'](),_0x4cff91))_0x4cff91=_0x4cff91['getLeftCell']();
else break;

}else break;
for(;
)if(_0x59c682['haveUpCell']()){
if(this['isSameItem'](_0x59c682['getUpCell'](),_0x59c682))_0x59c682=_0x59c682['getUpCell']();
else break;

}else break;
return{
'firstLeftCell':_0x4cff91,'firstUpCell':_0x59c682
};

},'checkRowCol':function(_0x5f232e,_0x21ae99,_0x315bfe,_0x329029){
var _0x9d845b=0x1,_0x202c93=0x1,_0x1aea73=[];
for(_0x1aea73['push'](_0x21ae99);
)if(_0x21ae99['haveRightCell']()){
if(this['isSameItem'](_0x21ae99['getRightCell'](),_0x21ae99))_0x9d845b++,_0x21ae99=_0x21ae99['getRightCell'](),_0x1aea73['push'](_0x21ae99);
else break;

}else break;
if(_0x9d845b==_0x5f232e)this['handleMerge'](_0x1aea73,_0x329029);
else{
_0x1aea73=[];
for(_0x1aea73['push'](_0x315bfe);
)if(_0x315bfe['haveDownCell']()){
if(this['isSameItem'](_0x315bfe['getDownCell'](),_0x315bfe))_0x202c93++,_0x315bfe=_0x315bfe['getDownCell'](),_0x1aea73['push'](_0x315bfe);
else break;

}else break;
_0x202c93==_0x5f232e&&this['handleMerge'](_0x1aea73,_0x329029);

}
},'isSameItem':function(_0x11be1c,_0x55fa0d){
if(null==_0x11be1c||null==_0x55fa0d)return!0x1;
var _0x28bd58=!0x1;
return _0x11be1c['haveItem']()&&_0x55fa0d['haveItem']()&&(0x1==_0x11be1c['getItem']()['getLevel']()&&0x1==_0x55fa0d['getItem']()['getLevel']()?_0x11be1c['getItem']()['getNameItem']()==_0x55fa0d['getItem']()['getNameItem']()&&(_0x28bd58=!0x0):0x2==_0x11be1c['getItem']()['getLevel']()&&0x2==_0x55fa0d['getItem']()['getLevel']()&&(_0x28bd58=!0x0)),_0x28bd58;

},'handleMerge':function(_0x470a96,_0x298f8c){
this['preventClick']();
var _0x274468=_0x298f8c['pos']['x']+_0x298f8c['size']['x']/0x2-_0x298f8c['getItem']()['size']['x']/0x2,_0x411c12=_0x298f8c['pos']['y']+_0x298f8c['size']['y']/0x2-_0x298f8c['getItem']()['size']['y']/0x2;
ig['soundHandler']['sfxPlayer']['play']('merge');
for(var _0x136952=0x0;
_0x136952<_0x470a96['length'];
_0x136952++){
var _0x12f8db=_0x470a96[_0x136952]['getItem']();
_0x12f8db&&(_0x12f8db['removeCell'](),_0x12f8db['stopTweens'](),0x0==_0x136952?_0x12f8db['tween']({
'pos':{
'x':_0x274468,'y':_0x411c12
}
},0.3,{
'onComplete':function(_0xefc819,_0x62e99a){
this['enableClick']();
var _0xf61585=_0xefc819['getNameItem'](),_0x5647dd=_0xefc819['getLevel']();
_0xefc819['kill'](),_0x62e99a['getItem']()&&_0x62e99a['getItem']()['kill']();
var _0x5c39fb=null;
0x1==_0x5647dd?_0x5c39fb=ig['game']['spawnEntity'](EntityItemLevel2,0x0,0x0,{
'nameItem':_0xf61585
}):0x2==_0x5647dd&&(this['itemFinal']=_0x5c39fb=ig['game']['spawnEntity'](EntityItemLevel3,0x0,0x0,{
'currentGameLevel':this['currentGameLevel']
}),ig['game']['isWin']=!0x0,_0xf61585=ig['game']['load']('levelUnlocked'),_0xf61585[this['currentLevel']+0x1]=!0x0,ig['game']['save']('levelUnlocked',_0xf61585),this['tween']({

},0x1,{
'onComplete':function(){
this['controller']['showResultPopup']();

}['bind'](this)
})['start']()),_0x5c39fb['setCell'](_0x62e99a),this['tween']({

},0.5,{
'onComplete':function(_0x29d54d){
this['checkMerge'](_0x29d54d);

}['bind'](this,_0x62e99a)
})['start']();

}['bind'](this,_0x12f8db,_0x298f8c)
})['start']():_0x12f8db['tween']({
'pos':{
'x':_0x274468,'y':_0x411c12
}
},0.3,{
'onComplete':function(_0x45bac0){
_0x45bac0['kill']();

}['bind'](null,_0x12f8db)
})['start']());

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.clock')['requires']('impact.entity')['defines'](function(){
EntityClock=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/clock.png',0x58,0x58),'size':{
'x':0x58,'y':0x58
},'zIndex':0xa,'controller':null,'enableCountDown':!0x0,'init':function(_0x1a0ca3,_0x1229f6,_0x14286b){
this['parent'](_0x1a0ca3,_0x1229f6,_0x14286b),this['addAnim']('idle',0x1,[0x0]),this['initText']();

},'initText':function(){
this['timeText']=ig['game']['spawnEntity'](EntityText,-0x270f,-0x270f,{
'text':this['controller']['maxTime'],'fontColor':'#fff','fontSize':0x46,'fontStyle':'floane-regular'
});

},'lock':function(){
this['enableCountDown']=!0x1;

},'unlock':function(){
this['enableCountDown']=!0x0;

},'update':function(){
this['parent'](),this['timeText']&&(this['timeText']['pos']={
'x':this['pos']['x']+this['size']['x']+0x32,'y':this['pos']['y']+0x25
},this['enableCountDown']&&this['updateTime']());

},'updateTime':function(){
ig['game']['isWin']||(this['controller']['maxTime']-=ig['system']['tick'],this['timeText']['text']=Math['floor'](this['controller']['maxTime']),0x0>=Math['floor'](this['controller']['maxTime'])&&(this['enableCountDown']=!0x1,ig['game']['isGameover']=!0x0,setTimeout(function(){
this['controller']&&this['controller']['showTimeupPopup']();

}['bind'](this),0x1f4)));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'init':function(_0x53ee24,_0x2254a9,_0x461e76){
this['parent'](_0x53ee24,_0x2254a9,_0x461e76),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x39121f=ig['system']['context'];
_0x39121f['save'](),this['centeredScale']?(_0x39121f['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x39121f['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x39121f['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x39121f['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x39121f['restore']();

},'setScale':function(_0x4759ac,_0x56a04a){
var _0x29845b=this['size']['x'],_0x5306fb=this['size']['y'];
this['scale']['x']=_0x4759ac||this['scale']['x'],this['scale']['y']=_0x56a04a||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x29845b-this['size']['x'])/0x2,this['pos']['y']+=(_0x5306fb-this['size']['y'])/0x2;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.button-origin')['requires']('game.entities.buttons.button','plugins.scale')['defines'](function(){
EntityButtonOrigin=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'_enable':!0x0,'name':null,'enableEffect':!0x0,'init':function(_0x28096f,_0xfa7dec,_0x5201e4){
this['parent'](_0x28096f,_0xfa7dec,_0x5201e4);

},'update':function(){
this['parent']();

},'check':function(){

},'clicked':function(){
this['_enable']&&(this['_enable']=!0x1,ig['soundHandler']['sfxPlayer']['volume'](ig['game']['getSoundVolume']()),ig['soundHandler']['sfxPlayer']['play']('clickButton'),this['controller']&&this['controller']['disableAllButtons'](),this['enableEffect']?this['setPosTween'](this,this['anchoredPositionX'],this['anchoredPositionY']+0xa,0.1,0x0,this['returnPos']):this['handleClick']());

},'handleClick':function(){

},'enableClick':function(){
this['_enable']=!0x0,'moregames'==this['name']&&this['show']();

},'disableClick':function(){
this['_enable']=!0x1,'moregames'==this['name']&&this['hide']();

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();

},'setPosTween':function(_0x804a36,_0x46dd3b,_0x29d4fa,_0x5ba821,_0x1b72f2,_0x1d6b69){
_0x804a36['tween']({
'anchoredPositionY':_0x29d4fa
},_0x5ba821,{
'onComplete':function(){
_0x1d6b69(_0x804a36);

}['bind'](_0x804a36),'delay':_0x1b72f2,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'returnPos':function(_0x40e5ca){
_0x40e5ca['tween']({
'anchoredPositionY':_0x40e5ca['anchoredPositionY']-0xa
},0.3,{
'onComplete':function(){
_0x40e5ca['handleClick']();

}['bind'](_0x40e5ca),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.pause-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityPauseButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/pause-button.png',0x6b,0x6b),'size':{
'x':0x6b,'y':0x6b
},'zIndex':0xa,'init':function(_0x373180,_0x1cc99e,_0x1ec131){
this['parent'](_0x373180,_0x1cc99e,_0x1ec131),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),ig['game']['isPaused']=!0x0;

},'handleClick':function(){
this['parent'](),this['controller']&&this['controller']['showPausePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/popup-bg.png',0x2e2,0x397),'size':{
'x':0x2e2,'y':0x397
},'init':function(_0x3481eb,_0x596bc0,_0x15de28){
this['parent'](_0x3481eb,_0x596bc0,_0x15de28),this['addAnim']('idle',0x1,[0x0]);

}
}),EntityPanel2=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/times-up.png',0x2e2,0x27f),'size':{
'x':0x2e2,'y':0x27f
},'init':function(_0x55a746,_0x576b33,_0x35d49a){
this['parent'](_0x55a746,_0x576b33,_0x35d49a),this['addAnim']('idle',0x1,[0x0]);

}
}),EntityPanel3=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/panels/times-up.png',0x2e2,0x27f),'size':{
'x':0x2e2,'y':0x27f
},'init':function(_0x31e4ae,_0x5266cf,_0x9efb8d){
this['parent'](_0x31e4ae,_0x5266cf,_0x9efb8d),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icons/sound-icon.png',0x62,0x62),'size':{
'x':0x62,'y':0x62
},'init':function(_0x4c5bcf,_0x5b254e,_0x3b8cbf){
this['parent'](_0x4c5bcf,_0x5b254e,_0x3b8cbf),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.icons.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/icons/music-icon.png',0x6c,0x6c),'size':{
'x':0x6c,'y':0x6c
},'init':function(_0x589878,_0x42ecd3,_0x19ce58){
this['parent'](_0x589878,_0x42ecd3,_0x19ce58),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.on-off-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityOnOffButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/onoff-button.png',0x121,0x5f),'size':{
'x':0x121,'y':0x5f
},'_mode':null,'enableEffect':!0x1,'init':function(_0x530dff,_0x3336c7,_0x2e0aab){
this['parent'](_0x530dff,_0x3336c7,_0x2e0aab),this['addAnim']('on',0x1,[0x0]),this['addAnim']('off',0x1,[0x1]),this['_mode']='bgm'==this['name']?0x0<ig['soundHandler']['bgmPlayer']['getVolume']()?'on':'off':0x0<ig['soundHandler']['sfxPlayer']['getVolume']()?'on':'off',this['currentAnim']='on'==this['_mode']?this['anims']['on']:this['anims']['off'];

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['_enable']=!0x0,'on'==this['_mode']?(this['_mode']='off',this['currentAnim']=this['anims']['off'],'bgm'==this['name']?(ig['game']['setMusicVolume'](0x0),ig['soundHandler']['bgmPlayer']['volume'](0x0)):(ig['game']['setSoundVolume'](0x0),ig['soundHandler']['sfxPlayer']['volume'](0x0))):(this['_mode']='on',this['currentAnim']=this['anims']['on'],'bgm'==this['name']?(ig['game']['setMusicVolume'](0x1),ig['soundHandler']['bgmPlayer']['volume'](0x1)):(ig['game']['setSoundVolume'](0x1),ig['soundHandler']['sfxPlayer']['volume'](0x1)));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.home-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityHomeButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/home-button.png',0xbf,0x53),'size':{
'x':0xbf,'y':0x53
},'init':function(_0xe91cd4,_0x4510a0,_0x3a6535){
this['parent'](_0xe91cd4,_0x4510a0,_0x3a6535),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),'select-level'==this['namePage']?ig['game']['director']['jumpTo'](LevelMenu):this['controller']['hideSettingsPopup']?this['controller']['hideSettingsPopup']():(this['controller']['hidePausePopup']?this['controller']&&this['controller']['hidePausePopup']():this['controller']&&this['controller']['hideResultPopup'](),setTimeout(ig['game']['director']['jumpTo'](LevelMenu),0x2710));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.black-overlay')['requires']('impact.entity')['defines'](function(){
EntityBlackOverlay=ig['Entity']['extend']({
'init':function(_0xf99256,_0x254342,_0x3c3efb){
this['parent'](_0xf99256,_0x254342,_0x3c3efb);

},'draw':function(){
ig['game']['drawBlackOverlay'](),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.popup')['requires']('impact.entity','game.entities.popups.panel','game.entities.text','game.entities.icons.icon-sound','game.entities.icons.icon-music','game.entities.button.on-off-button','game.entities.button.home-button','game.entities.popups.black-overlay')['defines'](function(){
EntityPopup=ig['Entity']['extend']({
'_arrayButtons':[],'_arrayElements':[],'_posYBegin':0x4b0,'zIndex':0x64,'init':function(_0x43f754,_0x59543c,_0x673cfa){
this['parent'](_0x43f754,_0x59543c,_0x673cfa);

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['blackOverlay']=ig['game']['spawnEntity'](EntityBlackOverlay,this['x'],this['y'],{

}),this['panel']=ig['game']['spawnEntity'](EntityPanel,this['x'],this['y'],{

}),this['iconBgm']=ig['game']['spawnEntity'](EntityIconMusic,this['x'],this['y'],{

}),this['iconSfx']=ig['game']['spawnEntity'](EntityIconSound,this['x'],this['y'],{

}),this['onoffButtonBgm']=ig['game']['spawnEntity'](EntityOnOffButton,this['x'],this['y'],{
'controller':this['controller'],'name':'bgm'
}),this['onoffButtonSfx']=ig['game']['spawnEntity'](EntityOnOffButton,this['x'],this['y'],{
'controller':this['controller'],'name':'sfx'
}),this['homeButton']=ig['game']['spawnEntity'](EntityHomeButton,this['x'],this['y'],{
'controller':this['controller']
}),this['blackOverlay']['setAnchoredPosition'](-this['blackOverlay']['size']['x']/0x2,-this['blackOverlay']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['panel']['setAnchoredPosition'](-this['panel']['size']['x']/0x2,-this['panel']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['iconBgm']['setAnchoredPosition'](-0xe6,-0x96-this['_posYBegin'],'center-middle'),this['iconSfx']['setAnchoredPosition'](-0xe6,0x3c-this['_posYBegin'],'center-middle'),this['onoffButtonBgm']['setAnchoredPosition'](-this['onoffButtonBgm']['size']['x']/0x2+0x55,-0x96-this['_posYBegin'],'center-middle'),this['onoffButtonSfx']['setAnchoredPosition'](-this['onoffButtonSfx']['size']['x']/0x2+0x55,0x3c-this['_posYBegin'],'center-middle'),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xa5,'center-middle'),this['addElementToArray'](this['blackOverlay']),this['addElementToArray'](this['panel']),this['addElementToArray'](this['iconBgm']),this['addElementToArray'](this['iconSfx']),this['addElementToArray'](this['onoffButtonBgm']),this['addElementToArray'](this['onoffButtonSfx']),this['addElementToArray'](this['homeButton']);

},'showPopup':function(){
for(var _0x2220bf=0x0;
_0x2220bf<this['_arrayElements']['length'];
_0x2220bf++)this['goto'](this['_arrayElements'][_0x2220bf],this['_arrayElements'][_0x2220bf]['anchoredPositionX'],this['_arrayElements'][_0x2220bf]['anchoredPositionY']+this['_posYBegin'],0.2,0x0,'show',null);

},'hidePopup':function(){
this['goto'](this['_arrayElements'][0x0],this['_arrayElements'][0x0]['anchoredPositionX'],this['_arrayElements'][0x0]['anchoredPositionY']-this['_posYBegin'],0.2,0x0,'hide',this['removeAllElementFromArray']['bind'](this));
for(var _0x58052f=0x1;
_0x58052f<this['_arrayElements']['length'];
_0x58052f++)this['goto'](this['_arrayElements'][_0x58052f],this['_arrayElements'][_0x58052f]['anchoredPositionX'],this['_arrayElements'][_0x58052f]['anchoredPositionY']-this['_posYBegin'],0.2,0x0,'hide',null);

},'addElementToArray':function(_0x267bd8){
this['_arrayElements']['push'](_0x267bd8);

},'removeAllElementFromArray':function(){
for(;
0x0<this['_arrayElements']['length'];
)this['_arrayElements']['pop']()['kill']();

},'addButtonToArray':function(_0x1cde2a){
this['_arrayButtons']['push'](_0x1cde2a);

},'removeAllButtonFromArray':function(){
for(;
0x0<this['_arrayButtons']['length'];
)this['_arrayButtons']['pop']()['kill']();

},'enableAllbuttons':function(){
for(var _0x5f07f6=0x0;
_0x5f07f6<this['_arrayButtons']['length'];
_0x5f07f6++)this['_arrayButtons'][_0x5f07f6]['setEnable']();

},'disableAllButtons':function(){
for(var _0x5a0894=0x0;
_0x5a0894<this['_arrayButtons']['length'];
_0x5a0894++)this['_arrayButtons'][_0x5a0894]['setDisable']();

},'goto':function(_0x1a0aa5,_0x465465,_0x4561a9,_0x567088,_0x1097b1,_0x40b7c4,_0x7f7328){
_0x1a0aa5['tween']({
'anchoredPositionY':_0x4561a9
},_0x567088,{
'onComplete':function(){
'hide'==_0x40b7c4&&_0x7f7328&&_0x7f7328();

}['bind'](_0x1a0aa5),'delay':_0x1097b1,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'gotoScale':function(_0x3300b3,_0x5d9827,_0x2b8299,_0xb420ff){
_0x3300b3['tween']({
'scale':{
'x':_0x5d9827,'y':_0x5d9827
}
},_0x2b8299,{
'onUpdate':function(){
_0x3300b3['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x3300b3),'onComplete':function(){

}['bind'](_0x3300b3),'delay':_0xb420ff,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.continue-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityContinueButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/continue-button.png',0xbf,0x53),'size':{
'x':0xbf,'y':0x53
},'init':function(_0x3e8518,_0x4e72b2,_0x141fab){
this['parent'](_0x3e8518,_0x4e72b2,_0x141fab),this['addAnim']('idle',0x1,[0x0]),this['map']=ig['game']['getEntitiesByType'](EntityTutorial)[0x0],this['isTutorial']=ig['game']['load']('tutorial');

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),this['isTutorial']?(this['map']['endTutorial'](),ig['game']['nextGame']()):'pause-popup'==this['parentpopup']['namepopup']?(ig['game']['isPaused']=!0x1,this['controller']&&this['controller']['hidePausePopup']()):ig['game']['nextLevel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.replay-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityReplayButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/replay-button.png',0xbf,0x53),'size':{
'x':0xbf,'y':0x53
},'init':function(_0x38e147,_0x191d03,_0x304c26){
this['parent'](_0x38e147,_0x191d03,_0x304c26),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.pause-popup')['requires']('game.entities.popups.popup','game.entities.button.continue-button','game.entities.button.replay-button')['defines'](function(){
EntityPausePopup=EntityPopup['extend']({
'namepopup':'pause-popup','init':function(_0xa12c38,_0xceee18,_0x42befd){
this['parent'](_0xa12c38,_0xceee18,_0x42befd),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x55,'fontColor':'#140f0a','text':_STRINGS['Game']['Paused'],'zIndex':this['zIndex']+0x5,'fontStyle':'floane-regular'
}),this['continueButton']=ig['game']['spawnEntity'](EntityContinueButton,this['x'],this['y'],{
'controller':this['controller'],'parentpopup':this
}),this['replayButton']=ig['game']['spawnEntity'](EntityReplayButton,this['x'],this['y'],{
'controller':this['controller']
}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2+0xf,this['panel']['anchoredPositionY']+0x8c,'center-middle'),this['continueButton']['setAnchoredPosition'](-this['continueButton']['size']['x']/0x2-0x6e,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xa5,'center-middle'),this['replayButton']['setAnchoredPosition'](-this['replayButton']['size']['x']/0x2+0x6e,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xa5,'center-middle'),this['homeButton']['anchoredPositionY']=this['replayButton']['anchoredPositionY']-0x64,this['addElementToArray'](this['title']),this['addElementToArray'](this['continueButton']),this['addElementToArray'](this['replayButton']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.sprite')['requires']('impact.entity')['defines'](function(){
EntitySprite=ig['Entity']['extend']({
'velocity':0x0,'angle':0x0,'gravity':0x0,'friction':0x0,'x':0x0,'y':0x0,'r':0x0,'d':0x0,'color':'green','tilt':null,'tiltAngleIncremental':null,'tiltAngle':0x0,'init':function(_0x4bb6bc,_0x2719ca,_0x412f8c){
this['parent'](_0x4bb6bc,_0x2719ca,_0x412f8c),this['maxVel']={
'x':0xf4240,'y':0xf4240
};

},'update':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.confetti')['requires']('impact.entity','game.entities.sprite')['defines'](function(){
EntityCofetti=ig['Entity']['extend']({
'colors':'yellow\x20#f77b7b\x20#2cfa2c\x20#f53df5\x20#ffff00\x20#ff4ebe\x20#af4eff\x20#4effaf'['split']('\x20'),'DECAY':0x5,'SPREAD':0x3c,'GRAVITY':0x4b0,'confettiSpriteIds':[],'confettiSprites':[],'zIndex':0x3b9aca00,'x0':0x190,'y0':0x64,'length':0x32,'particles':0x0,'velocity':0x0,'angle':0x0,'dpr':0x1,'valpha':0x1,'isDraw':!0x0,'isDrawCf':!0x0,'init':function(_0x527d33,_0x5d27bc,_0x7755f8){
this['parent'](_0x527d33,_0x5d27bc,_0x7755f8),this['initData'](),this['timeSpawn']=new ig['Timer'](0x1);

},'initData':function(){
this['length']=0x2,this['angle']=0x1e,this['x0']=0x190,this['y0']=0x64,this['particles']=this['length']/0x5+0x5,this['velocity']=0x32*this['length'],this['addConfettiParticles'](this['particles'],this['angle'],this['velocity'],this['x0'],this['y0']);

},'addConfettiParticles':function(_0x2f9dd9,_0x1d61cf,_0x3eea10,_0x307548,_0x5bcbec){
for(var _0x4a3443=0x0;
_0x4a3443<_0x2f9dd9;
){
var _0x2c3d2d=(0x2*Math['random']()+0x4)*this['dpr'],_0x48371c=(0xa*Math['random']()+0xa)*this['dpr'],_0xd01af6=this['colors'][Math['floor'](Math['random']()*this['colors']['length'])],_0x2cc4e1=0x14*Math['random']()-0xa,_0xa875e1=Math['random']()*(0.07-0.05)+0.05,_0x3ba5ce=_0x4a3443,_0x2c3d2d=ig['game']['spawnEntity'](EntitySprite,this['pos']['x'],this['pos']['y'],{
'id':_0x3ba5ce,'angle':_0x1d61cf,'velocity':_0x3eea10,'x':_0x307548,'y':_0x5bcbec,'r':_0x2c3d2d,'d':_0x48371c,'color':_0xd01af6,'tilt':_0x2cc4e1,'tiltAngleIncremental':_0xa875e1,'titleAngle':0x0
}),_0x48371c=0x1f4*Math['random']()+0x1f4,_0xd01af6=0xc8*Math['random']()-0x64;
_0x2c3d2d['vel']['y']=0x2*-_0x48371c,_0x2c3d2d['vel']['x']=_0xd01af6,this['confettiSprites']['push'](_0x2c3d2d),this['confettiSpriteIds']['push'](_0x3ba5ce),this['tweenConfettiParticle'](_0x3ba5ce),_0x4a3443++;

}
},'tweenConfettiParticle':function(_0xae2d6a){
var _0x11c0e0=this['confettiSprites'][_0xae2d6a]['angle']-this['SPREAD']/0x2,_0x1f728f=this['confettiSprites'][_0xae2d6a]['angle']+this['SPREAD']/0x2;
Math['random'](),_0x11c0e0=Math['random']()*(_0x1f728f-_0x11c0e0)+_0x11c0e0,Math['random']();
var _0x2f9c61=this['confettiSprites'][_0xae2d6a];
_0x2f9c61['tween']({
'vel':{
'x':_0x2f9c61['vel']['x'],'y':0x64
}
},0.3,{
'delay':0x0,'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){

}['bind'](_0x2f9c61)
})['start'](),_0x2f9c61['tween']({
'angle':_0x11c0e0
},this['DECAY'],{
'delay':0.2,'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onUpdate':function(){
_0x2f9c61['angle']=this['angle'];

}['bind'](_0x2f9c61),'onComplete':function(){

}['bind'](_0x2f9c61)
})['start']();

},'update':function(){
this['parent']();
for(var _0x2b37e4=0x0;
_0x2b37e4<this['confettiSprites']['length'];
_0x2b37e4++){
var _0x4d4e9c=this['confettiSprites'][_0x2b37e4],_0xa91375=0.0005*_0x4d4e9c['d'];
_0x4d4e9c['angle']+=0.01,_0x4d4e9c['tiltAngle']+=_0xa91375,_0x4d4e9c['tiltAngle']+=_0x4d4e9c['tiltAngleIncremental'],_0x4d4e9c['tilt']=0x2*Math['sin'](_0x4d4e9c['tiltAngle']-_0x4d4e9c['r']/0x2)*_0x4d4e9c['r'],0x0<this['timeSpawn']['delta']()&&this['isDrawCf']&&(this['tweenAlpha'](),this['isDrawCf']=!0x1,this['timeSpawn']['reset'](),this['timeSpawn']['pause']());

}
},'killAlls':function(){
for(;
0x0<this['confettiSprites']['length'];
)this['confettiSprites']['pop']()['kill']();
this['kill']();

},'tweenAlpha':function(){
this['tween']({
'valpha':0x0
},0x1,{
'easing':ig['Tween']['Easing']['Back']['EaseIn'],'onComplete':function(){
this['killAlls'](),this['isDraw']=!0x1;

}['bind'](this)
})['start']();

},'draw':function(){
var _0x38348d=ig['system']['context'];
if(this['isDraw'])for(var _0x568aaa=0x0;
_0x568aaa<this['confettiSpriteIds']['length'];
_0x568aaa++){
var _0x2d34f8=this['confettiSprites'][_0x568aaa];
_0x38348d['save'](),_0x38348d['beginPath'](),_0x38348d['globalAlpha']=this['valpha'],_0x38348d['lineWidth']=_0x2d34f8['d']/0x2,_0x38348d['strokeStyle']=_0x2d34f8['color'],_0x38348d['moveTo'](_0x2d34f8['pos']['x']+_0x2d34f8['tilt']+_0x2d34f8['r'],_0x2d34f8['pos']['y']),_0x38348d['lineTo'](_0x2d34f8['pos']['x']+_0x2d34f8['tilt'],_0x2d34f8['pos']['y']+_0x2d34f8['tilt']+_0x2d34f8['r']),_0x38348d['stroke'](),_0x38348d['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.ui-result')['requires']('impact.entity')['defines'](function(){
EntityUiResult=ig['Entity']['extend']({
'imHighlight':new ig['Image']('media/graphics/sprites/panels/yellow-highlight.png'),'imgs':{
0x1:new ig['Image']('media/graphics/sprites/items/level3/final-level1-popup.png'),0x2:new ig['Image']('media/graphics/sprites/items/level3/final-level2-popup.png'),0x3:new ig['Image']('media/graphics/sprites/items/level3/final-level3-popup.png'),0x4:new ig['Image']('media/graphics/sprites/items/level3/final-level4-popup.png'),0x5:new ig['Image']('media/graphics/sprites/items/level3/final-level5-popup.png'),0x6:new ig['Image']('media/graphics/sprites/items/level3/final-level6-popup.png'),0x7:new ig['Image']('media/graphics/sprites/items/level3/final-level7-popup.png'),0x8:new ig['Image']('media/graphics/sprites/items/level3/final-level8-popup.png'),0x9:new ig['Image']('media/graphics/sprites/items/level3/final-level9-popup.png'),0xa:new ig['Image']('media/graphics/sprites/items/level3/final-level10-popup.png')
},'init':function(_0x5252b5,_0x46adab,_0x4dc893){
this['parent'](_0x5252b5,_0x46adab,_0x4dc893),this['size']['x']=this['imHighlight']['width'],this['size']['y']=this['imHighlight']['height'];

},'draw':function(){
this['parent']();
if(this['parentpopup']['item']){
var _0x5da5fc=this['imgs'][ig['game']['currentLevel']];
this['imHighlight']['draw'](this['parentpopup']['panel']['pos']['x']+this['parentpopup']['panel']['size']['x']/0x2-this['imHighlight']['width']/0x2,this['parentpopup']['panel']['pos']['y']+this['parentpopup']['panel']['size']['y']/0x2-this['imHighlight']['height']/0x2),_0x5da5fc['draw'](this['parentpopup']['panel']['pos']['x']+this['parentpopup']['panel']['size']['x']/0x2-_0x5da5fc['width']/0x2,this['parentpopup']['panel']['pos']['y']+this['parentpopup']['panel']['size']['y']/0x2-_0x5da5fc['height']/0x2);

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.result-popup')['requires']('game.entities.popups.popup','game.entities.button.continue-button','game.entities.confetti','game.entities.popups.ui-result')['defines'](function(){
EntityResultPopup=EntityPopup['extend']({
'item':null,'namepopup':'result-popup','imHighlight':new ig['Image']('media/graphics/sprites/panels/yellow-highlight.png'),'text':null,'init':function(_0x7ce700,_0x1a3cea,_0x2189da){
this['parent'](_0x7ce700,_0x1a3cea,_0x2189da),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['panel']['zIndex']=0x1388,this['iconBgm']['kill'](),this['iconSfx']['kill'](),this['onoffButtonBgm']['kill'](),this['onoffButtonSfx']['kill'](),ig['soundHandler']['sfxPlayer']['play']('win'),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x37,'fontColor':'#140f0a','text':this['text'],'zIndex':this['panel']['zIndex']+0x1,'fontStyle':'floane-regular'
}),this['continueButton']=ig['game']['spawnEntity'](EntityContinueButton,this['x'],this['y'],{
'controller':this['controller'],'parentpopup':this
}),this['uiResult']=ig['game']['spawnEntity'](EntityUiResult,this['x'],this['y'],{
'controller':this['controller'],'parentpopup':this,'zIndex':this['panel']['zIndex']+0x186a0
}),0xa==ig['game']['currentLevel']?(this['continueButton']&&this['continueButton']['kill'](),this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xc8,'center-middle')):(this['homeButton']['setAnchoredPosition'](-this['homeButton']['size']['x']/0x2-0x6e,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xc8,'center-middle'),this['continueButton']['setAnchoredPosition'](-this['continueButton']['size']['x']/0x2+0x6e,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xc8,'center-middle')),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2+0xf,this['panel']['anchoredPositionY']+0x8c,'center-middle'),this['uiResult']['setAnchoredPosition'](-this['uiResult']['size']['x']/0x2+0x6e,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xc8,'center-middle'),this['addElementToArray'](this['title']),this['addElementToArray'](this['continueButton']),this['addElementToArray'](this['uiResult']);
for(var _0x54ab07=0x0;
0x14>_0x54ab07;
_0x54ab07++)ig['game']['spawnEntity'](EntityCofetti,ig['system']['width']/0x2+this['size']['x']/0x2-ig['game']['screen']['x'],ig['system']['height']/0x2+this['size']['y']+0x96-ig['game']['screen']['y'],{
'zIndex':this['zIndex']+0x186a0
});

},'checkAndGetHighScore':function(_0x106266){
var _0x1018b9=ig['game']['getBestScore']();
return _0x106266>_0x1018b9&&(ig['game']['setBestScore'](_0x106266),_0x1018b9=_0x106266),_0x1018b9;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.rv-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityRvButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/rv-btn.png',0x26e,0x63),'size':{
'x':0x26e,'y':0x63
},'init':function(_0x452ccd,_0xf7b3a0,_0x1842ab){
this['parent'](_0x452ccd,_0xf7b3a0,_0x1842ab),this['addAnim']('idle',0x1,[0x0]),ig['game']['rvButton']=this;

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),this['controller']['showRewardedVideo'](!0x0);

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['font']='normal\x2035px\x20floane-regular',ig['system']['context']['fillText'](_STRINGS['Game']['ContinueRV'],this['pos']['x']+this['size']['x']/0x2-0x78-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0xc-ig['game']['screen']['y']),ig['system']['context']['restore']();

}
}),EntitySuccess=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/rv-btn.png',0x26e,0x63),'size':{
'x':0x26e,'y':0x63
},'dx':0x3c,'init':function(_0xa88d6a,_0x3ccd8e,_0x37d4d8){
this['parent'](_0xa88d6a,_0x3ccd8e,_0x37d4d8),this['addAnim']('idle',0x1,[0x0]),this['text']=_STRINGS['Game']['Sweet'];

},'update':function(){
this['parent']();

},'clicked':function(){
this['parent'](),this['_enable']=!0x1;

},'handleClick':function(){
this['parent'](),ig['game']['gameController']['hideRvPopup'](),ig['game']['gameController']['hideTimeupPopup']();

},'draw':function(){
this['parent'](),ig['system']['context']['save'](),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['font']='normal\x2060px\x20floane-regular',ig['system']['context']['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2-this['dx']-ig['game']['screen']['x'],this['pos']['y']+this['size']['y']/0x2+0x14-ig['game']['screen']['y']),ig['system']['context']['restore']();

}
}),EntityFail=EntitySuccess['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/rv-btn.png',0x26e,0x63),'size':{
'x':0x26e,'y':0x63
},'dx':0x0,'init':function(_0x5a2e69,_0x1dcd83,_0x2a826a){
this['parent'](_0x5a2e69,_0x1dcd83,_0x2a826a),this['text']=_STRINGS['Game']['OK'];

},'handleClick':function(){
ig['game']['gameController']['hideRvPopup'](),ig['game']['rvButton']&&ig['game']['rvButton']['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.timeup-popup')['requires']('game.entities.popups.popup','game.entities.button.replay-button','game.entities.button.rv-button')['defines'](function(){
EntityTimeupPopup=EntityPopup['extend']({
'init':function(_0x4c6854,_0x33264c,_0x2104b8){
this['parent'](_0x4c6854,_0x33264c,_0x2104b8),this['spawnElements']();

},'spawnElements':function(){
this['parent'](),this['panel']&&this['panel']['kill'](),this['homeButton']&&this['homeButton']['kill'](),this['onoffButtonBgm']['kill'](),this['onoffButtonSfx']['kill'](),this['iconBgm']['kill'](),this['iconSfx']['kill'](),this['panel2']=ig['game']['spawnEntity'](EntityPanel2,this['x'],this['y'],{

}),this['panel2']['setAnchoredPosition'](-this['panel2']['size']['x']/0x2,-this['panel2']['size']['y']/0x2-this['_posYBegin'],'center-middle'),this['replayButton']=ig['game']['spawnEntity'](EntityReplayButton,this['x'],this['y'],{
'controller':this['controller']
}),this['replayButton']['setAnchoredPosition'](-this['replayButton']['size']['x']/0x2+0x69,this['panel']['anchoredPositionY']+this['panel']['size']['y']/0x2-this['replayButton']['size']['y']/0x2,'center-middle');
var _0x53312c=ig['game']['spawnEntity'](EntityHomeButton,this['x'],this['y'],{
'controller':this['controller']
});
_0x53312c['setAnchoredPosition'](-_0x53312c['size']['x']/0x2-0x69,this['panel']['anchoredPositionY']+this['panel']['size']['y']/0x2-_0x53312c['size']['y']/0x2,'center-middle'),_SETTINGS['RewardedVideo']['Enabled']&&(this['rvButton']=ig['game']['spawnEntity'](EntityRvButton,this['x'],this['y'],{
'controller':this['controller'],'parentpopup':this
}),this['rvButton']['setAnchoredPosition'](-this['rvButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0xa0,'center-middle'),this['addElementToArray'](this['rvButton'])),this['addElementToArray'](this['panel2']),this['addElementToArray'](_0x53312c),this['addElementToArray'](this['replayButton']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.hand')['requires']('impact.entity')['defines'](function(){
EntityHand=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/hand-tutorial.png',0x48,0x4a),'size':{
'x':0x48,'y':0x4a
},'zIndex':0x98967f,'init':function(_0x434f3a,_0x53012a,_0x1ca680){
this['parent'](_0x434f3a,_0x53012a,_0x1ca680),this['addAnim']('idle',0x1,[0x0]),ig['game']['hand']=this;

},'update':function(){
this['parent']();

},'hide':function(){
this['currentAnim']['alpha']=0x0;

},'show':function(){
this['currentAnim']['alpha']=0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.ingame.background')['requires']('impact.entity')['defines'](function(){
EntityBackground2=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background2.png',0x4b0,0x4b0),'size':{
'x':0x4b0,'y':0x4b0
},'zIndex':0x1,'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0xf2245d,_0x35de0f,_0x4e01b7){
this['parent'](_0xf2245d,_0x35de0f,_0x4e01b7),this['addAnim']('idle',0x1,[0x0]);

}
}),EntityBackground3=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background3.png',0x4b0,0x4b0),'size':{
'x':0x4b0,'y':0x4b0
},'zIndex':0x1,'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x2e7d89,_0x2bab90,_0x545fb7){
this['parent'](_0x2e7d89,_0x2bab90,_0x545fb7),this['addAnim']('idle',0x1,[0x0]);

}
}),EntityTop=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/top.png',0xa8c,0x8c),'size':{
'x':0xa8c,'y':0x8c
},'zIndex':0x1,'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x2bab5f,_0x5ea41b,_0x50f318){
this['parent'](_0x2bab5f,_0x5ea41b,_0x50f318),this['addAnim']('idle',0x1,[0x0]);

}
}),EntityLevelBox=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/level-box.png',0x1a6,0x5a),'size':{
'x':0x1a6,'y':0x5a
},'zIndex':0x1,'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x53416d,_0x47c592,_0x2fd7aa){
this['parent'](_0x53416d,_0x47c592,_0x2fd7aa),this['addAnim']('idle',0x1,[0x0]);

}
}),EntityBottom=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/bottom.png',0x4b0,0x37),'size':{
'x':0x4b0,'y':0x37
},'zIndex':0x1,'currentScaleWidAndHei':null,'_alpha':0x0,'init':function(_0x41baf3,_0x1d36d0,_0x1ef6ab){
this['parent'](_0x41baf3,_0x1d36d0,_0x1ef6ab),this['addAnim']('idle',0x1,[0x0]);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.tutorial-popup')['requires']('impact.entity','game.entities.ingame.cell-normal','game.entities.text','game.entities.ingame.item-level1','game.entities.ingame.item-level2','game.entities.ingame.item-level3','game.entities.ingame.hand','game.entities.ingame.background')['defines'](function(){
EntityTutorial=ig['Entity']['extend']({
'infoMaps':{
'level':0x1,'width':0x4,'height':0x4,'numberTypeItems':0x3,'nameItems':[_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['SPINACH'],_STRINGS['Name_Item']['CHEESE']]
},'listRows':[],'itemPositions':{
0x1:[{
'row':0x0,'col':0x0
},{
'row':0x1,'col':0x0
},{
'row':0x3,'col':0x0
}],0x2:[{
'row':0x2,'col':0x1
},{
'row':0x2,'col':0x2
},{
'row':0x3,'col':0x3
}],0x3:[{
'row':0x3,'col':0x1
},{
'row':0x3,'col':0x2
},{
'row':0x1,'col':0x1
}]
},'stepTutorial':{
0x1:[{
'row':0x3,'col':0x3
},{
'row':0x2,'col':0x3
}],0x2:[{
'row':0x3,'col':0x0
},{
'row':0x2,'col':0x0
}],0x3:[{
'row':0x1,'col':0x1
},{
'row':0x3,'col':0x3
}],0x4:[{
'row':0x2,'col':0x0
},{
'row':0x1,'col':0x3
}]
},'cellDisabled':[],'currentStep':0x1,'enableTweenItem':!0x1,'init':function(_0x58a593,_0x389cc1,_0x2e1e4c){
this['parent'](_0x58a593,_0x389cc1,_0x2e1e4c),this['initBackground'](),this['initData'](),this['createMap'](),this['setNeighborhoodForCell'](),this['tutorialText']=ig['game']['spawnEntity'](EntityText,-0x270f,-0x270f,{
'text':_STRINGS['Game']['Tutorial'],'fontColor':'#fff','fontSize':0x3c,'fontStyle':'floane-regular'
}),this['tutorialText']['setAnchoredPosition'](0x0,0x3a,'center-top'),this['tween']({

},1.3,{
'onComplete':function(){
this['initHand']();

}['bind'](this)
})['start']();

},'initBackground':function(){
this['bg3']=ig['game']['spawnEntity'](EntityBackground3,0x0,0x0,{

}),this['bg3']['setAnchoredPosition'](-this['bg3']['size']['x']/0x2,-this['bg3']['size']['y']/0x2,'center-middle'),this['top']=ig['game']['spawnEntity'](EntityTop,0x0,0x0,{

}),this['top']['setAnchoredPosition'](-this['top']['size']['x']/0x2,0x0,'center-top'),this['levelBox']=ig['game']['spawnEntity'](EntityLevelBox,0x0,0x0,{

}),this['levelBox']['setAnchoredPosition'](-this['levelBox']['size']['x']/0x2,this['top']['size']['y']/0x2-this['levelBox']['size']['y']/0x2-0x2,'center-top'),this['bottom']=ig['game']['spawnEntity'](EntityBottom,0x0,0x0,{

}),this['bottom']['setAnchoredPosition'](-this['bottom']['size']['x']/0x2,-this['bottom']['size']['y']/0x2,'center-bottom');

},'draw':function(){
var _0x3dfe84=ig['system']['context'];
_0x3dfe84['fillStyle']=ig['system']['width']<ig['system']['height']?'#f9e8c0':'#433233',_0x3dfe84['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'update':function(){
this['parent']();

},'initData':function(){
this['width']=this['infoMaps']['width'],this['height']=this['infoMaps']['height'],this['currentGameLevel']=this['infoMaps']['level'],this['zIndexItem']=this['zIndex']+0x2,this['zIndexCell']=this['zIndex']+0x1;

},'createMap':function(){
for(var _0x138e4f=0x0;
_0x138e4f<this['height'];
_0x138e4f++){
for(var _0x1291bd=[],_0x1856fe=0x0;
_0x1856fe<this['width'];
_0x1856fe++){
var _0x4b7815=null,_0x4b7815=ig['game']['spawnEntity'](EntityCellNormal,-0x3e7,-0x3e7,{
'zIndex':this['zIndexCell'],'_parent':this
});
scaleValue=ig['ua']['mobile']?ig['game']['scaleOnMobile']:ig['game']['scaleOnDesktop'],this['_size']=this['size'],_0x4b7815['setScale'](scaleValue[ig['game']['numberCellWidthOfMap']],scaleValue[ig['game']['numberCellWidthOfMap']]),_0x4b7815['hide'](),_0x1291bd['push'](_0x4b7815);

}this['listRows']['push'](_0x1291bd);

}this['tween']({

},0.5,{
'onComplete':function(){
this['showMap']();

}['bind'](this)
})['start'](),this['tween']({

},1.5,{
'onComplete':function(){

}['bind'](this)
})['start']();

},'showMap':function(){
for(var _0x3822b1=this['width'],_0x77bcad=this['height'],_0x13e047=0x0;
_0x13e047<this['height'];
_0x13e047++)for(var _0x279ce5=0x0;
_0x279ce5<this['width'];
_0x279ce5++){
var _0x4ae06f=_0x279ce5-_0x3822b1/0x2,_0x4ea6f7=_0x13e047-_0x77bcad/0x2,_0x5d33f3=this['listRows'][_0x13e047][_0x279ce5];
_0x5d33f3['posOnBoard']={
'row':_0x13e047,'col':_0x279ce5
},_0x5d33f3['setAnchoredPosition'](_0x4ae06f*_0x5d33f3['size']['x'],_0x4ea6f7*_0x5d33f3['size']['y']+0x37,'center-middle'),_0x5d33f3['originAnchoredPosition']={
'x':_0x5d33f3['anchoredPositionX']/this['scaleResponsive'],'y':_0x5d33f3['anchoredPositionY']/this['scaleResponsive']
},_0x4ae06f=0.09*_0x13e047,_0x13e047==this['listRows']['length']-0x1&&_0x279ce5==this['listRows'][_0x13e047]['length']-0x1?_0x5d33f3['show'](0.3,_0x4ae06f,0x1,this['allowcatedItems']['bind'](this)):_0x5d33f3['show'](0.3,_0x4ae06f);

}
},'setNeighborhoodForCell':function(){
for(var _0x5b8d4d=0x0;
_0x5b8d4d<this['height'];
_0x5b8d4d++)for(var _0x64f6c7=0x0;
_0x64f6c7<this['width'];
_0x64f6c7++){
var _0x33f35f=this['listRows'][_0x5b8d4d][_0x64f6c7],_0x5da98b=this['listRows'][_0x5b8d4d][_0x64f6c7+0x1];
_0x5da98b&&_0x33f35f['setRightCell'](_0x5da98b),(_0x5da98b=this['listRows'][_0x5b8d4d][_0x64f6c7-0x1])&&_0x33f35f['setLeftCell'](_0x5da98b),0x0<=_0x5b8d4d-0x1&&(_0x5da98b=this['listRows'][_0x5b8d4d-0x1][_0x64f6c7])&&_0x33f35f['setUpCell'](_0x5da98b),_0x5b8d4d+0x1<this['listRows']['length']&&(_0x5da98b=this['listRows'][_0x5b8d4d+0x1][_0x64f6c7])&&_0x33f35f['setDownCell'](_0x5da98b);

}
},'allowcatedItems':function(){
for(var _0x11e17c=0x0;
_0x11e17c<this['infoMaps']['numberTypeItems'];
_0x11e17c++)this['createItems'](this['infoMaps']['nameItems'][_0x11e17c],_0x11e17c);

},'createItems':function(_0xc38c2,_0x2c91f5){
for(var _0x34a6ab=0x0;
0x3>_0x34a6ab;
_0x34a6ab++)ig['game']['spawnEntity'](EntityItemLevel1,0x0,0x0,{
'nameItem':_0xc38c2
})['setCell'](this['listRows'][this['itemPositions'][_0x2c91f5+0x1][_0x34a6ab]['row']][this['itemPositions'][_0x2c91f5+0x1][_0x34a6ab]['col']]);
this['preTweenHand']();

},'controlStep':function(){
0x1==this['currentStep']?this['step1']():0x2==this['currentStep']?this['step2']():0x3==this['currentStep']?this['step3']():0x4==this['currentStep']?this['step4']():0x5==this['currentStep']&&this['endTutorial']();

},'checkMerge':function(_0x1446e1){
if(_0x1446e1&&_0x1446e1['getItem']()){
if(0x1==_0x1446e1['getItem']()['getLevel']())var _0x2cc38a=0x3,_0x23a285=_0x1446e1,_0xdb2003=_0x1446e1;
else _0x2cc38a=this['infoMaps']['numberTypeItems'];
_0xdb2003=this['findFirstCell'](_0x1446e1),_0x23a285=_0xdb2003['firstLeftCell'],_0xdb2003=_0xdb2003['firstUpCell'],this['checkRowCol'](_0x2cc38a,_0x23a285,_0xdb2003,_0x1446e1);

}
},'findFirstCell':function(_0x2f516c){
for(var _0x1ce470=_0x2f516c;
)if(_0x1ce470['haveLeftCell']()){
if(this['isSameItem'](_0x1ce470['getLeftCell'](),_0x1ce470))_0x1ce470=_0x1ce470['getLeftCell']();
else break;

}else break;
for(;
)if(_0x2f516c['haveUpCell']()){
if(this['isSameItem'](_0x2f516c['getUpCell'](),_0x2f516c))_0x2f516c=_0x2f516c['getUpCell']();
else break;

}else break;
return{
'firstLeftCell':_0x1ce470,'firstUpCell':_0x2f516c
};

},'checkRowCol':function(_0x53ee69,_0x18d43a,_0x401d06,_0x594cbc){
var _0x5dc270=0x1,_0x2230e4=0x1,_0x23f0b0=[];
for(_0x23f0b0['push'](_0x18d43a);
)if(_0x18d43a['haveRightCell']()){
if(this['isSameItem'](_0x18d43a['getRightCell'](),_0x18d43a))_0x5dc270++,_0x18d43a=_0x18d43a['getRightCell'](),_0x23f0b0['push'](_0x18d43a);
else break;

}else break;
if(_0x5dc270==_0x53ee69)this['handleMerge'](_0x23f0b0,_0x594cbc);
else{
_0x23f0b0=[];
for(_0x23f0b0['push'](_0x401d06);
)if(_0x401d06['haveDownCell']()){
if(this['isSameItem'](_0x401d06['getDownCell'](),_0x401d06))_0x2230e4++,_0x401d06=_0x401d06['getDownCell'](),_0x23f0b0['push'](_0x401d06);
else break;

}else break;
_0x2230e4==_0x53ee69&&this['handleMerge'](_0x23f0b0,_0x594cbc);

}
},'isSameItem':function(_0x3b3780,_0x22fb46){
if(null==_0x3b3780||null==_0x22fb46)return!0x1;
var _0x2ed69f=!0x1;
return _0x3b3780['haveItem']()&&_0x22fb46['haveItem']()&&(0x1==_0x3b3780['getItem']()['getLevel']()&&0x1==_0x22fb46['getItem']()['getLevel']()?_0x3b3780['getItem']()['getNameItem']()==_0x22fb46['getItem']()['getNameItem']()&&(_0x2ed69f=!0x0):0x2==_0x3b3780['getItem']()['getLevel']()&&0x2==_0x22fb46['getItem']()['getLevel']()&&(_0x2ed69f=!0x0)),_0x2ed69f;

},'handleMerge':function(_0xfe9b33,_0x1cdfff){
var _0x445d86=_0x1cdfff['pos']['x']+_0x1cdfff['size']['x']/0x2-_0x1cdfff['getItem']()['size']['x']/0x2,_0x2cd1c6=_0x1cdfff['pos']['y']+_0x1cdfff['size']['y']/0x2-_0x1cdfff['getItem']()['size']['y']/0x2;
ig['soundHandler']['sfxPlayer']['play']('merge');
for(var _0x4dfac1=0x0;
_0x4dfac1<_0xfe9b33['length'];
_0x4dfac1++){
var _0x177c69=_0xfe9b33[_0x4dfac1]['getItem']();
_0x177c69&&(_0x177c69['removeCell'](),_0x177c69['stopTweens'](),0x0==_0x4dfac1?_0x177c69['tween']({
'pos':{
'x':_0x445d86,'y':_0x2cd1c6
}
},0.3,{
'onComplete':function(_0x15ef32,_0x4e2f29){
var _0x497af3=_0x15ef32['getNameItem'](),_0x37fb03=_0x15ef32['getLevel']();
_0x15ef32['kill'](),_0x4e2f29['getItem']()&&_0x4e2f29['getItem']()['kill']();
var _0x2e005d=null;
0x1==_0x37fb03?(_0x2e005d=ig['game']['spawnEntity'](EntityItemLevel2,0x0,0x0,{
'nameItem':_0x497af3
}),this['currentStep']+=0x1):0x2==_0x37fb03&&(this['itemFinal']=_0x2e005d=ig['game']['spawnEntity'](EntityItemLevel3,0x0,0x0,{
'currentGameLevel':this['currentGameLevel']
}),ig['game']['isWin']=!0x0,this['hand']&&(this['hand']['stopTweens'](),this['hand']['kill']()),this['tween']({

},0x1,{
'onComplete':function(){
this['controller']['showResultTutorialPopup'](),ig['game']['save']('tutorial',!0x1);

}['bind'](this)
})['start']()),_0x2e005d['setCell'](_0x4e2f29),this['controlStep'](),this['tween']({

},0.5,{
'onComplete':function(_0x4699a2){
this['checkMerge'](_0x4699a2);

}['bind'](this,_0x4e2f29)
})['start']();

}['bind'](this,_0x177c69,_0x1cdfff)
})['start']():_0x177c69['tween']({
'pos':{
'x':_0x445d86,'y':_0x2cd1c6
}
},0.3,{
'onComplete':function(_0x2beba9){
_0x2beba9['kill']();

}['bind'](null,_0x177c69)
})['start']());

}
},'initHand':function(){
this['hand']=ig['game']['spawnEntity'](EntityHand,-0x3e7,-0x3e7,{
'zIndex':0x98967f
}),this['step1']();

},'preTweenHand':function(){
var _0x5e5fa4=this['stepTutorial'][this['currentStep']][0x0]['row'],_0x44faac=this['stepTutorial'][this['currentStep']][0x0]['col'],_0x36fea5=this['stepTutorial'][this['currentStep']][0x1]['row'],_0x4c8ab0=this['stepTutorial'][this['currentStep']][0x1]['col'],_0x45191c={
'x':this['listRows'][_0x5e5fa4][_0x44faac]['pos']['x']+0x46,'y':this['listRows'][_0x5e5fa4][_0x44faac]['pos']['y']+0x46
},_0x153d61={
'x':this['listRows'][_0x36fea5][_0x4c8ab0]['pos']['x']+0x46,'y':this['listRows'][_0x36fea5][_0x4c8ab0]['pos']['y']+0x46
},_0x1199a9=this['listRows'][_0x5e5fa4][_0x44faac]['item'];
_0x1199a9&&(_0x1199a9['preCellTutor']=this['listRows'][_0x5e5fa4][_0x44faac],_0x1199a9['tarCellTutor']=this['listRows'][_0x36fea5][_0x4c8ab0]),this['enableTweenItem']=!0x1,this['hand']&&(this['hand']['pos']=_0x45191c,this['hand']['stopTweens'](),this['tweenHand'](_0x45191c,_0x153d61));

},'tweenHand':function(_0x4a4293,_0x2f9bc3){
this['hand']['tween']({
'pos':{
'x':_0x2f9bc3['x'],'y':_0x2f9bc3['y']
}
},0x1,{
'onComplete':function(_0x339f34,_0x5d1be8){
this['hand']['pos']['x']=_0x339f34['x'],this['hand']['pos']['y']=_0x339f34['y'],this['hand']['stopTweens'](),this['tweenHand'](_0x339f34,_0x5d1be8);

}['bind'](this,{
'x':_0x4a4293['x'],'y':_0x4a4293['y']
},_0x2f9bc3)
})['start']();

},'step1':function(){
console['log']('step1'),this['preTweenHand']();
var _0x2995dd=this['itemPositions'][0x1][0x0]['row'],_0x16cbfd=this['itemPositions'][0x1][0x0]['col'],_0xff5429=this['itemPositions'][0x1][0x1]['row'],_0x3d9e6f=this['itemPositions'][0x1][0x1]['col'],_0x2e256a=this['itemPositions'][0x1][0x2]['row'],_0x38e650=this['itemPositions'][0x1][0x2]['col'];
this['listRows'][_0x2995dd][_0x16cbfd]['item']['disableClick'](),this['listRows'][_0xff5429][_0x3d9e6f]['item']['disableClick'](),this['listRows'][_0x2e256a][_0x38e650]['item']['disableClick'](),this['cellDisabled']['push'](this['listRows'][_0x2995dd][_0x16cbfd]),this['cellDisabled']['push'](this['listRows'][_0xff5429][_0x3d9e6f]),this['cellDisabled']['push'](this['listRows'][_0x2e256a][_0x38e650]),_0x2995dd=this['itemPositions'][0x3][0x0]['row'],_0x16cbfd=this['itemPositions'][0x3][0x0]['col'],_0xff5429=this['itemPositions'][0x3][0x1]['row'],_0x3d9e6f=this['itemPositions'][0x3][0x1]['col'],_0x2e256a=this['itemPositions'][0x3][0x2]['row'],_0x38e650=this['itemPositions'][0x3][0x2]['col'],this['listRows'][_0x2995dd][_0x16cbfd]['item']['disableClick'](),this['listRows'][_0xff5429][_0x3d9e6f]['item']['disableClick'](),this['listRows'][_0x2e256a][_0x38e650]['item']['disableClick'](),this['cellDisabled']['push'](this['listRows'][_0x2995dd][_0x16cbfd]),this['cellDisabled']['push'](this['listRows'][_0xff5429][_0x3d9e6f]),this['cellDisabled']['push'](this['listRows'][_0x2e256a][_0x38e650]),_0x2995dd=this['itemPositions'][0x2][0x0]['row'],_0x16cbfd=this['itemPositions'][0x2][0x0]['col'],_0xff5429=this['itemPositions'][0x2][0x1]['row'],_0x3d9e6f=this['itemPositions'][0x2][0x1]['col'],this['listRows'][_0x2995dd][_0x16cbfd]['item']['disableClick'](),this['listRows'][_0xff5429][_0x3d9e6f]['item']['disableClick'](),this['cellDisabled']['push'](this['listRows'][_0x2995dd][_0x16cbfd]),this['cellDisabled']['push'](this['listRows'][_0xff5429][_0x3d9e6f]);

},'step2':function(){
console['log']('step2'),this['preTweenHand'](),this['cellDisabled']=[],this['listRows'][0x2][0x3]['item']['disableClick'](),this['listRows'][0x3][0x0]['item']['enableClick']();

},'step3':function(){
console['log']('step3'),this['preTweenHand'](),this['cellDisabled']=[],this['listRows'][0x2][0x0]['item']['disableClick'](),this['listRows'][0x1][0x1]['item']['enableClick']();

},'step4':function(){
console['log']('step4'),this['preTweenHand'](),this['cellDisabled']=[],this['listRows'][0x3][0x3]['item']&&this['listRows'][0x3][0x3]['item']['disableClick'](),this['listRows'][0x2][0x0]['item']&&this['listRows'][0x2][0x0]['item']['enableClick']();

},'tweenItem':function(_0x2dfc8f){
_0x2dfc8f['_size']['x']=0x96,_0x2dfc8f['_size']['y']=0x96,_0x2dfc8f['tween']({
'scale':{
'x':1.05,'y':1.05
}
},0.3,{
'onUpdate':function(_0x23eeb5){
this['enableTweenItem']&&_0x23eeb5['setScale'](_0x23eeb5['scale']['x'],_0x23eeb5['scale']['y']);

}['bind'](this,_0x2dfc8f),'onComplete':function(_0x4dd1b5){
_0x4dd1b5['tween']({
'scale':{
'x':0.95,'y':0.95
}
},0.3,{
'onUpdate':function(_0x2dd629){
this['enableTweenItem']&&_0x2dd629['setScale'](_0x2dd629['scale']['x'],_0x2dd629['scale']['y']);

}['bind'](this,_0x4dd1b5),'onComplete':function(_0x4ee0db){
_0x4ee0db['stopTweens'](),this['tweenItem'](_0x4ee0db);

}['bind'](this,_0x4dd1b5)
})['start']();

}['bind'](this,_0x2dfc8f)
})['start']();

},'endTutorial':function(){
console['log']('end\x20tutorial'),this['tutorialText']&&this['tutorialText']['kill'](),this['controller']&&this['controller']['gotoGame'](),this['kill']();

},'kill':function(){
var _0x477ff6=ig['game']['getEntitiesByType'](EntityItemLevel3)[0x0];
_0x477ff6&&_0x477ff6['kill']();
for(_0x477ff6=0x0;
_0x477ff6<this['height'];
_0x477ff6++)for(var _0x56ea79=0x0;
_0x56ea79<this['width'];
_0x56ea79++)this['listRows'][_0x477ff6][_0x56ea79]['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.particles.firework')['requires']('impact.entity')['defines'](function(){
var _0x34d1af=function(){
this['gravity']={
'min':0x0,'max':0x0
},this['friction']={
'min':0x2,'max':0x4
},this['wind']={
'min':0.2*-Math['PI'],'max':0.2*Math['PI']
},this['hue']={
'min':0x0,'max':0x168,'offset':0x5a
},this['brightness']={
'min':0x3c,'max':0x64
},this['alpha']={
'min':0.8,'max':0x1
},this['flickerChance']=0x0,this['fireworkConfigs']={
'length':{
'min':0x0,'max':0x1
},'width':{
'min':0x1,'max':0x4
},'speed':{
'min':0xc8,'max':0x190
},'accelerate':{
'min':0xa,'max':0x1e
}
},this['particleConfigs']={
'count':0x64,'length':{
'min':0x0,'max':0x3
},'width':{
'min':0x1,'max':0x4
},'speed':{
'min':0x190,'max':0x258
},'decay':{
'min':0x14,'max':0x28
}
},this['fireworks']=[],this['particles']=[];

};
_0x34d1af['prototype']['clear']=function(){
this['particles']=[],this['fireworks']=[];

},_0x34d1af['prototype']['update']=function(_0x27605e){
this['updateFireworks'](_0x27605e),this['updateParticles'](_0x27605e);

},_0x34d1af['prototype']['draw']=function(_0x25a2e9){
_0x25a2e9['save'](),_0x25a2e9['lineCap']='round',_0x25a2e9['lineJoin']='round',this['drawFireworks'](_0x25a2e9),this['drawParticles'](_0x25a2e9),_0x25a2e9['restore']();

},_0x34d1af['prototype']['spawnFirework']=function(_0x2a6152,_0x502e25,_0x40e7f0,_0x110a66){
this['fireworks']['push'](new _0x34d1af['Firework'](this,_0x2a6152,_0x502e25,_0x40e7f0,_0x110a66));

},_0x34d1af['prototype']['updateFireworks']=function(_0xc976f8){
for(var _0x11ed89=this['fireworks']['length']-0x1;
0x0<=_0x11ed89;
_0x11ed89--)this['fireworks'][_0x11ed89]['update'](_0xc976f8,_0x11ed89);

},_0x34d1af['prototype']['drawFireworks']=function(_0x14101d){
for(var _0x430dc3=this['fireworks']['length']-0x1;
0x0<=_0x430dc3;
_0x430dc3--)this['fireworks'][_0x430dc3]['draw'](_0x14101d);

},_0x34d1af['prototype']['spawnParticles']=function(_0xe5129a,_0x555c9c,_0x2ddf53){
for(var _0x2c0bf1=this['particleConfigs']['count'];
_0x2c0bf1--;
)this['particles']['push'](new _0x34d1af['Particle'](this,_0xe5129a,_0x555c9c,_0x2ddf53));

},_0x34d1af['prototype']['updateParticles']=function(_0x5293b5){
for(var _0x4c7f22=this['particles']['length']-0x1;
0x0<=_0x4c7f22;
_0x4c7f22--)this['particles'][_0x4c7f22]['update'](_0x5293b5,_0x4c7f22);

},_0x34d1af['prototype']['drawParticles']=function(_0x164154){
for(var _0x20b084=this['particles']['length']-0x1;
0x0<=_0x20b084;
_0x20b084--)this['particles'][_0x20b084]['draw'](_0x164154);

},_0x34d1af['prototype']['drawObject']=function(_0x471b83,_0x7ed2f8){
_0x471b83['save']();
var _0x15c863=_0x7ed2f8['lastPos'][_0x34d1af['RandomInt'](_0x7ed2f8['lastPos']['length']-_0x7ed2f8['flashTailLength'],_0x7ed2f8['lastPos']['length']-0x1)];
_0x471b83['beginPath'](),_0x471b83['moveTo'](Math['round'](_0x15c863['x']),Math['round'](_0x15c863['y']));
for(_0x15c863=0x0;
_0x15c863<_0x7ed2f8['length'];
_0x15c863++)_0x471b83['lineTo'](Math['round'](_0x7ed2f8['lastPos'][_0x15c863]['x']),Math['round'](_0x7ed2f8['lastPos'][_0x15c863]['y']));
_0x471b83['lineTo'](Math['round'](_0x7ed2f8['pos']['x']),Math['round'](_0x7ed2f8['pos']['y'])),_0x471b83['closePath'](),_0x471b83['lineWidth']=_0x7ed2f8['width'],_0x471b83['strokeStyle']='hsla('+_0x7ed2f8['hue']+',\x20100%,\x20'+_0x7ed2f8['brightness']+'%,\x20'+_0x7ed2f8['alpha']+')',_0x471b83['stroke'](),Math['random']()<this['flickerChance']&&(_0x471b83['beginPath'](),_0x15c863=_0x34d1af['RandomInt'](0x1*_0x7ed2f8['width'],1.2*_0x7ed2f8['width']),_0x471b83['arc'](Math['round'](_0x7ed2f8['pos']['x']),Math['round'](_0x7ed2f8['pos']['y']),_0x15c863/0x2,0x0,0x2*Math['PI'],!0x1),_0x471b83['closePath'](),_0x15c863=_0x34d1af['RandomInt'](0x28,0x50)/0x64,_0x471b83['fillStyle']='hsla('+_0x7ed2f8['hue']+',\x20100%,\x20'+_0x7ed2f8['brightness']+'%,\x20'+_0x15c863+')',_0x471b83['fill']()),_0x471b83['restore']();

},_0x34d1af['RandomInt']=function(_0x34ba5b,_0x1acf7c){
return _0x34ba5b+Math['floor']((_0x1acf7c-_0x34ba5b+0x1)*Math['random']());

},_0x34d1af['RandomFloat']=function(_0x23bd02,_0x5304f5){
return _0x23bd02+(_0x5304f5-_0x23bd02)*Math['random']();

};
var _0x358911=function(_0x5a6fc9,_0x255530,_0x46842e,_0x39da37,_0x568d18){
this['manager']=_0x5a6fc9,this['startX']=_0x255530,this['startY']=_0x46842e,this['targetX']=_0x39da37,this['targetY']=_0x568d18,this['pos']={
'x':_0x255530,'y':_0x46842e
},this['lastPos']=[],this['width']=_0x34d1af['RandomInt'](this['manager']['fireworkConfigs']['width']['min'],this['manager']['fireworkConfigs']['width']['max']),this['length']=_0x34d1af['RandomInt'](this['manager']['fireworkConfigs']['length']['min'],this['manager']['fireworkConfigs']['length']['max']),this['flashTailLength']=0x3;
for(_0x5a6fc9=0x0;
_0x5a6fc9<this['length']+this['flashTailLength'];
_0x5a6fc9++)this['lastPos']['push']({
'x':_0x255530,'y':_0x46842e
});
this['speed']=_0x34d1af['RandomInt'](this['manager']['fireworkConfigs']['speed']['min'],this['manager']['fireworkConfigs']['speed']['max']),this['angle']=Math['atan2'](_0x568d18-_0x46842e,_0x39da37-_0x255530),this['acceleration']=_0x34d1af['RandomInt'](this['manager']['fireworkConfigs']['accelerate']['min'],this['manager']['fireworkConfigs']['accelerate']['max'])/0x3e8,this['hue']=_0x34d1af['RandomInt'](this['manager']['hue']['min'],this['manager']['hue']['max']),this['brightness']=_0x34d1af['RandomInt'](this['manager']['brightness']['min'],this['manager']['brightness']['max']),this['alpha']=_0x34d1af['RandomInt'](this['manager']['alpha']['min'],this['manager']['alpha']['max']);

};
_0x358911['prototype']['addLastPosition']=function(_0x20521b,_0x5cec16){
this['lastPos']['unshift']({
'x':_0x20521b,'y':_0x5cec16
}),this['lastPos']['pop']();

},_0x358911['prototype']['update']=function(_0x21b7f4,_0x176df5){
var _0x26099f=Math['cos'](this['angle'])*this['speed']*_0x21b7f4,_0x3908f4=Math['sin'](this['angle'])*this['speed']*_0x21b7f4;
this['speed']*=0x1+this['acceleration'],this['addLastPosition'](this['pos']['x'],this['pos']['y']),this['startX']>this['targetX']?this['pos']['x']+_0x26099f<=this['targetX']?(this['pos']['x']=this['targetX'],this['hitX']=!0x0):this['pos']['x']+=_0x26099f:this['pos']['x']+_0x26099f>=this['targetX']?(this['pos']['x']=this['targetX'],this['hitX']=!0x0):this['pos']['x']+=_0x26099f,this['startY']>this['targetY']?this['pos']['y']+_0x3908f4<=this['targetY']?(this['pos']['y']=this['targetY'],this['hitY']=!0x0):this['pos']['y']+=_0x3908f4:this['pos']['y']+_0x3908f4>=this['targetY']?(this['pos']['y']=this['targetY'],this['hitY']=!0x0):this['pos']['y']+=_0x3908f4,this['hitX']&&this['hitY']&&(this['manager']['spawnParticles'](this['targetX'],this['targetY'],this['hue']),this['manager']['fireworks']['splice'](_0x176df5,0x1));

},_0x358911['prototype']['draw']=function(_0x3656c3){
this['manager']['drawObject'](_0x3656c3,this);

},_0x34d1af['Firework']=_0x358911,_0x358911=function(_0x7c8d80,_0x7375f5,_0x1fafd1,_0x28a6c5){
this['manager']=_0x7c8d80,this['pos']={
'x':_0x7375f5,'y':_0x1fafd1
},this['lastPos']=[],this['width']=_0x34d1af['RandomInt'](this['manager']['particleConfigs']['width']['min'],this['manager']['particleConfigs']['width']['max']),this['length']=_0x34d1af['RandomInt'](this['manager']['particleConfigs']['length']['min'],this['manager']['particleConfigs']['length']['max']),this['flashTailLength']=0x3;
for(_0x7c8d80=0x0;
_0x7c8d80<this['length']+this['flashTailLength'];
_0x7c8d80++)this['lastPos']['push']({
'x':_0x7375f5,'y':_0x1fafd1
});
this['angle']=_0x34d1af['RandomFloat'](0x0,0x2*Math['PI']),this['speed']=_0x34d1af['RandomInt'](this['manager']['particleConfigs']['speed']['min'],this['manager']['particleConfigs']['speed']['max']),this['decay']=_0x34d1af['RandomInt'](this['manager']['particleConfigs']['decay']['min'],this['manager']['particleConfigs']['decay']['max'])/0x3e8,this['friction']=0x1-_0x34d1af['RandomInt'](this['manager']['friction']['min'],this['manager']['friction']['max'])/0x64,this['gravity']=_0x34d1af['RandomInt'](this['manager']['gravity']['min'],this['manager']['gravity']['max']),this['wind']=_0x34d1af['RandomFloat'](this['manager']['wind']['min'],this['manager']['wind']['max'])/0x19,this['hue']=_0x28a6c5+_0x34d1af['RandomInt'](-this['manager']['hue']['offset'],this['manager']['hue']['offset']),this['brightness']=_0x34d1af['RandomInt'](this['manager']['brightness']['min'],this['manager']['brightness']['max']),this['alpha']=_0x34d1af['RandomInt'](this['manager']['alpha']['min'],this['manager']['alpha']['max']);

},_0x358911['prototype']['addLastPosition']=function(_0x2fc337,_0xa050e9){
this['lastPos']['unshift']({
'x':_0x2fc337,'y':_0xa050e9
}),this['lastPos']['pop']();

},_0x358911['prototype']['update']=function(_0x21ffb6,_0x36f197){
var _0x153d1e=Math['cos'](this['angle'])*this['speed'],_0x35c733=Math['sin'](this['angle'])*this['speed']+this['gravity'];
this['speed']*=this['friction'],this['angle']+=this['wind'],this['alpha']-=this['decay'],this['addLastPosition'](this['pos']['x'],this['pos']['y']),this['pos']['x']+=_0x153d1e*_0x21ffb6,this['pos']['y']+=_0x35c733*_0x21ffb6,0.05>this['alpha']&&this['manager']['particles']['splice'](_0x36f197,0x1);

},_0x358911['prototype']['draw']=function(_0x18e35f){
this['manager']['drawObject'](_0x18e35f,this);

},_0x34d1af['Particle']=_0x358911,window['Fireworks']=_0x34d1af,EntityFireworks=ig['Entity']['extend']({
'init':function(){
this['parent'](),this['zIndex']=Number['MAX_VALUE'],this['fireworks']=new _0x34d1af(),window['test']=this,window['test']['fireworks']['spawnFirework'](0x0,0x0,0x1f4,0x1f4);

},'update':function(){
this['fireworks']['update'](ig['system']['tick']);

},'draw':function(){
this['fireworks']['draw'](ig['system']['context']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.overlay')['requires']('impact.entity')['defines'](function(){
EntityOverlay=ig['Entity']['extend']({
'init':function(_0xdddea1,_0x55328f,_0xe82553){
this['parent'](_0xdddea1,_0x55328f,_0xe82553);

},'draw':function(){
ig['system']['context']['fillStyle']='#f9e8c0',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.rv-popup')['requires']('game.entities.popups.popup','game.entities.button.rv-button','game.entities.popups.overlay')['defines'](function(){
EntityRvPopup=EntityPopup['extend']({
'init':function(_0x1adbbc,_0x1b4c6c,_0x4de17d){
this['parent'](_0x1adbbc,_0x1b4c6c,_0x4de17d),this['spawnElements']();

},'spawnElements':function(){
this['parent'](),this['panel']&&this['panel']['kill'](),this['homeButton']&&this['homeButton']['kill'](),this['onoffButtonBgm']['kill'](),this['onoffButtonSfx']['kill'](),this['iconBgm']['kill'](),this['iconSfx']['kill'](),this['overlay']=ig['game']['spawnEntity'](EntityOverlay,0x0,0x0,{

}),this['overlay']['setAnchoredPosition'](-this['overlay']['size']['x']/0x2,-this['overlay']['size']['y']/0x2-this['_posYBegin'],'center-middle');
var _0x2ce9ac;
this['isSuccess']?(_0x2ce9ac=_STRINGS['Game']['Success'],this['rvButton']=ig['game']['spawnEntity'](EntitySuccess,this['x'],this['y'],{
'controller':this['controller'],'parentpopup':this
})):(_0x2ce9ac=_STRINGS['Game']['Fail'],this['rvButton']=ig['game']['spawnEntity'](EntityFail,this['x'],this['y'],{
'controller':this['controller'],'parentpopup':this
})),this['rewardText']=ig['game']['spawnEntity'](EntityText,-0x270f,-0x270f,{
'text':_0x2ce9ac,'fontColor':'#000','fontSize':0x50,'fontStyle':'floane-regular'
}),this['rewardText']['setAnchoredPosition'](0x0,-this['_posYBegin']-0x64,'middle-center'),this['rvButton']['setAnchoredPosition'](-this['rvButton']['size']['x']/0x2,this['panel']['anchoredPositionY']+this['panel']['size']['y']-0x15e,'center-middle'),this['addElementToArray'](this['overlay']),this['addElementToArray'](this['rvButton']),this['addElementToArray'](this['rewardText']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('game.entities.controllers.controller','game.entities.text','game.entities.ingame.map','game.entities.ingame.clock','game.entities.button.pause-button','game.entities.popups.pause-popup','game.entities.popups.result-popup','game.entities.popups.timeup-popup','game.entities.popups.tutorial-popup','game.entities.ingame.background','game.entities.particles.firework','game.entities.popups.rv-popup')['defines'](function(){
EntityGameController=EntityController['extend']({
'infoMaps':{
0x1:{
'level':0x1,'width':0x4,'height':0x4,'numberTypeItems':0x3,'nameItems':[_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['SPINACH'],_STRINGS['Name_Item']['CHEESE']]
},0x2:{
'level':0x2,'width':0x4,'height':0x4,'numberTypeItems':0x3,'nameItems':[_STRINGS['Name_Item']['RED_CABBAGE'],_STRINGS['Name_Item']['LETTUCE'],_STRINGS['Name_Item']['CARROT']]
},0x3:{
'level':0x3,'width':0x4,'height':0x4,'numberTypeItems':0x3,'nameItems':[_STRINGS['Name_Item']['BEEF'],_STRINGS['Name_Item']['WALNUT'],_STRINGS['Name_Item']['ARUGULA']]
},0x4:{
'level':0x4,'width':0x4,'height':0x4,'numberTypeItems':0x4,'nameItems':[_STRINGS['Name_Item']['SALMON'],_STRINGS['Name_Item']['AVOCADO'],_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['SPINACH']]
},0x5:{
'level':0x5,'width':0x4,'height':0x4,'numberTypeItems':0x4,'nameItems':[_STRINGS['Name_Item']['SPINACH'],_STRINGS['Name_Item']['ARUGULA'],_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['ONION']]
},0x6:{
'level':0x6,'width':0x4,'height':0x4,'numberTypeItems':0x4,'nameItems':[_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['CUCUMBER'],_STRINGS['Name_Item']['LETTUCE'],_STRINGS['Name_Item']['ONION']]
},0x7:{
'level':0x7,'width':0x5,'height':0x5,'numberTypeItems':0x5,'nameItems':[_STRINGS['Name_Item']['BEEF'],_STRINGS['Name_Item']['LETTUCE'],_STRINGS['Name_Item']['BLACK_OLIVE'],_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['EGG']]
},0x8:{
'level':0x8,'width':0x5,'height':0x5,'numberTypeItems':0x5,'nameItems':[_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['BLACK_OLIVE'],_STRINGS['Name_Item']['TOFU'],_STRINGS['Name_Item']['LETTUCE'],_STRINGS['Name_Item']['ONION']]
},0x9:{
'level':0x9,'width':0x6,'height':0x6,'numberTypeItems':0x6,'nameItems':[_STRINGS['Name_Item']['EGG_PLANT'],_STRINGS['Name_Item']['BELL_PEPPER'],_STRINGS['Name_Item']['TOMATO'],_STRINGS['Name_Item']['CUCUMBER'],_STRINGS['Name_Item']['PASTA'],_STRINGS['Name_Item']['SPINACH']]
},0xa:{
'level':0xa,'width':0x6,'height':0x6,'numberTypeItems':0x6,'nameItems':[_STRINGS['Name_Item']['LETTUCE'],_STRINGS['Name_Item']['SPINACH'],_STRINGS['Name_Item']['BROCCOLI'],_STRINGS['Name_Item']['MUSHROOM'],_STRINGS['Name_Item']['ARUGULA'],_STRINGS['Name_Item']['BELL_PEPPER']]
}
},'currentLevel':0x1,'maxTime':0x1e,'init':function(_0x3526aa,_0x26a019,_0xdbc5fe){
this['parent'](_0x3526aa,_0x26a019,_0xdbc5fe),ig['loader']['_drawStatus']=0x0,ig['game']['isWin']=!0x1,ig['game']['isPaused']=!0x1,ig['game']['isGameover']=!0x1,ig['game']['gameController']=this,this['initBackground'](),this['initData'](),this['checkTutorial']();

},'initBackground':function(){
this['bg3']=ig['game']['spawnEntity'](EntityBackground3,0x0,0x0,{

}),this['bg3']['setAnchoredPosition'](-this['bg3']['size']['x']/0x2,-this['bg3']['size']['y']/0x2,'center-middle'),this['top']=ig['game']['spawnEntity'](EntityTop,0x0,0x0,{

}),this['top']['setAnchoredPosition'](-this['top']['size']['x']/0x2,0x0,'center-top'),this['top2']=ig['game']['spawnEntity'](EntityTop,0x0,0x0,{

}),this['top2']['setAnchoredPosition'](-this['top']['size']['x']-this['top']['size']['x']/0x2,0x0,'center-top'),this['top']['setAnchoredPosition'](-this['top']['size']['x']/0x2,0x0,'center-top'),this['top3']=ig['game']['spawnEntity'](EntityTop,0x0,0x0,{

}),this['top3']['setAnchoredPosition'](this['top']['size']['x']/0x2,0x0,'center-top'),this['levelBox']=ig['game']['spawnEntity'](EntityLevelBox,0x0,0x0,{

}),this['levelBox']['setAnchoredPosition'](-this['levelBox']['size']['x']/0x2,this['top']['size']['y']/0x2-this['levelBox']['size']['y']/0x2-0x2,'center-top'),this['bottom']=ig['game']['spawnEntity'](EntityBottom,0x0,0x0,{

}),this['bottom']['setAnchoredPosition'](-this['bottom']['size']['x']/0x2,-this['bottom']['size']['y']/0x2,'center-bottom'),this['bottom2']=ig['game']['spawnEntity'](EntityBottom,0x0,0x0,{

}),this['bottom2']['setAnchoredPosition'](-this['bottom']['size']['x']-this['bottom']['size']['x']/0x2,-this['bottom']['size']['y']/0x2,'center-bottom'),this['bottom3']=ig['game']['spawnEntity'](EntityBottom,0x0,0x0,{

}),this['bottom3']['setAnchoredPosition'](this['bottom']['size']['x']/0x2,-this['bottom']['size']['y']/0x2,'center-bottom');

},'initData':function(){
this['currentLevel']=ig['game']['currentLevel'],ig['game']['numberCellWidthOfMap']=this['infoMaps'][this['currentLevel']]['width'];

},'checkTutorial':function(){
ig['game']['load']('tutorial')?this['tutorial']=ig['game']['spawnEntity'](EntityTutorial,0x0,0x0,{
'controller':this
}):this['gotoGame']();

},'gotoGame':function(){
this['initMap'](),this['initUI']();

},'initMap':function(){
this['map']=ig['game']['spawnEntity'](EntityMap,0x64,0x64,{
'zIndex':this['zIndex']+0x1,'_parent':this,'infoMap':this['infoMaps'][this['currentLevel']],'controller':this,'currentLevel':this['currentLevel']
});

},'initUI':function(){
this['clock']=ig['game']['spawnEntity'](EntityClock,-0x270f,-0x270f,{
'controller':this
}),this['level']=ig['game']['spawnEntity'](EntityText,-0x270f,-0x270f,{
'text':_STRINGS['Game']['Level']+'\x20'+this['currentLevel'],'fontColor':'#fff','fontSize':0x3c,'fontStyle':'floane-regular'
}),this['pauseBtn']=ig['game']['spawnEntity'](EntityPauseButton,-0x270f,-0x270f,{
'controller':this
}),this['clock']['setAnchoredPosition'](0xa,0x19,'top-left'),this['level']['setAnchoredPosition'](0x0,0x3a,'top-center'),this['pauseBtn']['setAnchoredPosition'](-this['pauseBtn']['size']['x']-0xa,0x11,'top-right');

},'showPausePopup':function(){
this['pausePopup']=ig['game']['spawnEntity'](EntityPausePopup,0x0,0x0,{
'controller':this
}),this['pausePopup']['showPopup'](),this['pauseBtn']['disableClick'](),this['map']['preventClick'](),this['clock']['lock']();

},'hidePausePopup':function(){
this['pausePopup']&&this['pausePopup']['hidePopup'](),this['map']&&this['map']['enableClick'](),this['pauseBtn']&&this['pauseBtn']['enableClick'](),this['clock']&&this['clock']['unlock']();

},'showTimeupPopup':function(){
ig['game']['isGameover']=!0x0,ig['game']['isWin']||(this['timeupPopup']=ig['game']['spawnEntity'](EntityTimeupPopup,0x0,0x0,{
'controller':this
}),this['timeupPopup']['showPopup'](),this['pauseBtn']['disableClick'](),this['map']['preventClick']());

},'hideTimeupPopup':function(){
ig['game']['isGameover']=!0x1,this['timeupPopup']&&this['timeupPopup']['hidePopup'](),this['map']['enableClick'](),this['pauseBtn']['enableClick'](),this['maxTime']+=0xa,this['clock']['unlock']();

},'showRvPopup':function(_0x3cd7dc){
ig['game']['isGameover']=!0x0,ig['game']['isWin']||(this['rvPopup']=ig['game']['spawnEntity'](EntityRvPopup,0x0,0x0,{
'controller':this,'isSuccess':_0x3cd7dc
}),this['rvPopup']['showPopup'](),this['pauseBtn']['disableClick'](),this['map']['preventClick']());

},'hideRvPopup':function(){
ig['game']['isGameover']=!0x1,this['rvPopup']&&this['rvPopup']['hidePopup'](),this['map']['enableClick'](),this['pauseBtn']['enableClick']();

},'showResultPopup':function(){
text=ig['game']['load']('tutorial')?_STRINGS['Game']['TutorialText']:_STRINGS['Game']['GameOver'],this['resultPopup']=ig['game']['spawnEntity'](EntityResultPopup,0x0,0x0,{
'controller':this,'item':this['map']['itemFinal'],'text':text
}),this['resultPopup']['showPopup'](),this['pauseBtn']['disableClick'](),this['clock']['lock'](),this['map']['preventClick']();

},'showResultTutorialPopup':function(){
text=ig['game']['load']('tutorial')?_STRINGS['Game']['TutorialText']:_STRINGS['Game']['GameOver'],this['resultPopup']=ig['game']['spawnEntity'](EntityResultPopup,0x0,0x0,{
'controller':this,'item':0x1,'text':text
}),this['resultPopup']['showPopup']();

},'showRewardedVideo':function(){
this['rewardedVideoResult'](!0x0);

},'rewardedVideoResult':function(_0x33b2b4){
_0x33b2b4?this['showRvPopup'](!0x0):this['showRvPopup'](!0x1);

},'hideResultPopup':function(){
this['resultPopup']&&this['resultPopup']['hidePopup'](),this['pauseBtn']['enableClick']();

},'update':function(){
this['parent']();

},'draw':function(){
var _0x43456a=ig['system']['context'];
_0x43456a['fillStyle']='#f9e8c0',_0x43456a['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.button.settings-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntitySettingsButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/setting-button.png',0xe6,0x64),'size':{
'x':0xe6,'y':0x64
},'init':function(_0x25c8e5,_0x34255c,_0x35c315){
this['parent'](_0x25c8e5,_0x34255c,_0x35c315),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),this['controller']['showSettingsPopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.play-button')['requires']('game.entities.button.button-origin')['defines'](function(){
EntityPlayButton=EntityButtonOrigin['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/play-button.png',0x11b,0x7b),'size':{
'x':0x11b,'y':0x7b
},'init':function(_0x4ef5dd,_0xb390fb,_0xae7e23){
this['parent'](_0x4ef5dd,_0xb390fb,_0xae7e23),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'handleClick':function(){
this['parent'](),ig['game']['director']['jumpTo'](LevelSelectLevel);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.popups.settings-popup')['requires']('game.entities.popups.popup')['defines'](function(){
EntitySettingsPopup=EntityPopup['extend']({
'init':function(_0x44862f,_0xe2a277,_0x714fb0){
this['parent'](_0x44862f,_0xe2a277,_0x714fb0),this['spawnElements']();

},'update':function(){
this['parent']();

},'spawnElements':function(){
this['parent'](),this['title']=ig['game']['spawnEntity'](EntityText,this['x'],this['y'],{
'fontSize':0x55,'fontColor':'#140f0a','text':_STRINGS['Game']['Settings'],'zIndex':this['zIndex']+0x5,'fontStyle':'floane-regular'
}),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2+0xf,this['panel']['anchoredPositionY']+0x8c,'center-middle'),this['addElementToArray'](this['title']);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.button.moregame-button')['requires']('game.entities.buttons.button','game.entities.button.button-origin','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGame=EntityButtonOrigin['extend']({
'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/moregames-button.png',0xe6,0x64),'size':{
'x':0xe6,'y':0x64
},'init':function(_0x222ae6,_0x1be83d,_0x247af4){
this['addAnim']('idle',0x1,[0x0]),this['text']=_0x247af4['text'],this['id']=_0x247af4['id'],this['parent'](_0x222ae6,_0x1be83d,_0x247af4),ig['global']['wm']||(this['div_layer_name']=_0x247af4['div_layer_name']?_0x247af4['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x145174=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x145174&&ig['domHandler']['show'](_0x145174);

},'hide':function(){
var _0x38433c=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x38433c&&ig['domHandler']['hide'](_0x38433c);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.menu.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/title/title.png',0x228,0x231),'size':{
'x':0x228,'y':0x231
},'init':function(_0x24188c,_0x3db6ba,_0x3c5a8d){
this['parent'](_0x24188c,_0x3db6ba,_0x3c5a8d),this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.menu-controller')['requires']('game.entities.controllers.controller','game.entities.button.settings-button','game.entities.button.play-button','game.entities.popups.settings-popup','game.entities.button.moregame-button','game.entities.menu.title','game.entities.ingame.background')['defines'](function(){
EntityMenuController=EntityController['extend']({
'init':function(_0x546aff,_0x3ddead,_0x20e4ec){
this['parent'](_0x546aff,_0x3ddead,_0x20e4ec),ig['loader']['_drawStatus']=0x0,this['initBackground'](),this['spawnElements']();

},'update':function(){
this['parent']();

},'initBackground':function(){
this['bg2']=ig['game']['spawnEntity'](EntityBackground2,0x0,0x0,{

}),this['bg2']['setAnchoredPosition'](-this['bg2']['size']['x']/0x2,-this['bg2']['size']['y']/0x2,'center-middle');

},'spawnElements':function(){
this['playButton']=ig['game']['spawnEntity'](EntityPlayButton,-0x270f,-0x270f,{
'controller':this
}),this['settingsButton']=ig['game']['spawnEntity'](EntitySettingsButton,-0x270f,-0x270f,{
'controller':this
}),this['title']=ig['game']['spawnEntity'](EntityTitle,-0x270f,-0x270f,{

}),this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x14,0x14,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}),this['title']['zIndex']=this['zIndex']+0x1,this['settingsButton']['zIndex']=this['zIndex']+0x1,this['playButton']['zIndex']=this['zIndex']+0x1,_SETTINGS['MoreGames']['Enabled']?(this['moregameButton']=ig['game']['spawnEntity'](EntityButtonMoreGame,-0x270f,-0x270f,{

}),this['moregameButton']['setAnchoredPosition'](-this['moregameButton']['size']['x']/0x2-0xb4,0x12c,'center-middle'),this['settingsButton']['setAnchoredPosition'](-this['settingsButton']['size']['x']/0x2+0xb4,0x12c,'center-middle')):this['settingsButton']['setAnchoredPosition'](-this['settingsButton']['size']['x']/0x2,0x118,'center-middle'),this['title']['setAnchoredPosition'](-this['title']['size']['x']/0x2,-0x1e0,'center-middle'),this['playButton']['setAnchoredPosition'](-this['playButton']['size']['x']/0x2,0x96,'center-middle'),this['addButtonToArray'](this['playButton']),this['addButtonToArray'](this['settingsButton']),this['moregameButton']&&this['addButtonToArray'](this['moregameButton']);

},'draw':function(){
var _0x290c65=ig['system']['context'];
_0x290c65['fillStyle']='#433233',_0x290c65['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'showSettingsPopup':function(){
ig['soundHandler']['sfxPlayer']['play']('popup'),this['disableAllButtons'](),this['settingsPopup']=ig['game']['spawnEntity'](EntitySettingsPopup,0x64,0x64,{
'controller':this
}),this['settingsPopup']['showPopup']();

},'hideSettingsPopup':function(){
ig['soundHandler']['sfxPlayer']['play']('popup'),this['enableAllbuttons'](),this['settingsPopup']&&this['settingsPopup']['hidePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.menu')['requires']('impact.image','game.entities.controllers.menu-controller')['defines'](function(){
LevelMenu={
'entities':[{
'type':'EntityMenuController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.result-controller')['requires']('game.entities.controllers.controller')['defines'](function(){
EntityResultController=EntityController['extend']({
'init':function(_0x57a872,_0xbd82ae,_0x4f6cd6){
this['parent'](_0x57a872,_0xbd82ae,_0x4f6cd6),ig['loader']['_drawStatus']=0x0,this['spawnElements'](),this['showResultPopup']();

},'update':function(){
this['parent']();

},'spawnElements':function(){

},'showResultPopup':function(){
ig['soundHandler']['sfxPlayer']['play']('popup'),this['resultPopup']=ig['game']['spawnEntity'](EntityResultPopup,0x64,0x64,{
'controller':this,'zIndex':this['zIndex']+0x5
}),this['resultPopup']['showPopup']();

},'hideResultPopup':function(){
ig['soundHandler']['sfxPlayer']['play']('popup'),this['resultPopup']&&this['resultPopup']['hidePopup']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.result')['requires']('impact.image','game.entities.controllers.result-controller')['defines'](function(){
LevelResult={
'entities':[{
'type':'EntityResultController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.select-levels.panel-level')['requires']('impact.entity')['defines'](function(){
EntityPanelLevel=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['NEVER'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/select-levels/level-panel.png',0x96,0x96),'size':{
'x':0x96,'y':0x96
},'textLevel':null,'text':'','selectLevel':null,'unlocked':!0x1,'canClick':!0x0,'isUsed':!0x1,'init':function(_0xf3cc2b,_0xac6c8,_0x47d07b){
this['parent'](_0xf3cc2b,_0xac6c8,_0x47d07b),this['addAnim']('idle',0x1,[0x0]),this['textLevel']=ig['game']['spawnEntity'](EntityText,-0x270f,-0x270f,{
'text':this['text'],'fontColor':'#000','fontSize':0x46,'fontStyle':'floane-regular'
}),!0x1==this['unlocked']&&(this['currentAnim']['alpha']=0.5),this['isUsed']||(this['currentAnim']['alpha']=0x0);

},'update':function(){
this['parent'](),this['textLevel']&&(this['textLevel']['pos']={
'x':this['pos']['x']+this['size']['x']/0x2,'y':this['pos']['y']+this['size']['y']/0x2-0x7
});

},'hide':function(){
this['isUsed']&&(this['currentAnim']['alpha']=0x0,this['textLevel']['_globalAlpha']=0x0,this['canClick']=!0x1,this['zIndex']-=0x1);

},'show':function(){
this['isUsed']&&(this['currentAnim']['alpha']=!0x1==this['unlocked']?0.5:0x1,this['textLevel']['_globalAlpha']=0x1,this['canClick']=!0x0,this['zIndex']+=0x1);

},'setUsed':function(_0x26227d){
this['isUsed']=_0x26227d;

},'clicked':function(){
this['unlocked']&&this['canClick']&&this['selectLevel']&&(this['selectLevel']['levelSelected'](this['text']),ig['soundHandler']['sfxPlayer']['play']('clickButton'));

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select-levels.common-button')['requires']('impact.entity')['defines'](function(){
EntityCommonButton=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'collides':ig['Entity']['COLLIDES']['NEVER'],'isClicked':!0x1,'init':function(_0x2f313b,_0x34abf3,_0x30b4f3){
this['parent'](_0x2f313b,_0x34abf3,_0x30b4f3);

},'update':function(){
this['parent']();

},'hide':function(){
this['currentAnim']['alpha']=0x0,this['isClicked']=!0x0;

},'show':function(){
this['currentAnim']['alpha']=0x1,this['isClicked']=!0x1;

},'clicked':function(){
this['isClicked']||(this['isClicked']=!0x0,this['tween']({
'scale':{
'x':0.9,'y':0.9
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'onComplete':function(){
this['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'onComplete':function(){
this['isClicked']=!0x1,this['handleClick']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']());

},'handleClick':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select-levels.left-button')['requires']('game.entities.select-levels.common-button')['defines'](function(){
EntityLeftButton=EntityCommonButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/left-button.png',0xbf,0x53),'size':{
'x':0xbf,'y':0x53
},'init':function(_0xae1f90,_0x243518,_0x372897){
this['parent'](_0xae1f90,_0x243518,_0x372897),this['addAnim']('idle',0x1,[0x0]);

},'handleClick':function(){
this['parentPage']&&this['parentPage']['prePage']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select-levels.right-button')['requires']('game.entities.select-levels.common-button')['defines'](function(){
EntityRightButton=EntityCommonButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/right-button.png',0xbf,0x53),'size':{
'x':0xbf,'y':0x53
},'init':function(_0x24dfc4,_0x2d0a92,_0xa726ea){
this['parent'](_0x24dfc4,_0x2d0a92,_0xa726ea),this['addAnim']('idle',0x1,[0x0]);

},'handleClick':function(){
this['parentPage']&&this['parentPage']['nextPage']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select-levels.select-level')['requires']('impact.entity','game.entities.select-levels.panel-level','game.entities.ingame.background','game.entities.select-levels.left-button','game.entities.select-levels.right-button','game.entities.button.home-button')['defines'](function(){
COL_SPACE=ROW_SPACE=0x14,TOTAL_LEVELS=0xa,TOTAL_COL=0x5,TOTAL_ROW=0x2,EntitySelectLevel=ig['Entity']['extend']({
'namePage':'select-level','grid':{
'width':0x3,'height':0x4
},'totalLevels':0x14,'numberPages':0x1,'listCells':[],'listPages':[],'currentPage':0x1,'init':function(_0x38d4f9,_0x307b6b,_0x3ded72){
this['parent'](_0x38d4f9,_0x307b6b,_0x3ded72),this['initData'](),this['initButtons'](),this['initTitle'](),this['initGrid'](),this['sortGrid']();

},'initData':function(){
this['levelUnlocked']=ig['game']['load']('levelUnlocked'),this['totalLevels']=TOTAL_LEVELS,this['grid']['width']=TOTAL_COL,this['grid']['height']=TOTAL_ROW,this['numberPages']=Math['floor'](this['totalLevels']/(this['grid']['width']*this['grid']['height'])),0x0<this['totalLevels']%(this['grid']['width']*this['grid']['height'])&&(this['numberPages']+=0x1),0x1<this['numberPages']&&this['initControlPageButton']();

},'initButtons':function(){
this['homeButton']=ig['game']['spawnEntity'](EntityHomeButton,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x3,'namePage':this['namePage']
}),this['homeButton']['setAnchoredPosition'](0x14,0x14,'top-left');

},'initBackground':function(){

},'draw':function(){
var _0x58731d=ig['system']['context'];
_0x58731d['fillStyle']='#433233',_0x58731d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'initTitle':function(){
this['title']=ig['game']['spawnEntity'](EntityText,-0x270f,-0x270f,{
'text':_STRINGS['Game']['SelectLevel'],'fontColor':'#fff','fontSize':0x64,'fontStyle':'floane-regular'
}),this['title']['setAnchoredPosition'](0x0,0x64,'top');

},'update':function(){
this['parent']();

},'initControlPageButton':function(){
this['leftButton']=ig['game']['spawnEntity'](EntityLeftButton,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x3,'parentPage':this
}),this['rightButton']=ig['game']['spawnEntity'](EntityRightButton,-0x270f,-0x270f,{
'zIndex':this['zIndex']+0x3,'parentPage':this
}),this['leftButton']['setAnchoredPosition'](-0x1d6,-this['size']['y']/0x2,'center-middle'),this['rightButton']['setAnchoredPosition'](0x15e,-this['size']['y']/0x2,'center-middle'),this['leftButton']['hide']();

},'initGrid':function(){
for(var _0x39d98e=0x1,_0x2a98e8=0x0;
_0x2a98e8<this['numberPages'];
_0x2a98e8++){
for(var _0x115a47=[],_0x29d998=0x0;
_0x29d998<this['grid']['height'];
_0x29d998++){
for(var _0xdf1851=[],_0x53a31b=0x0;
_0x53a31b<this['grid']['width'];
_0x53a31b++){
var _0x13199a=ig['game']['spawnEntity'](EntityPanelLevel,-0x3e7,-0x3e7,{
'text':_0x39d98e,'selectLevel':this,'unlocked':this['levelUnlocked'][_0x39d98e],'zIndex':this['zIndex']+0x3
});
_0x13199a['setUsed'](!0x0),_0xdf1851['push'](_0x13199a),_0x39d98e>this['totalLevels']&&(_0x13199a['hide'](),_0x13199a['setUsed'](!0x1)),_0x39d98e++;

}_0x115a47['push'](_0xdf1851);

}this['listPages']['push'](_0x115a47);

}
},'sortGrid':function(){
this['showCurrentPage']();

},'showCurrentPage':function(){
for(var _0x49a7e8=this['listPages'][this['currentPage']-0x1],_0x118a40=0x0;
_0x118a40<this['grid']['height'];
_0x118a40++)for(var _0x1159f2=0x0;
_0x1159f2<this['grid']['width'];
_0x1159f2++){
var _0xee9b89=_0x49a7e8[_0x118a40][_0x1159f2]['size']['x'],_0x5a7e7e=_0x49a7e8[_0x118a40][_0x1159f2]['size']['y'],_0xee9b89=-(_0xee9b89*this['grid']['width']+COL_SPACE*(this['grid']['width']-0x1))/0x2+_0x1159f2*(_0xee9b89+COL_SPACE),_0x5a7e7e=-(_0x5a7e7e*this['grid']['height']+ROW_SPACE*(this['grid']['height']-0x1))/0x2+_0x118a40*(_0x5a7e7e+ROW_SPACE);
_0x49a7e8[_0x118a40][_0x1159f2]['show'](),_0x49a7e8[_0x118a40][_0x1159f2]['setAnchoredPosition'](_0xee9b89,_0x5a7e7e,'center-middle');

}
},'hideCurrentPage':function(){
for(var _0x2b4911=this['listPages'][this['currentPage']-0x1],_0x2f6d2f=0x0;
_0x2f6d2f<this['grid']['height'];
_0x2f6d2f++)for(var _0x21868a=0x0;
_0x21868a<this['grid']['width'];
_0x21868a++)_0x2b4911[_0x2f6d2f][_0x21868a]['hide']();

},'nextPage':function(){
this['leftButton']['show'](),this['rightButton']['show'](),this['currentPage']<this['numberPages']&&(this['hideCurrentPage'](),this['currentPage']++),this['currentPage']>=this['numberPages']&&this['rightButton']['hide'](),this['showCurrentPage']();

},'prePage':function(){
this['leftButton']['show'](),this['rightButton']['show'](),0x1<this['currentPage']&&(this['hideCurrentPage'](),this['currentPage']--),0x1>=this['currentPage']&&this['leftButton']['hide'](),this['showCurrentPage']();

},'levelSelected':function(_0x3cbc5b){
ig['game']['currentLevel']=_0x3cbc5b,ig['game']['director']['jumpTo'](LevelGame);

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.select-level')['requires']('impact.image','game.entities.select-levels.select-level')['defines'](function(){
LevelSelectLevel={
'entities':[{
'type':'EntitySelectLevel','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.packer.packer-plugin','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.game','game.levels.menu','game.levels.result','game.levels.select-level')['defines'](function(){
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
'name':'MJS-Merge-Salad','version':'1.0.9','frameworkVersion':'1.0.11','sessionData':{

},'io':null,'paused':![],'isGameover':![],'tweens':null,'currentLevel':0x1,'isWin':![],'isPaused':![],'scaleOnMobile':{
0x4:1.5,0x5:1.2,0x6:0x1
},'scaleOnDesktop':{
0x4:1.42,0x5:1.1,0x6:0x1
},'numberCellWidthOfMap':0x4,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize'](),this['showDebugMenu']();

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'currentLevel':0x1,'level':0xa,'score':0x0,'highScore':0x0,'tutorial':!![],'levelUnlocked':{
0x1:!![],0x2:![],0x3:![],0x4:![],0x5:![],0x6:![],0x7:![],0x8:![],0x9:![],0xa:![]
}
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x308775=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x308775,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x308775);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x2e36b7){
console['log'](_0x2e36b7);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelSelectLevel,LevelGame,LevelResult]):this['director']=new ig['Director'](this,[LevelOpening,LevelMenu,LevelSelectLevel,LevelGame,LevelResult]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5436d0){
console['log'](_0x5436d0),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
ig['soundHandler']['bgmPlayer']['volume'](this['getMusicVolume']()),ig['soundHandler']['sfxPlayer']['volume'](this['getSoundVolume']());

},'drawBlackOverlay':function(){
ig['system']['context']['fillStyle']='rgba(79,128,153,0.75)',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);

},'nextLevel':function(){
this['currentLevel']+=0x1,this['director']['jumpTo'](LevelGame);

},'nextGame':function(){
this['currentLevel']=0x1,this['director']['jumpTo'](LevelGame);

},'fpsCount':function(){
!this['fpsTimer']&&(this['fpsTimer']=new ig['Timer'](0x1)),this['fpsTimer']&&this['fpsTimer']['delta']()<0x0?this['fpsCounter']!=null?this['fpsCounter']++:this['fpsCounter']=0x0:(ig['game']['fps']=this['fpsCounter'],this['fpsCounter']=0x0,this['fpsTimer']['reset']());

},'endGame':function(){
console['log']('End\x20game'),ig['soundHandler']['bgmPlayer']['stop'](),ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...'),this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['game']['_isPaused']=!![],ig['system']['stopRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemPause'](),console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['game']['_isPaused']=![],ig['system']['startRunLoop']['call'](ig['system']),ig['game']['tweens']['onSystemResume'](),console['log']('Game\x20Resumed');

},'showOverlay':function(_0x56f563){
for(i=0x0;
i<_0x56f563['length'];
i++){
if($('#'+_0x56f563[i]))$('#'+_0x56f563[i])['show']();
if(document['getElementById'](_0x56f563[i]))document['getElementById'](_0x56f563[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x2f23c7){
for(i=0x0;
i<_0x2f23c7['length'];
i++){
if($('#'+_0x2f23c7[i]))$('#'+_0x2f23c7[i])['hide']();
if(document['getElementById'](_0x2f23c7[i]))document['getElementById'](_0x2f23c7[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'updateWhilePaused':function(){
for(var _0x4f9723=0x0;
_0x4f9723<this['entities']['length'];
_0x4f9723++){
this['entities'][_0x4f9723]['ignorePause']&&this['entities'][_0x4f9723]['update']();

}
},'checkWhilePaused':function(){
var _0xd212b8={

};
for(var _0x40f153=0x0;
_0x40f153<this['entities']['length'];
_0x40f153++){
var _0x20bc87=this['entities'][_0x40f153];
if(_0x20bc87['ignorePause']){
if(_0x20bc87['type']==ig['Entity']['TYPE']['NONE']&&_0x20bc87['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x20bc87['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0xd3f117={

},_0x5ed22d=Math['floor'](_0x20bc87['pos']['x']/this['cellSize']),_0x3e9535=Math['floor'](_0x20bc87['pos']['y']/this['cellSize']),_0x5c266b=Math['floor']((_0x20bc87['pos']['x']+_0x20bc87['size']['x'])/this['cellSize'])+0x1,_0x235062=Math['floor']((_0x20bc87['pos']['y']+_0x20bc87['size']['y'])/this['cellSize'])+0x1;
for(var _0x54c82d=_0x5ed22d;
_0x54c82d<_0x5c266b;
_0x54c82d++){
for(var _0x399d03=_0x3e9535;
_0x399d03<_0x235062;
_0x399d03++){
if(!_0xd212b8[_0x54c82d])_0xd212b8[_0x54c82d]={

},_0xd212b8[_0x54c82d][_0x399d03]=[_0x20bc87];
else{
if(!_0xd212b8[_0x54c82d][_0x399d03])_0xd212b8[_0x54c82d][_0x399d03]=[_0x20bc87];
else{
var _0x29b054=_0xd212b8[_0x54c82d][_0x399d03];
for(var _0x6e9c7d=0x0;
_0x6e9c7d<_0x29b054['length'];
_0x6e9c7d++){
_0x20bc87['touches'](_0x29b054[_0x6e9c7d])&&!_0xd3f117[_0x29b054[_0x6e9c7d]['id']]&&(_0xd3f117[_0x29b054[_0x6e9c7d]['id']]=!![],ig['Entity']['checkPair'](_0x20bc87,_0x29b054[_0x6e9c7d]));

}_0x29b054['push'](_0x20bc87);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x3e351a,_0x147104,_0xecd780){
var _0x362f2a=_0x3e351a['canvas'];
_0x3e351a['clearRect'](0x0,0x0,_0x147104,_0xecd780),_0x362f2a['style']['display']='none',_0x362f2a['offsetHeight'],_0x362f2a['style']['display']='inherit';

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
},'debugCL':function(_0x510c1d){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x510c1d)):(this['debug']['length']<0x32?this['debug']['push'](_0x510c1d):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x510c1d)),this['debugLine']++),console['log'](_0x510c1d);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'valMax':function(_0x570d52,_0x43eaed){
if(_0x570d52>=_0x43eaed)return _0x43eaed;
else return _0x570d52;

},'randomInt':function(_0x3d36e0,_0x5c94dc){
return _0x3d36e0+Math['floor'](Math['random']()*(_0x5c94dc-_0x3d36e0+0x1));

},'setSoundVolume':function(_0x253364){
ig['game']['save']('soundFruitSliceFrenzy',_0x253364);

},'getSoundVolume':function(){
var _0x1076bd=ig['game']['load']('soundFruitSliceFrenzy');
if(_0x1076bd==null)_0x1076bd=0x1;
return _0x1076bd;

},'setMusicVolume':function(_0x3152cf){
ig['game']['save']('musicFruitSliceFrenzy',_0x3152cf);

},'getMusicVolume':function(){
var _0x36b475=ig['game']['load']('musicFruitSliceFrenzy');
if(_0x36b475==null)_0x36b475=0x1;
return _0x36b475;

},'setCurrentRing':function(_0x5474d4){
ig['game']['save']('currentRing',_0x5474d4);

},'getCurrentRing':function(){
var _0x212b10=ig['game']['load']('currentRing');
if(_0x212b10==null)_0x212b10=0x0;
return _0x212b10;

},'setWatchedTutorial':function(_0x2b321b){
ig['game']['save']('watchedTutorial',_0x2b321b);

},'getWatchedTutorial':function(){
var _0x13a687=ig['game']['load']('watchedTutorial');
if(_0x13a687==null)_0x13a687=![];
return _0x13a687;

},'setStartTutorial':function(_0x138808){
ig['game']['save']('tutorial',_0x138808);

},'getStartTutorial':function(){
var _0x14e796=ig['game']['load']('tutorial');
if(_0x14e796==null)_0x14e796=0x1;
return _0x14e796;

},'setBestScore':function(_0x571b0a){
ig['game']['save']('bestScoreFruitSliceFrenzy',_0x571b0a);

},'getBestScore':function(){
var _0xbd94cb=ig['game']['load']('bestScoreFruitSliceFrenzy');
if(_0xbd94cb==null)_0xbd94cb=0x0;
return _0xbd94cb;

}
}),ig['packer']['initPacker'](function(){
ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x35b8f4=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x35b8f4,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x35b8f4,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient']();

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
