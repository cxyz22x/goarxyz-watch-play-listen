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
'Level':'LEVEL','Setting':'SETTING','Pause':'PAUSED','LevelSelect':'LEVEL\x20SELECT','Score':'SCORE','Bonus':'BONUS','Best':'BEST','Total':'TOTAL'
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
'Enabled':!0x0,'Duration':0x5,'Width':0x12c,'Height':0xfa,'Rotation':{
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
'Version':'1.0.0','Build':'3','DisplayLog':!0x0,'DrawVersion':!0x0,'FontSize':'16px','FontFamily':'Arial','FillStyle':'#000000'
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
var _0x24ccaa=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x2e2f4b=_0x24ccaa['MobileAdInGamePreroll'],_0x5b60a5=_0x2e2f4b+_0x24ccaa['MobileAdInGamePreroll2'],_0x24ccaa=_0x5b60a5+_0x24ccaa['MobileAdInGamePreroll3'],_0x4a9d82=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x4a9d82),_0x4a9d82<=_0x2e2f4b?this['selectedOverlayName']='MobileAdInGamePreroll':_0x4a9d82<=_0x5b60a5?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x4a9d82<=_0x24ccaa&&(this['selectedOverlayName']='MobileAdInGamePreroll3'),console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x111a3d){
var _0x5a6015=_0x111a3d,_0x59fe75=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x5a6015+'...'),MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']),_0x5a6015--,0x0>_0x5a6015&&(clearInterval(_0x59fe75),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
},MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x13d84f=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xd563c2=_0x13d84f['MobileAdInGameHeader'],_0x17ca40=_0xd563c2+_0x13d84f['MobileAdInGameHeader2'],_0x13d84f=_0x17ca40+_0x13d84f['MobileAdInGameHeader3'],_0x3190d2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3190d2),_0x3190d2<=_0xd563c2?this['selectedOverlayName']='MobileAdInGameHeader':_0x3190d2<=_0x17ca40?this['selectedOverlayName']='MobileAdInGameHeader2':_0x3190d2<=_0x13d84f&&(this['selectedOverlayName']='MobileAdInGameHeader3'),console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',0x0),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0xe184f0){
var _0x417239=setInterval(function(){
_0xe184f0--,0x0>_0xe184f0&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x417239));

},0x3e8);

}
},MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1cff18=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x28c129=_0x1cff18['MobileAdInGameFooter'],_0x21017d=_0x28c129+_0x1cff18['MobileAdInGameFooter2'],_0x1cff18=_0x21017d+_0x1cff18['MobileAdInGameFooter3'],_0x24f313=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x24f313),_0x24f313<=_0x28c129?this['selectedOverlayName']='MobileAdInGameFooter':_0x24f313<=_0x21017d?this['selectedOverlayName']='MobileAdInGameFooter2':_0x24f313<=_0x1cff18&&(this['selectedOverlayName']='MobileAdInGameFooter3'),console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']),this['game']=$('#game'),this['div']['width'](this['ad_width']),this['div']['height'](this['ad_height']),this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2),this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5),this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1e1440){
var _0x136c66=setInterval(function(){
_0x1e1440--,0x0>_0x1e1440&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x136c66));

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
var _0x2c166b=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x26a5b4=_0x2c166b['MobileAdInGameEnd'],_0x53e797=_0x26a5b4+_0x2c166b['MobileAdInGameEnd2'],_0x2c166b=_0x53e797+_0x2c166b['MobileAdInGameEnd3'],_0x35adc=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x35adc),_0x35adc<=_0x26a5b4?this['selectedOverlayName']='MobileAdInGameEnd':_0x35adc<=_0x53e797?this['selectedOverlayName']='MobileAdInGameEnd2':_0x35adc<=_0x2c166b&&(this['selectedOverlayName']='MobileAdInGameEnd3'),console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']),this['overlay']=$('#'+this['selectedOverlayName']),this['box']=$('#'+this['selectedOverlayName']+'-Box'),this['game']=$('#game'),this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
},this['box']['width'](this['ad_width']),this['box']['height'](this['ad_height']),this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2),this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2),this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x71fe2b){
var _0x9ffac0=_0x71fe2b,_0xa27275=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x9ffac0+'...'),MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']),_0x9ffac0--,0x0>_0x9ffac0&&(clearInterval(_0xa27275),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide'](),this['overlay']['hide']();

}
};
!function(_0x397116,_0x5668a1){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x397116['document']?_0x5668a1(_0x397116,!0x0):function(_0x1308eb){
if(!_0x1308eb['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x5668a1(_0x1308eb);

}:_0x5668a1(_0x397116);

}('undefined'!=typeof window?window:this,function(_0x1105ce,_0x3c2310){
function _0x3064f7(_0x5acf43,_0xf8c9eb){
_0xf8c9eb=_0xf8c9eb||_0x15617c;
var _0x2e6825=_0xf8c9eb['createElement']('script');
_0x2e6825['text']=_0x5acf43,_0xf8c9eb['head']['appendChild'](_0x2e6825)['parentNode']['removeChild'](_0x2e6825);

}function _0xf4e72d(_0x58f370){
var _0x31cacb=!!_0x58f370&&'length'in _0x58f370&&_0x58f370['length'],_0x55b563=_0x1ad812['type'](_0x58f370);
return'function'!==_0x55b563&&!_0x1ad812['isWindow'](_0x58f370)&&('array'===_0x55b563||0x0===_0x31cacb||'number'==typeof _0x31cacb&&0x0<_0x31cacb&&_0x31cacb-0x1 in _0x58f370);

}function _0x598fbf(_0x25890e,_0x797875){
return _0x25890e['nodeName']&&_0x25890e['nodeName']['toLowerCase']()===_0x797875['toLowerCase']();

}function _0x3a88f1(_0x204285,_0x80d60e,_0x5b5b8a){
return _0x1ad812['isFunction'](_0x80d60e)?_0x1ad812['grep'](_0x204285,function(_0x170441,_0x4e3184){
return!!_0x80d60e['call'](_0x170441,_0x4e3184,_0x170441)!==_0x5b5b8a;

}):_0x80d60e['nodeType']?_0x1ad812['grep'](_0x204285,function(_0x5177f4){
return _0x5177f4===_0x80d60e!==_0x5b5b8a;

}):'string'!=typeof _0x80d60e?_0x1ad812['grep'](_0x204285,function(_0x16d9d6){
return-0x1<_0x45e9b0['call'](_0x80d60e,_0x16d9d6)!==_0x5b5b8a;

}):_0x1d9677['test'](_0x80d60e)?_0x1ad812['filter'](_0x80d60e,_0x204285,_0x5b5b8a):(_0x80d60e=_0x1ad812['filter'](_0x80d60e,_0x204285),_0x1ad812['grep'](_0x204285,function(_0x136467){
return-0x1<_0x45e9b0['call'](_0x80d60e,_0x136467)!==_0x5b5b8a&&0x1===_0x136467['nodeType'];

}));

}function _0x443ce5(_0x58749c,_0x3845e3){
for(;
(_0x58749c=_0x58749c[_0x3845e3])&&0x1!==_0x58749c['nodeType'];
);
return _0x58749c;

}function _0x1aa4b8(_0x3cffa9){
return _0x3cffa9;

}function _0x3b655d(_0x46d5b6){
throw _0x46d5b6;

}function _0x35c134(_0x1e3418,_0x95996c,_0x10564e,_0x548897){
var _0x1ef913;
try{
_0x1e3418&&_0x1ad812['isFunction'](_0x1ef913=_0x1e3418['promise'])?_0x1ef913['call'](_0x1e3418)['done'](_0x95996c)['fail'](_0x10564e):_0x1e3418&&_0x1ad812['isFunction'](_0x1ef913=_0x1e3418['then'])?_0x1ef913['call'](_0x1e3418,_0x95996c,_0x10564e):_0x95996c['apply'](void 0x0,[_0x1e3418]['slice'](_0x548897));

}catch(_0x5d2278){
_0x10564e['apply'](void 0x0,[_0x5d2278]);

}
}function _0x535186(){
_0x15617c['removeEventListener']('DOMContentLoaded',_0x535186),_0x1105ce['removeEventListener']('load',_0x535186),_0x1ad812['ready']();

}function _0x35d411(){
this['expando']=_0x1ad812['expando']+_0x35d411['uid']++;

}function _0x5599a2(_0x3f7d75,_0x127bf0,_0x550c37){
var _0x15ed66;
if(void 0x0===_0x550c37&&0x1===_0x3f7d75['nodeType']){
if(_0x15ed66='data-'+_0x127bf0['replace'](_0x8f6b1d,'-$&')['toLowerCase'](),_0x550c37=_0x3f7d75['getAttribute'](_0x15ed66),'string'==typeof _0x550c37){
try{
_0x550c37='true'===_0x550c37||'false'!==_0x550c37&&('null'===_0x550c37?null:_0x550c37===+_0x550c37+''?+_0x550c37:_0x5760f7['test'](_0x550c37)?JSON['parse'](_0x550c37):_0x550c37);

}catch(_0x2b8d6d){

}_0xea5fe1['set'](_0x3f7d75,_0x127bf0,_0x550c37);

}else _0x550c37=void 0x0;

}return _0x550c37;

}function _0x3e3fd3(_0x2cc052,_0x52e2db,_0x513f6e,_0x3510dc){
var _0x5dca94,_0x34569c=0x1,_0x31afbd=0x14,_0x277765=_0x3510dc?function(){
return _0x3510dc['cur']();

}:function(){
return _0x1ad812['css'](_0x2cc052,_0x52e2db,'');

},_0x2a7e63=_0x277765(),_0x2dda13=_0x513f6e&&_0x513f6e[0x3]||(_0x1ad812['cssNumber'][_0x52e2db]?'':'px'),_0x117c78=(_0x1ad812['cssNumber'][_0x52e2db]||'px'!==_0x2dda13&&+_0x2a7e63)&&_0x37cbc6['exec'](_0x1ad812['css'](_0x2cc052,_0x52e2db));
if(_0x117c78&&_0x117c78[0x3]!==_0x2dda13){
_0x2dda13=_0x2dda13||_0x117c78[0x3],_0x513f6e=_0x513f6e||[],_0x117c78=+_0x2a7e63||0x1;
do _0x34569c=_0x34569c||'.5',_0x117c78/=_0x34569c,_0x1ad812['style'](_0x2cc052,_0x52e2db,_0x117c78+_0x2dda13);
while(_0x34569c!==(_0x34569c=_0x277765()/_0x2a7e63)&&0x1!==_0x34569c&&--_0x31afbd);

}return _0x513f6e&&(_0x117c78=+_0x117c78||+_0x2a7e63||0x0,_0x5dca94=_0x513f6e[0x1]?_0x117c78+(_0x513f6e[0x1]+0x1)*_0x513f6e[0x2]:+_0x513f6e[0x2],_0x3510dc&&(_0x3510dc['unit']=_0x2dda13,_0x3510dc['start']=_0x117c78,_0x3510dc['end']=_0x5dca94)),_0x5dca94;

}function _0x3bf5b0(_0x5b78f4,_0x7a6751){
for(var _0x12b0b9,_0x14454e,_0x6c2d92=[],_0x5452ee=0x0,_0x4fb5b5=_0x5b78f4['length'];
_0x5452ee<_0x4fb5b5;
_0x5452ee++)if(_0x14454e=_0x5b78f4[_0x5452ee],_0x14454e['style']){
if(_0x12b0b9=_0x14454e['style']['display'],_0x7a6751){
if('none'===_0x12b0b9&&(_0x6c2d92[_0x5452ee]=_0x4e0999['get'](_0x14454e,'display')||null,_0x6c2d92[_0x5452ee]||(_0x14454e['style']['display']='')),''===_0x14454e['style']['display']&&_0x3115bd(_0x14454e)){
_0x12b0b9=_0x6c2d92;
var _0x261475=_0x5452ee,_0x3f2e7f,_0x57fdd1=void 0x0;
_0x3f2e7f=_0x14454e['ownerDocument'];
var _0x47d99b=_0x14454e['nodeName'];
_0x3f2e7f=(_0x14454e=_0x2c9370[_0x47d99b])?_0x14454e:(_0x57fdd1=_0x3f2e7f['body']['appendChild'](_0x3f2e7f['createElement'](_0x47d99b)),_0x14454e=_0x1ad812['css'](_0x57fdd1,'display'),_0x57fdd1['parentNode']['removeChild'](_0x57fdd1),'none'===_0x14454e&&(_0x14454e='block'),_0x2c9370[_0x47d99b]=_0x14454e,_0x14454e),_0x12b0b9[_0x261475]=_0x3f2e7f;

}
}else'none'!==_0x12b0b9&&(_0x6c2d92[_0x5452ee]='none',_0x4e0999['set'](_0x14454e,'display',_0x12b0b9));

}for(_0x5452ee=0x0;
_0x5452ee<_0x4fb5b5;
_0x5452ee++)null!=_0x6c2d92[_0x5452ee]&&(_0x5b78f4[_0x5452ee]['style']['display']=_0x6c2d92[_0x5452ee]);
return _0x5b78f4;

}function _0x27c1be(_0x347ec6,_0x1dfb3c){
var _0x50db77;
return _0x50db77='undefined'!=typeof _0x347ec6['getElementsByTagName']?_0x347ec6['getElementsByTagName'](_0x1dfb3c||'*'):'undefined'!=typeof _0x347ec6['querySelectorAll']?_0x347ec6['querySelectorAll'](_0x1dfb3c||'*'):[],void 0x0===_0x1dfb3c||_0x1dfb3c&&_0x598fbf(_0x347ec6,_0x1dfb3c)?_0x1ad812['merge']([_0x347ec6],_0x50db77):_0x50db77;

}function _0x349b60(_0x124e3e,_0x8af13a){
for(var _0x13462=0x0,_0x10c592=_0x124e3e['length'];
_0x13462<_0x10c592;
_0x13462++)_0x4e0999['set'](_0x124e3e[_0x13462],'globalEval',!_0x8af13a||_0x4e0999['get'](_0x8af13a[_0x13462],'globalEval'));

}function _0x424322(_0xf0a3c7,_0x5ef4cf,_0x5acd8a,_0x5ee60c,_0x5cac2a){
for(var _0x367bde,_0xb94fbd,_0x219050,_0x386143,_0x1f7a22=_0x5ef4cf['createDocumentFragment'](),_0x48315b=[],_0x498b0a=0x0,_0x21cfc1=_0xf0a3c7['length'];
_0x498b0a<_0x21cfc1;
_0x498b0a++)if(_0x367bde=_0xf0a3c7[_0x498b0a],_0x367bde||0x0===_0x367bde){
if('object'===_0x1ad812['type'](_0x367bde))_0x1ad812['merge'](_0x48315b,_0x367bde['nodeType']?[_0x367bde]:_0x367bde);
else{
if(_0x41e176['test'](_0x367bde)){
_0xb94fbd=_0xb94fbd||_0x1f7a22['appendChild'](_0x5ef4cf['createElement']('div')),_0x219050=(_0x170e91['exec'](_0x367bde)||['',''])[0x1]['toLowerCase'](),_0x219050=_0x1ca575[_0x219050]||_0x1ca575['_default'],_0xb94fbd['innerHTML']=_0x219050[0x1]+_0x1ad812['htmlPrefilter'](_0x367bde)+_0x219050[0x2];
for(_0x219050=_0x219050[0x0];
_0x219050--;
)_0xb94fbd=_0xb94fbd['lastChild'];
_0x1ad812['merge'](_0x48315b,_0xb94fbd['childNodes']),_0xb94fbd=_0x1f7a22['firstChild'],_0xb94fbd['textContent']='';

}else _0x48315b['push'](_0x5ef4cf['createTextNode'](_0x367bde));

}
}_0x1f7a22['textContent']='';
for(_0x498b0a=0x0;
_0x367bde=_0x48315b[_0x498b0a++];
)if(_0x5ee60c&&-0x1<_0x1ad812['inArray'](_0x367bde,_0x5ee60c))_0x5cac2a&&_0x5cac2a['push'](_0x367bde);
else{
if(_0x386143=_0x1ad812['contains'](_0x367bde['ownerDocument'],_0x367bde),_0xb94fbd=_0x27c1be(_0x1f7a22['appendChild'](_0x367bde),'script'),_0x386143&&_0x349b60(_0xb94fbd),_0x5acd8a){
for(_0x219050=0x0;
_0x367bde=_0xb94fbd[_0x219050++];
)_0x3cbc64['test'](_0x367bde['type']||'')&&_0x5acd8a['push'](_0x367bde);

}
}return _0x1f7a22;

}function _0x52925e(){
return!0x0;

}function _0x3e1068(){
return!0x1;

}function _0x457811(){
try{
return _0x15617c['activeElement'];

}catch(_0x2e595a){

}
}function _0xbee01e(_0x56b9b3,_0x29c31b,_0x182e76,_0x328f1e,_0x1e800c,_0x49f92f){
var _0x4bf7fe,_0x498b30;
if('object'==typeof _0x29c31b){
'string'!=typeof _0x182e76&&(_0x328f1e=_0x328f1e||_0x182e76,_0x182e76=void 0x0);
for(_0x498b30 in _0x29c31b)_0xbee01e(_0x56b9b3,_0x498b30,_0x182e76,_0x328f1e,_0x29c31b[_0x498b30],_0x49f92f);
return _0x56b9b3;

}if(null==_0x328f1e&&null==_0x1e800c?(_0x1e800c=_0x182e76,_0x328f1e=_0x182e76=void 0x0):null==_0x1e800c&&('string'==typeof _0x182e76?(_0x1e800c=_0x328f1e,_0x328f1e=void 0x0):(_0x1e800c=_0x328f1e,_0x328f1e=_0x182e76,_0x182e76=void 0x0)),!0x1===_0x1e800c)_0x1e800c=_0x3e1068;
else{
if(!_0x1e800c)return _0x56b9b3;

}return 0x1===_0x49f92f&&(_0x4bf7fe=_0x1e800c,_0x1e800c=function(_0x3301c9){
return _0x1ad812()['off'](_0x3301c9),_0x4bf7fe['apply'](this,arguments);

},_0x1e800c['guid']=_0x4bf7fe['guid']||(_0x4bf7fe['guid']=_0x1ad812['guid']++)),_0x56b9b3['each'](function(){
_0x1ad812['event']['add'](this,_0x29c31b,_0x1e800c,_0x328f1e,_0x182e76);

});

}function _0x47f5a0(_0x155ef6,_0x2cd4d0){
return _0x598fbf(_0x155ef6,'table')&&_0x598fbf(0xb!==_0x2cd4d0['nodeType']?_0x2cd4d0:_0x2cd4d0['firstChild'],'tr')?_0x1ad812('>tbody',_0x155ef6)[0x0]||_0x155ef6:_0x155ef6;

}function _0x3baecd(_0x207b41){
return _0x207b41['type']=(null!==_0x207b41['getAttribute']('type'))+'/'+_0x207b41['type'],_0x207b41;

}function _0x3e971f(_0x43eace){
var _0x1c5f13=_0xbf5497['exec'](_0x43eace['type']);
return _0x1c5f13?_0x43eace['type']=_0x1c5f13[0x1]:_0x43eace['removeAttribute']('type'),_0x43eace;

}function _0x1230cc(_0x5e290d,_0xc319c0){
var _0xa621,_0x4983ee,_0x4a3d82,_0x3fbe7f,_0x52ef57,_0x7d632b;
if(0x1===_0xc319c0['nodeType']){
if(_0x4e0999['hasData'](_0x5e290d)&&(_0xa621=_0x4e0999['access'](_0x5e290d),_0x4983ee=_0x4e0999['set'](_0xc319c0,_0xa621),_0x7d632b=_0xa621['events']))for(_0x4a3d82 in(delete _0x4983ee['handle'],_0x4983ee['events']={

},_0x7d632b)){
_0xa621=0x0;
for(_0x4983ee=_0x7d632b[_0x4a3d82]['length'];
_0xa621<_0x4983ee;
_0xa621++)_0x1ad812['event']['add'](_0xc319c0,_0x4a3d82,_0x7d632b[_0x4a3d82][_0xa621]);

}_0xea5fe1['hasData'](_0x5e290d)&&(_0x3fbe7f=_0xea5fe1['access'](_0x5e290d),_0x52ef57=_0x1ad812['extend']({

},_0x3fbe7f),_0xea5fe1['set'](_0xc319c0,_0x52ef57));

}
}function _0x2a4fd4(_0x3ffb50,_0xb53da4,_0x9a30c7,_0x35c921){
_0xb53da4=_0x24f206['apply']([],_0xb53da4);
var _0x665765,_0x48e308,_0x2b541d,_0xd3e32c,_0x395890=0x0,_0x59e2e3=_0x3ffb50['length'],_0x230c82=_0x59e2e3-0x1,_0x2c9e04=_0xb53da4[0x0],_0x180313=_0x1ad812['isFunction'](_0x2c9e04);
if(_0x180313||0x1<_0x59e2e3&&'string'==typeof _0x2c9e04&&!_0x17c233['checkClone']&&_0x14f07e['test'](_0x2c9e04))return _0x3ffb50['each'](function(_0x221b61){
var _0x34d0a2=_0x3ffb50['eq'](_0x221b61);
_0x180313&&(_0xb53da4[0x0]=_0x2c9e04['call'](this,_0x221b61,_0x34d0a2['html']())),_0x2a4fd4(_0x34d0a2,_0xb53da4,_0x9a30c7,_0x35c921);

});
if(_0x59e2e3&&(_0x665765=_0x424322(_0xb53da4,_0x3ffb50[0x0]['ownerDocument'],!0x1,_0x3ffb50,_0x35c921),_0x48e308=_0x665765['firstChild'],0x1===_0x665765['childNodes']['length']&&(_0x665765=_0x48e308),_0x48e308||_0x35c921)){
_0x48e308=_0x1ad812['map'](_0x27c1be(_0x665765,'script'),_0x3baecd);
for(_0x2b541d=_0x48e308['length'];
_0x395890<_0x59e2e3;
_0x395890++)_0xd3e32c=_0x665765,_0x395890!==_0x230c82&&(_0xd3e32c=_0x1ad812['clone'](_0xd3e32c,!0x0,!0x0),_0x2b541d&&_0x1ad812['merge'](_0x48e308,_0x27c1be(_0xd3e32c,'script'))),_0x9a30c7['call'](_0x3ffb50[_0x395890],_0xd3e32c,_0x395890);
if(_0x2b541d){
_0x665765=_0x48e308[_0x48e308['length']-0x1]['ownerDocument'],_0x1ad812['map'](_0x48e308,_0x3e971f);
for(_0x395890=0x0;
_0x395890<_0x2b541d;
_0x395890++)_0xd3e32c=_0x48e308[_0x395890],_0x3cbc64['test'](_0xd3e32c['type']||'')&&!_0x4e0999['access'](_0xd3e32c,'globalEval')&&_0x1ad812['contains'](_0x665765,_0xd3e32c)&&(_0xd3e32c['src']?_0x1ad812['_evalUrl']&&_0x1ad812['_evalUrl'](_0xd3e32c['src']):_0x3064f7(_0xd3e32c['textContent']['replace'](_0x149f1f,''),_0x665765));

}
}return _0x3ffb50;

}function _0x3f4674(_0x2f6cc4,_0x341dbe,_0x191b47){
for(var _0x1a88a1=_0x341dbe?_0x1ad812['filter'](_0x341dbe,_0x2f6cc4):_0x2f6cc4,_0x534bc1=0x0;
null!=(_0x341dbe=_0x1a88a1[_0x534bc1]);
_0x534bc1++)_0x191b47||0x1!==_0x341dbe['nodeType']||_0x1ad812['cleanData'](_0x27c1be(_0x341dbe)),_0x341dbe['parentNode']&&(_0x191b47&&_0x1ad812['contains'](_0x341dbe['ownerDocument'],_0x341dbe)&&_0x349b60(_0x27c1be(_0x341dbe,'script')),_0x341dbe['parentNode']['removeChild'](_0x341dbe));
return _0x2f6cc4;

}function _0x2da988(_0x12ca86,_0x49a82b,_0x23eb88){
var _0xe85996,_0x30974a,_0x5028ba,_0x2d772d,_0x337b7f=_0x12ca86['style'];
return _0x23eb88=_0x23eb88||_0x7d8f78(_0x12ca86),_0x23eb88&&(_0x2d772d=_0x23eb88['getPropertyValue'](_0x49a82b)||_0x23eb88[_0x49a82b],''!==_0x2d772d||_0x1ad812['contains'](_0x12ca86['ownerDocument'],_0x12ca86)||(_0x2d772d=_0x1ad812['style'](_0x12ca86,_0x49a82b)),!_0x17c233['pixelMarginRight']()&&_0x1db514['test'](_0x2d772d)&&_0xd85047['test'](_0x49a82b)&&(_0xe85996=_0x337b7f['width'],_0x30974a=_0x337b7f['minWidth'],_0x5028ba=_0x337b7f['maxWidth'],_0x337b7f['minWidth']=_0x337b7f['maxWidth']=_0x337b7f['width']=_0x2d772d,_0x2d772d=_0x23eb88['width'],_0x337b7f['width']=_0xe85996,_0x337b7f['minWidth']=_0x30974a,_0x337b7f['maxWidth']=_0x5028ba)),void 0x0!==_0x2d772d?_0x2d772d+'':_0x2d772d;

}function _0x39c012(_0x4c9d12,_0x483bd5){
return{
'get':function(){
return _0x4c9d12()?void delete this['get']:(this['get']=_0x483bd5)['apply'](this,arguments);

}
};

}function _0x202d3d(_0x2afd1c){
var _0x3292a5=_0x1ad812['cssProps'][_0x2afd1c];
if(!_0x3292a5){
var _0x3292a5=_0x1ad812['cssProps'],_0x4b89b4;
_0x45328a:if(_0x4b89b4=_0x2afd1c,!(_0x4b89b4 in _0x53f757)){
for(var _0x15159c=_0x4b89b4[0x0]['toUpperCase']()+_0x4b89b4['slice'](0x1),_0x17bf3c=_0x3d3559['length'];
_0x17bf3c--;
)if(_0x4b89b4=_0x3d3559[_0x17bf3c]+_0x15159c,_0x4b89b4 in _0x53f757)break _0x45328a;
_0x4b89b4=void 0x0;

}_0x3292a5=_0x3292a5[_0x2afd1c]=_0x4b89b4||_0x2afd1c;

}return _0x3292a5;

}function _0x1a1c22(_0x2b0259,_0x55c0a1,_0x3c2fa1){
return(_0x2b0259=_0x37cbc6['exec'](_0x55c0a1))?Math['max'](0x0,_0x2b0259[0x2]-(_0x3c2fa1||0x0))+(_0x2b0259[0x3]||'px'):_0x55c0a1;

}function _0x3540cc(_0x3d7e72,_0x4aad17,_0x38461d,_0x21f640,_0xee8a30){
var _0x3d9300=0x0;
for(_0x4aad17=_0x38461d===(_0x21f640?'border':'content')?0x4:'width'===_0x4aad17?0x1:0x0;
0x4>_0x4aad17;
_0x4aad17+=0x2)'margin'===_0x38461d&&(_0x3d9300+=_0x1ad812['css'](_0x3d7e72,_0x38461d+_0x128ec1[_0x4aad17],!0x0,_0xee8a30)),_0x21f640?('content'===_0x38461d&&(_0x3d9300-=_0x1ad812['css'](_0x3d7e72,'padding'+_0x128ec1[_0x4aad17],!0x0,_0xee8a30)),'margin'!==_0x38461d&&(_0x3d9300-=_0x1ad812['css'](_0x3d7e72,'border'+_0x128ec1[_0x4aad17]+'Width',!0x0,_0xee8a30))):(_0x3d9300+=_0x1ad812['css'](_0x3d7e72,'padding'+_0x128ec1[_0x4aad17],!0x0,_0xee8a30),'padding'!==_0x38461d&&(_0x3d9300+=_0x1ad812['css'](_0x3d7e72,'border'+_0x128ec1[_0x4aad17]+'Width',!0x0,_0xee8a30)));
return _0x3d9300;

}function _0x448857(_0x17d781,_0x1eb1a2,_0x18ca17){
var _0x32fa8d,_0x5c0b1b=_0x7d8f78(_0x17d781),_0x24c165=_0x2da988(_0x17d781,_0x1eb1a2,_0x5c0b1b),_0x2a7b84='border-box'===_0x1ad812['css'](_0x17d781,'boxSizing',!0x1,_0x5c0b1b);
return _0x1db514['test'](_0x24c165)?_0x24c165:(_0x32fa8d=_0x2a7b84&&(_0x17c233['boxSizingReliable']()||_0x24c165===_0x17d781['style'][_0x1eb1a2]),'auto'===_0x24c165&&(_0x24c165=_0x17d781['offset'+_0x1eb1a2[0x0]['toUpperCase']()+_0x1eb1a2['slice'](0x1)]),_0x24c165=parseFloat(_0x24c165)||0x0,_0x24c165+_0x3540cc(_0x17d781,_0x1eb1a2,_0x18ca17||(_0x2a7b84?'border':'content'),_0x32fa8d,_0x5c0b1b)+'px');

}function _0x495b28(_0x38e2f0,_0x55270b,_0x11805d,_0x5f210e,_0x1bf0e3){
return new _0x495b28['prototype']['init'](_0x38e2f0,_0x55270b,_0x11805d,_0x5f210e,_0x1bf0e3);

}function _0x13613a(){
_0xa250a5&&(!0x1===_0x15617c['hidden']&&_0x1105ce['requestAnimationFrame']?_0x1105ce['requestAnimationFrame'](_0x13613a):_0x1105ce['setTimeout'](_0x13613a,_0x1ad812['fx']['interval']),_0x1ad812['fx']['tick']());

}function _0xcd5912(){
return _0x1105ce['setTimeout'](function(){
_0x4d2570=void 0x0;

}),_0x4d2570=_0x1ad812['now']();

}function _0x4ff9d5(_0x4fc271,_0x36b130){
var _0x5099ce,_0x2a2735=0x0,_0x475df7={
'height':_0x4fc271
};
for(_0x36b130=_0x36b130?0x1:0x0;
0x4>_0x2a2735;
_0x2a2735+=0x2-_0x36b130)_0x5099ce=_0x128ec1[_0x2a2735],_0x475df7['margin'+_0x5099ce]=_0x475df7['padding'+_0x5099ce]=_0x4fc271;
return _0x36b130&&(_0x475df7['opacity']=_0x475df7['width']=_0x4fc271),_0x475df7;

}function _0xeb5e3b(_0x3f5e86,_0x3b3fb4,_0x4c2621){
for(var _0x376ff7,_0x51bf1a=(_0x4b260d['tweeners'][_0x3b3fb4]||[])['concat'](_0x4b260d['tweeners']['*']),_0x3cd872=0x0,_0x9ab64=_0x51bf1a['length'];
_0x3cd872<_0x9ab64;
_0x3cd872++)if(_0x376ff7=_0x51bf1a[_0x3cd872]['call'](_0x4c2621,_0x3b3fb4,_0x3f5e86))return _0x376ff7;

}function _0x4b260d(_0x14dbd8,_0x290bfa,_0x1b95e5){
var _0xff17c1,_0x445d05,_0x2ce169=0x0,_0x856022=_0x4b260d['prefilters']['length'],_0x4e8e32=_0x1ad812['Deferred']()['always'](function(){
delete _0xcac933['elem'];

}),_0xcac933=function(){
if(_0x445d05)return!0x1;
for(var _0x78a1aa=_0x4d2570||_0xcd5912(),_0x78a1aa=Math['max'](0x0,_0x2ecf90['startTime']+_0x2ecf90['duration']-_0x78a1aa),_0x2716a0=0x1-(_0x78a1aa/_0x2ecf90['duration']||0x0),_0x78d6de=0x0,_0x3d1ea1=_0x2ecf90['tweens']['length'];
_0x78d6de<_0x3d1ea1;
_0x78d6de++)_0x2ecf90['tweens'][_0x78d6de]['run'](_0x2716a0);
return _0x4e8e32['notifyWith'](_0x14dbd8,[_0x2ecf90,_0x2716a0,_0x78a1aa]),0x1>_0x2716a0&&_0x3d1ea1?_0x78a1aa:(_0x3d1ea1||_0x4e8e32['notifyWith'](_0x14dbd8,[_0x2ecf90,0x1,0x0]),_0x4e8e32['resolveWith'](_0x14dbd8,[_0x2ecf90]),!0x1);

},_0x2ecf90=_0x4e8e32['promise']({
'elem':_0x14dbd8,'props':_0x1ad812['extend']({

},_0x290bfa),'opts':_0x1ad812['extend'](!0x0,{
'specialEasing':{

},'easing':_0x1ad812['easing']['_default']
},_0x1b95e5),'originalProperties':_0x290bfa,'originalOptions':_0x1b95e5,'startTime':_0x4d2570||_0xcd5912(),'duration':_0x1b95e5['duration'],'tweens':[],'createTween':function(_0x2b7410,_0x43a381){
var _0x22a93e=_0x1ad812['Tween'](_0x14dbd8,_0x2ecf90['opts'],_0x2b7410,_0x43a381,_0x2ecf90['opts']['specialEasing'][_0x2b7410]||_0x2ecf90['opts']['easing']);
return _0x2ecf90['tweens']['push'](_0x22a93e),_0x22a93e;

},'stop':function(_0x46436c){
var _0x37e523=0x0,_0x5ef7d8=_0x46436c?_0x2ecf90['tweens']['length']:0x0;
if(_0x445d05)return this;
for(_0x445d05=!0x0;
_0x37e523<_0x5ef7d8;
_0x37e523++)_0x2ecf90['tweens'][_0x37e523]['run'](0x1);
return _0x46436c?(_0x4e8e32['notifyWith'](_0x14dbd8,[_0x2ecf90,0x1,0x0]),_0x4e8e32['resolveWith'](_0x14dbd8,[_0x2ecf90,_0x46436c])):_0x4e8e32['rejectWith'](_0x14dbd8,[_0x2ecf90,_0x46436c]),this;

}
});
_0x290bfa=_0x2ecf90['props'],_0x1b95e5=_0x2ecf90['opts']['specialEasing'];
var _0x260f6c,_0x5dcd93,_0x16beee,_0x3860f4;
for(_0xff17c1 in _0x290bfa)if(_0x260f6c=_0x1ad812['camelCase'](_0xff17c1),_0x5dcd93=_0x1b95e5[_0x260f6c],_0x16beee=_0x290bfa[_0xff17c1],Array['isArray'](_0x16beee)&&(_0x5dcd93=_0x16beee[0x1],_0x16beee=_0x290bfa[_0xff17c1]=_0x16beee[0x0]),_0xff17c1!==_0x260f6c&&(_0x290bfa[_0x260f6c]=_0x16beee,delete _0x290bfa[_0xff17c1]),_0x3860f4=_0x1ad812['cssHooks'][_0x260f6c],_0x3860f4&&'expand'in _0x3860f4){
for(_0xff17c1 in(_0x16beee=_0x3860f4['expand'](_0x16beee),delete _0x290bfa[_0x260f6c],_0x16beee))_0xff17c1 in _0x290bfa||(_0x290bfa[_0xff17c1]=_0x16beee[_0xff17c1],_0x1b95e5[_0xff17c1]=_0x5dcd93);

}else _0x1b95e5[_0x260f6c]=_0x5dcd93;
for(;
_0x2ce169<_0x856022;
_0x2ce169++)if(_0xff17c1=_0x4b260d['prefilters'][_0x2ce169]['call'](_0x2ecf90,_0x14dbd8,_0x290bfa,_0x2ecf90['opts']))return _0x1ad812['isFunction'](_0xff17c1['stop'])&&(_0x1ad812['_queueHooks'](_0x2ecf90['elem'],_0x2ecf90['opts']['queue'])['stop']=_0x1ad812['proxy'](_0xff17c1['stop'],_0xff17c1)),_0xff17c1;
return _0x1ad812['map'](_0x290bfa,_0xeb5e3b,_0x2ecf90),_0x1ad812['isFunction'](_0x2ecf90['opts']['start'])&&_0x2ecf90['opts']['start']['call'](_0x14dbd8,_0x2ecf90),_0x2ecf90['progress'](_0x2ecf90['opts']['progress'])['done'](_0x2ecf90['opts']['done'],_0x2ecf90['opts']['complete'])['fail'](_0x2ecf90['opts']['fail'])['always'](_0x2ecf90['opts']['always']),_0x1ad812['fx']['timer'](_0x1ad812['extend'](_0xcac933,{
'elem':_0x14dbd8,'anim':_0x2ecf90,'queue':_0x2ecf90['opts']['queue']
})),_0x2ecf90;

}function _0x5f0d14(_0x5a90d5){
return(_0x5a90d5['match'](_0x2625bc)||[])['join']('\x20');

}function _0x2db951(_0x1ef32c){
return _0x1ef32c['getAttribute']&&_0x1ef32c['getAttribute']('class')||'';

}function _0x3711a1(_0x429ef3,_0x58ca42,_0x8e7052,_0x138cd9){
var _0x4c7109;
if(Array['isArray'](_0x58ca42))_0x1ad812['each'](_0x58ca42,function(_0x340e68,_0x22327d){
_0x8e7052||_0x3c62bc['test'](_0x429ef3)?_0x138cd9(_0x429ef3,_0x22327d):_0x3711a1(_0x429ef3+'['+('object'==typeof _0x22327d&&null!=_0x22327d?_0x340e68:'')+']',_0x22327d,_0x8e7052,_0x138cd9);

});
else{
if(_0x8e7052||'object'!==_0x1ad812['type'](_0x58ca42))_0x138cd9(_0x429ef3,_0x58ca42);
else{
for(_0x4c7109 in _0x58ca42)_0x3711a1(_0x429ef3+'['+_0x4c7109+']',_0x58ca42[_0x4c7109],_0x8e7052,_0x138cd9);

}
}
}function _0x1efe9b(_0x36128c){
return function(_0x20637e,_0x3e4e28){
'string'!=typeof _0x20637e&&(_0x3e4e28=_0x20637e,_0x20637e='*');
var _0x509604,_0x580484=0x0,_0x4dac5b=_0x20637e['toLowerCase']()['match'](_0x2625bc)||[];
if(_0x1ad812['isFunction'](_0x3e4e28)){
for(;
_0x509604=_0x4dac5b[_0x580484++];
)'+'===_0x509604[0x0]?(_0x509604=_0x509604['slice'](0x1)||'*',(_0x36128c[_0x509604]=_0x36128c[_0x509604]||[])['unshift'](_0x3e4e28)):(_0x36128c[_0x509604]=_0x36128c[_0x509604]||[])['push'](_0x3e4e28);

}
};

}function _0x1222d5(_0x33a473,_0x7c9943,_0xa92c1a,_0x4b237b){
function _0x2be1ce(_0x34844f){
var _0x471a0b;
return _0x3b68ec[_0x34844f]=!0x0,_0x1ad812['each'](_0x33a473[_0x34844f]||[],function(_0x2a613d,_0x5f46e4){
var _0xc9eaab=_0x5f46e4(_0x7c9943,_0xa92c1a,_0x4b237b);
return'string'!=typeof _0xc9eaab||_0x582b77||_0x3b68ec[_0xc9eaab]?_0x582b77?!(_0x471a0b=_0xc9eaab):void 0x0:(_0x7c9943['dataTypes']['unshift'](_0xc9eaab),_0x2be1ce(_0xc9eaab),!0x1);

}),_0x471a0b;

}var _0x3b68ec={

},_0x582b77=_0x33a473===_0x304cd9;
return _0x2be1ce(_0x7c9943['dataTypes'][0x0])||!_0x3b68ec['*']&&_0x2be1ce('*');

}function _0x2ef3e4(_0x149ffa,_0x24c8ff){
var _0x31877f,_0xb94104,_0xd729df=_0x1ad812['ajaxSettings']['flatOptions']||{

};
for(_0x31877f in _0x24c8ff)void 0x0!==_0x24c8ff[_0x31877f]&&((_0xd729df[_0x31877f]?_0x149ffa:_0xb94104||(_0xb94104={

}))[_0x31877f]=_0x24c8ff[_0x31877f]);
return _0xb94104&&_0x1ad812['extend'](!0x0,_0x149ffa,_0xb94104),_0x149ffa;

}var _0x29cc58=[],_0x15617c=_0x1105ce['document'],_0x303f96=Object['getPrototypeOf'],_0x3b4fec=_0x29cc58['slice'],_0x24f206=_0x29cc58['concat'],_0x303900=_0x29cc58['push'],_0x45e9b0=_0x29cc58['indexOf'],_0x1bc23e={

},_0x3fdd31=_0x1bc23e['toString'],_0x3f1622=_0x1bc23e['hasOwnProperty'],_0x3c6b74=_0x3f1622['toString'],_0x22bc65=_0x3c6b74['call'](Object),_0x17c233={

},_0x1ad812=function(_0x2ed33d,_0x22bb50){
return new _0x1ad812['fn']['init'](_0x2ed33d,_0x22bb50);

},_0x53bbb0=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x1345cf=/^-ms-/,_0x4e5ff1=/-([a-z])/g,_0x2e5bef=function(_0x3b52a5,_0x116378){
return _0x116378['toUpperCase']();

};
_0x1ad812['fn']=_0x1ad812['prototype']={
'jquery':'3.2.1','constructor':_0x1ad812,'length':0x0,'toArray':function(){
return _0x3b4fec['call'](this);

},'get':function(_0x3173bc){
return null==_0x3173bc?_0x3b4fec['call'](this):0x0>_0x3173bc?this[_0x3173bc+this['length']]:this[_0x3173bc];

},'pushStack':function(_0x2002ed){
return _0x2002ed=_0x1ad812['merge'](this['constructor'](),_0x2002ed),(_0x2002ed['prevObject']=this,_0x2002ed);

},'each':function(_0x329e30){
return _0x1ad812['each'](this,_0x329e30);

},'map':function(_0x2a9b97){
return this['pushStack'](_0x1ad812['map'](this,function(_0x5a10a6,_0x1e5104){
return _0x2a9b97['call'](_0x5a10a6,_0x1e5104,_0x5a10a6);

}));

},'slice':function(){
return this['pushStack'](_0x3b4fec['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x2dee3f){
var _0x13a937=this['length'];
return _0x2dee3f=+_0x2dee3f+(0x0>_0x2dee3f?_0x13a937:0x0),this['pushStack'](0x0<=_0x2dee3f&&_0x2dee3f<_0x13a937?[this[_0x2dee3f]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x303900,'sort':_0x29cc58['sort'],'splice':_0x29cc58['splice']
},_0x1ad812['extend']=_0x1ad812['fn']['extend']=function(){
var _0x3ad57e,_0x2ba7c4,_0x4884c5,_0x2610f9,_0x376fd5,_0x56179e,_0x93d0a2=arguments[0x0]||{

},_0x3a7508=0x1,_0x56f209=arguments['length'],_0x85638e=!0x1;
'boolean'==typeof _0x93d0a2&&(_0x85638e=_0x93d0a2,_0x93d0a2=arguments[_0x3a7508]||{

},_0x3a7508++),'object'==typeof _0x93d0a2||_0x1ad812['isFunction'](_0x93d0a2)||(_0x93d0a2={

});
for(_0x3a7508===_0x56f209&&(_0x93d0a2=this,_0x3a7508--);
_0x3a7508<_0x56f209;
_0x3a7508++)if(null!=(_0x3ad57e=arguments[_0x3a7508])){
for(_0x2ba7c4 in _0x3ad57e)_0x4884c5=_0x93d0a2[_0x2ba7c4],_0x2610f9=_0x3ad57e[_0x2ba7c4],_0x93d0a2!==_0x2610f9&&(_0x85638e&&_0x2610f9&&(_0x1ad812['isPlainObject'](_0x2610f9)||(_0x376fd5=Array['isArray'](_0x2610f9)))?(_0x376fd5?(_0x376fd5=!0x1,_0x56179e=_0x4884c5&&Array['isArray'](_0x4884c5)?_0x4884c5:[]):_0x56179e=_0x4884c5&&_0x1ad812['isPlainObject'](_0x4884c5)?_0x4884c5:{

},_0x93d0a2[_0x2ba7c4]=_0x1ad812['extend'](_0x85638e,_0x56179e,_0x2610f9)):void 0x0!==_0x2610f9&&(_0x93d0a2[_0x2ba7c4]=_0x2610f9));

}return _0x93d0a2;

},_0x1ad812['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0xd78d0f){
throw Error(_0xd78d0f);

},'noop':function(){

},'isFunction':function(_0x20f2f5){
return'function'===_0x1ad812['type'](_0x20f2f5);

},'isWindow':function(_0x39c805){
return null!=_0x39c805&&_0x39c805===_0x39c805['window'];

},'isNumeric':function(_0x49248d){
var _0x3adb5b=_0x1ad812['type'](_0x49248d);
return('number'===_0x3adb5b||'string'===_0x3adb5b)&&!isNaN(_0x49248d-parseFloat(_0x49248d));

},'isPlainObject':function(_0x56435f){
var _0x4fe34b,_0x46df62;
return!(!_0x56435f||'[object\x20Object]'!==_0x3fdd31['call'](_0x56435f))&&(!(_0x4fe34b=_0x303f96(_0x56435f))||(_0x46df62=_0x3f1622['call'](_0x4fe34b,'constructor')&&_0x4fe34b['constructor'],'function'==typeof _0x46df62&&_0x3c6b74['call'](_0x46df62)===_0x22bc65));

},'isEmptyObject':function(_0x21092a){
for(var _0x14d794 in _0x21092a)return!0x1;
return!0x0;

},'type':function(_0x4b37c5){
return null==_0x4b37c5?_0x4b37c5+'':'object'==typeof _0x4b37c5||'function'==typeof _0x4b37c5?_0x1bc23e[_0x3fdd31['call'](_0x4b37c5)]||'object':typeof _0x4b37c5;

},'globalEval':function(_0x2851b8){
_0x3064f7(_0x2851b8);

},'camelCase':function(_0x4894c6){
return _0x4894c6['replace'](_0x1345cf,'ms-')['replace'](_0x4e5ff1,_0x2e5bef);

},'each':function(_0x40d2a8,_0x54251a){
var _0x48f1b7,_0x57555f=0x0;
if(_0xf4e72d(_0x40d2a8)){
for(_0x48f1b7=_0x40d2a8['length'];
_0x57555f<_0x48f1b7&&!0x1!==_0x54251a['call'](_0x40d2a8[_0x57555f],_0x57555f,_0x40d2a8[_0x57555f]);
_0x57555f++);

}else{
for(_0x57555f in _0x40d2a8)if(!0x1===_0x54251a['call'](_0x40d2a8[_0x57555f],_0x57555f,_0x40d2a8[_0x57555f]))break;

}return _0x40d2a8;

},'trim':function(_0x15f5bc){
return null==_0x15f5bc?'':(_0x15f5bc+'')['replace'](_0x53bbb0,'');

},'makeArray':function(_0x4f540e,_0x4811ea){
var _0x403081=_0x4811ea||[];
return null!=_0x4f540e&&(_0xf4e72d(Object(_0x4f540e))?_0x1ad812['merge'](_0x403081,'string'==typeof _0x4f540e?[_0x4f540e]:_0x4f540e):_0x303900['call'](_0x403081,_0x4f540e)),_0x403081;

},'inArray':function(_0x4c9c96,_0x46e507,_0x1db95a){
return null==_0x46e507?-0x1:_0x45e9b0['call'](_0x46e507,_0x4c9c96,_0x1db95a);

},'merge':function(_0xe3d4f3,_0x358986){
for(var _0x58700c=+_0x358986['length'],_0x545746=0x0,_0x57d9bb=_0xe3d4f3['length'];
_0x545746<_0x58700c;
_0x545746++)_0xe3d4f3[_0x57d9bb++]=_0x358986[_0x545746];
return _0xe3d4f3['length']=_0x57d9bb,_0xe3d4f3;

},'grep':function(_0x394a4a,_0x2453b7,_0x550a00){
for(var _0x71f0aa=[],_0x57d278=0x0,_0xfe61bf=_0x394a4a['length'],_0x595d64=!_0x550a00;
_0x57d278<_0xfe61bf;
_0x57d278++)_0x550a00=!_0x2453b7(_0x394a4a[_0x57d278],_0x57d278),_0x550a00!==_0x595d64&&_0x71f0aa['push'](_0x394a4a[_0x57d278]);
return _0x71f0aa;

},'map':function(_0x1c916d,_0x38a87b,_0x14b528){
var _0x51bdf8,_0x240cf9,_0x5366ee=0x0,_0x21b247=[];
if(_0xf4e72d(_0x1c916d)){
for(_0x51bdf8=_0x1c916d['length'];
_0x5366ee<_0x51bdf8;
_0x5366ee++)_0x240cf9=_0x38a87b(_0x1c916d[_0x5366ee],_0x5366ee,_0x14b528),null!=_0x240cf9&&_0x21b247['push'](_0x240cf9);

}else{
for(_0x5366ee in _0x1c916d)_0x240cf9=_0x38a87b(_0x1c916d[_0x5366ee],_0x5366ee,_0x14b528),null!=_0x240cf9&&_0x21b247['push'](_0x240cf9);

}return _0x24f206['apply']([],_0x21b247);

},'guid':0x1,'proxy':function(_0x1fde53,_0x9826cd){
var _0x1698f5,_0x31bdfb,_0x27e0f4;
if('string'==typeof _0x9826cd&&(_0x1698f5=_0x1fde53[_0x9826cd],_0x9826cd=_0x1fde53,_0x1fde53=_0x1698f5),_0x1ad812['isFunction'](_0x1fde53))return _0x31bdfb=_0x3b4fec['call'](arguments,0x2),_0x27e0f4=function(){
return _0x1fde53['apply'](_0x9826cd||this,_0x31bdfb['concat'](_0x3b4fec['call'](arguments)));

},_0x27e0f4['guid']=_0x1fde53['guid']=_0x1fde53['guid']||_0x1ad812['guid']++,_0x27e0f4;

},'now':Date['now'],'support':_0x17c233
}),'function'==typeof Symbol&&(_0x1ad812['fn'][Symbol['iterator']]=_0x29cc58[Symbol['iterator']]),_0x1ad812['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x280788,_0x2e3609){
_0x1bc23e['[object\x20'+_0x2e3609+']']=_0x2e3609['toLowerCase']();

});
var _0x16fbb7,_0x1a9b29=_0x1105ce,_0x5e1f86=function(_0x377014,_0x145736,_0x366a0e,_0x59136d){
var _0x2bf7f1,_0x246b2c,_0x304f5b,_0x31aaa5,_0x50235e,_0x3ecd3a=_0x145736&&_0x145736['ownerDocument'],_0x3ace14=_0x145736?_0x145736['nodeType']:0x9;
if(_0x366a0e=_0x366a0e||[],'string'!=typeof _0x377014||!_0x377014||0x1!==_0x3ace14&&0x9!==_0x3ace14&&0xb!==_0x3ace14)return _0x366a0e;
if(!_0x59136d&&((_0x145736?_0x145736['ownerDocument']||_0x145736:_0x387ae7)!==_0x4275ce&&_0x58817d(_0x145736),_0x145736=_0x145736||_0x4275ce,_0x2c0419)){
if(0xb!==_0x3ace14&&(_0x31aaa5=_0x35d6f2['exec'](_0x377014))){
if(_0x2bf7f1=_0x31aaa5[0x1]){
if(0x9===_0x3ace14){
if(!(_0x246b2c=_0x145736['getElementById'](_0x2bf7f1)))return _0x366a0e;
if(_0x246b2c['id']===_0x2bf7f1)return _0x366a0e['push'](_0x246b2c),_0x366a0e;

}else{
if(_0x3ecd3a&&(_0x246b2c=_0x3ecd3a['getElementById'](_0x2bf7f1))&&_0x236aa7(_0x145736,_0x246b2c)&&_0x246b2c['id']===_0x2bf7f1)return _0x366a0e['push'](_0x246b2c),_0x366a0e;

}
}else{
if(_0x31aaa5[0x2])return _0x18ea67['apply'](_0x366a0e,_0x145736['getElementsByTagName'](_0x377014)),_0x366a0e;
if((_0x2bf7f1=_0x31aaa5[0x3])&&_0x1f0ea3['getElementsByClassName']&&_0x145736['getElementsByClassName'])return _0x18ea67['apply'](_0x366a0e,_0x145736['getElementsByClassName'](_0x2bf7f1)),_0x366a0e;

}
}if(_0x1f0ea3['qsa']&&!_0x19476d[_0x377014+'\x20']&&(!_0x40804e||!_0x40804e['test'](_0x377014))){
if(0x1!==_0x3ace14)_0x3ecd3a=_0x145736,_0x50235e=_0x377014;
else{
if('object'!==_0x145736['nodeName']['toLowerCase']()){
(_0x304f5b=_0x145736['getAttribute']('id'))?_0x304f5b=_0x304f5b['replace'](_0x4cb500,_0x5a46d4):_0x145736['setAttribute']('id',_0x304f5b=_0x203e46),_0x246b2c=_0x1fe5e9(_0x377014);
for(_0x2bf7f1=_0x246b2c['length'];
_0x2bf7f1--;
)_0x246b2c[_0x2bf7f1]='#'+_0x304f5b+'\x20'+_0x4be880(_0x246b2c[_0x2bf7f1]);
_0x50235e=_0x246b2c['join'](','),_0x3ecd3a=_0x34995e['test'](_0x377014)&&_0xb0e58f(_0x145736['parentNode'])||_0x145736;

}
}if(_0x50235e)try{
return _0x18ea67['apply'](_0x366a0e,_0x3ecd3a['querySelectorAll'](_0x50235e)),_0x366a0e;

}catch(_0x2dfc0c){

}finally{
_0x304f5b===_0x203e46&&_0x145736['removeAttribute']('id');

}
}
}return _0x2ac1a9(_0x377014['replace'](_0x25c1fc,'$1'),_0x145736,_0x366a0e,_0x59136d);

},_0x337f4f=function(){
function _0x5d9d2e(_0x442bcf,_0x54f971){
return _0x30b816['push'](_0x442bcf+'\x20')>_0x3d6cb2['cacheLength']&&delete _0x5d9d2e[_0x30b816['shift']()],_0x5d9d2e[_0x442bcf+'\x20']=_0x54f971;

}var _0x30b816=[];
return _0x5d9d2e;

},_0x281824=function(_0x19c4e9){
return _0x19c4e9[_0x203e46]=!0x0,_0x19c4e9;

},_0x2d87cd=function(_0x48b91e){
var _0x5acbea=_0x4275ce['createElement']('fieldset');
try{
return!!_0x48b91e(_0x5acbea);

}catch(_0x1786cf){
return!0x1;

}finally{
_0x5acbea['parentNode']&&_0x5acbea['parentNode']['removeChild'](_0x5acbea);

}
},_0xb0451=function(_0x3a081e,_0x54cd89){
for(var _0x4b27cb=_0x3a081e['split']('|'),_0x47bc07=_0x4b27cb['length'];
_0x47bc07--;
)_0x3d6cb2['attrHandle'][_0x4b27cb[_0x47bc07]]=_0x54cd89;

},_0x4703ab=function(_0x2c5f27,_0xf92988){
var _0xd4aebe=_0xf92988&&_0x2c5f27,_0x310d55=_0xd4aebe&&0x1===_0x2c5f27['nodeType']&&0x1===_0xf92988['nodeType']&&_0x2c5f27['sourceIndex']-_0xf92988['sourceIndex'];
if(_0x310d55)return _0x310d55;
if(_0xd4aebe){
for(;
_0xd4aebe=_0xd4aebe['nextSibling'];
)if(_0xd4aebe===_0xf92988)return-0x1;

}return _0x2c5f27?0x1:-0x1;

},_0x2a642c=function(_0x532f10){
return function(_0x54f3ad){
return'input'===_0x54f3ad['nodeName']['toLowerCase']()&&_0x54f3ad['type']===_0x532f10;

};

},_0x43ae1e=function(_0x219b43){
return function(_0x2a430f){
var _0x324828=_0x2a430f['nodeName']['toLowerCase']();
return('input'===_0x324828||'button'===_0x324828)&&_0x2a430f['type']===_0x219b43;

};

},_0x81a3f4=function(_0x477cac){
return function(_0x5d0aa9){
return'form'in _0x5d0aa9?_0x5d0aa9['parentNode']&&!0x1===_0x5d0aa9['disabled']?'label'in _0x5d0aa9?'label'in _0x5d0aa9['parentNode']?_0x5d0aa9['parentNode']['disabled']===_0x477cac:_0x5d0aa9['disabled']===_0x477cac:_0x5d0aa9['isDisabled']===_0x477cac||_0x5d0aa9['isDisabled']!==!_0x477cac&&_0x52fb8d(_0x5d0aa9)===_0x477cac:_0x5d0aa9['disabled']===_0x477cac:'label'in _0x5d0aa9&&_0x5d0aa9['disabled']===_0x477cac;

};

},_0x5534f5=function(_0x2c707e){
return _0x281824(function(_0x47030e){
return _0x47030e=+_0x47030e,_0x281824(function(_0x3c02ae,_0x38fcc5){
for(var _0x586723,_0x5ec93d=_0x2c707e([],_0x3c02ae['length'],_0x47030e),_0x5de4d8=_0x5ec93d['length'];
_0x5de4d8--;
)_0x3c02ae[_0x586723=_0x5ec93d[_0x5de4d8]]&&(_0x3c02ae[_0x586723]=!(_0x38fcc5[_0x586723]=_0x3c02ae[_0x586723]));

});

});

},_0xb0e58f=function(_0xed39f0){
return _0xed39f0&&'undefined'!=typeof _0xed39f0['getElementsByTagName']&&_0xed39f0;

},_0x353307=function(){

},_0x4be880=function(_0x3c4476){
for(var _0x3ee207=0x0,_0x3ba14b=_0x3c4476['length'],_0x426920='';
_0x3ee207<_0x3ba14b;
_0x3ee207++)_0x426920+=_0x3c4476[_0x3ee207]['value'];
return _0x426920;

},_0x19e1f3=function(_0x2fa9cc,_0x4612d3,_0x1033f9){
var _0x135bd8=_0x4612d3['dir'],_0x5b8b2a=_0x4612d3['next'],_0x485f02=_0x5b8b2a||_0x135bd8,_0x1d7aee=_0x1033f9&&'parentNode'===_0x485f02,_0x509fb5=_0x3ce3ca++;
return _0x4612d3['first']?function(_0x2d9333,_0x330f2b,_0x14aafd){
for(;
_0x2d9333=_0x2d9333[_0x135bd8];
)if(0x1===_0x2d9333['nodeType']||_0x1d7aee)return _0x2fa9cc(_0x2d9333,_0x330f2b,_0x14aafd);
return!0x1;

}:function(_0x17c044,_0x1fd789,_0x1db8c8){
var _0x3e35f8,_0x1113dd,_0x4a4031,_0x1e1549=[_0x1ad006,_0x509fb5];
if(_0x1db8c8)for(;
_0x17c044=_0x17c044[_0x135bd8];
){
if((0x1===_0x17c044['nodeType']||_0x1d7aee)&&_0x2fa9cc(_0x17c044,_0x1fd789,_0x1db8c8))return!0x0;

}else{
for(;
_0x17c044=_0x17c044[_0x135bd8];
)if(0x1===_0x17c044['nodeType']||_0x1d7aee){
if(_0x4a4031=_0x17c044[_0x203e46]||(_0x17c044[_0x203e46]={

}),_0x1113dd=_0x4a4031[_0x17c044['uniqueID']]||(_0x4a4031[_0x17c044['uniqueID']]={

}),_0x5b8b2a&&_0x5b8b2a===_0x17c044['nodeName']['toLowerCase']())_0x17c044=_0x17c044[_0x135bd8]||_0x17c044;
else{
if((_0x3e35f8=_0x1113dd[_0x485f02])&&_0x3e35f8[0x0]===_0x1ad006&&_0x3e35f8[0x1]===_0x509fb5)return _0x1e1549[0x2]=_0x3e35f8[0x2];
if(_0x1113dd[_0x485f02]=_0x1e1549,_0x1e1549[0x2]=_0x2fa9cc(_0x17c044,_0x1fd789,_0x1db8c8))return!0x0;

}
}
}return!0x1;

};

},_0x3df757=function(_0x4e6fac){
return 0x1<_0x4e6fac['length']?function(_0xfb16c5,_0x1ed524,_0x478e2f){
for(var _0x247412=_0x4e6fac['length'];
_0x247412--;
)if(!_0x4e6fac[_0x247412](_0xfb16c5,_0x1ed524,_0x478e2f))return!0x1;
return!0x0;

}:_0x4e6fac[0x0];

},_0xea433b=function(_0x4e8d68,_0x41d76c,_0x261be6,_0x4af9c4,_0x1d6a9a){
for(var _0x2b16a2,_0x2a33d2=[],_0x392f94=0x0,_0x3f6148=_0x4e8d68['length'],_0xf355b5=null!=_0x41d76c;
_0x392f94<_0x3f6148;
_0x392f94++)(_0x2b16a2=_0x4e8d68[_0x392f94])&&(_0x261be6&&!_0x261be6(_0x2b16a2,_0x4af9c4,_0x1d6a9a)||(_0x2a33d2['push'](_0x2b16a2),_0xf355b5&&_0x41d76c['push'](_0x392f94)));
return _0x2a33d2;

},_0x15b63e=function(_0x1081cb,_0x18bd0f,_0x217a45,_0x136984,_0xf4f31b,_0xaedc7c){
return _0x136984&&!_0x136984[_0x203e46]&&(_0x136984=_0x15b63e(_0x136984)),_0xf4f31b&&!_0xf4f31b[_0x203e46]&&(_0xf4f31b=_0x15b63e(_0xf4f31b,_0xaedc7c)),_0x281824(function(_0x4c7ffe,_0x5d7c8f,_0x37fa10,_0x4013b2){
var _0x21491c,_0x3266e5,_0x3250e0=[],_0x4f9267=[],_0x473cfa=_0x5d7c8f['length'],_0x34aa01;
if(!(_0x34aa01=_0x4c7ffe)){
_0x34aa01=_0x18bd0f||'*';
for(var _0x4be4fa=_0x37fa10['nodeType']?[_0x37fa10]:_0x37fa10,_0x1fab59=[],_0x5cad19=0x0,_0x19e369=_0x4be4fa['length'];
_0x5cad19<_0x19e369;
_0x5cad19++)_0x5e1f86(_0x34aa01,_0x4be4fa[_0x5cad19],_0x1fab59);
_0x34aa01=_0x1fab59;

}_0x34aa01=!_0x1081cb||!_0x4c7ffe&&_0x18bd0f?_0x34aa01:_0xea433b(_0x34aa01,_0x3250e0,_0x1081cb,_0x37fa10,_0x4013b2),_0x4be4fa=_0x217a45?_0xf4f31b||(_0x4c7ffe?_0x1081cb:_0x473cfa||_0x136984)?[]:_0x5d7c8f:_0x34aa01;
if(_0x217a45&&_0x217a45(_0x34aa01,_0x4be4fa,_0x37fa10,_0x4013b2),_0x136984){
_0x21491c=_0xea433b(_0x4be4fa,_0x4f9267),_0x136984(_0x21491c,[],_0x37fa10,_0x4013b2);
for(_0x37fa10=_0x21491c['length'];
_0x37fa10--;
)(_0x3266e5=_0x21491c[_0x37fa10])&&(_0x4be4fa[_0x4f9267[_0x37fa10]]=!(_0x34aa01[_0x4f9267[_0x37fa10]]=_0x3266e5));

}if(_0x4c7ffe){
if(_0xf4f31b||_0x1081cb){
if(_0xf4f31b){
_0x21491c=[];
for(_0x37fa10=_0x4be4fa['length'];
_0x37fa10--;
)(_0x3266e5=_0x4be4fa[_0x37fa10])&&_0x21491c['push'](_0x34aa01[_0x37fa10]=_0x3266e5);
_0xf4f31b(null,_0x4be4fa=[],_0x21491c,_0x4013b2);

}for(_0x37fa10=_0x4be4fa['length'];
_0x37fa10--;
)(_0x3266e5=_0x4be4fa[_0x37fa10])&&-0x1<(_0x21491c=_0xf4f31b?_0x543497(_0x4c7ffe,_0x3266e5):_0x3250e0[_0x37fa10])&&(_0x4c7ffe[_0x21491c]=!(_0x5d7c8f[_0x21491c]=_0x3266e5));

}
}else _0x4be4fa=_0xea433b(_0x4be4fa===_0x5d7c8f?_0x4be4fa['splice'](_0x473cfa,_0x4be4fa['length']):_0x4be4fa),_0xf4f31b?_0xf4f31b(null,_0x5d7c8f,_0x4be4fa,_0x4013b2):_0x18ea67['apply'](_0x5d7c8f,_0x4be4fa);

});

},_0x338064=function(_0x584dd1){
var _0x8c6542,_0x4f2b0e,_0x1cf734,_0x31000c=_0x584dd1['length'],_0xae5992=_0x3d6cb2['relative'][_0x584dd1[0x0]['type']];
_0x4f2b0e=_0xae5992||_0x3d6cb2['relative']['\x20'];
for(var _0x576565=_0xae5992?0x1:0x0,_0x1cbaed=_0x19e1f3(function(_0x29ca6e){
return _0x29ca6e===_0x8c6542;

},_0x4f2b0e,!0x0),_0x30be33=_0x19e1f3(function(_0x37e9e5){
return-0x1<_0x543497(_0x8c6542,_0x37e9e5);

},_0x4f2b0e,!0x0),_0x210b63=[function(_0x11002c,_0x3a722c,_0x132bd0){
return _0x11002c=!_0xae5992&&(_0x132bd0||_0x3a722c!==_0x4cefe9)||((_0x8c6542=_0x3a722c)['nodeType']?_0x1cbaed(_0x11002c,_0x3a722c,_0x132bd0):_0x30be33(_0x11002c,_0x3a722c,_0x132bd0)),(_0x8c6542=null,_0x11002c);

}];
_0x576565<_0x31000c;
_0x576565++)if(_0x4f2b0e=_0x3d6cb2['relative'][_0x584dd1[_0x576565]['type']])_0x210b63=[_0x19e1f3(_0x3df757(_0x210b63),_0x4f2b0e)];
else{
if(_0x4f2b0e=_0x3d6cb2['filter'][_0x584dd1[_0x576565]['type']]['apply'](null,_0x584dd1[_0x576565]['matches']),_0x4f2b0e[_0x203e46]){
for(_0x1cf734=++_0x576565;
_0x1cf734<_0x31000c&&!_0x3d6cb2['relative'][_0x584dd1[_0x1cf734]['type']];
_0x1cf734++);
return _0x15b63e(0x1<_0x576565&&_0x3df757(_0x210b63),0x1<_0x576565&&_0x4be880(_0x584dd1['slice'](0x0,_0x576565-0x1)['concat']({
'value':'\x20'===_0x584dd1[_0x576565-0x2]['type']?'*':''
}))['replace'](_0x25c1fc,'$1'),_0x4f2b0e,_0x576565<_0x1cf734&&_0x338064(_0x584dd1['slice'](_0x576565,_0x1cf734)),_0x1cf734<_0x31000c&&_0x338064(_0x584dd1=_0x584dd1['slice'](_0x1cf734)),_0x1cf734<_0x31000c&&_0x4be880(_0x584dd1));

}_0x210b63['push'](_0x4f2b0e);

}return _0x3df757(_0x210b63);

},_0x20d767,_0x1f0ea3,_0x3d6cb2,_0x3bac63,_0x8c3645,_0x1fe5e9,_0x3559a7,_0x2ac1a9,_0x4cefe9,_0x12a6d4,_0x1826ea,_0x58817d,_0x4275ce,_0x37a2fb,_0x2c0419,_0x40804e,_0x3a1fa5,_0x724c07,_0x236aa7,_0x203e46='sizzle'+0x1*new Date(),_0x387ae7=_0x1a9b29['document'],_0x1ad006=0x0,_0x3ce3ca=0x0,_0x4f7ea4=_0x337f4f(),_0x10b026=_0x337f4f(),_0x19476d=_0x337f4f(),_0x52c131=function(_0x3277b2,_0x3cae94){
return _0x3277b2===_0x3cae94&&(_0x1826ea=!0x0),0x0;

},_0x293159={

}['hasOwnProperty'],_0x2d5a0a=[],_0x1933ef=_0x2d5a0a['pop'],_0x355e39=_0x2d5a0a['push'],_0x18ea67=_0x2d5a0a['push'],_0x562297=_0x2d5a0a['slice'],_0x543497=function(_0x585867,_0x192d93){
for(var _0x2a926c=0x0,_0x16fcaf=_0x585867['length'];
_0x2a926c<_0x16fcaf;
_0x2a926c++)if(_0x585867[_0x2a926c]===_0x192d93)return _0x2a926c;
return-0x1;

},_0x2332f9=/[\x20\t\r\n\f]+/g,_0x25c1fc=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x4765d6=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x1deb41=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x496cde=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x1c0217=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x452694=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x4c50e0={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x413379=/^(?:input|select|textarea|button)$/i,_0xc4ce54=/^h\d$/i,_0xc7460f=/^[^{
]+\{
\s*\[native \w/,_0x35d6f2=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x34995e=/[+~]/,_0x5b718e=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x218549=function(_0x366014,_0x4cea12,_0x1854e9){
return _0x366014='0x'+_0x4cea12-0x10000,_0x366014!==_0x366014||_0x1854e9?_0x4cea12:0x0>_0x366014?String['fromCharCode'](_0x366014+0x10000):String['fromCharCode'](_0x366014>>0xa|0xd800,0x3ff&_0x366014|0xdc00);

},_0x4cb500=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x5a46d4=function(_0x33d9d1,_0x494800){
return _0x494800?'\x00'===_0x33d9d1?'�':_0x33d9d1['slice'](0x0,-0x1)+'\x5c'+_0x33d9d1['charCodeAt'](_0x33d9d1['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x33d9d1;

},_0x232107=function(){
_0x58817d();

},_0x52fb8d=_0x19e1f3(function(_0xe4a86a){
return!0x0===_0xe4a86a['disabled']&&('form'in _0xe4a86a||'label'in _0xe4a86a);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x18ea67['apply'](_0x2d5a0a=_0x562297['call'](_0x387ae7['childNodes']),_0x387ae7['childNodes']),_0x2d5a0a[_0x387ae7['childNodes']['length']]['nodeType'];

}catch(_0x580d6a){
_0x18ea67={
'apply':_0x2d5a0a['length']?function(_0x4389c1,_0x22244a){
_0x355e39['apply'](_0x4389c1,_0x562297['call'](_0x22244a));

}:function(_0x21dbef,_0x358d8d){
for(var _0x425507=_0x21dbef['length'],_0x3fae82=0x0;
_0x21dbef[_0x425507++]=_0x358d8d[_0x3fae82++];
);
_0x21dbef['length']=_0x425507-0x1;

}
};

}_0x1f0ea3=_0x5e1f86['support']={

},_0x8c3645=_0x5e1f86['isXML']=function(_0x36d1b1){
return _0x36d1b1=_0x36d1b1&&(_0x36d1b1['ownerDocument']||_0x36d1b1)['documentElement'],!!_0x36d1b1&&'HTML'!==_0x36d1b1['nodeName'];

},_0x58817d=_0x5e1f86['setDocument']=function(_0x1ce525){
var _0x8745a6,_0x29ca60;
return _0x1ce525=_0x1ce525?_0x1ce525['ownerDocument']||_0x1ce525:_0x387ae7,_0x1ce525!==_0x4275ce&&0x9===_0x1ce525['nodeType']&&_0x1ce525['documentElement']?(_0x4275ce=_0x1ce525,_0x37a2fb=_0x4275ce['documentElement'],_0x2c0419=!_0x8c3645(_0x4275ce),_0x387ae7!==_0x4275ce&&(_0x29ca60=_0x4275ce['defaultView'])&&_0x29ca60['top']!==_0x29ca60&&(_0x29ca60['addEventListener']?_0x29ca60['addEventListener']('unload',_0x232107,!0x1):_0x29ca60['attachEvent']&&_0x29ca60['attachEvent']('onunload',_0x232107)),_0x1f0ea3['attributes']=_0x2d87cd(function(_0x150f06){
return _0x150f06['className']='i',!_0x150f06['getAttribute']('className');

}),_0x1f0ea3['getElementsByTagName']=_0x2d87cd(function(_0x5933ee){
return _0x5933ee['appendChild'](_0x4275ce['createComment']('')),!_0x5933ee['getElementsByTagName']('*')['length'];

}),_0x1f0ea3['getElementsByClassName']=_0xc7460f['test'](_0x4275ce['getElementsByClassName']),_0x1f0ea3['getById']=_0x2d87cd(function(_0x4814b8){
return _0x37a2fb['appendChild'](_0x4814b8)['id']=_0x203e46,!_0x4275ce['getElementsByName']||!_0x4275ce['getElementsByName'](_0x203e46)['length'];

}),_0x1f0ea3['getById']?(_0x3d6cb2['filter']['ID']=function(_0x300103){
var _0x58c79f=_0x300103['replace'](_0x5b718e,_0x218549);
return function(_0x1210a7){
return _0x1210a7['getAttribute']('id')===_0x58c79f;

};

},_0x3d6cb2['find']['ID']=function(_0x2de2c8,_0x4428d1){
if('undefined'!=typeof _0x4428d1['getElementById']&&_0x2c0419){
var _0x33ca99=_0x4428d1['getElementById'](_0x2de2c8);
return _0x33ca99?[_0x33ca99]:[];

}
}):(_0x3d6cb2['filter']['ID']=function(_0x365fee){
var _0x325baf=_0x365fee['replace'](_0x5b718e,_0x218549);
return function(_0x58797b){
return(_0x58797b='undefined'!=typeof _0x58797b['getAttributeNode']&&_0x58797b['getAttributeNode']('id'))&&_0x58797b['value']===_0x325baf;

};

},_0x3d6cb2['find']['ID']=function(_0x3c00e9,_0xfe72ec){
if('undefined'!=typeof _0xfe72ec['getElementById']&&_0x2c0419){
var _0x3d3ba9,_0x35d45f,_0x1ab57d,_0x170e56=_0xfe72ec['getElementById'](_0x3c00e9);
if(_0x170e56){
if(_0x3d3ba9=_0x170e56['getAttributeNode']('id'),_0x3d3ba9&&_0x3d3ba9['value']===_0x3c00e9)return[_0x170e56];
_0x1ab57d=_0xfe72ec['getElementsByName'](_0x3c00e9);
for(_0x35d45f=0x0;
_0x170e56=_0x1ab57d[_0x35d45f++];
)if(_0x3d3ba9=_0x170e56['getAttributeNode']('id'),_0x3d3ba9&&_0x3d3ba9['value']===_0x3c00e9)return[_0x170e56];

}return[];

}
}),_0x3d6cb2['find']['TAG']=_0x1f0ea3['getElementsByTagName']?function(_0x227028,_0x97c509){
return'undefined'!=typeof _0x97c509['getElementsByTagName']?_0x97c509['getElementsByTagName'](_0x227028):_0x1f0ea3['qsa']?_0x97c509['querySelectorAll'](_0x227028):void 0x0;

}:function(_0x41fd7f,_0x3d732c){
var _0x1e4e98,_0x10abf1=[],_0x27e6e2=0x0,_0x20e336=_0x3d732c['getElementsByTagName'](_0x41fd7f);
if('*'===_0x41fd7f){
for(;
_0x1e4e98=_0x20e336[_0x27e6e2++];
)0x1===_0x1e4e98['nodeType']&&_0x10abf1['push'](_0x1e4e98);
return _0x10abf1;

}return _0x20e336;

},_0x3d6cb2['find']['CLASS']=_0x1f0ea3['getElementsByClassName']&&function(_0x22a2ca,_0x2f536c){
if('undefined'!=typeof _0x2f536c['getElementsByClassName']&&_0x2c0419)return _0x2f536c['getElementsByClassName'](_0x22a2ca);

},_0x3a1fa5=[],_0x40804e=[],(_0x1f0ea3['qsa']=_0xc7460f['test'](_0x4275ce['querySelectorAll']))&&(_0x2d87cd(function(_0x26cf5c){
_0x37a2fb['appendChild'](_0x26cf5c)['innerHTML']='<a\x20id=\x27'+_0x203e46+'\x27></a><select\x20id=\x27'+_0x203e46+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>',_0x26cf5c['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x40804e['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)'),_0x26cf5c['querySelectorAll']('[selected]')['length']||_0x40804e['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)'),_0x26cf5c['querySelectorAll']('[id~='+_0x203e46+'-]')['length']||_0x40804e['push']('~='),_0x26cf5c['querySelectorAll'](':checked')['length']||_0x40804e['push'](':checked'),_0x26cf5c['querySelectorAll']('a#'+_0x203e46+'+*')['length']||_0x40804e['push']('.#.+[+~]');

}),_0x2d87cd(function(_0x380862){
_0x380862['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x291e92=_0x4275ce['createElement']('input');
_0x291e92['setAttribute']('type','hidden'),_0x380862['appendChild'](_0x291e92)['setAttribute']('name','D'),_0x380862['querySelectorAll']('[name=d]')['length']&&_0x40804e['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?='),0x2!==_0x380862['querySelectorAll'](':enabled')['length']&&_0x40804e['push'](':enabled',':disabled'),_0x37a2fb['appendChild'](_0x380862)['disabled']=!0x0,0x2!==_0x380862['querySelectorAll'](':disabled')['length']&&_0x40804e['push'](':enabled',':disabled'),_0x380862['querySelectorAll']('*,:x'),_0x40804e['push'](',.*:');

})),(_0x1f0ea3['matchesSelector']=_0xc7460f['test'](_0x724c07=_0x37a2fb['matches']||_0x37a2fb['webkitMatchesSelector']||_0x37a2fb['mozMatchesSelector']||_0x37a2fb['oMatchesSelector']||_0x37a2fb['msMatchesSelector']))&&_0x2d87cd(function(_0x44656d){
_0x1f0ea3['disconnectedMatch']=_0x724c07['call'](_0x44656d,'*'),_0x724c07['call'](_0x44656d,'[s!=\x27\x27]:x'),_0x3a1fa5['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^\x00-\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x40804e=_0x40804e['length']&&RegExp(_0x40804e['join']('|')),_0x3a1fa5=_0x3a1fa5['length']&&RegExp(_0x3a1fa5['join']('|')),_0x8745a6=_0xc7460f['test'](_0x37a2fb['compareDocumentPosition']),_0x236aa7=_0x8745a6||_0xc7460f['test'](_0x37a2fb['contains'])?function(_0x4abe98,_0x3640a2){
var _0x622db=0x9===_0x4abe98['nodeType']?_0x4abe98['documentElement']:_0x4abe98,_0x3bb9bd=_0x3640a2&&_0x3640a2['parentNode'];
return _0x4abe98===_0x3bb9bd||!(!_0x3bb9bd||0x1!==_0x3bb9bd['nodeType']||!(_0x622db['contains']?_0x622db['contains'](_0x3bb9bd):_0x4abe98['compareDocumentPosition']&&0x10&_0x4abe98['compareDocumentPosition'](_0x3bb9bd)));

}:function(_0x5c45a9,_0x4656b7){
if(_0x4656b7){
for(;
_0x4656b7=_0x4656b7['parentNode'];
)if(_0x4656b7===_0x5c45a9)return!0x0;

}return!0x1;

},_0x52c131=_0x8745a6?function(_0x33f8fb,_0x5093dc){
if(_0x33f8fb===_0x5093dc)return _0x1826ea=!0x0,0x0;
var _0x9324dc=!_0x33f8fb['compareDocumentPosition']-!_0x5093dc['compareDocumentPosition'];
return _0x9324dc?_0x9324dc:(_0x9324dc=(_0x33f8fb['ownerDocument']||_0x33f8fb)===(_0x5093dc['ownerDocument']||_0x5093dc)?_0x33f8fb['compareDocumentPosition'](_0x5093dc):0x1,0x1&_0x9324dc||!_0x1f0ea3['sortDetached']&&_0x5093dc['compareDocumentPosition'](_0x33f8fb)===_0x9324dc?_0x33f8fb===_0x4275ce||_0x33f8fb['ownerDocument']===_0x387ae7&&_0x236aa7(_0x387ae7,_0x33f8fb)?-0x1:_0x5093dc===_0x4275ce||_0x5093dc['ownerDocument']===_0x387ae7&&_0x236aa7(_0x387ae7,_0x5093dc)?0x1:_0x12a6d4?_0x543497(_0x12a6d4,_0x33f8fb)-_0x543497(_0x12a6d4,_0x5093dc):0x0:0x4&_0x9324dc?-0x1:0x1);

}:function(_0x409d29,_0x27003f){
if(_0x409d29===_0x27003f)return _0x1826ea=!0x0,0x0;
var _0x32b046,_0x4b5367=0x0;
_0x32b046=_0x409d29['parentNode'];
var _0x1abe81=_0x27003f['parentNode'],_0x2c6487=[_0x409d29],_0x5f2953=[_0x27003f];
if(!_0x32b046||!_0x1abe81)return _0x409d29===_0x4275ce?-0x1:_0x27003f===_0x4275ce?0x1:_0x32b046?-0x1:_0x1abe81?0x1:_0x12a6d4?_0x543497(_0x12a6d4,_0x409d29)-_0x543497(_0x12a6d4,_0x27003f):0x0;
if(_0x32b046===_0x1abe81)return _0x4703ab(_0x409d29,_0x27003f);
for(_0x32b046=_0x409d29;
_0x32b046=_0x32b046['parentNode'];
)_0x2c6487['unshift'](_0x32b046);
for(_0x32b046=_0x27003f;
_0x32b046=_0x32b046['parentNode'];
)_0x5f2953['unshift'](_0x32b046);
for(;
_0x2c6487[_0x4b5367]===_0x5f2953[_0x4b5367];
)_0x4b5367++;
return _0x4b5367?_0x4703ab(_0x2c6487[_0x4b5367],_0x5f2953[_0x4b5367]):_0x2c6487[_0x4b5367]===_0x387ae7?-0x1:_0x5f2953[_0x4b5367]===_0x387ae7?0x1:0x0;

},_0x4275ce):_0x4275ce;

},_0x5e1f86['matches']=function(_0x5515f5,_0x5b2386){
return _0x5e1f86(_0x5515f5,null,null,_0x5b2386);

},_0x5e1f86['matchesSelector']=function(_0x3f9285,_0x4e7cef){
if((_0x3f9285['ownerDocument']||_0x3f9285)!==_0x4275ce&&_0x58817d(_0x3f9285),_0x4e7cef=_0x4e7cef['replace'](_0x496cde,'=\x27$1\x27]'),_0x1f0ea3['matchesSelector']&&_0x2c0419&&!_0x19476d[_0x4e7cef+'\x20']&&(!_0x3a1fa5||!_0x3a1fa5['test'](_0x4e7cef))&&(!_0x40804e||!_0x40804e['test'](_0x4e7cef)))try{
var _0x248f6e=_0x724c07['call'](_0x3f9285,_0x4e7cef);
if(_0x248f6e||_0x1f0ea3['disconnectedMatch']||_0x3f9285['document']&&0xb!==_0x3f9285['document']['nodeType'])return _0x248f6e;

}catch(_0x72c416){

}return 0x0<_0x5e1f86(_0x4e7cef,_0x4275ce,null,[_0x3f9285])['length'];

},_0x5e1f86['contains']=function(_0x4deeff,_0x23cc18){
return(_0x4deeff['ownerDocument']||_0x4deeff)!==_0x4275ce&&_0x58817d(_0x4deeff),_0x236aa7(_0x4deeff,_0x23cc18);

},_0x5e1f86['attr']=function(_0x27cb71,_0x166ff2){
(_0x27cb71['ownerDocument']||_0x27cb71)!==_0x4275ce&&_0x58817d(_0x27cb71);
var _0x2d9fda=_0x3d6cb2['attrHandle'][_0x166ff2['toLowerCase']()],_0x2d9fda=_0x2d9fda&&_0x293159['call'](_0x3d6cb2['attrHandle'],_0x166ff2['toLowerCase']())?_0x2d9fda(_0x27cb71,_0x166ff2,!_0x2c0419):void 0x0;
return void 0x0!==_0x2d9fda?_0x2d9fda:_0x1f0ea3['attributes']||!_0x2c0419?_0x27cb71['getAttribute'](_0x166ff2):(_0x2d9fda=_0x27cb71['getAttributeNode'](_0x166ff2))&&_0x2d9fda['specified']?_0x2d9fda['value']:null;

},_0x5e1f86['escape']=function(_0x39de8d){
return(_0x39de8d+'')['replace'](_0x4cb500,_0x5a46d4);

},_0x5e1f86['error']=function(_0x4dc43f){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x4dc43f);

},_0x5e1f86['uniqueSort']=function(_0x17b47c){
var _0x1148c0,_0x531165=[],_0xb2b461=0x0,_0x2bc7a7=0x0;
if(_0x1826ea=!_0x1f0ea3['detectDuplicates'],_0x12a6d4=!_0x1f0ea3['sortStable']&&_0x17b47c['slice'](0x0),_0x17b47c['sort'](_0x52c131),_0x1826ea){
for(;
_0x1148c0=_0x17b47c[_0x2bc7a7++];
)_0x1148c0===_0x17b47c[_0x2bc7a7]&&(_0xb2b461=_0x531165['push'](_0x2bc7a7));
for(;
_0xb2b461--;
)_0x17b47c['splice'](_0x531165[_0xb2b461],0x1);

}return _0x12a6d4=null,_0x17b47c;

},_0x3bac63=_0x5e1f86['getText']=function(_0x4e5db8){
var _0x174c58,_0x1ade1b='',_0x3eb2a3=0x0;
if(_0x174c58=_0x4e5db8['nodeType']){
if(0x1===_0x174c58||0x9===_0x174c58||0xb===_0x174c58){
if('string'==typeof _0x4e5db8['textContent'])return _0x4e5db8['textContent'];
for(_0x4e5db8=_0x4e5db8['firstChild'];
_0x4e5db8;
_0x4e5db8=_0x4e5db8['nextSibling'])_0x1ade1b+=_0x3bac63(_0x4e5db8);

}else{
if(0x3===_0x174c58||0x4===_0x174c58)return _0x4e5db8['nodeValue'];

}
}else{
for(;
_0x174c58=_0x4e5db8[_0x3eb2a3++];
)_0x1ade1b+=_0x3bac63(_0x174c58);

}return _0x1ade1b;

},_0x3d6cb2=_0x5e1f86['selectors']={
'cacheLength':0x32,'createPseudo':_0x281824,'match':_0x4c50e0,'attrHandle':{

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
'ATTR':function(_0x1b5f26){
return _0x1b5f26[0x1]=_0x1b5f26[0x1]['replace'](_0x5b718e,_0x218549),_0x1b5f26[0x3]=(_0x1b5f26[0x3]||_0x1b5f26[0x4]||_0x1b5f26[0x5]||'')['replace'](_0x5b718e,_0x218549),'~='===_0x1b5f26[0x2]&&(_0x1b5f26[0x3]='\x20'+_0x1b5f26[0x3]+'\x20'),_0x1b5f26['slice'](0x0,0x4);

},'CHILD':function(_0x36a82d){
return _0x36a82d[0x1]=_0x36a82d[0x1]['toLowerCase'](),'nth'===_0x36a82d[0x1]['slice'](0x0,0x3)?(_0x36a82d[0x3]||_0x5e1f86['error'](_0x36a82d[0x0]),_0x36a82d[0x4]=+(_0x36a82d[0x4]?_0x36a82d[0x5]+(_0x36a82d[0x6]||0x1):0x2*('even'===_0x36a82d[0x3]||'odd'===_0x36a82d[0x3])),_0x36a82d[0x5]=+(_0x36a82d[0x7]+_0x36a82d[0x8]||'odd'===_0x36a82d[0x3])):_0x36a82d[0x3]&&_0x5e1f86['error'](_0x36a82d[0x0]),_0x36a82d;

},'PSEUDO':function(_0xfc0575){
var _0x4d51dc,_0x51f087=!_0xfc0575[0x6]&&_0xfc0575[0x2];
return _0x4c50e0['CHILD']['test'](_0xfc0575[0x0])?null:(_0xfc0575[0x3]?_0xfc0575[0x2]=_0xfc0575[0x4]||_0xfc0575[0x5]||'':_0x51f087&&_0x1c0217['test'](_0x51f087)&&(_0x4d51dc=_0x1fe5e9(_0x51f087,!0x0))&&(_0x4d51dc=_0x51f087['indexOf'](')',_0x51f087['length']-_0x4d51dc)-_0x51f087['length'])&&(_0xfc0575[0x0]=_0xfc0575[0x0]['slice'](0x0,_0x4d51dc),_0xfc0575[0x2]=_0x51f087['slice'](0x0,_0x4d51dc)),_0xfc0575['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x2adab4){
var _0x2ce97c=_0x2adab4['replace'](_0x5b718e,_0x218549)['toLowerCase']();
return'*'===_0x2adab4?function(){
return!0x0;

}:function(_0x562c3a){
return _0x562c3a['nodeName']&&_0x562c3a['nodeName']['toLowerCase']()===_0x2ce97c;

};

},'CLASS':function(_0x55fa0a){
var _0x2c8720=_0x4f7ea4[_0x55fa0a+'\x20'];
return _0x2c8720||(_0x2c8720=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x55fa0a+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x4f7ea4(_0x55fa0a,function(_0x21e134){
return _0x2c8720['test']('string'==typeof _0x21e134['className']&&_0x21e134['className']||'undefined'!=typeof _0x21e134['getAttribute']&&_0x21e134['getAttribute']('class')||'');

});

},'ATTR':function(_0x24d0b3,_0x86b873,_0x3757ec){
return function(_0x571c56){
return _0x571c56=_0x5e1f86['attr'](_0x571c56,_0x24d0b3),null==_0x571c56?'!='===_0x86b873:!_0x86b873||(_0x571c56+='','='===_0x86b873?_0x571c56===_0x3757ec:'!='===_0x86b873?_0x571c56!==_0x3757ec:'^='===_0x86b873?_0x3757ec&&0x0===_0x571c56['indexOf'](_0x3757ec):'*='===_0x86b873?_0x3757ec&&-0x1<_0x571c56['indexOf'](_0x3757ec):'$='===_0x86b873?_0x3757ec&&_0x571c56['slice'](-_0x3757ec['length'])===_0x3757ec:'~='===_0x86b873?-0x1<('\x20'+_0x571c56['replace'](_0x2332f9,'\x20')+'\x20')['indexOf'](_0x3757ec):'|='===_0x86b873&&(_0x571c56===_0x3757ec||_0x571c56['slice'](0x0,_0x3757ec['length']+0x1)===_0x3757ec+'-'));

};

},'CHILD':function(_0x227e83,_0x359969,_0xab1002,_0x356239,_0x11f051){
var _0x2ead86='nth'!==_0x227e83['slice'](0x0,0x3),_0x373c22='last'!==_0x227e83['slice'](-0x4),_0x3a91d2='of-type'===_0x359969;
return 0x1===_0x356239&&0x0===_0x11f051?function(_0x7efb27){
return!!_0x7efb27['parentNode'];

}:function(_0x34edb0,_0x30bc23,_0x57097d){
var _0x574ba8,_0x5849e1,_0x32b56c,_0x26d232,_0x34222e,_0x2da72a;
_0x30bc23=_0x2ead86!==_0x373c22?'nextSibling':'previousSibling';
var _0x527fd2=_0x34edb0['parentNode'],_0x2d644d=_0x3a91d2&&_0x34edb0['nodeName']['toLowerCase']();
_0x57097d=!_0x57097d&&!_0x3a91d2;
var _0x48b13e=!0x1;
if(_0x527fd2){
if(_0x2ead86){
for(;
_0x30bc23;
){
for(_0x26d232=_0x34edb0;
_0x26d232=_0x26d232[_0x30bc23];
)if(_0x3a91d2?_0x26d232['nodeName']['toLowerCase']()===_0x2d644d:0x1===_0x26d232['nodeType'])return!0x1;
_0x2da72a=_0x30bc23='only'===_0x227e83&&!_0x2da72a&&'nextSibling';

}return!0x0;

}if(_0x2da72a=[_0x373c22?_0x527fd2['firstChild']:_0x527fd2['lastChild']],_0x373c22&&_0x57097d){
_0x26d232=_0x527fd2,_0x32b56c=_0x26d232[_0x203e46]||(_0x26d232[_0x203e46]={

}),_0x5849e1=_0x32b56c[_0x26d232['uniqueID']]||(_0x32b56c[_0x26d232['uniqueID']]={

}),_0x574ba8=_0x5849e1[_0x227e83]||[],_0x48b13e=(_0x34222e=_0x574ba8[0x0]===_0x1ad006&&_0x574ba8[0x1])&&_0x574ba8[0x2];
for(_0x26d232=_0x34222e&&_0x527fd2['childNodes'][_0x34222e];
_0x26d232=++_0x34222e&&_0x26d232&&_0x26d232[_0x30bc23]||(_0x48b13e=_0x34222e=0x0)||_0x2da72a['pop']();
)if(0x1===_0x26d232['nodeType']&&++_0x48b13e&&_0x26d232===_0x34edb0){
_0x5849e1[_0x227e83]=[_0x1ad006,_0x34222e,_0x48b13e];
break;

}
}else{
if(_0x57097d&&(_0x26d232=_0x34edb0,_0x32b56c=_0x26d232[_0x203e46]||(_0x26d232[_0x203e46]={

}),_0x5849e1=_0x32b56c[_0x26d232['uniqueID']]||(_0x32b56c[_0x26d232['uniqueID']]={

}),_0x574ba8=_0x5849e1[_0x227e83]||[],_0x34222e=_0x574ba8[0x0]===_0x1ad006&&_0x574ba8[0x1],_0x48b13e=_0x34222e),!0x1===_0x48b13e){
for(;
(_0x26d232=++_0x34222e&&_0x26d232&&_0x26d232[_0x30bc23]||(_0x48b13e=_0x34222e=0x0)||_0x2da72a['pop']())&&(!(_0x3a91d2?_0x26d232['nodeName']['toLowerCase']()===_0x2d644d:0x1===_0x26d232['nodeType'])||!++_0x48b13e||!(_0x57097d&&(_0x32b56c=_0x26d232[_0x203e46]||(_0x26d232[_0x203e46]={

}),_0x5849e1=_0x32b56c[_0x26d232['uniqueID']]||(_0x32b56c[_0x26d232['uniqueID']]={

}),_0x5849e1[_0x227e83]=[_0x1ad006,_0x48b13e]),_0x26d232===_0x34edb0));
);

}
}return _0x48b13e-=_0x11f051,_0x48b13e===_0x356239||0x0===_0x48b13e%_0x356239&&0x0<=_0x48b13e/_0x356239;

}
};

},'PSEUDO':function(_0x21be34,_0x18697d){
var _0x542591,_0x4b3055=_0x3d6cb2['pseudos'][_0x21be34]||_0x3d6cb2['setFilters'][_0x21be34['toLowerCase']()]||_0x5e1f86['error']('unsupported\x20pseudo:\x20'+_0x21be34);
return _0x4b3055[_0x203e46]?_0x4b3055(_0x18697d):0x1<_0x4b3055['length']?(_0x542591=[_0x21be34,_0x21be34,'',_0x18697d],_0x3d6cb2['setFilters']['hasOwnProperty'](_0x21be34['toLowerCase']())?_0x281824(function(_0xea4ce3,_0x2f1ce9){
for(var _0x1afa5e,_0x4b59c4=_0x4b3055(_0xea4ce3,_0x18697d),_0x5565a3=_0x4b59c4['length'];
_0x5565a3--;
)_0x1afa5e=_0x543497(_0xea4ce3,_0x4b59c4[_0x5565a3]),_0xea4ce3[_0x1afa5e]=!(_0x2f1ce9[_0x1afa5e]=_0x4b59c4[_0x5565a3]);

}):function(_0x26425b){
return _0x4b3055(_0x26425b,0x0,_0x542591);

}):_0x4b3055;

}
},'pseudos':{
'not':_0x281824(function(_0x3cdd3e){
var _0x232a36=[],_0x15c931=[],_0x1272e5=_0x3559a7(_0x3cdd3e['replace'](_0x25c1fc,'$1'));
return _0x1272e5[_0x203e46]?_0x281824(function(_0x1e6d94,_0x458eac,_0x1a3aef,_0x51f4e4){
var _0x26168c;
_0x1a3aef=_0x1272e5(_0x1e6d94,null,_0x51f4e4,[]);
for(_0x51f4e4=_0x1e6d94['length'];
_0x51f4e4--;
)(_0x26168c=_0x1a3aef[_0x51f4e4])&&(_0x1e6d94[_0x51f4e4]=!(_0x458eac[_0x51f4e4]=_0x26168c));

}):function(_0xcebd72,_0x3d95c5,_0x2191d8){
return _0x232a36[0x0]=_0xcebd72,_0x1272e5(_0x232a36,null,_0x2191d8,_0x15c931),_0x232a36[0x0]=null,!_0x15c931['pop']();

};

}),'has':_0x281824(function(_0x1c9669){
return function(_0x10e934){
return 0x0<_0x5e1f86(_0x1c9669,_0x10e934)['length'];

};

}),'contains':_0x281824(function(_0x2c1f12){
return _0x2c1f12=_0x2c1f12['replace'](_0x5b718e,_0x218549),function(_0x3565e7){
return-0x1<(_0x3565e7['textContent']||_0x3565e7['innerText']||_0x3bac63(_0x3565e7))['indexOf'](_0x2c1f12);

};

}),'lang':_0x281824(function(_0x2fc4ab){
return _0x452694['test'](_0x2fc4ab||'')||_0x5e1f86['error']('unsupported\x20lang:\x20'+_0x2fc4ab),_0x2fc4ab=_0x2fc4ab['replace'](_0x5b718e,_0x218549)['toLowerCase'](),function(_0x4c7557){
var _0x3d1d49;
do if(_0x3d1d49=_0x2c0419?_0x4c7557['lang']:_0x4c7557['getAttribute']('xml:lang')||_0x4c7557['getAttribute']('lang'))return _0x3d1d49=_0x3d1d49['toLowerCase'](),_0x3d1d49===_0x2fc4ab||0x0===_0x3d1d49['indexOf'](_0x2fc4ab+'-');
while((_0x4c7557=_0x4c7557['parentNode'])&&0x1===_0x4c7557['nodeType']);
return!0x1;

};

}),'target':function(_0x4a84d4){
var _0x466a94=_0x1a9b29['location']&&_0x1a9b29['location']['hash'];
return _0x466a94&&_0x466a94['slice'](0x1)===_0x4a84d4['id'];

},'root':function(_0x541e26){
return _0x541e26===_0x37a2fb;

},'focus':function(_0x2c5b64){
return _0x2c5b64===_0x4275ce['activeElement']&&(!_0x4275ce['hasFocus']||_0x4275ce['hasFocus']())&&!(!_0x2c5b64['type']&&!_0x2c5b64['href']&&!~_0x2c5b64['tabIndex']);

},'enabled':_0x81a3f4(!0x1),'disabled':_0x81a3f4(!0x0),'checked':function(_0x35d27f){
var _0x259508=_0x35d27f['nodeName']['toLowerCase']();
return'input'===_0x259508&&!!_0x35d27f['checked']||'option'===_0x259508&&!!_0x35d27f['selected'];

},'selected':function(_0x19d699){
return _0x19d699['parentNode']&&_0x19d699['parentNode']['selectedIndex'],!0x0===_0x19d699['selected'];

},'empty':function(_0x4a118a){
for(_0x4a118a=_0x4a118a['firstChild'];
_0x4a118a;
_0x4a118a=_0x4a118a['nextSibling'])if(0x6>_0x4a118a['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x1129b4){
return!_0x3d6cb2['pseudos']['empty'](_0x1129b4);

},'header':function(_0x33a515){
return _0xc4ce54['test'](_0x33a515['nodeName']);

},'input':function(_0x5d3fc9){
return _0x413379['test'](_0x5d3fc9['nodeName']);

},'button':function(_0x4479be){
var _0x5558d4=_0x4479be['nodeName']['toLowerCase']();
return'input'===_0x5558d4&&'button'===_0x4479be['type']||'button'===_0x5558d4;

},'text':function(_0x2bfc50){
var _0x1f9579;
return'input'===_0x2bfc50['nodeName']['toLowerCase']()&&'text'===_0x2bfc50['type']&&(null==(_0x1f9579=_0x2bfc50['getAttribute']('type'))||'text'===_0x1f9579['toLowerCase']());

},'first':_0x5534f5(function(){
return[0x0];

}),'last':_0x5534f5(function(_0x5617a7,_0x5d2816){
return[_0x5d2816-0x1];

}),'eq':_0x5534f5(function(_0x17f84a,_0x9635d9,_0x171237){
return[0x0>_0x171237?_0x171237+_0x9635d9:_0x171237];

}),'even':_0x5534f5(function(_0x19c54e,_0x3d41cc){
for(var _0x277ecf=0x0;
_0x277ecf<_0x3d41cc;
_0x277ecf+=0x2)_0x19c54e['push'](_0x277ecf);
return _0x19c54e;

}),'odd':_0x5534f5(function(_0x1d7ce1,_0x599988){
for(var _0x495d2a=0x1;
_0x495d2a<_0x599988;
_0x495d2a+=0x2)_0x1d7ce1['push'](_0x495d2a);
return _0x1d7ce1;

}),'lt':_0x5534f5(function(_0x5db25e,_0x5402dc,_0x38e17b){
for(_0x5402dc=0x0>_0x38e17b?_0x38e17b+_0x5402dc:_0x38e17b;
0x0<=--_0x5402dc;
)_0x5db25e['push'](_0x5402dc);
return _0x5db25e;

}),'gt':_0x5534f5(function(_0x3674a1,_0x5ab353,_0x48b14f){
for(_0x48b14f=0x0>_0x48b14f?_0x48b14f+_0x5ab353:_0x48b14f;
++_0x48b14f<_0x5ab353;
)_0x3674a1['push'](_0x48b14f);
return _0x3674a1;

})
}
},_0x3d6cb2['pseudos']['nth']=_0x3d6cb2['pseudos']['eq'];
for(_0x20d767 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x3d6cb2['pseudos'][_0x20d767]=_0x2a642c(_0x20d767);
for(_0x20d767 in{
'submit':!0x0,'reset':!0x0
})_0x3d6cb2['pseudos'][_0x20d767]=_0x43ae1e(_0x20d767);
_0x353307['prototype']=_0x3d6cb2['filters']=_0x3d6cb2['pseudos'],_0x3d6cb2['setFilters']=new _0x353307(),_0x1fe5e9=_0x5e1f86['tokenize']=function(_0xf77ac1,_0x3e3c9a){
var _0x57e6d6,_0x4c55a3,_0xd6671f,_0x9f1c9f,_0x1668b5,_0x2ab986,_0x2893d4;
if(_0x1668b5=_0x10b026[_0xf77ac1+'\x20'])return _0x3e3c9a?0x0:_0x1668b5['slice'](0x0);
_0x1668b5=_0xf77ac1,_0x2ab986=[];
for(_0x2893d4=_0x3d6cb2['preFilter'];
_0x1668b5;
){
_0x57e6d6&&!(_0x4c55a3=_0x4765d6['exec'](_0x1668b5))||(_0x4c55a3&&(_0x1668b5=_0x1668b5['slice'](_0x4c55a3[0x0]['length'])||_0x1668b5),_0x2ab986['push'](_0xd6671f=[])),_0x57e6d6=!0x1,(_0x4c55a3=_0x1deb41['exec'](_0x1668b5))&&(_0x57e6d6=_0x4c55a3['shift'](),_0xd6671f['push']({
'value':_0x57e6d6,'type':_0x4c55a3[0x0]['replace'](_0x25c1fc,'\x20')
}),_0x1668b5=_0x1668b5['slice'](_0x57e6d6['length']));
for(_0x9f1c9f in _0x3d6cb2['filter'])!(_0x4c55a3=_0x4c50e0[_0x9f1c9f]['exec'](_0x1668b5))||_0x2893d4[_0x9f1c9f]&&!(_0x4c55a3=_0x2893d4[_0x9f1c9f](_0x4c55a3))||(_0x57e6d6=_0x4c55a3['shift'](),_0xd6671f['push']({
'value':_0x57e6d6,'type':_0x9f1c9f,'matches':_0x4c55a3
}),_0x1668b5=_0x1668b5['slice'](_0x57e6d6['length']));
if(!_0x57e6d6)break;

}return _0x3e3c9a?_0x1668b5['length']:_0x1668b5?_0x5e1f86['error'](_0xf77ac1):_0x10b026(_0xf77ac1,_0x2ab986)['slice'](0x0);

},_0x16fbb7=(_0x3559a7=_0x5e1f86['compile']=function(_0x291293,_0x3a851d){
var _0x4cf77d,_0x119f5a=[],_0x5f55cd=[],_0x387c3e=_0x19476d[_0x291293+'\x20'];
if(!_0x387c3e){
_0x3a851d||(_0x3a851d=_0x1fe5e9(_0x291293));
for(_0x4cf77d=_0x3a851d['length'];
_0x4cf77d--;
)_0x387c3e=_0x338064(_0x3a851d[_0x4cf77d]),_0x387c3e[_0x203e46]?_0x119f5a['push'](_0x387c3e):_0x5f55cd['push'](_0x387c3e);
_0x4cf77d=_0x19476d;
var _0x511926=0x0<_0x119f5a['length'],_0x1ad416=0x0<_0x5f55cd['length'],_0x387c3e=function(_0x265a21,_0x453fd6,_0x518a24,_0x5519ec,_0x340186){
var _0x4e90d5,_0x13b866,_0x101e2b,_0x1e1a5d=0x0,_0x1e256d='0',_0x5f5dcc=_0x265a21&&[],_0x5a4736=[],_0x1b96cb=_0x4cefe9,_0x2640e5=_0x265a21||_0x1ad416&&_0x3d6cb2['find']['TAG']('*',_0x340186),_0x52a5d4=_0x1ad006+=null==_0x1b96cb?0x1:Math['random']()||0.1,_0x51a4bc=_0x2640e5['length'];
for(_0x340186&&(_0x4cefe9=_0x453fd6===_0x4275ce||_0x453fd6||_0x340186);
_0x1e256d!==_0x51a4bc&&null!=(_0x4e90d5=_0x2640e5[_0x1e256d]);
_0x1e256d++){
if(_0x1ad416&&_0x4e90d5){
_0x13b866=0x0;
for(_0x453fd6||_0x4e90d5['ownerDocument']===_0x4275ce||(_0x58817d(_0x4e90d5),_0x518a24=!_0x2c0419);
_0x101e2b=_0x5f55cd[_0x13b866++];
)if(_0x101e2b(_0x4e90d5,_0x453fd6||_0x4275ce,_0x518a24)){
_0x5519ec['push'](_0x4e90d5);
break;

}_0x340186&&(_0x1ad006=_0x52a5d4);

}_0x511926&&((_0x4e90d5=!_0x101e2b&&_0x4e90d5)&&_0x1e1a5d--,_0x265a21&&_0x5f5dcc['push'](_0x4e90d5));

}if(_0x1e1a5d+=_0x1e256d,_0x511926&&_0x1e256d!==_0x1e1a5d){
for(_0x13b866=0x0;
_0x101e2b=_0x119f5a[_0x13b866++];
)_0x101e2b(_0x5f5dcc,_0x5a4736,_0x453fd6,_0x518a24);
if(_0x265a21){
if(0x0<_0x1e1a5d){
for(;
_0x1e256d--;
)_0x5f5dcc[_0x1e256d]||_0x5a4736[_0x1e256d]||(_0x5a4736[_0x1e256d]=_0x1933ef['call'](_0x5519ec));

}_0x5a4736=_0xea433b(_0x5a4736);

}_0x18ea67['apply'](_0x5519ec,_0x5a4736),_0x340186&&!_0x265a21&&0x0<_0x5a4736['length']&&0x1<_0x1e1a5d+_0x119f5a['length']&&_0x5e1f86['uniqueSort'](_0x5519ec);

}return _0x340186&&(_0x1ad006=_0x52a5d4,_0x4cefe9=_0x1b96cb),_0x5f5dcc;

},_0x387c3e=_0x511926?_0x281824(_0x387c3e):_0x387c3e,_0x387c3e=_0x4cf77d(_0x291293,_0x387c3e);
_0x387c3e['selector']=_0x291293;

}return _0x387c3e;

},_0x2ac1a9=_0x5e1f86['select']=function(_0x45941a,_0x3a0ab2,_0x289139,_0x253feb){
var _0x5cb394,_0x21e157,_0x37d572,_0x53efe1,_0x48af1d,_0x248b61='function'==typeof _0x45941a&&_0x45941a,_0x5c1c3e=!_0x253feb&&_0x1fe5e9(_0x45941a=_0x248b61['selector']||_0x45941a);
if(_0x289139=_0x289139||[],0x1===_0x5c1c3e['length']){
if(_0x21e157=_0x5c1c3e[0x0]=_0x5c1c3e[0x0]['slice'](0x0),0x2<_0x21e157['length']&&'ID'===(_0x37d572=_0x21e157[0x0])['type']&&0x9===_0x3a0ab2['nodeType']&&_0x2c0419&&_0x3d6cb2['relative'][_0x21e157[0x1]['type']]){
if(_0x3a0ab2=(_0x3d6cb2['find']['ID'](_0x37d572['matches'][0x0]['replace'](_0x5b718e,_0x218549),_0x3a0ab2)||[])[0x0],!_0x3a0ab2)return _0x289139;
_0x248b61&&(_0x3a0ab2=_0x3a0ab2['parentNode']),_0x45941a=_0x45941a['slice'](_0x21e157['shift']()['value']['length']);

}for(_0x5cb394=_0x4c50e0['needsContext']['test'](_0x45941a)?0x0:_0x21e157['length'];
_0x5cb394--&&!(_0x37d572=_0x21e157[_0x5cb394],_0x3d6cb2['relative'][_0x53efe1=_0x37d572['type']]);
)if((_0x48af1d=_0x3d6cb2['find'][_0x53efe1])&&(_0x253feb=_0x48af1d(_0x37d572['matches'][0x0]['replace'](_0x5b718e,_0x218549),_0x34995e['test'](_0x21e157[0x0]['type'])&&_0xb0e58f(_0x3a0ab2['parentNode'])||_0x3a0ab2))){
if(_0x21e157['splice'](_0x5cb394,0x1),_0x45941a=_0x253feb['length']&&_0x4be880(_0x21e157),!_0x45941a)return _0x18ea67['apply'](_0x289139,_0x253feb),_0x289139;
break;

}
}return(_0x248b61||_0x3559a7(_0x45941a,_0x5c1c3e))(_0x253feb,_0x3a0ab2,!_0x2c0419,_0x289139,!_0x3a0ab2||_0x34995e['test'](_0x45941a)&&_0xb0e58f(_0x3a0ab2['parentNode'])||_0x3a0ab2),_0x289139;

},_0x1f0ea3['sortStable']=_0x203e46['split']('')['sort'](_0x52c131)['join']('')===_0x203e46,_0x1f0ea3['detectDuplicates']=!!_0x1826ea,_0x58817d(),_0x1f0ea3['sortDetached']=_0x2d87cd(function(_0x4876e8){
return 0x1&_0x4876e8['compareDocumentPosition'](_0x4275ce['createElement']('fieldset'));

}),_0x2d87cd(function(_0x28b00a){
return _0x28b00a['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x28b00a['firstChild']['getAttribute']('href');

})||_0xb0451('type|href|height|width',function(_0x32f5ec,_0xcd4af9,_0x6b61ee){
if(!_0x6b61ee)return _0x32f5ec['getAttribute'](_0xcd4af9,'type'===_0xcd4af9['toLowerCase']()?0x1:0x2);

}),_0x1f0ea3['attributes']&&_0x2d87cd(function(_0x507dc2){
return _0x507dc2['innerHTML']='<input/>',_0x507dc2['firstChild']['setAttribute']('value',''),''===_0x507dc2['firstChild']['getAttribute']('value');

})||_0xb0451('value',function(_0x48376e,_0x2efb85,_0x191198){
if(!_0x191198&&'input'===_0x48376e['nodeName']['toLowerCase']())return _0x48376e['defaultValue'];

}),_0x2d87cd(function(_0x29df31){
return null==_0x29df31['getAttribute']('disabled');

})||_0xb0451('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x25e306,_0x458a98,_0x1bd471){
var _0x30e5ff;
if(!_0x1bd471)return!0x0===_0x25e306[_0x458a98]?_0x458a98['toLowerCase']():(_0x30e5ff=_0x25e306['getAttributeNode'](_0x458a98))&&_0x30e5ff['specified']?_0x30e5ff['value']:null;

}),_0x5e1f86),_0x1ad812['find']=_0x16fbb7,_0x1ad812['expr']=_0x16fbb7['selectors'],_0x1ad812['expr'][':']=_0x1ad812['expr']['pseudos'],_0x1ad812['uniqueSort']=_0x1ad812['unique']=_0x16fbb7['uniqueSort'],_0x1ad812['text']=_0x16fbb7['getText'],_0x1ad812['isXMLDoc']=_0x16fbb7['isXML'],_0x1ad812['contains']=_0x16fbb7['contains'],_0x1ad812['escapeSelector']=_0x16fbb7['escape'];
var _0x4abb70=function(_0x13857e,_0x24bfa8,_0x4159aa){
for(var _0x21e27d=[],_0x4c3032=void 0x0!==_0x4159aa;
(_0x13857e=_0x13857e[_0x24bfa8])&&0x9!==_0x13857e['nodeType'];
)if(0x1===_0x13857e['nodeType']){
if(_0x4c3032&&_0x1ad812(_0x13857e)['is'](_0x4159aa))break;
_0x21e27d['push'](_0x13857e);

}return _0x21e27d;

},_0x135a17=function(_0x1ce910,_0x53712f){
for(var _0x21f285=[];
_0x1ce910;
_0x1ce910=_0x1ce910['nextSibling'])0x1===_0x1ce910['nodeType']&&_0x1ce910!==_0x53712f&&_0x21f285['push'](_0x1ce910);
return _0x21f285;

},_0x45f697=_0x1ad812['expr']['match']['needsContext'],_0x500381=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x1d9677=/^.[^:#\[\.,]*$/;
_0x1ad812['filter']=function(_0x4222ea,_0x526eb1,_0x52d519){
var _0x1830ec=_0x526eb1[0x0];
return _0x52d519&&(_0x4222ea=':not('+_0x4222ea+')'),0x1===_0x526eb1['length']&&0x1===_0x1830ec['nodeType']?_0x1ad812['find']['matchesSelector'](_0x1830ec,_0x4222ea)?[_0x1830ec]:[]:_0x1ad812['find']['matches'](_0x4222ea,_0x1ad812['grep'](_0x526eb1,function(_0xe456a4){
return 0x1===_0xe456a4['nodeType'];

}));

},_0x1ad812['fn']['extend']({
'find':function(_0x266735){
var _0xb1a154,_0x235375,_0x548b0e=this['length'],_0x29e462=this;
if('string'!=typeof _0x266735)return this['pushStack'](_0x1ad812(_0x266735)['filter'](function(){
for(_0xb1a154=0x0;
_0xb1a154<_0x548b0e;
_0xb1a154++)if(_0x1ad812['contains'](_0x29e462[_0xb1a154],this))return!0x0;

}));
_0x235375=this['pushStack']([]);
for(_0xb1a154=0x0;
_0xb1a154<_0x548b0e;
_0xb1a154++)_0x1ad812['find'](_0x266735,_0x29e462[_0xb1a154],_0x235375);
return 0x1<_0x548b0e?_0x1ad812['uniqueSort'](_0x235375):_0x235375;

},'filter':function(_0x390439){
return this['pushStack'](_0x3a88f1(this,_0x390439||[],!0x1));

},'not':function(_0x337af4){
return this['pushStack'](_0x3a88f1(this,_0x337af4||[],!0x0));

},'is':function(_0x1ae275){
return!!_0x3a88f1(this,'string'==typeof _0x1ae275&&_0x45f697['test'](_0x1ae275)?_0x1ad812(_0x1ae275):_0x1ae275||[],!0x1)['length'];

}
});
var _0x26e0ce,_0x36d427=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x1ad812['fn']['init']=function(_0x687104,_0x227726,_0x56a387){
var _0x52364c,_0x31e51a;
if(!_0x687104)return this;
if(_0x56a387=_0x56a387||_0x26e0ce,'string'==typeof _0x687104){
if(_0x52364c='<'===_0x687104[0x0]&&'>'===_0x687104[_0x687104['length']-0x1]&&0x3<=_0x687104['length']?[null,_0x687104,null]:_0x36d427['exec'](_0x687104),!_0x52364c||!_0x52364c[0x1]&&_0x227726)return!_0x227726||_0x227726['jquery']?(_0x227726||_0x56a387)['find'](_0x687104):this['constructor'](_0x227726)['find'](_0x687104);
if(_0x52364c[0x1]){
if(_0x227726=_0x227726 instanceof _0x1ad812?_0x227726[0x0]:_0x227726,_0x1ad812['merge'](this,_0x1ad812['parseHTML'](_0x52364c[0x1],_0x227726&&_0x227726['nodeType']?_0x227726['ownerDocument']||_0x227726:_0x15617c,!0x0)),_0x500381['test'](_0x52364c[0x1])&&_0x1ad812['isPlainObject'](_0x227726)){
for(_0x52364c in _0x227726)_0x1ad812['isFunction'](this[_0x52364c])?this[_0x52364c](_0x227726[_0x52364c]):this['attr'](_0x52364c,_0x227726[_0x52364c]);

}return this;

}return _0x31e51a=_0x15617c['getElementById'](_0x52364c[0x2]),_0x31e51a&&(this[0x0]=_0x31e51a,this['length']=0x1),this;

}return _0x687104['nodeType']?(this[0x0]=_0x687104,this['length']=0x1,this):_0x1ad812['isFunction'](_0x687104)?void 0x0!==_0x56a387['ready']?_0x56a387['ready'](_0x687104):_0x687104(_0x1ad812):_0x1ad812['makeArray'](_0x687104,this);

})['prototype']=_0x1ad812['fn'],_0x26e0ce=_0x1ad812(_0x15617c);
var _0x9a636f=/^(?:parents|prev(?:Until|All))/,_0x102e72={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x1ad812['fn']['extend']({
'has':function(_0x504bb7){
var _0x29c19e=_0x1ad812(_0x504bb7,this),_0x516726=_0x29c19e['length'];
return this['filter'](function(){
for(var _0x458d85=0x0;
_0x458d85<_0x516726;
_0x458d85++)if(_0x1ad812['contains'](this,_0x29c19e[_0x458d85]))return!0x0;

});

},'closest':function(_0x252502,_0x1e6c79){
var _0x1f808e,_0x321cf5=0x0,_0x41fed7=this['length'],_0x153c7b=[],_0xede47a='string'!=typeof _0x252502&&_0x1ad812(_0x252502);
if(!_0x45f697['test'](_0x252502)){
for(;
_0x321cf5<_0x41fed7;
_0x321cf5++)for(_0x1f808e=this[_0x321cf5];
_0x1f808e&&_0x1f808e!==_0x1e6c79;
_0x1f808e=_0x1f808e['parentNode'])if(0xb>_0x1f808e['nodeType']&&(_0xede47a?-0x1<_0xede47a['index'](_0x1f808e):0x1===_0x1f808e['nodeType']&&_0x1ad812['find']['matchesSelector'](_0x1f808e,_0x252502))){
_0x153c7b['push'](_0x1f808e);
break;

}
}return this['pushStack'](0x1<_0x153c7b['length']?_0x1ad812['uniqueSort'](_0x153c7b):_0x153c7b);

},'index':function(_0x314e89){
return _0x314e89?'string'==typeof _0x314e89?_0x45e9b0['call'](_0x1ad812(_0x314e89),this[0x0]):_0x45e9b0['call'](this,_0x314e89['jquery']?_0x314e89[0x0]:_0x314e89):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x18f887,_0x1cfea3){
return this['pushStack'](_0x1ad812['uniqueSort'](_0x1ad812['merge'](this['get'](),_0x1ad812(_0x18f887,_0x1cfea3))));

},'addBack':function(_0x40ca00){
return this['add'](null==_0x40ca00?this['prevObject']:this['prevObject']['filter'](_0x40ca00));

}
}),_0x1ad812['each']({
'parent':function(_0x14c819){
return(_0x14c819=_0x14c819['parentNode'])&&0xb!==_0x14c819['nodeType']?_0x14c819:null;

},'parents':function(_0x5c2604){
return _0x4abb70(_0x5c2604,'parentNode');

},'parentsUntil':function(_0x36c3f1,_0x56f0e3,_0xd3fac5){
return _0x4abb70(_0x36c3f1,'parentNode',_0xd3fac5);

},'next':function(_0x583931){
return _0x443ce5(_0x583931,'nextSibling');

},'prev':function(_0x26c3e0){
return _0x443ce5(_0x26c3e0,'previousSibling');

},'nextAll':function(_0x4171ad){
return _0x4abb70(_0x4171ad,'nextSibling');

},'prevAll':function(_0x305173){
return _0x4abb70(_0x305173,'previousSibling');

},'nextUntil':function(_0x3388aa,_0x281007,_0x2f225a){
return _0x4abb70(_0x3388aa,'nextSibling',_0x2f225a);

},'prevUntil':function(_0x4710fa,_0x8eb0df,_0x3e8e99){
return _0x4abb70(_0x4710fa,'previousSibling',_0x3e8e99);

},'siblings':function(_0x4e434a){
return _0x135a17((_0x4e434a['parentNode']||{

})['firstChild'],_0x4e434a);

},'children':function(_0x569a46){
return _0x135a17(_0x569a46['firstChild']);

},'contents':function(_0x5d5815){
return _0x598fbf(_0x5d5815,'iframe')?_0x5d5815['contentDocument']:(_0x598fbf(_0x5d5815,'template')&&(_0x5d5815=_0x5d5815['content']||_0x5d5815),_0x1ad812['merge']([],_0x5d5815['childNodes']));

}
},function(_0x2dd600,_0x40a672){
_0x1ad812['fn'][_0x2dd600]=function(_0x5448b1,_0x442333){
var _0x4e7903=_0x1ad812['map'](this,_0x40a672,_0x5448b1);
return'Until'!==_0x2dd600['slice'](-0x5)&&(_0x442333=_0x5448b1),_0x442333&&'string'==typeof _0x442333&&(_0x4e7903=_0x1ad812['filter'](_0x442333,_0x4e7903)),0x1<this['length']&&(_0x102e72[_0x2dd600]||_0x1ad812['uniqueSort'](_0x4e7903),_0x9a636f['test'](_0x2dd600)&&_0x4e7903['reverse']()),this['pushStack'](_0x4e7903);

};

});
var _0x2625bc=/[^\x20\t\r\n\f]+/g;
_0x1ad812['Callbacks']=function(_0x5f516f){
var _0x4a9037;
if('string'==typeof _0x5f516f){
var _0xad9d31={

};
_0x4a9037=(_0x1ad812['each'](_0x5f516f['match'](_0x2625bc)||[],function(_0x3375c0,_0x4e0e47){
_0xad9d31[_0x4e0e47]=!0x0;

}),_0xad9d31);

}else _0x4a9037=_0x1ad812['extend']({

},_0x5f516f);
_0x5f516f=_0x4a9037;
var _0x2ae890,_0x4b0117,_0x4a744f,_0x1def5e,_0x491823=[],_0x1b953e=[],_0x62faf9=-0x1,_0x49f9ab=function(){
_0x1def5e=_0x1def5e||_0x5f516f['once'];
for(_0x4a744f=_0x2ae890=!0x0;
_0x1b953e['length'];
_0x62faf9=-0x1)for(_0x4b0117=_0x1b953e['shift']();
++_0x62faf9<_0x491823['length'];
)!0x1===_0x491823[_0x62faf9]['apply'](_0x4b0117[0x0],_0x4b0117[0x1])&&_0x5f516f['stopOnFalse']&&(_0x62faf9=_0x491823['length'],_0x4b0117=!0x1);
_0x5f516f['memory']||(_0x4b0117=!0x1),_0x2ae890=!0x1,_0x1def5e&&(_0x491823=_0x4b0117?[]:'');

},_0x24202e={
'add':function(){
return _0x491823&&(_0x4b0117&&!_0x2ae890&&(_0x62faf9=_0x491823['length']-0x1,_0x1b953e['push'](_0x4b0117)),function _0x43b7c8(_0x5a047b){
_0x1ad812['each'](_0x5a047b,function(_0x2aa037,_0x46806c){
_0x1ad812['isFunction'](_0x46806c)?_0x5f516f['unique']&&_0x24202e['has'](_0x46806c)||_0x491823['push'](_0x46806c):_0x46806c&&_0x46806c['length']&&'string'!==_0x1ad812['type'](_0x46806c)&&_0x43b7c8(_0x46806c);

});

}(arguments),_0x4b0117&&!_0x2ae890&&_0x49f9ab()),this;

},'remove':function(){
return _0x1ad812['each'](arguments,function(_0x13a282,_0x432011){
for(var _0x5bcf38;
-0x1<(_0x5bcf38=_0x1ad812['inArray'](_0x432011,_0x491823,_0x5bcf38));
)_0x491823['splice'](_0x5bcf38,0x1),_0x5bcf38<=_0x62faf9&&_0x62faf9--;

}),this;

},'has':function(_0x579f4a){
return _0x579f4a?-0x1<_0x1ad812['inArray'](_0x579f4a,_0x491823):0x0<_0x491823['length'];

},'empty':function(){
return _0x491823&&(_0x491823=[]),this;

},'disable':function(){
return _0x1def5e=_0x1b953e=[],_0x491823=_0x4b0117='',this;

},'disabled':function(){
return!_0x491823;

},'lock':function(){
return _0x1def5e=_0x1b953e=[],_0x4b0117||_0x2ae890||(_0x491823=_0x4b0117=''),this;

},'locked':function(){
return!!_0x1def5e;

},'fireWith':function(_0x54033c,_0x2b7780){
return _0x1def5e||(_0x2b7780=_0x2b7780||[],_0x2b7780=[_0x54033c,_0x2b7780['slice']?_0x2b7780['slice']():_0x2b7780],_0x1b953e['push'](_0x2b7780),_0x2ae890||_0x49f9ab()),this;

},'fire':function(){
return _0x24202e['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x4a744f;

}
};
return _0x24202e;

},_0x1ad812['extend']({
'Deferred':function(_0x15ad0a){
var _0x5bea67=[['notify','progress',_0x1ad812['Callbacks']('memory'),_0x1ad812['Callbacks']('memory'),0x2],['resolve','done',_0x1ad812['Callbacks']('once\x20memory'),_0x1ad812['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x1ad812['Callbacks']('once\x20memory'),_0x1ad812['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2026ef='pending',_0xe348d4={
'state':function(){
return _0x2026ef;

},'always':function(){
return _0x41efbd['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4cc8fa){
return _0xe348d4['then'](null,_0x4cc8fa);

},'pipe':function(){
var _0x7fe3ba=arguments;
return _0x1ad812['Deferred'](function(_0xa4622b){
_0x1ad812['each'](_0x5bea67,function(_0x47306b,_0x1f1080){
var _0x172c95=_0x1ad812['isFunction'](_0x7fe3ba[_0x1f1080[0x4]])&&_0x7fe3ba[_0x1f1080[0x4]];
_0x41efbd[_0x1f1080[0x1]](function(){
var _0x295181=_0x172c95&&_0x172c95['apply'](this,arguments);
_0x295181&&_0x1ad812['isFunction'](_0x295181['promise'])?_0x295181['promise']()['progress'](_0xa4622b['notify'])['done'](_0xa4622b['resolve'])['fail'](_0xa4622b['reject']):_0xa4622b[_0x1f1080[0x0]+'With'](this,_0x172c95?[_0x295181]:arguments);

});

}),_0x7fe3ba=null;

})['promise']();

},'then':function(_0x176aa3,_0x2c3b55,_0x284141){
function _0x2d9c0b(_0x39fa80,_0x2392b9,_0x2022f6,_0x4a4a1b){
return function(){
var _0x36a6d6=this,_0x4bac39=arguments,_0x2d653c=function(){
var _0x20dd4c,_0x18e481;
if(!(_0x39fa80<_0xa7c84d)){
if(_0x20dd4c=_0x2022f6['apply'](_0x36a6d6,_0x4bac39),_0x20dd4c===_0x2392b9['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x18e481=_0x20dd4c&&('object'==typeof _0x20dd4c||'function'==typeof _0x20dd4c)&&_0x20dd4c['then'],_0x1ad812['isFunction'](_0x18e481)?_0x4a4a1b?_0x18e481['call'](_0x20dd4c,_0x2d9c0b(_0xa7c84d,_0x2392b9,_0x1aa4b8,_0x4a4a1b),_0x2d9c0b(_0xa7c84d,_0x2392b9,_0x3b655d,_0x4a4a1b)):(_0xa7c84d++,_0x18e481['call'](_0x20dd4c,_0x2d9c0b(_0xa7c84d,_0x2392b9,_0x1aa4b8,_0x4a4a1b),_0x2d9c0b(_0xa7c84d,_0x2392b9,_0x3b655d,_0x4a4a1b),_0x2d9c0b(_0xa7c84d,_0x2392b9,_0x1aa4b8,_0x2392b9['notifyWith']))):(_0x2022f6!==_0x1aa4b8&&(_0x36a6d6=void 0x0,_0x4bac39=[_0x20dd4c]),(_0x4a4a1b||_0x2392b9['resolveWith'])(_0x36a6d6,_0x4bac39));

}
},_0x53f209=_0x4a4a1b?_0x2d653c:function(){
try{
_0x2d653c();

}catch(_0x55db52){
_0x1ad812['Deferred']['exceptionHook']&&_0x1ad812['Deferred']['exceptionHook'](_0x55db52,_0x53f209['stackTrace']),_0x39fa80+0x1>=_0xa7c84d&&(_0x2022f6!==_0x3b655d&&(_0x36a6d6=void 0x0,_0x4bac39=[_0x55db52]),_0x2392b9['rejectWith'](_0x36a6d6,_0x4bac39));

}
};
_0x39fa80?_0x53f209():(_0x1ad812['Deferred']['getStackHook']&&(_0x53f209['stackTrace']=_0x1ad812['Deferred']['getStackHook']()),_0x1105ce['setTimeout'](_0x53f209));

};

}var _0xa7c84d=0x0;
return _0x1ad812['Deferred'](function(_0x586b9f){
_0x5bea67[0x0][0x3]['add'](_0x2d9c0b(0x0,_0x586b9f,_0x1ad812['isFunction'](_0x284141)?_0x284141:_0x1aa4b8,_0x586b9f['notifyWith'])),_0x5bea67[0x1][0x3]['add'](_0x2d9c0b(0x0,_0x586b9f,_0x1ad812['isFunction'](_0x176aa3)?_0x176aa3:_0x1aa4b8)),_0x5bea67[0x2][0x3]['add'](_0x2d9c0b(0x0,_0x586b9f,_0x1ad812['isFunction'](_0x2c3b55)?_0x2c3b55:_0x3b655d));

})['promise']();

},'promise':function(_0xdceb5){
return null!=_0xdceb5?_0x1ad812['extend'](_0xdceb5,_0xe348d4):_0xe348d4;

}
},_0x41efbd={

};
return _0x1ad812['each'](_0x5bea67,function(_0x520273,_0x7d2600){
var _0x14d48b=_0x7d2600[0x2],_0x18cfac=_0x7d2600[0x5];
_0xe348d4[_0x7d2600[0x1]]=_0x14d48b['add'],_0x18cfac&&_0x14d48b['add'](function(){
_0x2026ef=_0x18cfac;

},_0x5bea67[0x3-_0x520273][0x2]['disable'],_0x5bea67[0x0][0x2]['lock']),_0x14d48b['add'](_0x7d2600[0x3]['fire']),_0x41efbd[_0x7d2600[0x0]]=function(){
return _0x41efbd[_0x7d2600[0x0]+'With'](this===_0x41efbd?void 0x0:this,arguments),this;

},_0x41efbd[_0x7d2600[0x0]+'With']=_0x14d48b['fireWith'];

}),_0xe348d4['promise'](_0x41efbd),_0x15ad0a&&_0x15ad0a['call'](_0x41efbd,_0x41efbd),_0x41efbd;

},'when':function(_0xb0e00d){
var _0x16317a=arguments['length'],_0x3ff278=_0x16317a,_0x636c96=Array(_0x3ff278),_0x3c61da=_0x3b4fec['call'](arguments),_0x4e9715=_0x1ad812['Deferred'](),_0x26b585=function(_0x22c114){
return function(_0x1bcf7a){
_0x636c96[_0x22c114]=this,_0x3c61da[_0x22c114]=0x1<arguments['length']?_0x3b4fec['call'](arguments):_0x1bcf7a,--_0x16317a||_0x4e9715['resolveWith'](_0x636c96,_0x3c61da);

};

};
if(0x1>=_0x16317a&&(_0x35c134(_0xb0e00d,_0x4e9715['done'](_0x26b585(_0x3ff278))['resolve'],_0x4e9715['reject'],!_0x16317a),'pending'===_0x4e9715['state']()||_0x1ad812['isFunction'](_0x3c61da[_0x3ff278]&&_0x3c61da[_0x3ff278]['then'])))return _0x4e9715['then']();
for(;
_0x3ff278--;
)_0x35c134(_0x3c61da[_0x3ff278],_0x26b585(_0x3ff278),_0x4e9715['reject']);
return _0x4e9715['promise']();

}
});
var _0x590fbb=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x1ad812['Deferred']['exceptionHook']=function(_0x5a098e,_0x3a58dc){
_0x1105ce['console']&&_0x1105ce['console']['warn']&&_0x5a098e&&_0x590fbb['test'](_0x5a098e['name'])&&_0x1105ce['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x5a098e['message'],_0x5a098e['stack'],_0x3a58dc);

},_0x1ad812['readyException']=function(_0x16a041){
_0x1105ce['setTimeout'](function(){
throw _0x16a041;

});

};
var _0x52cb82=_0x1ad812['Deferred']();
_0x1ad812['fn']['ready']=function(_0x3617f4){
return _0x52cb82['then'](_0x3617f4)['catch'](function(_0xc476e7){
_0x1ad812['readyException'](_0xc476e7);

}),this;

},_0x1ad812['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x5d96f5){
(!0x0===_0x5d96f5?--_0x1ad812['readyWait']:_0x1ad812['isReady'])||(_0x1ad812['isReady']=!0x0,!0x0!==_0x5d96f5&&0x0<--_0x1ad812['readyWait']||_0x52cb82['resolveWith'](_0x15617c,[_0x1ad812]));

}
}),_0x1ad812['ready']['then']=_0x52cb82['then'],'complete'===_0x15617c['readyState']||'loading'!==_0x15617c['readyState']&&!_0x15617c['documentElement']['doScroll']?_0x1105ce['setTimeout'](_0x1ad812['ready']):(_0x15617c['addEventListener']('DOMContentLoaded',_0x535186),_0x1105ce['addEventListener']('load',_0x535186));
var _0x1672cc=function(_0x4dc69b,_0x2b9cc1,_0x5cf59c,_0x3e3dc4,_0x2d4b15,_0x3e65e6,_0x5cd87d){
var _0x4d8503=0x0,_0x18f20e=_0x4dc69b['length'],_0xd2f4ac=null==_0x5cf59c;
if('object'===_0x1ad812['type'](_0x5cf59c)){
for(_0x4d8503 in(_0x2d4b15=!0x0,_0x5cf59c))_0x1672cc(_0x4dc69b,_0x2b9cc1,_0x4d8503,_0x5cf59c[_0x4d8503],!0x0,_0x3e65e6,_0x5cd87d);

}else{
if(void 0x0!==_0x3e3dc4&&(_0x2d4b15=!0x0,_0x1ad812['isFunction'](_0x3e3dc4)||(_0x5cd87d=!0x0),_0xd2f4ac&&(_0x5cd87d?(_0x2b9cc1['call'](_0x4dc69b,_0x3e3dc4),_0x2b9cc1=null):(_0xd2f4ac=_0x2b9cc1,_0x2b9cc1=function(_0x2888e2,_0x46d67c,_0x3eb73c){
return _0xd2f4ac['call'](_0x1ad812(_0x2888e2),_0x3eb73c);

})),_0x2b9cc1)){
for(;
_0x4d8503<_0x18f20e;
_0x4d8503++)_0x2b9cc1(_0x4dc69b[_0x4d8503],_0x5cf59c,_0x5cd87d?_0x3e3dc4:_0x3e3dc4['call'](_0x4dc69b[_0x4d8503],_0x4d8503,_0x2b9cc1(_0x4dc69b[_0x4d8503],_0x5cf59c)));

}
}return _0x2d4b15?_0x4dc69b:_0xd2f4ac?_0x2b9cc1['call'](_0x4dc69b):_0x18f20e?_0x2b9cc1(_0x4dc69b[0x0],_0x5cf59c):_0x3e65e6;

},_0x2134d0=function(_0x1ce29a){
return 0x1===_0x1ce29a['nodeType']||0x9===_0x1ce29a['nodeType']||!+_0x1ce29a['nodeType'];

};
_0x35d411['uid']=0x1,_0x35d411['prototype']={
'cache':function(_0x302112){
var _0x332363=_0x302112[this['expando']];
return _0x332363||(_0x332363={

},_0x2134d0(_0x302112)&&(_0x302112['nodeType']?_0x302112[this['expando']]=_0x332363:Object['defineProperty'](_0x302112,this['expando'],{
'value':_0x332363,'configurable':!0x0
}))),_0x332363;

},'set':function(_0x1d02d3,_0x42ff28,_0x451760){
var _0x141302;
_0x1d02d3=this['cache'](_0x1d02d3);
if('string'==typeof _0x42ff28)_0x1d02d3[_0x1ad812['camelCase'](_0x42ff28)]=_0x451760;
else{
for(_0x141302 in _0x42ff28)_0x1d02d3[_0x1ad812['camelCase'](_0x141302)]=_0x42ff28[_0x141302];

}return _0x1d02d3;

},'get':function(_0x473e28,_0x2597a9){
return void 0x0===_0x2597a9?this['cache'](_0x473e28):_0x473e28[this['expando']]&&_0x473e28[this['expando']][_0x1ad812['camelCase'](_0x2597a9)];

},'access':function(_0x4e3fde,_0x367e42,_0x5e78eb){
return void 0x0===_0x367e42||_0x367e42&&'string'==typeof _0x367e42&&void 0x0===_0x5e78eb?this['get'](_0x4e3fde,_0x367e42):(this['set'](_0x4e3fde,_0x367e42,_0x5e78eb),void 0x0!==_0x5e78eb?_0x5e78eb:_0x367e42);

},'remove':function(_0x154824,_0x56b9aa){
var _0x59bc74,_0xd8cc65=_0x154824[this['expando']];
if(void 0x0!==_0xd8cc65){
if(void 0x0!==_0x56b9aa){
Array['isArray'](_0x56b9aa)?_0x56b9aa=_0x56b9aa['map'](_0x1ad812['camelCase']):(_0x56b9aa=_0x1ad812['camelCase'](_0x56b9aa),_0x56b9aa=_0x56b9aa in _0xd8cc65?[_0x56b9aa]:_0x56b9aa['match'](_0x2625bc)||[]);
for(_0x59bc74=_0x56b9aa['length'];
_0x59bc74--;
)delete _0xd8cc65[_0x56b9aa[_0x59bc74]];

}(void 0x0===_0x56b9aa||_0x1ad812['isEmptyObject'](_0xd8cc65))&&(_0x154824['nodeType']?_0x154824[this['expando']]=void 0x0:delete _0x154824[this['expando']]);

}
},'hasData':function(_0x56aa99){
return _0x56aa99=_0x56aa99[this['expando']],void 0x0!==_0x56aa99&&!_0x1ad812['isEmptyObject'](_0x56aa99);

}
};
var _0x4e0999=new _0x35d411(),_0xea5fe1=new _0x35d411(),_0x5760f7=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x8f6b1d=/[A-Z]/g;
_0x1ad812['extend']({
'hasData':function(_0x56aa22){
return _0xea5fe1['hasData'](_0x56aa22)||_0x4e0999['hasData'](_0x56aa22);

},'data':function(_0x4a5f6c,_0x1be6ea,_0x50c76d){
return _0xea5fe1['access'](_0x4a5f6c,_0x1be6ea,_0x50c76d);

},'removeData':function(_0x308bdf,_0x4e5cdb){
_0xea5fe1['remove'](_0x308bdf,_0x4e5cdb);

},'_data':function(_0x457b08,_0x52f972,_0x3744ef){
return _0x4e0999['access'](_0x457b08,_0x52f972,_0x3744ef);

},'_removeData':function(_0x2c82b4,_0x5734f9){
_0x4e0999['remove'](_0x2c82b4,_0x5734f9);

}
}),_0x1ad812['fn']['extend']({
'data':function(_0x4041af,_0x57da74){
var _0x109dc1,_0x3f1397,_0x557693,_0x299fdb=this[0x0],_0x353a84=_0x299fdb&&_0x299fdb['attributes'];
if(void 0x0===_0x4041af){
if(this['length']&&(_0x557693=_0xea5fe1['get'](_0x299fdb),0x1===_0x299fdb['nodeType']&&!_0x4e0999['get'](_0x299fdb,'hasDataAttrs'))){
for(_0x109dc1=_0x353a84['length'];
_0x109dc1--;
)_0x353a84[_0x109dc1]&&(_0x3f1397=_0x353a84[_0x109dc1]['name'],0x0===_0x3f1397['indexOf']('data-')&&(_0x3f1397=_0x1ad812['camelCase'](_0x3f1397['slice'](0x5)),_0x5599a2(_0x299fdb,_0x3f1397,_0x557693[_0x3f1397])));
_0x4e0999['set'](_0x299fdb,'hasDataAttrs',!0x0);

}return _0x557693;

}return'object'==typeof _0x4041af?this['each'](function(){
_0xea5fe1['set'](this,_0x4041af);

}):_0x1672cc(this,function(_0x39e40c){
var _0x233ecc;
if(_0x299fdb&&void 0x0===_0x39e40c){
if((_0x233ecc=_0xea5fe1['get'](_0x299fdb,_0x4041af),void 0x0!==_0x233ecc)||(_0x233ecc=_0x5599a2(_0x299fdb,_0x4041af),void 0x0!==_0x233ecc))return _0x233ecc;

}else this['each'](function(){
_0xea5fe1['set'](this,_0x4041af,_0x39e40c);

});

},null,_0x57da74,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x7af69d){
return this['each'](function(){
_0xea5fe1['remove'](this,_0x7af69d);

});

}
}),_0x1ad812['extend']({
'queue':function(_0x56bf6a,_0x33d030,_0x457b6a){
var _0x2cd3b4;
if(_0x56bf6a)return _0x33d030=(_0x33d030||'fx')+'queue',_0x2cd3b4=_0x4e0999['get'](_0x56bf6a,_0x33d030),_0x457b6a&&(!_0x2cd3b4||Array['isArray'](_0x457b6a)?_0x2cd3b4=_0x4e0999['access'](_0x56bf6a,_0x33d030,_0x1ad812['makeArray'](_0x457b6a)):_0x2cd3b4['push'](_0x457b6a)),_0x2cd3b4||[];

},'dequeue':function(_0x14c0e0,_0xc97cf7){
_0xc97cf7=_0xc97cf7||'fx';
var _0x2102a3=_0x1ad812['queue'](_0x14c0e0,_0xc97cf7),_0x5d1353=_0x2102a3['length'],_0x57114f=_0x2102a3['shift'](),_0x4f09c9=_0x1ad812['_queueHooks'](_0x14c0e0,_0xc97cf7),_0x1f6bb9=function(){
_0x1ad812['dequeue'](_0x14c0e0,_0xc97cf7);

};
'inprogress'===_0x57114f&&(_0x57114f=_0x2102a3['shift'](),_0x5d1353--),_0x57114f&&('fx'===_0xc97cf7&&_0x2102a3['unshift']('inprogress'),delete _0x4f09c9['stop'],_0x57114f['call'](_0x14c0e0,_0x1f6bb9,_0x4f09c9)),!_0x5d1353&&_0x4f09c9&&_0x4f09c9['empty']['fire']();

},'_queueHooks':function(_0x46dc22,_0xc1515){
var _0x189126=_0xc1515+'queueHooks';
return _0x4e0999['get'](_0x46dc22,_0x189126)||_0x4e0999['access'](_0x46dc22,_0x189126,{
'empty':_0x1ad812['Callbacks']('once\x20memory')['add'](function(){
_0x4e0999['remove'](_0x46dc22,[_0xc1515+'queue',_0x189126]);

})
});

}
}),_0x1ad812['fn']['extend']({
'queue':function(_0x6fd653,_0x3cfb6e){
var _0x293bfa=0x2;
return'string'!=typeof _0x6fd653&&(_0x3cfb6e=_0x6fd653,_0x6fd653='fx',_0x293bfa--),arguments['length']<_0x293bfa?_0x1ad812['queue'](this[0x0],_0x6fd653):void 0x0===_0x3cfb6e?this:this['each'](function(){
var _0x43d34c=_0x1ad812['queue'](this,_0x6fd653,_0x3cfb6e);
_0x1ad812['_queueHooks'](this,_0x6fd653),'fx'===_0x6fd653&&'inprogress'!==_0x43d34c[0x0]&&_0x1ad812['dequeue'](this,_0x6fd653);

});

},'dequeue':function(_0x3cfd45){
return this['each'](function(){
_0x1ad812['dequeue'](this,_0x3cfd45);

});

},'clearQueue':function(_0x471ee4){
return this['queue'](_0x471ee4||'fx',[]);

},'promise':function(_0x2c787d,_0x2e55ae){
var _0x14d8b3,_0x5ee3a6=0x1,_0x5b06c3=_0x1ad812['Deferred'](),_0x82b66a=this,_0x3756a5=this['length'],_0x10c385=function(){
--_0x5ee3a6||_0x5b06c3['resolveWith'](_0x82b66a,[_0x82b66a]);

};
'string'!=typeof _0x2c787d&&(_0x2e55ae=_0x2c787d,_0x2c787d=void 0x0);
for(_0x2c787d=_0x2c787d||'fx';
_0x3756a5--;
)(_0x14d8b3=_0x4e0999['get'](_0x82b66a[_0x3756a5],_0x2c787d+'queueHooks'))&&_0x14d8b3['empty']&&(_0x5ee3a6++,_0x14d8b3['empty']['add'](_0x10c385));
return _0x10c385(),_0x5b06c3['promise'](_0x2e55ae);

}
});
var _0x3a1015=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x37cbc6=RegExp('^(?:([+-])=|)('+_0x3a1015+')([a-z%]*)$','i'),_0x128ec1=['Top','Right','Bottom','Left'],_0x3115bd=function(_0x5daf3e,_0x16b51d){
return _0x5daf3e=_0x16b51d||_0x5daf3e,'none'===_0x5daf3e['style']['display']||''===_0x5daf3e['style']['display']&&_0x1ad812['contains'](_0x5daf3e['ownerDocument'],_0x5daf3e)&&'none'===_0x1ad812['css'](_0x5daf3e,'display');

},_0x1ce87f=function(_0x10c487,_0x116e8a,_0x379c84,_0x40a088){
var _0x54b49f,_0x109f57={

};
for(_0x54b49f in _0x116e8a)_0x109f57[_0x54b49f]=_0x10c487['style'][_0x54b49f],_0x10c487['style'][_0x54b49f]=_0x116e8a[_0x54b49f];
_0x379c84=_0x379c84['apply'](_0x10c487,_0x40a088||[]);
for(_0x54b49f in _0x116e8a)_0x10c487['style'][_0x54b49f]=_0x109f57[_0x54b49f];
return _0x379c84;

},_0x2c9370={

};
_0x1ad812['fn']['extend']({
'show':function(){
return _0x3bf5b0(this,!0x0);

},'hide':function(){
return _0x3bf5b0(this);

},'toggle':function(_0x21d14e){
return'boolean'==typeof _0x21d14e?_0x21d14e?this['show']():this['hide']():this['each'](function(){
_0x3115bd(this)?_0x1ad812(this)['show']():_0x1ad812(this)['hide']();

});

}
});
var _0x144a20=/^(?:checkbox|radio)$/i,_0x170e91=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x3cbc64=/^$|\/(?:java|ecma)script/i,_0x1ca575={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x1ca575['optgroup']=_0x1ca575['option'],_0x1ca575['tbody']=_0x1ca575['tfoot']=_0x1ca575['colgroup']=_0x1ca575['caption']=_0x1ca575['thead'],_0x1ca575['th']=_0x1ca575['td'];
var _0x41e176=/<|&#?\w+;
/,_0x3398f9=_0x15617c['createDocumentFragment']()['appendChild'](_0x15617c['createElement']('div')),_0x5e04e2=_0x15617c['createElement']('input');
_0x5e04e2['setAttribute']('type','radio'),_0x5e04e2['setAttribute']('checked','checked'),_0x5e04e2['setAttribute']('name','t'),_0x3398f9['appendChild'](_0x5e04e2),_0x17c233['checkClone']=_0x3398f9['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'],_0x3398f9['innerHTML']='<textarea>x</textarea>',_0x17c233['noCloneChecked']=!!_0x3398f9['cloneNode'](!0x0)['lastChild']['defaultValue'],!0x0;
var _0xa14fb1=_0x15617c['documentElement'],_0x594f7a=/^key/,_0x120891=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x2ee80c=/^([^.]*)(?:\.(.+)|)/;
_0x1ad812['event']={
'global':{

},'add':function(_0x5427fd,_0x40b47e,_0x50090f,_0x443aa6,_0x586bd9){
var _0x29a846,_0x46df8c,_0x2e67fa,_0x397d33,_0x5ace1f,_0x52a98a,_0x47a223,_0x5d4d68,_0x5d74bf,_0x424113;
if(_0x5ace1f=_0x4e0999['get'](_0x5427fd)){
_0x50090f['handler']&&(_0x29a846=_0x50090f,_0x50090f=_0x29a846['handler'],_0x586bd9=_0x29a846['selector']),_0x586bd9&&_0x1ad812['find']['matchesSelector'](_0xa14fb1,_0x586bd9),_0x50090f['guid']||(_0x50090f['guid']=_0x1ad812['guid']++),(_0x397d33=_0x5ace1f['events'])||(_0x397d33=_0x5ace1f['events']={

}),(_0x46df8c=_0x5ace1f['handle'])||(_0x46df8c=_0x5ace1f['handle']=function(_0x31f576){
return'undefined'!=typeof _0x1ad812&&_0x1ad812['event']['triggered']!==_0x31f576['type']?_0x1ad812['event']['dispatch']['apply'](_0x5427fd,arguments):void 0x0;

}),_0x40b47e=(_0x40b47e||'')['match'](_0x2625bc)||[''];
for(_0x5ace1f=_0x40b47e['length'];
_0x5ace1f--;
)_0x2e67fa=_0x2ee80c['exec'](_0x40b47e[_0x5ace1f])||[],_0x5d74bf=_0x424113=_0x2e67fa[0x1],_0x2e67fa=(_0x2e67fa[0x2]||'')['split']('.')['sort'](),_0x5d74bf&&(_0x47a223=_0x1ad812['event']['special'][_0x5d74bf]||{

},_0x5d74bf=(_0x586bd9?_0x47a223['delegateType']:_0x47a223['bindType'])||_0x5d74bf,_0x47a223=_0x1ad812['event']['special'][_0x5d74bf]||{

},_0x52a98a=_0x1ad812['extend']({
'type':_0x5d74bf,'origType':_0x424113,'data':_0x443aa6,'handler':_0x50090f,'guid':_0x50090f['guid'],'selector':_0x586bd9,'needsContext':_0x586bd9&&_0x1ad812['expr']['match']['needsContext']['test'](_0x586bd9),'namespace':_0x2e67fa['join']('.')
},_0x29a846),(_0x5d4d68=_0x397d33[_0x5d74bf])||(_0x5d4d68=_0x397d33[_0x5d74bf]=[],_0x5d4d68['delegateCount']=0x0,_0x47a223['setup']&&!0x1!==_0x47a223['setup']['call'](_0x5427fd,_0x443aa6,_0x2e67fa,_0x46df8c)||_0x5427fd['addEventListener']&&_0x5427fd['addEventListener'](_0x5d74bf,_0x46df8c)),_0x47a223['add']&&(_0x47a223['add']['call'](_0x5427fd,_0x52a98a),_0x52a98a['handler']['guid']||(_0x52a98a['handler']['guid']=_0x50090f['guid'])),_0x586bd9?_0x5d4d68['splice'](_0x5d4d68['delegateCount']++,0x0,_0x52a98a):_0x5d4d68['push'](_0x52a98a),_0x1ad812['event']['global'][_0x5d74bf]=!0x0);

}
},'remove':function(_0x27e90b,_0x28b1c9,_0x126aec,_0x4a55d0,_0x349667){
var _0x247d5d,_0x489eb9,_0x368ef9,_0x47751a,_0x4b443c,_0x1b058a,_0x7baae5,_0xb0be22,_0x3bffdc,_0x27630d,_0x18fc98,_0x2689e2=_0x4e0999['hasData'](_0x27e90b)&&_0x4e0999['get'](_0x27e90b);
if(_0x2689e2&&(_0x47751a=_0x2689e2['events'])){
_0x28b1c9=(_0x28b1c9||'')['match'](_0x2625bc)||[''];
for(_0x4b443c=_0x28b1c9['length'];
_0x4b443c--;
)if(_0x368ef9=_0x2ee80c['exec'](_0x28b1c9[_0x4b443c])||[],_0x3bffdc=_0x18fc98=_0x368ef9[0x1],_0x27630d=(_0x368ef9[0x2]||'')['split']('.')['sort'](),_0x3bffdc){
_0x7baae5=_0x1ad812['event']['special'][_0x3bffdc]||{

},_0x3bffdc=(_0x4a55d0?_0x7baae5['delegateType']:_0x7baae5['bindType'])||_0x3bffdc,_0xb0be22=_0x47751a[_0x3bffdc]||[],_0x368ef9=_0x368ef9[0x2]&&RegExp('(^|\x5c.)'+_0x27630d['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x489eb9=_0x247d5d=_0xb0be22['length'];
_0x247d5d--;
)_0x1b058a=_0xb0be22[_0x247d5d],!_0x349667&&_0x18fc98!==_0x1b058a['origType']||_0x126aec&&_0x126aec['guid']!==_0x1b058a['guid']||_0x368ef9&&!_0x368ef9['test'](_0x1b058a['namespace'])||_0x4a55d0&&_0x4a55d0!==_0x1b058a['selector']&&('**'!==_0x4a55d0||!_0x1b058a['selector'])||(_0xb0be22['splice'](_0x247d5d,0x1),_0x1b058a['selector']&&_0xb0be22['delegateCount']--,_0x7baae5['remove']&&_0x7baae5['remove']['call'](_0x27e90b,_0x1b058a));
_0x489eb9&&!_0xb0be22['length']&&(_0x7baae5['teardown']&&!0x1!==_0x7baae5['teardown']['call'](_0x27e90b,_0x27630d,_0x2689e2['handle'])||_0x1ad812['removeEvent'](_0x27e90b,_0x3bffdc,_0x2689e2['handle']),delete _0x47751a[_0x3bffdc]);

}else{
for(_0x3bffdc in _0x47751a)_0x1ad812['event']['remove'](_0x27e90b,_0x3bffdc+_0x28b1c9[_0x4b443c],_0x126aec,_0x4a55d0,!0x0);

}_0x1ad812['isEmptyObject'](_0x47751a)&&_0x4e0999['remove'](_0x27e90b,'handle\x20events');

}
},'dispatch':function(_0x49da64){
var _0x41314c=_0x1ad812['event']['fix'](_0x49da64),_0x45acc4,_0x24e1e2,_0x50ce6e,_0x12527a,_0x4d46a9,_0x26dd49,_0x420de8=Array(arguments['length']);
_0x24e1e2=(_0x4e0999['get'](this,'events')||{

})[_0x41314c['type']]||[];
var _0x46259c=_0x1ad812['event']['special'][_0x41314c['type']]||{

};
_0x420de8[0x0]=_0x41314c;
for(_0x45acc4=0x1;
_0x45acc4<arguments['length'];
_0x45acc4++)_0x420de8[_0x45acc4]=arguments[_0x45acc4];
if(_0x41314c['delegateTarget']=this,!_0x46259c['preDispatch']||!0x1!==_0x46259c['preDispatch']['call'](this,_0x41314c)){
_0x26dd49=_0x1ad812['event']['handlers']['call'](this,_0x41314c,_0x24e1e2);
for(_0x45acc4=0x0;
(_0x12527a=_0x26dd49[_0x45acc4++])&&!_0x41314c['isPropagationStopped']();
){
_0x41314c['currentTarget']=_0x12527a['elem'];
for(_0x24e1e2=0x0;
(_0x4d46a9=_0x12527a['handlers'][_0x24e1e2++])&&!_0x41314c['isImmediatePropagationStopped']();
)_0x41314c['rnamespace']&&!_0x41314c['rnamespace']['test'](_0x4d46a9['namespace'])||(_0x41314c['handleObj']=_0x4d46a9,_0x41314c['data']=_0x4d46a9['data'],_0x50ce6e=((_0x1ad812['event']['special'][_0x4d46a9['origType']]||{

})['handle']||_0x4d46a9['handler'])['apply'](_0x12527a['elem'],_0x420de8),void 0x0!==_0x50ce6e&&!0x1===(_0x41314c['result']=_0x50ce6e)&&(_0x41314c['preventDefault'](),_0x41314c['stopPropagation']()));

}return _0x46259c['postDispatch']&&_0x46259c['postDispatch']['call'](this,_0x41314c),_0x41314c['result'];

}
},'handlers':function(_0x1d11a4,_0x66398b){
var _0x3ceeae,_0x35aa19,_0x17f2ba,_0x16a61d,_0x24af1b,_0x207fdd=[],_0x31b947=_0x66398b['delegateCount'],_0x37756f=_0x1d11a4['target'];
if(_0x31b947&&_0x37756f['nodeType']&&!('click'===_0x1d11a4['type']&&0x1<=_0x1d11a4['button'])){
for(;
_0x37756f!==this;
_0x37756f=_0x37756f['parentNode']||this)if(0x1===_0x37756f['nodeType']&&('click'!==_0x1d11a4['type']||!0x0!==_0x37756f['disabled'])){
_0x16a61d=[],_0x24af1b={

};
for(_0x3ceeae=0x0;
_0x3ceeae<_0x31b947;
_0x3ceeae++)_0x35aa19=_0x66398b[_0x3ceeae],_0x17f2ba=_0x35aa19['selector']+'\x20',void 0x0===_0x24af1b[_0x17f2ba]&&(_0x24af1b[_0x17f2ba]=_0x35aa19['needsContext']?-0x1<_0x1ad812(_0x17f2ba,this)['index'](_0x37756f):_0x1ad812['find'](_0x17f2ba,this,null,[_0x37756f])['length']),_0x24af1b[_0x17f2ba]&&_0x16a61d['push'](_0x35aa19);
_0x16a61d['length']&&_0x207fdd['push']({
'elem':_0x37756f,'handlers':_0x16a61d
});

}
}return _0x37756f=this,_0x31b947<_0x66398b['length']&&_0x207fdd['push']({
'elem':_0x37756f,'handlers':_0x66398b['slice'](_0x31b947)
}),_0x207fdd;

},'addProp':function(_0x1b9bdd,_0x217339){
Object['defineProperty'](_0x1ad812['Event']['prototype'],_0x1b9bdd,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x1ad812['isFunction'](_0x217339)?function(){
if(this['originalEvent'])return _0x217339(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x1b9bdd];

},'set':function(_0x4bbffc){
Object['defineProperty'](this,_0x1b9bdd,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x4bbffc
});

}
});

},'fix':function(_0x4446e5){
return _0x4446e5[_0x1ad812['expando']]?_0x4446e5:new _0x1ad812['Event'](_0x4446e5);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x457811()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x457811()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x598fbf(this,'input'))return this['click'](),!0x1;

},'_default':function(_0xff12ed){
return _0x598fbf(_0xff12ed['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x1845ca){
void 0x0!==_0x1845ca['result']&&_0x1845ca['originalEvent']&&(_0x1845ca['originalEvent']['returnValue']=_0x1845ca['result']);

}
}
}
},_0x1ad812['removeEvent']=function(_0x1a78ea,_0x3f66de,_0x1b1c2f){
_0x1a78ea['removeEventListener']&&_0x1a78ea['removeEventListener'](_0x3f66de,_0x1b1c2f);

},_0x1ad812['Event']=function(_0x3e9d27,_0xa04f6e){
return this instanceof _0x1ad812['Event']?(_0x3e9d27&&_0x3e9d27['type']?(this['originalEvent']=_0x3e9d27,this['type']=_0x3e9d27['type'],this['isDefaultPrevented']=_0x3e9d27['defaultPrevented']||void 0x0===_0x3e9d27['defaultPrevented']&&!0x1===_0x3e9d27['returnValue']?_0x52925e:_0x3e1068,this['target']=_0x3e9d27['target']&&0x3===_0x3e9d27['target']['nodeType']?_0x3e9d27['target']['parentNode']:_0x3e9d27['target'],this['currentTarget']=_0x3e9d27['currentTarget'],this['relatedTarget']=_0x3e9d27['relatedTarget']):this['type']=_0x3e9d27,_0xa04f6e&&_0x1ad812['extend'](this,_0xa04f6e),this['timeStamp']=_0x3e9d27&&_0x3e9d27['timeStamp']||_0x1ad812['now'](),void(this[_0x1ad812['expando']]=!0x0)):new _0x1ad812['Event'](_0x3e9d27,_0xa04f6e);

},_0x1ad812['Event']['prototype']={
'constructor':_0x1ad812['Event'],'isDefaultPrevented':_0x3e1068,'isPropagationStopped':_0x3e1068,'isImmediatePropagationStopped':_0x3e1068,'isSimulated':!0x1,'preventDefault':function(){
var _0xb3ccb0=this['originalEvent'];
this['isDefaultPrevented']=_0x52925e,_0xb3ccb0&&!this['isSimulated']&&_0xb3ccb0['preventDefault']();

},'stopPropagation':function(){
var _0x444a94=this['originalEvent'];
this['isPropagationStopped']=_0x52925e,_0x444a94&&!this['isSimulated']&&_0x444a94['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0xfa6a59=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x52925e,_0xfa6a59&&!this['isSimulated']&&_0xfa6a59['stopImmediatePropagation'](),this['stopPropagation']();

}
},_0x1ad812['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x53e4eb){
var _0x858db7=_0x53e4eb['button'];
return null==_0x53e4eb['which']&&_0x594f7a['test'](_0x53e4eb['type'])?null!=_0x53e4eb['charCode']?_0x53e4eb['charCode']:_0x53e4eb['keyCode']:!_0x53e4eb['which']&&void 0x0!==_0x858db7&&_0x120891['test'](_0x53e4eb['type'])?0x1&_0x858db7?0x1:0x2&_0x858db7?0x3:0x4&_0x858db7?0x2:0x0:_0x53e4eb['which'];

}
},_0x1ad812['event']['addProp']),_0x1ad812['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x3c6c3d,_0x59b90f){
_0x1ad812['event']['special'][_0x3c6c3d]={
'delegateType':_0x59b90f,'bindType':_0x59b90f,'handle':function(_0x4f5ad7){
var _0x461d76,_0x31af34=_0x4f5ad7['relatedTarget'],_0x149a6f=_0x4f5ad7['handleObj'];
return _0x31af34&&(_0x31af34===this||_0x1ad812['contains'](this,_0x31af34))||(_0x4f5ad7['type']=_0x149a6f['origType'],_0x461d76=_0x149a6f['handler']['apply'](this,arguments),_0x4f5ad7['type']=_0x59b90f),_0x461d76;

}
};

}),_0x1ad812['fn']['extend']({
'on':function(_0x6e5657,_0x5c2ff2,_0x59ee3d,_0x1414c9){
return _0xbee01e(this,_0x6e5657,_0x5c2ff2,_0x59ee3d,_0x1414c9);

},'one':function(_0x4a46d3,_0x27794a,_0x4468c3,_0x50dc7f){
return _0xbee01e(this,_0x4a46d3,_0x27794a,_0x4468c3,_0x50dc7f,0x1);

},'off':function(_0x5af424,_0x4f5828,_0x3a65be){
var _0x1b1725,_0xabe787;
if(_0x5af424&&_0x5af424['preventDefault']&&_0x5af424['handleObj'])return _0x1b1725=_0x5af424['handleObj'],_0x1ad812(_0x5af424['delegateTarget'])['off'](_0x1b1725['namespace']?_0x1b1725['origType']+'.'+_0x1b1725['namespace']:_0x1b1725['origType'],_0x1b1725['selector'],_0x1b1725['handler']),this;
if('object'==typeof _0x5af424){
for(_0xabe787 in _0x5af424)this['off'](_0xabe787,_0x4f5828,_0x5af424[_0xabe787]);
return this;

}return!0x1!==_0x4f5828&&'function'!=typeof _0x4f5828||(_0x3a65be=_0x4f5828,_0x4f5828=void 0x0),!0x1===_0x3a65be&&(_0x3a65be=_0x3e1068),this['each'](function(){
_0x1ad812['event']['remove'](this,_0x5af424,_0x3a65be,_0x4f5828);

});

}
});
var _0xd99ae3=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x4cc621=/<script|<style|<link/i,_0x14f07e=/checked\s*(?:[^=]|=\s*.checked.)/i,_0xbf5497=/^true\/(.*)/,_0x149f1f=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x1ad812['extend']({
'htmlPrefilter':function(_0x12a142){
return _0x12a142['replace'](_0xd99ae3,'<$1></$2>');

},'clone':function(_0x1f5164,_0x850dc6,_0x1f095c){
var _0x3c23c7,_0x15db37,_0x374c48,_0x831dcc,_0x300ecd=_0x1f5164['cloneNode'](!0x0),_0x55ac2f=_0x1ad812['contains'](_0x1f5164['ownerDocument'],_0x1f5164);
if(!_0x17c233['noCloneChecked']&&!(0x1!==_0x1f5164['nodeType']&&0xb!==_0x1f5164['nodeType']||_0x1ad812['isXMLDoc'](_0x1f5164))){
_0x831dcc=_0x27c1be(_0x300ecd),_0x374c48=_0x27c1be(_0x1f5164),_0x3c23c7=0x0;
for(_0x15db37=_0x374c48['length'];
_0x3c23c7<_0x15db37;
_0x3c23c7++){
var _0x15f00d=_0x374c48[_0x3c23c7],_0x3582aa=_0x831dcc[_0x3c23c7],_0x159d12=_0x3582aa['nodeName']['toLowerCase']();
'input'===_0x159d12&&_0x144a20['test'](_0x15f00d['type'])?_0x3582aa['checked']=_0x15f00d['checked']:'input'!==_0x159d12&&'textarea'!==_0x159d12||(_0x3582aa['defaultValue']=_0x15f00d['defaultValue']);

}
}if(_0x850dc6){
if(_0x1f095c){
_0x374c48=_0x374c48||_0x27c1be(_0x1f5164),_0x831dcc=_0x831dcc||_0x27c1be(_0x300ecd),_0x3c23c7=0x0;
for(_0x15db37=_0x374c48['length'];
_0x3c23c7<_0x15db37;
_0x3c23c7++)_0x1230cc(_0x374c48[_0x3c23c7],_0x831dcc[_0x3c23c7]);

}else _0x1230cc(_0x1f5164,_0x300ecd);

}return _0x831dcc=_0x27c1be(_0x300ecd,'script'),0x0<_0x831dcc['length']&&_0x349b60(_0x831dcc,!_0x55ac2f&&_0x27c1be(_0x1f5164,'script')),_0x300ecd;

},'cleanData':function(_0x501846){
for(var _0x4868eb,_0x2444af,_0x2ac819,_0x906f0e=_0x1ad812['event']['special'],_0x5f7a0e=0x0;
void 0x0!==(_0x2444af=_0x501846[_0x5f7a0e]);
_0x5f7a0e++)if(_0x2134d0(_0x2444af)){
if(_0x4868eb=_0x2444af[_0x4e0999['expando']]){
if(_0x4868eb['events']){
for(_0x2ac819 in _0x4868eb['events'])_0x906f0e[_0x2ac819]?_0x1ad812['event']['remove'](_0x2444af,_0x2ac819):_0x1ad812['removeEvent'](_0x2444af,_0x2ac819,_0x4868eb['handle']);

}_0x2444af[_0x4e0999['expando']]=void 0x0;

}_0x2444af[_0xea5fe1['expando']]&&(_0x2444af[_0xea5fe1['expando']]=void 0x0);

}
}
}),_0x1ad812['fn']['extend']({
'detach':function(_0x185e2e){
return _0x3f4674(this,_0x185e2e,!0x0);

},'remove':function(_0x3f931f){
return _0x3f4674(this,_0x3f931f);

},'text':function(_0x37ccd1){
return _0x1672cc(this,function(_0x9bbbe8){
return void 0x0===_0x9bbbe8?_0x1ad812['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x9bbbe8);

});

},null,_0x37ccd1,arguments['length']);

},'append':function(){
return _0x2a4fd4(this,arguments,function(_0x3cd7af){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x47f5a0(this,_0x3cd7af)['appendChild'](_0x3cd7af);

});

},'prepend':function(){
return _0x2a4fd4(this,arguments,function(_0x22eeb6){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0xd38e4f=_0x47f5a0(this,_0x22eeb6);
_0xd38e4f['insertBefore'](_0x22eeb6,_0xd38e4f['firstChild']);

}
});

},'before':function(){
return _0x2a4fd4(this,arguments,function(_0x4f3364){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4f3364,this);

});

},'after':function(){
return _0x2a4fd4(this,arguments,function(_0x9c0ce0){
this['parentNode']&&this['parentNode']['insertBefore'](_0x9c0ce0,this['nextSibling']);

});

},'empty':function(){
for(var _0x2bb9db,_0x5d7c97=0x0;
null!=(_0x2bb9db=this[_0x5d7c97]);
_0x5d7c97++)0x1===_0x2bb9db['nodeType']&&(_0x1ad812['cleanData'](_0x27c1be(_0x2bb9db,!0x1)),_0x2bb9db['textContent']='');
return this;

},'clone':function(_0x5d2c83,_0x462b00){
return _0x5d2c83=null!=_0x5d2c83&&_0x5d2c83,_0x462b00=null==_0x462b00?_0x5d2c83:_0x462b00,this['map'](function(){
return _0x1ad812['clone'](this,_0x5d2c83,_0x462b00);

});

},'html':function(_0x2f8860){
return _0x1672cc(this,function(_0x56cd6a){
var _0x1e756f=this[0x0]||{

},_0x5f2b5a=0x0,_0x3dde0f=this['length'];
if(void 0x0===_0x56cd6a&&0x1===_0x1e756f['nodeType'])return _0x1e756f['innerHTML'];
if('string'==typeof _0x56cd6a&&!_0x4cc621['test'](_0x56cd6a)&&!_0x1ca575[(_0x170e91['exec'](_0x56cd6a)||['',''])[0x1]['toLowerCase']()]){
_0x56cd6a=_0x1ad812['htmlPrefilter'](_0x56cd6a);
try{
for(;
_0x5f2b5a<_0x3dde0f;
_0x5f2b5a++)_0x1e756f=this[_0x5f2b5a]||{

},0x1===_0x1e756f['nodeType']&&(_0x1ad812['cleanData'](_0x27c1be(_0x1e756f,!0x1)),_0x1e756f['innerHTML']=_0x56cd6a);
_0x1e756f=0x0;

}catch(_0x20413c){

}
}_0x1e756f&&this['empty']()['append'](_0x56cd6a);

},null,_0x2f8860,arguments['length']);

},'replaceWith':function(){
var _0xa8da74=[];
return _0x2a4fd4(this,arguments,function(_0x3c365c){
var _0x31e727=this['parentNode'];
0x0>_0x1ad812['inArray'](this,_0xa8da74)&&(_0x1ad812['cleanData'](_0x27c1be(this)),_0x31e727&&_0x31e727['replaceChild'](_0x3c365c,this));

},_0xa8da74);

}
}),_0x1ad812['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x169fc4,_0x423e53){
_0x1ad812['fn'][_0x169fc4]=function(_0x596149){
for(var _0x582ff1=[],_0x528519=_0x1ad812(_0x596149),_0x1683a3=_0x528519['length']-0x1,_0x2a2d3f=0x0;
_0x2a2d3f<=_0x1683a3;
_0x2a2d3f++)_0x596149=_0x2a2d3f===_0x1683a3?this:this['clone'](!0x0),_0x1ad812(_0x528519[_0x2a2d3f])[_0x423e53](_0x596149),_0x303900['apply'](_0x582ff1,_0x596149['get']());
return this['pushStack'](_0x582ff1);

};

});
var _0xd85047=/^margin/,_0x1db514=RegExp('^('+_0x3a1015+')(?!px)[a-z%]+$','i'),_0x7d8f78=function(_0x5e8ffd){
var _0x91671f=_0x5e8ffd['ownerDocument']['defaultView'];
return _0x91671f&&_0x91671f['opener']||(_0x91671f=_0x1105ce),_0x91671f['getComputedStyle'](_0x5e8ffd);

},_0x49bc2c=function(){
if(_0x2053e2){
_0x2053e2['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%',_0x2053e2['innerHTML']='',_0xa14fb1['appendChild'](_0x147677);
var _0x2f81d3=_0x1105ce['getComputedStyle'](_0x2053e2);
_0x51c81b='1%'!==_0x2f81d3['top'],_0x12d6ac='2px'===_0x2f81d3['marginLeft'],_0x445cb4='4px'===_0x2f81d3['width'],_0x2053e2['style']['marginRight']='50%',_0x4d8e19='4px'===_0x2f81d3['marginRight'],_0xa14fb1['removeChild'](_0x147677),_0x2053e2=null;

}
},_0x51c81b,_0x445cb4,_0x4d8e19,_0x12d6ac,_0x147677=_0x15617c['createElement']('div'),_0x2053e2=_0x15617c['createElement']('div');
_0x2053e2['style']&&(_0x2053e2['style']['backgroundClip']='content-box',_0x2053e2['cloneNode'](!0x0)['style']['backgroundClip']='',_0x17c233['clearCloneStyle']='content-box'===_0x2053e2['style']['backgroundClip'],_0x147677['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x147677['appendChild'](_0x2053e2),_0x1ad812['extend'](_0x17c233,{
'pixelPosition':function(){
return _0x49bc2c(),_0x51c81b;

},'boxSizingReliable':function(){
return _0x49bc2c(),_0x445cb4;

},'pixelMarginRight':function(){
return _0x49bc2c(),_0x4d8e19;

},'reliableMarginLeft':function(){
return _0x49bc2c(),_0x12d6ac;

}
})),!0x0;
var _0x434cee=/^(none|table(?!-c[ea]).+)/,_0x254507=/^--/,_0x31de88={
'position':'absolute','visibility':'hidden','display':'block'
},_0x13072c={
'letterSpacing':'0','fontWeight':'400'
},_0x3d3559=['Webkit','Moz','ms'],_0x53f757=_0x15617c['createElement']('div')['style'];
_0x1ad812['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x4f7f73,_0x11a190){
if(_0x11a190){
var _0x2407b2=_0x2da988(_0x4f7f73,'opacity');
return''===_0x2407b2?'1':_0x2407b2;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x5d0968,_0x3f022e,_0x2186b3,_0x4e1e60){
if(_0x5d0968&&0x3!==_0x5d0968['nodeType']&&0x8!==_0x5d0968['nodeType']&&_0x5d0968['style']){
var _0xce4fcb,_0x57037f,_0xffc041,_0x2029a9=_0x1ad812['camelCase'](_0x3f022e),_0x34a428=_0x254507['test'](_0x3f022e),_0x333abd=_0x5d0968['style'];
return _0x34a428||(_0x3f022e=_0x202d3d(_0x2029a9)),_0xffc041=_0x1ad812['cssHooks'][_0x3f022e]||_0x1ad812['cssHooks'][_0x2029a9],void 0x0===_0x2186b3?_0xffc041&&'get'in _0xffc041&&void 0x0!==(_0xce4fcb=_0xffc041['get'](_0x5d0968,!0x1,_0x4e1e60))?_0xce4fcb:_0x333abd[_0x3f022e]:(_0x57037f=typeof _0x2186b3,'string'===_0x57037f&&(_0xce4fcb=_0x37cbc6['exec'](_0x2186b3))&&_0xce4fcb[0x1]&&(_0x2186b3=_0x3e3fd3(_0x5d0968,_0x3f022e,_0xce4fcb),_0x57037f='number'),null!=_0x2186b3&&_0x2186b3===_0x2186b3&&('number'===_0x57037f&&(_0x2186b3+=_0xce4fcb&&_0xce4fcb[0x3]||(_0x1ad812['cssNumber'][_0x2029a9]?'':'px')),_0x17c233['clearCloneStyle']||''!==_0x2186b3||0x0!==_0x3f022e['indexOf']('background')||(_0x333abd[_0x3f022e]='inherit'),_0xffc041&&'set'in _0xffc041&&void 0x0===(_0x2186b3=_0xffc041['set'](_0x5d0968,_0x2186b3,_0x4e1e60))||(_0x34a428?_0x333abd['setProperty'](_0x3f022e,_0x2186b3):_0x333abd[_0x3f022e]=_0x2186b3)),void 0x0);

}
},'css':function(_0x36860b,_0x3c76e1,_0x317d83,_0xa8b336){
var _0x41920b,_0x4daa28,_0x1cdb54,_0x2e63ca=_0x1ad812['camelCase'](_0x3c76e1);
return _0x254507['test'](_0x3c76e1)||(_0x3c76e1=_0x202d3d(_0x2e63ca)),_0x1cdb54=_0x1ad812['cssHooks'][_0x3c76e1]||_0x1ad812['cssHooks'][_0x2e63ca],_0x1cdb54&&'get'in _0x1cdb54&&(_0x41920b=_0x1cdb54['get'](_0x36860b,!0x0,_0x317d83)),void 0x0===_0x41920b&&(_0x41920b=_0x2da988(_0x36860b,_0x3c76e1,_0xa8b336)),'normal'===_0x41920b&&_0x3c76e1 in _0x13072c&&(_0x41920b=_0x13072c[_0x3c76e1]),''===_0x317d83||_0x317d83?(_0x4daa28=parseFloat(_0x41920b),!0x0===_0x317d83||isFinite(_0x4daa28)?_0x4daa28||0x0:_0x41920b):_0x41920b;

}
}),_0x1ad812['each'](['height','width'],function(_0x2b719d,_0x4a10c3){
_0x1ad812['cssHooks'][_0x4a10c3]={
'get':function(_0x2492ba,_0x1ea037,_0x10843f){
if(_0x1ea037)return!_0x434cee['test'](_0x1ad812['css'](_0x2492ba,'display'))||_0x2492ba['getClientRects']()['length']&&_0x2492ba['getBoundingClientRect']()['width']?_0x448857(_0x2492ba,_0x4a10c3,_0x10843f):_0x1ce87f(_0x2492ba,_0x31de88,function(){
return _0x448857(_0x2492ba,_0x4a10c3,_0x10843f);

});

},'set':function(_0xc26c52,_0x32ce97,_0x7b7cc4){
var _0x28cdcd,_0x2bdeea=_0x7b7cc4&&_0x7d8f78(_0xc26c52);
return _0x7b7cc4=_0x7b7cc4&&_0x3540cc(_0xc26c52,_0x4a10c3,_0x7b7cc4,'border-box'===_0x1ad812['css'](_0xc26c52,'boxSizing',!0x1,_0x2bdeea),_0x2bdeea),(_0x7b7cc4&&(_0x28cdcd=_0x37cbc6['exec'](_0x32ce97))&&'px'!==(_0x28cdcd[0x3]||'px')&&(_0xc26c52['style'][_0x4a10c3]=_0x32ce97,_0x32ce97=_0x1ad812['css'](_0xc26c52,_0x4a10c3)),_0x1a1c22(_0xc26c52,_0x32ce97,_0x7b7cc4));

}
};

}),_0x1ad812['cssHooks']['marginLeft']=_0x39c012(_0x17c233['reliableMarginLeft'],function(_0x5144af,_0x12897d){
if(_0x12897d)return(parseFloat(_0x2da988(_0x5144af,'marginLeft'))||_0x5144af['getBoundingClientRect']()['left']-_0x1ce87f(_0x5144af,{
'marginLeft':0x0
},function(){
return _0x5144af['getBoundingClientRect']()['left'];

}))+'px';

}),_0x1ad812['each']({
'margin':'','padding':'','border':'Width'
},function(_0x24101c,_0x4662b1){
_0x1ad812['cssHooks'][_0x24101c+_0x4662b1]={
'expand':function(_0x148afb){
var _0x4496f8=0x0,_0x50317f={

};
for(_0x148afb='string'==typeof _0x148afb?_0x148afb['split']('\x20'):[_0x148afb];
0x4>_0x4496f8;
_0x4496f8++)_0x50317f[_0x24101c+_0x128ec1[_0x4496f8]+_0x4662b1]=_0x148afb[_0x4496f8]||_0x148afb[_0x4496f8-0x2]||_0x148afb[0x0];
return _0x50317f;

}
},_0xd85047['test'](_0x24101c)||(_0x1ad812['cssHooks'][_0x24101c+_0x4662b1]['set']=_0x1a1c22);

}),_0x1ad812['fn']['extend']({
'css':function(_0x11aabf,_0x5ee623){
return _0x1672cc(this,function(_0x22738e,_0x222acd,_0x3c6ecf){
var _0x35c79e,_0x5dcd6e={

},_0x2997be=0x0;
if(Array['isArray'](_0x222acd)){
_0x3c6ecf=_0x7d8f78(_0x22738e);
for(_0x35c79e=_0x222acd['length'];
_0x2997be<_0x35c79e;
_0x2997be++)_0x5dcd6e[_0x222acd[_0x2997be]]=_0x1ad812['css'](_0x22738e,_0x222acd[_0x2997be],!0x1,_0x3c6ecf);
return _0x5dcd6e;

}return void 0x0!==_0x3c6ecf?_0x1ad812['style'](_0x22738e,_0x222acd,_0x3c6ecf):_0x1ad812['css'](_0x22738e,_0x222acd);

},_0x11aabf,_0x5ee623,0x1<arguments['length']);

}
}),_0x1ad812['Tween']=_0x495b28,_0x495b28['prototype']={
'constructor':_0x495b28,'init':function(_0x1efa5c,_0x50af88,_0x4539ec,_0x3034b6,_0x3490b7,_0x1f6501){
this['elem']=_0x1efa5c,this['prop']=_0x4539ec,this['easing']=_0x3490b7||_0x1ad812['easing']['_default'],this['options']=_0x50af88,this['start']=this['now']=this['cur'](),this['end']=_0x3034b6,this['unit']=_0x1f6501||(_0x1ad812['cssNumber'][_0x4539ec]?'':'px');

},'cur':function(){
var _0x341c91=_0x495b28['propHooks'][this['prop']];
return _0x341c91&&_0x341c91['get']?_0x341c91['get'](this):_0x495b28['propHooks']['_default']['get'](this);

},'run':function(_0x5677cd){
var _0x1be7b3,_0x2c3680=_0x495b28['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x1be7b3=_0x1ad812['easing'][this['easing']](_0x5677cd,this['options']['duration']*_0x5677cd,0x0,0x1,this['options']['duration']):this['pos']=_0x1be7b3=_0x5677cd,this['now']=(this['end']-this['start'])*_0x1be7b3+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x2c3680&&_0x2c3680['set']?_0x2c3680['set'](this):_0x495b28['propHooks']['_default']['set'](this),this;

}
},_0x495b28['prototype']['init']['prototype']=_0x495b28['prototype'],_0x495b28['propHooks']={
'_default':{
'get':function(_0x11f70d){
var _0x103b15;
return 0x1!==_0x11f70d['elem']['nodeType']||null!=_0x11f70d['elem'][_0x11f70d['prop']]&&null==_0x11f70d['elem']['style'][_0x11f70d['prop']]?_0x11f70d['elem'][_0x11f70d['prop']]:(_0x103b15=_0x1ad812['css'](_0x11f70d['elem'],_0x11f70d['prop'],''),_0x103b15&&'auto'!==_0x103b15?_0x103b15:0x0);

},'set':function(_0x14d733){
_0x1ad812['fx']['step'][_0x14d733['prop']]?_0x1ad812['fx']['step'][_0x14d733['prop']](_0x14d733):0x1!==_0x14d733['elem']['nodeType']||null==_0x14d733['elem']['style'][_0x1ad812['cssProps'][_0x14d733['prop']]]&&!_0x1ad812['cssHooks'][_0x14d733['prop']]?_0x14d733['elem'][_0x14d733['prop']]=_0x14d733['now']:_0x1ad812['style'](_0x14d733['elem'],_0x14d733['prop'],_0x14d733['now']+_0x14d733['unit']);

}
}
},_0x495b28['propHooks']['scrollTop']=_0x495b28['propHooks']['scrollLeft']={
'set':function(_0x3a13b2){
_0x3a13b2['elem']['nodeType']&&_0x3a13b2['elem']['parentNode']&&(_0x3a13b2['elem'][_0x3a13b2['prop']]=_0x3a13b2['now']);

}
},_0x1ad812['easing']={
'linear':function(_0x515818){
return _0x515818;

},'swing':function(_0x5886ab){
return 0.5-Math['cos'](_0x5886ab*Math['PI'])/0x2;

},'_default':'swing'
},_0x1ad812['fx']=_0x495b28['prototype']['init'],_0x1ad812['fx']['step']={

};
var _0x4d2570,_0xa250a5,_0x262847=/^(?:toggle|show|hide)$/,_0xbef7f9=/queueHooks$/;
_0x1ad812['Animation']=_0x1ad812['extend'](_0x4b260d,{
'tweeners':{
'*':[function(_0x548d9a,_0x2a2afe){
var _0x52eba2=this['createTween'](_0x548d9a,_0x2a2afe);
return _0x3e3fd3(_0x52eba2['elem'],_0x548d9a,_0x37cbc6['exec'](_0x2a2afe),_0x52eba2),_0x52eba2;

}]
},'tweener':function(_0x507dbb,_0x1290cc){
_0x1ad812['isFunction'](_0x507dbb)?(_0x1290cc=_0x507dbb,_0x507dbb=['*']):_0x507dbb=_0x507dbb['match'](_0x2625bc);
for(var _0x3bf4ba,_0x4de9b8=0x0,_0x32917c=_0x507dbb['length'];
_0x4de9b8<_0x32917c;
_0x4de9b8++)_0x3bf4ba=_0x507dbb[_0x4de9b8],_0x4b260d['tweeners'][_0x3bf4ba]=_0x4b260d['tweeners'][_0x3bf4ba]||[],_0x4b260d['tweeners'][_0x3bf4ba]['unshift'](_0x1290cc);

},'prefilters':[function(_0x38b103,_0x4055eb,_0x437734){
var _0x5e3594,_0x16004f,_0x3c943d,_0x267775,_0x2e1f80,_0x2f7085,_0x2ce11c,_0x272379,_0x724bcb='width'in _0x4055eb||'height'in _0x4055eb,_0xc9472a=this,_0x178a57={

},_0x442280=_0x38b103['style'],_0x2c5785=_0x38b103['nodeType']&&_0x3115bd(_0x38b103),_0xe739b5=_0x4e0999['get'](_0x38b103,'fxshow');
_0x437734['queue']||(_0x267775=_0x1ad812['_queueHooks'](_0x38b103,'fx'),null==_0x267775['unqueued']&&(_0x267775['unqueued']=0x0,_0x2e1f80=_0x267775['empty']['fire'],_0x267775['empty']['fire']=function(){
_0x267775['unqueued']||_0x2e1f80();

}),_0x267775['unqueued']++,_0xc9472a['always'](function(){
_0xc9472a['always'](function(){
_0x267775['unqueued']--,_0x1ad812['queue'](_0x38b103,'fx')['length']||_0x267775['empty']['fire']();

});

}));
for(_0x5e3594 in _0x4055eb)if(_0x16004f=_0x4055eb[_0x5e3594],_0x262847['test'](_0x16004f)){
if(delete _0x4055eb[_0x5e3594],_0x3c943d=_0x3c943d||'toggle'===_0x16004f,_0x16004f===(_0x2c5785?'hide':'show')){
if('show'!==_0x16004f||!_0xe739b5||void 0x0===_0xe739b5[_0x5e3594])continue;
_0x2c5785=!0x0;

}_0x178a57[_0x5e3594]=_0xe739b5&&_0xe739b5[_0x5e3594]||_0x1ad812['style'](_0x38b103,_0x5e3594);

}if(_0x2f7085=!_0x1ad812['isEmptyObject'](_0x4055eb),_0x2f7085||!_0x1ad812['isEmptyObject'](_0x178a57)){
for(_0x5e3594 in(_0x724bcb&&0x1===_0x38b103['nodeType']&&(_0x437734['overflow']=[_0x442280['overflow'],_0x442280['overflowX'],_0x442280['overflowY']],_0x2ce11c=_0xe739b5&&_0xe739b5['display'],null==_0x2ce11c&&(_0x2ce11c=_0x4e0999['get'](_0x38b103,'display')),_0x272379=_0x1ad812['css'](_0x38b103,'display'),'none'===_0x272379&&(_0x2ce11c?_0x272379=_0x2ce11c:(_0x3bf5b0([_0x38b103],!0x0),_0x2ce11c=_0x38b103['style']['display']||_0x2ce11c,_0x272379=_0x1ad812['css'](_0x38b103,'display'),_0x3bf5b0([_0x38b103]))),('inline'===_0x272379||'inline-block'===_0x272379&&null!=_0x2ce11c)&&'none'===_0x1ad812['css'](_0x38b103,'float')&&(_0x2f7085||(_0xc9472a['done'](function(){
_0x442280['display']=_0x2ce11c;

}),null==_0x2ce11c&&(_0x272379=_0x442280['display'],_0x2ce11c='none'===_0x272379?'':_0x272379)),_0x442280['display']='inline-block')),_0x437734['overflow']&&(_0x442280['overflow']='hidden',_0xc9472a['always'](function(){
_0x442280['overflow']=_0x437734['overflow'][0x0],_0x442280['overflowX']=_0x437734['overflow'][0x1],_0x442280['overflowY']=_0x437734['overflow'][0x2];

})),_0x2f7085=!0x1,_0x178a57))_0x2f7085||(_0xe739b5?'hidden'in _0xe739b5&&(_0x2c5785=_0xe739b5['hidden']):_0xe739b5=_0x4e0999['access'](_0x38b103,'fxshow',{
'display':_0x2ce11c
}),_0x3c943d&&(_0xe739b5['hidden']=!_0x2c5785),_0x2c5785&&_0x3bf5b0([_0x38b103],!0x0),_0xc9472a['done'](function(){
_0x2c5785||_0x3bf5b0([_0x38b103]),_0x4e0999['remove'](_0x38b103,'fxshow');
for(_0x5e3594 in _0x178a57)_0x1ad812['style'](_0x38b103,_0x5e3594,_0x178a57[_0x5e3594]);

})),_0x2f7085=_0xeb5e3b(_0x2c5785?_0xe739b5[_0x5e3594]:0x0,_0x5e3594,_0xc9472a),_0x5e3594 in _0xe739b5||(_0xe739b5[_0x5e3594]=_0x2f7085['start'],_0x2c5785&&(_0x2f7085['end']=_0x2f7085['start'],_0x2f7085['start']=0x0));

}
}],'prefilter':function(_0x30106f,_0x18ea4c){
_0x18ea4c?_0x4b260d['prefilters']['unshift'](_0x30106f):_0x4b260d['prefilters']['push'](_0x30106f);

}
}),_0x1ad812['speed']=function(_0x52af40,_0x78409c,_0x4d82f5){
var _0x4c2310=_0x52af40&&'object'==typeof _0x52af40?_0x1ad812['extend']({

},_0x52af40):{
'complete':_0x4d82f5||!_0x4d82f5&&_0x78409c||_0x1ad812['isFunction'](_0x52af40)&&_0x52af40,'duration':_0x52af40,'easing':_0x4d82f5&&_0x78409c||_0x78409c&&!_0x1ad812['isFunction'](_0x78409c)&&_0x78409c
};
return _0x1ad812['fx']['off']?_0x4c2310['duration']=0x0:'number'!=typeof _0x4c2310['duration']&&(_0x4c2310['duration']in _0x1ad812['fx']['speeds']?_0x4c2310['duration']=_0x1ad812['fx']['speeds'][_0x4c2310['duration']]:_0x4c2310['duration']=_0x1ad812['fx']['speeds']['_default']),null!=_0x4c2310['queue']&&!0x0!==_0x4c2310['queue']||(_0x4c2310['queue']='fx'),_0x4c2310['old']=_0x4c2310['complete'],_0x4c2310['complete']=function(){
_0x1ad812['isFunction'](_0x4c2310['old'])&&_0x4c2310['old']['call'](this),_0x4c2310['queue']&&_0x1ad812['dequeue'](this,_0x4c2310['queue']);

},_0x4c2310;

},_0x1ad812['fn']['extend']({
'fadeTo':function(_0x20a018,_0x541240,_0x336cee,_0xd4932b){
return this['filter'](_0x3115bd)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x541240
},_0x20a018,_0x336cee,_0xd4932b);

},'animate':function(_0x191cb5,_0x4ee98,_0x51c696,_0x1bf8d5){
var _0x219c19=_0x1ad812['isEmptyObject'](_0x191cb5),_0x4f92d7=_0x1ad812['speed'](_0x4ee98,_0x51c696,_0x1bf8d5);
return _0x4ee98=function(){
var _0x36270b=_0x4b260d(this,_0x1ad812['extend']({

},_0x191cb5),_0x4f92d7);
(_0x219c19||_0x4e0999['get'](this,'finish'))&&_0x36270b['stop'](!0x0);

},(_0x4ee98['finish']=_0x4ee98,_0x219c19||!0x1===_0x4f92d7['queue']?this['each'](_0x4ee98):this['queue'](_0x4f92d7['queue'],_0x4ee98));

},'stop':function(_0x143823,_0x298496,_0x1f7bb0){
var _0x32dc2c=function(_0x11f4ce){
var _0x8b26e9=_0x11f4ce['stop'];
delete _0x11f4ce['stop'],_0x8b26e9(_0x1f7bb0);

};
return'string'!=typeof _0x143823&&(_0x1f7bb0=_0x298496,_0x298496=_0x143823,_0x143823=void 0x0),_0x298496&&!0x1!==_0x143823&&this['queue'](_0x143823||'fx',[]),this['each'](function(){
var _0x14923b=!0x0,_0x32ae7f=null!=_0x143823&&_0x143823+'queueHooks',_0x2d4d88=_0x1ad812['timers'],_0x4a394b=_0x4e0999['get'](this);
if(_0x32ae7f)_0x4a394b[_0x32ae7f]&&_0x4a394b[_0x32ae7f]['stop']&&_0x32dc2c(_0x4a394b[_0x32ae7f]);
else{
for(_0x32ae7f in _0x4a394b)_0x4a394b[_0x32ae7f]&&_0x4a394b[_0x32ae7f]['stop']&&_0xbef7f9['test'](_0x32ae7f)&&_0x32dc2c(_0x4a394b[_0x32ae7f]);

}for(_0x32ae7f=_0x2d4d88['length'];
_0x32ae7f--;
)_0x2d4d88[_0x32ae7f]['elem']!==this||null!=_0x143823&&_0x2d4d88[_0x32ae7f]['queue']!==_0x143823||(_0x2d4d88[_0x32ae7f]['anim']['stop'](_0x1f7bb0),_0x14923b=!0x1,_0x2d4d88['splice'](_0x32ae7f,0x1));
!_0x14923b&&_0x1f7bb0||_0x1ad812['dequeue'](this,_0x143823);

});

},'finish':function(_0x1811ce){
return!0x1!==_0x1811ce&&(_0x1811ce=_0x1811ce||'fx'),this['each'](function(){
var _0x5506ae,_0x1e13fc=_0x4e0999['get'](this),_0x50aa28=_0x1e13fc[_0x1811ce+'queue'];
_0x5506ae=_0x1e13fc[_0x1811ce+'queueHooks'];
var _0x3473a1=_0x1ad812['timers'],_0x2280ca=_0x50aa28?_0x50aa28['length']:0x0;
_0x1e13fc['finish']=!0x0,_0x1ad812['queue'](this,_0x1811ce,[]),_0x5506ae&&_0x5506ae['stop']&&_0x5506ae['stop']['call'](this,!0x0);
for(_0x5506ae=_0x3473a1['length'];
_0x5506ae--;
)_0x3473a1[_0x5506ae]['elem']===this&&_0x3473a1[_0x5506ae]['queue']===_0x1811ce&&(_0x3473a1[_0x5506ae]['anim']['stop'](!0x0),_0x3473a1['splice'](_0x5506ae,0x1));
for(_0x5506ae=0x0;
_0x5506ae<_0x2280ca;
_0x5506ae++)_0x50aa28[_0x5506ae]&&_0x50aa28[_0x5506ae]['finish']&&_0x50aa28[_0x5506ae]['finish']['call'](this);
delete _0x1e13fc['finish'];

});

}
}),_0x1ad812['each'](['toggle','show','hide'],function(_0x3065d6,_0x26e320){
var _0x1f3eeb=_0x1ad812['fn'][_0x26e320];
_0x1ad812['fn'][_0x26e320]=function(_0xa0a184,_0x33ba07,_0x3c07b2){
return null==_0xa0a184||'boolean'==typeof _0xa0a184?_0x1f3eeb['apply'](this,arguments):this['animate'](_0x4ff9d5(_0x26e320,!0x0),_0xa0a184,_0x33ba07,_0x3c07b2);

};

}),_0x1ad812['each']({
'slideDown':_0x4ff9d5('show'),'slideUp':_0x4ff9d5('hide'),'slideToggle':_0x4ff9d5('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x51ce8a,_0x470a83){
_0x1ad812['fn'][_0x51ce8a]=function(_0x3ea997,_0x2b5c2a,_0x40f5ad){
return this['animate'](_0x470a83,_0x3ea997,_0x2b5c2a,_0x40f5ad);

};

}),_0x1ad812['timers']=[],_0x1ad812['fx']['tick']=function(){
var _0x31906e,_0x686014=0x0,_0x3e3b91=_0x1ad812['timers'];
for(_0x4d2570=_0x1ad812['now']();
_0x686014<_0x3e3b91['length'];
_0x686014++)_0x31906e=_0x3e3b91[_0x686014],_0x31906e()||_0x3e3b91[_0x686014]!==_0x31906e||_0x3e3b91['splice'](_0x686014--,0x1);
_0x3e3b91['length']||_0x1ad812['fx']['stop'](),_0x4d2570=void 0x0;

},_0x1ad812['fx']['timer']=function(_0x2214fc){
_0x1ad812['timers']['push'](_0x2214fc),_0x1ad812['fx']['start']();

},_0x1ad812['fx']['interval']=0xd,_0x1ad812['fx']['start']=function(){
_0xa250a5||(_0xa250a5=!0x0,_0x13613a());

},_0x1ad812['fx']['stop']=function(){
_0xa250a5=null;

},_0x1ad812['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
},_0x1ad812['fn']['delay']=function(_0x2d5f25,_0x5ea68d){
return _0x2d5f25=_0x1ad812['fx']?_0x1ad812['fx']['speeds'][_0x2d5f25]||_0x2d5f25:_0x2d5f25,_0x5ea68d=_0x5ea68d||'fx',this['queue'](_0x5ea68d,function(_0x47f139,_0x3f0917){
var _0xc55fa2=_0x1105ce['setTimeout'](_0x47f139,_0x2d5f25);
_0x3f0917['stop']=function(){
_0x1105ce['clearTimeout'](_0xc55fa2);

};

});

};
var _0x175bcd=_0x15617c['createElement']('input'),_0x1666b0=_0x15617c['createElement']('select')['appendChild'](_0x15617c['createElement']('option'));
_0x175bcd['type']='checkbox',_0x17c233['checkOn']=''!==_0x175bcd['value'],_0x17c233['optSelected']=_0x1666b0['selected'],_0x175bcd=_0x15617c['createElement']('input'),_0x175bcd['value']='t',_0x175bcd['type']='radio',_0x17c233['radioValue']='t'===_0x175bcd['value'];
var _0x275fc1,_0xf30f13=_0x1ad812['expr']['attrHandle'];
_0x1ad812['fn']['extend']({
'attr':function(_0x372930,_0x50d44c){
return _0x1672cc(this,_0x1ad812['attr'],_0x372930,_0x50d44c,0x1<arguments['length']);

},'removeAttr':function(_0x4d34a6){
return this['each'](function(){
_0x1ad812['removeAttr'](this,_0x4d34a6);

});

}
}),_0x1ad812['extend']({
'attr':function(_0x5bc984,_0x55a3bc,_0x4d2bc7){
var _0x2c9c7e,_0x3f4923,_0x2144d2=_0x5bc984['nodeType'];
if(0x3!==_0x2144d2&&0x8!==_0x2144d2&&0x2!==_0x2144d2)return'undefined'==typeof _0x5bc984['getAttribute']?_0x1ad812['prop'](_0x5bc984,_0x55a3bc,_0x4d2bc7):(0x1===_0x2144d2&&_0x1ad812['isXMLDoc'](_0x5bc984)||(_0x3f4923=_0x1ad812['attrHooks'][_0x55a3bc['toLowerCase']()]||(_0x1ad812['expr']['match']['bool']['test'](_0x55a3bc)?_0x275fc1:void 0x0)),void 0x0!==_0x4d2bc7?null===_0x4d2bc7?void _0x1ad812['removeAttr'](_0x5bc984,_0x55a3bc):_0x3f4923&&'set'in _0x3f4923&&void 0x0!==(_0x2c9c7e=_0x3f4923['set'](_0x5bc984,_0x4d2bc7,_0x55a3bc))?_0x2c9c7e:(_0x5bc984['setAttribute'](_0x55a3bc,_0x4d2bc7+''),_0x4d2bc7):_0x3f4923&&'get'in _0x3f4923&&null!==(_0x2c9c7e=_0x3f4923['get'](_0x5bc984,_0x55a3bc))?_0x2c9c7e:(_0x2c9c7e=_0x1ad812['find']['attr'](_0x5bc984,_0x55a3bc),null==_0x2c9c7e?void 0x0:_0x2c9c7e));

},'attrHooks':{
'type':{
'set':function(_0x213dae,_0x499f77){
if(!_0x17c233['radioValue']&&'radio'===_0x499f77&&_0x598fbf(_0x213dae,'input')){
var _0x42da87=_0x213dae['value'];
return _0x213dae['setAttribute']('type',_0x499f77),_0x42da87&&(_0x213dae['value']=_0x42da87),_0x499f77;

}
}
}
},'removeAttr':function(_0x1446fd,_0xd144ff){
var _0x2f9eaa,_0x540b38=0x0,_0x40825b=_0xd144ff&&_0xd144ff['match'](_0x2625bc);
if(_0x40825b&&0x1===_0x1446fd['nodeType']){
for(;
_0x2f9eaa=_0x40825b[_0x540b38++];
)_0x1446fd['removeAttribute'](_0x2f9eaa);

}
}
}),_0x275fc1={
'set':function(_0x44acbd,_0x161baf,_0x30ec7f){
return!0x1===_0x161baf?_0x1ad812['removeAttr'](_0x44acbd,_0x30ec7f):_0x44acbd['setAttribute'](_0x30ec7f,_0x30ec7f),_0x30ec7f;

}
},_0x1ad812['each'](_0x1ad812['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x49d54d,_0x658227){
var _0x29e932=_0xf30f13[_0x658227]||_0x1ad812['find']['attr'];
_0xf30f13[_0x658227]=function(_0x2ac586,_0x4e7376,_0x28e1c1){
var _0x2113b0,_0xc7cbec,_0x2f3a4a=_0x4e7376['toLowerCase']();
return _0x28e1c1||(_0xc7cbec=_0xf30f13[_0x2f3a4a],_0xf30f13[_0x2f3a4a]=_0x2113b0,_0x2113b0=null!=_0x29e932(_0x2ac586,_0x4e7376,_0x28e1c1)?_0x2f3a4a:null,_0xf30f13[_0x2f3a4a]=_0xc7cbec),_0x2113b0;

};

});
var _0x43d2c8=/^(?:input|select|textarea|button)$/i,_0x5c803e=/^(?:a|area)$/i;
_0x1ad812['fn']['extend']({
'prop':function(_0x499602,_0x75d8bc){
return _0x1672cc(this,_0x1ad812['prop'],_0x499602,_0x75d8bc,0x1<arguments['length']);

},'removeProp':function(_0x575ead){
return this['each'](function(){
delete this[_0x1ad812['propFix'][_0x575ead]||_0x575ead];

});

}
}),_0x1ad812['extend']({
'prop':function(_0x3bd569,_0x317d9f,_0x1e11db){
var _0x58a3a5,_0x580cfa,_0x18784e=_0x3bd569['nodeType'];
if(0x3!==_0x18784e&&0x8!==_0x18784e&&0x2!==_0x18784e)return 0x1===_0x18784e&&_0x1ad812['isXMLDoc'](_0x3bd569)||(_0x317d9f=_0x1ad812['propFix'][_0x317d9f]||_0x317d9f,_0x580cfa=_0x1ad812['propHooks'][_0x317d9f]),void 0x0!==_0x1e11db?_0x580cfa&&'set'in _0x580cfa&&void 0x0!==(_0x58a3a5=_0x580cfa['set'](_0x3bd569,_0x1e11db,_0x317d9f))?_0x58a3a5:_0x3bd569[_0x317d9f]=_0x1e11db:_0x580cfa&&'get'in _0x580cfa&&null!==(_0x58a3a5=_0x580cfa['get'](_0x3bd569,_0x317d9f))?_0x58a3a5:_0x3bd569[_0x317d9f];

},'propHooks':{
'tabIndex':{
'get':function(_0x85ba0d){
var _0x405069=_0x1ad812['find']['attr'](_0x85ba0d,'tabindex');
return _0x405069?parseInt(_0x405069,0xa):_0x43d2c8['test'](_0x85ba0d['nodeName'])||_0x5c803e['test'](_0x85ba0d['nodeName'])&&_0x85ba0d['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
}),_0x17c233['optSelected']||(_0x1ad812['propHooks']['selected']={
'get':function(_0x299953){
return _0x299953=_0x299953['parentNode'],(_0x299953&&_0x299953['parentNode']&&_0x299953['parentNode']['selectedIndex'],null);

},'set':function(_0x483fb4){
_0x483fb4=_0x483fb4['parentNode'],_0x483fb4&&(_0x483fb4['selectedIndex'],_0x483fb4['parentNode']&&_0x483fb4['parentNode']['selectedIndex']);

}
}),_0x1ad812['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x1ad812['propFix'][this['toLowerCase']()]=this;

}),_0x1ad812['fn']['extend']({
'addClass':function(_0x8c04b2){
var _0x3bfa64,_0x5501e6,_0x51bd3f,_0x57d7f1,_0x5e55d9,_0x9dae59,_0x31099e=0x0;
if(_0x1ad812['isFunction'](_0x8c04b2))return this['each'](function(_0x32e303){
_0x1ad812(this)['addClass'](_0x8c04b2['call'](this,_0x32e303,_0x2db951(this)));

});
if('string'==typeof _0x8c04b2&&_0x8c04b2){
for(_0x3bfa64=_0x8c04b2['match'](_0x2625bc)||[];
_0x5501e6=this[_0x31099e++];
)if(_0x57d7f1=_0x2db951(_0x5501e6),_0x51bd3f=0x1===_0x5501e6['nodeType']&&'\x20'+_0x5f0d14(_0x57d7f1)+'\x20'){
for(_0x9dae59=0x0;
_0x5e55d9=_0x3bfa64[_0x9dae59++];
)0x0>_0x51bd3f['indexOf']('\x20'+_0x5e55d9+'\x20')&&(_0x51bd3f+=_0x5e55d9+'\x20');
_0x51bd3f=_0x5f0d14(_0x51bd3f),_0x57d7f1!==_0x51bd3f&&_0x5501e6['setAttribute']('class',_0x51bd3f);

}
}return this;

},'removeClass':function(_0x143838){
var _0x40a05e,_0x3cc8dc,_0x2162bc,_0x50b59f,_0x529f41,_0x1abd23,_0x11a176=0x0;
if(_0x1ad812['isFunction'](_0x143838))return this['each'](function(_0x42645e){
_0x1ad812(this)['removeClass'](_0x143838['call'](this,_0x42645e,_0x2db951(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x143838&&_0x143838){
for(_0x40a05e=_0x143838['match'](_0x2625bc)||[];
_0x3cc8dc=this[_0x11a176++];
)if(_0x50b59f=_0x2db951(_0x3cc8dc),_0x2162bc=0x1===_0x3cc8dc['nodeType']&&'\x20'+_0x5f0d14(_0x50b59f)+'\x20'){
for(_0x1abd23=0x0;
_0x529f41=_0x40a05e[_0x1abd23++];
)for(;
-0x1<_0x2162bc['indexOf']('\x20'+_0x529f41+'\x20');
)_0x2162bc=_0x2162bc['replace']('\x20'+_0x529f41+'\x20','\x20');
_0x2162bc=_0x5f0d14(_0x2162bc),_0x50b59f!==_0x2162bc&&_0x3cc8dc['setAttribute']('class',_0x2162bc);

}
}return this;

},'toggleClass':function(_0x20f4c7,_0x8306e4){
var _0xb77e74=typeof _0x20f4c7;
return'boolean'==typeof _0x8306e4&&'string'===_0xb77e74?_0x8306e4?this['addClass'](_0x20f4c7):this['removeClass'](_0x20f4c7):_0x1ad812['isFunction'](_0x20f4c7)?this['each'](function(_0x4ed0cc){
_0x1ad812(this)['toggleClass'](_0x20f4c7['call'](this,_0x4ed0cc,_0x2db951(this),_0x8306e4),_0x8306e4);

}):this['each'](function(){
var _0x1cfc4c,_0x31cf15,_0x1830d5,_0x1e9ce3;
if('string'===_0xb77e74){
_0x31cf15=0x0,_0x1830d5=_0x1ad812(this);
for(_0x1e9ce3=_0x20f4c7['match'](_0x2625bc)||[];
_0x1cfc4c=_0x1e9ce3[_0x31cf15++];
)_0x1830d5['hasClass'](_0x1cfc4c)?_0x1830d5['removeClass'](_0x1cfc4c):_0x1830d5['addClass'](_0x1cfc4c);

}else void 0x0!==_0x20f4c7&&'boolean'!==_0xb77e74||(_0x1cfc4c=_0x2db951(this),_0x1cfc4c&&_0x4e0999['set'](this,'__className__',_0x1cfc4c),this['setAttribute']&&this['setAttribute']('class',_0x1cfc4c||!0x1===_0x20f4c7?'':_0x4e0999['get'](this,'__className__')||''));

});

},'hasClass':function(_0x1b18f2){
var _0x8b64d4,_0x2ad9d6=0x0;
for(_0x1b18f2='\x20'+_0x1b18f2+'\x20';
_0x8b64d4=this[_0x2ad9d6++];
)if(0x1===_0x8b64d4['nodeType']&&-0x1<('\x20'+_0x5f0d14(_0x2db951(_0x8b64d4))+'\x20')['indexOf'](_0x1b18f2))return!0x0;
return!0x1;

}
});
var _0x315959=/\r/g;
_0x1ad812['fn']['extend']({
'val':function(_0x410d04){
var _0x2de269,_0x7b241b,_0x4a90b7,_0x494f2c=this[0x0];
if(arguments['length'])return _0x4a90b7=_0x1ad812['isFunction'](_0x410d04),this['each'](function(_0x5aafe8){
var _0x592d1b;
0x1===this['nodeType']&&(_0x592d1b=_0x4a90b7?_0x410d04['call'](this,_0x5aafe8,_0x1ad812(this)['val']()):_0x410d04,null==_0x592d1b?_0x592d1b='':'number'==typeof _0x592d1b?_0x592d1b+='':Array['isArray'](_0x592d1b)&&(_0x592d1b=_0x1ad812['map'](_0x592d1b,function(_0x29d6c6){
return null==_0x29d6c6?'':_0x29d6c6+'';

})),_0x2de269=_0x1ad812['valHooks'][this['type']]||_0x1ad812['valHooks'][this['nodeName']['toLowerCase']()],_0x2de269&&'set'in _0x2de269&&void 0x0!==_0x2de269['set'](this,_0x592d1b,'value')||(this['value']=_0x592d1b));

});
if(_0x494f2c)return _0x2de269=_0x1ad812['valHooks'][_0x494f2c['type']]||_0x1ad812['valHooks'][_0x494f2c['nodeName']['toLowerCase']()],_0x2de269&&'get'in _0x2de269&&void 0x0!==(_0x7b241b=_0x2de269['get'](_0x494f2c,'value'))?_0x7b241b:(_0x7b241b=_0x494f2c['value'],'string'==typeof _0x7b241b?_0x7b241b['replace'](_0x315959,''):null==_0x7b241b?'':_0x7b241b);

}
}),_0x1ad812['extend']({
'valHooks':{
'option':{
'get':function(_0x21a25b){
var _0x1f4872=_0x1ad812['find']['attr'](_0x21a25b,'value');
return null!=_0x1f4872?_0x1f4872:_0x5f0d14(_0x1ad812['text'](_0x21a25b));

}
},'select':{
'get':function(_0x2f3454){
var _0x307a9e,_0x2c8b68,_0x3b3e81=_0x2f3454['options'],_0x2c18a9=_0x2f3454['selectedIndex'],_0x22e893='select-one'===_0x2f3454['type'],_0x2499f4=_0x22e893?null:[],_0x41a547=_0x22e893?_0x2c18a9+0x1:_0x3b3e81['length'];
for(_0x2c8b68=0x0>_0x2c18a9?_0x41a547:_0x22e893?_0x2c18a9:0x0;
_0x2c8b68<_0x41a547;
_0x2c8b68++)if(_0x307a9e=_0x3b3e81[_0x2c8b68],(_0x307a9e['selected']||_0x2c8b68===_0x2c18a9)&&!_0x307a9e['disabled']&&(!_0x307a9e['parentNode']['disabled']||!_0x598fbf(_0x307a9e['parentNode'],'optgroup'))){
if(_0x2f3454=_0x1ad812(_0x307a9e)['val'](),_0x22e893)return _0x2f3454;
_0x2499f4['push'](_0x2f3454);

}return _0x2499f4;

},'set':function(_0x49e862,_0x1e8ef9){
for(var _0x5cd6b7,_0xb12c9a,_0x1a7d5d=_0x49e862['options'],_0x5e1365=_0x1ad812['makeArray'](_0x1e8ef9),_0x47a6ae=_0x1a7d5d['length'];
_0x47a6ae--;
)_0xb12c9a=_0x1a7d5d[_0x47a6ae],(_0xb12c9a['selected']=-0x1<_0x1ad812['inArray'](_0x1ad812['valHooks']['option']['get'](_0xb12c9a),_0x5e1365))&&(_0x5cd6b7=!0x0);
return _0x5cd6b7||(_0x49e862['selectedIndex']=-0x1),_0x5e1365;

}
}
}
}),_0x1ad812['each'](['radio','checkbox'],function(){
_0x1ad812['valHooks'][this]={
'set':function(_0x3bb265,_0x30d882){
if(Array['isArray'](_0x30d882))return _0x3bb265['checked']=-0x1<_0x1ad812['inArray'](_0x1ad812(_0x3bb265)['val'](),_0x30d882);

}
},_0x17c233['checkOn']||(_0x1ad812['valHooks'][this]['get']=function(_0x231669){
return null===_0x231669['getAttribute']('value')?'on':_0x231669['value'];

});

});
var _0x16876b=/^(?:focusinfocus|focusoutblur)$/;
_0x1ad812['extend'](_0x1ad812['event'],{
'trigger':function(_0x5f2a82,_0x2561b6,_0x2e2a44,_0x148c08){
var _0xfa7f12,_0x553400,_0x48e8aa,_0x3fc04e,_0x194d3f,_0x3294b7,_0x144b7a,_0x560794=[_0x2e2a44||_0x15617c],_0x465c45=_0x3f1622['call'](_0x5f2a82,'type')?_0x5f2a82['type']:_0x5f2a82;
_0xfa7f12=_0x3f1622['call'](_0x5f2a82,'namespace')?_0x5f2a82['namespace']['split']('.'):[];
if(_0x553400=_0x48e8aa=_0x2e2a44=_0x2e2a44||_0x15617c,0x3!==_0x2e2a44['nodeType']&&0x8!==_0x2e2a44['nodeType']&&!_0x16876b['test'](_0x465c45+_0x1ad812['event']['triggered'])&&(-0x1<_0x465c45['indexOf']('.')&&(_0xfa7f12=_0x465c45['split']('.'),_0x465c45=_0xfa7f12['shift'](),_0xfa7f12['sort']()),_0x194d3f=0x0>_0x465c45['indexOf'](':')&&'on'+_0x465c45,_0x5f2a82=_0x5f2a82[_0x1ad812['expando']]?_0x5f2a82:new _0x1ad812['Event'](_0x465c45,'object'==typeof _0x5f2a82&&_0x5f2a82),_0x5f2a82['isTrigger']=_0x148c08?0x2:0x3,_0x5f2a82['namespace']=_0xfa7f12['join']('.'),_0x5f2a82['rnamespace']=_0x5f2a82['namespace']?RegExp('(^|\x5c.)'+_0xfa7f12['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x5f2a82['result']=void 0x0,_0x5f2a82['target']||(_0x5f2a82['target']=_0x2e2a44),_0x2561b6=null==_0x2561b6?[_0x5f2a82]:_0x1ad812['makeArray'](_0x2561b6,[_0x5f2a82]),_0x144b7a=_0x1ad812['event']['special'][_0x465c45]||{

},_0x148c08||!_0x144b7a['trigger']||!0x1!==_0x144b7a['trigger']['apply'](_0x2e2a44,_0x2561b6))){
if(!_0x148c08&&!_0x144b7a['noBubble']&&!_0x1ad812['isWindow'](_0x2e2a44)){
_0x3fc04e=_0x144b7a['delegateType']||_0x465c45;
for(_0x16876b['test'](_0x3fc04e+_0x465c45)||(_0x553400=_0x553400['parentNode']);
_0x553400;
_0x553400=_0x553400['parentNode'])_0x560794['push'](_0x553400),_0x48e8aa=_0x553400;
_0x48e8aa===(_0x2e2a44['ownerDocument']||_0x15617c)&&_0x560794['push'](_0x48e8aa['defaultView']||_0x48e8aa['parentWindow']||_0x1105ce);

}for(_0xfa7f12=0x0;
(_0x553400=_0x560794[_0xfa7f12++])&&!_0x5f2a82['isPropagationStopped']();
)_0x5f2a82['type']=0x1<_0xfa7f12?_0x3fc04e:_0x144b7a['bindType']||_0x465c45,(_0x3294b7=(_0x4e0999['get'](_0x553400,'events')||{

})[_0x5f2a82['type']]&&_0x4e0999['get'](_0x553400,'handle'))&&_0x3294b7['apply'](_0x553400,_0x2561b6),(_0x3294b7=_0x194d3f&&_0x553400[_0x194d3f])&&_0x3294b7['apply']&&_0x2134d0(_0x553400)&&(_0x5f2a82['result']=_0x3294b7['apply'](_0x553400,_0x2561b6),!0x1===_0x5f2a82['result']&&_0x5f2a82['preventDefault']());
return _0x5f2a82['type']=_0x465c45,_0x148c08||_0x5f2a82['isDefaultPrevented']()||_0x144b7a['_default']&&!0x1!==_0x144b7a['_default']['apply'](_0x560794['pop'](),_0x2561b6)||!_0x2134d0(_0x2e2a44)||_0x194d3f&&_0x1ad812['isFunction'](_0x2e2a44[_0x465c45])&&!_0x1ad812['isWindow'](_0x2e2a44)&&(_0x48e8aa=_0x2e2a44[_0x194d3f],_0x48e8aa&&(_0x2e2a44[_0x194d3f]=null),_0x1ad812['event']['triggered']=_0x465c45,_0x2e2a44[_0x465c45](),_0x1ad812['event']['triggered']=void 0x0,_0x48e8aa&&(_0x2e2a44[_0x194d3f]=_0x48e8aa)),_0x5f2a82['result'];

}
},'simulate':function(_0x45d062,_0x2de9ee,_0x5445af){
_0x45d062=_0x1ad812['extend'](new _0x1ad812['Event'](),_0x5445af,{
'type':_0x45d062,'isSimulated':!0x0
}),_0x1ad812['event']['trigger'](_0x45d062,null,_0x2de9ee);

}
}),_0x1ad812['fn']['extend']({
'trigger':function(_0x48917f,_0xe1e5ad){
return this['each'](function(){
_0x1ad812['event']['trigger'](_0x48917f,_0xe1e5ad,this);

});

},'triggerHandler':function(_0x25e931,_0x1b4566){
var _0x183430=this[0x0];
if(_0x183430)return _0x1ad812['event']['trigger'](_0x25e931,_0x1b4566,_0x183430,!0x0);

}
}),_0x1ad812['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x331f07,_0x1f9914){
_0x1ad812['fn'][_0x1f9914]=function(_0x3d26fa,_0x1fc0dc){
return 0x0<arguments['length']?this['on'](_0x1f9914,null,_0x3d26fa,_0x1fc0dc):this['trigger'](_0x1f9914);

};

}),_0x1ad812['fn']['extend']({
'hover':function(_0x29ee2a,_0x106f61){
return this['mouseenter'](_0x29ee2a)['mouseleave'](_0x106f61||_0x29ee2a);

}
}),_0x17c233['focusin']='onfocusin'in _0x1105ce,_0x17c233['focusin']||_0x1ad812['each']({
'focus':'focusin','blur':'focusout'
},function(_0x31a5b3,_0x27205b){
var _0x59b63b=function(_0x33178d){
_0x1ad812['event']['simulate'](_0x27205b,_0x33178d['target'],_0x1ad812['event']['fix'](_0x33178d));

};
_0x1ad812['event']['special'][_0x27205b]={
'setup':function(){
var _0x2b08a5=this['ownerDocument']||this,_0x437f79=_0x4e0999['access'](_0x2b08a5,_0x27205b);
_0x437f79||_0x2b08a5['addEventListener'](_0x31a5b3,_0x59b63b,!0x0),_0x4e0999['access'](_0x2b08a5,_0x27205b,(_0x437f79||0x0)+0x1);

},'teardown':function(){
var _0x3aa477=this['ownerDocument']||this,_0x4bd5d9=_0x4e0999['access'](_0x3aa477,_0x27205b)-0x1;
_0x4bd5d9?_0x4e0999['access'](_0x3aa477,_0x27205b,_0x4bd5d9):(_0x3aa477['removeEventListener'](_0x31a5b3,_0x59b63b,!0x0),_0x4e0999['remove'](_0x3aa477,_0x27205b));

}
};

});
var _0x17d4e7=_0x1105ce['location'],_0x4bcea9=_0x1ad812['now'](),_0x445fab=/\?/;
_0x1ad812['parseXML']=function(_0x59075f){
var _0x1fb2de;
if(!_0x59075f||'string'!=typeof _0x59075f)return null;
try{
_0x1fb2de=new _0x1105ce['DOMParser']()['parseFromString'](_0x59075f,'text/xml');

}catch(_0x18de04){
_0x1fb2de=void 0x0;

}return _0x1fb2de&&!_0x1fb2de['getElementsByTagName']('parsererror')['length']||_0x1ad812['error']('Invalid\x20XML:\x20'+_0x59075f),_0x1fb2de;

};
var _0x3c62bc=/\[\]$/,_0x2fd341=/\r?\n/g,_0x1a970a=/^(?:submit|button|image|reset|file)$/i,_0x4d8ec3=/^(?:input|select|textarea|keygen)/i;
_0x1ad812['param']=function(_0x1cba3c,_0x298332){
var _0x22a30d,_0x20e582=[],_0x4568e2=function(_0x3009f2,_0x5a4986){
var _0x540498=_0x1ad812['isFunction'](_0x5a4986)?_0x5a4986():_0x5a4986;
_0x20e582[_0x20e582['length']]=encodeURIComponent(_0x3009f2)+'='+encodeURIComponent(null==_0x540498?'':_0x540498);

};
if(Array['isArray'](_0x1cba3c)||_0x1cba3c['jquery']&&!_0x1ad812['isPlainObject'](_0x1cba3c))_0x1ad812['each'](_0x1cba3c,function(){
_0x4568e2(this['name'],this['value']);

});
else{
for(_0x22a30d in _0x1cba3c)_0x3711a1(_0x22a30d,_0x1cba3c[_0x22a30d],_0x298332,_0x4568e2);

}return _0x20e582['join']('&');

},_0x1ad812['fn']['extend']({
'serialize':function(){
return _0x1ad812['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xe2e181=_0x1ad812['prop'](this,'elements');
return _0xe2e181?_0x1ad812['makeArray'](_0xe2e181):this;

})['filter'](function(){
var _0x2cd168=this['type'];
return this['name']&&!_0x1ad812(this)['is'](':disabled')&&_0x4d8ec3['test'](this['nodeName'])&&!_0x1a970a['test'](_0x2cd168)&&(this['checked']||!_0x144a20['test'](_0x2cd168));

})['map'](function(_0x12c1db,_0x34566a){
var _0x34969c=_0x1ad812(this)['val']();
return null==_0x34969c?null:Array['isArray'](_0x34969c)?_0x1ad812['map'](_0x34969c,function(_0x5be813){
return{
'name':_0x34566a['name'],'value':_0x5be813['replace'](_0x2fd341,'\x0d\x0a')
};

}):{
'name':_0x34566a['name'],'value':_0x34969c['replace'](_0x2fd341,'\x0d\x0a')
};

})['get']();

}
});
var _0x428ee4=/%20/g,_0x4bf909=/#.*$/,_0x4c88b6=/([?&])_=[^&]*/,_0xfcfebf=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x30c635=/^(?:GET|HEAD)$/,_0x414d0e=/^\/\//,_0x101ba2={

},_0x304cd9={

},_0x15cb2a='*/'['concat']('*'),_0x36fcd3=_0x15617c['createElement']('a');
_0x36fcd3['href']=_0x17d4e7['href'],_0x1ad812['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x17d4e7['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x17d4e7['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x15cb2a,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x1ad812['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x289256,_0x5b0565){
return _0x5b0565?_0x2ef3e4(_0x2ef3e4(_0x289256,_0x1ad812['ajaxSettings']),_0x5b0565):_0x2ef3e4(_0x1ad812['ajaxSettings'],_0x289256);

},'ajaxPrefilter':_0x1efe9b(_0x101ba2),'ajaxTransport':_0x1efe9b(_0x304cd9),'ajax':function(_0x4391e3,_0x5b13b3){
function _0x40c492(_0x230541,_0x7e7aba,_0x57c6b6,_0x514a7a){
var _0x234d44,_0x56848e,_0x496a64,_0x575894,_0x68c303=_0x7e7aba;
if(!_0x598aed){
_0x598aed=!0x0,_0x4aa1b9&&_0x1105ce['clearTimeout'](_0x4aa1b9),_0x5322cb=void 0x0,_0x1d1170=_0x514a7a||'',_0x3d18a5['readyState']=0x0<_0x230541?0x4:0x0,_0x514a7a=0xc8<=_0x230541&&0x12c>_0x230541||0x130===_0x230541;
if(_0x57c6b6){
_0x496a64=_0x7ef30f;
for(var _0x155784=_0x3d18a5,_0x2a1ebb,_0x31c01b,_0x1f1e18,_0x59b311,_0x19b6e3=_0x496a64['contents'],_0x4b2378=_0x496a64['dataTypes'];
'*'===_0x4b2378[0x0];
)_0x4b2378['shift'](),void 0x0===_0x2a1ebb&&(_0x2a1ebb=_0x496a64['mimeType']||_0x155784['getResponseHeader']('Content-Type'));
if(_0x2a1ebb){
for(_0x31c01b in _0x19b6e3)if(_0x19b6e3[_0x31c01b]&&_0x19b6e3[_0x31c01b]['test'](_0x2a1ebb)){
_0x4b2378['unshift'](_0x31c01b);
break;

}
}if(_0x4b2378[0x0]in _0x57c6b6)_0x1f1e18=_0x4b2378[0x0];
else{
for(_0x31c01b in _0x57c6b6){
if(!_0x4b2378[0x0]||_0x496a64['converters'][_0x31c01b+'\x20'+_0x4b2378[0x0]]){
_0x1f1e18=_0x31c01b;
break;

}_0x59b311||(_0x59b311=_0x31c01b);

}_0x1f1e18=_0x1f1e18||_0x59b311;

}_0x496a64=_0x57c6b6=_0x1f1e18?(_0x1f1e18!==_0x4b2378[0x0]&&_0x4b2378['unshift'](_0x1f1e18),_0x57c6b6[_0x1f1e18]):void 0x0;

}var _0x287449;
_0x42cbf9:{
_0x57c6b6=_0x7ef30f,_0x2a1ebb=_0x496a64,_0x31c01b=_0x3d18a5,_0x1f1e18=_0x514a7a;
var _0x1f7fc8,_0x3ec8e1,_0x16bda0;
_0x496a64={

},_0x155784=_0x57c6b6['dataTypes']['slice']();
if(_0x155784[0x1]){
for(_0x1f7fc8 in _0x57c6b6['converters'])_0x496a64[_0x1f7fc8['toLowerCase']()]=_0x57c6b6['converters'][_0x1f7fc8];

}for(_0x59b311=_0x155784['shift']();
_0x59b311;
)if(_0x57c6b6['responseFields'][_0x59b311]&&(_0x31c01b[_0x57c6b6['responseFields'][_0x59b311]]=_0x2a1ebb),!_0x16bda0&&_0x1f1e18&&_0x57c6b6['dataFilter']&&(_0x2a1ebb=_0x57c6b6['dataFilter'](_0x2a1ebb,_0x57c6b6['dataType'])),_0x16bda0=_0x59b311,_0x59b311=_0x155784['shift']()){
if('*'===_0x59b311)_0x59b311=_0x16bda0;
else{
if('*'!==_0x16bda0&&_0x16bda0!==_0x59b311){
if(_0x1f7fc8=_0x496a64[_0x16bda0+'\x20'+_0x59b311]||_0x496a64['*\x20'+_0x59b311],!_0x1f7fc8){
for(_0x287449 in _0x496a64)if(_0x3ec8e1=_0x287449['split']('\x20'),_0x3ec8e1[0x1]===_0x59b311&&(_0x1f7fc8=_0x496a64[_0x16bda0+'\x20'+_0x3ec8e1[0x0]]||_0x496a64['*\x20'+_0x3ec8e1[0x0]])){
!0x0===_0x1f7fc8?_0x1f7fc8=_0x496a64[_0x287449]:!0x0!==_0x496a64[_0x287449]&&(_0x59b311=_0x3ec8e1[0x0],_0x155784['unshift'](_0x3ec8e1[0x1]));
break;

}
}if(!0x0!==_0x1f7fc8){
if(_0x1f7fc8&&_0x57c6b6['throws'])_0x2a1ebb=_0x1f7fc8(_0x2a1ebb);
else try{
_0x2a1ebb=_0x1f7fc8(_0x2a1ebb);

}catch(_0x495c4f){
_0x287449={
'state':'parsererror','error':_0x1f7fc8?_0x495c4f:'No\x20conversion\x20from\x20'+_0x16bda0+'\x20to\x20'+_0x59b311
};
break _0x42cbf9;

}
}
}
}
}_0x287449={
'state':'success','data':_0x2a1ebb
};

}_0x496a64=_0x287449,_0x514a7a?(_0x7ef30f['ifModified']&&(_0x575894=_0x3d18a5['getResponseHeader']('Last-Modified'),_0x575894&&(_0x1ad812['lastModified'][_0x578d1d]=_0x575894),_0x575894=_0x3d18a5['getResponseHeader']('etag'),_0x575894&&(_0x1ad812['etag'][_0x578d1d]=_0x575894)),0xcc===_0x230541||'HEAD'===_0x7ef30f['type']?_0x68c303='nocontent':0x130===_0x230541?_0x68c303='notmodified':(_0x68c303=_0x496a64['state'],_0x234d44=_0x496a64['data'],_0x56848e=_0x496a64['error'],_0x514a7a=!_0x56848e)):(_0x56848e=_0x68c303,!_0x230541&&_0x68c303||(_0x68c303='error',0x0>_0x230541&&(_0x230541=0x0))),_0x3d18a5['status']=_0x230541,_0x3d18a5['statusText']=(_0x7e7aba||_0x68c303)+'',_0x514a7a?_0x3c935f['resolveWith'](_0x546c9d,[_0x234d44,_0x68c303,_0x3d18a5]):_0x3c935f['rejectWith'](_0x546c9d,[_0x3d18a5,_0x68c303,_0x56848e]),_0x3d18a5['statusCode'](_0x4aca55),_0x4aca55=void 0x0,_0x6f3c79&&_0xce04f3['trigger'](_0x514a7a?'ajaxSuccess':'ajaxError',[_0x3d18a5,_0x7ef30f,_0x514a7a?_0x234d44:_0x56848e]),_0x18cf84['fireWith'](_0x546c9d,[_0x3d18a5,_0x68c303]),_0x6f3c79&&(_0xce04f3['trigger']('ajaxComplete',[_0x3d18a5,_0x7ef30f]),--_0x1ad812['active']||_0x1ad812['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x4391e3&&(_0x5b13b3=_0x4391e3,_0x4391e3=void 0x0),_0x5b13b3=_0x5b13b3||{

};
var _0x5322cb,_0x578d1d,_0x1d1170,_0x156bfc,_0x4aa1b9,_0x59994e,_0x598aed,_0x6f3c79,_0x352054,_0x756f8f,_0x7ef30f=_0x1ad812['ajaxSetup']({

},_0x5b13b3),_0x546c9d=_0x7ef30f['context']||_0x7ef30f,_0xce04f3=_0x7ef30f['context']&&(_0x546c9d['nodeType']||_0x546c9d['jquery'])?_0x1ad812(_0x546c9d):_0x1ad812['event'],_0x3c935f=_0x1ad812['Deferred'](),_0x18cf84=_0x1ad812['Callbacks']('once\x20memory'),_0x4aca55=_0x7ef30f['statusCode']||{

},_0x1b3284={

},_0x468fad={

},_0x3934ad='canceled',_0x3d18a5={
'readyState':0x0,'getResponseHeader':function(_0x40e86a){
var _0x462705;
if(_0x598aed){
if(!_0x156bfc){
for(_0x156bfc={

};
_0x462705=_0xfcfebf['exec'](_0x1d1170);
)_0x156bfc[_0x462705[0x1]['toLowerCase']()]=_0x462705[0x2];

}_0x462705=_0x156bfc[_0x40e86a['toLowerCase']()];

}return null==_0x462705?null:_0x462705;

},'getAllResponseHeaders':function(){
return _0x598aed?_0x1d1170:null;

},'setRequestHeader':function(_0x19fba9,_0x452c45){
return null==_0x598aed&&(_0x19fba9=_0x468fad[_0x19fba9['toLowerCase']()]=_0x468fad[_0x19fba9['toLowerCase']()]||_0x19fba9,_0x1b3284[_0x19fba9]=_0x452c45),this;

},'overrideMimeType':function(_0x33ab4e){
return null==_0x598aed&&(_0x7ef30f['mimeType']=_0x33ab4e),this;

},'statusCode':function(_0x31c34c){
var _0x41751d;
if(_0x31c34c){
if(_0x598aed)_0x3d18a5['always'](_0x31c34c[_0x3d18a5['status']]);
else{
for(_0x41751d in _0x31c34c)_0x4aca55[_0x41751d]=[_0x4aca55[_0x41751d],_0x31c34c[_0x41751d]];

}
}return this;

},'abort':function(_0x1be651){
return _0x1be651=_0x1be651||_0x3934ad,(_0x5322cb&&_0x5322cb['abort'](_0x1be651),_0x40c492(0x0,_0x1be651),this);

}
};
if(_0x3c935f['promise'](_0x3d18a5),_0x7ef30f['url']=((_0x4391e3||_0x7ef30f['url']||_0x17d4e7['href'])+'')['replace'](_0x414d0e,_0x17d4e7['protocol']+'//'),_0x7ef30f['type']=_0x5b13b3['method']||_0x5b13b3['type']||_0x7ef30f['method']||_0x7ef30f['type'],_0x7ef30f['dataTypes']=(_0x7ef30f['dataType']||'*')['toLowerCase']()['match'](_0x2625bc)||[''],null==_0x7ef30f['crossDomain']){
_0x59994e=_0x15617c['createElement']('a');
try{
_0x59994e['href']=_0x7ef30f['url'],_0x59994e['href']=_0x59994e['href'],_0x7ef30f['crossDomain']=_0x36fcd3['protocol']+'//'+_0x36fcd3['host']!=_0x59994e['protocol']+'//'+_0x59994e['host'];

}catch(_0x40cc74){
_0x7ef30f['crossDomain']=!0x0;

}
}if(_0x7ef30f['data']&&_0x7ef30f['processData']&&'string'!=typeof _0x7ef30f['data']&&(_0x7ef30f['data']=_0x1ad812['param'](_0x7ef30f['data'],_0x7ef30f['traditional'])),_0x1222d5(_0x101ba2,_0x7ef30f,_0x5b13b3,_0x3d18a5),_0x598aed)return _0x3d18a5;
(_0x6f3c79=_0x1ad812['event']&&_0x7ef30f['global'])&&0x0===_0x1ad812['active']++&&_0x1ad812['event']['trigger']('ajaxStart'),_0x7ef30f['type']=_0x7ef30f['type']['toUpperCase'](),_0x7ef30f['hasContent']=!_0x30c635['test'](_0x7ef30f['type']),_0x578d1d=_0x7ef30f['url']['replace'](_0x4bf909,''),_0x7ef30f['hasContent']?_0x7ef30f['data']&&_0x7ef30f['processData']&&0x0===(_0x7ef30f['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x7ef30f['data']=_0x7ef30f['data']['replace'](_0x428ee4,'+')):(_0x756f8f=_0x7ef30f['url']['slice'](_0x578d1d['length']),_0x7ef30f['data']&&(_0x578d1d+=(_0x445fab['test'](_0x578d1d)?'&':'?')+_0x7ef30f['data'],delete _0x7ef30f['data']),!0x1===_0x7ef30f['cache']&&(_0x578d1d=_0x578d1d['replace'](_0x4c88b6,'$1'),_0x756f8f=(_0x445fab['test'](_0x578d1d)?'&':'?')+'_='+_0x4bcea9++ +_0x756f8f),_0x7ef30f['url']=_0x578d1d+_0x756f8f),_0x7ef30f['ifModified']&&(_0x1ad812['lastModified'][_0x578d1d]&&_0x3d18a5['setRequestHeader']('If-Modified-Since',_0x1ad812['lastModified'][_0x578d1d]),_0x1ad812['etag'][_0x578d1d]&&_0x3d18a5['setRequestHeader']('If-None-Match',_0x1ad812['etag'][_0x578d1d])),(_0x7ef30f['data']&&_0x7ef30f['hasContent']&&!0x1!==_0x7ef30f['contentType']||_0x5b13b3['contentType'])&&_0x3d18a5['setRequestHeader']('Content-Type',_0x7ef30f['contentType']),_0x3d18a5['setRequestHeader']('Accept',_0x7ef30f['dataTypes'][0x0]&&_0x7ef30f['accepts'][_0x7ef30f['dataTypes'][0x0]]?_0x7ef30f['accepts'][_0x7ef30f['dataTypes'][0x0]]+('*'!==_0x7ef30f['dataTypes'][0x0]?',\x20'+_0x15cb2a+';
\x20q=0.01':''):_0x7ef30f['accepts']['*']);
for(_0x352054 in _0x7ef30f['headers'])_0x3d18a5['setRequestHeader'](_0x352054,_0x7ef30f['headers'][_0x352054]);
if(_0x7ef30f['beforeSend']&&(!0x1===_0x7ef30f['beforeSend']['call'](_0x546c9d,_0x3d18a5,_0x7ef30f)||_0x598aed))return _0x3d18a5['abort']();
if(_0x3934ad='abort',_0x18cf84['add'](_0x7ef30f['complete']),_0x3d18a5['done'](_0x7ef30f['success']),_0x3d18a5['fail'](_0x7ef30f['error']),_0x5322cb=_0x1222d5(_0x304cd9,_0x7ef30f,_0x5b13b3,_0x3d18a5)){
if(_0x3d18a5['readyState']=0x1,_0x6f3c79&&_0xce04f3['trigger']('ajaxSend',[_0x3d18a5,_0x7ef30f]),_0x598aed)return _0x3d18a5;
_0x7ef30f['async']&&0x0<_0x7ef30f['timeout']&&(_0x4aa1b9=_0x1105ce['setTimeout'](function(){
_0x3d18a5['abort']('timeout');

},_0x7ef30f['timeout']));
try{
_0x598aed=!0x1,_0x5322cb['send'](_0x1b3284,_0x40c492);

}catch(_0x54a78f){
if(_0x598aed)throw _0x54a78f;
_0x40c492(-0x1,_0x54a78f);

}
}else _0x40c492(-0x1,'No\x20Transport');
return _0x3d18a5;

},'getJSON':function(_0x7eeb7c,_0x5b688c,_0x5dcc92){
return _0x1ad812['get'](_0x7eeb7c,_0x5b688c,_0x5dcc92,'json');

},'getScript':function(_0x30543a,_0x2ab391){
return _0x1ad812['get'](_0x30543a,void 0x0,_0x2ab391,'script');

}
}),_0x1ad812['each'](['get','post'],function(_0x50f333,_0x56f028){
_0x1ad812[_0x56f028]=function(_0x2ca400,_0x511f1d,_0x80c15d,_0xa775e8){
return _0x1ad812['isFunction'](_0x511f1d)&&(_0xa775e8=_0xa775e8||_0x80c15d,_0x80c15d=_0x511f1d,_0x511f1d=void 0x0),_0x1ad812['ajax'](_0x1ad812['extend']({
'url':_0x2ca400,'type':_0x56f028,'dataType':_0xa775e8,'data':_0x511f1d,'success':_0x80c15d
},_0x1ad812['isPlainObject'](_0x2ca400)&&_0x2ca400));

};

}),_0x1ad812['_evalUrl']=function(_0x43f667){
return _0x1ad812['ajax']({
'url':_0x43f667,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

},_0x1ad812['fn']['extend']({
'wrapAll':function(_0x4a6892){
var _0x2b7ab1;
return this[0x0]&&(_0x1ad812['isFunction'](_0x4a6892)&&(_0x4a6892=_0x4a6892['call'](this[0x0])),_0x2b7ab1=_0x1ad812(_0x4a6892,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x2b7ab1['insertBefore'](this[0x0]),_0x2b7ab1['map'](function(){
for(var _0x5bd22d=this;
_0x5bd22d['firstElementChild'];
)_0x5bd22d=_0x5bd22d['firstElementChild'];
return _0x5bd22d;

})['append'](this)),this;

},'wrapInner':function(_0x50281b){
return _0x1ad812['isFunction'](_0x50281b)?this['each'](function(_0x46ee30){
_0x1ad812(this)['wrapInner'](_0x50281b['call'](this,_0x46ee30));

}):this['each'](function(){
var _0x49e43c=_0x1ad812(this),_0x462b0a=_0x49e43c['contents']();
_0x462b0a['length']?_0x462b0a['wrapAll'](_0x50281b):_0x49e43c['append'](_0x50281b);

});

},'wrap':function(_0x332ba0){
var _0x4d23bc=_0x1ad812['isFunction'](_0x332ba0);
return this['each'](function(_0xf415b2){
_0x1ad812(this)['wrapAll'](_0x4d23bc?_0x332ba0['call'](this,_0xf415b2):_0x332ba0);

});

},'unwrap':function(_0x5c15bc){
return this['parent'](_0x5c15bc)['not']('body')['each'](function(){
_0x1ad812(this)['replaceWith'](this['childNodes']);

}),this;

}
}),_0x1ad812['expr']['pseudos']['hidden']=function(_0x13d1cc){
return!_0x1ad812['expr']['pseudos']['visible'](_0x13d1cc);

},_0x1ad812['expr']['pseudos']['visible']=function(_0x559ce3){
return!(!_0x559ce3['offsetWidth']&&!_0x559ce3['offsetHeight']&&!_0x559ce3['getClientRects']()['length']);

},_0x1ad812['ajaxSettings']['xhr']=function(){
try{
return new _0x1105ce['XMLHttpRequest']();

}catch(_0x3a3081){

}
};
var _0x257220={
'0':0xc8,0x4c7:0xcc
},_0x2330d9=_0x1ad812['ajaxSettings']['xhr']();
_0x17c233['cors']=!!_0x2330d9&&'withCredentials'in _0x2330d9,_0x17c233['ajax']=_0x2330d9=!!_0x2330d9,_0x1ad812['ajaxTransport'](function(_0x188966){
var _0x17f57d,_0x3fbbf3;
if(_0x17c233['cors']||_0x2330d9&&!_0x188966['crossDomain'])return{
'send':function(_0x552d00,_0x571792){
var _0xbc7dd1,_0xf12354=_0x188966['xhr']();
if(_0xf12354['open'](_0x188966['type'],_0x188966['url'],_0x188966['async'],_0x188966['username'],_0x188966['password']),_0x188966['xhrFields']){
for(_0xbc7dd1 in _0x188966['xhrFields'])_0xf12354[_0xbc7dd1]=_0x188966['xhrFields'][_0xbc7dd1];

}_0x188966['mimeType']&&_0xf12354['overrideMimeType']&&_0xf12354['overrideMimeType'](_0x188966['mimeType']),_0x188966['crossDomain']||_0x552d00['X-Requested-With']||(_0x552d00['X-Requested-With']='XMLHttpRequest');
for(_0xbc7dd1 in _0x552d00)_0xf12354['setRequestHeader'](_0xbc7dd1,_0x552d00[_0xbc7dd1]);
_0x17f57d=function(_0x1cc571){
return function(){
_0x17f57d&&(_0x17f57d=_0x3fbbf3=_0xf12354['onload']=_0xf12354['onerror']=_0xf12354['onabort']=_0xf12354['onreadystatechange']=null,'abort'===_0x1cc571?_0xf12354['abort']():'error'===_0x1cc571?'number'!=typeof _0xf12354['status']?_0x571792(0x0,'error'):_0x571792(_0xf12354['status'],_0xf12354['statusText']):_0x571792(_0x257220[_0xf12354['status']]||_0xf12354['status'],_0xf12354['statusText'],'text'!==(_0xf12354['responseType']||'text')||'string'!=typeof _0xf12354['responseText']?{
'binary':_0xf12354['response']
}:{
'text':_0xf12354['responseText']
},_0xf12354['getAllResponseHeaders']()));

};

},_0xf12354['onload']=_0x17f57d(),_0x3fbbf3=_0xf12354['onerror']=_0x17f57d('error'),void 0x0!==_0xf12354['onabort']?_0xf12354['onabort']=_0x3fbbf3:_0xf12354['onreadystatechange']=function(){
0x4===_0xf12354['readyState']&&_0x1105ce['setTimeout'](function(){
_0x17f57d&&_0x3fbbf3();

});

},_0x17f57d=_0x17f57d('abort');
try{
_0xf12354['send'](_0x188966['hasContent']&&_0x188966['data']||null);

}catch(_0x5e5669){
if(_0x17f57d)throw _0x5e5669;

}
},'abort':function(){
_0x17f57d&&_0x17f57d();

}
};

}),_0x1ad812['ajaxPrefilter'](function(_0xec6bfb){
_0xec6bfb['crossDomain']&&(_0xec6bfb['contents']['script']=!0x1);

}),_0x1ad812['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3fc292){
return _0x1ad812['globalEval'](_0x3fc292),_0x3fc292;

}
}
}),_0x1ad812['ajaxPrefilter']('script',function(_0x153c38){
void 0x0===_0x153c38['cache']&&(_0x153c38['cache']=!0x1),_0x153c38['crossDomain']&&(_0x153c38['type']='GET');

}),_0x1ad812['ajaxTransport']('script',function(_0x4dc064){
if(_0x4dc064['crossDomain']){
var _0x2a56df,_0x5d0986;
return{
'send':function(_0x178818,_0x1a7e5b){
_0x2a56df=_0x1ad812('<script>')['prop']({
'charset':_0x4dc064['scriptCharset'],'src':_0x4dc064['url']
})['on']('load\x20error',_0x5d0986=function(_0x59ba68){
_0x2a56df['remove'](),_0x5d0986=null,_0x59ba68&&_0x1a7e5b('error'===_0x59ba68['type']?0x194:0xc8,_0x59ba68['type']);

}),_0x15617c['head']['appendChild'](_0x2a56df[0x0]);

},'abort':function(){
_0x5d0986&&_0x5d0986();

}
};

}
});
var _0x31a430=[],_0x267b10=/(=)\?(?=&|$)|\?\?/;
_0x1ad812['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x509be7=_0x31a430['pop']()||_0x1ad812['expando']+'_'+_0x4bcea9++;
return this[_0x509be7]=!0x0,_0x509be7;

}
}),_0x1ad812['ajaxPrefilter']('json\x20jsonp',function(_0x265404,_0x5d661c,_0x1bbab5){
var _0x32d1d7,_0x26b0a6,_0x437a06,_0x4ea84=!0x1!==_0x265404['jsonp']&&(_0x267b10['test'](_0x265404['url'])?'url':'string'==typeof _0x265404['data']&&0x0===(_0x265404['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x267b10['test'](_0x265404['data'])&&'data');
if(_0x4ea84||'jsonp'===_0x265404['dataTypes'][0x0])return _0x32d1d7=_0x265404['jsonpCallback']=_0x1ad812['isFunction'](_0x265404['jsonpCallback'])?_0x265404['jsonpCallback']():_0x265404['jsonpCallback'],_0x4ea84?_0x265404[_0x4ea84]=_0x265404[_0x4ea84]['replace'](_0x267b10,'$1'+_0x32d1d7):!0x1!==_0x265404['jsonp']&&(_0x265404['url']+=(_0x445fab['test'](_0x265404['url'])?'&':'?')+_0x265404['jsonp']+'='+_0x32d1d7),_0x265404['converters']['script\x20json']=function(){
return _0x437a06||_0x1ad812['error'](_0x32d1d7+'\x20was\x20not\x20called'),_0x437a06[0x0];

},_0x265404['dataTypes'][0x0]='json',_0x26b0a6=_0x1105ce[_0x32d1d7],_0x1105ce[_0x32d1d7]=function(){
_0x437a06=arguments;

},_0x1bbab5['always'](function(){
void 0x0===_0x26b0a6?_0x1ad812(_0x1105ce)['removeProp'](_0x32d1d7):_0x1105ce[_0x32d1d7]=_0x26b0a6,_0x265404[_0x32d1d7]&&(_0x265404['jsonpCallback']=_0x5d661c['jsonpCallback'],_0x31a430['push'](_0x32d1d7)),_0x437a06&&_0x1ad812['isFunction'](_0x26b0a6)&&_0x26b0a6(_0x437a06[0x0]),_0x437a06=_0x26b0a6=void 0x0;

}),'script';

});
var _0x337779=_0x17c233,_0x1b815b,_0x519f6f=_0x15617c['implementation']['createHTMLDocument']('')['body'];
_0x1b815b=(_0x519f6f['innerHTML']='<form></form><form></form>',0x2===_0x519f6f['childNodes']['length']),_0x337779['createHTMLDocument']=_0x1b815b,_0x1ad812['parseHTML']=function(_0x1cacdc,_0x2261d5,_0x1d8c56){
if('string'!=typeof _0x1cacdc)return[];
'boolean'==typeof _0x2261d5&&(_0x1d8c56=_0x2261d5,_0x2261d5=!0x1);
var _0x206539,_0xdb19e,_0x338135;
return _0x2261d5||(_0x17c233['createHTMLDocument']?(_0x2261d5=_0x15617c['implementation']['createHTMLDocument'](''),_0x206539=_0x2261d5['createElement']('base'),_0x206539['href']=_0x15617c['location']['href'],_0x2261d5['head']['appendChild'](_0x206539)):_0x2261d5=_0x15617c),_0xdb19e=_0x500381['exec'](_0x1cacdc),_0x338135=!_0x1d8c56&&[],_0xdb19e?[_0x2261d5['createElement'](_0xdb19e[0x1])]:(_0xdb19e=_0x424322([_0x1cacdc],_0x2261d5,_0x338135),_0x338135&&_0x338135['length']&&_0x1ad812(_0x338135)['remove'](),_0x1ad812['merge']([],_0xdb19e['childNodes']));

},_0x1ad812['fn']['load']=function(_0x472f7a,_0x3a59e4,_0x23c415){
var _0x1f0ef3,_0x28c3dc,_0x4d179a,_0x22a942=this,_0x423121=_0x472f7a['indexOf']('\x20');
return-0x1<_0x423121&&(_0x1f0ef3=_0x5f0d14(_0x472f7a['slice'](_0x423121)),_0x472f7a=_0x472f7a['slice'](0x0,_0x423121)),_0x1ad812['isFunction'](_0x3a59e4)?(_0x23c415=_0x3a59e4,_0x3a59e4=void 0x0):_0x3a59e4&&'object'==typeof _0x3a59e4&&(_0x28c3dc='POST'),0x0<_0x22a942['length']&&_0x1ad812['ajax']({
'url':_0x472f7a,'type':_0x28c3dc||'GET','dataType':'html','data':_0x3a59e4
})['done'](function(_0x165bb8){
_0x4d179a=arguments,_0x22a942['html'](_0x1f0ef3?_0x1ad812('<div>')['append'](_0x1ad812['parseHTML'](_0x165bb8))['find'](_0x1f0ef3):_0x165bb8);

})['always'](_0x23c415&&function(_0x2d571b,_0x3e7cd8){
_0x22a942['each'](function(){
_0x23c415['apply'](this,_0x4d179a||[_0x2d571b['responseText'],_0x3e7cd8,_0x2d571b]);

});

}),this;

},_0x1ad812['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x2bdc86,_0x42eddd){
_0x1ad812['fn'][_0x42eddd]=function(_0x1bc21e){
return this['on'](_0x42eddd,_0x1bc21e);

};

}),_0x1ad812['expr']['pseudos']['animated']=function(_0x414f5c){
return _0x1ad812['grep'](_0x1ad812['timers'],function(_0x351c3b){
return _0x414f5c===_0x351c3b['elem'];

})['length'];

},_0x1ad812['offset']={
'setOffset':function(_0x1e3cc3,_0x322696,_0x4c4c3d){
var _0x49c661,_0x3f0caa,_0x23b40e,_0x1f2405,_0x11ded8,_0x1ad22e,_0x1e9645=_0x1ad812['css'](_0x1e3cc3,'position'),_0x140b72=_0x1ad812(_0x1e3cc3),_0x36bb2e={

};
'static'===_0x1e9645&&(_0x1e3cc3['style']['position']='relative'),_0x11ded8=_0x140b72['offset'](),_0x23b40e=_0x1ad812['css'](_0x1e3cc3,'top'),_0x1ad22e=_0x1ad812['css'](_0x1e3cc3,'left'),('absolute'===_0x1e9645||'fixed'===_0x1e9645)&&-0x1<(_0x23b40e+_0x1ad22e)['indexOf']('auto')?(_0x49c661=_0x140b72['position'](),_0x1f2405=_0x49c661['top'],_0x3f0caa=_0x49c661['left']):(_0x1f2405=parseFloat(_0x23b40e)||0x0,_0x3f0caa=parseFloat(_0x1ad22e)||0x0),_0x1ad812['isFunction'](_0x322696)&&(_0x322696=_0x322696['call'](_0x1e3cc3,_0x4c4c3d,_0x1ad812['extend']({

},_0x11ded8))),null!=_0x322696['top']&&(_0x36bb2e['top']=_0x322696['top']-_0x11ded8['top']+_0x1f2405),null!=_0x322696['left']&&(_0x36bb2e['left']=_0x322696['left']-_0x11ded8['left']+_0x3f0caa),'using'in _0x322696?_0x322696['using']['call'](_0x1e3cc3,_0x36bb2e):_0x140b72['css'](_0x36bb2e);

}
},_0x1ad812['fn']['extend']({
'offset':function(_0x257e97){
if(arguments['length'])return void 0x0===_0x257e97?this:this['each'](function(_0x41aeb0){
_0x1ad812['offset']['setOffset'](this,_0x257e97,_0x41aeb0);

});
var _0xb1207a,_0x6f818d,_0x433570,_0x23a369,_0x2e6821=this[0x0];
if(_0x2e6821)return _0x2e6821['getClientRects']()['length']?(_0x433570=_0x2e6821['getBoundingClientRect'](),_0xb1207a=_0x2e6821['ownerDocument'],_0x6f818d=_0xb1207a['documentElement'],_0x23a369=_0xb1207a['defaultView'],{
'top':_0x433570['top']+_0x23a369['pageYOffset']-_0x6f818d['clientTop'],'left':_0x433570['left']+_0x23a369['pageXOffset']-_0x6f818d['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0xd77fac,_0x37bf54,_0x5c775e=this[0x0],_0x409fb2={
'top':0x0,'left':0x0
};
return'fixed'===_0x1ad812['css'](_0x5c775e,'position')?_0x37bf54=_0x5c775e['getBoundingClientRect']():(_0xd77fac=this['offsetParent'](),_0x37bf54=this['offset'](),_0x598fbf(_0xd77fac[0x0],'html')||(_0x409fb2=_0xd77fac['offset']()),_0x409fb2={
'top':_0x409fb2['top']+_0x1ad812['css'](_0xd77fac[0x0],'borderTopWidth',!0x0),'left':_0x409fb2['left']+_0x1ad812['css'](_0xd77fac[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x37bf54['top']-_0x409fb2['top']-_0x1ad812['css'](_0x5c775e,'marginTop',!0x0),'left':_0x37bf54['left']-_0x409fb2['left']-_0x1ad812['css'](_0x5c775e,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x5ee2dd=this['offsetParent'];
_0x5ee2dd&&'static'===_0x1ad812['css'](_0x5ee2dd,'position');
)_0x5ee2dd=_0x5ee2dd['offsetParent'];
return _0x5ee2dd||_0xa14fb1;

});

}
}),_0x1ad812['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x12d1ea,_0x45a865){
var _0x5a30bc='pageYOffset'===_0x45a865;
_0x1ad812['fn'][_0x12d1ea]=function(_0xb5643b){
return _0x1672cc(this,function(_0x544362,_0x11a5cf,_0x37a984){
var _0x561bbd;
return _0x1ad812['isWindow'](_0x544362)?_0x561bbd=_0x544362:0x9===_0x544362['nodeType']&&(_0x561bbd=_0x544362['defaultView']),void 0x0===_0x37a984?_0x561bbd?_0x561bbd[_0x45a865]:_0x544362[_0x11a5cf]:void(_0x561bbd?_0x561bbd['scrollTo'](_0x5a30bc?_0x561bbd['pageXOffset']:_0x37a984,_0x5a30bc?_0x37a984:_0x561bbd['pageYOffset']):_0x544362[_0x11a5cf]=_0x37a984);

},_0x12d1ea,_0xb5643b,arguments['length']);

};

}),_0x1ad812['each'](['top','left'],function(_0x2d2e96,_0xb0f3e6){
_0x1ad812['cssHooks'][_0xb0f3e6]=_0x39c012(_0x17c233['pixelPosition'],function(_0x2a59b3,_0x26fcb6){
if(_0x26fcb6)return _0x26fcb6=_0x2da988(_0x2a59b3,_0xb0f3e6),_0x1db514['test'](_0x26fcb6)?_0x1ad812(_0x2a59b3)['position']()[_0xb0f3e6]+'px':_0x26fcb6;

});

}),_0x1ad812['each']({
'Height':'height','Width':'width'
},function(_0x361974,_0x21a972){
_0x1ad812['each']({
'padding':'inner'+_0x361974,'content':_0x21a972,'':'outer'+_0x361974
},function(_0x3c1c9c,_0x287bc5){
_0x1ad812['fn'][_0x287bc5]=function(_0x14e00a,_0xf70809){
var _0x163bf3=arguments['length']&&(_0x3c1c9c||'boolean'!=typeof _0x14e00a),_0x4aea34=_0x3c1c9c||(!0x0===_0x14e00a||!0x0===_0xf70809?'margin':'border');
return _0x1672cc(this,function(_0x3b654c,_0x3459e2,_0x3b389e){
var _0x3bcd22;
return _0x1ad812['isWindow'](_0x3b654c)?0x0===_0x287bc5['indexOf']('outer')?_0x3b654c['inner'+_0x361974]:_0x3b654c['document']['documentElement']['client'+_0x361974]:0x9===_0x3b654c['nodeType']?(_0x3bcd22=_0x3b654c['documentElement'],Math['max'](_0x3b654c['body']['scroll'+_0x361974],_0x3bcd22['scroll'+_0x361974],_0x3b654c['body']['offset'+_0x361974],_0x3bcd22['offset'+_0x361974],_0x3bcd22['client'+_0x361974])):void 0x0===_0x3b389e?_0x1ad812['css'](_0x3b654c,_0x3459e2,_0x4aea34):_0x1ad812['style'](_0x3b654c,_0x3459e2,_0x3b389e,_0x4aea34);

},_0x21a972,_0x163bf3?_0x14e00a:void 0x0,_0x163bf3);

};

});

}),_0x1ad812['fn']['extend']({
'bind':function(_0x16586d,_0x10ead7,_0x5d9ffa){
return this['on'](_0x16586d,null,_0x10ead7,_0x5d9ffa);

},'unbind':function(_0x48b8ae,_0x2a95c2){
return this['off'](_0x48b8ae,null,_0x2a95c2);

},'delegate':function(_0x5efd30,_0x2ae05d,_0x2650a4,_0xc121ce){
return this['on'](_0x2ae05d,_0x5efd30,_0x2650a4,_0xc121ce);

},'undelegate':function(_0x3b2bfc,_0x3ad711,_0x39b9e8){
return 0x1===arguments['length']?this['off'](_0x3b2bfc,'**'):this['off'](_0x3ad711,_0x3b2bfc||'**',_0x39b9e8);

}
}),_0x1ad812['holdReady']=function(_0x4e5f5f){
_0x4e5f5f?_0x1ad812['readyWait']++:_0x1ad812['ready'](!0x0);

},_0x1ad812['isArray']=Array['isArray'],_0x1ad812['parseJSON']=JSON['parse'],_0x1ad812['nodeName']=_0x598fbf,'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x1ad812;

});
var _0x4e5e70=_0x1105ce['jQuery'],_0x4b6442=_0x1105ce['$'];
return _0x1ad812['noConflict']=function(_0x5e9bf8){
return _0x1105ce['$']===_0x1ad812&&(_0x1105ce['$']=_0x4b6442),_0x5e9bf8&&_0x1105ce['jQuery']===_0x1ad812&&(_0x1105ce['jQuery']=_0x4e5e70),_0x1ad812;

},_0x3c2310||(_0x1105ce['jQuery']=_0x1105ce['$']=_0x1ad812),_0x1ad812;

});
function getInternetExplorerVersion(){
var _0x596b0f=-0x1;
return'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x596b0f=parseFloat(RegExp['$1'])),_0x596b0f;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3bb4de){
for(var _0x2f3ac1=window['location']['search']['substring'](0x1)['split']('&'),_0x3dc184=0x0;
_0x3dc184<_0x2f3ac1['length'];
_0x3dc184++){
var _0x31619f=_0x2f3ac1[_0x3dc184]['match'](/([^=]+?)=(.+)/);
if(_0x31619f&&decodeURIComponent(_0x31619f[0x1])==_0x3bb4de)return decodeURIComponent(_0x31619f[0x2]);

}
}this['jukebox']={

},jukebox['Player']=function(_0xc04ff5,_0x26424f){
this['id']=++jukebox['__jukeboxId'],this['origin']=_0x26424f||null,this['settings']={

};
for(var _0x4dc5a8 in this['defaults'])this['settings'][_0x4dc5a8]=this['defaults'][_0x4dc5a8];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0xc04ff5)){
for(var _0x5b9eef in _0xc04ff5)this['settings'][_0x5b9eef]=_0xc04ff5[_0x5b9eef];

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
var _0x26d837=this,_0x5ca0ce=this['settings'],_0x384545={

},_0x480efb;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x384545=jukebox['Manager']['features']);
if(!0x0===_0x384545['html5audio']){
this['context']=new Audio(),this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x4e256f=function(_0x2d373c){
_0x26d837['__addToManager'](_0x2d373c);

};
this['context']['addEventListener']('canplaythrough',_0x4e256f,!0x0),window['setTimeout'](function(){
_0x26d837['context']['removeEventListener']('canplaythrough',_0x4e256f,!0x0),_0x4e256f('timeout');

},_0x5ca0ce['timeout']);

}this['context']['autobuffer']=!0x0,this['context']['preload']=!0x0;
for(_0x480efb in this['HTML5API'])this[_0x480efb]=this['HTML5API'][_0x480efb];
0x1<_0x384545['channels']?!0x0===_0x5ca0ce['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x5ca0ce['spritemap'][_0x5ca0ce['autoplay']]&&this['play'](_0x5ca0ce['autoplay']):0x1===_0x384545['channels']&&void 0x0!==_0x5ca0ce['spritemap'][_0x5ca0ce['autoplay']]&&(this['backgroundMusic']=_0x5ca0ce['spritemap'][_0x5ca0ce['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x5ca0ce['autoplay'])),0x1==_0x384545['channels']&&!0x0!==_0x5ca0ce['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x26d837['isPlaying']&&(_0x26d837['pause'](),_0x26d837['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x26d837['__wasAutoPaused']&&(_0x26d837['resume'](),delete _0x26d837['_wasAutoPaused']);

}));

}else{
if(!0x0===_0x384545['flashaudio']){
for(_0x480efb in this['FLASHAPI'])this[_0x480efb]=this['FLASHAPI'][_0x480efb];
_0x384545=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x5ca0ce['autoplay'],'file='+window['encodeURIComponent'](this['resource'])],this['__initFlashContext'](_0x384545),!0x0===_0x5ca0ce['autoplay']?this['play'](0x0):_0x5ca0ce['spritemap'][_0x5ca0ce['autoplay']]&&this['play'](_0x5ca0ce['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

}
},'__initFlashContext':function(_0xc3042e){
var _0x4c9ac1,_0x438252=this['settings']['flashMediaElement'],_0x18bd9b,_0x4dcf90={
'flashvars':_0xc3042e['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x4c9ac1=document['createElement']('div'),document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4c9ac1);
var _0x336c76=document['createElement']('object');
_0x336c76['id']='jukebox-flashstream-'+this['id'],_0x336c76['setAttribute']('type','application/x-shockwave-flash'),_0x336c76['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000'),_0x336c76['setAttribute']('width','0'),_0x336c76['setAttribute']('height','0'),_0x4dcf90['movie']=_0x438252+'?x='+(Date['now']?Date['now']():+new Date()),_0x4dcf90['flashvars']=_0xc3042e['join']('&amp;
');
for(_0x18bd9b in _0x4dcf90)_0xc3042e=document['createElement']('param'),_0xc3042e['setAttribute']('name',_0x18bd9b),_0xc3042e['setAttribute']('value',_0x4dcf90[_0x18bd9b]),_0x336c76['appendChild'](_0xc3042e);
_0x4c9ac1['outerHTML']=_0x336c76['outerHTML'],this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x4c9ac1=document['createElement']('embed'),_0x4c9ac1['id']='jukebox-flashstream-'+this['id'],_0x4c9ac1['setAttribute']('type','application/x-shockwave-flash'),_0x4c9ac1['setAttribute']('width','100'),_0x4c9ac1['setAttribute']('height','100'),_0x4dcf90['play']=!0x1,_0x4dcf90['loop']=!0x1,_0x4dcf90['src']=_0x438252+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x18bd9b in _0x4dcf90)_0x4c9ac1['setAttribute'](_0x18bd9b,_0x4dcf90[_0x18bd9b]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x4c9ac1),this['context']=_0x4c9ac1;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x99c9aa=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x99c9aa,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x99c9aa-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x40671e,_0x311a8f){
if(null!==this['isPlaying']&&!0x0!==_0x311a8f)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x40671e,this['id']);
else{
var _0x5e2a15=this['settings']['spritemap'],_0x3979d4;
if(void 0x0!==_0x5e2a15[_0x40671e])_0x3979d4=_0x5e2a15[_0x40671e]['start'];
else{
if('number'===typeof _0x40671e){
_0x3979d4=_0x40671e;
for(var _0xef9227 in _0x5e2a15)if(_0x3979d4>=_0x5e2a15[_0xef9227]['start']&&_0x3979d4<=_0x5e2a15[_0xef9227]['end']){
_0x40671e=_0xef9227;
break;

}
}
}void 0x0!==_0x3979d4&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x5e2a15[_0x40671e])&&(this['isPlaying']=this['settings']['spritemap'][_0x40671e],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x3979d4));

}
},'stop':function(){
return this['__lastPosition']=0x0,this['isPlaying']=null,this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause'](),!0x0;

},'pause':function(){
return this['isPlaying']=null,this['__lastPosition']=this['getCurrentTime'](),this['context']['pause'](),this['__lastPosition'];

},'resume':function(_0x195195){
_0x195195='number'===typeof _0x195195?_0x195195:this['__lastPosition'];
if(null!==_0x195195)return this['play'](_0x195195),this['__lastPosition']=null,!0x0;
return this['context']['play'](),!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2f9c48){
return this['context']['volume']=_0x2f9c48,0.0001>Math['abs'](this['context']['volume']-_0x2f9c48)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x37263b){
try{
return this['context']['currentTime']=_0x37263b,!0x0;

}catch(_0x3af513){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x7d4583){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x7d4583),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x354ac8){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x354ac8):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x293657){
this['features']={

},this['codecs']={

},this['__players']={

},this['__playersLength']=0x0,this['__clones']={

},this['__queue']=[],this['settings']={

};
for(var _0x16be0d in this['defaults'])this['settings'][_0x16be0d]=this['defaults'][_0x16be0d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x293657)){
for(var _0x5b4d22 in _0x293657)this['settings'][_0x5b4d22]=_0x293657[_0x5b4d22];

}this['__detectFeatures'](),jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

},jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x1196d5=window['Audio']&&new Audio();
if(_0x1196d5&&_0x1196d5['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x96ac44=[{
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
}],_0x53bb35,_0x158a55,_0x8d31e0=0x0,_0x4f0000=_0x96ac44['length'];
_0x8d31e0<_0x4f0000;
_0x8d31e0++)if(_0x158a55=_0x96ac44[_0x8d31e0]['e'],_0x96ac44[_0x8d31e0]['m']['length']&&'object'===typeof _0x96ac44[_0x8d31e0]['m']){
for(var _0x167d42=0x0,_0x484ddd=_0x96ac44[_0x8d31e0]['m']['length'];
_0x167d42<_0x484ddd;
_0x167d42++)if(_0x53bb35=_0x96ac44[_0x8d31e0]['m'][_0x167d42],''!==_0x1196d5['canPlayType'](_0x53bb35)){
this['codecs'][_0x158a55]=_0x53bb35;
break;

}else this['codecs'][_0x158a55]||(this['codecs'][_0x158a55]=!0x1);

}this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']),this['features']['channels']=0x8,_0x1196d5['volume']=0.1337,this['features']['volume']=!!(0.0001>Math['abs'](_0x1196d5['volume']-0.1337)),navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x4b4199){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0),!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x79ea5f){
return this['__players']&&void 0x0!==this['__players'][_0x79ea5f]?this['__players'][_0x79ea5f]:null;

},'__getClone':function(_0x1cef40,_0x24c0a5){
for(var _0x5018bd in this['__clones']){
var _0x639553=this['__clones'][_0x5018bd];
if(null===_0x639553['isPlaying']&&_0x639553['origin']===_0x1cef40)return _0x639553;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x24c0a5)){
_0x5018bd={

};
for(var _0x20bb14 in _0x24c0a5)_0x5018bd[_0x20bb14]=_0x24c0a5[_0x20bb14];
return _0x5018bd['autoplay']=!0x1,_0x20bb14=new jukebox['Player'](_0x5018bd,_0x1cef40),_0x20bb14['isClone']=!0x0,_0x20bb14['wasReady']=!0x1,this['__clones'][_0x20bb14['id']]=_0x20bb14;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength']){
if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x3ac6a9=this['__queue'][0x0],_0x4784d0=this['__getPlayerById'](_0x3ac6a9['origin']);
if(null!==_0x4784d0){
var _0x94ad1d=this['__getClone'](_0x3ac6a9['origin'],_0x4784d0['settings']);
null!==_0x94ad1d&&(!0x0===this['features']['volume']&&(_0x4784d0=this['__players'][_0x3ac6a9['origin']])&&_0x94ad1d['setVolume'](_0x4784d0['getVolume']()),this['add'](_0x94ad1d),_0x94ad1d['play'](_0x3ac6a9['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else{
for(_0x94ad1d in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x3ac6a9=this['__queue'][0x0],_0x4784d0=this['__getPlayerById'](_0x3ac6a9['origin']),null!==_0x4784d0&&_0x4784d0['play'](_0x3ac6a9['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x3ac6a9=this['__players'][_0x94ad1d],_0x4784d0=_0x3ac6a9['getCurrentTime']()||0x0,_0x3ac6a9['isPlaying']&&!0x1===_0x3ac6a9['wasReady']?_0x3ac6a9['wasReady']=_0x3ac6a9['setCurrentTime'](_0x3ac6a9['isPlaying']['start']):_0x3ac6a9['isPlaying']&&!0x0===_0x3ac6a9['wasReady']?_0x4784d0>_0x3ac6a9['isPlaying']['end']&&(!0x0===_0x3ac6a9['isPlaying']['loop']?_0x3ac6a9['play'](_0x3ac6a9['isPlaying']['start'],!0x0):_0x3ac6a9['stop']()):_0x3ac6a9['isClone']&&null===_0x3ac6a9['isPlaying']?this['remove'](_0x3ac6a9):void 0x0!==_0x3ac6a9['backgroundMusic']&&null===_0x3ac6a9['isPlaying']&&_0x4784d0>_0x3ac6a9['backgroundMusic']['end']&&_0x3ac6a9['backgroundHackForiOS']();

}
}
},'getPlayableResource':function(_0x40c2f2){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x40c2f2)&&(_0x40c2f2=[_0x40c2f2]);
for(var _0x12f319=0x0,_0x342eb9=_0x40c2f2['length'];
_0x12f319<_0x342eb9;
_0x12f319++){
var _0x1110f2=_0x40c2f2[_0x12f319],_0xf5c863=_0x1110f2['match'](/\.([^\.]*)$/)[0x1];
if(_0xf5c863&&this['codecs'][_0xf5c863])return _0x1110f2;

}return null;

},'add':function(_0x38acfa){
return _0x38acfa instanceof jukebox['Player']&&void 0x0===this['__players'][_0x38acfa['id']]?(this['__playersLength']++,this['__players'][_0x38acfa['id']]=_0x38acfa,!0x0):!0x1;

},'remove':function(_0x302375){
return _0x302375 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x302375['id']]?(this['__playersLength']--,delete this['__players'][_0x302375['id']],!0x0):!0x1;

},'addToQueue':function(_0x127158,_0x5df392){
return('string'===typeof _0x127158||'number'===typeof _0x127158)&&void 0x0!==this['__players'][_0x5df392]?(this['__queue']['push']({
'pointer':_0x127158,'origin':_0x5df392
}),!0x0):!0x1;

}
},(function(){
var _0x2ec932=function(){
this['init']();

};
_0x2ec932['prototype']={
'init':function(){
var _0x4082ff=this||_0xc81e29;
return _0x4082ff['_counter']=0x3e8,_0x4082ff['_html5AudioPool']=[],_0x4082ff['html5PoolSize']=0xa,_0x4082ff['_codecs']={

},_0x4082ff['_howls']=[],_0x4082ff['_muted']=!0x1,_0x4082ff['_volume']=0x1,_0x4082ff['_canPlayEvent']='canplaythrough',_0x4082ff['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null,_0x4082ff['masterGain']=null,_0x4082ff['noAudio']=!0x1,_0x4082ff['usingWebAudio']=!0x0,_0x4082ff['autoSuspend']=!0x1,_0x4082ff['ctx']=null,_0x4082ff['autoUnlock']=!0x0,_0x4082ff['_setup'](),_0x4082ff;

},'volume':function(_0x405108){
var _0xb2f970=this||_0xc81e29;
_0x405108=parseFloat(_0x405108),_0xb2f970['ctx']||_0x3eaac7();
if('undefined'!==typeof _0x405108&&0x0<=_0x405108&&0x1>=_0x405108){
_0xb2f970['_volume']=_0x405108;
if(_0xb2f970['_muted'])return _0xb2f970;
_0xb2f970['usingWebAudio']&&_0xb2f970['masterGain']['gain']['setValueAtTime'](_0x405108,_0xc81e29['ctx']['currentTime']);
for(var _0x3d2ef4=0x0;
_0x3d2ef4<_0xb2f970['_howls']['length'];
_0x3d2ef4++)if(!_0xb2f970['_howls'][_0x3d2ef4]['_webAudio'])for(var _0x22400a=_0xb2f970['_howls'][_0x3d2ef4]['_getSoundIds'](),_0x231067=0x0;
_0x231067<_0x22400a['length'];
_0x231067++){
var _0x3ab451=_0xb2f970['_howls'][_0x3d2ef4]['_soundById'](_0x22400a[_0x231067]);
_0x3ab451&&_0x3ab451['_node']&&(_0x3ab451['_node']['volume']=_0x3ab451['_volume']*_0x405108);

}return _0xb2f970;

}return _0xb2f970['_volume'];

},'mute':function(_0x2f6fee){
var _0xc248b0=this||_0xc81e29;
_0xc248b0['ctx']||_0x3eaac7(),_0xc248b0['_muted']=_0x2f6fee,_0xc248b0['usingWebAudio']&&_0xc248b0['masterGain']['gain']['setValueAtTime'](_0x2f6fee?0x0:_0xc248b0['_volume'],_0xc81e29['ctx']['currentTime']);
for(var _0x48b57a=0x0;
_0x48b57a<_0xc248b0['_howls']['length'];
_0x48b57a++)if(!_0xc248b0['_howls'][_0x48b57a]['_webAudio'])for(var _0x468750=_0xc248b0['_howls'][_0x48b57a]['_getSoundIds'](),_0x3f2499=0x0;
_0x3f2499<_0x468750['length'];
_0x3f2499++){
var _0x2a98f2=_0xc248b0['_howls'][_0x48b57a]['_soundById'](_0x468750[_0x3f2499]);
_0x2a98f2&&_0x2a98f2['_node']&&(_0x2a98f2['_node']['muted']=_0x2f6fee?!0x0:_0x2a98f2['_muted']);

}return _0xc248b0;

},'stop':function(){
for(var _0x7e3ed5=this||_0xc81e29,_0x6d1cd8=0x0;
_0x6d1cd8<_0x7e3ed5['_howls']['length'];
_0x6d1cd8++)_0x7e3ed5['_howls'][_0x6d1cd8]['stop']();
return _0x7e3ed5;

},'unload':function(){
for(var _0x3bdb9f=this||_0xc81e29,_0xbf1b90=_0x3bdb9f['_howls']['length']-0x1;
0x0<=_0xbf1b90;
_0xbf1b90--)_0x3bdb9f['_howls'][_0xbf1b90]['unload']();
return _0x3bdb9f['usingWebAudio']&&_0x3bdb9f['ctx']&&'undefined'!==typeof _0x3bdb9f['ctx']['close']&&(_0x3bdb9f['ctx']['close'](),_0x3bdb9f['ctx']=null,_0x3eaac7()),_0x3bdb9f;

},'codecs':function(_0x245a3d){
return(this||_0xc81e29)['_codecs'][_0x245a3d['replace'](/^x-/,'')];

},'_setup':function(){
var _0x5ec531=this||_0xc81e29;
_0x5ec531['state']=_0x5ec531['ctx']?_0x5ec531['ctx']['state']||'suspended':'suspended',_0x5ec531['_autoSuspend']();
if(!_0x5ec531['usingWebAudio']){
if('undefined'!==typeof Audio)try{
var _0x212556=new Audio();
'undefined'===typeof _0x212556['oncanplaythrough']&&(_0x5ec531['_canPlayEvent']='canplay');

}catch(_0xc0cd81){
_0x5ec531['noAudio']=!0x0;

}else _0x5ec531['noAudio']=!0x0;

}try{
_0x212556=new Audio(),_0x212556['muted']&&(_0x5ec531['noAudio']=!0x0);

}catch(_0x340ba2){

}return _0x5ec531['noAudio']||_0x5ec531['_setupCodecs'](),_0x5ec531;

},'_setupCodecs':function(){
var _0x529fb8=this||_0xc81e29,_0x3ecfed=null;
try{
_0x3ecfed='undefined'!==typeof Audio?new Audio():null;

}catch(_0x29217a){
return _0x529fb8;

}if(!_0x3ecfed||'function'!==typeof _0x3ecfed['canPlayType'])return _0x529fb8;
var _0x4a33fb=_0x3ecfed['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x480caa=_0x529fb8['_navigator']&&_0x529fb8['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x480caa=_0x480caa&&0x21>parseInt(_0x480caa[0x0]['split']('/')[0x1],0xa);
return _0x529fb8['_codecs']={
'mp3':!(_0x480caa||!_0x4a33fb&&!_0x3ecfed['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x4a33fb,'opus':!!_0x3ecfed['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x3ecfed['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x3ecfed['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x3ecfed['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x3ecfed['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x3ecfed['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x3ecfed['canPlayType']('audio/x-m4a;
')||_0x3ecfed['canPlayType']('audio/m4a;
')||_0x3ecfed['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x3ecfed['canPlayType']('audio/x-m4b;
')||_0x3ecfed['canPlayType']('audio/m4b;
')||_0x3ecfed['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x3ecfed['canPlayType']('audio/x-mp4;
')||_0x3ecfed['canPlayType']('audio/mp4;
')||_0x3ecfed['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x3ecfed['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x3ecfed['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x3ecfed['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x3ecfed['canPlayType']('audio/x-flac;
')||_0x3ecfed['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
},_0x529fb8;

},'_unlockAudio':function(){
var _0x3bde0e=this||_0xc81e29;
if(!_0x3bde0e['_audioUnlocked']&&_0x3bde0e['ctx']){
_0x3bde0e['_audioUnlocked']=!0x1,_0x3bde0e['autoUnlock']=!0x1,!_0x3bde0e['_mobileUnloaded']&&0xac44!==_0x3bde0e['ctx']['sampleRate']&&(_0x3bde0e['_mobileUnloaded']=!0x0,_0x3bde0e['unload']()),_0x3bde0e['_scratchBuffer']=_0x3bde0e['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0xcb9b2b=function(){
for(;
_0x3bde0e['_html5AudioPool']['length']<_0x3bde0e['html5PoolSize'];
)try{
var _0x3d27b2=new Audio();
_0x3d27b2['_unlocked']=!0x0,_0x3bde0e['_releaseHtml5Audio'](_0x3d27b2);

}catch(_0x44718a){
_0x3bde0e['noAudio']=!0x0;
break;

}for(_0x3d27b2=0x0;
_0x3d27b2<_0x3bde0e['_howls']['length'];
_0x3d27b2++)if(!_0x3bde0e['_howls'][_0x3d27b2]['_webAudio'])for(var _0x3c68fe=_0x3bde0e['_howls'][_0x3d27b2]['_getSoundIds'](),_0x117d96=0x0;
_0x117d96<_0x3c68fe['length'];
_0x117d96++){
var _0x575504=_0x3bde0e['_howls'][_0x3d27b2]['_soundById'](_0x3c68fe[_0x117d96]);
_0x575504&&_0x575504['_node']&&!_0x575504['_node']['_unlocked']&&(_0x575504['_node']['_unlocked']=!0x0,_0x575504['_node']['load']());

}_0x3bde0e['_autoResume']();
var _0x2e972f=_0x3bde0e['ctx']['createBufferSource']();
_0x2e972f['buffer']=_0x3bde0e['_scratchBuffer'],_0x2e972f['connect'](_0x3bde0e['ctx']['destination']),'undefined'===typeof _0x2e972f['start']?_0x2e972f['noteOn'](0x0):_0x2e972f['start'](0x0),'function'===typeof _0x3bde0e['ctx']['resume']&&_0x3bde0e['ctx']['resume'](),_0x2e972f['onended']=function(){
_0x2e972f['disconnect'](0x0),_0x3bde0e['_audioUnlocked']=!0x0,document['removeEventListener']('touchstart',_0xcb9b2b,!0x0),document['removeEventListener']('touchend',_0xcb9b2b,!0x0),document['removeEventListener']('click',_0xcb9b2b,!0x0);
for(var _0x1cfc4a=0x0;
_0x1cfc4a<_0x3bde0e['_howls']['length'];
_0x1cfc4a++)_0x3bde0e['_howls'][_0x1cfc4a]['_emit']('unlock');

};

};
return document['addEventListener']('touchstart',_0xcb9b2b,!0x0),document['addEventListener']('touchend',_0xcb9b2b,!0x0),document['addEventListener']('click',_0xcb9b2b,!0x0),_0x3bde0e;

}
},'_obtainHtml5Audio':function(){
var _0x487d00=this||_0xc81e29;
if(_0x487d00['_html5AudioPool']['length'])return _0x487d00['_html5AudioPool']['pop']();
return(_0x487d00=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x487d00 instanceof Promise||'function'===typeof _0x487d00['then'])&&_0x487d00['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

}),new Audio();

},'_releaseHtml5Audio':function(_0x44baea){
var _0xb390fa=this||_0xc81e29;
return _0x44baea['_unlocked']&&_0xb390fa['_html5AudioPool']['push'](_0x44baea),_0xb390fa;

},'_autoSuspend':function(){
var _0x50c524=this;
if(_0x50c524['autoSuspend']&&_0x50c524['ctx']&&'undefined'!==typeof _0x50c524['ctx']['suspend']&&_0xc81e29['usingWebAudio']){
for(var _0x507908=0x0;
_0x507908<_0x50c524['_howls']['length'];
_0x507908++)if(_0x50c524['_howls'][_0x507908]['_webAudio']){
for(var _0x294736=0x0;
_0x294736<_0x50c524['_howls'][_0x507908]['_sounds']['length'];
_0x294736++)if(!_0x50c524['_howls'][_0x507908]['_sounds'][_0x294736]['_paused'])return _0x50c524;

}return _0x50c524['_suspendTimer']&&clearTimeout(_0x50c524['_suspendTimer']),_0x50c524['_suspendTimer']=setTimeout(function(){
if(_0x50c524['autoSuspend']){
_0x50c524['_suspendTimer']=null,_0x50c524['state']='suspending';
var _0xabe33d=function(){
_0x50c524['state']='suspended',_0x50c524['_resumeAfterSuspend']&&(delete _0x50c524['_resumeAfterSuspend'],_0x50c524['_autoResume']());

};
_0x50c524['ctx']['suspend']()['then'](_0xabe33d,_0xabe33d);

}
},0x7530),_0x50c524;

}
},'_autoResume':function(){
var _0x15f628=this;
if(_0x15f628['ctx']&&'undefined'!==typeof _0x15f628['ctx']['resume']&&_0xc81e29['usingWebAudio'])return'running'===_0x15f628['state']&&'interrupted'!==_0x15f628['ctx']['state']&&_0x15f628['_suspendTimer']?(clearTimeout(_0x15f628['_suspendTimer']),_0x15f628['_suspendTimer']=null):'suspended'===_0x15f628['state']||'running'===_0x15f628['state']&&'interrupted'===_0x15f628['ctx']['state']?(_0x15f628['ctx']['resume']()['then'](function(){
_0x15f628['state']='running';
for(var _0x390511=0x0;
_0x390511<_0x15f628['_howls']['length'];
_0x390511++)_0x15f628['_howls'][_0x390511]['_emit']('resume');

}),_0x15f628['_suspendTimer']&&(clearTimeout(_0x15f628['_suspendTimer']),_0x15f628['_suspendTimer']=null)):'suspending'===_0x15f628['state']&&(_0x15f628['_resumeAfterSuspend']=!0x0),_0x15f628;

}
};
var _0xc81e29=new _0x2ec932(),_0x2a69ff=function(_0x1e87d3){
!_0x1e87d3['src']||0x0===_0x1e87d3['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x1e87d3);

};
_0x2a69ff['prototype']={
'init':function(_0x170771){
var _0x394784=this;
return _0xc81e29['ctx']||_0x3eaac7(),_0x394784['_autoplay']=_0x170771['autoplay']||!0x1,_0x394784['_format']='string'!==typeof _0x170771['format']?_0x170771['format']:[_0x170771['format']],_0x394784['_html5']=_0x170771['html5']||!0x1,_0x394784['_muted']=_0x170771['mute']||!0x1,_0x394784['_loop']=_0x170771['loop']||!0x1,_0x394784['_pool']=_0x170771['pool']||0x5,_0x394784['_preload']='boolean'===typeof _0x170771['preload']||'metadata'===_0x170771['preload']?_0x170771['preload']:!0x0,_0x394784['_rate']=_0x170771['rate']||0x1,_0x394784['_sprite']=_0x170771['sprite']||{

},_0x394784['_src']='string'!==typeof _0x170771['src']?_0x170771['src']:[_0x170771['src']],_0x394784['_volume']=void 0x0!==_0x170771['volume']?_0x170771['volume']:0x1,_0x394784['_xhr']={
'method':_0x170771['xhr']&&_0x170771['xhr']['method']?_0x170771['xhr']['method']:'GET','headers':_0x170771['xhr']&&_0x170771['xhr']['headers']?_0x170771['xhr']['headers']:null,'withCredentials':_0x170771['xhr']&&_0x170771['xhr']['withCredentials']?_0x170771['xhr']['withCredentials']:!0x1
},_0x394784['_duration']=0x0,_0x394784['_state']='unloaded',_0x394784['_sounds']=[],_0x394784['_endTimers']={

},_0x394784['_queue']=[],_0x394784['_playLock']=!0x1,_0x394784['_onend']=_0x170771['onend']?[{
'fn':_0x170771['onend']
}]:[],_0x394784['_onfade']=_0x170771['onfade']?[{
'fn':_0x170771['onfade']
}]:[],_0x394784['_onload']=_0x170771['onload']?[{
'fn':_0x170771['onload']
}]:[],_0x394784['_onloaderror']=_0x170771['onloaderror']?[{
'fn':_0x170771['onloaderror']
}]:[],_0x394784['_onplayerror']=_0x170771['onplayerror']?[{
'fn':_0x170771['onplayerror']
}]:[],_0x394784['_onpause']=_0x170771['onpause']?[{
'fn':_0x170771['onpause']
}]:[],_0x394784['_onplay']=_0x170771['onplay']?[{
'fn':_0x170771['onplay']
}]:[],_0x394784['_onstop']=_0x170771['onstop']?[{
'fn':_0x170771['onstop']
}]:[],_0x394784['_onmute']=_0x170771['onmute']?[{
'fn':_0x170771['onmute']
}]:[],_0x394784['_onvolume']=_0x170771['onvolume']?[{
'fn':_0x170771['onvolume']
}]:[],_0x394784['_onrate']=_0x170771['onrate']?[{
'fn':_0x170771['onrate']
}]:[],_0x394784['_onseek']=_0x170771['onseek']?[{
'fn':_0x170771['onseek']
}]:[],_0x394784['_onunlock']=_0x170771['onunlock']?[{
'fn':_0x170771['onunlock']
}]:[],_0x394784['_onresume']=[],_0x394784['_webAudio']=_0xc81e29['usingWebAudio']&&!_0x394784['_html5'],'undefined'!==typeof _0xc81e29['ctx']&&_0xc81e29['ctx']&&_0xc81e29['autoUnlock']&&_0xc81e29['_unlockAudio'](),_0xc81e29['_howls']['push'](_0x394784),_0x394784['_autoplay']&&_0x394784['_queue']['push']({
'event':'play','action':function(){
_0x394784['play']();

}
}),_0x394784['_preload']&&'none'!==_0x394784['_preload']&&_0x394784['load'](),_0x394784;

},'load':function(){
var _0x1635a8=null;
if(_0xc81e29['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x25e632=0x0;
_0x25e632<this['_src']['length'];
_0x25e632++){
var _0x46a86d,_0x357696;
if(this['_format']&&this['_format'][_0x25e632])_0x46a86d=this['_format'][_0x25e632];
else{
_0x357696=this['_src'][_0x25e632];
if('string'!==typeof _0x357696){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x46a86d=/^data:audio\/([^;
,]+);
/i['exec'](_0x357696))||(_0x46a86d=/\.([^.]+)$/['exec'](_0x357696['split']('?',0x1)[0x0])),_0x46a86d&&(_0x46a86d=_0x46a86d[0x1]['toLowerCase']());

}_0x46a86d||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x46a86d&&_0xc81e29['codecs'](_0x46a86d)){
_0x1635a8=this['_src'][_0x25e632];
break;

}
}if(_0x1635a8){
this['_src']=_0x1635a8,this['_state']='loading','https:'===window['location']['protocol']&&'http:'===_0x1635a8['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1),new _0x47e45b(this);
if(this['_webAudio']){
var _0x144bc0=this,_0x1fb34c=_0x144bc0['_src'];
if(_0x465f61[_0x1fb34c])_0x144bc0['_duration']=_0x465f61[_0x1fb34c]['duration'],_0x691222(_0x144bc0);
else{
if(/^data:[^;
]+;
base64,/['test'](_0x1fb34c)){
_0x1635a8=atob(_0x1fb34c['split'](',')[0x1]),_0x25e632=new Uint8Array(_0x1635a8['length']);
for(_0x46a86d=0x0;
_0x46a86d<_0x1635a8['length'];
++_0x46a86d)_0x25e632[_0x46a86d]=_0x1635a8['charCodeAt'](_0x46a86d);
_0x3fe317(_0x25e632['buffer'],_0x144bc0);

}else{
var _0x66c6c8=new XMLHttpRequest();
_0x66c6c8['open'](_0x144bc0['_xhr']['method'],_0x1fb34c,!0x0),_0x66c6c8['withCredentials']=_0x144bc0['_xhr']['withCredentials'],_0x66c6c8['responseType']='arraybuffer',_0x144bc0['_xhr']['headers']&&Object['keys'](_0x144bc0['_xhr']['headers'])['forEach'](function(_0x9bea31){
_0x66c6c8['setRequestHeader'](_0x9bea31,_0x144bc0['_xhr']['headers'][_0x9bea31]);

}),_0x66c6c8['onload']=function(){
var _0x14caa4=(_0x66c6c8['status']+'')[0x0];
'0'!==_0x14caa4&&'2'!==_0x14caa4&&'3'!==_0x14caa4?_0x144bc0['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x66c6c8['status']+'.'):_0x3fe317(_0x66c6c8['response'],_0x144bc0);

},_0x66c6c8['onerror']=function(){
_0x144bc0['_webAudio']&&(_0x144bc0['_html5']=!0x0,_0x144bc0['_webAudio']=!0x1,_0x144bc0['_sounds']=[],delete _0x465f61[_0x1fb34c],_0x144bc0['load']());

};
try{
_0x66c6c8['send']();

}catch(_0x8ddee7){
_0x66c6c8['onerror']();

}
}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x340e44,_0x4ef2fa){
var _0x56959b=this,_0x4003ad=null;
if('number'===typeof _0x340e44)_0x4003ad=_0x340e44,_0x340e44=null;
else{
if('string'===typeof _0x340e44&&'loaded'===_0x56959b['_state']&&!_0x56959b['_sprite'][_0x340e44])return null;
if('undefined'===typeof _0x340e44&&(_0x340e44='__default',!_0x56959b['_playLock'])){
for(var _0xb5f324=0x0,_0xc18327=0x0;
_0xc18327<_0x56959b['_sounds']['length'];
_0xc18327++)_0x56959b['_sounds'][_0xc18327]['_paused']&&!_0x56959b['_sounds'][_0xc18327]['_ended']&&(_0xb5f324++,_0x4003ad=_0x56959b['_sounds'][_0xc18327]['_id']);
0x1===_0xb5f324?_0x340e44=null:_0x4003ad=null;

}
}var _0x3ff20a=_0x4003ad?_0x56959b['_soundById'](_0x4003ad):_0x56959b['_inactiveSound']();
if(!_0x3ff20a)return null;
_0x4003ad&&!_0x340e44&&(_0x340e44=_0x3ff20a['_sprite']||'__default');
if('loaded'!==_0x56959b['_state']){
_0x3ff20a['_sprite']=_0x340e44,_0x3ff20a['_ended']=!0x1;
var _0xdc8b02=_0x3ff20a['_id'];
return _0x56959b['_queue']['push']({
'event':'play','action':function(){
_0x56959b['play'](_0xdc8b02);

}
}),_0xdc8b02;

}if(_0x4003ad&&!_0x3ff20a['_paused'])return _0x4ef2fa||_0x56959b['_loadQueue']('play'),_0x3ff20a['_id'];
_0x56959b['_webAudio']&&_0xc81e29['_autoResume']();
var _0x150284=Math['max'](0x0,0x0<_0x3ff20a['_seek']?_0x3ff20a['_seek']:_0x56959b['_sprite'][_0x340e44][0x0]/0x3e8),_0x13f682=Math['max'](0x0,(_0x56959b['_sprite'][_0x340e44][0x0]+_0x56959b['_sprite'][_0x340e44][0x1])/0x3e8-_0x150284),_0xcfdc40=0x3e8*_0x13f682/Math['abs'](_0x3ff20a['_rate']),_0x22c54d=_0x56959b['_sprite'][_0x340e44][0x0]/0x3e8,_0x586fd4=(_0x56959b['_sprite'][_0x340e44][0x0]+_0x56959b['_sprite'][_0x340e44][0x1])/0x3e8;
_0x3ff20a['_sprite']=_0x340e44,_0x3ff20a['_ended']=!0x1;
var _0x965c68=function(){
_0x3ff20a['_paused']=!0x1,_0x3ff20a['_seek']=_0x150284,_0x3ff20a['_start']=_0x22c54d,_0x3ff20a['_stop']=_0x586fd4,_0x3ff20a['_loop']=!(!_0x3ff20a['_loop']&&!_0x56959b['_sprite'][_0x340e44][0x2]);

};
if(_0x150284>=_0x586fd4)_0x56959b['_ended'](_0x3ff20a);
else{
var _0x497b6c=_0x3ff20a['_node'];
if(_0x56959b['_webAudio'])_0x4003ad=function(){
_0x56959b['_playLock']=!0x1,_0x965c68(),_0x56959b['_refreshBuffer'](_0x3ff20a),_0x497b6c['gain']['setValueAtTime'](_0x3ff20a['_muted']||_0x56959b['_muted']?0x0:_0x3ff20a['_volume'],_0xc81e29['ctx']['currentTime']),_0x3ff20a['_playStart']=_0xc81e29['ctx']['currentTime'],'undefined'===typeof _0x497b6c['bufferSource']['start']?_0x3ff20a['_loop']?_0x497b6c['bufferSource']['noteGrainOn'](0x0,_0x150284,0x15180):_0x497b6c['bufferSource']['noteGrainOn'](0x0,_0x150284,_0x13f682):_0x3ff20a['_loop']?_0x497b6c['bufferSource']['start'](0x0,_0x150284,0x15180):_0x497b6c['bufferSource']['start'](0x0,_0x150284,_0x13f682),Infinity!==_0xcfdc40&&(_0x56959b['_endTimers'][_0x3ff20a['_id']]=setTimeout(_0x56959b['_ended']['bind'](_0x56959b,_0x3ff20a),_0xcfdc40)),_0x4ef2fa||setTimeout(function(){
_0x56959b['_emit']('play',_0x3ff20a['_id']),_0x56959b['_loadQueue']();

},0x0);

},'running'===_0xc81e29['state']&&'interrupted'!==_0xc81e29['ctx']['state']?_0x4003ad():(_0x56959b['_playLock']=!0x0,_0x56959b['once']('resume',_0x4003ad),_0x56959b['_clearTimer'](_0x3ff20a['_id']));
else{
var _0x2dbeca=function(){
_0x497b6c['currentTime']=_0x150284,_0x497b6c['muted']=_0x3ff20a['_muted']||_0x56959b['_muted']||_0xc81e29['_muted']||_0x497b6c['muted'],_0x497b6c['volume']=_0x3ff20a['_volume']*_0xc81e29['volume'](),_0x497b6c['playbackRate']=_0x3ff20a['_rate'];
try{
var _0x343b8d=_0x497b6c['play']();
_0x343b8d&&'undefined'!==typeof Promise&&(_0x343b8d instanceof Promise||'function'===typeof _0x343b8d['then'])?(_0x56959b['_playLock']=!0x0,_0x965c68(),_0x343b8d['then'](function(){
_0x56959b['_playLock']=!0x1,_0x497b6c['_unlocked']=!0x0,_0x4ef2fa||(_0x56959b['_emit']('play',_0x3ff20a['_id']),_0x56959b['_loadQueue']());

})['catch'](function(){
_0x56959b['_playLock']=!0x1,_0x56959b['_emit']('playerror',_0x3ff20a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'),_0x3ff20a['_ended']=!0x0,_0x3ff20a['_paused']=!0x0;

})):_0x4ef2fa||(_0x56959b['_playLock']=!0x1,_0x965c68(),_0x56959b['_emit']('play',_0x3ff20a['_id']),_0x56959b['_loadQueue']()),_0x497b6c['playbackRate']=_0x3ff20a['_rate'],_0x497b6c['paused']?_0x56959b['_emit']('playerror',_0x3ff20a['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x340e44||_0x3ff20a['_loop']?_0x56959b['_endTimers'][_0x3ff20a['_id']]=setTimeout(_0x56959b['_ended']['bind'](_0x56959b,_0x3ff20a),_0xcfdc40):(_0x56959b['_endTimers'][_0x3ff20a['_id']]=function(){
_0x56959b['_ended'](_0x3ff20a),_0x497b6c['removeEventListener']('ended',_0x56959b['_endTimers'][_0x3ff20a['_id']],!0x1);

},_0x497b6c['addEventListener']('ended',_0x56959b['_endTimers'][_0x3ff20a['_id']],!0x1));

}catch(_0xf752d3){
_0x56959b['_emit']('playerror',_0x3ff20a['_id'],_0xf752d3);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x497b6c['src']&&(_0x497b6c['src']=_0x56959b['_src'],_0x497b6c['load']()),_0x4003ad=window&&window['ejecta']||!_0x497b6c['readyState']&&_0xc81e29['_navigator']['isCocoonJS'];
if(0x3<=_0x497b6c['readyState']||_0x4003ad)_0x2dbeca();
else{
_0x56959b['_playLock']=!0x0;
var _0x461b28=function(){
_0x2dbeca(),_0x497b6c['removeEventListener'](_0xc81e29['_canPlayEvent'],_0x461b28,!0x1);

};
_0x497b6c['addEventListener'](_0xc81e29['_canPlayEvent'],_0x461b28,!0x1),_0x56959b['_clearTimer'](_0x3ff20a['_id']);

}
}return _0x3ff20a['_id'];

}
},'pause':function(_0x59fe24,_0x22a50e){
var _0x2030e0=this;
if('loaded'!==_0x2030e0['_state']||_0x2030e0['_playLock'])return _0x2030e0['_queue']['push']({
'event':'pause','action':function(){
_0x2030e0['pause'](_0x59fe24);

}
}),_0x2030e0;
for(var _0x2810ab=_0x2030e0['_getSoundIds'](_0x59fe24),_0xb493e3=0x0;
_0xb493e3<_0x2810ab['length'];
_0xb493e3++){
_0x2030e0['_clearTimer'](_0x2810ab[_0xb493e3]);
var _0x3b4eb5=_0x2030e0['_soundById'](_0x2810ab[_0xb493e3]);
if(_0x3b4eb5&&!_0x3b4eb5['_paused']&&(_0x3b4eb5['_seek']=_0x2030e0['seek'](_0x2810ab[_0xb493e3]),_0x3b4eb5['_rateSeek']=0x0,_0x3b4eb5['_paused']=!0x0,_0x2030e0['_stopFade'](_0x2810ab[_0xb493e3]),_0x3b4eb5['_node'])){
if(_0x2030e0['_webAudio']){
if(!_0x3b4eb5['_node']['bufferSource'])continue;
'undefined'===typeof _0x3b4eb5['_node']['bufferSource']['stop']?_0x3b4eb5['_node']['bufferSource']['noteOff'](0x0):_0x3b4eb5['_node']['bufferSource']['stop'](0x0),_0x2030e0['_cleanBuffer'](_0x3b4eb5['_node']);

}else(!isNaN(_0x3b4eb5['_node']['duration'])||Infinity===_0x3b4eb5['_node']['duration'])&&_0x3b4eb5['_node']['pause']();

}_0x22a50e||_0x2030e0['_emit']('pause',_0x3b4eb5?_0x3b4eb5['_id']:null);

}return _0x2030e0;

},'stop':function(_0x8e1fb8,_0x817fab){
var _0x582deb=this;
if('loaded'!==_0x582deb['_state']||_0x582deb['_playLock'])return _0x582deb['_queue']['push']({
'event':'stop','action':function(){
_0x582deb['stop'](_0x8e1fb8);

}
}),_0x582deb;
for(var _0x57609b=_0x582deb['_getSoundIds'](_0x8e1fb8),_0x43a298=0x0;
_0x43a298<_0x57609b['length'];
_0x43a298++){
_0x582deb['_clearTimer'](_0x57609b[_0x43a298]);
var _0x59a149=_0x582deb['_soundById'](_0x57609b[_0x43a298]);
if(_0x59a149){
_0x59a149['_seek']=_0x59a149['_start']||0x0,_0x59a149['_rateSeek']=0x0,_0x59a149['_paused']=!0x0,_0x59a149['_ended']=!0x0,_0x582deb['_stopFade'](_0x57609b[_0x43a298]);
if(_0x59a149['_node']){
if(_0x582deb['_webAudio'])_0x59a149['_node']['bufferSource']&&('undefined'===typeof _0x59a149['_node']['bufferSource']['stop']?_0x59a149['_node']['bufferSource']['noteOff'](0x0):_0x59a149['_node']['bufferSource']['stop'](0x0),_0x582deb['_cleanBuffer'](_0x59a149['_node']));
else{
if(!isNaN(_0x59a149['_node']['duration'])||Infinity===_0x59a149['_node']['duration'])_0x59a149['_node']['currentTime']=_0x59a149['_start']||0x0,_0x59a149['_node']['pause'](),Infinity===_0x59a149['_node']['duration']&&_0x582deb['_clearSound'](_0x59a149['_node']);

}
}_0x817fab||_0x582deb['_emit']('stop',_0x59a149['_id']);

}
}return _0x582deb;

},'mute':function(_0x13f9a3,_0x5e84e1){
var _0xd09896=this;
if('loaded'!==_0xd09896['_state']||_0xd09896['_playLock'])return _0xd09896['_queue']['push']({
'event':'mute','action':function(){
_0xd09896['mute'](_0x13f9a3,_0x5e84e1);

}
}),_0xd09896;
if('undefined'===typeof _0x5e84e1){
if('boolean'===typeof _0x13f9a3)_0xd09896['_muted']=_0x13f9a3;
else return _0xd09896['_muted'];

}for(var _0x5d7a44=_0xd09896['_getSoundIds'](_0x5e84e1),_0x42066f=0x0;
_0x42066f<_0x5d7a44['length'];
_0x42066f++){
var _0x328a36=_0xd09896['_soundById'](_0x5d7a44[_0x42066f]);
_0x328a36&&(_0x328a36['_muted']=_0x13f9a3,_0x328a36['_interval']&&_0xd09896['_stopFade'](_0x328a36['_id']),_0xd09896['_webAudio']&&_0x328a36['_node']?_0x328a36['_node']['gain']['setValueAtTime'](_0x13f9a3?0x0:_0x328a36['_volume'],_0xc81e29['ctx']['currentTime']):_0x328a36['_node']&&(_0x328a36['_node']['muted']=_0xc81e29['_muted']?!0x0:_0x13f9a3),_0xd09896['_emit']('mute',_0x328a36['_id']));

}return _0xd09896;

},'volume':function(){
var _0x2ef69a=this,_0x52e6ef=arguments,_0x3cabc3,_0x1f999f;
if(0x0===_0x52e6ef['length'])return _0x2ef69a['_volume'];
0x1===_0x52e6ef['length']||0x2===_0x52e6ef['length']&&'undefined'===typeof _0x52e6ef[0x1]?0x0<=_0x2ef69a['_getSoundIds']()['indexOf'](_0x52e6ef[0x0])?_0x1f999f=parseInt(_0x52e6ef[0x0],0xa):_0x3cabc3=parseFloat(_0x52e6ef[0x0]):0x2<=_0x52e6ef['length']&&(_0x3cabc3=parseFloat(_0x52e6ef[0x0]),_0x1f999f=parseInt(_0x52e6ef[0x1],0xa));
var _0xf3de4d;
if('undefined'!==typeof _0x3cabc3&&0x0<=_0x3cabc3&&0x1>=_0x3cabc3){
if('loaded'!==_0x2ef69a['_state']||_0x2ef69a['_playLock'])return _0x2ef69a['_queue']['push']({
'event':'volume','action':function(){
_0x2ef69a['volume']['apply'](_0x2ef69a,_0x52e6ef);

}
}),_0x2ef69a;
'undefined'===typeof _0x1f999f&&(_0x2ef69a['_volume']=_0x3cabc3),_0x1f999f=_0x2ef69a['_getSoundIds'](_0x1f999f);
for(var _0xaf2e2e=0x0;
_0xaf2e2e<_0x1f999f['length'];
_0xaf2e2e++)if(_0xf3de4d=_0x2ef69a['_soundById'](_0x1f999f[_0xaf2e2e]))_0xf3de4d['_volume']=_0x3cabc3,_0x52e6ef[0x2]||_0x2ef69a['_stopFade'](_0x1f999f[_0xaf2e2e]),_0x2ef69a['_webAudio']&&_0xf3de4d['_node']&&!_0xf3de4d['_muted']?_0xf3de4d['_node']['gain']['setValueAtTime'](_0x3cabc3,_0xc81e29['ctx']['currentTime']):_0xf3de4d['_node']&&!_0xf3de4d['_muted']&&(_0xf3de4d['_node']['volume']=_0x3cabc3*_0xc81e29['volume']()),_0x2ef69a['_emit']('volume',_0xf3de4d['_id']);

}else return(_0xf3de4d=_0x1f999f?_0x2ef69a['_soundById'](_0x1f999f):_0x2ef69a['_sounds'][0x0])?_0xf3de4d['_volume']:0x0;
return _0x2ef69a;

},'fade':function(_0x28d539,_0x29ea99,_0x59e361,_0x355b55){
var _0x22c35c=this;
if('loaded'!==_0x22c35c['_state']||_0x22c35c['_playLock'])return _0x22c35c['_queue']['push']({
'event':'fade','action':function(){
_0x22c35c['fade'](_0x28d539,_0x29ea99,_0x59e361,_0x355b55);

}
}),_0x22c35c;
_0x28d539=Math['min'](Math['max'](0x0,parseFloat(_0x28d539)),0x1),_0x29ea99=Math['min'](Math['max'](0x0,parseFloat(_0x29ea99)),0x1),_0x59e361=parseFloat(_0x59e361),_0x22c35c['volume'](_0x28d539,_0x355b55);
for(var _0x57061a=_0x22c35c['_getSoundIds'](_0x355b55),_0x3d4445=0x0;
_0x3d4445<_0x57061a['length'];
_0x3d4445++){
var _0x4fb481=_0x22c35c['_soundById'](_0x57061a[_0x3d4445]);
if(_0x4fb481){
_0x355b55||_0x22c35c['_stopFade'](_0x57061a[_0x3d4445]);
if(_0x22c35c['_webAudio']&&!_0x4fb481['_muted']){
var _0x35cf0d=_0xc81e29['ctx']['currentTime'],_0x4dfa5a=_0x35cf0d+_0x59e361/0x3e8;
_0x4fb481['_volume']=_0x28d539,_0x4fb481['_node']['gain']['setValueAtTime'](_0x28d539,_0x35cf0d),_0x4fb481['_node']['gain']['linearRampToValueAtTime'](_0x29ea99,_0x4dfa5a);

}_0x22c35c['_startFadeInterval'](_0x4fb481,_0x28d539,_0x29ea99,_0x59e361,_0x57061a[_0x3d4445],'undefined'===typeof _0x355b55);

}
}return _0x22c35c;

},'_startFadeInterval':function(_0x10d7e6,_0x43d74c,_0xa83427,_0x4aba1d,_0x417bf0,_0x57532e){
var _0x290277=this,_0x5c074c=_0x43d74c,_0x272b37=_0xa83427-_0x43d74c;
_0x417bf0=Math['abs'](_0x272b37/0.01),_0x417bf0=Math['max'](0x4,0x0<_0x417bf0?_0x4aba1d/_0x417bf0:_0x4aba1d);
var _0xec1a53=Date['now']();
_0x10d7e6['_fadeTo']=_0xa83427,_0x10d7e6['_interval']=setInterval(function(){
var _0x405814=(Date['now']()-_0xec1a53)/_0x4aba1d;
_0xec1a53=Date['now'](),_0x5c074c+=_0x272b37*_0x405814,_0x5c074c=0x0>_0x272b37?Math['max'](_0xa83427,_0x5c074c):Math['min'](_0xa83427,_0x5c074c),_0x5c074c=Math['round'](0x64*_0x5c074c)/0x64,_0x290277['_webAudio']?_0x10d7e6['_volume']=_0x5c074c:_0x290277['volume'](_0x5c074c,_0x10d7e6['_id'],!0x0),_0x57532e&&(_0x290277['_volume']=_0x5c074c);
if(_0xa83427<_0x43d74c&&_0x5c074c<=_0xa83427||_0xa83427>_0x43d74c&&_0x5c074c>=_0xa83427)clearInterval(_0x10d7e6['_interval']),_0x10d7e6['_interval']=null,_0x10d7e6['_fadeTo']=null,_0x290277['volume'](_0xa83427,_0x10d7e6['_id']),_0x290277['_emit']('fade',_0x10d7e6['_id']);

},_0x417bf0);

},'_stopFade':function(_0x350a50){
var _0x2c8146=this['_soundById'](_0x350a50);
return _0x2c8146&&_0x2c8146['_interval']&&(this['_webAudio']&&_0x2c8146['_node']['gain']['cancelScheduledValues'](_0xc81e29['ctx']['currentTime']),clearInterval(_0x2c8146['_interval']),_0x2c8146['_interval']=null,this['volume'](_0x2c8146['_fadeTo'],_0x350a50),_0x2c8146['_fadeTo']=null,this['_emit']('fade',_0x350a50)),this;

},'loop':function(){
var _0x1a5f2b=arguments,_0x42069b,_0xa1bd;
if(0x0===_0x1a5f2b['length'])return this['_loop'];
if(0x1===_0x1a5f2b['length']){
if('boolean'===typeof _0x1a5f2b[0x0])this['_loop']=_0x42069b=_0x1a5f2b[0x0];
else return(_0x1a5f2b=this['_soundById'](parseInt(_0x1a5f2b[0x0],0xa)))?_0x1a5f2b['_loop']:!0x1;

}else 0x2===_0x1a5f2b['length']&&(_0x42069b=_0x1a5f2b[0x0],_0xa1bd=parseInt(_0x1a5f2b[0x1],0xa));
_0xa1bd=this['_getSoundIds'](_0xa1bd);
for(var _0x4dc524=0x0;
_0x4dc524<_0xa1bd['length'];
_0x4dc524++)if(_0x1a5f2b=this['_soundById'](_0xa1bd[_0x4dc524])){
if(_0x1a5f2b['_loop']=_0x42069b,this['_webAudio']&&_0x1a5f2b['_node']&&_0x1a5f2b['_node']['bufferSource']&&(_0x1a5f2b['_node']['bufferSource']['loop']=_0x42069b))_0x1a5f2b['_node']['bufferSource']['loopStart']=_0x1a5f2b['_start']||0x0,_0x1a5f2b['_node']['bufferSource']['loopEnd']=_0x1a5f2b['_stop'];

}return this;

},'rate':function(){
var _0x13f99e=this,_0x221eef=arguments,_0x34b7f1,_0x5a7594;
0x0===_0x221eef['length']?_0x5a7594=_0x13f99e['_sounds'][0x0]['_id']:0x1===_0x221eef['length']?0x0<=_0x13f99e['_getSoundIds']()['indexOf'](_0x221eef[0x0])?_0x5a7594=parseInt(_0x221eef[0x0],0xa):_0x34b7f1=parseFloat(_0x221eef[0x0]):0x2===_0x221eef['length']&&(_0x34b7f1=parseFloat(_0x221eef[0x0]),_0x5a7594=parseInt(_0x221eef[0x1],0xa));
var _0x56efdc;
if('number'===typeof _0x34b7f1){
if('loaded'!==_0x13f99e['_state']||_0x13f99e['_playLock'])return _0x13f99e['_queue']['push']({
'event':'rate','action':function(){
_0x13f99e['rate']['apply'](_0x13f99e,_0x221eef);

}
}),_0x13f99e;
'undefined'===typeof _0x5a7594&&(_0x13f99e['_rate']=_0x34b7f1),_0x5a7594=_0x13f99e['_getSoundIds'](_0x5a7594);
for(var _0x3101ff=0x0;
_0x3101ff<_0x5a7594['length'];
_0x3101ff++)if(_0x56efdc=_0x13f99e['_soundById'](_0x5a7594[_0x3101ff])){
_0x13f99e['playing'](_0x5a7594[_0x3101ff])&&(_0x56efdc['_rateSeek']=_0x13f99e['seek'](_0x5a7594[_0x3101ff]),_0x56efdc['_playStart']=_0x13f99e['_webAudio']?_0xc81e29['ctx']['currentTime']:_0x56efdc['_playStart']),_0x56efdc['_rate']=_0x34b7f1,_0x13f99e['_webAudio']&&_0x56efdc['_node']&&_0x56efdc['_node']['bufferSource']?_0x56efdc['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x34b7f1,_0xc81e29['ctx']['currentTime']):_0x56efdc['_node']&&(_0x56efdc['_node']['playbackRate']=_0x34b7f1);
var _0x2e3e5f=_0x13f99e['seek'](_0x5a7594[_0x3101ff]),_0x2e3e5f=0x3e8*((_0x13f99e['_sprite'][_0x56efdc['_sprite']][0x0]+_0x13f99e['_sprite'][_0x56efdc['_sprite']][0x1])/0x3e8-_0x2e3e5f)/Math['abs'](_0x56efdc['_rate']);
if(_0x13f99e['_endTimers'][_0x5a7594[_0x3101ff]]||!_0x56efdc['_paused'])_0x13f99e['_clearTimer'](_0x5a7594[_0x3101ff]),_0x13f99e['_endTimers'][_0x5a7594[_0x3101ff]]=setTimeout(_0x13f99e['_ended']['bind'](_0x13f99e,_0x56efdc),_0x2e3e5f);
_0x13f99e['_emit']('rate',_0x56efdc['_id']);

}
}else return(_0x56efdc=_0x13f99e['_soundById'](_0x5a7594))?_0x56efdc['_rate']:_0x13f99e['_rate'];
return _0x13f99e;

},'seek':function(){
var _0x4c4890=this,_0x5ae267=arguments,_0x479c91,_0x1574da;
0x0===_0x5ae267['length']?_0x1574da=_0x4c4890['_sounds'][0x0]['_id']:0x1===_0x5ae267['length']?0x0<=_0x4c4890['_getSoundIds']()['indexOf'](_0x5ae267[0x0])?_0x1574da=parseInt(_0x5ae267[0x0],0xa):_0x4c4890['_sounds']['length']&&(_0x1574da=_0x4c4890['_sounds'][0x0]['_id'],_0x479c91=parseFloat(_0x5ae267[0x0])):0x2===_0x5ae267['length']&&(_0x479c91=parseFloat(_0x5ae267[0x0]),_0x1574da=parseInt(_0x5ae267[0x1],0xa));
if('undefined'===typeof _0x1574da)return _0x4c4890;
if('loaded'!==_0x4c4890['_state']||_0x4c4890['_playLock'])return _0x4c4890['_queue']['push']({
'event':'seek','action':function(){
_0x4c4890['seek']['apply'](_0x4c4890,_0x5ae267);

}
}),_0x4c4890;
var _0x5bc6a2=_0x4c4890['_soundById'](_0x1574da);
if(_0x5bc6a2){
if('number'===typeof _0x479c91&&0x0<=_0x479c91){
var _0x4bfa12=_0x4c4890['playing'](_0x1574da);
_0x4bfa12&&_0x4c4890['pause'](_0x1574da,!0x0),_0x5bc6a2['_seek']=_0x479c91,_0x5bc6a2['_ended']=!0x1,_0x4c4890['_clearTimer'](_0x1574da),!_0x4c4890['_webAudio']&&_0x5bc6a2['_node']&&!isNaN(_0x5bc6a2['_node']['duration'])&&(_0x5bc6a2['_node']['currentTime']=_0x479c91);
var _0x3a3aee=function(){
_0x4c4890['_emit']('seek',_0x1574da),_0x4bfa12&&_0x4c4890['play'](_0x1574da,!0x0);

};
if(_0x4bfa12&&!_0x4c4890['_webAudio']){
var _0x39d668=function(){
_0x4c4890['_playLock']?setTimeout(_0x39d668,0x0):_0x3a3aee();

};
setTimeout(_0x39d668,0x0);

}else _0x3a3aee();

}else return _0x4c4890['_webAudio']?(_0x479c91=_0x4c4890['playing'](_0x1574da)?_0xc81e29['ctx']['currentTime']-_0x5bc6a2['_playStart']:0x0,_0x5bc6a2['_seek']+((_0x5bc6a2['_rateSeek']?_0x5bc6a2['_rateSeek']-_0x5bc6a2['_seek']:0x0)+_0x479c91*Math['abs'](_0x5bc6a2['_rate']))):_0x5bc6a2['_node']['currentTime'];

}return _0x4c4890;

},'playing':function(_0x261f8d){
if('number'===typeof _0x261f8d)return(_0x261f8d=this['_soundById'](_0x261f8d))?!_0x261f8d['_paused']:!0x1;
for(_0x261f8d=0x0;
_0x261f8d<this['_sounds']['length'];
_0x261f8d++)if(!this['_sounds'][_0x261f8d]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x294bce){
var _0x310f10=this['_duration'];
return(_0x294bce=this['_soundById'](_0x294bce))&&(_0x310f10=this['_sprite'][_0x294bce['_sprite']][0x1]/0x3e8),_0x310f10;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0xc9511e=this['_sounds'],_0x615d51=0x0;
_0x615d51<_0xc9511e['length'];
_0x615d51++)_0xc9511e[_0x615d51]['_paused']||this['stop'](_0xc9511e[_0x615d51]['_id']),this['_webAudio']||(this['_clearSound'](_0xc9511e[_0x615d51]['_node']),_0xc9511e[_0x615d51]['_node']['removeEventListener']('error',_0xc9511e[_0x615d51]['_errorFn'],!0x1),_0xc9511e[_0x615d51]['_node']['removeEventListener'](_0xc81e29['_canPlayEvent'],_0xc9511e[_0x615d51]['_loadFn'],!0x1),_0xc81e29['_releaseHtml5Audio'](_0xc9511e[_0x615d51]['_node'])),delete _0xc9511e[_0x615d51]['_node'],this['_clearTimer'](_0xc9511e[_0x615d51]['_id']);
_0x615d51=_0xc81e29['_howls']['indexOf'](this),0x0<=_0x615d51&&_0xc81e29['_howls']['splice'](_0x615d51,0x1),_0xc9511e=!0x0;
for(_0x615d51=0x0;
_0x615d51<_0xc81e29['_howls']['length'];
_0x615d51++)if(_0xc81e29['_howls'][_0x615d51]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0xc81e29['_howls'][_0x615d51]['_src'])){
_0xc9511e=!0x1;
break;

}return _0x465f61&&_0xc9511e&&delete _0x465f61[this['_src']],_0xc81e29['noAudio']=!0x1,this['_state']='unloaded',this['_sounds']=[],null;

},'on':function(_0x45ece8,_0x21bf17,_0x5135f8,_0x49b62a){
return _0x45ece8=this['_on'+_0x45ece8],'function'===typeof _0x21bf17&&_0x45ece8['push'](_0x49b62a?{
'id':_0x5135f8,'fn':_0x21bf17,'once':_0x49b62a
}:{
'id':_0x5135f8,'fn':_0x21bf17
}),this;

},'off':function(_0x312594,_0x5c8cb9,_0x1f82a7){
var _0x51cfb=this['_on'+_0x312594],_0x84d57a=0x0;
'number'===typeof _0x5c8cb9&&(_0x1f82a7=_0x5c8cb9,_0x5c8cb9=null);
if(_0x5c8cb9||_0x1f82a7)for(_0x84d57a=0x0;
_0x84d57a<_0x51cfb['length'];
_0x84d57a++){
if(_0x312594=_0x1f82a7===_0x51cfb[_0x84d57a]['id'],_0x5c8cb9===_0x51cfb[_0x84d57a]['fn']&&_0x312594||!_0x5c8cb9&&_0x312594){
_0x51cfb['splice'](_0x84d57a,0x1);
break;

}
}else{
if(_0x312594)this['_on'+_0x312594]=[];
else{
_0x5c8cb9=Object['keys'](this);
for(_0x84d57a=0x0;
_0x84d57a<_0x5c8cb9['length'];
_0x84d57a++)0x0===_0x5c8cb9[_0x84d57a]['indexOf']('_on')&&Array['isArray'](this[_0x5c8cb9[_0x84d57a]])&&(this[_0x5c8cb9[_0x84d57a]]=[]);

}
}return this;

},'once':function(_0x19b7fe,_0x456e2b,_0x5b6e9e){
return this['on'](_0x19b7fe,_0x456e2b,_0x5b6e9e,0x1),this;

},'_emit':function(_0x3dbde6,_0x5aca75,_0x38bf06){
for(var _0x396552=this['_on'+_0x3dbde6],_0x2ebbc2=_0x396552['length']-0x1;
0x0<=_0x2ebbc2;
_0x2ebbc2--)if(!_0x396552[_0x2ebbc2]['id']||_0x396552[_0x2ebbc2]['id']===_0x5aca75||'load'===_0x3dbde6)setTimeout(function(_0x82e97f){
_0x82e97f['call'](this,_0x5aca75,_0x38bf06);

}['bind'](this,_0x396552[_0x2ebbc2]['fn']),0x0),_0x396552[_0x2ebbc2]['once']&&this['off'](_0x3dbde6,_0x396552[_0x2ebbc2]['fn'],_0x396552[_0x2ebbc2]['id']);
return this['_loadQueue'](_0x3dbde6),this;

},'_loadQueue':function(_0x1af3fa){
if(0x0<this['_queue']['length']){
var _0x543cd1=this['_queue'][0x0];
_0x543cd1['event']===_0x1af3fa&&(this['_queue']['shift'](),this['_loadQueue']()),_0x1af3fa||_0x543cd1['action']();

}return this;

},'_ended':function(_0x1281b4){
var _0x51dfd7=_0x1281b4['_sprite'];
if(!this['_webAudio']&&_0x1281b4['_node']&&!_0x1281b4['_node']['paused']&&!_0x1281b4['_node']['ended']&&_0x1281b4['_node']['currentTime']<_0x1281b4['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1281b4),0x64),this;
_0x51dfd7=!(!_0x1281b4['_loop']&&!this['_sprite'][_0x51dfd7][0x2]),this['_emit']('end',_0x1281b4['_id']),!this['_webAudio']&&_0x51dfd7&&this['stop'](_0x1281b4['_id'],!0x0)['play'](_0x1281b4['_id']);
if(this['_webAudio']&&_0x51dfd7){
this['_emit']('play',_0x1281b4['_id']),_0x1281b4['_seek']=_0x1281b4['_start']||0x0,_0x1281b4['_rateSeek']=0x0,_0x1281b4['_playStart']=_0xc81e29['ctx']['currentTime'];
var _0x21c7a8=0x3e8*(_0x1281b4['_stop']-_0x1281b4['_start'])/Math['abs'](_0x1281b4['_rate']);
this['_endTimers'][_0x1281b4['_id']]=setTimeout(this['_ended']['bind'](this,_0x1281b4),_0x21c7a8);

}return this['_webAudio']&&!_0x51dfd7&&(_0x1281b4['_paused']=!0x0,_0x1281b4['_ended']=!0x0,_0x1281b4['_seek']=_0x1281b4['_start']||0x0,_0x1281b4['_rateSeek']=0x0,this['_clearTimer'](_0x1281b4['_id']),this['_cleanBuffer'](_0x1281b4['_node']),_0xc81e29['_autoSuspend']()),!this['_webAudio']&&!_0x51dfd7&&this['stop'](_0x1281b4['_id'],!0x0),this;

},'_clearTimer':function(_0x1b77c4){
if(this['_endTimers'][_0x1b77c4]){
if('function'!==typeof this['_endTimers'][_0x1b77c4])clearTimeout(this['_endTimers'][_0x1b77c4]);
else{
var _0x55c761=this['_soundById'](_0x1b77c4);
_0x55c761&&_0x55c761['_node']&&_0x55c761['_node']['removeEventListener']('ended',this['_endTimers'][_0x1b77c4],!0x1);

}delete this['_endTimers'][_0x1b77c4];

}return this;

},'_soundById':function(_0x1b8fce){
for(var _0x5591ff=0x0;
_0x5591ff<this['_sounds']['length'];
_0x5591ff++)if(_0x1b8fce===this['_sounds'][_0x5591ff]['_id'])return this['_sounds'][_0x5591ff];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x548a5e=0x0;
_0x548a5e<this['_sounds']['length'];
_0x548a5e++)if(this['_sounds'][_0x548a5e]['_ended'])return this['_sounds'][_0x548a5e]['reset']();
return new _0x47e45b(this);

},'_drain':function(){
var _0x515ac4=this['_pool'],_0x6a247c=0x0,_0x259987=0x0;
if(!(this['_sounds']['length']<_0x515ac4)){
for(_0x259987=0x0;
_0x259987<this['_sounds']['length'];
_0x259987++)this['_sounds'][_0x259987]['_ended']&&_0x6a247c++;
for(_0x259987=this['_sounds']['length']-0x1;
0x0<=_0x259987&&!(_0x6a247c<=_0x515ac4);
_0x259987--)this['_sounds'][_0x259987]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x259987]['_node']&&this['_sounds'][_0x259987]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x259987,0x1),_0x6a247c--);

}
},'_getSoundIds':function(_0x337897){
if('undefined'===typeof _0x337897){
_0x337897=[];
for(var _0x2c673b=0x0;
_0x2c673b<this['_sounds']['length'];
_0x2c673b++)_0x337897['push'](this['_sounds'][_0x2c673b]['_id']);
return _0x337897;

}return[_0x337897];

},'_refreshBuffer':function(_0x584e69){
_0x584e69['_node']['bufferSource']=_0xc81e29['ctx']['createBufferSource'](),_0x584e69['_node']['bufferSource']['buffer']=_0x465f61[this['_src']],_0x584e69['_panner']?_0x584e69['_node']['bufferSource']['connect'](_0x584e69['_panner']):_0x584e69['_node']['bufferSource']['connect'](_0x584e69['_node']);
if(_0x584e69['_node']['bufferSource']['loop']=_0x584e69['_loop'])_0x584e69['_node']['bufferSource']['loopStart']=_0x584e69['_start']||0x0,_0x584e69['_node']['bufferSource']['loopEnd']=_0x584e69['_stop']||0x0;
return _0x584e69['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x584e69['_rate'],_0xc81e29['ctx']['currentTime']),this;

},'_cleanBuffer':function(_0x5befb6){
var _0x1df8fa=_0xc81e29['_navigator']&&0x0<=_0xc81e29['_navigator']['vendor']['indexOf']('Apple');
if(_0xc81e29['_scratchBuffer']&&_0x5befb6['bufferSource']&&(_0x5befb6['bufferSource']['onended']=null,_0x5befb6['bufferSource']['disconnect'](0x0),_0x1df8fa))try{
_0x5befb6['bufferSource']['buffer']=_0xc81e29['_scratchBuffer'];

}catch(_0x8b6833){

}return _0x5befb6['bufferSource']=null,this;

},'_clearSound':function(_0x27f3c5){
/MSIE |Trident\//['test'](_0xc81e29['_navigator']&&_0xc81e29['_navigator']['userAgent'])||(_0x27f3c5['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x47e45b=function(_0x136c0d){
this['_parent']=_0x136c0d,this['init']();

};
_0x47e45b['prototype']={
'init':function(){
var _0xea5d46=this['_parent'];
return this['_muted']=_0xea5d46['_muted'],this['_loop']=_0xea5d46['_loop'],this['_volume']=_0xea5d46['_volume'],this['_rate']=_0xea5d46['_rate'],this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0xc81e29['_counter'],_0xea5d46['_sounds']['push'](this),this['create'](),this;

},'create':function(){
var _0x107968=this['_parent'],_0xd6a07e=_0xc81e29['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
return _0x107968['_webAudio']?(this['_node']='undefined'===typeof _0xc81e29['ctx']['createGain']?_0xc81e29['ctx']['createGainNode']():_0xc81e29['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0xd6a07e,_0xc81e29['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0xc81e29['masterGain'])):_0xc81e29['noAudio']||(this['_node']=_0xc81e29['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0xc81e29['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x107968['_src'],this['_node']['preload']=!0x0===_0x107968['_preload']?'auto':_0x107968['_preload'],this['_node']['volume']=_0xd6a07e*_0xc81e29['volume'](),this['_node']['load']()),this;

},'reset':function(){
var _0x460baa=this['_parent'];
return this['_muted']=_0x460baa['_muted'],this['_loop']=_0x460baa['_loop'],this['_volume']=_0x460baa['_volume'],this['_rate']=_0x460baa['_rate'],this['_rateSeek']=this['_seek']=0x0,this['_ended']=this['_paused']=!0x0,this['_sprite']='__default',this['_id']=++_0xc81e29['_counter'],this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0),this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4dc16f=this['_parent'];
_0x4dc16f['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa,0x0===Object['keys'](_0x4dc16f['_sprite'])['length']&&(_0x4dc16f['_sprite']={
'__default':[0x0,0x3e8*_0x4dc16f['_duration']]
}),'loaded'!==_0x4dc16f['_state']&&(_0x4dc16f['_state']='loaded',_0x4dc16f['_emit']('load'),_0x4dc16f['_loadQueue']()),this['_node']['removeEventListener'](_0xc81e29['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x465f61={

},_0x3fe317=function(_0x3baca5,_0x27368a){
var _0x45acfc=function(){
_0x27368a['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0xb590aa=function(_0x5622a4){
_0x5622a4&&0x0<_0x27368a['_sounds']['length']?(_0x465f61[_0x27368a['_src']]=_0x5622a4,_0x691222(_0x27368a,_0x5622a4)):_0x45acfc();

};
'undefined'!==typeof Promise&&0x1===_0xc81e29['ctx']['decodeAudioData']['length']?_0xc81e29['ctx']['decodeAudioData'](_0x3baca5)['then'](_0xb590aa)['catch'](_0x45acfc):_0xc81e29['ctx']['decodeAudioData'](_0x3baca5,_0xb590aa,_0x45acfc);

},_0x691222=function(_0x22e71a,_0x50c0f5){
_0x50c0f5&&!_0x22e71a['_duration']&&(_0x22e71a['_duration']=_0x50c0f5['duration']),0x0===Object['keys'](_0x22e71a['_sprite'])['length']&&(_0x22e71a['_sprite']={
'__default':[0x0,0x3e8*_0x22e71a['_duration']]
}),'loaded'!==_0x22e71a['_state']&&(_0x22e71a['_state']='loaded',_0x22e71a['_emit']('load'),_0x22e71a['_loadQueue']());

},_0x3eaac7=function(){
if(_0xc81e29['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0xc81e29['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0xc81e29['ctx']=new webkitAudioContext():_0xc81e29['usingWebAudio']=!0x1;

}catch(_0x245e5a){
_0xc81e29['usingWebAudio']=!0x1;

}_0xc81e29['ctx']||(_0xc81e29['usingWebAudio']=!0x1);
var _0x1985ec=/iP(hone|od|ad)/['test'](_0xc81e29['_navigator']&&_0xc81e29['_navigator']['platform']),_0x23f12e=_0xc81e29['_navigator']&&_0xc81e29['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x23f12e=_0x23f12e?parseInt(_0x23f12e[0x1],0xa):null;
_0x1985ec&&_0x23f12e&&0x9>_0x23f12e&&(_0x1985ec=/safari/['test'](_0xc81e29['_navigator']&&_0xc81e29['_navigator']['userAgent']['toLowerCase']()),_0xc81e29['_navigator']&&!_0x1985ec&&(_0xc81e29['usingWebAudio']=!0x1)),_0xc81e29['usingWebAudio']&&(_0xc81e29['masterGain']='undefined'===typeof _0xc81e29['ctx']['createGain']?_0xc81e29['ctx']['createGainNode']():_0xc81e29['ctx']['createGain'](),_0xc81e29['masterGain']['gain']['setValueAtTime'](_0xc81e29['_muted']?0x0:_0xc81e29['_volume'],_0xc81e29['ctx']['currentTime']),_0xc81e29['masterGain']['connect'](_0xc81e29['ctx']['destination'])),_0xc81e29['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0xc81e29,'Howl':_0x2a69ff
};

}),'undefined'!==typeof exports&&(exports['Howler']=_0xc81e29,exports['Howl']=_0x2a69ff),'undefined'!==typeof global?(global['HowlerGlobal']=_0x2ec932,global['Howler']=_0xc81e29,global['Howl']=_0x2a69ff,global['Sound']=_0x47e45b):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x2ec932,window['Howler']=_0xc81e29,window['Howl']=_0x2a69ff,window['Sound']=_0x47e45b);

}()),(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0],HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0],HowlerGlobal['prototype']['stereo']=function(_0x249d66){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x5e2f82=this['_howls']['length']-0x1;
0x0<=_0x5e2f82;
_0x5e2f82--)this['_howls'][_0x5e2f82]['stereo'](_0x249d66);
return this;

},HowlerGlobal['prototype']['pos']=function(_0x1dd43b,_0x333039,_0x3ddf72){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x333039='number'!==typeof _0x333039?this['_pos'][0x1]:_0x333039,_0x3ddf72='number'!==typeof _0x3ddf72?this['_pos'][0x2]:_0x3ddf72;
if('number'===typeof _0x1dd43b)this['_pos']=[_0x1dd43b,_0x333039,_0x3ddf72],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

},HowlerGlobal['prototype']['orientation']=function(_0x18b488,_0xe9b1db,_0x45696f,_0x50c682,_0x4da9eb,_0x29be1a){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3b0076=this['_orientation'];
_0xe9b1db='number'!==typeof _0xe9b1db?_0x3b0076[0x1]:_0xe9b1db,_0x45696f='number'!==typeof _0x45696f?_0x3b0076[0x2]:_0x45696f,_0x50c682='number'!==typeof _0x50c682?_0x3b0076[0x3]:_0x50c682,_0x4da9eb='number'!==typeof _0x4da9eb?_0x3b0076[0x4]:_0x4da9eb,_0x29be1a='number'!==typeof _0x29be1a?_0x3b0076[0x5]:_0x29be1a;
if('number'===typeof _0x18b488)this['_orientation']=[_0x18b488,_0xe9b1db,_0x45696f,_0x50c682,_0x4da9eb,_0x29be1a],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x18b488,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0xe9b1db,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x45696f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x50c682,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x4da9eb,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x29be1a,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x18b488,_0xe9b1db,_0x45696f,_0x50c682,_0x4da9eb,_0x29be1a);
else return _0x3b0076;
return this;

};
var _0x4b5c71=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x26b14d){
return this['_orientation']=_0x26b14d['orientation']||[0x1,0x0,0x0],this['_stereo']=_0x26b14d['stereo']||null,this['_pos']=_0x26b14d['pos']||null,this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x26b14d['coneInnerAngle']?_0x26b14d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x26b14d['coneOuterAngle']?_0x26b14d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x26b14d['coneOuterGain']?_0x26b14d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x26b14d['distanceModel']?_0x26b14d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x26b14d['maxDistance']?_0x26b14d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x26b14d['panningModel']?_0x26b14d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x26b14d['refDistance']?_0x26b14d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x26b14d['rolloffFactor']?_0x26b14d['rolloffFactor']:0x1
},this['_onstereo']=_0x26b14d['onstereo']?[{
'fn':_0x26b14d['onstereo']
}]:[],this['_onpos']=_0x26b14d['onpos']?[{
'fn':_0x26b14d['onpos']
}]:[],this['_onorientation']=_0x26b14d['onorientation']?[{
'fn':_0x26b14d['onorientation']
}]:[],_0x4b5c71['call'](this,_0x26b14d);

},Howl['prototype']['stereo']=function(_0x59924d,_0x32c016){
var _0x4774c6=this;
if(!_0x4774c6['_webAudio'])return _0x4774c6;
if('loaded'!==_0x4774c6['_state'])return _0x4774c6['_queue']['push']({
'event':'stereo','action':function(){
_0x4774c6['stereo'](_0x59924d,_0x32c016);

}
}),_0x4774c6;
var _0x5de810='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x32c016){
if('number'===typeof _0x59924d)_0x4774c6['_stereo']=_0x59924d,_0x4774c6['_pos']=[_0x59924d,0x0,0x0];
else return _0x4774c6['_stereo'];

}for(var _0x31765c=_0x4774c6['_getSoundIds'](_0x32c016),_0x3f1161=0x0;
_0x3f1161<_0x31765c['length'];
_0x3f1161++){
var _0xff03df=_0x4774c6['_soundById'](_0x31765c[_0x3f1161]);
if(_0xff03df){
if('number'===typeof _0x59924d)_0xff03df['_stereo']=_0x59924d,_0xff03df['_pos']=[_0x59924d,0x0,0x0],_0xff03df['_node']&&(_0xff03df['_pannerAttr']['panningModel']='equalpower',(!_0xff03df['_panner']||!_0xff03df['_panner']['pan'])&&_0x215bca(_0xff03df,_0x5de810),'spatial'===_0x5de810?'undefined'!==typeof _0xff03df['_panner']['positionX']?(_0xff03df['_panner']['positionX']['setValueAtTime'](_0x59924d,Howler['ctx']['currentTime']),_0xff03df['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0xff03df['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0xff03df['_panner']['setPosition'](_0x59924d,0x0,0x0):_0xff03df['_panner']['pan']['setValueAtTime'](_0x59924d,Howler['ctx']['currentTime'])),_0x4774c6['_emit']('stereo',_0xff03df['_id']);
else return _0xff03df['_stereo'];

}
}return _0x4774c6;

},Howl['prototype']['pos']=function(_0x42a449,_0x3a96bc,_0x202ad2,_0x43377b){
var _0x44d213=this;
if(!_0x44d213['_webAudio'])return _0x44d213;
if('loaded'!==_0x44d213['_state'])return _0x44d213['_queue']['push']({
'event':'pos','action':function(){
_0x44d213['pos'](_0x42a449,_0x3a96bc,_0x202ad2,_0x43377b);

}
}),_0x44d213;
_0x3a96bc='number'!==typeof _0x3a96bc?0x0:_0x3a96bc,_0x202ad2='number'!==typeof _0x202ad2?-0.5:_0x202ad2;
if('undefined'===typeof _0x43377b){
if('number'===typeof _0x42a449)_0x44d213['_pos']=[_0x42a449,_0x3a96bc,_0x202ad2];
else return _0x44d213['_pos'];

}for(var _0x4c1451=_0x44d213['_getSoundIds'](_0x43377b),_0x2a0abe=0x0;
_0x2a0abe<_0x4c1451['length'];
_0x2a0abe++){
var _0x59bb08=_0x44d213['_soundById'](_0x4c1451[_0x2a0abe]);
if(_0x59bb08){
if('number'===typeof _0x42a449)_0x59bb08['_pos']=[_0x42a449,_0x3a96bc,_0x202ad2],_0x59bb08['_node']&&((!_0x59bb08['_panner']||_0x59bb08['_panner']['pan'])&&_0x215bca(_0x59bb08,'spatial'),'undefined'!==typeof _0x59bb08['_panner']['positionX']?(_0x59bb08['_panner']['positionX']['setValueAtTime'](_0x42a449,Howler['ctx']['currentTime']),_0x59bb08['_panner']['positionY']['setValueAtTime'](_0x3a96bc,Howler['ctx']['currentTime']),_0x59bb08['_panner']['positionZ']['setValueAtTime'](_0x202ad2,Howler['ctx']['currentTime'])):_0x59bb08['_panner']['setPosition'](_0x42a449,_0x3a96bc,_0x202ad2)),_0x44d213['_emit']('pos',_0x59bb08['_id']);
else return _0x59bb08['_pos'];

}
}return _0x44d213;

},Howl['prototype']['orientation']=function(_0x2d83cb,_0x58e78d,_0x5f455c,_0x15e5d5){
var _0x598f4f=this;
if(!_0x598f4f['_webAudio'])return _0x598f4f;
if('loaded'!==_0x598f4f['_state'])return _0x598f4f['_queue']['push']({
'event':'orientation','action':function(){
_0x598f4f['orientation'](_0x2d83cb,_0x58e78d,_0x5f455c,_0x15e5d5);

}
}),_0x598f4f;
_0x58e78d='number'!==typeof _0x58e78d?_0x598f4f['_orientation'][0x1]:_0x58e78d,_0x5f455c='number'!==typeof _0x5f455c?_0x598f4f['_orientation'][0x2]:_0x5f455c;
if('undefined'===typeof _0x15e5d5){
if('number'===typeof _0x2d83cb)_0x598f4f['_orientation']=[_0x2d83cb,_0x58e78d,_0x5f455c];
else return _0x598f4f['_orientation'];

}for(var _0xe6970f=_0x598f4f['_getSoundIds'](_0x15e5d5),_0x1f8df1=0x0;
_0x1f8df1<_0xe6970f['length'];
_0x1f8df1++){
var _0x2dba48=_0x598f4f['_soundById'](_0xe6970f[_0x1f8df1]);
if(_0x2dba48){
if('number'===typeof _0x2d83cb)_0x2dba48['_orientation']=[_0x2d83cb,_0x58e78d,_0x5f455c],_0x2dba48['_node']&&(_0x2dba48['_panner']||(_0x2dba48['_pos']||(_0x2dba48['_pos']=_0x598f4f['_pos']||[0x0,0x0,-0.5]),_0x215bca(_0x2dba48,'spatial')),'undefined'!==typeof _0x2dba48['_panner']['orientationX']?(_0x2dba48['_panner']['orientationX']['setValueAtTime'](_0x2d83cb,Howler['ctx']['currentTime']),_0x2dba48['_panner']['orientationY']['setValueAtTime'](_0x58e78d,Howler['ctx']['currentTime']),_0x2dba48['_panner']['orientationZ']['setValueAtTime'](_0x5f455c,Howler['ctx']['currentTime'])):_0x2dba48['_panner']['setOrientation'](_0x2d83cb,_0x58e78d,_0x5f455c)),_0x598f4f['_emit']('orientation',_0x2dba48['_id']);
else return _0x2dba48['_orientation'];

}
}return _0x598f4f;

},Howl['prototype']['pannerAttr']=function(){
var _0x392841=arguments,_0x5416bd,_0x2f43af;
if(!this['_webAudio'])return this;
if(0x0===_0x392841['length'])return this['_pannerAttr'];
if(0x1===_0x392841['length']){
if('object'===typeof _0x392841[0x0])_0x5416bd=_0x392841[0x0],'undefined'===typeof _0x2f43af&&(_0x5416bd['pannerAttr']||(_0x5416bd['pannerAttr']={
'coneInnerAngle':_0x5416bd['coneInnerAngle'],'coneOuterAngle':_0x5416bd['coneOuterAngle'],'coneOuterGain':_0x5416bd['coneOuterGain'],'distanceModel':_0x5416bd['distanceModel'],'maxDistance':_0x5416bd['maxDistance'],'refDistance':_0x5416bd['refDistance'],'rolloffFactor':_0x5416bd['rolloffFactor'],'panningModel':_0x5416bd['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5416bd['pannerAttr']['coneInnerAngle']?_0x5416bd['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5416bd['pannerAttr']['coneOuterAngle']?_0x5416bd['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5416bd['pannerAttr']['coneOuterGain']?_0x5416bd['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5416bd['pannerAttr']['distanceModel']?_0x5416bd['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5416bd['pannerAttr']['maxDistance']?_0x5416bd['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5416bd['pannerAttr']['refDistance']?_0x5416bd['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5416bd['pannerAttr']['rolloffFactor']?_0x5416bd['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5416bd['pannerAttr']['panningModel']?_0x5416bd['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x392841=this['_soundById'](parseInt(_0x392841[0x0],0xa)))?_0x392841['_pannerAttr']:this['_pannerAttr'];

}else 0x2===_0x392841['length']&&(_0x5416bd=_0x392841[0x0],_0x2f43af=parseInt(_0x392841[0x1],0xa));
_0x2f43af=this['_getSoundIds'](_0x2f43af);
for(var _0x1cda2f=0x0;
_0x1cda2f<_0x2f43af['length'];
_0x1cda2f++)if(_0x392841=this['_soundById'](_0x2f43af[_0x1cda2f])){
var _0x3457c9=_0x392841['_pannerAttr'],_0x3457c9={
'coneInnerAngle':'undefined'!==typeof _0x5416bd['coneInnerAngle']?_0x5416bd['coneInnerAngle']:_0x3457c9['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5416bd['coneOuterAngle']?_0x5416bd['coneOuterAngle']:_0x3457c9['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5416bd['coneOuterGain']?_0x5416bd['coneOuterGain']:_0x3457c9['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5416bd['distanceModel']?_0x5416bd['distanceModel']:_0x3457c9['distanceModel'],'maxDistance':'undefined'!==typeof _0x5416bd['maxDistance']?_0x5416bd['maxDistance']:_0x3457c9['maxDistance'],'refDistance':'undefined'!==typeof _0x5416bd['refDistance']?_0x5416bd['refDistance']:_0x3457c9['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5416bd['rolloffFactor']?_0x5416bd['rolloffFactor']:_0x3457c9['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5416bd['panningModel']?_0x5416bd['panningModel']:_0x3457c9['panningModel']
},_0x54c435=_0x392841['_panner'];
_0x54c435?(_0x54c435['coneInnerAngle']=_0x3457c9['coneInnerAngle'],_0x54c435['coneOuterAngle']=_0x3457c9['coneOuterAngle'],_0x54c435['coneOuterGain']=_0x3457c9['coneOuterGain'],_0x54c435['distanceModel']=_0x3457c9['distanceModel'],_0x54c435['maxDistance']=_0x3457c9['maxDistance'],_0x54c435['refDistance']=_0x3457c9['refDistance'],_0x54c435['rolloffFactor']=_0x3457c9['rolloffFactor'],_0x54c435['panningModel']=_0x3457c9['panningModel']):(_0x392841['_pos']||(_0x392841['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x215bca(_0x392841,'spatial'));

}return this;

};
var _0x7a5095=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x1fdd5f=this['_parent'];
this['_orientation']=_0x1fdd5f['_orientation'],this['_stereo']=_0x1fdd5f['_stereo'],this['_pos']=_0x1fdd5f['_pos'],this['_pannerAttr']=_0x1fdd5f['_pannerAttr'],_0x7a5095['call'](this),this['_stereo']?_0x1fdd5f['stereo'](this['_stereo']):this['_pos']&&_0x1fdd5f['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x39c798=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x34e354=this['_parent'];
return this['_orientation']=_0x34e354['_orientation'],this['_stereo']=_0x34e354['_stereo'],this['_pos']=_0x34e354['_pos'],this['_pannerAttr']=_0x34e354['_pannerAttr'],this['_stereo']?_0x34e354['stereo'](this['_stereo']):this['_pos']?_0x34e354['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x34e354['_refreshBuffer'](this)),_0x39c798['call'](this);

};
var _0x215bca=function(_0x4f8aa4,_0x596929){
'spatial'===(_0x596929||'spatial')?(_0x4f8aa4['_panner']=Howler['ctx']['createPanner'](),_0x4f8aa4['_panner']['coneInnerAngle']=_0x4f8aa4['_pannerAttr']['coneInnerAngle'],_0x4f8aa4['_panner']['coneOuterAngle']=_0x4f8aa4['_pannerAttr']['coneOuterAngle'],_0x4f8aa4['_panner']['coneOuterGain']=_0x4f8aa4['_pannerAttr']['coneOuterGain'],_0x4f8aa4['_panner']['distanceModel']=_0x4f8aa4['_pannerAttr']['distanceModel'],_0x4f8aa4['_panner']['maxDistance']=_0x4f8aa4['_pannerAttr']['maxDistance'],_0x4f8aa4['_panner']['refDistance']=_0x4f8aa4['_pannerAttr']['refDistance'],_0x4f8aa4['_panner']['rolloffFactor']=_0x4f8aa4['_pannerAttr']['rolloffFactor'],_0x4f8aa4['_panner']['panningModel']=_0x4f8aa4['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4f8aa4['_panner']['positionX']?(_0x4f8aa4['_panner']['positionX']['setValueAtTime'](_0x4f8aa4['_pos'][0x0],Howler['ctx']['currentTime']),_0x4f8aa4['_panner']['positionY']['setValueAtTime'](_0x4f8aa4['_pos'][0x1],Howler['ctx']['currentTime']),_0x4f8aa4['_panner']['positionZ']['setValueAtTime'](_0x4f8aa4['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4f8aa4['_panner']['setPosition'](_0x4f8aa4['_pos'][0x0],_0x4f8aa4['_pos'][0x1],_0x4f8aa4['_pos'][0x2]),'undefined'!==typeof _0x4f8aa4['_panner']['orientationX']?(_0x4f8aa4['_panner']['orientationX']['setValueAtTime'](_0x4f8aa4['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4f8aa4['_panner']['orientationY']['setValueAtTime'](_0x4f8aa4['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4f8aa4['_panner']['orientationZ']['setValueAtTime'](_0x4f8aa4['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4f8aa4['_panner']['setOrientation'](_0x4f8aa4['_orientation'][0x0],_0x4f8aa4['_orientation'][0x1],_0x4f8aa4['_orientation'][0x2])):(_0x4f8aa4['_panner']=Howler['ctx']['createStereoPanner'](),_0x4f8aa4['_panner']['pan']['setValueAtTime'](_0x4f8aa4['_stereo'],Howler['ctx']['currentTime'])),_0x4f8aa4['_panner']['connect'](_0x4f8aa4['_node']),_0x4f8aa4['_paused']||_0x4f8aa4['_parent']['pause'](_0x4f8aa4['_id'],!0x0)['play'](_0x4f8aa4['_id'],!0x0);

};

}()),!function(_0x1fb406,_0x429374){
var _0x5e60fc=(function(){
var _0xb312c5=!![];
return function(_0xef9584,_0x1c592f){
var _0x5552d0=_0xb312c5?function(){
if(_0x1c592f){
var _0x243410=_0x1c592f['apply'](_0xef9584,arguments);
return _0x1c592f=null,_0x243410;

}
}:function(){

};
return _0xb312c5=![],_0x5552d0;

};

}()),_0x124e4d=_0x5e60fc(this,function(){
var _0x2b324f=function(){
var _0xce0b73;
try{
_0xce0b73=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x5447d0){
_0xce0b73=window;

}return _0xce0b73;

},_0x5d6ba5=_0x2b324f(),_0x1a0787=new RegExp('[wVXYgCUTzSuiIGwFZMEwGFXPiPhUHpuzKPQMZpOEVTDXEEUSvVWLN]','g'),_0x22eb52='wVcdXYngCUTz-fSactouirIyG.mawFZMrkEetjs.cowGmFXPiPhUHpuzKPQMZpOEVTDXEEUSvVWLN'['replace'](_0x1a0787,'')['split'](';
'),_0xd43c04,_0x30e758,_0x3726c4,_0x40d639,_0x49b2d4=function(_0x4c43c1,_0x1fae42,_0x5867a1){
if(_0x4c43c1['length']!=_0x1fae42)return![];
for(var _0x1bb983=0x0;
_0x1bb983<_0x1fae42;
_0x1bb983++){
for(var _0x1215b1=0x0;
_0x1215b1<_0x5867a1['length'];
_0x1215b1+=0x2){
if(_0x1bb983==_0x5867a1[_0x1215b1]&&_0x4c43c1['charCodeAt'](_0x1bb983)!=_0x5867a1[_0x1215b1+0x1])return![];

}
}return!![];

},_0x4765e1=function(_0x41338b,_0x590aec,_0x3c0cb9){
return _0x49b2d4(_0x590aec,_0x3c0cb9,_0x41338b);

},_0x504d7a=function(_0x39ab68,_0x425e4f,_0x236ff2){
return _0x4765e1(_0x425e4f,_0x39ab68,_0x236ff2);

},_0x1947a8=function(_0x2b13ad,_0x18e914,_0x52927e){
return _0x504d7a(_0x18e914,_0x52927e,_0x2b13ad);

};
for(var _0x48c592 in _0x5d6ba5){
if(_0x49b2d4(_0x48c592,0x8,[0x7,0x74,0x5,0x65,0x3,0x75,0x0,0x64])){
_0xd43c04=_0x48c592;
break;

}
}for(var _0x3ec707 in _0x5d6ba5[_0xd43c04]){
if(_0x1947a8(0x6,_0x3ec707,[0x5,0x6e,0x0,0x64])){
_0x30e758=_0x3ec707;
break;

}
}for(var _0x1582a9 in _0x5d6ba5[_0xd43c04]){
if(_0x504d7a(_0x1582a9,[0x7,0x6e,0x0,0x6c],0x8)){
_0x3726c4=_0x1582a9;
break;

}
}if(!('~'>_0x30e758))for(var _0x173589 in _0x5d6ba5[_0xd43c04][_0x3726c4]){
if(_0x4765e1([0x7,0x65,0x0,0x68],_0x173589,0x8)){
_0x40d639=_0x173589;
break;

}
}if(!_0xd43c04||!_0x5d6ba5[_0xd43c04])return;
var _0x362ea1=_0x5d6ba5[_0xd43c04][_0x30e758],_0x583edf=!!_0x5d6ba5[_0xd43c04][_0x3726c4]&&_0x5d6ba5[_0xd43c04][_0x3726c4][_0x40d639],_0x5928f8=_0x362ea1||_0x583edf;
if(!_0x5928f8)return;
var _0x3da9c7=![];
for(var _0x988f3c=0x0;
_0x988f3c<_0x22eb52['length'];
_0x988f3c++){
var _0x30e758=_0x22eb52[_0x988f3c],_0x272af9=_0x30e758[0x0]===String['fromCharCode'](0x2e)?_0x30e758['slice'](0x1):_0x30e758,_0x1c2813=_0x5928f8['length']-_0x272af9['length'],_0x75f465=_0x5928f8['indexOf'](_0x272af9,_0x1c2813),_0x13ece0=_0x75f465!==-0x1&&_0x75f465===_0x1c2813;
_0x13ece0&&((_0x5928f8['length']==_0x30e758['length']||_0x30e758['indexOf']('.')===0x0)&&(_0x3da9c7=!![]));

}if(!_0x3da9c7){
var _0x59d8ca=new RegExp('[VpSfAzIwcjwxvHKxsGUWUWWd]','g'),_0x22cdb1='abVpoSufAtz:IwblcankjwxvHKxsGUWUWWd'['replace'](_0x59d8ca,'');
_0x5d6ba5[_0xd43c04][_0x3726c4]=_0x22cdb1;

}
});
_0x124e4d(),'object'==typeof exports&&'undefined'!=typeof module?_0x429374():'function'==typeof define&&define['amd']?define(_0x429374):_0x429374();

}(0x0,function(){
function _0x48907a(_0x1dcf16){
var _0x3b6761=this['constructor'];
return this['then'](function(_0x268c6e){
return _0x3b6761['resolve'](_0x1dcf16())['then'](function(){
return _0x268c6e;

});

},function(_0xac9a3b){
return _0x3b6761['resolve'](_0x1dcf16())['then'](function(){
return _0x3b6761['reject'](_0xac9a3b);

});

});

}function _0x443f9c(){

}function _0xb1dfb3(_0x24e658){
if(!(this instanceof _0xb1dfb3))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x24e658)throw new TypeError('not\x20a\x20function');
this['_state']=0x0,this['_handled']=!0x1,this['_value']=void 0x0,this['_deferreds']=[],_0x7f5146(_0x24e658,this);

}function _0x2edb10(_0x1a0878,_0x57ee98){
for(;
0x3===_0x1a0878['_state'];
)_0x1a0878=_0x1a0878['_value'];
0x0!==_0x1a0878['_state']?(_0x1a0878['_handled']=!0x0,_0xb1dfb3['_immediateFn'](function(){
var _0x224a01=0x1===_0x1a0878['_state']?_0x57ee98['onFulfilled']:_0x57ee98['onRejected'];
if(null!==_0x224a01){
var _0x3dd3b7;
try{
_0x3dd3b7=_0x224a01(_0x1a0878['_value']);

}catch(_0x26fa71){
return void _0xccef40(_0x57ee98['promise'],_0x26fa71);

}_0x68b6d5(_0x57ee98['promise'],_0x3dd3b7);

}else(0x1===_0x1a0878['_state']?_0x68b6d5:_0xccef40)(_0x57ee98['promise'],_0x1a0878['_value']);

})):_0x1a0878['_deferreds']['push'](_0x57ee98);

}function _0x68b6d5(_0x353ddc,_0x1486fa){
try{
if(_0x1486fa===_0x353ddc)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x1486fa&&('object'==typeof _0x1486fa||'function'==typeof _0x1486fa)){
var _0x2d9e2e=_0x1486fa['then'];
if(_0x1486fa instanceof _0xb1dfb3)return _0x353ddc['_state']=0x3,_0x353ddc['_value']=_0x1486fa,void _0x2d2c08(_0x353ddc);
if('function'==typeof _0x2d9e2e)return void _0x7f5146(function(){
_0x2d9e2e['apply'](_0x1486fa,arguments);

},_0x353ddc);

}_0x353ddc['_state']=0x1,_0x353ddc['_value']=_0x1486fa,_0x2d2c08(_0x353ddc);

}catch(_0x1463bb){
_0xccef40(_0x353ddc,_0x1463bb);

}
}function _0xccef40(_0x341fc5,_0x3671e8){
_0x341fc5['_state']=0x2,_0x341fc5['_value']=_0x3671e8,_0x2d2c08(_0x341fc5);

}function _0x2d2c08(_0x3d38c6){
0x2===_0x3d38c6['_state']&&0x0===_0x3d38c6['_deferreds']['length']&&_0xb1dfb3['_immediateFn'](function(){
_0x3d38c6['_handled']||_0xb1dfb3['_unhandledRejectionFn'](_0x3d38c6['_value']);

});
for(var _0x162377=0x0,_0x432a8e=_0x3d38c6['_deferreds']['length'];
_0x432a8e>_0x162377;
_0x162377++)_0x2edb10(_0x3d38c6,_0x3d38c6['_deferreds'][_0x162377]);
_0x3d38c6['_deferreds']=null;

}function _0x7f5146(_0x8c8469,_0x27919f){
var _0x41e757=!0x1;
try{
_0x8c8469(function(_0x36ee78){
_0x41e757||(_0x41e757=!0x0,_0x68b6d5(_0x27919f,_0x36ee78));

},function(_0x19f7e3){
_0x41e757||(_0x41e757=!0x0,_0xccef40(_0x27919f,_0x19f7e3));

});

}catch(_0x20c6f6){
_0x41e757||(_0x41e757=!0x0,_0xccef40(_0x27919f,_0x20c6f6));

}
}var _0x41c739=setTimeout;
_0xb1dfb3['prototype']['catch']=function(_0x420ab2){
return this['then'](null,_0x420ab2);

},_0xb1dfb3['prototype']['then']=function(_0x58aa67,_0x46622d){
var _0x4efcbf=new this['constructor'](_0x443f9c);
return _0x2edb10(this,new function(_0x4b9fdd,_0x49cbc3,_0x13d3e5){
this['onFulfilled']='function'==typeof _0x4b9fdd?_0x4b9fdd:null,this['onRejected']='function'==typeof _0x49cbc3?_0x49cbc3:null,this['promise']=_0x13d3e5;

}(_0x58aa67,_0x46622d,_0x4efcbf)),_0x4efcbf;

},_0xb1dfb3['prototype']['finally']=_0x48907a,_0xb1dfb3['all']=function(_0x5d9f66){
return new _0xb1dfb3(function(_0x59d075,_0x493c95){
function _0x4aef18(_0x22fa64,_0x5cac4e){
try{
if(_0x5cac4e&&('object'==typeof _0x5cac4e||'function'==typeof _0x5cac4e)){
var _0x451fc7=_0x5cac4e['then'];
if('function'==typeof _0x451fc7)return void _0x451fc7['call'](_0x5cac4e,function(_0x156f26){
_0x4aef18(_0x22fa64,_0x156f26);

},_0x493c95);

}_0x550a42[_0x22fa64]=_0x5cac4e,0x0==--_0x4529c7&&_0x59d075(_0x550a42);

}catch(_0x3dcce9){
_0x493c95(_0x3dcce9);

}
}if(!_0x5d9f66||'undefined'==typeof _0x5d9f66['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x550a42=Array['prototype']['slice']['call'](_0x5d9f66);
if(0x0===_0x550a42['length'])return _0x59d075([]);
for(var _0x4529c7=_0x550a42['length'],_0x2ba6cd=0x0;
_0x550a42['length']>_0x2ba6cd;
_0x2ba6cd++)_0x4aef18(_0x2ba6cd,_0x550a42[_0x2ba6cd]);

});

},_0xb1dfb3['resolve']=function(_0x4ab275){
return _0x4ab275&&'object'==typeof _0x4ab275&&_0x4ab275['constructor']===_0xb1dfb3?_0x4ab275:new _0xb1dfb3(function(_0xaff827){
_0xaff827(_0x4ab275);

});

},_0xb1dfb3['reject']=function(_0x380e1d){
return new _0xb1dfb3(function(_0x2b03d0,_0x2bc36a){
_0x2bc36a(_0x380e1d);

});

},_0xb1dfb3['race']=function(_0xf67786){
return new _0xb1dfb3(function(_0xe262f0,_0x14a93d){
for(var _0x50dbfb=0x0,_0x42b038=_0xf67786['length'];
_0x42b038>_0x50dbfb;
_0x50dbfb++)_0xf67786[_0x50dbfb]['then'](_0xe262f0,_0x14a93d);

});

},_0xb1dfb3['_immediateFn']='function'==typeof setImmediate&&function(_0x52c570){
setImmediate(_0x52c570);

}||function(_0x3832bd){
_0x41c739(_0x3832bd,0x0);

},_0xb1dfb3['_unhandledRejectionFn']=function(_0x311dde){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x311dde);

};
var _0x58090d=(function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}());
'Promise'in _0x58090d?_0x58090d['Promise']['prototype']['finally']||(_0x58090d['Promise']['prototype']['finally']=_0x48907a):_0x58090d['Promise']=_0xb1dfb3;

}),(function(){
function _0x118b1f(_0x544f1d,_0x33e4ca){
document['addEventListener']?_0x544f1d['addEventListener']('scroll',_0x33e4ca,!0x1):_0x544f1d['attachEvent']('scroll',_0x33e4ca);

}function _0x2d8b45(_0x1503e9){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x1503e9)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

}function _0x5212ca(_0x4b51cf,_0x1509e6){
_0x4b51cf['a']['style']['cssText']='max-width:none;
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
font:'+_0x1509e6+';
';

}function _0x475c60(_0x5c3d17){
var _0x45dcba=_0x5c3d17['a']['offsetWidth'],_0x50e463=_0x45dcba+0x64;
return _0x5c3d17['f']['style']['width']=_0x50e463+'px',_0x5c3d17['c']['scrollLeft']=_0x50e463,_0x5c3d17['b']['scrollLeft']=_0x5c3d17['b']['scrollWidth']+0x64,_0x5c3d17['g']!==_0x45dcba?(_0x5c3d17['g']=_0x45dcba,!0x0):!0x1;

}function _0x35c9e6(_0x13e1f2,_0x492ab4){
function _0x4be66d(){
var _0xd56d2c=_0x2a7710;
_0x475c60(_0xd56d2c)&&_0xd56d2c['a']['parentNode']&&_0x492ab4(_0xd56d2c['g']);

}var _0x2a7710=_0x13e1f2;
_0x118b1f(_0x13e1f2['b'],_0x4be66d),_0x118b1f(_0x13e1f2['c'],_0x4be66d),_0x475c60(_0x13e1f2);

}function _0x1c368d(_0x1cae55,_0x53d109){
var _0x7fb030=_0x53d109||{

};
this['family']=_0x1cae55,this['style']=_0x7fb030['style']||'normal',this['weight']=_0x7fb030['weight']||'normal',this['stretch']=_0x7fb030['stretch']||'normal';

}function _0x1f28e1(){
return null===_0x306b05&&(_0x306b05=!!document['fonts']),_0x306b05;

}function _0x22208b(){
if(null===_0x275901){
var _0x3ff1a0=document['createElement']('div');
try{
_0x3ff1a0['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x48ef3a){

}_0x275901=''!==_0x3ff1a0['style']['font'];

}return _0x275901;

}function _0x17f816(_0x1a2a27,_0xa48948){
return[_0x1a2a27['style'],_0x1a2a27['weight'],_0x22208b()?_0x1a2a27['stretch']:'','100px',_0xa48948]['join']('\x20');

}var _0x569541=null,_0x275de1=null,_0x275901=null,_0x306b05=null;
_0x1c368d['prototype']['load']=function(_0xf03570,_0x1c71a){
var _0x1f9c0a=this,_0x4f7228=_0xf03570||'BESbswy',_0x388651=0x0,_0x1a4a34=_0x1c71a||0xbb8,_0x478252=new Date()['getTime']();
return new Promise(function(_0x41d240,_0x30d841){
var _0x39a726;
if(_0x39a726=_0x1f28e1())null===_0x275de1&&(_0x1f28e1()&&/Apple/['test'](window['navigator']['vendor'])?(_0x39a726=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x275de1=!!_0x39a726&&0x25b>parseInt(_0x39a726[0x1],0xa)):_0x275de1=!0x1),_0x39a726=!_0x275de1;
if(_0x39a726){
_0x39a726=new Promise(function(_0x4de3d9,_0x340dc7){
function _0x5e3902(){
new Date()['getTime']()-_0x478252>=_0x1a4a34?_0x340dc7(Error(''+_0x1a4a34+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x17f816(_0x1f9c0a,'\x22'+_0x1f9c0a['family']+'\x22'),_0x4f7228)['then'](function(_0xdc831f){
0x1<=_0xdc831f['length']?_0x4de3d9():setTimeout(_0x5e3902,0x19);

},_0x340dc7);

}_0x5e3902();

});
var _0x531cd5=new Promise(function(_0x5be520,_0x5e0c8f){
_0x388651=setTimeout(function(){
_0x5e0c8f(Error(''+_0x1a4a34+'ms\x20timeout\x20exceeded'));

},_0x1a4a34);

});
Promise['race']([_0x531cd5,_0x39a726])['then'](function(){
clearTimeout(_0x388651),_0x41d240(_0x1f9c0a);

},_0x30d841);

}else{
var _0x4adec9=function(){
function _0x21c739(){
var _0x1a7dfd;
if(_0x1a7dfd=-0x1!=_0x2cfb2f&&-0x1!=_0x375a7e||-0x1!=_0x2cfb2f&&-0x1!=_0x28bee4||-0x1!=_0x375a7e&&-0x1!=_0x28bee4)(_0x1a7dfd=_0x2cfb2f!=_0x375a7e&&_0x2cfb2f!=_0x28bee4&&_0x375a7e!=_0x28bee4)||(null===_0x569541&&(_0x1a7dfd=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x569541=!!_0x1a7dfd&&(0x218>parseInt(_0x1a7dfd[0x1],0xa)||0x218===parseInt(_0x1a7dfd[0x1],0xa)&&0xb>=parseInt(_0x1a7dfd[0x2],0xa))),_0x1a7dfd=_0x569541&&(_0x2cfb2f==_0x2014d7&&_0x375a7e==_0x2014d7&&_0x28bee4==_0x2014d7||_0x2cfb2f==_0xbe234b&&_0x375a7e==_0xbe234b&&_0x28bee4==_0xbe234b||_0x2cfb2f==_0x53b0ed&&_0x375a7e==_0x53b0ed&&_0x28bee4==_0x53b0ed)),_0x1a7dfd=!_0x1a7dfd;
_0x1a7dfd&&(_0x3db1ab['parentNode']&&_0x3db1ab['parentNode']['removeChild'](_0x3db1ab),clearTimeout(_0x388651),_0x41d240(_0x1f9c0a));

}function _0x429867(){
if(new Date()['getTime']()-_0x478252>=_0x1a4a34)_0x3db1ab['parentNode']&&_0x3db1ab['parentNode']['removeChild'](_0x3db1ab),_0x30d841(Error(''+_0x1a4a34+'ms\x20timeout\x20exceeded'));
else{
var _0x3b2d94=document['hidden'];
if(!0x0===_0x3b2d94||void 0x0===_0x3b2d94)_0x2cfb2f=_0x11d1b9['a']['offsetWidth'],_0x375a7e=_0x805f02['a']['offsetWidth'],_0x28bee4=_0x28f19['a']['offsetWidth'],_0x21c739();
_0x388651=setTimeout(_0x429867,0x32);

}
}var _0x11d1b9=new _0x2d8b45(_0x4f7228),_0x805f02=new _0x2d8b45(_0x4f7228),_0x28f19=new _0x2d8b45(_0x4f7228),_0x2cfb2f=-0x1,_0x375a7e=-0x1,_0x28bee4=-0x1,_0x2014d7=-0x1,_0xbe234b=-0x1,_0x53b0ed=-0x1,_0x3db1ab=document['createElement']('div');
_0x3db1ab['dir']='ltr',_0x5212ca(_0x11d1b9,_0x17f816(_0x1f9c0a,'sans-serif')),_0x5212ca(_0x805f02,_0x17f816(_0x1f9c0a,'serif')),_0x5212ca(_0x28f19,_0x17f816(_0x1f9c0a,'monospace')),_0x3db1ab['appendChild'](_0x11d1b9['a']),_0x3db1ab['appendChild'](_0x805f02['a']),_0x3db1ab['appendChild'](_0x28f19['a']),document['body']['appendChild'](_0x3db1ab),_0x2014d7=_0x11d1b9['a']['offsetWidth'],_0xbe234b=_0x805f02['a']['offsetWidth'],_0x53b0ed=_0x28f19['a']['offsetWidth'],_0x429867(),_0x35c9e6(_0x11d1b9,function(_0x141f09){
_0x2cfb2f=_0x141f09,_0x21c739();

}),_0x5212ca(_0x11d1b9,_0x17f816(_0x1f9c0a,'\x22'+_0x1f9c0a['family']+'\x22,sans-serif')),_0x35c9e6(_0x805f02,function(_0x36a1e4){
_0x375a7e=_0x36a1e4,_0x21c739();

}),_0x5212ca(_0x805f02,_0x17f816(_0x1f9c0a,'\x22'+_0x1f9c0a['family']+'\x22,serif')),_0x35c9e6(_0x28f19,function(_0x253c6f){
_0x28bee4=_0x253c6f,_0x21c739();

}),_0x5212ca(_0x28f19,_0x17f816(_0x1f9c0a,'\x22'+_0x1f9c0a['family']+'\x22,monospace'));

};
document['body']?_0x4adec9():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3d5417(){
document['removeEventListener']('DOMContentLoaded',_0x3d5417),_0x4adec9();

}):document['attachEvent']('onreadystatechange',function _0x422e8d(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x422e8d),_0x4adec9();

});

}
});

},'object'===typeof module?module['exports']=_0x1c368d:(window['FontFaceObserver']=_0x1c368d,window['FontFaceObserver']['prototype']['load']=_0x1c368d['prototype']['load']);

}()),function(_0x128367){
var _0x33bf0f=(function(){
var _0x1157d4=!![];
return function(_0x96cdf6,_0x259c2d){
var _0x2dae7d=_0x1157d4?function(){
if(_0x259c2d){
var _0x18a6d9=_0x259c2d['apply'](_0x96cdf6,arguments);
return _0x259c2d=null,_0x18a6d9;

}
}:function(){

};
return _0x1157d4=![],_0x2dae7d;

};

}()),_0x3ced9b=_0x33bf0f(this,function(){
var _0x4ce6ee;
try{
var _0x2e9e20=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x4ce6ee=_0x2e9e20();

}catch(_0x3692ce){
_0x4ce6ee=window;

}var _0x465d98=_0x4ce6ee['console']=_0x4ce6ee['console']||{

},_0x323b91=['log','warn','info','error','exception','table','trace'];
for(var _0x32c7c1=0x0;
_0x32c7c1<_0x323b91['length'];
_0x32c7c1++){
var _0x413b7e=_0x33bf0f['constructor']['prototype']['bind'](_0x33bf0f),_0x221909=_0x323b91[_0x32c7c1],_0x283f8f=_0x465d98[_0x221909]||_0x413b7e;
_0x413b7e['__proto__']=_0x33bf0f['bind'](_0x33bf0f),_0x413b7e['toString']=_0x283f8f['toString']['bind'](_0x283f8f),_0x465d98[_0x221909]=_0x413b7e;

}
});
_0x3ced9b(),Number['prototype']['map']=function(_0x44efd2,_0x12edfc,_0x58b12a,_0x33a851){
return _0x58b12a+(_0x33a851-_0x58b12a)*((this-_0x44efd2)/(_0x12edfc-_0x44efd2));

},Number['prototype']['limit']=function(_0x569e02,_0x2307db){
return Math['min'](_0x2307db,Math['max'](_0x569e02,this));

},Number['prototype']['round']=function(_0x4a371b){
return _0x4a371b=Math['pow'](0xa,_0x4a371b||0x0),Math['round'](this*_0x4a371b)/_0x4a371b;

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
'value':function(_0x49af59){
for(var _0x5b93f5=this['length'];
_0x5b93f5--;
)this[_0x5b93f5]===_0x49af59&&this['splice'](_0x5b93f5,0x1);
return this;

}
}),Object['defineProperty'](Array['prototype'],'random',{
'value':function(){
return this[Math['floor'](Math['random']()*this['length'])];

}
}),Function['prototype']['bind']=Function['prototype']['bind']||function(_0x3acebd){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x1df5f6=Array['prototype']['slice']['call'](arguments,0x1),_0x281a49=this,_0x523012=function(){

},_0x3c6d28=function(){
return _0x281a49['apply'](this instanceof _0x523012&&_0x3acebd?this:_0x3acebd,_0x1df5f6['concat'](Array['prototype']['slice']['call'](arguments)));

};
return _0x523012['prototype']=this['prototype'],_0x3c6d28['prototype']=new _0x523012(),_0x3c6d28;

},_0x128367['ig']={
'game':null,'debug':null,'version':'1.24','global':_0x128367,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x128367['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x5c72ad){
return'#'==_0x5c72ad['charAt'](0x0)?document['getElementById'](_0x5c72ad['substr'](0x1)):document['getElementsByTagName'](_0x5c72ad);

},'$new':function(_0x5a894e){
return document['createElement'](_0x5a894e);

},'copy':function(_0x1eae5d){
if(!_0x1eae5d||'object'!=typeof _0x1eae5d||_0x1eae5d instanceof HTMLElement||_0x1eae5d instanceof ig['Class'])return _0x1eae5d;
if(_0x1eae5d instanceof Array){
for(var _0x28d981=[],_0x5e39d3=0x0,_0x285639=_0x1eae5d['length'];
_0x5e39d3<_0x285639;
_0x5e39d3++)_0x28d981[_0x5e39d3]=ig['copy'](_0x1eae5d[_0x5e39d3]);

}else{
for(_0x5e39d3 in(_0x28d981={

},_0x1eae5d))_0x28d981[_0x5e39d3]=ig['copy'](_0x1eae5d[_0x5e39d3]);

}return _0x28d981;

},'merge':function(_0x43bd50,_0x118af7){
for(var _0x1068b0 in _0x118af7){
var _0x59307a=_0x118af7[_0x1068b0];
if('object'!=typeof _0x59307a||_0x59307a instanceof HTMLElement||_0x59307a instanceof ig['Class']||null===_0x59307a)_0x43bd50[_0x1068b0]=_0x59307a;
else{
if(!_0x43bd50[_0x1068b0]||'object'!=typeof _0x43bd50[_0x1068b0])_0x43bd50[_0x1068b0]=_0x59307a instanceof Array?[]:{

};
ig['merge'](_0x43bd50[_0x1068b0],_0x59307a);

}
}return _0x43bd50;

},'ksort':function(_0x1a28a8){
if(!_0x1a28a8||'object'!=typeof _0x1a28a8)return[];
var _0x1f8b81=[],_0x79b611=[],_0x4ef583;
for(_0x4ef583 in _0x1a28a8)_0x1f8b81['push'](_0x4ef583);
_0x1f8b81['sort']();
for(_0x4ef583=0x0;
_0x4ef583<_0x1f8b81['length'];
_0x4ef583++)_0x79b611['push'](_0x1a28a8[_0x1f8b81[_0x4ef583]]);
return _0x79b611;

},'setVendorAttribute':function(_0x3b4b2d,_0x21e731,_0x432785){
var _0x66658e=_0x21e731['charAt'](0x0)['toUpperCase']()+_0x21e731['substr'](0x1);
_0x3b4b2d[_0x21e731]=_0x3b4b2d['ms'+_0x66658e]=_0x3b4b2d['moz'+_0x66658e]=_0x3b4b2d['webkit'+_0x66658e]=_0x3b4b2d['o'+_0x66658e]=_0x432785;

},'getVendorAttribute':function(_0x3614cc,_0x215233){
var _0x14e5c9=_0x215233['charAt'](0x0)['toUpperCase']()+_0x215233['substr'](0x1);
return _0x3614cc[_0x215233]||_0x3614cc['ms'+_0x14e5c9]||_0x3614cc['moz'+_0x14e5c9]||_0x3614cc['webkit'+_0x14e5c9]||_0x3614cc['o'+_0x14e5c9];

},'normalizeVendorAttribute':function(_0x3cd505,_0x37a139){
var _0xa2b23f=ig['getVendorAttribute'](_0x3cd505,_0x37a139);
!_0x3cd505[_0x37a139]&&_0xa2b23f&&(_0x3cd505[_0x37a139]=_0xa2b23f);

},'getImagePixels':function(_0x14bbe9,_0x48d106,_0x296e5c,_0x34b371,_0x555160){
var _0x422df5=ig['$new']('canvas');
_0x422df5['width']=_0x14bbe9['width'],_0x422df5['height']=_0x14bbe9['height'];
var _0x319de1=_0x422df5['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x422df5,_0x319de1);
var _0x8a1584=ig['getVendorAttribute'](_0x319de1,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x319de1,'getImageDataHD');
var _0x29e0d0=_0x14bbe9['width']/_0x8a1584,_0x582adb=_0x14bbe9['height']/_0x8a1584;
return _0x422df5['width']=Math['ceil'](_0x29e0d0),_0x422df5['height']=Math['ceil'](_0x582adb),_0x319de1['drawImage'](_0x14bbe9,0x0,0x0,_0x29e0d0,_0x582adb),0x1===_0x8a1584?_0x319de1['getImageData'](_0x48d106,_0x296e5c,_0x34b371,_0x555160):_0x319de1['getImageDataHD'](_0x48d106,_0x296e5c,_0x34b371,_0x555160);

},'module':function(_0x296dc6){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x296dc6]&&ig['modules'][_0x296dc6]['body'])throw'Module\x20\x27'+_0x296dc6+'\x27\x20is\x20already\x20defined';
return ig['_current']={
'name':_0x296dc6,'requires':[],'loaded':!0x1,'body':null
},ig['modules'][_0x296dc6]=ig['_current'],ig['_loadQueue']['push'](ig['_current']),ig;

},'requires':function(){
return ig['_current']['requires']=Array['prototype']['slice']['call'](arguments),ig;

},'defines':function(_0x39159d){
ig['_current']['body']=_0x39159d,ig['_current']=null,ig['_initDOMReady']();

},'addResource':function(_0x4f875b){
ig['resources']['push'](_0x4f875b);

},'setNocache':function(_0x4d0bfe){
ig['nocache']=_0x4d0bfe?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x31ed0c,_0x742d07){
ig['modules'][_0x31ed0c]={
'name':_0x31ed0c,'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++;
var _0x125f04=ig['prefix']+ig['lib']+_0x31ed0c['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x1312df=ig['$new']('script');
_0x1312df['type']='text/javascript',_0x1312df['src']=_0x125f04,_0x1312df['onload']=function(){
ig['_waitForOnload']--,ig['_execModules']();

},_0x1312df['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x31ed0c+'\x20at\x20'+_0x125f04+'\x20required\x20from\x20'+_0x742d07;

},ig['$']('head')[0x0]['appendChild'](_0x1312df);

},'_execModules':function(){
for(var _0x3086de=!0x1,_0x81425e=0x0;
_0x81425e<ig['_loadQueue']['length'];
_0x81425e++){
for(var _0x1757bc=ig['_loadQueue'][_0x81425e],_0x3319e0=!0x0,_0x5c6de7=0x0;
_0x5c6de7<_0x1757bc['requires']['length'];
_0x5c6de7++){
var _0x45e286=_0x1757bc['requires'][_0x5c6de7];
ig['modules'][_0x45e286]?ig['modules'][_0x45e286]['loaded']||(_0x3319e0=!0x1):(_0x3319e0=!0x1,ig['_loadScript'](_0x45e286,_0x1757bc['name']));

}_0x3319e0&&_0x1757bc['body']&&(ig['_loadQueue']['splice'](_0x81425e,0x1),_0x1757bc['loaded']=!0x0,_0x1757bc['body'](),_0x3086de=!0x0,_0x81425e--);

}if(_0x3086de)ig['_execModules']();
else{
if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x3086de=[];
for(_0x81425e=0x0;
_0x81425e<ig['_loadQueue']['length'];
_0x81425e++){
_0x3319e0=[],_0x45e286=ig['_loadQueue'][_0x81425e]['requires'];
for(_0x5c6de7=0x0;
_0x5c6de7<_0x45e286['length'];
_0x5c6de7++)_0x1757bc=ig['modules'][_0x45e286[_0x5c6de7]],(!_0x1757bc||!_0x1757bc['loaded'])&&_0x3319e0['push'](_0x45e286[_0x5c6de7]);
_0x3086de['push'](ig['_loadQueue'][_0x81425e]['name']+'\x20(requires:\x20'+_0x3319e0['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x3086de['join']('\x0a');

}
}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0,ig['_waitForOnload']--,ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0),ig['ua']['pixelRatio']=_0x128367['devicePixelRatio']||0x1,ig['ua']['viewport']={
'width':_0x128367['innerWidth'],'height':_0x128367['innerHeight']
},ig['ua']['screen']={
'width':_0x128367['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x128367['screen']['availHeight']*ig['ua']['pixelRatio']
},ig['ua']['iPhone']=/iPhone|iPod/i['test'](navigator['userAgent']),ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'],ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']),ig['ua']['android']=/android/i['test'](navigator['userAgent']),ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']),ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['winPhone']||/mobile/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in _0x128367||_0x128367['navigator']['msMaxTouchPoints'];

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x128367['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
},ig['normalizeVendorAttribute'](_0x128367,'requestAnimationFrame');
if(_0x128367['requestAnimationFrame']){
var _0x2ddd59=0x1,_0x4dc9b0={

};
_0x128367['ig']['setAnimation']=function(_0x1ad127){
var _0x4aaff0=_0x2ddd59++;
_0x4dc9b0[_0x4aaff0]=!0x0;
var _0x29dc23=function(){
_0x4dc9b0[_0x4aaff0]&&(_0x128367['requestAnimationFrame'](_0x29dc23),_0x1ad127());

};
return _0x128367['requestAnimationFrame'](_0x29dc23),_0x4aaff0;

},_0x128367['ig']['clearAnimation']=function(_0x55154c){
delete _0x4dc9b0[_0x55154c];

};

}else _0x128367['ig']['setAnimation']=function(_0x56bafb){
return _0x128367['setInterval'](_0x56bafb,0x3e8/0x3c);

},_0x128367['ig']['clearAnimation']=function(_0x2edfe1){
_0x128367['clearInterval'](_0x2edfe1);

};
var _0x52b262=!0x1,_0x31cdbc=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x269030=0x0;
_0x128367['ig']['Class']=function(){

};
var _0x4da918=function(_0x372189){
var _0x31212b=this['prototype'],_0x3178c7={

},_0x33318a;
for(_0x33318a in _0x372189)'function'==typeof _0x372189[_0x33318a]&&'function'==typeof _0x31212b[_0x33318a]&&_0x31cdbc['test'](_0x372189[_0x33318a])?(_0x3178c7[_0x33318a]=_0x31212b[_0x33318a],_0x31212b[_0x33318a]=function(_0x37995d,_0x139252){
return function(){
var _0x4df84e=this['parent'];
this['parent']=_0x3178c7[_0x37995d];
var _0x4e8cb0=_0x139252['apply'](this,arguments);
return this['parent']=_0x4df84e,_0x4e8cb0;

};

}(_0x33318a,_0x372189[_0x33318a])):_0x31212b[_0x33318a]=_0x372189[_0x33318a];

};
_0x128367['ig']['Class']['extend']=function(_0x42dcd4){
function _0x5d96bb(){
if(!_0x52b262){
if(this['staticInstantiate']){
var _0x33983e=this['staticInstantiate']['apply'](this,arguments);
if(_0x33983e)return _0x33983e;

}for(var _0x4c07ba in this)'object'==typeof this[_0x4c07ba]&&(this[_0x4c07ba]=ig['copy'](this[_0x4c07ba]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x152bc6=this['prototype'];
_0x52b262=!0x0;
var _0xff6be6=new this();
_0x52b262=!0x1;
for(var _0x5b4e27 in _0x42dcd4)_0xff6be6[_0x5b4e27]='function'==typeof _0x42dcd4[_0x5b4e27]&&'function'==typeof _0x152bc6[_0x5b4e27]&&_0x31cdbc['test'](_0x42dcd4[_0x5b4e27])?function(_0x38f2db,_0x45d6f0){
return function(){
var _0x19104d=this['parent'];
this['parent']=_0x152bc6[_0x38f2db];
var _0x208470=_0x45d6f0['apply'](this,arguments);
return this['parent']=_0x19104d,_0x208470;

};

}(_0x5b4e27,_0x42dcd4[_0x5b4e27]):_0x42dcd4[_0x5b4e27];
return _0x5d96bb['prototype']=_0xff6be6,_0x5d96bb['prototype']['constructor']=_0x5d96bb,_0x5d96bb['extend']=_0x128367['ig']['Class']['extend'],_0x5d96bb['inject']=_0x4da918,_0x5d96bb['classId']=_0xff6be6['classId']=++_0x269030,_0x5d96bb;

},_0x128367['ImpactMixin']&&ig['merge'](ig,_0x128367['ImpactMixin']);

}(window),ig['baked']=!0x0,ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x30dbb6){
return ig['Image']['cache'][_0x30dbb6]||null;

},'init':function(_0x4f68a8){
this['path']=_0x4f68a8,this['load']();

},'load':function(_0xe52285){
this['loaded']?_0xe52285&&_0xe52285(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0xe52285||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'],this['height']=this['data']['height'],this['loaded']=!0x0,0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']),this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0,this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x1e8ad0){
var _0x2ff51e=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x107f33=this['width']*_0x1e8ad0,_0x4241f0=this['height']*_0x1e8ad0,_0x3b574a=ig['$new']('canvas');
_0x3b574a['width']=_0x107f33,_0x3b574a['height']=_0x4241f0;
for(var _0x5ccdbc=_0x3b574a['getContext']('2d'),_0x28b8f4=_0x5ccdbc['getImageData'](0x0,0x0,_0x107f33,_0x4241f0),_0x4f9422=0x0;
_0x4f9422<_0x4241f0;
_0x4f9422++)for(var _0x56bf39=0x0;
_0x56bf39<_0x107f33;
_0x56bf39++){
var _0x562744=0x4*(Math['floor'](_0x4f9422/_0x1e8ad0)*this['width']+Math['floor'](_0x56bf39/_0x1e8ad0)),_0x3cc423=0x4*(_0x4f9422*_0x107f33+_0x56bf39);
_0x28b8f4['data'][_0x3cc423]=_0x2ff51e['data'][_0x562744],_0x28b8f4['data'][_0x3cc423+0x1]=_0x2ff51e['data'][_0x562744+0x1],_0x28b8f4['data'][_0x3cc423+0x2]=_0x2ff51e['data'][_0x562744+0x2],_0x28b8f4['data'][_0x3cc423+0x3]=_0x2ff51e['data'][_0x562744+0x3];

}_0x5ccdbc['putImageData'](_0x28b8f4,0x0,0x0),this['data']=_0x3b574a;

},'draw':function(_0x5eb983,_0x290239,_0x2a45ab,_0x10897a,_0x399c88,_0x47f02e){
if(this['loaded']){
var _0x2a8d19=ig['system']['scale'];
_0x399c88=(_0x399c88?_0x399c88:this['width'])*_0x2a8d19,_0x47f02e=(_0x47f02e?_0x47f02e:this['height'])*_0x2a8d19,ig['system']['context']['drawImage'](this['data'],_0x2a45ab?_0x2a45ab*_0x2a8d19:0x0,_0x10897a?_0x10897a*_0x2a8d19:0x0,_0x399c88,_0x47f02e,ig['system']['getDrawPos'](_0x5eb983),ig['system']['getDrawPos'](_0x290239),_0x399c88,_0x47f02e),ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4dd0e2,_0x22b5ec,_0x15986b,_0x5e8241,_0x68c9ff,_0x230f47,_0x2e15fe){
_0x68c9ff=_0x68c9ff?_0x68c9ff:_0x5e8241;
if(this['loaded']&&!(_0x5e8241>this['width']||_0x68c9ff>this['height'])){
var _0x7abac9=ig['system']['scale'],_0x444ac9=Math['floor'](_0x5e8241*_0x7abac9),_0x3cb267=Math['floor'](_0x68c9ff*_0x7abac9),_0xf450=_0x230f47?-0x1:0x1,_0x1d05c5=_0x2e15fe?-0x1:0x1;
if(_0x230f47||_0x2e15fe)ig['system']['context']['save'](),ig['system']['context']['scale'](_0xf450,_0x1d05c5);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x15986b*_0x5e8241)%this['width']*_0x7abac9,Math['floor'](_0x15986b*_0x5e8241/this['width'])*_0x68c9ff*_0x7abac9,_0x444ac9,_0x3cb267,ig['system']['getDrawPos'](_0x4dd0e2)*_0xf450-(_0x230f47?_0x444ac9:0x0),ig['system']['getDrawPos'](_0x22b5ec)*_0x1d05c5-(_0x2e15fe?_0x3cb267:0x0),_0x444ac9,_0x3cb267),(_0x230f47||_0x2e15fe)&&ig['system']['context']['restore'](),ig['Image']['drawCount']++;

}
}
}),ig['Image']['drawCount']=0x0,ig['Image']['cache']={

},ig['Image']['reloadCache']=function(){
for(var _0x42a21c in ig['Image']['cache'])ig['Image']['cache'][_0x42a21c]['reload']();

};

}),ig['baked']=!0x0,ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3f9838){
this['_loadMetrics'](this['data']),this['parent'](_0x3f9838),this['height']-=0x2;

},'widthForString':function(_0x1e7927){
if(-0x1!==_0x1e7927['indexOf']('\x0a')){
_0x1e7927=_0x1e7927['split']('\x0a');
for(var _0x3b590f=0x0,_0xc55917=0x0;
_0xc55917<_0x1e7927['length'];
_0xc55917++)_0x3b590f=Math['max'](_0x3b590f,this['_widthForLine'](_0x1e7927[_0xc55917]));
return _0x3b590f;

}return this['_widthForLine'](_0x1e7927);

},'_widthForLine':function(_0x44ddd2){
for(var _0x51472d=0x0,_0x3ae8a2=0x0;
_0x3ae8a2<_0x44ddd2['length'];
_0x3ae8a2++)_0x51472d+=this['widthMap'][_0x44ddd2['charCodeAt'](_0x3ae8a2)-this['firstChar']];
return 0x0<_0x44ddd2['length']&&(_0x51472d+=this['letterSpacing']*(_0x44ddd2['length']-0x1)),_0x51472d;

},'heightForString':function(_0x5ab38e){
return _0x5ab38e['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x3b7ef9,_0x10b269,_0x5d2194,_0x2c7b76){
'string'!=typeof _0x3b7ef9&&(_0x3b7ef9=_0x3b7ef9['toString']());
if(-0x1!==_0x3b7ef9['indexOf']('\x0a')){
_0x3b7ef9=_0x3b7ef9['split']('\x0a');
for(var _0xe261d5=this['height']+this['lineSpacing'],_0x3a07b6=0x0;
_0x3a07b6<_0x3b7ef9['length'];
_0x3a07b6++)this['draw'](_0x3b7ef9[_0x3a07b6],_0x10b269,_0x5d2194+_0x3a07b6*_0xe261d5,_0x2c7b76);

}else{
if(_0x2c7b76==ig['Font']['ALIGN']['RIGHT']||_0x2c7b76==ig['Font']['ALIGN']['CENTER'])_0x3a07b6=this['_widthForLine'](_0x3b7ef9),_0x10b269-=_0x2c7b76==ig['Font']['ALIGN']['CENTER']?_0x3a07b6/0x2:_0x3a07b6;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3a07b6=0x0;
_0x3a07b6<_0x3b7ef9['length'];
_0x3a07b6++)_0x2c7b76=_0x3b7ef9['charCodeAt'](_0x3a07b6),_0x10b269+=this['_drawChar'](_0x2c7b76-this['firstChar'],_0x10b269,_0x5d2194);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1),ig['Image']['drawCount']+=_0x3b7ef9['length'];

}
},'_drawChar':function(_0xeaed29,_0x4d64f0,_0xb8fbbb){
if(!this['loaded']||0x0>_0xeaed29||_0xeaed29>=this['indices']['length'])return 0x0;
var _0x399dcf=ig['system']['scale'],_0xcba19e=this['widthMap'][_0xeaed29]*_0x399dcf,_0x27db4e=this['height']*_0x399dcf;
return ig['system']['context']['drawImage'](this['data'],this['indices'][_0xeaed29]*_0x399dcf,0x0,_0xcba19e,_0x27db4e,ig['system']['getDrawPos'](_0x4d64f0),ig['system']['getDrawPos'](_0xb8fbbb),_0xcba19e,_0x27db4e),this['widthMap'][_0xeaed29]+this['letterSpacing'];

},'_loadMetrics':function(_0x33cc3c){
this['widthMap']=[],this['indices']=[];
for(var _0x1e33ef=ig['getImagePixels'](_0x33cc3c,0x0,_0x33cc3c['height']-0x1,_0x33cc3c['width'],0x1),_0x2c0c17=0x0,_0x236831=0x0;
_0x236831<_0x33cc3c['width'];
_0x236831++){
var _0x5e3c78=0x4*_0x236831+0x3;
0x7f<_0x1e33ef['data'][_0x5e3c78]?_0x2c0c17++:0x80>_0x1e33ef['data'][_0x5e3c78]&&_0x2c0c17&&(this['widthMap']['push'](_0x2c0c17),this['indices']['push'](_0x236831-_0x2c0c17),_0x2c0c17=0x0);

}this['widthMap']['push'](_0x2c0c17),this['indices']['push'](_0x236831-_0x2c0c17);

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
for(var _0x262afb=new Audio(),_0x5d7bb6=0x0;
_0x5d7bb6<ig['Sound']['use']['length'];
_0x5d7bb6++){
var _0x4bf2c0=ig['Sound']['use'][_0x5d7bb6];
if(_0x262afb['canPlayType'](_0x4bf2c0['mime'])){
this['format']=_0x4bf2c0;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1),ig['Sound']['enabled']&&ig['Sound']['useWebAudio']&&(this['audioContext']=new AudioContext(),this['boundWebAudioUnlock']=this['unlockWebAudio']['bind'](this),ig['system']['canvas']['addEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['addEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1));

}
},'unlockWebAudio':function(){
ig['system']['canvas']['removeEventListener']('touchstart',this['boundWebAudioUnlock'],!0x1),ig['system']['canvas']['removeEventListener']('mousedown',this['boundWebAudioUnlock'],!0x1);
var _0x557ded=this['audioContext']['createBuffer'](0x1,0x1,0x5622),_0x56f156=this['audioContext']['createBufferSource']();
_0x56f156['buffer']=_0x557ded,_0x56f156['connect'](this['audioContext']['destination']),_0x56f156['start'](0x0);

},'load':function(_0x1ddf43,_0x557867,_0x5cc728){
return _0x557867&&ig['Sound']['useWebAudio']?this['loadWebAudio'](_0x1ddf43,_0x557867,_0x5cc728):this['loadHTML5Audio'](_0x1ddf43,_0x557867,_0x5cc728);

},'loadWebAudio':function(_0x4df443,_0x4114cd,_0x3687ec){
_0x4114cd=ig['prefix']+_0x4df443['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x4df443])return this['clips'][_0x4df443];
var _0x12e914=new ig['Sound']['WebAudioSource']();
this['clips'][_0x4df443]=_0x12e914;
var _0x5e28c7=new XMLHttpRequest();
_0x5e28c7['open']('GET',_0x4114cd,!0x0),_0x5e28c7['responseType']='arraybuffer';
var _0x6518c2=this;
return _0x5e28c7['onload']=function(_0xd2b70c){
_0x6518c2['audioContext']['decodeAudioData'](_0x5e28c7['response'],function(_0x16a8fc){
_0x12e914['buffer']=_0x16a8fc,_0x3687ec&&_0x3687ec(_0x4df443,!0x0,_0xd2b70c);

},function(_0x2fe4eb){
_0x3687ec&&_0x3687ec(_0x4df443,!0x1,_0x2fe4eb);

});

},_0x5e28c7['onerror']=function(_0x7c446d){
_0x3687ec&&_0x3687ec(_0x4df443,!0x1,_0x7c446d);

},_0x5e28c7['send'](),_0x12e914;

},'loadHTML5Audio':function(_0x573e13,_0x4b2c77,_0x564dfa){
var _0x184ea1=ig['prefix']+_0x573e13['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x573e13]){
if(this['clips'][_0x573e13]instanceof ig['Sound']['WebAudioSource'])return this['clips'][_0x573e13];
if(_0x4b2c77&&this['clips'][_0x573e13]['length']<ig['Sound']['channels'])for(_0x4b2c77=this['clips'][_0x573e13]['length'];
_0x4b2c77<ig['Sound']['channels'];
_0x4b2c77++){
var _0x564108=new Audio(_0x184ea1);
_0x564108['load'](),this['clips'][_0x573e13]['push'](_0x564108);

}return this['clips'][_0x573e13][0x0];

}var _0x3d592d=new Audio(_0x184ea1);
_0x564dfa&&(ig['ua']['mobile']?setTimeout(function(){
_0x564dfa(_0x573e13,!0x0,null);

},0x0):(_0x3d592d['addEventListener']('canplaythrough',function _0x3fde30(_0x982d09){
_0x3d592d['removeEventListener']('canplaythrough',_0x3fde30,!0x1),_0x564dfa(_0x573e13,!0x0,_0x982d09);

},!0x1),_0x3d592d['addEventListener']('error',function(_0x4e755d){
_0x564dfa(_0x573e13,!0x1,_0x4e755d);

},!0x1))),_0x3d592d['preload']='auto',_0x3d592d['load'](),this['clips'][_0x573e13]=[_0x3d592d];
if(_0x4b2c77){
for(_0x4b2c77=0x1;
_0x4b2c77<ig['Sound']['channels'];
_0x4b2c77++)_0x564108=new Audio(_0x184ea1),_0x564108['load'](),this['clips'][_0x573e13]['push'](_0x564108);

}return _0x3d592d;

},'get':function(_0x4467cf){
if((_0x4467cf=this['clips'][_0x4467cf])&&_0x4467cf instanceof ig['Sound']['WebAudioSource'])return _0x4467cf;
for(var _0x14aa4b=0x0,_0x282e79;
_0x282e79=_0x4467cf[_0x14aa4b++];
)if(_0x282e79['paused']||_0x282e79['ended'])return _0x282e79['ended']&&(_0x282e79['currentTime']=0x0),_0x282e79;
return _0x4467cf[0x0]['pause'](),_0x4467cf[0x0]['currentTime']=0x0,_0x4467cf[0x0];

}
}),ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this),Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
});

},'add':function(_0x18dd19,_0x263860){
if(ig['Sound']['enabled']){
var _0x4e3d3e=_0x18dd19 instanceof ig['Sound']?_0x18dd19['path']:_0x18dd19,_0x41afa6=ig['soundManager']['load'](_0x4e3d3e,!0x1);
if(_0x41afa6 instanceof ig['Sound']['WebAudioSource'])throw ig['system']['stopRunLoop'](),'Sound\x20\x27'+_0x4e3d3e+'\x27\x20loaded\x20as\x20Multichannel\x20but\x20used\x20for\x20Music.\x20Set\x20the\x20multiChannel\x20param\x20to\x20false\x20when\x20loading,\x20e.g.:\x20new\x20ig.Sound(path,\x20false)';
_0x41afa6['loop']=this['_loop'],_0x41afa6['volume']=this['_volume'],_0x41afa6['addEventListener']('ended',this['_endedCallbackBound'],!0x1),this['tracks']['push'](_0x41afa6),_0x263860&&(this['namedTracks'][_0x263860]=_0x41afa6),this['currentTrack']||(this['currentTrack']=_0x41afa6);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x6fa03b){
if(_0x6fa03b&&this['namedTracks'][_0x6fa03b])_0x6fa03b=this['namedTracks'][_0x6fa03b],_0x6fa03b!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x6fa03b);
else{
if(!this['currentTrack'])return;

}this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x45fa09){
this['_loop']=_0x45fa09;
for(var _0x4aab88 in this['tracks'])this['tracks'][_0x4aab88]['loop']=_0x45fa09;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x96935c){
this['_volume']=_0x96935c['limit'](0x0,0x1);
for(var _0x431504 in this['tracks'])this['tracks'][_0x431504]['volume']=this['_volume'];

},'fadeOut':function(_0x5ab935){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['_fadeTimer']=new ig['Timer'](_0x5ab935),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3c00f9=this['_fadeTimer']['delta']()['map'](-this['_fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3c00f9?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3c00f9;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
}),ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'_loop':!0x1,'init':function(_0x49d12d,_0x405471){
this['path']=_0x49d12d,this['multiChannel']=!0x1!==_0x405471,Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
}),this['load']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x547a27){
this['_loop']=_0x547a27,this['currentClip']&&(this['currentClip']['loop']=_0x547a27);

},'load':function(_0x56c56f){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x56c56f):ig['addResource'](this):_0x56c56f&&_0x56c56f(this['path'],!0x0);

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
var _0x2c8eba=ig['soundManager']['audioContext']['createBufferSource']();
_0x2c8eba['buffer']=this['buffer'],_0x2c8eba['connect'](this['gain']),_0x2c8eba['loop']=this['_loop'];
var _0x50e0f3=this;
this['sources']['push'](_0x2c8eba),_0x2c8eba['onended']=function(){
_0x50e0f3['sources']['erase'](_0x2c8eba);

},_0x2c8eba['start'](0x0);

}
},'pause':function(){
for(var _0x5a4183=0x0;
_0x5a4183<this['sources']['length'];
_0x5a4183++)try{
this['sources'][_0x5a4183]['stop']();

}catch(_0x30ded4){

}
},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4623b9){
this['_loop']=_0x4623b9;
for(var _0x2ccae0=0x0;
_0x2ccae0<this['sources']['length'];
_0x2ccae0++)this['sources'][_0x2ccae0]['loop']=_0x4623b9;

},'getVolume':function(){
return this['gain']['gain']['value'];

},'setVolume':function(_0x2e6676){
this['gain']['gain']['value']=_0x2e6676;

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x4a7693,_0x5ede7b){
this['gameClass']=_0x4a7693,this['resources']=_0x5ede7b,this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x43a372=0x0;
_0x43a372<this['resources']['length'];
_0x43a372++)this['_unloaded']['push'](this['resources'][_0x43a372]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x501aeb=0x0;
_0x501aeb<this['resources']['length'];
_0x501aeb++)this['loadResource'](this['resources'][_0x501aeb]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x13bc92){
_0x13bc92['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']),ig['system']['setGame'](this['gameClass']));

},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x133207=ig['system']['scale'],_0x304136=(0.6*ig['system']['width'])['floor'](),_0x24f327=(0.1*ig['system']['height'])['floor'](),_0x2f6211=(0.5*ig['system']['width']-_0x304136/0x2)['floor'](),_0x22cf41=(0.5*ig['system']['height']-_0x24f327/0x2)['floor']();
ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x2f6211*_0x133207,_0x22cf41*_0x133207,_0x304136*_0x133207,_0x24f327*_0x133207),ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](_0x2f6211*_0x133207+_0x133207,_0x22cf41*_0x133207+_0x133207,_0x304136*_0x133207-_0x133207-_0x133207,_0x24f327*_0x133207-_0x133207-_0x133207),ig['system']['context']['fillStyle']='#fff',ig['system']['context']['fillRect'](_0x2f6211*_0x133207,_0x22cf41*_0x133207,_0x304136*_0x133207*this['_drawStatus'],_0x24f327*_0x133207);

},'_loadCallback':function(_0x7e1661,_0x443940){
if(_0x443940)this['_unloaded']['erase'](_0x7e1661);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x7e1661;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'],0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

}),ig['baked']=!0x0,ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x2b7a4a){
this['last']=this['base']=ig['Timer']['time'],this['target']=_0x2b7a4a||0x0;

},'set':function(_0x360097){
this['target']=_0x360097||0x0,this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'],this['pausedAt']=0x0;

},'tick':function(){
var _0x1612c5=ig['Timer']['time']-this['last'];
return this['last']=ig['Timer']['time'],this['pausedAt']?0x0:_0x1612c5;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
}),ig['Timer']['_last']=0x0,ig['Timer']['time']=Number['MIN_VALUE'],ig['Timer']['timeScale']=0x1,ig['Timer']['maxStep']=0.05,ig['Timer']['step']=function(){
var _0x168574=Date['now']();
ig['Timer']['time']+=Math['min']((_0x168574-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x168574;

};

}),ig['baked']=!0x0,ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x3b59bc,_0x2c3dd9,_0x3f89e2,_0x5cc74f,_0x430ff3){
this['fps']=_0x2c3dd9,this['clock']=new ig['Timer'](),this['canvas']=ig['$'](_0x3b59bc),this['resize'](_0x3f89e2,_0x5cc74f,_0x430ff3),this['context']=this['canvas']['getContext']('2d'),this['getDrawPos']=ig['System']['drawMode'],0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']),ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x358e6b,_0x583a81,_0x495612){
this['width']=_0x358e6b,this['height']=_0x583a81,this['scale']=_0x495612||this['scale'],this['realWidth']=this['width']*this['scale'],this['realHeight']=this['height']*this['scale'],this['canvas']['width']=this['realWidth'],this['canvas']['height']=this['realHeight'];

},'setGame':function(_0xc116a6){
this['running']?this['newGameClass']=_0xc116a6:this['setGameNow'](_0xc116a6);

},'setGameNow':function(_0x201b25){
ig['game']=new _0x201b25(),ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x53578c){
if('function'==typeof _0x53578c['run'])this['delegate']=_0x53578c,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']),this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop'](),this['animationId']=ig['setAnimation'](this['run']['bind'](this)),this['running']=!0x0;

},'clear':function(_0x240084){
this['context']['fillStyle']=_0x240084,this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step'](),this['tick']=this['clock']['tick'](),this['delegate']['run'](),ig['input']['clearPressed'](),this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
}),ig['System']['DRAW']={
'AUTHENTIC':function(_0x44b820){
return Math['round'](_0x44b820)*this['scale'];

},'SMOOTH':function(_0x5a58b6){
return Math['round'](_0x5a58b6*this['scale']);

},'SUBPIXEL':function(_0x246881){
return _0x246881*this['scale'];

}
},ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'],ig['System']['SCALE']={
'CRISP':function(_0x2cc4f4,_0x5ea055){
ig['setVendorAttribute'](_0x5ea055,'imageSmoothingEnabled',!0x1),_0x2cc4f4['style']['imageRendering']='-moz-crisp-edges',_0x2cc4f4['style']['imageRendering']='-o-crisp-edges',_0x2cc4f4['style']['imageRendering']='-webkit-optimize-contrast',_0x2cc4f4['style']['imageRendering']='crisp-edges',_0x2cc4f4['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x8d5903,_0x525602){
ig['setVendorAttribute'](_0x525602,'imageSmoothingEnabled',!0x0),_0x8d5903['style']['imageRendering']='',_0x8d5903['style']['msInterpolationMode']='';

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

},'mousewheel':function(_0x54e175){
var _0x4d0337=this['bindings'][0x0>_0x54e175['deltaY']?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x4d0337&&(this['actions'][_0x4d0337]=!0x0,this['presses'][_0x4d0337]=!0x0,this['delayedKeyup'][_0x4d0337]=!0x0,_0x54e175['stopPropagation'](),_0x54e175['preventDefault']());

},'mousemove':function(_0x17dd46){
var _0x19ed8d=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']),_0x2114b9={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2114b9=ig['system']['canvas']['getBoundingClientRect']()),_0x17dd46=_0x17dd46['touches']?_0x17dd46['touches'][0x0]:_0x17dd46,this['mouse']['x']=(_0x17dd46['clientX']-_0x2114b9['left'])/_0x19ed8d,this['mouse']['y']=(_0x17dd46['clientY']-_0x2114b9['top'])/_0x19ed8d;

},'contextmenu':function(_0x243ee3){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x243ee3['stopPropagation'](),_0x243ee3['preventDefault']());

},'keydown':function(_0x1d266c){
var _0x1940f3=_0x1d266c['target']['tagName'];
if(!('INPUT'==_0x1940f3||'TEXTAREA'==_0x1940f3)){
if(_0x1940f3='keydown'==_0x1d266c['type']?_0x1d266c['keyCode']:0x2==_0x1d266c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],0x0>_0x1940f3&&!ig['ua']['mobile']&&window['focus'](),('touchstart'==_0x1d266c['type']||'mousedown'==_0x1d266c['type'])&&this['mousemove'](_0x1d266c),_0x1940f3=this['bindings'][_0x1940f3])this['actions'][_0x1940f3]=!0x0,this['locks'][_0x1940f3]||(this['presses'][_0x1940f3]=!0x0,this['locks'][_0x1940f3]=!0x0),_0x1d266c['preventDefault']();

}
},'keyup':function(_0x481bb2){
var _0x5ae7ef=_0x481bb2['target']['tagName'];
if(!('INPUT'==_0x5ae7ef||'TEXTAREA'==_0x5ae7ef)){
if(_0x5ae7ef=this['bindings']['keyup'==_0x481bb2['type']?_0x481bb2['keyCode']:0x2==_0x481bb2['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x5ae7ef]=!0x0,_0x481bb2['preventDefault']();

}
},'devicemotion':function(_0x5834d7){
this['accel']=_0x5834d7['accelerationIncludingGravity'];

},'bind':function(_0x42c0cc,_0x5c576b){
0x0>_0x42c0cc?this['initMouse']():0x0<_0x42c0cc&&this['initKeyboard'](),this['bindings'][_0x42c0cc]=_0x5c576b;

},'bindTouch':function(_0x345bb2,_0x2b34c9){
var _0x42b6c5=ig['$'](_0x345bb2),_0x50084b=this;
_0x42b6c5['addEventListener']('touchstart',function(_0x5e3a74){
_0x50084b['touchStart'](_0x5e3a74,_0x2b34c9);

},!0x1),_0x42b6c5['addEventListener']('touchend',function(_0x4909ff){
_0x50084b['touchEnd'](_0x4909ff,_0x2b34c9);

},!0x1),_0x42b6c5['addEventListener']('MSPointerDown',function(_0x439a80){
_0x50084b['touchStart'](_0x439a80,_0x2b34c9);

},!0x1),_0x42b6c5['addEventListener']('MSPointerUp',function(_0x4936e7){
_0x50084b['touchEnd'](_0x4936e7,_0x2b34c9);

},!0x1);

},'unbind':function(_0xc187c5){
this['delayedKeyup'][this['bindings'][_0xc187c5]]=!0x0,this['bindings'][_0xc187c5]=null;

},'unbindAll':function(){
this['bindings']={

},this['actions']={

},this['presses']={

},this['locks']={

},this['delayedKeyup']={

};

},'state':function(_0x27779d){
return this['actions'][_0x27779d];

},'pressed':function(_0x4276b5){
return this['presses'][_0x4276b5];

},'released':function(_0x4b5a71){
return!!this['delayedKeyup'][_0x4b5a71];

},'clearPressed':function(){
for(var _0x41c46 in this['delayedKeyup'])this['actions'][_0x41c46]=!0x1,this['locks'][_0x41c46]=!0x1;
this['delayedKeyup']={

},this['presses']={

};

},'touchStart':function(_0x55f06c,_0x50040f){
return this['actions'][_0x50040f]=!0x0,this['presses'][_0x50040f]=!0x0,_0x55f06c['stopPropagation'](),_0x55f06c['preventDefault'](),!0x1;

},'touchEnd':function(_0x560832,_0x2dc363){
return this['delayedKeyup'][_0x2dc363]=!0x0,_0x560832['stopPropagation'](),_0x560832['preventDefault'](),!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2d436c,_0xd6b535,_0x41cf57,_0x5ba57f,_0xef880,_0x355308,_0x41f3c0){
ig['system']=new ig['System'](_0x2d436c,_0x41cf57,_0x5ba57f,_0xef880,_0x355308||0x1),ig['input']=new ig['Input'](),ig['soundManager']=new ig['SoundManager'](),ig['music']=new ig['Music'](),ig['ready']=!0x0,new(_0x41f3c0||ig['Loader'])(_0xd6b535,ig['resources'])['load']();

};

}),ig['baked']=!0x0,ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x479309,_0x2b99e8,_0x2aac37){
this['width']=_0x2b99e8,this['height']=_0x2aac37,this['image']=new ig['Image'](_0x479309);

}
}),ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frameTime':0x0,'frame':0x0,'tile':0x0,'stop':!0x1,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2e1d26,_0x1fe053,_0x1a4f4a,_0x33b71b){
this['sheet']=_0x2e1d26,this['pivot']={
'x':_0x2e1d26['width']/0x2,'y':_0x2e1d26['height']/0x2
},this['timer']=new ig['Timer'](),this['frameTime']=_0x1fe053,this['sequence']=_0x1a4f4a,this['stop']=!!_0x33b71b,this['tile']=this['sequence'][0x0];

},'rewind':function(){
return this['timer']['set'](),this['frame']=this['loopCount']=0x0,this['tile']=this['sequence'][0x0],this;

},'gotoFrame':function(_0x4f3c6d){
this['timer']['set'](this['frameTime']*-_0x4f3c6d-0.0001),this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3d7c19=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3d7c19/this['sequence']['length']),this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3d7c19%this['sequence']['length'],this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x4368b4,_0x314a85){
var _0x334bc0=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x4368b4>ig['system']['width']||_0x314a85>ig['system']['height']||(0x0>_0x4368b4+_0x334bc0||0x0>_0x314a85+_0x334bc0)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x4368b4,_0x314a85,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x4368b4+this['pivot']['x']),ig['system']['getDrawPos'](_0x314a85+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x15f613,_0x51ce21,_0xa143e1){
this['id']=++ig['Entity']['_lastId'],this['pos']['x']=this['last']['x']=_0x15f613,this['pos']['y']=this['last']['y']=_0x51ce21,ig['merge'](this,_0xa143e1);

},'reset':function(_0x4f2acb,_0x1c0537,_0x566567){
var _0x28e993=this['constructor']['prototype'];
this['pos']['x']=_0x4f2acb,this['pos']['y']=_0x1c0537,this['last']['x']=_0x4f2acb,this['last']['y']=_0x1c0537,this['vel']['x']=_0x28e993['vel']['x'],this['vel']['y']=_0x28e993['vel']['y'],this['accel']['x']=_0x28e993['accel']['x'],this['accel']['y']=_0x28e993['accel']['y'],this['health']=_0x28e993['health'],this['_killed']=_0x28e993['_killed'],this['standing']=_0x28e993['standing'],this['type']=_0x28e993['type'],this['checkAgainst']=_0x28e993['checkAgainst'],this['collides']=_0x28e993['collides'],ig['merge'](this,_0x566567);

},'addAnim':function(_0xfcdcf3,_0x333da5,_0x5ad0db,_0x37139a){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0xfcdcf3+'\x20to.';
return _0x333da5=new ig['Animation'](this['animSheet'],_0x333da5,_0x5ad0db,_0x37139a),this['anims'][_0xfcdcf3]=_0x333da5,this['currentAnim']||(this['currentAnim']=_0x333da5),_0x333da5;

},'update':function(){
this['last']['x']=this['pos']['x'],this['last']['y']=this['pos']['y'],this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'],this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']),this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x518aa8=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x518aa8),this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x3e1195,_0x2a3ad9,_0x258000,_0x2e6e78){
return _0x2a3ad9?(_0x3e1195+_0x2a3ad9*ig['system']['tick'])['limit'](-_0x2e6e78,_0x2e6e78):_0x258000?(_0x2a3ad9=_0x258000*ig['system']['tick'],0x0<_0x3e1195-_0x2a3ad9?_0x3e1195-_0x2a3ad9:0x0>_0x3e1195+_0x2a3ad9?_0x3e1195+_0x2a3ad9:0x0):_0x3e1195['limit'](-_0x2e6e78,_0x2e6e78);

},'handleMovementTrace':function(_0xd28da2){
this['standing']=!0x1,_0xd28da2['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0xd28da2['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0xd28da2['collision']['slope']){
var _0xd01442=_0xd28da2['collision']['slope'];
if(0x0<this['bounciness']){
var _0x170864=this['vel']['x']*_0xd01442['nx']+this['vel']['y']*_0xd01442['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0xd01442['nx']*_0x170864)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0xd01442['ny']*_0x170864)*this['bounciness'];

}else _0x170864=(this['vel']['x']*_0xd01442['x']+this['vel']['y']*_0xd01442['y'])/(_0xd01442['x']*_0xd01442['x']+_0xd01442['y']*_0xd01442['y']),this['vel']['x']=_0xd01442['x']*_0x170864,this['vel']['y']=_0xd01442['y']*_0x170864,_0xd01442=Math['atan2'](_0xd01442['x'],_0xd01442['y']),_0xd01442>this['slopeStanding']['min']&&_0xd01442<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0xd28da2['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x58bf12){
this['health']-=_0x58bf12,0x0>=this['health']&&this['kill']();

},'touches':function(_0x5a73df){
return!(this['pos']['x']>=_0x5a73df['pos']['x']+_0x5a73df['size']['x']||this['pos']['x']+this['size']['x']<=_0x5a73df['pos']['x']||this['pos']['y']>=_0x5a73df['pos']['y']+_0x5a73df['size']['y']||this['pos']['y']+this['size']['y']<=_0x5a73df['pos']['y']);

},'distanceTo':function(_0xf033a5){
var _0x40e42d=this['pos']['x']+this['size']['x']/0x2-(_0xf033a5['pos']['x']+_0xf033a5['size']['x']/0x2);
return _0xf033a5=this['pos']['y']+this['size']['y']/0x2-(_0xf033a5['pos']['y']+_0xf033a5['size']['y']/0x2),Math['sqrt'](_0x40e42d*_0x40e42d+_0xf033a5*_0xf033a5);

},'angleTo':function(_0xb9fda7){
return Math['atan2'](_0xb9fda7['pos']['y']+_0xb9fda7['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0xb9fda7['pos']['x']+_0xb9fda7['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
}),ig['Entity']['_lastId']=0x0,ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
},ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
},ig['Entity']['checkPair']=function(_0x422ca2,_0x34b3df){
_0x422ca2['checkAgainst']&_0x34b3df['type']&&_0x422ca2['check'](_0x34b3df),_0x34b3df['checkAgainst']&_0x422ca2['type']&&_0x34b3df['check'](_0x422ca2),_0x422ca2['collides']&&_0x34b3df['collides']&&_0x422ca2['collides']+_0x34b3df['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x422ca2,_0x34b3df);

},ig['Entity']['solveCollision']=function(_0x482a37,_0x3a736e){
var _0x2741cb=null;
if(_0x482a37['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3a736e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2741cb=_0x482a37;
else{
if(_0x3a736e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x482a37['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2741cb=_0x3a736e;

}_0x482a37['last']['x']+_0x482a37['size']['x']>_0x3a736e['last']['x']&&_0x482a37['last']['x']<_0x3a736e['last']['x']+_0x3a736e['size']['x']?(_0x482a37['last']['y']<_0x3a736e['last']['y']?ig['Entity']['seperateOnYAxis'](_0x482a37,_0x3a736e,_0x2741cb):ig['Entity']['seperateOnYAxis'](_0x3a736e,_0x482a37,_0x2741cb),_0x482a37['collideWith'](_0x3a736e,'y'),_0x3a736e['collideWith'](_0x482a37,'y')):_0x482a37['last']['y']+_0x482a37['size']['y']>_0x3a736e['last']['y']&&_0x482a37['last']['y']<_0x3a736e['last']['y']+_0x3a736e['size']['y']&&(_0x482a37['last']['x']<_0x3a736e['last']['x']?ig['Entity']['seperateOnXAxis'](_0x482a37,_0x3a736e,_0x2741cb):ig['Entity']['seperateOnXAxis'](_0x3a736e,_0x482a37,_0x2741cb),_0x482a37['collideWith'](_0x3a736e,'x'),_0x3a736e['collideWith'](_0x482a37,'x'));

},ig['Entity']['seperateOnXAxis']=function(_0x2659a6,_0x153dd0,_0x4b1d06){
var _0x57c52d=_0x2659a6['pos']['x']+_0x2659a6['size']['x']-_0x153dd0['pos']['x'];
_0x4b1d06?(_0x4b1d06['vel']['x']=-_0x4b1d06['vel']['x']*_0x4b1d06['bounciness']+(_0x2659a6===_0x4b1d06?_0x153dd0:_0x2659a6)['vel']['x'],_0x153dd0=ig['game']['collisionMap']['trace'](_0x4b1d06['pos']['x'],_0x4b1d06['pos']['y'],_0x4b1d06==_0x2659a6?-_0x57c52d:_0x57c52d,0x0,_0x4b1d06['size']['x'],_0x4b1d06['size']['y']),_0x4b1d06['pos']['x']=_0x153dd0['pos']['x']):(_0x4b1d06=(_0x2659a6['vel']['x']-_0x153dd0['vel']['x'])/0x2,_0x2659a6['vel']['x']=-_0x4b1d06,_0x153dd0['vel']['x']=_0x4b1d06,_0x4b1d06=ig['game']['collisionMap']['trace'](_0x2659a6['pos']['x'],_0x2659a6['pos']['y'],-_0x57c52d/0x2,0x0,_0x2659a6['size']['x'],_0x2659a6['size']['y']),_0x2659a6['pos']['x']=Math['floor'](_0x4b1d06['pos']['x']),_0x2659a6=ig['game']['collisionMap']['trace'](_0x153dd0['pos']['x'],_0x153dd0['pos']['y'],_0x57c52d/0x2,0x0,_0x153dd0['size']['x'],_0x153dd0['size']['y']),_0x153dd0['pos']['x']=Math['ceil'](_0x2659a6['pos']['x']));

},ig['Entity']['seperateOnYAxis']=function(_0x269787,_0x2938,_0x1b8cca){
var _0x2588ca=_0x269787['pos']['y']+_0x269787['size']['y']-_0x2938['pos']['y'];
if(_0x1b8cca){
_0x2938=_0x269787===_0x1b8cca?_0x2938:_0x269787,_0x1b8cca['vel']['y']=-_0x1b8cca['vel']['y']*_0x1b8cca['bounciness']+_0x2938['vel']['y'];
var _0x271a09=0x0;
_0x1b8cca==_0x269787&&Math['abs'](_0x1b8cca['vel']['y']-_0x2938['vel']['y'])<_0x1b8cca['minBounceVelocity']&&(_0x1b8cca['standing']=!0x0,_0x271a09=_0x2938['vel']['x']*ig['system']['tick']),_0x269787=ig['game']['collisionMap']['trace'](_0x1b8cca['pos']['x'],_0x1b8cca['pos']['y'],_0x271a09,_0x1b8cca==_0x269787?-_0x2588ca:_0x2588ca,_0x1b8cca['size']['x'],_0x1b8cca['size']['y']),_0x1b8cca['pos']['y']=_0x269787['pos']['y'],_0x1b8cca['pos']['x']=_0x269787['pos']['x'];

}else ig['game']['gravity']&&(_0x2938['standing']||0x0<_0x269787['vel']['y'])?(_0x1b8cca=ig['game']['collisionMap']['trace'](_0x269787['pos']['x'],_0x269787['pos']['y'],0x0,-(_0x269787['pos']['y']+_0x269787['size']['y']-_0x2938['pos']['y']),_0x269787['size']['x'],_0x269787['size']['y']),_0x269787['pos']['y']=_0x1b8cca['pos']['y'],0x0<_0x269787['bounciness']&&_0x269787['vel']['y']>_0x269787['minBounceVelocity']?_0x269787['vel']['y']*=-_0x269787['bounciness']:(_0x269787['standing']=!0x0,_0x269787['vel']['y']=0x0)):(_0x1b8cca=(_0x269787['vel']['y']-_0x2938['vel']['y'])/0x2,_0x269787['vel']['y']=-_0x1b8cca,_0x2938['vel']['y']=_0x1b8cca,_0x271a09=_0x2938['vel']['x']*ig['system']['tick'],_0x1b8cca=ig['game']['collisionMap']['trace'](_0x269787['pos']['x'],_0x269787['pos']['y'],_0x271a09,-_0x2588ca/0x2,_0x269787['size']['x'],_0x269787['size']['y']),_0x269787['pos']['y']=_0x1b8cca['pos']['y'],_0x269787=ig['game']['collisionMap']['trace'](_0x2938['pos']['x'],_0x2938['pos']['y'],0x0,_0x2588ca/0x2,_0x2938['size']['x'],_0x2938['size']['y']),_0x2938['pos']['y']=_0x269787['pos']['y']);

};

}),ig['baked']=!0x0,ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'pxWidth':0x1,'pxHeight':0x1,'data':[[]],'name':null,'init':function(_0x262129,_0x15dd46){
this['tilesize']=_0x262129,this['data']=_0x15dd46,this['height']=_0x15dd46['length'],this['width']=_0x15dd46[0x0]['length'],this['pxWidth']=this['width']*this['tilesize'],this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x5af03f,_0x534e6c){
var _0x7893cf=Math['floor'](_0x5af03f/this['tilesize']),_0x2c0594=Math['floor'](_0x534e6c/this['tilesize']);
return 0x0<=_0x7893cf&&_0x7893cf<this['width']&&0x0<=_0x2c0594&&_0x2c0594<this['height']?this['data'][_0x2c0594][_0x7893cf]:0x0;

},'setTile':function(_0x37135f,_0x27c63a,_0x39cd17){
_0x37135f=Math['floor'](_0x37135f/this['tilesize']),_0x27c63a=Math['floor'](_0x27c63a/this['tilesize']),0x0<=_0x37135f&&_0x37135f<this['width']&&0x0<=_0x27c63a&&_0x27c63a<this['height']&&(this['data'][_0x27c63a][_0x37135f]=_0x39cd17);

}
});

}),ig['baked']=!0x0,ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4771ea,_0x3aea49,_0x271645){
this['parent'](_0x4771ea,_0x3aea49),this['tiledef']=_0x271645||ig['CollisionMap']['defaultTileDef'];
for(var _0x5b1fb6 in this['tiledef'])_0x5b1fb6|0x0>this['lastSlope']&&(this['lastSlope']=_0x5b1fb6|0x0);

},'trace':function(_0x24ca00,_0x4cbb6b,_0x4be15c,_0x20a866,_0x5a4898,_0x57ed94){
var _0x27f6e1={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x24ca00,'y':_0x4cbb6b
},'tile':{
'x':0x0,'y':0x0
}
},_0x2f5c6d=Math['ceil']((Math['max'](Math['abs'](_0x4be15c),Math['abs'](_0x20a866))+0.1)/this['tilesize']);
if(0x1<_0x2f5c6d){
for(var _0xfbf162=_0x4be15c/_0x2f5c6d,_0x4270ad=_0x20a866/_0x2f5c6d,_0x37458f=0x0;
_0x37458f<_0x2f5c6d&&(_0xfbf162||_0x4270ad)&&!(this['_traceStep'](_0x27f6e1,_0x24ca00,_0x4cbb6b,_0xfbf162,_0x4270ad,_0x5a4898,_0x57ed94,_0x4be15c,_0x20a866,_0x37458f),_0x24ca00=_0x27f6e1['pos']['x'],_0x4cbb6b=_0x27f6e1['pos']['y'],_0x27f6e1['collision']['x']&&(_0x4be15c=_0xfbf162=0x0),_0x27f6e1['collision']['y']&&(_0x20a866=_0x4270ad=0x0),_0x27f6e1['collision']['slope']);
_0x37458f++);

}else this['_traceStep'](_0x27f6e1,_0x24ca00,_0x4cbb6b,_0x4be15c,_0x20a866,_0x5a4898,_0x57ed94,_0x4be15c,_0x20a866,0x0);
return _0x27f6e1;

},'_traceStep':function(_0x31a4b8,_0x2d368e,_0x3ebc84,_0x52bcb8,_0x585a6b,_0x248163,_0x43ebf2,_0x18c1e6,_0x4c795a,_0x43a10b){
_0x31a4b8['pos']['x']+=_0x52bcb8,_0x31a4b8['pos']['y']+=_0x585a6b;
var _0x539391=0x0;
if(_0x52bcb8){
var _0x2dfc73=0x0<_0x52bcb8?_0x248163:0x0,_0x44aa86=0x0>_0x52bcb8?this['tilesize']:0x0,_0x539391=Math['max'](Math['floor'](_0x3ebc84/this['tilesize']),0x0),_0x31b037=Math['min'](Math['ceil']((_0x3ebc84+_0x43ebf2)/this['tilesize']),this['height']);
_0x52bcb8=Math['floor']((_0x31a4b8['pos']['x']+_0x2dfc73)/this['tilesize']);
var _0x47ca8b=Math['floor']((_0x2d368e+_0x2dfc73)/this['tilesize']);
if(0x0<_0x43a10b||_0x52bcb8==_0x47ca8b||0x0>_0x47ca8b||_0x47ca8b>=this['width'])_0x47ca8b=-0x1;
if(0x0<=_0x52bcb8&&_0x52bcb8<this['width']){
for(var _0x13df76=_0x539391;
_0x13df76<_0x31b037&&!(-0x1!=_0x47ca8b&&(_0x539391=this['data'][_0x13df76][_0x47ca8b],0x1<_0x539391&&_0x539391<=this['lastSlope']&&this['_checkTileDef'](_0x31a4b8,_0x539391,_0x2d368e,_0x3ebc84,_0x18c1e6,_0x4c795a,_0x248163,_0x43ebf2,_0x47ca8b,_0x13df76)));
_0x13df76++)if(_0x539391=this['data'][_0x13df76][_0x52bcb8],0x1==_0x539391||_0x539391>this['lastSlope']||0x1<_0x539391&&this['_checkTileDef'](_0x31a4b8,_0x539391,_0x2d368e,_0x3ebc84,_0x18c1e6,_0x4c795a,_0x248163,_0x43ebf2,_0x52bcb8,_0x13df76)){
if(0x1<_0x539391&&_0x539391<=this['lastSlope']&&_0x31a4b8['collision']['slope'])break;
_0x31a4b8['collision']['x']=!0x0,_0x31a4b8['tile']['x']=_0x539391,_0x2d368e=_0x31a4b8['pos']['x']=_0x52bcb8*this['tilesize']-_0x2dfc73+_0x44aa86,_0x18c1e6=0x0;
break;

}
}
}if(_0x585a6b){
_0x2dfc73=0x0<_0x585a6b?_0x43ebf2:0x0,_0x585a6b=0x0>_0x585a6b?this['tilesize']:0x0,_0x539391=Math['max'](Math['floor'](_0x31a4b8['pos']['x']/this['tilesize']),0x0),_0x44aa86=Math['min'](Math['ceil']((_0x31a4b8['pos']['x']+_0x248163)/this['tilesize']),this['width']),_0x13df76=Math['floor']((_0x31a4b8['pos']['y']+_0x2dfc73)/this['tilesize']),_0x31b037=Math['floor']((_0x3ebc84+_0x2dfc73)/this['tilesize']);
if(0x0<_0x43a10b||_0x13df76==_0x31b037||0x0>_0x31b037||_0x31b037>=this['height'])_0x31b037=-0x1;
if(0x0<=_0x13df76&&_0x13df76<this['height']){
for(_0x52bcb8=_0x539391;
_0x52bcb8<_0x44aa86&&!(-0x1!=_0x31b037&&(_0x539391=this['data'][_0x31b037][_0x52bcb8],0x1<_0x539391&&_0x539391<=this['lastSlope']&&this['_checkTileDef'](_0x31a4b8,_0x539391,_0x2d368e,_0x3ebc84,_0x18c1e6,_0x4c795a,_0x248163,_0x43ebf2,_0x52bcb8,_0x31b037)));
_0x52bcb8++)if(_0x539391=this['data'][_0x13df76][_0x52bcb8],0x1==_0x539391||_0x539391>this['lastSlope']||0x1<_0x539391&&this['_checkTileDef'](_0x31a4b8,_0x539391,_0x2d368e,_0x3ebc84,_0x18c1e6,_0x4c795a,_0x248163,_0x43ebf2,_0x52bcb8,_0x13df76)){
if(0x1<_0x539391&&_0x539391<=this['lastSlope']&&_0x31a4b8['collision']['slope'])break;
_0x31a4b8['collision']['y']=!0x0,_0x31a4b8['tile']['y']=_0x539391,_0x31a4b8['pos']['y']=_0x13df76*this['tilesize']-_0x2dfc73+_0x585a6b;
break;

}
}
}
},'_checkTileDef':function(_0x133f72,_0x17d79a,_0x4ce174,_0x23edd3,_0x36abcf,_0x1f7703,_0x322b33,_0x2dd7c7,_0x331991,_0x149afc){
var _0x9b6786=this['tiledef'][_0x17d79a];
if(!_0x9b6786)return!0x1;
_0x17d79a=(_0x9b6786[0x2]-_0x9b6786[0x0])*this['tilesize'];
var _0x2bf296=(_0x9b6786[0x3]-_0x9b6786[0x1])*this['tilesize'],_0x4e828a=_0x9b6786[0x4];
_0x322b33=_0x4ce174+_0x36abcf+(0x0>_0x2bf296?_0x322b33:0x0)-(_0x331991+_0x9b6786[0x0])*this['tilesize'],_0x2dd7c7=_0x23edd3+_0x1f7703+(0x0<_0x17d79a?_0x2dd7c7:0x0)-(_0x149afc+_0x9b6786[0x1])*this['tilesize'];
if(0x0<_0x17d79a*_0x2dd7c7-_0x2bf296*_0x322b33){
if(0x0>_0x36abcf*-_0x2bf296+_0x1f7703*_0x17d79a)return _0x4e828a;
_0x331991=Math['sqrt'](_0x17d79a*_0x17d79a+_0x2bf296*_0x2bf296),_0x149afc=_0x2bf296/_0x331991,_0x331991=-_0x17d79a/_0x331991;
var _0x594bc6=_0x322b33*_0x149afc+_0x2dd7c7*_0x331991,_0x9b6786=_0x149afc*_0x594bc6,_0x594bc6=_0x331991*_0x594bc6;
if(_0x9b6786*_0x9b6786+_0x594bc6*_0x594bc6>=_0x36abcf*_0x36abcf+_0x1f7703*_0x1f7703)return _0x4e828a||0.5>_0x17d79a*(_0x2dd7c7-_0x1f7703)-_0x2bf296*(_0x322b33-_0x36abcf);
return _0x133f72['pos']['x']=_0x4ce174+_0x36abcf-_0x9b6786,_0x133f72['pos']['y']=_0x23edd3+_0x1f7703-_0x594bc6,_0x133f72['collision']['slope']={
'x':_0x17d79a,'y':_0x2bf296,'nx':_0x149afc,'ny':_0x331991
},!0x0;

}return!0x1;

}
});
var _0x484677=0x1/0x3,_0x22d9a9=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
0x5:[0x0,0x1,0x1,_0x22d9a9,!0x0],0x6:[0x0,_0x22d9a9,0x1,_0x484677,!0x0],0x7:[0x0,_0x484677,0x1,0x0,!0x0],0x3:[0x0,0x1,0x1,0.5,!0x0],0x4:[0x0,0.5,0x1,0x0,!0x0],0x2:[0x0,0x1,0x1,0x0,!0x0],0xa:[0.5,0x1,0x1,0x0,!0x0],0x15:[0x0,0x1,0.5,0x0,!0x0],0x20:[_0x22d9a9,0x1,0x1,0x0,!0x0],0x2b:[_0x484677,0x1,_0x22d9a9,0x0,!0x0],0x36:[0x0,0x1,_0x484677,0x0,!0x0],0x1b:[0x0,0x0,0x1,_0x484677,!0x0],0x1c:[0x0,_0x484677,0x1,_0x22d9a9,!0x0],0x1d:[0x0,_0x22d9a9,0x1,0x1,!0x0],0x19:[0x0,0x0,0x1,0.5,!0x0],0x1a:[0x0,0.5,0x1,0x1,!0x0],0x18:[0x0,0x0,0x1,0x1,!0x0],0xb:[0x0,0x0,0.5,0x1,!0x0],0x16:[0.5,0x0,0x1,0x1,!0x0],0x21:[0x0,0x0,_0x484677,0x1,!0x0],0x2c:[_0x484677,0x0,_0x22d9a9,0x1,!0x0],0x37:[_0x22d9a9,0x0,0x1,0x1,!0x0],0x10:[0x1,_0x484677,0x0,0x0,!0x0],0x11:[0x1,_0x22d9a9,0x0,_0x484677,!0x0],0x12:[0x1,0x1,0x0,_0x22d9a9,!0x0],0xe:[0x1,0.5,0x0,0x0,!0x0],0xf:[0x1,0x1,0x0,0.5,!0x0],0xd:[0x1,0x1,0x0,0x0,!0x0],0x8:[0.5,0x1,0x0,0x0,!0x0],0x13:[0x1,0x1,0.5,0x0,!0x0],0x1e:[_0x484677,0x1,0x0,0x0,!0x0],0x29:[_0x22d9a9,0x1,_0x484677,0x0,!0x0],0x34:[0x1,0x1,_0x22d9a9,0x0,!0x0],0x26:[0x1,_0x22d9a9,0x0,0x1,!0x0],0x27:[0x1,_0x484677,0x0,_0x22d9a9,!0x0],0x28:[0x1,0x0,0x0,_0x484677,!0x0],0x24:[0x1,0.5,0x0,0x1,!0x0],0x25:[0x1,0x0,0x0,0.5,!0x0],0x23:[0x1,0x0,0x0,0x1,!0x0],0x9:[0x1,0x0,0.5,0x1,!0x0],0x14:[0.5,0x0,0x0,0x1,!0x0],0x1f:[0x1,0x0,_0x22d9a9,0x1,!0x0],0x2a:[_0x22d9a9,0x0,_0x484677,0x1,!0x0],0x35:[_0x484677,0x0,0x0,0x1,!0x0],0xc:[0x0,0x0,0x1,0x0,!0x1],0x17:[0x1,0x1,0x0,0x1,!0x1],0x22:[0x1,0x0,0x1,0x1,!0x1],0x2d:[0x0,0x1,0x0,0x0,!0x1]
},ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x37d0ab,_0x630fb9,_0x5b30d7,_0x1adecc){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x37d0ab+_0x5b30d7,'y':_0x630fb9+_0x1adecc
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

},'init':function(_0x76ab8e,_0x387f15,_0x4531c7){
this['parent'](_0x76ab8e,_0x387f15),this['setTileset'](_0x4531c7);

},'setTileset':function(_0x1cafb1){
this['tilesetName']=_0x1cafb1 instanceof ig['Image']?_0x1cafb1['path']:_0x1cafb1,this['tiles']=new ig['Image'](this['tilesetName']),this['preRenderedChunks']=null;

},'setScreenPos':function(_0x1841b8,_0x309fc4){
this['scroll']['x']=_0x1841b8/this['distance'],this['scroll']['y']=_0x309fc4/this['distance'];

},'preRenderMapToChunks':function(){
var _0x1187d3=this['width']*this['tilesize']*ig['system']['scale'],_0x11a7d2=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x1187d3,_0x11a7d2),this['chunkSize']);
var _0x2f468f=Math['ceil'](_0x1187d3/this['chunkSize']),_0x1cd158=Math['ceil'](_0x11a7d2/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x7e608f=0x0;
_0x7e608f<_0x1cd158;
_0x7e608f++){
this['preRenderedChunks'][_0x7e608f]=[];
for(var _0x6f0e41=0x0;
_0x6f0e41<_0x2f468f;
_0x6f0e41++)this['preRenderedChunks'][_0x7e608f][_0x6f0e41]=this['preRenderChunk'](_0x6f0e41,_0x7e608f,_0x6f0e41==_0x2f468f-0x1?_0x1187d3-_0x6f0e41*this['chunkSize']:this['chunkSize'],_0x7e608f==_0x1cd158-0x1?_0x11a7d2-_0x7e608f*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x16fc7e,_0x43a88c,_0x2d5f27,_0x2c2c8f){
var _0x361554=_0x2d5f27/this['tilesize']/ ig['system']['scale']+0x1,_0x435790=_0x2c2c8f/this['tilesize']/ ig['system']['scale']+0x1,_0x154ce2=_0x16fc7e*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x55aac2=_0x43a88c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x16fc7e=Math['floor'](_0x16fc7e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x2df786=Math['floor'](_0x43a88c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x43a88c=ig['$new']('canvas'),_0x43a88c['width']=_0x2d5f27,_0x43a88c['height']=_0x2c2c8f,_0x43a88c['retinaResolutionEnabled']=!0x1,_0x2c2c8f=_0x43a88c['getContext']('2d'),ig['System']['scaleMode'](_0x43a88c,_0x2c2c8f),_0x2d5f27=ig['system']['context'],ig['system']['context']=_0x2c2c8f;
for(_0x2c2c8f=0x0;
_0x2c2c8f<_0x361554;
_0x2c2c8f++)for(var _0x1e6e0b=0x0;
_0x1e6e0b<_0x435790;
_0x1e6e0b++)if(_0x2c2c8f+_0x16fc7e<this['width']&&_0x1e6e0b+_0x2df786<this['height']){
var _0x25248d=this['data'][_0x1e6e0b+_0x2df786][_0x2c2c8f+_0x16fc7e];
_0x25248d&&this['tiles']['drawTile'](_0x2c2c8f*this['tilesize']-_0x154ce2,_0x1e6e0b*this['tilesize']-_0x55aac2,_0x25248d-0x1,this['tilesize']);

}return ig['system']['context']=_0x2d5f27,_0x361554=new Image(),_0x361554['src']=_0x43a88c['toDataURL'](),_0x361554['width']=_0x43a88c['width'],_0x361554['height']=_0x43a88c['height'],_0x361554;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x3e8fe7=ig['system']['getDrawPos'](this['scroll']['x']),_0x387017=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x47a5d2=this['width']*this['tilesize']*ig['system']['scale'],_0x3e8fe7=(_0x3e8fe7%_0x47a5d2+_0x47a5d2)%_0x47a5d2,_0x47a5d2=this['height']*this['tilesize']*ig['system']['scale'],_0x387017=(_0x387017%_0x47a5d2+_0x47a5d2)%_0x47a5d2;
var _0x47a5d2=Math['max'](Math['floor'](_0x3e8fe7/this['chunkSize']),0x0),_0x2c9fa1=Math['max'](Math['floor'](_0x387017/this['chunkSize']),0x0),_0x42e933=Math['ceil']((_0x3e8fe7+ig['system']['realWidth'])/this['chunkSize']),_0x2fcdc4=Math['ceil']((_0x387017+ig['system']['realHeight'])/this['chunkSize']),_0xe0dd48=this['preRenderedChunks'][0x0]['length'],_0x29e077=this['preRenderedChunks']['length'];
this['repeat']||(_0x42e933=Math['min'](_0x42e933,_0xe0dd48),_0x2fcdc4=Math['min'](_0x2fcdc4,_0x29e077));
for(var _0x53ddbf=0x0,_0x41b7a9=_0x2c9fa1;
_0x41b7a9<_0x2fcdc4;
_0x41b7a9++){
for(var _0x3c2fdf=0x0,_0x389abb=_0x47a5d2;
_0x389abb<_0x42e933;
_0x389abb++){
var _0x526da6=this['preRenderedChunks'][_0x41b7a9%_0x29e077][_0x389abb%_0xe0dd48],_0x4f135f=-_0x3e8fe7+_0x389abb*this['chunkSize']-_0x3c2fdf,_0x2d64b6=-_0x387017+_0x41b7a9*this['chunkSize']-_0x53ddbf;
ig['system']['context']['drawImage'](_0x526da6,_0x4f135f,_0x2d64b6),ig['Image']['drawCount']++,this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x4f135f,_0x2d64b6,this['chunkSize'],this['chunkSize'])),this['repeat']&&_0x526da6['width']<this['chunkSize']&&_0x4f135f+_0x526da6['width']<ig['system']['realWidth']&&(_0x3c2fdf+=this['chunkSize']-_0x526da6['width'],_0x41b7a9==_0x2c9fa1&&_0x42e933++);

}this['repeat']&&_0x526da6['height']<this['chunkSize']&&_0x2d64b6+_0x526da6['height']<ig['system']['realHeight']&&(_0x53ddbf+=this['chunkSize']-_0x526da6['height'],_0x2fcdc4++);

}
},'drawTiled':function(){
for(var _0xd515d8=0x0,_0x4e20c2=null,_0x5a415b=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x4c7e74=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3ffa64=this['scroll']['x']%this['tilesize'],_0x1a40c6=this['scroll']['y']%this['tilesize'],_0xa820c2=-_0x3ffa64-this['tilesize'],_0x3ffa64=ig['system']['width']+this['tilesize']-_0x3ffa64,_0x46d344=ig['system']['height']+this['tilesize']-_0x1a40c6,_0x4b3bfa=-0x1,_0x1a40c6=-_0x1a40c6-this['tilesize'];
_0x1a40c6<_0x46d344;
_0x4b3bfa++,_0x1a40c6+=this['tilesize']){
var _0x3e3515=_0x4b3bfa+_0x4c7e74;
if(_0x3e3515>=this['height']||0x0>_0x3e3515){
if(!this['repeat'])continue;
_0x3e3515=(_0x3e3515%this['height']+this['height'])%this['height'];

}for(var _0x4af184=-0x1,_0x532e20=_0xa820c2;
_0x532e20<_0x3ffa64;
_0x4af184++,_0x532e20+=this['tilesize']){
_0xd515d8=_0x4af184+_0x5a415b;
if(_0xd515d8>=this['width']||0x0>_0xd515d8){
if(!this['repeat'])continue;
_0xd515d8=(_0xd515d8%this['width']+this['width'])%this['width'];

}if(_0xd515d8=this['data'][_0x3e3515][_0xd515d8])(_0x4e20c2=this['anims'][_0xd515d8-0x1])?_0x4e20c2['draw'](_0x532e20,_0x1a40c6):this['tiles']['drawTile'](_0x532e20,_0x1a40c6,_0xd515d8-0x1,this['tilesize']);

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

},'loadLevel':function(_0xe50f5c){
this['screen']={
'x':0x0,'y':0x0
},this['entities']=[],this['namedEntities']={

};
for(var _0x177fa0=0x0;
_0x177fa0<_0xe50f5c['entities']['length'];
_0x177fa0++){
var _0x20cf1f=_0xe50f5c['entities'][_0x177fa0];
this['spawnEntity'](_0x20cf1f['type'],_0x20cf1f['x'],_0x20cf1f['y'],_0x20cf1f['settings']);

}this['sortEntities'](),this['collisionMap']=ig['CollisionMap']['staticNoCollision'],this['backgroundMaps']=[];
for(_0x177fa0=0x0;
_0x177fa0<_0xe50f5c['layer']['length'];
_0x177fa0++)if(_0x20cf1f=_0xe50f5c['layer'][_0x177fa0],'collision'==_0x20cf1f['name'])this['collisionMap']=new ig['CollisionMap'](_0x20cf1f['tilesize'],_0x20cf1f['data']);
else{
var _0x269fa1=new ig['BackgroundMap'](_0x20cf1f['tilesize'],_0x20cf1f['data'],_0x20cf1f['tilesetName']);
_0x269fa1['anims']=this['backgroundAnims'][_0x20cf1f['tilesetName']]||{

},_0x269fa1['repeat']=_0x20cf1f['repeat'],_0x269fa1['distance']=_0x20cf1f['distance'],_0x269fa1['foreground']=!!_0x20cf1f['foreground'],_0x269fa1['preRender']=!!_0x20cf1f['preRender'],_0x269fa1['name']=_0x20cf1f['name'],this['backgroundMaps']['push'](_0x269fa1);

}for(_0x177fa0=0x0;
_0x177fa0<this['entities']['length'];
_0x177fa0++)this['entities'][_0x177fa0]['ready']();

},'loadLevelDeferred':function(_0x1d3311){
this['_levelToLoad']=_0x1d3311;

},'getMapByName':function(_0x58fc85){
if('collision'==_0x58fc85)return this['collisionMap'];
for(var _0x5b8dac=0x0;
_0x5b8dac<this['backgroundMaps']['length'];
_0x5b8dac++)if(this['backgroundMaps'][_0x5b8dac]['name']==_0x58fc85)return this['backgroundMaps'][_0x5b8dac];
return null;

},'getEntityByName':function(_0x1301d7){
return this['namedEntities'][_0x1301d7];

},'getEntitiesByType':function(_0x958499){
_0x958499='string'===typeof _0x958499?ig['global'][_0x958499]:_0x958499;
for(var _0x4bb34d=[],_0x14d7d6=0x0;
_0x14d7d6<this['entities']['length'];
_0x14d7d6++){
var _0x1bdf2d=this['entities'][_0x14d7d6];
_0x1bdf2d instanceof _0x958499&&!_0x1bdf2d['_killed']&&_0x4bb34d['push'](_0x1bdf2d);

}return _0x4bb34d;

},'spawnEntity':function(_0x200648,_0x3ddb01,_0x41b314,_0x4f04f4){
var _0x41ab58='string'===typeof _0x200648?ig['global'][_0x200648]:_0x200648;
if(!_0x41ab58)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x200648;
return _0x200648=new _0x41ab58(_0x3ddb01,_0x41b314,_0x4f04f4||{

}),this['entities']['push'](_0x200648),_0x200648['name']&&(this['namedEntities'][_0x200648['name']]=_0x200648),_0x200648;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x3d8b4d){
_0x3d8b4d['name']&&delete this['namedEntities'][_0x3d8b4d['name']],_0x3d8b4d['_killed']=!0x0,_0x3d8b4d['type']=ig['Entity']['TYPE']['NONE'],_0x3d8b4d['checkAgainst']=ig['Entity']['TYPE']['NONE'],_0x3d8b4d['collides']=ig['Entity']['COLLIDES']['NEVER'],this['_deferredKill']['push'](_0x3d8b4d);

},'run':function(){
this['update'](),this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null),this['updateEntities'](),this['checkEntities']();
for(var _0x502216=0x0;
_0x502216<this['_deferredKill']['length'];
_0x502216++)this['_deferredKill'][_0x502216]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x502216]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x3ed389 in this['backgroundAnims']){
var _0x502216=this['backgroundAnims'][_0x3ed389],_0x116042;
for(_0x116042 in _0x502216)_0x502216[_0x116042]['update']();

}
},'updateEntities':function(){
for(var _0xc427cb=0x0;
_0xc427cb<this['entities']['length'];
_0xc427cb++){
var _0x4e74fc=this['entities'][_0xc427cb];
_0x4e74fc['_killed']||_0x4e74fc['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']),this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'],this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4ed97d;
for(_0x4ed97d=0x0;
_0x4ed97d<this['backgroundMaps']['length'];
_0x4ed97d++){
var _0x1170c8=this['backgroundMaps'][_0x4ed97d];
if(_0x1170c8['foreground'])break;
_0x1170c8['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1170c8['draw']();

}this['drawEntities']();
for(_0x4ed97d;
_0x4ed97d<this['backgroundMaps']['length'];
_0x4ed97d++)_0x1170c8=this['backgroundMaps'][_0x4ed97d],_0x1170c8['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1170c8['draw']();

},'drawEntities':function(){
for(var _0x369d15=0x0;
_0x369d15<this['entities']['length'];
_0x369d15++)this['entities'][_0x369d15]['draw']();

},'checkEntities':function(){
for(var _0x21b20b={

},_0x3bca3f=0x0;
_0x3bca3f<this['entities']['length'];
_0x3bca3f++){
var _0x5bfea3=this['entities'][_0x3bca3f];
if(!(_0x5bfea3['type']==ig['Entity']['TYPE']['NONE']&&_0x5bfea3['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5bfea3['collides']==ig['Entity']['COLLIDES']['NEVER'])){
for(var _0x42f75d={

},_0x442985=Math['floor'](_0x5bfea3['pos']['y']/this['cellSize']),_0x307d3e=Math['floor']((_0x5bfea3['pos']['x']+_0x5bfea3['size']['x'])/this['cellSize'])+0x1,_0x5b3edd=Math['floor']((_0x5bfea3['pos']['y']+_0x5bfea3['size']['y'])/this['cellSize'])+0x1,_0x5ad071=Math['floor'](_0x5bfea3['pos']['x']/this['cellSize']);
_0x5ad071<_0x307d3e;
_0x5ad071++)for(var _0x525691=_0x442985;
_0x525691<_0x5b3edd;
_0x525691++)if(_0x21b20b[_0x5ad071]){
if(_0x21b20b[_0x5ad071][_0x525691]){
for(var _0xad20a5=_0x21b20b[_0x5ad071][_0x525691],_0x367d84=0x0;
_0x367d84<_0xad20a5['length'];
_0x367d84++)_0x5bfea3['touches'](_0xad20a5[_0x367d84])&&!_0x42f75d[_0xad20a5[_0x367d84]['id']]&&(_0x42f75d[_0xad20a5[_0x367d84]['id']]=!0x0,ig['Entity']['checkPair'](_0x5bfea3,_0xad20a5[_0x367d84]));
_0xad20a5['push'](_0x5bfea3);

}else _0x21b20b[_0x5ad071][_0x525691]=[_0x5bfea3];

}else _0x21b20b[_0x5ad071]={

},_0x21b20b[_0x5ad071][_0x525691]=[_0x5bfea3];

}
}
}
}),ig['Game']['SORT']={
'Z_INDEX':function(_0xf443ad,_0x160b7a){
return _0xf443ad['zIndex']-_0x160b7a['zIndex'];

},'POS_X':function(_0x4670e4,_0x494fe8){
return _0x4670e4['pos']['x']+_0x4670e4['size']['x']-(_0x494fe8['pos']['x']+_0x494fe8['size']['x']);

},'POS_Y':function(_0x27ff6e,_0x38cad0){
return _0x27ff6e['pos']['y']+_0x27ff6e['size']['y']-(_0x38cad0['pos']['y']+_0x38cad0['size']['y']);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.fps-limit-patch')['requires']('impact.system','impact.impact')['defines'](function(){
ig['System']['inject']({
'fps':0x3c
}),ig['system']&&(ig['system']['fps']=0x3c),ig['normalizeVendorAttribute'](window,'requestAnimationFrame');
if(window['requestAnimationFrame']){
var _0x43777a=0x1,_0x558e50={

};
window['ig']['setAnimation']=function(_0x3e07c6,_0x1375ee){
var _0x2117d9=_0x43777a++;
_0x558e50[_0x2117d9]=!0x0;
var _0x5ea11b=0x3e8/0x3c,_0x487485=0x3c,_0x5c742d=0x0,_0x347860=0x0,_0x40298f=0x0,_0x3cde26=0x0,_0x19bec2=function(){
_0x558e50[_0x2117d9]&&(timestamp=Date['now'](),_0x347860=_0x5c742d,_0x5c742d=timestamp,_0x3cde26=_0x5c742d-_0x347860,_0x487485=0.8*_0x487485+0.2*(0x3e8/_0x3cde26),0x3c<_0x487485&&0x3f<=_0x487485?(_0x40298f=Math['min'](Math['max'](0x2*_0x5ea11b+_0x347860-timestamp,0x0),_0x5ea11b),setTimeout(function(){
window['requestAnimationFrame'](_0x19bec2,_0x1375ee);

},_0x40298f),_0x3e07c6(timestamp)):(window['requestAnimationFrame'](_0x19bec2,_0x1375ee),_0x3e07c6()));

};
return window['requestAnimationFrame'](_0x19bec2,_0x1375ee),_0x2117d9;

},window['ig']['clearAnimation']=function(_0x4ff2af){
delete _0x558e50[_0x4ff2af];

};

}else window['ig']['setAnimation']=function(_0x3236c2){
return window['setInterval'](_0x3236c2,0x3e8/0x3c);

},window['ig']['clearAnimation']=function(_0x43a7ce){
window['clearInterval'](_0x43a7ce);

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.timer-patch')['requires']('impact.timer')['defines'](function(){
ig['Timer']['step']=function(){
var _0x4d5dc6=Date['now'](),_0x4362e3=(_0x4d5dc6-ig['Timer']['_last'])/0x3e8;
0x0>_0x4362e3&&(_0x4362e3=0x0),ig['Timer']['time']+=Math['min'](_0x4362e3,ig['Timer']['maxStep'])*ig['Timer']['timeScale'],ig['Timer']['_last']=_0x4d5dc6;

};

}),ig['baked']=!0x0,ig['module']('plugins.patches.user-agent-patch')['requires']('impact.impact')['defines'](function(){
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']),ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']),ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']),ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'],ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]),ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']),ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']),ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'],ig['ua']['is_mac']='MacIntel'===navigator['platform'],ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'],ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x1cec4c,_0x14e2d3){
_0x14e2d3['imageSmoothingEnabled']=_0x14e2d3['msImageSmoothingEnabled']=_0x14e2d3['mozImageSmoothingEnabled']=_0x14e2d3['oImageSmoothingEnabled']=!0x1,_0x1cec4c['style']['imageRendering']='-moz-crisp-edges',_0x1cec4c['style']['imageRendering']='-o-crisp-edges',_0x1cec4c['style']['imageRendering']='-webkit-optimize-contrast',_0x1cec4c['style']['imageRendering']='crisp-edges',_0x1cec4c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5ac099,_0x28f995){
_0x28f995['imageSmoothingEnabled']=_0x28f995['msImageSmoothingEnabled']=_0x28f995['oImageSmoothingEnabled']=!0x0,_0x5ac099['style']['imageRendering']='',_0x5ac099['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

}),ig['baked']=!0x0,ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x53d372=!0x1;
try{
_0x53d372=window['self']!==window['top'],!0x1===_0x53d372&&(_0x53d372=0x0<window['frames']['length']);

}catch(_0x5d984){
_0x53d372=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x54a2ad){
var _0x585dc6=_0x54a2ad['target']['tagName'];
if(!('INPUT'==_0x585dc6||'TEXTAREA'==_0x585dc6)){
if(_0x585dc6='keydown'==_0x54a2ad['type']?_0x54a2ad['keyCode']:0x2==_0x54a2ad['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x53d372&&0x0>_0x585dc6&&window['focus'](),('touchstart'==_0x54a2ad['type']||'mousedown'==_0x54a2ad['type'])&&this['mousemove'](_0x54a2ad),_0x585dc6=this['bindings'][_0x585dc6])this['actions'][_0x585dc6]=!0x0,this['locks'][_0x585dc6]||(this['presses'][_0x585dc6]=!0x0,this['locks'][_0x585dc6]=!0x0),_0x54a2ad['stopPropagation'](),_0x54a2ad['preventDefault']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'initMouse':function(){
this['parent'](),ig['system']['canvas']['addEventListener']('mouseleave',this['mouseleave']['bind'](this),!0x1);

},'mousemove':function(_0x11f684){
this['parent'](_0x11f684);
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x17057a){

}
},'mouseleave':function(){
this['clearState']('click');

},'keyup':function(_0x492068){
this['parent'](_0x492068);
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5d9a48){

}
},'clearState':function(_0xb86737){
this['actions'][_0xb86737]=!0x1;

},'clearAllState':function(){
for(var _0x5c453d in this['actions'])this['clearState'](_0x5c453d);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x215bf2,_0x22e085){
this['x']=_0x215bf2||0x0,this['y']=_0x22e085||0x0;

},Vector2['prototype']={
'valType':'number','neg':function(){
return this['x']=-this['x'],this['y']=-this['y'],this;

},'row':function(_0x322798){
return typeof _0x322798===this['valType']&&(this['y']=_0x322798),this['y'];

},'col':function(_0x646d30){
return typeof _0x646d30===this['valType']&&(this['x']=_0x646d30),this['x'];

},'add':function(_0x3777d5){
return _0x3777d5 instanceof Vector2?(this['x']+=_0x3777d5['x'],this['y']+=_0x3777d5['y']):(this['x']+=_0x3777d5,this['y']+=_0x3777d5),this;

},'sub':function(_0x5d82f4){
return _0x5d82f4 instanceof Vector2?(this['x']-=_0x5d82f4['x'],this['y']-=_0x5d82f4['y']):(this['x']-=_0x5d82f4,this['y']-=_0x5d82f4),this;

},'mul':function(_0x33a28d){
return _0x33a28d instanceof Vector2?(this['x']*=_0x33a28d['x'],this['y']*=_0x33a28d['y']):(this['x']*=_0x33a28d,this['y']*=_0x33a28d),this;

},'div':function(_0x38ecd3){
return _0x38ecd3 instanceof Vector2?(0x0!=_0x38ecd3['x']&&(this['x']/=_0x38ecd3['x']),0x0!=_0x38ecd3['y']&&(this['y']/=_0x38ecd3['y'])):0x0!=_0x38ecd3&&(this['x']/=_0x38ecd3,this['y']/=_0x38ecd3),this;

},'equals':function(_0x2d63ab){
return this['x']==_0x2d63ab['x']&&this['y']==_0x2d63ab['y'];

},'dot':function(_0x55f7ef){
return this['x']*_0x55f7ef['x']+this['y']*_0x55f7ef['y'];

},'cross':function(_0x212a28){
return this['x']*_0x212a28['y']-this['y']*_0x212a28['x'];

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

},'angleTo':function(_0x560d9c){
return Math['acos'](this['dot'](_0x560d9c)/(this['length']()*_0x560d9c['length']()));

},'toArray':function(_0x36647c){
return[this['x'],this['y']]['slice'](0x0,_0x36647c||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x473f60,_0x41aab0){
return this['x']=_0x473f60,this['y']=_0x41aab0,this;

},'unit':function(){
var _0xa05f4a=this['length']();
if(0x0<_0xa05f4a)return new Vector2(this['x']/_0xa05f4a,this['y']/_0xa05f4a);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x4ee037=this['x'];
return this['x']=-this['y'],this['y']=_0x4ee037,this;

},'turnLeft':function(){
var _0x1aad15=this['x'];
return this['x']=this['y'],this['y']=-_0x1aad15,this;

},'rotate':function(_0x4012f7){
var _0xb383d6=this['clone']();
return this['x']=_0xb383d6['x']*Math['cos'](_0x4012f7)-_0xb383d6['y']*Math['sin'](_0x4012f7),this['y']=_0xb383d6['x']*Math['sin'](_0x4012f7)+_0xb383d6['y']*Math['cos'](_0x4012f7),this;

}
},Vector2['negative']=function(_0x4fbc5b){
return new Vector2(-_0x4fbc5b['x'],-_0x4fbc5b['y']);

},Vector2['add']=function(_0x1e9642,_0x6ceb57){
return _0x6ceb57 instanceof Vector2?new Vector2(_0x1e9642['x']+_0x6ceb57['x'],_0x1e9642['y']+_0x6ceb57['y']):new Vector2(_0x1e9642['x']+v,_0x1e9642['y']+v);

},Vector2['subtract']=function(_0x585a33,_0x1ec09d){
return _0x1ec09d instanceof Vector2?new Vector2(_0x585a33['x']-_0x1ec09d['x'],_0x585a33['y']-_0x1ec09d['y']):new Vector2(_0x585a33['x']-v,_0x585a33['y']-v);

},Vector2['multiply']=function(_0x3d79f3,_0x297cc2){
return _0x297cc2 instanceof Vector2?new Vector2(_0x3d79f3['x']*_0x297cc2['x'],_0x3d79f3['y']*_0x297cc2['y']):new Vector2(_0x3d79f3['x']*v,_0x3d79f3['y']*v);

},Vector2['divide']=function(_0x305b27,_0x14952d){
return _0x14952d instanceof Vector2?new Vector2(_0x305b27['x']/_0x14952d['x'],_0x305b27['y']/_0x14952d['y']):new Vector2(_0x305b27['x']/v,_0x305b27['y']/v);

},Vector2['equals']=function(_0x40871c,_0x4f2717){
return _0x40871c['x']==_0x4f2717['x']&&_0x40871c['y']==_0x4f2717['y'];

},Vector2['dot']=function(_0x1097e4,_0x55c66e){
return _0x1097e4['x']*_0x55c66e['x']+_0x1097e4['y']*_0x55c66e['y'];

},Vector2['cross']=function(_0x4736a3,_0x34e19a){
return _0x4736a3['x']*_0x34e19a['y']-_0x4736a3['y']*_0x34e19a['x'];

};

}),ig['baked']=!0x0,ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x2a31b,_0x5ed6c4,_0x3c27fb,_0x4eb6e8){
this['r']=_0x2a31b||0x0,this['g']=_0x5ed6c4||0x0,this['b']=_0x3c27fb||0x0,this['a']=_0x4eb6e8||0x0;

},ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']()),this['g']=Math['round'](0xff*Math['random']()),this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x400a8e=this['r']['toString'](0x10),_0x225596=this['g']['toString'](0x10),_0x213865=this['b']['toString'](0x10);
0x2>_0x400a8e['length'];
)_0x400a8e='0'+_0x400a8e;
for(;
0x2>_0x225596['length'];
)_0x225596='0'+_0x225596;
for(;
0x2>_0x213865['length'];
)_0x213865='0'+_0x213865;
return'#'+_0x400a8e+_0x225596+_0x213865;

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
'name':'louisgeorge','source':'media/fonts/louisgeorge'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5afd78=document['createElement']('style');
_0x5afd78['type']='text/css';
for(var _0x48c38d='',_0x3031cb=0x0;
_0x3031cb<this['fonts']['length'];
_0x3031cb++)var _0x1b10a7=this['fonts'][_0x3031cb],_0x48c38d=_0x48c38d+('@font-face\x20{
font-family:\x20\x27'+_0x1b10a7['name']+'\x27;
src:\x20url(\x27'+_0x1b10a7['source']+'.eot\x27);
src:\x20url(\x27'+_0x1b10a7['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x1b10a7['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x1b10a7['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x1b10a7['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x1b10a7['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5afd78['appendChild'](document['createTextNode'](_0x48c38d)),document['head']['appendChild'](_0x5afd78);

}
},'isValid':function(){
for(var _0x2a5b78=0x0;
_0x2a5b78<this['fonts']['length'];
_0x2a5b78++)if(!this['_isValidName'](this['fonts'][_0x2a5b78]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x72c02){
return-0x1==_0x72c02['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x4fd45e,_0x505ef0){
this['onload']=_0x4fd45e,this['onerror']=_0x505ef0;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0xb8233c=[],_0x4df224=0x0;
_0x4df224<this['fontInfo']['fonts']['length'];
_0x4df224++){
var _0x3d59ac=new FontFaceObserver(this['fontInfo']['fonts'][_0x4df224]['name']);
_0xb8233c['push'](_0x3d59ac['load']());

}Promise['all'](_0xb8233c)['then'](this['onload'])['catch'](this['onerror']);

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
'version':'1.1.1','JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0xa007be,_0x1b9bf1,_0x1fd9ce,_0x1e1895){
if(this['JQUERYAVAILABLE'])_0xa007be['on'](_0x1b9bf1,_0x1fd9ce);
else _0xa007be['addEventListener'](_0x1b9bf1,_0x1fd9ce,_0x1e1895);

},'create':function(_0x5d2eb5){
return this['JQUERYAVAILABLE']?$('<'+_0x5d2eb5+'>'):ig['$new'](_0x5d2eb5);

},'getElementByClass':function(_0x24f7e0){
return this['JQUERYAVAILABLE']?$('.'+_0x24f7e0):document['getElementsByClassName'](_0x24f7e0);

},'getElementById':function(_0x4c998c){
return this['JQUERYAVAILABLE']?0x0<$(_0x4c998c)['length']?$(_0x4c998c):null:ig['$'](_0x4c998c);

},'appendChild':function(_0x3a54f5,_0x193baf){
this['JQUERYAVAILABLE']?_0x3a54f5['append'](_0x193baf):_0x3a54f5['appendChild'](_0x193baf);

},'appendToBody':function(_0x654e00){
this['JQUERYAVAILABLE']?$('body')['append'](_0x654e00):document['body']['appendChild'](_0x654e00);

},'removeChild':function(_0x523ba9,_0x237ee2){
this['JQUERYAVAILABLE']?_0x523ba9['remove'](_0x237ee2):_0x523ba9['removeChild'](_0x237ee2);

},'removeFromBody':function(_0x11daa2){
this['JQUERYAVAILABLE']?$(_0x11daa2)['remove']():document['body']['removeChild'](_0x11daa2);

},'text':function(_0x198123,_0x2e1dda){
this['JQUERYAVAILABLE']?_0x198123['text'](_0x2e1dda):_0x198123['innerText']=_0x2e1dda;

},'val':function(_0xe750aa,_0x3e245d){
this['JQUERYAVAILABLE']?_0xe750aa['val'](_0x3e245d):_0xe750aa['value']=_0x3e245d;

},'getVal':function(_0x20a745){
return this['JQUERYAVAILABLE']?_0x20a745['val']():_0x20a745['value'];

},'getAttr':function(_0x371a74,_0x28966c){
return this['JQUERYAVAILABLE']?_0x371a74['attr'](_0x28966c):_0x371a74['getAttribute'](_0x28966c);

},'getText':function(_0x379d82){
return this['JQUERYAVAILABLE']?_0x379d82['text']():_0x379d82['innerText'];

},'html':function(_0x20968c,_0x359352){
this['JQUERYAVAILABLE']?_0x20968c['html'](_0x359352):_0x20968c['innerHTML']=_0x359352;

},'resize':function(_0x1dc355,_0x196b7f,_0x22c2d1){
if(this['JQUERYAVAILABLE'])_0x1dc355['width'](_0x196b7f['toFixed'](0x2)),_0x1dc355['height'](_0x22c2d1['toFixed'](0x2));
else{
var _0x555d46=_0x1dc355['style']['visibility'];
_0x196b7f='width:'+_0x196b7f['toFixed'](0x2)+'px;
\x20height:'+_0x22c2d1['toFixed'](0x2)+'px;
',this['attr'](_0x1dc355,'style',_0x196b7f),_0x1dc355['style']['visibility']=_0x555d46;

}
},'resizeOffsetLeft':function(_0x226101,_0x279461,_0x583328,_0x39b5e0){
if(this['JQUERYAVAILABLE'])_0x226101['width'](_0x279461['toFixed'](0x2)),_0x226101['height'](_0x583328['toFixed'](0x2)),_0x226101['css']('left',_0x39b5e0);
else{
var _0x238808=_0x226101['style']['visibility'];
_0x279461='width:'+_0x279461['toFixed'](0x2)+'px;
\x20height:'+_0x583328['toFixed'](0x2)+'px;
\x20left:\x20'+_0x39b5e0['toFixed'](0x2)+'px;
',this['attr'](_0x226101,'style',_0x279461),_0x226101['style']['visibility']=_0x238808;

}
},'resizeOffset':function(_0x12c192,_0x5ba95f,_0x4ab82a,_0x505022,_0x3e31f8){
if(this['JQUERYAVAILABLE'])_0x12c192['width'](_0x5ba95f['toFixed'](0x2)),_0x12c192['height'](_0x4ab82a['toFixed'](0x2)),_0x12c192['css']('left',_0x505022),_0x12c192['css']('top',_0x3e31f8);
else{
var _0x78f02c=_0x12c192['style']['visibility'];
_0x5ba95f='width:'+_0x5ba95f['toFixed'](0x2)+'px;
\x20height:'+_0x4ab82a['toFixed'](0x2)+'px;
\x20left:\x20'+_0x505022['toFixed'](0x2)+'px;
\x20top:\x20'+_0x3e31f8['toFixed'](0x2)+'px;
',this['attr'](_0x12c192,'style',_0x5ba95f),_0x12c192['style']['visibility']=_0x78f02c;

}
},'css':function(_0x165f0e,_0x3d5c2f){
if(this['JQUERYAVAILABLE'])_0x165f0e['css'](_0x3d5c2f);
else{
var _0x300824='',_0x14b4af;
for(_0x14b4af in _0x3d5c2f)_0x300824+=_0x14b4af+':'+_0x3d5c2f[_0x14b4af]+';
';
this['attr'](_0x165f0e,'style',_0x300824);

}
},'getOffsets':function(_0x4dc18f){
return this['JQUERYAVAILABLE']?(_0x4dc18f=_0x4dc18f['offset'](),{
'left':_0x4dc18f['left'],'top':_0x4dc18f['top']
}):{
'left':_0x4dc18f['offsetLeft'],'top':_0x4dc18f['offsetTop']
};

},'attr':function(_0x22a0a1,_0x4cd4c2,_0x13fdce){
if('undefined'===typeof _0x13fdce)return this['JQUERYAVAILABLE']?_0x22a0a1['attr'](_0x4cd4c2):_0x22a0a1['getAttribute'](_0x4cd4c2);
this['JQUERYAVAILABLE']?_0x22a0a1['attr'](_0x4cd4c2,_0x13fdce):_0x22a0a1['setAttribute'](_0x4cd4c2,_0x13fdce);

},'show':function(_0x5ecd79){
_0x5ecd79&&'undefined'!==typeof _0x5ecd79&&(this['JQUERYAVAILABLE']?(_0x5ecd79['show'](),_0x5ecd79['css']('visibility','visible')):_0x5ecd79&&(_0x5ecd79['style']?_0x5ecd79['style']['visibility']='visible':_0x5ecd79[0x0]&&(_0x5ecd79[0x0]['style']['visibility']='visible')));

},'hide':function(_0x20ab1e){
_0x20ab1e&&'undefined'!==typeof _0x20ab1e&&(this['JQUERYAVAILABLE']?(_0x20ab1e['hide'](),_0x20ab1e['css']('visibility','hidden')):_0x20ab1e&&(_0x20ab1e['style']?_0x20ab1e['style']['visibility']='hidden':_0x20ab1e[0x0]&&(_0x20ab1e[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x561519){
for(var _0x3486ad=window['location']['search']['substring'](0x1)['split']('&'),_0x54ce2d=0x0;
_0x54ce2d<_0x3486ad['length'];
_0x54ce2d++){
var _0x2c300a=_0x3486ad[_0x54ce2d]['match'](/([^=]+?)=(.+)/);
if(_0x2c300a&&decodeURIComponent(_0x2c300a[0x1])==_0x561519)return decodeURIComponent(_0x2c300a[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x2106c8=this['getQueryVariable']('device');
if(_0x2106c8)switch(_0x2106c8){
case'mobile':console['log']('serving\x20mobile\x20version\x20...'),ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...'),ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x484ea9=this['getQueryVariable']('force-rotate');
if(_0x484ea9)switch(_0x484ea9){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait'),window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal'),window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
},'setZIndex':function(_0x39b1a4,_0x53a263){
this['JQUERYAVAILABLE']?_0x39b1a4['css']('zIndex',_0x53a263):_0x39b1a4&&(_0x39b1a4['style']?_0x39b1a4['style']['zIndex']=_0x53a263:_0x39b1a4[0x0]&&(_0x39b1a4[0x0]['style']['zIndex']=_0x53a263));

}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2bc,0x5dc)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2bc,0x5dc)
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
},'init':function(_0x1c14e2){
this['domHandler']=_0x1c14e2;
if('undefined'===typeof _0x1c14e2)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs'](),this['eventListenerSetup'](),this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x37dbf4=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x37dbf4['x'],this['mobile']['actualSize']['y']/_0x37dbf4['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x30b854=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x30b854=_0x30b854['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile'])),this['mobile']['actualSize']['x']=_0x37dbf4['x']*_0x30b854,this['mobile']['actualSize']['y']=_0x37dbf4['y']*_0x30b854,this['scaleRatioMultiplier']['x']=_0x30b854,this['scaleRatioMultiplier']['y']=_0x30b854;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x37dbf4=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x37dbf4['x'],this['desktop']['actualSize']['y']/_0x37dbf4['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x30b854=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x30b854=_0x30b854['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x37dbf4['x']*_0x30b854,this['desktop']['actualSize']['y']=_0x37dbf4['y']*_0x30b854,this['scaleRatioMultiplier']['x']=_0x30b854,this['scaleRatioMultiplier']['y']=_0x30b854);

},'resizeLayers':function(){
for(var _0xd385d1=0x0;
_0xd385d1<this['coreDivsToResize']['length'];
_0xd385d1++){
var _0x3a813b=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0xd385d1]);
if(ig['ua']['mobile']){
if(this['disableStretchToFitOnMobileFlag']){
var _0x129294=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x47e591=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x129294&&(_0x129294=0x0),0x0>_0x47e591&&(_0x47e591=0x0),ig['domHandler']['resizeOffset'](_0x3a813b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x129294,_0x47e591);
var _0x17ce34=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth']){
if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x3a813b,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x17ce34=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x129294=Math['min'](_0x17ce34['x'],_0x17ce34['y']),_0x17ce34=this['mobile']['actualResolution']['y']*_0x129294,_0x4dde5d=this['mobile']['actualResolution']['x']*_0x129294,_0x129294=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x17ce34/0x2),_0x47e591=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4dde5d/0x2);
0x0>_0x129294&&(_0x129294=0x0),0x0>_0x47e591&&(_0x47e591=0x0),ig['domHandler']['resizeOffset'](_0x3a813b,Math['floor'](_0x17ce34),Math['floor'](_0x4dde5d),_0x129294,_0x47e591);

}
}
}else ig['domHandler']['resize'](_0x3a813b,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));

}else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x3a813b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x129294=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x47e591=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x129294&&(_0x129294=0x0),0x0>_0x47e591&&(_0x47e591=0x0),ig['domHandler']['resizeOffset'](_0x3a813b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x129294,_0x47e591));

}for(var _0x1ce6e3 in this['adsToResize'])_0xd385d1=ig['domHandler']['getElementById']('#'+_0x1ce6e3),_0x3a813b=ig['domHandler']['getElementById']('#'+_0x1ce6e3+'-Box'),_0x17ce34=(window['innerWidth']-this['adsToResize'][_0x1ce6e3]['box-width'])/0x2+'px',_0x129294=(window['innerHeight']-this['adsToResize'][_0x1ce6e3]['box-height'])/0x2+'px',_0xd385d1&&ig['domHandler']['css'](_0xd385d1,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3a813b&&ig['domHandler']['css'](_0x3a813b,{
'left':_0x17ce34,'top':_0x129294
});
_0xd385d1=ig['domHandler']['getElementById']('#canvas'),_0x3a813b=ig['domHandler']['getOffsets'](_0xd385d1),_0xd385d1=_0x3a813b['left'],_0x3a813b=_0x3a813b['top'],_0x17ce34=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1ce6e3 in this['dynamicClickableEntityDivs']){
_0x129294=ig['domHandler']['getElementById']('#'+_0x1ce6e3);
if(ig['ua']['mobile']){
var _0x4dde5d=this['dynamicClickableEntityDivs'][_0x1ce6e3]['entity_pos_x'],_0x232584=this['dynamicClickableEntityDivs'][_0x1ce6e3]['entity_pos_y'],_0x28d940=this['dynamicClickableEntityDivs'][_0x1ce6e3]['width'],_0x47e591=this['dynamicClickableEntityDivs'][_0x1ce6e3]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x4dde5d=Math['floor'](_0xd385d1+_0x4dde5d*this['scaleRatioMultiplier']['x'])+'px',_0x232584=Math['floor'](_0x3a813b+_0x232584*this['scaleRatioMultiplier']['y'])+'px',_0x28d940=Math['floor'](_0x28d940*this['scaleRatioMultiplier']['x'])+'px',_0x47e591=Math['floor'](_0x47e591*this['scaleRatioMultiplier']['y'])+'px'):(_0x4dde5d=Math['floor'](_0x4dde5d*this['sizeRatio']['x'])+'px',_0x232584=Math['floor'](_0x232584*this['sizeRatio']['y'])+'px',_0x28d940=Math['floor'](_0x28d940*this['sizeRatio']['x'])+'px',_0x47e591=Math['floor'](_0x47e591*this['sizeRatio']['y'])+'px');

}else _0x4dde5d=this['dynamicClickableEntityDivs'][_0x1ce6e3]['entity_pos_x'],_0x232584=this['dynamicClickableEntityDivs'][_0x1ce6e3]['entity_pos_y'],_0x28d940=this['dynamicClickableEntityDivs'][_0x1ce6e3]['width'],_0x47e591=this['dynamicClickableEntityDivs'][_0x1ce6e3]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x4dde5d=Math['floor'](_0x4dde5d*this['sizeRatio']['x'])+'px',_0x232584=Math['floor'](_0x232584*this['sizeRatio']['y'])+'px',_0x28d940=Math['floor'](_0x28d940*this['sizeRatio']['x'])+'px',_0x47e591=Math['floor'](_0x47e591*this['sizeRatio']['y'])+'px'):(_0x4dde5d=Math['floor'](_0xd385d1+_0x4dde5d*this['scaleRatioMultiplier']['x'])+'px',_0x232584=Math['floor'](_0x3a813b+_0x232584*this['scaleRatioMultiplier']['y'])+'px',_0x28d940=Math['floor'](_0x28d940*this['scaleRatioMultiplier']['x'])+'px',_0x47e591=Math['floor'](_0x47e591*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x129294,{
'float':'left','position':'absolute','left':_0x4dde5d,'top':_0x232584,'width':_0x28d940,'height':_0x47e591,'z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x1ce6e3]['font-size']&&ig['domHandler']['css'](_0x129294,{
'font-size':this['dynamicClickableEntityDivs'][_0x1ce6e3]['font-size']*_0x17ce34+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs'](),this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x2aa067=!0x1,_0x2aa067=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x47f977=this['domHandler']['getElementById']('#orientate'),_0x36caee=this['domHandler']['getElementById']('#game');
_0x2aa067?(this['domHandler']['show'](_0x47f977),this['domHandler']['hide'](_0x36caee)):(this['domHandler']['show'](_0x36caee),this['domHandler']['hide'](_0x47f977));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x8d590d in this['adsToResize']){
var _0x516e59=ig['domHandler']['getElementById']('#'+_0x8d590d),_0xd40b1=ig['domHandler']['getElementById']('#'+_0x8d590d+'-Box'),_0x42fe99=(window['innerWidth']-this['adsToResize'][_0x8d590d]['box-width'])/0x2+'px',_0x16ac17=(window['innerHeight']-this['adsToResize'][_0x8d590d]['box-height'])/0x2+'px';
_0x516e59&&ig['domHandler']['css'](_0x516e59,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0xd40b1&&ig['domHandler']['css'](_0xd40b1,{
'left':_0x42fe99,'top':_0x16ac17
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x15519b){
return _0x15519b['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x38afc4){
return _0x38afc4['preventDefault'](),!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x392158){
return _0x392158['preventDefault'](),!0x1;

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
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this))),document['addEventListener']('touchmove',function(_0x262ad5){
window['scrollTo'](0x0,0x1),_0x262ad5['preventDefault']();

},{
'passive':!0x1
}),this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x49e480=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x1fee26='ontouchstart'in document['documentElement'];
if(_0x49e480&&_0x1fee26){
var _0x3d1d8d=_0x49e480=!0x1,_0x5bb9b4=0x0,_0x2d2641=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x49e480=!0x0);

}catch(_0x3b8e83){

}try{
if(_0x49e480)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x20da85){

}_0x49e480=document['head']||document['body'],_0x1fee26=document['createElement']('style'),_0x1fee26['type']='text/css',_0x1fee26['styleSheet']?_0x1fee26['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x1fee26['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20')),_0x49e480['appendChild'](_0x1fee26);
try{
addEventListener('test',null,{
get 'passive'(){
_0x3d1d8d=!0x0;

}
});

}catch(_0x131f2e){

}document['addEventListener']('touchstart',function(_0x5fde83){
0x1===_0x5fde83['touches']['length']&&(_0x5bb9b4=_0x5fde83['touches'][0x0]['clientY'],_0x2d2641=0x0===window['pageYOffset']);

},!!_0x3d1d8d&&{
'passive':!0x0
}),document['addEventListener']('touchmove',function(_0x3fef8e){
var _0x45a434;
if(_0x45a434=_0x2d2641){
_0x2d2641=!0x1,_0x45a434=_0x3fef8e['touches'][0x0]['clientY'];
var _0x30ad5e=_0x45a434-_0x5bb9b4;
_0x45a434=(_0x5bb9b4=_0x45a434,0x0<_0x30ad5e);

}if(_0x45a434)return _0x3fef8e['preventDefault']();

},!!_0x3d1d8d&&{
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
},'run':function(_0x3c26c1,_0x11fe53){
if(this['apiAvailable'][_0x3c26c1])this['apiAvailable'][_0x3c26c1](_0x11fe53);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x33ea57){
this['debug']&&console['log']('play\x20sound\x20',_0x33ea57);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x1dbe78){
this['debug']&&console['log']('mute'),'undefined'===typeof _0x1dbe78?this['stayMuteFlag']=!0x0:_0x1dbe78&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0xbbd20f){
this['debug']&&console['log']('unmute'),'undefined'===typeof _0xbbd20f?this['stayMuteFlag']=!0x1:_0xbbd20f&&(this['stayMuteFlag']=!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x30e834,_0x51316f){
this['parent'](_0x30e834,_0x51316f);
for(var _0x34a618 in _0x30e834)this['soundList'][_0x34a618]=_0x34a618,ig['music']['add'](_0x30e834[_0x34a618]['path']+'.*',_0x34a618);
_0x51316f&&_0x51316f['loop']&&(ig['music']['loop']=_0x51316f['loop']);

},'play':function(_0x315ffe){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x315ffe?ig['music']['play'](_0x315ffe):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1,ig['music']['pause']();

},'volume':function(_0x7ab35d){
console['log']('impactmusic:',_0x7ab35d),ig['music']['volume']=0x0>_0x7ab35d?0x0:isNaN(_0x7ab35d)?0x1:0x1<_0x7ab35d?0x1:_0x7ab35d;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3d5956){
this['parent'](_0x3d5956),this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x43fbc0){
this['parent'](_0x43fbc0),this['play']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x40e8a6,_0x290db1){
this['parent'](_0x40e8a6,_0x290db1);
for(var _0x24ff25 in _0x40e8a6){
var _0x117f22=new ig['Sound'](_0x40e8a6[_0x24ff25]['path']+'.*');
this['soundList'][_0x24ff25]=_0x117f22;

}
},'play':function(_0x28a1a1){
this['stayMuteFlag']||('object'===typeof _0x28a1a1?(console['log'](_0x28a1a1+'\x20exists'),_0x28a1a1['play']()):'string'===typeof _0x28a1a1&&this['soundList'][_0x28a1a1]['play']());

},'stop':function(_0x245ada){
this['parent'](_0x245ada),_0x245ada['stop']();

},'volume':function(_0x52c60d){
ig['soundManager']['volume']=0x0>_0x52c60d?0x0:isNaN(_0x52c60d)?0x1:0x1<_0x52c60d?0x1:_0x52c60d;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x45ca9d){
this['parent'](_0x45ca9d),ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x32cf12){
this['parent'](_0x32cf12),ig['Sound']['enabled']=!0x0;

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x4f74a2,_0x365bf7){
this['parent'](_0x4f74a2,_0x365bf7);
for(var _0xa7588c in _0x4f74a2){
var _0x374adc=_0x4f74a2[_0xa7588c]['path'],_0x374adc=new Howl({
'src':[_0x374adc+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x374adc+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0xa7588c]=_0x374adc;

}
},'play':function(_0xeb0b06){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xeb0b06?_0xeb0b06['play']():'string'===typeof _0xeb0b06&&this['soundList'][_0xeb0b06]['play']());

},'stop':function(_0x35b3bd){
this['parent'](_0x35b3bd),'object'===typeof _0x35b3bd?_0x35b3bd['stop']():'string'===typeof _0x35b3bd&&this['soundList'][_0x35b3bd]['stop']();

},'volume':function(_0x5b0443){
for(var _0x274703 in this['soundList']){
if(0x0>_0x5b0443){
this['soundList'][_0x274703]['volume'](0x0);
break;

}isNaN(_0x5b0443)?this['soundList'][_0x274703]['volume'](0x1):0x1<_0x5b0443?this['soundList'][_0x274703]['volume'](0x1):this['soundList'][_0x274703]['volume'](_0x5b0443);

}
},'getVolume':function(){
for(var _0x5921ae in this['soundList'])return this['soundList'][_0x5921ae]['volume']();

},'mute':function(_0x391674){
this['parent'](_0x391674),Howler['mute'](!0x0);

},'unmute':function(_0xc18895){
this['parent'](_0xc18895),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x4e1527,_0x4d174b){
this['parent'](_0x4e1527,_0x4d174b);
for(var _0x1f1fa1 in _0x4e1527){
var _0x395306=_0x4e1527[_0x1f1fa1]['path'],_0x395306=new Howl({
'src':[_0x395306+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x395306+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1f1fa1]=_0x395306;

}
},'play':function(_0x124907){
if(!this['stayMuteFlag']&&!this['bgmPlaying']){
if('object'===typeof _0x124907)this['bgmPlaying']=!0x0,_0x124907['play']();
else{
if('string'===typeof _0x124907)this['bgmPlaying']=!0x0,this['soundList'][_0x124907]['play']();
else for(var _0x5b73c5 in this['soundList']){
this['soundList'][_0x5b73c5]['play'](),this['bgmPlaying']=!0x0;
break;

}
}
}
},'stop':function(_0xd3f0f2){
this['parent'](_0xd3f0f2);
if(this['bgmPlaying']){
for(var _0x326daf in this['soundList'])this['soundList'][_0x326daf]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1831a9){
console['log']('howler',_0x1831a9);
for(var _0x27ad9c in this['soundList']){
if(0x0>_0x1831a9){
this['soundList'][_0x27ad9c]['volume'](0x0);
break;

}isNaN(_0x1831a9)?this['soundList'][_0x27ad9c]['volume'](0x1):0x1<_0x1831a9?this['soundList'][_0x27ad9c]['volume'](0x1):this['soundList'][_0x27ad9c]['volume'](_0x1831a9);

}
},'getVolume':function(){
for(var _0x2d0cc3 in this['soundList'])return this['soundList'][_0x2d0cc3]['volume']();

},'mute':function(_0x3c77ab){
this['parent'](_0x3c77ab),Howler['mute'](!0x0);

},'unmute':function(_0x598c2e){
this['parent'](_0x598c2e),Howler['mute'](!0x1);

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0xfbe488,_0x4f073e){
this['parent'](_0xfbe488,_0x4f073e);
for(var _0x284b2c in _0xfbe488){
this['soundList'][_0x284b2c]=_0x284b2c;
var _0x4450b9=_0xfbe488[_0x284b2c]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x4450b9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4450b9+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0xfbe488[_0x284b2c]['startMp3'],'end':_0xfbe488[_0x284b2c]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1,this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x5c6623){
console['log']('jukebox:',_0x5c6623),0x0>=_0x5c6623?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x5c6623)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x5c6623?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x5c6623);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x208dea){
this['parent'](_0x208dea),this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x151030){
this['parent'](_0x151030),this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

}),ig['baked']=!0x0,ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x449b3f){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x24e7e4){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio']){
if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x99fe23){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x449b3f));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x449b3f,this['initWebAudio'](_0x449b3f));

},'initWebAudio':function(_0x22849b){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock'](),this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'],this['webaudio']['buffer']=null;
var _0x265b0f='start',_0x76b21='stop',_0x5f503c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x5f503c['start']&&(_0x265b0f='noteOn'),this['webaudio']['compatibility']['start']=_0x265b0f,'function'!==typeof _0x5f503c['stop']&&(_0x76b21='noteOff'),this['webaudio']['compatibility']['stop']=_0x76b21;
for(var _0x33ef76 in _0x22849b){
this['soundList'][_0x33ef76]=_0x33ef76;
var _0x76b21=_0x22849b[_0x33ef76]['path'],_0x265b0f=_0x76b21+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x4b0638=_0x76b21+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x4b0638=_0x265b0f):(_0x76b21=navigator['userAgent']['toLowerCase'](),-0x1!=_0x76b21['indexOf']('safari')&&-0x1>=_0x76b21['indexOf']('chrome')&&(_0x4b0638=_0x265b0f),_0x76b21['indexOf']('win64')&&(_0x4b0638=_0x265b0f));
var _0x5e9483=new XMLHttpRequest();
_0x5e9483['open']('GET',_0x4b0638,!0x0),_0x5e9483['responseType']='arraybuffer',_0x5e9483['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5e9483['response'],function(_0x1d8724){
this['webaudio']['buffer']=_0x1d8724,this['webaudio']['source_loop']={

},this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x4b0638+'\x22.');

});

}['bind'](this),_0x5e9483['send']();
if(0x4==_0x5e9483['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x2fd0f6){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x22849b));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x20f0aa=function(){
var _0x31d417=webaudio['context'],_0x4595e2=_0x31d417['createBuffer'](0x1,0x1,0x5622),_0x3f8612=_0x31d417['createBufferSource']();
_0x3f8612['buffer']=_0x4595e2,_0x3f8612['connect'](_0x31d417['destination']),'undefined'===typeof _0x3f8612['start']?_0x3f8612['noteOn'](0x0):_0x3f8612['start'](0x0),setTimeout(function(){
(_0x3f8612['playbackState']===_0x3f8612['PLAYING_STATE']||_0x3f8612['playbackState']===_0x3f8612['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x20f0aa,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x20f0aa,!0x1);

}
},'initHTML5Audio':function(_0x771521){
if(this['useHTML5Audio']&&this['audio']){
var _0x473e21=this['audio'];
this['codecs']={

},this['codecs']={
'mp3':!!_0x473e21['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x473e21['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x473e21['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x473e21['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x473e21['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x473e21['canPlayType']('audio/x-m4a;
')||_0x473e21['canPlayType']('audio/m4a;
')||_0x473e21['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x473e21['canPlayType']('audio/x-mp4;
')||_0x473e21['canPlayType']('audio/mp4;
')||_0x473e21['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x473e21['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
},this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
},this['playDelay']=-0x3c,this['stopDelay']=0x1e,this['is']['chrome']&&(this['playDelay']=-0x19),this['is']['chrome']&&(this['stopDelay']=0x19),this['is']['ff']&&(this['playDelay']=-0x19),this['is']['ff']&&(this['stopDelay']=0x55),this['is']['opera']&&(this['playDelay']=0x5),this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x47f8f0 in _0x771521){
this['soundList'][_0x47f8f0]=_0x47f8f0;
var _0x3f19b2=_0x771521[_0x47f8f0]['path'],_0x473e21=_0x3f19b2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3f19b2=_0x3f19b2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x65ada7=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x65ada7=_0x473e21:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x65ada7=_0x3f19b2);
if(_0x65ada7){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x65ada7=_0x3f19b2):(_0x771521=navigator['userAgent']['toLowerCase'](),-0x1!=_0x771521['indexOf']('safari')&&-0x1>=_0x771521['indexOf']('chrome')&&(_0x65ada7=_0x3f19b2)),this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1),this['audio']['src']=_0x65ada7,this['audio']['_pos']=0x0,this['audio']['preload']='auto',this['audio']['volume']=this['_volume'],this['inactiveAudio']=new Audio(),this['inactiveAudio']['src']=_0x65ada7,this['inactiveAudio']['_pos']=0x0,this['inactiveAudio']['preload']='auto',this['inactiveAudio']['volume']=this['_volume'],this['inactiveAudio']['load']();
var _0x135196=function(){
this['_duration']=this['audio']['duration'],this['_loaded']||(this['_loaded']=!0x0),this['bgmPlaying']?this['play'](null,!0x0):this['stop'](),this['audio']['removeEventListener']('canplaythrough',_0x135196,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x135196,!0x1),this['audio']['load']();
break;

}
}
}
},'play':function(_0x113050,_0x11dc98){
if(this['isSupported']){
if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x11dc98&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close'](),this['webaudio']['context']=new this['AudioContext'](),this['webaudio']['gainNode']=this['webaudio']['context']['createGain'](),this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']),this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x5a22ed='start',_0x415aeb='stop',_0xda5aec=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xda5aec['start']&&(_0x5a22ed='noteOn'),this['webaudio']['compatibility']['start']=_0x5a22ed,'function'!==typeof _0xda5aec['stop']&&(_0x415aeb='noteOff'),this['webaudio']['compatibility']['stop']=_0x415aeb,this['webaudio']['source_loop']={

},this['play'](null,!0x0);

}catch(_0x9553b0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_loop']['loop']=!0x0,this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x113050||isNaN(_0x113050))_0x113050=0x0,this['pausedTime']&&(_0x113050=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x113050,this['webaudio']['buffer']['duration']-_0x113050),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x113050));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x113050);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else{
if(this['audio']){
var _0x3082bd=this['audio'];
if(!this['muteFlag']){
if(this['bgmPlaying']=!0x0,isNaN(_0x113050)&&(_0x113050=0x0,this['pausedTime']&&(_0x113050=this['pausedTime'])),_0x5a22ed=this['_duration']-_0x113050,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0,this['audio']['pause'](),this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x22fb01=this['audio'];
this['audio']=this['inactiveAudio'],this['inactiveAudio']=_0x22fb01;

}this['play']();

}['bind'](this),0x3e8*_0x5a22ed+this['playDelay']),0x4===_0x3082bd['readyState']||!_0x3082bd['readyState']&&navigator['isCocoonJS'])_0x3082bd['readyState']=0x4,_0x3082bd['currentTime']=_0x113050,_0x3082bd['muted']=this['muteFlag']||_0x3082bd['muted'],_0x3082bd['volume']=this['_volume'],setTimeout(function(){
_0x3082bd['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null;
var _0x1ab800=function(){
typeof('function'==this['play'])&&(this['play'](),_0x3082bd['removeEventListener']('canplaythrough',_0x1ab800,!0x1));

}['bind'](this);
_0x3082bd['addEventListener']('canplaythrough',_0x1ab800,!0x1);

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
var _0x323964=this['audio'];
0x4==_0x323964['readyState']&&(this['pausedTime']=_0x323964['currentTime'],_0x323964['currentTime']=0x0,_0x323964['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
}
}
},'volume':function(_0x47563a){
if(isNaN(_0x47563a)||null==_0x47563a)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x47563a,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x491f98){
this['parent'](_0x491f98),!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x4b485b){
this['parent'](_0x4b485b),!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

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
},'button':{
'path':'media/audio/button'
},'correct':{
'path':'media/audio/correct'
},'levelComplete':{
'path':'media/audio/level-complete'
},'tile':{
'path':'media/audio/tile'
},'counting':{
'path':'media/audio/counting'
},'countingShort':{
'path':'media/audio/counting-short'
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

},'muteSFX':function(_0x3d1514){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x3d1514);

},'muteBGM':function(_0x98e2a9){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x98e2a9);

},'unmuteSFX':function(_0x1a1308){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1a1308);

},'unmuteBGM':function(_0xd0b5c6){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xd0b5c6);

},'muteAll':function(_0x543c43){
this['muteSFX'](_0x543c43),this['muteBGM'](_0x543c43);

},'unmuteAll':function(_0x5ae662){
this['unlockWebAudio'](),this['unmuteSFX'](_0x5ae662),this['unmuteBGM'](_0x5ae662);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1),this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']()),this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x2bffce;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x39f210=this['bgmPlayer']['jukeboxPlayer'];
if(_0x39f210){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2bffce=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x4cb120=0.1;
ig['ua']['mobile']&&(_0x4cb120=0.115,ig['ua']['android']&&(_0x4cb120=0.45,_0x2bffce&&(_0x4cb120=0.3))),_0x39f210['settings']['spritemap']['music']&&(_0x2bffce=_0x39f210['settings']['spritemap']['music']['end']-_0x4cb120,_0x39f210['getCurrentTime']()>=_0x2bffce&&(_0x2bffce=_0x39f210['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x39f210['play'](_0x2bffce,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4cb120)):_0x39f210['setCurrentTime'](_0x2bffce)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x2bffce=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x4cb120=0.1,ig['ua']['mobile']&&(_0x4cb120=0.115,ig['ua']['android']&&(_0x4cb120=0.45,_0x2bffce&&(_0x4cb120=0.3))),_0x39f210=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x39f210=0.05),ig['music']['currentTrack']&&(_0x2bffce=ig['music']['currentTrack']['duration']-_0x4cb120,ig['music']['currentTrack']['currentTime']>=_0x2bffce&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x39f210,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4cb120)):ig['music']['currentTrack']['currentTime']=_0x39f210)));

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.1.1','config':{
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
var _0x2cf1af=null;
return this['browserPrefixes']['forEach'](function(_0x2d041e){
if(this['getHiddenPropertyName'](_0x2d041e)in document)return _0x2cf1af=_0x2d041e;

}['bind'](this)),_0x2cf1af;

},'getHiddenPropertyName':function(_0x57031e){
return _0x57031e?_0x57031e+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x14d8a5){
return(_0x14d8a5?_0x14d8a5:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x11c339){
return _0x11c339?_0x11c339+'VisibilityState':'visibilityState';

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

},'focus':function(_0x21461b){
window['focus']&&_0x21461b&&window['focus']();

},'handleDelayedEvent':function(_0x321ae7){
if(!this['hasView']()||'pause'===_0x321ae7['type']||'pageHide'===_0x321ae7['type']||'blur'===_0x321ae7['type']||'focusout'===_0x321ae7['type']){
if('blur'===_0x321ae7['type']||'focusout'===_0x321ae7['type']){
if(_0x321ae7['srcElement']&&('INPUT'===_0x321ae7['srcElement']['tagName']||'TEXTAREA'===_0x321ae7['srcElement']['tagName']))return!0x1;
this['isFocused']=!0x1;

}return this['systemPaused'](_0x321ae7);

}if('focus'===_0x321ae7['type']||'focusin'===_0x321ae7['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x321ae7);

},'startDelayedEventHandler':function(_0x1a01d8){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0xd16657){
this['handleDelayedEvent'](_0xd16657);

}['bind'](this,_0x1a01d8),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1a01d8):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2df73e){
this['handleDelayedEvent'](_0x2df73e);

}['bind'](this,_0x1a01d8),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1a01d8):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x4bb43c){
this['handleDelayedEvent'](_0x4bb43c);

}['bind'](this,_0x1a01d8),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x1a01d8);

},'onChange':function(_0x31532b){
this['startDelayedEventHandler'](_0x31532b);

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

},'isSet':function(_0x39d895){
return null!==this['get'](_0x39d895);

},'initUnset':function(_0x4e4b9c,_0x33b6b7){
null===this['get'](_0x4e4b9c)&&this['set'](_0x4e4b9c,_0x33b6b7);

},'get':function(_0x332123){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x332123));

}catch(_0x3d3e82){
return window['localStorage']['getItem'](_0x332123);

}
},'getInt':function(_0xcf0928){
return~~this['get'](_0xcf0928);

},'getFloat':function(_0x3e2434){
return parseFloat(this['get'](_0x3e2434));

},'getBool':function(_0x1547b0){
return!!this['get'](_0x1547b0);

},'key':function(_0x33ecdc){
return this['isCapable']()?window['localStorage']['key'](_0x33ecdc):null;

},'set':function(_0xa129e3,_0xae9da2){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xa129e3,JSON['stringify'](_0xae9da2));

}catch(_0x322f0d){
console['log'](_0x322f0d);

}
},'setHighest':function(_0x332d7e,_0x390720){
_0x390720>this['getFloat'](_0x332d7e)&&this['set'](_0x332d7e,_0x390720);

},'remove':function(_0x3a6bbb){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x3a6bbb);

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
for(var _0x5f2a66 in this['bindings']){
this[_0x5f2a66]=_0x5f2a66;
for(var _0x2283c8=0x0;
_0x2283c8<this['bindings'][_0x5f2a66]['length'];
_0x2283c8++)ig['input']['bind'](this['bindings'][_0x5f2a66][_0x2283c8],_0x5f2a66);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
var _0x40378d=ig['system']['scale']*((ig['system']['canvas']['offsetWidth']||ig['system']['realWidth'])/ ig['system']['realWidth']);
return this['pos']['set'](ig['input']['mouse']['x']*_0x40378d/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']*_0x40378d/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']),this['pos']['clone']();

}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x13a019 in this['bindings']){
this[_0x13a019]=_0x13a019;
for(var _0x15e4a3=0x0;
_0x15e4a3<this['bindings'][_0x13a019]['length'];
_0x15e4a3++)ig['input']['bind'](this['bindings'][_0x13a019][_0x15e4a3],_0x13a019);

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
var _0x5985df=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x5985df&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']()),this['isSupported']=_0x5985df;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x5a1c9d){
return'object'==typeof _0x5a1c9d?_0x5a1c9d['pressed']:0x1==_0x5a1c9d;

},'buttonDown':function(_0x12ff9e){
if(_0x12ff9e=this['bindings'][_0x12ff9e])this['states'][_0x12ff9e]=!0x0,this['downLocks'][_0x12ff9e]||(this['presses'][_0x12ff9e]=!0x0,this['downLocks'][_0x12ff9e]=!0x0);

},'buttonUp':function(_0x2acacd){
if((_0x2acacd=this['bindings'][_0x2acacd])&&this['downLocks'][_0x2acacd]&&!this['upLocks'][_0x2acacd])this['states'][_0x2acacd]=!0x1,this['releases'][_0x2acacd]=!0x0,this['upLocks'][_0x2acacd]=!0x0;

},'clearPressed':function(){
for(var _0x3b173b in this['releases'])this['states'][_0x3b173b]=!0x1,this['downLocks'][_0x3b173b]=!0x1;
this['releases']={

},this['presses']={

},this['upLocks']={

};

},'bind':function(_0x18e388,_0x93059c){
this['bindings'][_0x18e388]=_0x93059c;

},'unbind':function(_0x584317){
this['releases'][this['bindings'][_0x584317]]=!0x0,this['bindings'][_0x584317]=null;

},'unbindAll':function(){
this['bindings']={

},this['states']={

},this['presses']={

},this['releases']={

},this['downLocks']={

},this['upLocks']={

};

},'state':function(_0x186bcc){
return this['states'][_0x186bcc];

},'pressed':function(_0xc9f6bc){
return this['presses'][_0xc9f6bc];

},'released':function(_0x282685){
return this['releases'][_0x282685];

},'clamp':function(_0x3bf814,_0x5a2801,_0x2e72d3){
return _0x3bf814<_0x5a2801?_0x5a2801:_0x3bf814>_0x2e72d3?_0x2e72d3:_0x3bf814;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0,this['leftStick']['y']=0x0,this['rightStick']['x']=0x0,this['rightStick']['y']=0x0,this['list']=navigator['getGamepads']();
for(var _0x34bd49 in this['bindings']){
for(var _0x8c160c=!0x1,_0x24bb55=0x0;
_0x24bb55<this['list']['length'];
_0x24bb55++){
var _0x410d02=this['list'][_0x24bb55];
if(_0x410d02&&_0x410d02['buttons']&&this['buttonPressed'](_0x410d02['buttons'][_0x34bd49])){
_0x8c160c=!0x0;
break;

}
}_0x8c160c?this['buttonDown'](_0x34bd49):this['buttonUp'](_0x34bd49);

}for(_0x24bb55=0x0;
_0x24bb55<this['list']['length'];
_0x24bb55++)if((_0x410d02=this['list'][_0x24bb55])&&_0x410d02['axes']){
_0x34bd49=_0x410d02['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x8c160c=_0x410d02['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x5d566a=_0x410d02['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x410d02=_0x410d02['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x34bd49)?0x0:_0x34bd49,this['leftStick']['y']+=isNaN(_0x8c160c)?0x0:_0x8c160c,this['rightStick']['x']+=isNaN(_0x5d566a)?0x0:_0x5d566a,this['rightStick']['y']+=isNaN(_0x410d02)?0x0:_0x410d02;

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
for(var _0x5032db in this['bindings'])for(var _0x35d0fb=0x0;
_0x35d0fb<this['bindings'][_0x5032db]['length'];
_0x35d0fb++)ig['gamepadInput']['bind'](this['bindings'][_0x5032db][_0x35d0fb],_0x5032db);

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
for(var _0x34254d=[],_0x4e64bc=0x0;
_0x4e64bc<ig['multitouchInput']['touches']['length'];
_0x4e64bc++){
var _0x42fa29=ig['multitouchInput']['touches'][_0x4e64bc];
_0x34254d['push']({
'x':_0x42fa29['x'],'y':_0x42fa29['y']
});

}return _0x34254d;

}return null;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x4f09a7){
if(ig['ua']['touchDevice']){
var _0x5dd45b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4f7d83=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5dd45b=ig['system']['scale']*(_0x5dd45b/ ig['system']['realWidth']),_0x4f7d83=ig['system']['scale']*(_0x4f7d83/ ig['system']['realHeight']);
if(_0x4f09a7['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4f09a7['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2c9ceb={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2c9ceb=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x53edea=0x0;
_0x53edea<_0x4f09a7['touches']['length'];
_0x53edea++){
var _0x292d2d=_0x4f09a7['touches'][_0x53edea];
_0x292d2d&&this['touches']['push']({
'x':(_0x292d2d['clientX']-_0x2c9ceb['left'])/_0x5dd45b,'y':(_0x292d2d['clientY']-_0x2c9ceb['top'])/_0x4f7d83
});

}
}else this['windowMove'](_0x4f09a7);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x365579){

}
},'touchdown':function(_0x178f96){
var _0x1de12f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x454036=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1de12f=ig['system']['scale']*(_0x1de12f/ ig['system']['realWidth']),_0x454036=ig['system']['scale']*(_0x454036/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x178f96);
else{
if(ig['ua']['touchDevice']&&_0x178f96['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x178f96['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x306486={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x306486=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x765e55=0x0;
_0x765e55<_0x178f96['touches']['length'];
_0x765e55++){
var _0x331271=_0x178f96['touches'][_0x765e55];
_0x331271&&this['touches']['push']({
'x':(_0x331271['clientX']-_0x306486['left'])/_0x1de12f,'y':(_0x331271['clientY']-_0x306486['top'])/_0x454036
});

}
}
}
},'touchup':function(_0xaee517){
var _0x5bbad3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']),_0x5bbad3=ig['system']['scale']*(_0x5bbad3/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0xaee517);
else{
this['lastEventUp']=_0xaee517;
var _0x26e4bc={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x26e4bc=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0xaee517=(_0xaee517['changedTouches'][0x0]['clientX']-_0x26e4bc['left'])/_0x5bbad3;
for(_0x5bbad3=0x0;
_0x5bbad3<this['touches']['length'];
_0x5bbad3++)this['touches'][_0x5bbad3]['x']>=_0xaee517-0x28&&this['touches'][_0x5bbad3]['x']<=_0xaee517+0x28&&this['touches']['splice'](_0x5bbad3,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x210d1a){

}
},'windowKeyDown':function(_0x3ef2e0){
var _0x5b94f8=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3d1f7f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5b94f8=ig['system']['scale']*(_0x5b94f8/ ig['system']['realWidth']),_0x3d1f7f=ig['system']['scale']*(_0x3d1f7f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x26c25a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x26c25a=ig['system']['canvas']['getBoundingClientRect']()),_0x3ef2e0=_0x3ef2e0['changedTouches']?_0x3ef2e0['changedTouches']:[_0x3ef2e0];
for(var _0x4e3382=0x0;
_0x4e3382<_0x3ef2e0['length'];
++_0x4e3382){
for(var _0x331d5a=_0x3ef2e0[_0x4e3382],_0x4c9d58='undefined'!=typeof _0x331d5a['identifier']?_0x331d5a['identifier']:'undefined'!=typeof _0x331d5a['pointerId']?_0x331d5a['pointerId']:0x1,_0x4e529e=(_0x331d5a['clientX']-_0x26c25a['left'])/_0x5b94f8,_0x331d5a=(_0x331d5a['clientY']-_0x26c25a['top'])/_0x3d1f7f,_0x256d66=0x0;
_0x256d66<this['touches']['length'];
++_0x256d66)this['touches'][_0x256d66]['identifier']==_0x4c9d58&&this['touches']['splice'](_0x256d66,0x1);
this['touches']['push']({
'x':_0x4e529e,'y':_0x331d5a,'identifier':_0x4c9d58
});

}for(_0x5b94f8=0x0;
_0x5b94f8<this['touches']['length'];
_0x5b94f8++);

}
},'windowKeyUp':function(_0x241eec){
_0x241eec='undefined'!=typeof _0x241eec['identifier']?_0x241eec['identifier']:'undefined'!=typeof _0x241eec['pointerId']?_0x241eec['pointerId']:0x1;
for(var _0x15848c=0x0;
_0x15848c<this['touches']['length'];
++_0x15848c)this['touches'][_0x15848c]['identifier']==_0x241eec&&this['touches']['splice'](_0x15848c,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x526b5c){

}
},'windowMove':function(_0x19c632){
var _0x155e2f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1d1232=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x155e2f=ig['system']['scale']*(_0x155e2f/ ig['system']['realWidth']),_0x1d1232=ig['system']['scale']*(_0x1d1232/ ig['system']['realHeight']),_0x4640e8={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4640e8=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled']){
for(var _0x35de64='undefined'!=typeof _0x19c632['identifier']?_0x19c632['identifier']:'undefined'!=typeof _0x19c632['pointerId']?_0x19c632['pointerId']:0x1,_0x1523bc=0x0;
_0x1523bc<this['touches']['length'];
++_0x1523bc)if(this['touches'][_0x1523bc]['identifier']==_0x35de64){
var _0x1cf776=(_0x19c632['clientY']-_0x4640e8['top'])/_0x1d1232;
this['touches'][_0x1523bc]['x']=(_0x19c632['clientX']-_0x4640e8['left'])/_0x155e2f,this['touches'][_0x1523bc]['y']=_0x1cf776;

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5df48c){

}
},'clear':function(){
for(var _0x23e5e0=0x0;
_0x23e5e0<this['released']['length'];
++_0x23e5e0)this['released'][_0x23e5e0]&&(this['released']['splice'](_0x23e5e0,0x1),_0x23e5e0--);

},'pollMultitouch':function(_0xf50d59){
!this['multitouchCapable']&&0x1<_0xf50d59&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0x5bb8a8,_0x4c8c4c){
for(var _0x128b69=0x0;
_0x128b69<_0x4c8c4c['length'];
_0x128b69++)for(var _0x6fa6b6=0x0;
_0x6fa6b6<_0x5bb8a8['length'];
_0x6fa6b6++)_0x5bb8a8[_0x6fa6b6]['identifier']===_0x4c8c4c[_0x128b69]['identifier']&&(_0x5bb8a8['splice'](_0x6fa6b6,0x1),_0x6fa6b6--);

},'updateSizeProperties':function(){
var _0x3d79bd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5873b5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x3d79bd/ ig['system']['realWidth']),this['scaleY']=ig['system']['scale']*(_0x5873b5/ ig['system']['realHeight']);

},'upgrade':function(_0x40871a,_0x4d0595,_0x56bb54){
var _0x3ec553={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3ec553=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4a351c=(_0x56bb54['clientX']-_0x3ec553['left'])/this['scaleX'],_0x3ec553=(_0x56bb54['clientY']-_0x3ec553['top'])/this['scaleY'],_0x30afac=0x0;
_0x30afac<_0x40871a['length'];
_0x30afac++)if(void 0x0!==typeof _0x40871a[_0x30afac]['identifier']&&void 0x0!==typeof _0x56bb54['identifier']&&_0x56bb54['identifier']===_0x40871a[_0x30afac]['identifier']){
_0x40871a['splice'](_0x30afac,0x1),_0x4d0595['push']({
'identifier':_0x56bb54['identifier'],'x':_0x4a351c,'y':_0x3ec553
});
break;

}
},'updateArray':function(_0x5c0479,_0x5e28b6){
var _0x496f01={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x496f01=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x56f4e9=(_0x5e28b6['clientX']-_0x496f01['left'])/this['scaleX'],_0x496f01=(_0x5e28b6['clientY']-_0x496f01['top'])/this['scaleY'],_0x26cafd=0x0;
_0x26cafd<_0x5c0479['length'];
_0x26cafd++)if(void 0x0!==typeof _0x5c0479[_0x26cafd]['identifier']&&void 0x0!==typeof _0x5e28b6['identifier']&&_0x5e28b6['identifier']===_0x5c0479[_0x26cafd]['identifier']){
_0x5c0479[_0x26cafd]['x']=_0x56f4e9,_0x5c0479[_0x26cafd]['y']=_0x496f01;
break;

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x312e2c,_0x382e58){
null===this['get'](_0x312e2c)&&this['set'](_0x312e2c,_0x382e58);

},'set':function(_0x3e45ee,_0x30f0c3){
this['tempData'][_0x3e45ee]=JSON['stringify'](_0x30f0c3);

},'setHighest':function(_0x675e3c,_0x2b86bc){
_0x2b86bc>this['getFloat'](_0x675e3c)&&this['set'](_0x675e3c,_0x2b86bc);

},'get':function(_0x507338){
return'undefined'==typeof this['tempData'][_0x507338]?null:JSON['parse'](this['tempData'][_0x507338]);

},'getInt':function(_0x18f893){
return~~this['get'](_0x18f893);

},'getFloat':function(_0x5a551e){
return parseFloat(this['get'](_0x5a551e));

},'getBool':function(_0x31d7da){
return!!this['get'](_0x31d7da);

},'isSet':function(_0x3dd568){
return null!==this['get'](_0x3dd568);

},'remove':function(_0x3fc61a){
delete this['tempData'][_0x3fc61a];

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

}catch(_0x42b08b){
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

},'press':function(_0x48a408){
return ig['input']['pressed'](_0x48a408)||this['gamepad']&&this['gamepad']['press'](_0x48a408)?!0x0:!0x1;

},'held':function(_0x430ad5){
return ig['input']['state'](_0x430ad5)||this['gamepad']&&this['gamepad']['state'](_0x430ad5)?!0x0:!0x1;

},'release':function(_0x11181c){
return ig['input']['released'](_0x11181c)||this['gamepad']&&this['gamepad']['released'](_0x11181c)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x47b0d6,_0x3b1b09,_0x2d6e00,_0x2334bf,_0x4f2f2f){
return _0x47b0d6['x']>_0x3b1b09+_0x2334bf||_0x47b0d6['x']<_0x3b1b09||_0x47b0d6['y']>_0x2d6e00+_0x4f2f2f||_0x47b0d6['y']<_0x2d6e00?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x373599){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x35496c){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x35496c):null;

},'storageGet':function(_0x488380){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0x488380):null;

},'storageSet':function(_0x594389,_0x71c58b){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x594389,_0x71c58b):null;

},'assert':function(_0x220142,_0x2197ea,_0x47406e){
if(_0x2197ea!==_0x47406e)throw'actualValue:'+_0x2197ea+'\x20not\x20equal\x20to\x20testValue:'+_0x47406e+'\x20at\x20'+_0x220142;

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
var _0x2651d1=this['storage']['get'](this['storageName']);
if(null===_0x2651d1||'undefined'===typeof _0x2651d1)_0x2651d1=this['initData']();
for(var _0x461fa3 in _0x2651d1)this['sessionData'][_0x461fa3]=_0x2651d1[_0x461fa3];
this['storage']['set'](this['storageName'],_0x2651d1);

},ig['Game']['prototype']['saveAll']=function(){
var _0x3bc70f=this['storage']['get'](this['storageName']),_0x2b7215;
for(_0x2b7215 in _0x3bc70f)_0x3bc70f[_0x2b7215]=this['sessionData'][_0x2b7215];
this['storage']['set'](this['storageName'],_0x3bc70f);

},ig['Game']['prototype']['load']=function(_0x379b9b){
return this['storage']['get'](this['storageName'])[_0x379b9b];

},ig['Game']['prototype']['save']=function(_0x46bb0f,_0xf6c50b){
var _0x5eab61=this['storage']['get'](this['storageName']);
_0x5eab61[_0x46bb0f]=_0xf6c50b,this['storage']['set'](this['storageName'],_0x5eab61);

};

}),ig['baked']=!0x0,ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/backgrounds/background1.jpg'),'title':new ig['Image']('media/graphics/sprites/game/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/game/timer-bar.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/game/timer-fill.png'),'randomBar':0x0,'init':function(_0x4f62e6,_0x56c3ec){
this['parent'](_0x4f62e6,_0x56c3ec),this['randomBar']=Math['floor'](0x9*Math['random']()),ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['_endParent']=this['parent'],this['_drawStatus']=0x1,_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass']);

}['bind'](this)):(this['_endParent'](),('undefined'===typeof ig['game']||null==ig['game'])&&ig['system']['setGame'](this['gameClass'])),this['draw']();

},'tapToStartDiv':function(_0x69af48){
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

}catch(_0x12f574){
console['log'](_0x12f574);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio'](),this['setAttribute']('style','visibility:\x20hidden;
'),'function'===typeof _0x69af48&&_0x69af48();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'],this['animWidth']=this['customAnim']['width'],this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step'](),this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5,0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop'),0x2>this['drawCheck']&&this['drawCheck']++,ig['system']['context']['fillStyle']='#000',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x3fd39f=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x49f54c;
_0x49f54c=ig['responsive']['width']>ig['responsive']['height']?ig['responsive']['width']/this['bg']['width']:ig['responsive']['height']/this['bg']['height'],ig['responsive']['drawScaledImage'](this['bg'],_0x3fd39f['x'],_0x3fd39f['y'],_0x49f54c,_0x49f54c,0.5,0.5),this['title']['draw'](ig['responsive']['width']/0x2-this['title']['width']/0x2,0.2*ig['responsive']['height']),x=ig['responsive']['width']/0x2,y=0.8*ig['responsive']['height'],this['loadingFrameImage']['draw'](x-this['loadingFrameImage']['width']/0x2,y-this['loadingFrameImage']['height']/0x2),this['loadingBarImage']['draw'](x-this['loadingBarImage']['width']/0x2,y-this['loadingFrameImage']['height']/0x2,0x0,this['loadingBarImage']['height']/0x9*this['randomBar'],this['loadingBarImage']['width']*this['_drawStatus'],this['loadingBarImage']['height']/0x9),this['drawVersion']();

},'drawVersion':function(){
if('undefined'!==typeof _SETTINGS['Versioning']&&null!==_SETTINGS['Versioning']&&_SETTINGS['Versioning']['DrawVersion']){
var _0x18ea40=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0x18ea40['save'](),_0x18ea40['textBaseline']='bottom',_0x18ea40['textAlign']='left',_0x18ea40['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0x18ea40['fillStyle']=fillStyle||'#ffffff',_0x18ea40['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0x18ea40['restore']();

}
}
});

}),ig['baked']=!0x0,ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x48e47a){
for(var _0x20ed10=0x0;
_0x20ed10<this['length'];
++_0x20ed10)if(this[_0x20ed10]===_0x48e47a)return _0x20ed10;
return-0x1;

}),ig['Entity']['prototype']['tweens']=[],ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'],ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x4e0ebd=[],_0x2c91b9=0x0;
_0x2c91b9<this['tweens']['length'];
_0x2c91b9++)this['tweens'][_0x2c91b9]['update'](),this['tweens'][_0x2c91b9]['complete']||_0x4e0ebd['push'](this['tweens'][_0x2c91b9]);
this['tweens']=_0x4e0ebd;

}
},ig['Entity']['prototype']['tween']=function(_0x17ba79,_0x41498f,_0xd45b4){
return _0x17ba79=new ig['Tween'](this,_0x17ba79,_0x41498f,_0xd45b4),this['tweens']['push'](_0x17ba79),_0x17ba79;

},ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x448738=0x0;
_0x448738<this['tweens']['length'];
_0x448738++)this['tweens'][_0x448738]['pause']();

},ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x52d9cc=0x0;
_0x52d9cc<this['tweens']['length'];
_0x52d9cc++)this['tweens'][_0x52d9cc]['resume']();

},ig['Entity']['prototype']['stopTweens']=function(_0x4f6af4){
for(var _0x116fb9=0x0;
_0x116fb9<this['tweens']['length'];
_0x116fb9++)this['tweens'][_0x116fb9]['stop'](_0x4f6af4);

},ig['Tween']=function(_0x10e9f8,_0x15859e,_0x376c5e,_0x3e77e2){
var _0x432d7f={

},_0x2ffda3={

},_0x5e1b94={

},_0xcd8a04=0x0,_0x57524e=!0x1,_0x590973=!0x1,_0x151c1e=!0x1;
this['duration']=_0x376c5e,this['paused']=this['complete']=!0x1,this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'],this['onComplete']=!0x1,this['loop']=this['delay']=0x0,this['loopCount']=-0x1,ig['merge'](this,_0x3e77e2),this['loopNum']=this['loopCount'],this['chain']=function(_0x1fe62c){
_0x151c1e=_0x1fe62c;

},this['initEnd']=function(_0x123725,_0x31c777,_0x551ed4){
if('object'!==typeof _0x31c777[_0x123725])_0x551ed4[_0x123725]=_0x31c777[_0x123725];
else{
for(subprop in _0x31c777[_0x123725])_0x551ed4[_0x123725]||(_0x551ed4[_0x123725]={

}),this['initEnd'](subprop,_0x31c777[_0x123725],_0x551ed4[_0x123725]);

}
},this['initStart']=function(_0x2b1231,_0x4c1bf1,_0x50bb4d,_0x132b08){
if('object'!==typeof _0x50bb4d[_0x2b1231])'undefined'!==typeof _0x4c1bf1[_0x2b1231]&&(_0x132b08[_0x2b1231]=_0x50bb4d[_0x2b1231]);
else{
for(subprop in _0x50bb4d[_0x2b1231])_0x132b08[_0x2b1231]||(_0x132b08[_0x2b1231]={

}),'undefined'!==typeof _0x4c1bf1[_0x2b1231]&&this['initStart'](subprop,_0x4c1bf1[_0x2b1231],_0x50bb4d[_0x2b1231],_0x132b08[_0x2b1231]);

}
},this['start']=function(){
this['paused']=this['complete']=!0x1,this['loopNum']=this['loopCount'],_0xcd8a04=0x0,-0x1==_0x10e9f8['tweens']['indexOf'](this)&&_0x10e9f8['tweens']['push'](this),_0x590973=!0x0,_0x57524e=new ig['Timer']();
for(var _0x2c266f in _0x15859e)this['initEnd'](_0x2c266f,_0x15859e,_0x2ffda3);
for(_0x2c266f in _0x2ffda3)this['initStart'](_0x2c266f,_0x2ffda3,_0x10e9f8,_0x432d7f),this['initDelta'](_0x2c266f,_0x5e1b94,_0x10e9f8,_0x2ffda3);

},this['initDelta']=function(_0x2828d7,_0x308ec1,_0x156f1a,_0x39815a){
if('object'!==typeof _0x39815a[_0x2828d7])_0x308ec1[_0x2828d7]=_0x39815a[_0x2828d7]-_0x156f1a[_0x2828d7];
else{
for(subprop in _0x39815a[_0x2828d7])_0x308ec1[_0x2828d7]||(_0x308ec1[_0x2828d7]={

}),this['initDelta'](subprop,_0x308ec1[_0x2828d7],_0x156f1a[_0x2828d7],_0x39815a[_0x2828d7]);

}
},this['propUpdate']=function(_0x16adcf,_0x48dac2,_0x353e2e,_0x18c576,_0x47c19d){
if('object'!==typeof _0x353e2e[_0x16adcf])_0x48dac2[_0x16adcf]='undefined'!=typeof _0x353e2e[_0x16adcf]?_0x353e2e[_0x16adcf]+_0x18c576[_0x16adcf]*_0x47c19d:_0x48dac2[_0x16adcf];
else{
for(subprop in _0x353e2e[_0x16adcf])this['propUpdate'](subprop,_0x48dac2[_0x16adcf],_0x353e2e[_0x16adcf],_0x18c576[_0x16adcf],_0x47c19d);

}
},this['propSet']=function(_0x4c0e81,_0x50188b,_0x2d3915){
if('object'!==typeof _0x50188b[_0x4c0e81])_0x2d3915[_0x4c0e81]=_0x50188b[_0x4c0e81];
else{
for(subprop in _0x50188b[_0x4c0e81])_0x2d3915[_0x4c0e81]||(_0x2d3915[_0x4c0e81]={

}),this['propSet'](subprop,_0x50188b[_0x4c0e81],_0x2d3915[_0x4c0e81]);

}
},this['update']=function(){
if(!_0x590973)return!0x1;
if(this['delay']){
if(_0x57524e['delta']()<this['delay'])return;
this['delay']=0x0,_0x57524e['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x52eb3c=(_0x57524e['delta']()+_0xcd8a04)/this['duration'],_0x52eb3c=0x1<_0x52eb3c?0x1:_0x52eb3c,_0x5799e9=this['easing'](_0x52eb3c);
for(property in _0x5e1b94)this['propUpdate'](property,_0x10e9f8,_0x432d7f,_0x5e1b94,_0x5799e9);
if(0x1<=_0x52eb3c){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
return _0x151c1e&&_0x151c1e['start'](),!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x432d7f)this['propSet'](property,_0x432d7f,_0x10e9f8);
_0xcd8a04=0x0,_0x57524e['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}else{
if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x52eb3c={

},_0x5799e9={

},ig['merge'](_0x52eb3c,_0x2ffda3),ig['merge'](_0x5799e9,_0x432d7f),ig['merge'](_0x432d7f,_0x52eb3c),ig['merge'](_0x2ffda3,_0x5799e9);
for(property in _0x2ffda3)this['initDelta'](property,_0x5e1b94,_0x10e9f8,_0x2ffda3);
_0xcd8a04=0x0,_0x57524e['reset'](),-0x1!=this['loopNum']&&this['loopNum']--;

}
}
}
},this['pause']=function(){
this['paused']=!0x0,_0x57524e&&_0x57524e['delta']&&(_0xcd8a04+=_0x57524e['delta']());

},this['resume']=function(){
this['paused']=!0x1,_0x57524e&&_0x57524e['reset']&&_0x57524e['reset']();

},this['stop']=function(_0x2e3256){
_0x2e3256&&(this['loop']=this['complete']=this['paused']=!0x1,_0xcd8a04+=_0x376c5e,this['update']()),this['complete']=!0x0;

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
},ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x1f81a9){
return _0x1f81a9;

},ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x5628e8){
return _0x5628e8*_0x5628e8;

},ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x2e79c9){
return-_0x2e79c9*(_0x2e79c9-0x2);

},ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x552373){
return 0x1>(_0x552373*=0x2)?0.5*_0x552373*_0x552373:-0.5*(--_0x552373*(_0x552373-0x2)-0x1);

},ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x3d91a6){
return _0x3d91a6*_0x3d91a6*_0x3d91a6;

},ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x72dfbb){
return--_0x72dfbb*_0x72dfbb*_0x72dfbb+0x1;

},ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x259531){
return 0x1>(_0x259531*=0x2)?0.5*_0x259531*_0x259531*_0x259531:0.5*((_0x259531-=0x2)*_0x259531*_0x259531+0x2);

},ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x5ab0a4){
return _0x5ab0a4*_0x5ab0a4*_0x5ab0a4*_0x5ab0a4;

},ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x393f78){
return-(--_0x393f78*_0x393f78*_0x393f78*_0x393f78-0x1);

},ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x1ced76){
return 0x1>(_0x1ced76*=0x2)?0.5*_0x1ced76*_0x1ced76*_0x1ced76*_0x1ced76:-0.5*((_0x1ced76-=0x2)*_0x1ced76*_0x1ced76*_0x1ced76-0x2);

},ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x215d1e){
return _0x215d1e*_0x215d1e*_0x215d1e*_0x215d1e*_0x215d1e;

},ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x11fb3a){
return(_0x11fb3a-=0x1)*_0x11fb3a*_0x11fb3a*_0x11fb3a*_0x11fb3a+0x1;

},ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0xfd4796){
return 0x1>(_0xfd4796*=0x2)?0.5*_0xfd4796*_0xfd4796*_0xfd4796*_0xfd4796*_0xfd4796:0.5*((_0xfd4796-=0x2)*_0xfd4796*_0xfd4796*_0xfd4796*_0xfd4796+0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x1e435a){
return-Math['cos'](_0x1e435a*Math['PI']/0x2)+0x1;

},ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x5b6883){
return Math['sin'](_0x5b6883*Math['PI']/0x2);

},ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5ccfee){
return-0.5*(Math['cos'](Math['PI']*_0x5ccfee)-0x1);

},ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x9c977c){
return 0x0==_0x9c977c?0x0:Math['pow'](0x2,0xa*(_0x9c977c-0x1));

},ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x3248c7){
return 0x1==_0x3248c7?0x1:-Math['pow'](0x2,-0xa*_0x3248c7)+0x1;

},ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x31076a){
return 0x0==_0x31076a?0x0:0x1==_0x31076a?0x1:0x1>(_0x31076a*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x31076a-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x31076a-0x1))+0x2);

},ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3d415b){
return-(Math['sqrt'](0x1-_0x3d415b*_0x3d415b)-0x1);

},ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3f3eb5){
return Math['sqrt'](0x1- --_0x3f3eb5*_0x3f3eb5);

},ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x191e6b){
return 0x1>(_0x191e6b/=0.5)?-0.5*(Math['sqrt'](0x1-_0x191e6b*_0x191e6b)-0x1):0.5*(Math['sqrt'](0x1-(_0x191e6b-=0x2)*_0x191e6b)+0x1);

},ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x66734f){
var _0x2f6f56,_0x3c80d2=0.1,_0xfb922d=0.4;
if(0x0==_0x66734f)return 0x0;
if(0x1==_0x66734f)return 0x1;
return _0xfb922d||(_0xfb922d=0.3),!_0x3c80d2||0x1>_0x3c80d2?(_0x3c80d2=0x1,_0x2f6f56=_0xfb922d/0x4):_0x2f6f56=_0xfb922d/(0x2*Math['PI'])*Math['asin'](0x1/_0x3c80d2),-(_0x3c80d2*Math['pow'](0x2,0xa*(_0x66734f-=0x1))*Math['sin'](0x2*(_0x66734f-_0x2f6f56)*Math['PI']/_0xfb922d));

},ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x33aa3e){
var _0x2d250d,_0x2ef7ef=0.1,_0x198deb=0.4;
if(0x0==_0x33aa3e)return 0x0;
if(0x1==_0x33aa3e)return 0x1;
return _0x198deb||(_0x198deb=0.3),!_0x2ef7ef||0x1>_0x2ef7ef?(_0x2ef7ef=0x1,_0x2d250d=_0x198deb/0x4):_0x2d250d=_0x198deb/(0x2*Math['PI'])*Math['asin'](0x1/_0x2ef7ef),_0x2ef7ef*Math['pow'](0x2,-0xa*_0x33aa3e)*Math['sin'](0x2*(_0x33aa3e-_0x2d250d)*Math['PI']/_0x198deb)+0x1;

},ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x183a05){
var _0x66b02b,_0x4462d8=0.1,_0x196ad4=0.4;
if(0x0==_0x183a05)return 0x0;
if(0x1==_0x183a05)return 0x1;
return _0x196ad4||(_0x196ad4=0.3),!_0x4462d8||0x1>_0x4462d8?(_0x4462d8=0x1,_0x66b02b=_0x196ad4/0x4):_0x66b02b=_0x196ad4/(0x2*Math['PI'])*Math['asin'](0x1/_0x4462d8),0x1>(_0x183a05*=0x2)?-0.5*_0x4462d8*Math['pow'](0x2,0xa*(_0x183a05-=0x1))*Math['sin'](0x2*(_0x183a05-_0x66b02b)*Math['PI']/_0x196ad4):0.5*_0x4462d8*Math['pow'](0x2,-0xa*(_0x183a05-=0x1))*Math['sin'](0x2*(_0x183a05-_0x66b02b)*Math['PI']/_0x196ad4)+0x1;

},ig['Tween']['Easing']['Back']['EaseIn']=function(_0x55297e){
return _0x55297e*_0x55297e*(2.70158*_0x55297e-1.70158);

},ig['Tween']['Easing']['Back']['EaseOut']=function(_0xfe36b3){
return(_0xfe36b3-=0x1)*_0xfe36b3*(2.70158*_0xfe36b3+1.70158)+0x1;

},ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x538954){
return 0x1>(_0x538954*=0x2)?0.5*_0x538954*_0x538954*(3.5949095*_0x538954-2.5949095):0.5*((_0x538954-=0x2)*_0x538954*(3.5949095*_0x538954+2.5949095)+0x2);

},ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x3336e5){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x3336e5);

},ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4a5e46){
return(_0x4a5e46/=0x1)<0x1/2.75?7.5625*_0x4a5e46*_0x4a5e46:_0x4a5e46<0x2/2.75?7.5625*(_0x4a5e46-=1.5/2.75)*_0x4a5e46+0.75:_0x4a5e46<2.5/2.75?7.5625*(_0x4a5e46-=2.25/2.75)*_0x4a5e46+0.9375:7.5625*(_0x4a5e46-=2.625/2.75)*_0x4a5e46+0.984375;

},ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2d0c6d){
return 0.5>_0x2d0c6d?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2d0c6d):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2d0c6d-0x1)+0.5;

},ig['Tween']['Interpolation']={
'Linear':function(_0x461261,_0x8fd008){
var _0xebdbeb=_0x461261['length']-0x1,_0x25c3b2=_0xebdbeb*_0x8fd008,_0x4fa834=Math['floor'](_0x25c3b2),_0x504ffe=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x8fd008?_0x504ffe(_0x461261[0x0],_0x461261[0x1],_0x25c3b2):0x1<_0x8fd008?_0x504ffe(_0x461261[_0xebdbeb],_0x461261[_0xebdbeb-0x1],_0xebdbeb-_0x25c3b2):_0x504ffe(_0x461261[_0x4fa834],_0x461261[_0x4fa834+0x1>_0xebdbeb?_0xebdbeb:_0x4fa834+0x1],_0x25c3b2-_0x4fa834);

}
};

}),ig['baked']=!0x0,ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x43332c){
this['standing']=!0x1,_0x43332c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0)),_0x43332c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x43332c['collision']['slope']){
var _0x3b71b1=_0x43332c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x54b970=this['vel']['x']*_0x3b71b1['nx']+this['vel']['y']*_0x3b71b1['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3b71b1['nx']*_0x54b970)*this['bounciness'],this['vel']['y']=(this['vel']['y']-0x2*_0x3b71b1['ny']*_0x54b970)*this['bounciness'];

}else _0x54b970=(this['vel']['x']*_0x3b71b1['x']+this['vel']['y']*_0x3b71b1['y'])/(_0x3b71b1['x']*_0x3b71b1['x']+_0x3b71b1['y']*_0x3b71b1['y']),this['vel']['x']=_0x3b71b1['x']*_0x54b970,this['vel']['y']=_0x3b71b1['y']*_0x54b970,_0x3b71b1=Math['atan2'](_0x3b71b1['x'],_0x3b71b1['y']),_0x3b71b1>this['slopeStanding']['min']&&_0x3b71b1<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x43332c['pos']['x'],this['pos']['y']=_0x43332c['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x19cbe5){
for(var _0x210174=0x0;
_0x210174<this['length'];
++_0x210174)if(this[_0x210174]===_0x19cbe5)return _0x210174;
return-0x1;

}),ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x5d7a2e){
this['_tweens']['push'](_0x5d7a2e);

},'remove':function(_0x5a4fec){
_0x5a4fec=this['_tweens']['indexOf'](_0x5a4fec),-0x1!==_0x5a4fec&&this['_tweens']['splice'](_0x5a4fec,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x3cd607=0x0,_0x2cdd1b=null;
_0x3cd607<this['_tweens']['length'];
)_0x2cdd1b=this['_tweens'][_0x3cd607],_0x2cdd1b['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x2cdd1b),_0x2cdd1b['pause']()),_0x3cd607++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x454721=0x0;
_0x454721<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x454721]['resume'](),_0x454721++;
return this['_systemPausedTweens']=[],!0x0;

},'update':function(_0x228329,_0x2f7d2b){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x5c176f=0x0;
for(_0x228329=void 0x0!==_0x228329?_0x228329:ig['game']['tweens']['now']();
_0x5c176f<this['_tweens']['length'];
)this['_tweens'][_0x5c176f]['update'](_0x228329)||_0x2f7d2b?_0x5c176f++:this['_tweens']['splice'](_0x5c176f,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
}),ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x1be4f8){
this['_object']=_0x1be4f8;

},'to':function(_0x1fa843,_0xbeb10){
return this['_valuesEnd']=_0x1fa843,void 0x0!==_0xbeb10&&(this['_duration']=_0xbeb10),this;

},'start':function(_0x179a55){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,this['_onStartCallbackFired']=!0x1,this['_startTime']=void 0x0!==_0x179a55?_0x179a55:ig['game']['tweens']['now'](),this['_startTime']+=this['_delayTime'];
for(var _0x15c698 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x15c698]instanceof Array){
if(0x0===this['_valuesEnd'][_0x15c698]['length'])continue;
this['_valuesEnd'][_0x15c698]=[this['_object'][_0x15c698]]['concat'](this['_valuesEnd'][_0x15c698]);

}void 0x0!==this['_object'][_0x15c698]&&(this['_valuesStart'][_0x15c698]=this['_object'][_0x15c698],!0x1===this['_valuesStart'][_0x15c698]instanceof Array&&(this['_valuesStart'][_0x15c698]*=0x1),this['_valuesStartRepeat'][_0x15c698]=this['_valuesStart'][_0x15c698]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']),this['stopChainedTweens'](),this;

},'pause':function(){
if(!this['_isPlaying'])return this;
return ig['game']['tweens']['remove'](this),this['_isPlaying']=!0x1,this['_pauseTime']=ig['game']['tweens']['now'](),null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']),this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x1cfad7=ig['game']['tweens']['now']()-this['_pauseTime'];
return this['_startTime']+=_0x1cfad7,ig['game']['tweens']['add'](this),this['_isPlaying']=!0x0,null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']),this['_pauseTime']=null,this;

},'end':function(){
return this['update'](this['_startTime']+this['_duration']),this;

},'stopChainedTweens':function(){
for(var _0x1aec6f=0x0,_0x2a82be=this['_chainedTweens']['length'];
_0x1aec6f<_0x2a82be;
_0x1aec6f++)this['_chainedTweens'][_0x1aec6f]['stop']();

},'delay':function(_0x56a456){
return this['_delayTime']=_0x56a456,this;

},'repeat':function(_0x11a716){
return this['_repeat']=_0x11a716,this;

},'repeatDelay':function(_0x421e32){
return this['_repeatDelayTime']=_0x421e32,this;

},'yoyo':function(_0x32d412){
return this['_yoyo']=_0x32d412,this;

},'easing':function(_0x40128b){
return this['_easingFunction']=_0x40128b,this;

},'interpolation':function(_0x532e18){
return this['_interpolationFunction']=_0x532e18,this;

},'chain':function(){
return this['_chainedTweens']=arguments,this;

},'onStart':function(_0x166bac){
return this['_onStartCallback']=_0x166bac,this;

},'onUpdate':function(_0x2f0c6d){
return this['_onUpdateCallback']=_0x2f0c6d,this;

},'onComplete':function(_0x141572){
return this['_onCompleteCallback']=_0x141572,this;

},'onStop':function(_0x31e8a6){
return this['_onStopCallback']=_0x31e8a6,this;

},'onPause':function(_0x3d4b6a){
return this['_onPauseCallback']=_0x3d4b6a,this;

},'onResume':function(_0x56d8ca){
return this['_onResumeCallback']=_0x56d8ca,this;

},'update':function(_0x1f6734){
var _0x26b5b3,_0x5067e9,_0x1c8688;
if(_0x1f6734<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0),_0x5067e9=(_0x1f6734-this['_startTime'])/this['_duration'],this['_currentElapsed']=_0x5067e9=0x1<_0x5067e9?0x1:_0x5067e9,_0x1c8688=this['_easingFunction'](_0x5067e9);
for(_0x26b5b3 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x26b5b3]){
var _0x1166fb=this['_valuesStart'][_0x26b5b3]||0x0,_0xecae2=this['_valuesEnd'][_0x26b5b3];
_0xecae2 instanceof Array?this['_object'][_0x26b5b3]=this['_interpolationFunction'](_0xecae2,_0x1c8688):('string'===typeof _0xecae2&&(_0xecae2='+'===_0xecae2['charAt'](0x0)||'-'===_0xecae2['charAt'](0x0)?_0x1166fb+parseFloat(_0xecae2):parseFloat(_0xecae2)),'number'===typeof _0xecae2&&(this['_object'][_0x26b5b3]=_0x1166fb+(_0xecae2-_0x1166fb)*_0x1c8688));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x1c8688);
if(0x1===_0x5067e9){
if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x26b5b3 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x26b5b3]&&(this['_valuesStartRepeat'][_0x26b5b3]=_valuesStartRepeat[_0x26b5b3]+parseFloat(_valuesEnd[_0x26b5b3])),this['_yoyo']&&(_0x5067e9=this['_valuesStartRepeat'][_0x26b5b3],this['_valuesStartRepeat'][_0x26b5b3]=this['_valuesEnd'][_0x26b5b3],this['_valuesEnd'][_0x26b5b3]=_0x5067e9),this['_valuesStart'][_0x26b5b3]=this['_valuesStartRepeat'][_0x26b5b3];
this['_yoyo']&&(this['_reversed']=!this['_reversed']),this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x1f6734+this['_repeatDelayTime']:_0x1f6734+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']),_0x1f6734=0x0;
for(_0x26b5b3=this['_chainedTweens']['length'];
_0x1f6734<_0x26b5b3;
_0x1f6734++)this['_chainedTweens'][_0x1f6734]['start'](this['_startTime']+this['_duration']);
return!0x1;

}
}return!0x0;

}
});
var _0x3a32e5=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x39500d,_0x475092){
var _0x3042f6=_0x39500d['length']-0x1,_0x3a0359=_0x3042f6*_0x475092,_0xc49dc1=Math['floor'](_0x3a0359),_0x43f14b=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x475092?_0x43f14b(_0x39500d[0x0],_0x39500d[0x1],_0x3a0359):0x1<_0x475092?_0x43f14b(_0x39500d[_0x3042f6],_0x39500d[_0x3042f6-0x1],_0x3042f6-_0x3a0359):_0x43f14b(_0x39500d[_0xc49dc1],_0x39500d[_0xc49dc1+0x1>_0x3042f6?_0x3042f6:_0xc49dc1+0x1],_0x3a0359-_0xc49dc1);

},'Bezier':function(_0x4f4cec,_0x152ab2){
for(var _0x337d89=0x0,_0x209934=_0x4f4cec['length']-0x1,_0x23556c=Math['pow'],_0x488819=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x3d916c=0x0;
_0x3d916c<=_0x209934;
_0x3d916c++)_0x337d89+=_0x23556c(0x1-_0x152ab2,_0x209934-_0x3d916c)*_0x23556c(_0x152ab2,_0x3d916c)*_0x4f4cec[_0x3d916c]*_0x488819(_0x209934,_0x3d916c);
return _0x337d89;

},'CatmullRom':function(_0x18d9c0,_0x379ca1){
var _0x2a7981=_0x18d9c0['length']-0x1,_0x5c5f08=_0x2a7981*_0x379ca1,_0x29e07a=Math['floor'](_0x5c5f08),_0x4a1073=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x18d9c0[0x0]===_0x18d9c0[_0x2a7981]?(0x0>_0x379ca1&&(_0x29e07a=Math['floor'](_0x5c5f08=_0x2a7981*(0x1+_0x379ca1))),_0x4a1073(_0x18d9c0[(_0x29e07a-0x1+_0x2a7981)%_0x2a7981],_0x18d9c0[_0x29e07a],_0x18d9c0[(_0x29e07a+0x1)%_0x2a7981],_0x18d9c0[(_0x29e07a+0x2)%_0x2a7981],_0x5c5f08-_0x29e07a)):0x0>_0x379ca1?_0x18d9c0[0x0]-(_0x4a1073(_0x18d9c0[0x0],_0x18d9c0[0x0],_0x18d9c0[0x1],_0x18d9c0[0x1],-_0x5c5f08)-_0x18d9c0[0x0]):0x1<_0x379ca1?_0x18d9c0[_0x2a7981]-(_0x4a1073(_0x18d9c0[_0x2a7981],_0x18d9c0[_0x2a7981],_0x18d9c0[_0x2a7981-0x1],_0x18d9c0[_0x2a7981-0x1],_0x5c5f08-_0x2a7981)-_0x18d9c0[_0x2a7981]):_0x4a1073(_0x18d9c0[_0x29e07a?_0x29e07a-0x1:0x0],_0x18d9c0[_0x29e07a],_0x18d9c0[_0x2a7981<_0x29e07a+0x1?_0x2a7981:_0x29e07a+0x1],_0x18d9c0[_0x2a7981<_0x29e07a+0x2?_0x2a7981:_0x29e07a+0x2],_0x5c5f08-_0x29e07a);

},'Utils':{
'Linear':function(_0x5cc4e3,_0x9ed5de,_0x562d6e){
return(_0x9ed5de-_0x5cc4e3)*_0x562d6e+_0x5cc4e3;

},'Bernstein':function(_0x56fc13,_0x2b3f2a){
var _0x526d73=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x526d73(_0x56fc13)/_0x526d73(_0x2b3f2a)/_0x526d73(_0x56fc13-_0x2b3f2a);

},'Factorial':function(_0x4b2583){
var _0x546760=0x1;
if(_0x3a32e5[_0x4b2583])return _0x3a32e5[_0x4b2583];
for(var _0x37a64f=_0x4b2583;
0x1<_0x37a64f;
_0x37a64f--)_0x546760*=_0x37a64f;
return _0x3a32e5[_0x4b2583]=_0x546760;

},'CatmullRom':function(_0x475151,_0x39f077,_0x55e6c7,_0x3a76cb,_0x12998a){
_0x475151=0.5*(_0x55e6c7-_0x475151),_0x3a76cb=0.5*(_0x3a76cb-_0x39f077);
var _0x17b4fc=_0x12998a*_0x12998a;
return(0x2*_0x39f077-0x2*_0x55e6c7+_0x475151+_0x3a76cb)*_0x12998a*_0x17b4fc+(-0x3*_0x39f077+0x3*_0x55e6c7-0x2*_0x475151-_0x3a76cb)*_0x17b4fc+_0x475151*_0x12998a+_0x39f077;

}
}
};

}),ig['baked']=!0x0,ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x39fc1f=getQueryVariable('webview');
if(_0x39fc1f)switch(_0x39fc1f){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x39fc1f=getQueryVariable('debug'))switch(_0x39fc1f){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

}),ig['baked']=!0x0,ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0x23973a,_0xc09161){
this['game']=_0x23973a,this['levels']=[],this['currentLevel']=0x0,this['append'](_0xc09161);

},'loadLevel':function(_0x591c38){
for(var _0x520796 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1b8863=ig['domHandler']['getElementById']('#'+_0x520796);
ig['domHandler']['hide'](_0x1b8863);

}return this['currentLevel']=_0x591c38,this['game']['loadLevel'](this['levels'][_0x591c38]),!0x0;

},'loadLevelWithoutEntities':function(_0x3eef79){
return this['currentLevel']=_0x3eef79,this['game']['loadLevelWithoutEntities'](this['levels'][_0x3eef79]),!0x0;

},'append':function(_0x5df83c){
return newLevels=[],'object'===typeof _0x5df83c?(_0x5df83c['constructor']===[]['constructor']?newLevels=_0x5df83c:newLevels[0x0]=_0x5df83c,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x16d048){
var _0x5f01b3=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x16d048&&(_0x5f01b3=i);
return 0x0<=_0x5f01b3?this['loadLevel'](_0x5f01b3):!0x1;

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

},'isSet':function(_0x12b472){
return null!==this['get'](_0x12b472);

},'initUnset':function(_0x291a7f,_0x3526f9){
null===this['get'](_0x291a7f)&&this['set'](_0x291a7f,_0x3526f9);

},'get':function(_0x33178e){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x33178e));

}catch(_0x5f11c6){
return window['localStorage']['getItem'](_0x33178e);

}
},'getInt':function(_0x22e7c8){
return~~this['get'](_0x22e7c8);

},'getFloat':function(_0x4f4a2f){
return parseFloat(this['get'](_0x4f4a2f));

},'getBool':function(_0x2113d1){
return!!this['get'](_0x2113d1);

},'key':function(_0x1f170a){
return this['isCapable']()?window['localStorage']['key'](_0x1f170a):null;

},'set':function(_0x2ec070,_0x154ebd){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x2ec070,JSON['stringify'](_0x154ebd));

}catch(_0x414ba5){
console['log'](_0x414ba5);

}
},'setHighest':function(_0x2713bd,_0x57bc70){
_0x57bc70>this['getFloat'](_0x2713bd)&&this['set'](_0x2713bd,_0x57bc70);

},'remove':function(_0x1747a9){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x1747a9);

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

}catch(_0x5dac8f){

}
},'requestFullscreen':function(){
var _0x10c1f6=document['documentElement'];
_0x10c1f6['requestFullscreen']?_0x10c1f6['requestFullscreen']():_0x10c1f6['webkitRequestFullscreen']?_0x10c1f6['webkitRequestFullscreen']():_0x10c1f6['mozRequestFullScreen']?_0x10c1f6['mozRequestFullScreen']():_0x10c1f6['msRequestFullscreen']?_0x10c1f6['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
},ig['Director']['inject']({
'loadLevel':function(_0x2428d6){
var _0x2706e0=ig['Fullscreen']['divs'],_0xb94a62;
for(_0xb94a62 in _0x2706e0)_0x2706e0=ig['domHandler']['getElementById']('#'+_0xb94a62),ig['domHandler']['hide'](_0x2706e0);
return this['parent'](_0x2428d6);

}
}),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x585a51=ig['Fullscreen']['divs'],_0x58f558;
for(_0x58f558 in _0x585a51){
var _0x304e78=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x104fd6=ig['domHandler']['getElementById']('#'+_0x58f558),_0x4c0dae=_0x585a51[_0x58f558]['entity_pos_x'],_0x318073=_0x585a51[_0x58f558]['entity_pos_y'],_0x17f77b=_0x585a51[_0x58f558]['width'],_0x5b1f2f=_0x585a51[_0x58f558]['height'],_0x49f632=ig['domHandler']['getElementById']('#canvas'),_0x44e78f=ig['domHandler']['getOffsets'](_0x49f632);
ig['ua']['mobile']?(_0x49f632=_0x44e78f['left'],_0x44e78f=_0x44e78f['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x4c0dae=Math['floor'](_0x49f632+_0x4c0dae*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x318073=Math['floor'](_0x44e78f+_0x318073*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x17f77b=Math['floor'](_0x17f77b*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5b1f2f=Math['floor'](_0x5b1f2f*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x4c0dae=Math['floor'](_0x4c0dae*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x318073=Math['floor'](_0x318073*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x17f77b=Math['floor'](_0x17f77b*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5b1f2f=Math['floor'](_0x5b1f2f*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x49f632=_0x44e78f['left'],_0x44e78f=_0x44e78f['top'],_0x4c0dae=Math['floor'](_0x49f632+_0x4c0dae*_0x304e78)+'px',_0x318073=Math['floor'](_0x44e78f+_0x318073*_0x304e78)+'px',_0x17f77b=Math['floor'](_0x17f77b*_0x304e78)+'px',_0x5b1f2f=Math['floor'](_0x5b1f2f*_0x304e78)+'px'),ig['domHandler']['css'](_0x104fd6,{
'float':'left','position':'absolute','left':_0x4c0dae,'top':_0x318073,'width':_0x17f77b,'height':_0x5b1f2f,'z-index':0x3
}),_0x585a51[_0x58f558]['font-size']&&ig['domHandler']['css'](_0x104fd6,{
'font-size':_0x585a51[_0x58f558]['font-size']*_0x304e78+'px'
});

}
}
}),ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2f2717,_0x3e7913,_0x59167e){
this['parent'](_0x2f2717,_0x3e7913,_0x59167e),ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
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
var _0x553988=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x553988?(ig['domHandler']['show'](_0x553988),ig['domHandler']['attr'](_0x553988,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x39f69f,_0x2b5611){
_0x39f69f=this['pos']['x'],_0x2b5611=this['pos']['y'],this['isReady']&&!(this['prevPos']['x']===_0x39f69f&&this['prevPos']['y']===_0x2b5611)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x39f69f,this['prevPos']['y']=_0x2b5611);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x149d71=this['identifier'],_0x4085d8=this['invisImagePath'],_0x486b17=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x486b17,'id',_0x149d71),ig['domHandler']['attr'](_0x486b17,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x1ae0c2=ig['domHandler']['create']('a'),_0x34e92d=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x34e92d,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x34e92d,'src',_0x4085d8),_0x4085d8=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x57dbca=ig['domHandler']['getElementById']('#canvas'),_0x57dbca=ig['domHandler']['getOffsets'](_0x57dbca),_0x475920=_0x57dbca['left'],_0x3d8b5e=_0x57dbca['top'];
console['log'](_0x57dbca['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x57dbca=Math['floor'](_0x475920+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3d8b5e=Math['floor'](_0x3d8b5e+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x475920=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4085d8=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x57dbca=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3d8b5e=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x475920=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4085d8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x57dbca=ig['domHandler']['getElementById']('#canvas'),_0x57dbca=ig['domHandler']['getOffsets'](_0x57dbca),_0x475920=_0x57dbca['left'],_0x3d8b5e=_0x57dbca['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x57dbca=Math['floor'](_0x475920+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3d8b5e=Math['floor'](_0x3d8b5e+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x475920=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4085d8=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x57dbca=Math['floor'](_0x475920+this['pos']['x']*_0x4085d8)+'px',_0x3d8b5e=Math['floor'](_0x3d8b5e+this['pos']['y']*_0x4085d8)+'px',_0x475920=Math['floor'](this['size']['x']*_0x4085d8)+'px',_0x4085d8=Math['floor'](this['size']['y']*_0x4085d8)+'px');
ig['domHandler']['css'](_0x486b17,{
'float':'left','position':'absolute','left':_0x57dbca,'top':_0x3d8b5e,'width':_0x475920,'height':_0x4085d8,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x486b17,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x1ae0c2,_0x34e92d),ig['domHandler']['appendChild'](_0x486b17,_0x1ae0c2),ig['domHandler']['appendToBody'](_0x486b17),ig['Fullscreen']['divs'][_0x149d71]={

},ig['Fullscreen']['divs'][_0x149d71]['width']=this['size']['x'],ig['Fullscreen']['divs'][_0x149d71]['height']=this['size']['y'],ig['Fullscreen']['divs'][_0x149d71]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][_0x149d71]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x4c7acc,_0x535221,_0x36c58b){
switch(_0x36c58b){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x4c7acc,_0x535221);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x4c7acc,_0x535221);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x4c7acc,_0x535221);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x4c7acc,_0x535221);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x4c7acc,_0x535221);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x4c7acc,_0x535221);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x4c7acc,_0x535221);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x4c7acc,_0x535221);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x4c7acc,_0x535221);
default:return this['toAnchorDefault'](_0x4c7acc,_0x535221);

}
},'toAnchorDefault':function(_0x1153ef,_0x16961a){
return{
'x':_0x1153ef+(this['width']-this['originalWidth'])/0x2,'y':_0x16961a+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x57bc49,_0x49db07){
return{
'x':_0x57bc49+this['halfWidth'],'y':_0x49db07+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x1cf825,_0x242dd4){
return{
'x':_0x1cf825,'y':_0x242dd4+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x4621a8,_0x20e36a){
return{
'x':_0x4621a8+this['halfWidth'],'y':_0x20e36a
};

},'toAnchorRightMiddle':function(_0x13e7dc,_0x1b7bb9){
return{
'x':_0x13e7dc+this['width'],'y':_0x1b7bb9+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x1f74a6,_0x1728e4){
return{
'x':_0x1f74a6+this['halfWidth'],'y':_0x1728e4+this['height']
};

},'toAnchorTopLeft':function(_0x395050,_0x55de2f){
return{
'x':_0x395050,'y':_0x55de2f
};

},'toAnchorBottomLeft':function(_0x49be7e,_0x4b47e0){
return{
'x':_0x49be7e,'y':_0x4b47e0+this['height']
};

},'toAnchorTopRight':function(_0xb77edd,_0x283b93){
return{
'x':_0xb77edd+this['width'],'y':_0x283b93
};

},'toAnchorBottomRight':function(_0x22a892,_0x2dc04a){
return{
'x':_0x22a892+this['width'],'y':_0x2dc04a+this['height']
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

},'drawScaledImage':function(_0x376a28,_0x132eac,_0x2e58da,_0x157d7c,_0x400f17,_0x5ede39,_0x2cceb9){
_0x5ede39||(_0x5ede39=0x0),_0x2cceb9||(_0x2cceb9=0x0);
var _0x56e13d=ig['system']['context'];
_0x56e13d['save'](),_0x56e13d['translate'](_0x132eac,_0x2e58da),(0x1!=_0x157d7c||0x1!=_0x400f17)&&_0x56e13d['scale'](_0x157d7c,_0x400f17),_0x376a28['draw'](-_0x376a28['width']*_0x5ede39,-_0x376a28['height']*_0x2cceb9),_0x56e13d['restore']();

}
};

}),ig['baked']=!0x0,ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
console['log']('Responsive\x20Plugin\x201.4'),ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x4078de=window['innerWidth'],_0x497f67=window['innerHeight'],_0x5bd776=_0x4078de/_0x497f67,_0x596ca7=this['originalResolution']['x']/this['originalResolution']['y'],_0x2cb7e5=0x0,_0x24a0c7=0x0;
this['windowSize']=new Vector2(_0x4078de,_0x497f67),_0x5bd776<_0x596ca7?(_0x2cb7e5=this['originalResolution']['x'],_0x24a0c7=_0x2cb7e5/_0x5bd776,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x24a0c7/this['originalResolution']['y']):(_0x24a0c7=this['originalResolution']['y'],_0x2cb7e5=_0x24a0c7*_0x5bd776,ig['responsive']['scaleX']=_0x2cb7e5/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1),this['scaleRatioMultiplier']=new Vector2(_0x4078de/_0x2cb7e5,_0x497f67/_0x24a0c7),this['desktop']['actualResolution']=new Vector2(_0x2cb7e5,_0x24a0c7),this['mobile']['actualResolution']=new Vector2(_0x2cb7e5,_0x24a0c7),this['desktop']['actualSize']=new Vector2(_0x4078de,_0x497f67),this['mobile']['actualSize']=new Vector2(_0x4078de,_0x497f67),ig['responsive']['width']=_0x2cb7e5,ig['responsive']['height']=_0x24a0c7,ig['responsive']['halfWidth']=_0x2cb7e5/0x2,ig['responsive']['halfHeight']=_0x24a0c7/0x2,ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x5b1281=0x0;
_0x5b1281<this['coreDivsToResize']['length'];
_0x5b1281++){
var _0x3c7bf7=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x5b1281]),_0x5d9c61=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x494f4c=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x5d9c61&&(_0x5d9c61=0x0),0x0>_0x494f4c&&(_0x494f4c=0x0),ig['domHandler']['resizeOffset'](_0x3c7bf7,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5d9c61,_0x494f4c);

}for(var _0x20a6df in this['adsToResize'])_0x5b1281=ig['domHandler']['getElementById']('#'+_0x20a6df),_0x3c7bf7=ig['domHandler']['getElementById']('#'+_0x20a6df+'-Box'),_0x5d9c61=(window['innerWidth']-this['adsToResize'][_0x20a6df]['box-width'])/0x2+'px',_0x494f4c=(window['innerHeight']-this['adsToResize'][_0x20a6df]['box-height'])/0x2+'px',_0x5b1281&&ig['domHandler']['css'](_0x5b1281,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3c7bf7&&ig['domHandler']['css'](_0x3c7bf7,{
'left':_0x5d9c61,'top':_0x494f4c
});
_0x5b1281=ig['domHandler']['getElementById']('#canvas'),_0x3c7bf7=ig['domHandler']['getOffsets'](_0x5b1281),_0x5b1281=_0x3c7bf7['left'],_0x3c7bf7=_0x3c7bf7['top'],_0x5d9c61=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x20a6df in this['dynamicClickableEntityDivs'])_0x494f4c=ig['domHandler']['getElementById']('#'+_0x20a6df),ig['domHandler']['css'](_0x494f4c,{
'float':'left','position':'absolute','left':Math['floor'](_0x5b1281+this['dynamicClickableEntityDivs'][_0x20a6df]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3c7bf7+this['dynamicClickableEntityDivs'][_0x20a6df]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x20a6df]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x20a6df]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x20a6df]['font-size']&&ig['domHandler']['css'](_0x494f4c,{
'font-size':this['dynamicClickableEntityDivs'][_0x20a6df]['font-size']*_0x5d9c61+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']),$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize'](),('undefined'!==typeof BABYLON||window['BABYLON'])&&this['resizeBabylon'](),ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x54c51d=window['innerWidth'],_0x517168=window['innerHeight'],_0xb93d6=_0x54c51d/_0x517168,_0x42a77c=ig['responsive']['originalWidth'],_0x1e58cb=ig['responsive']['originalHeight'],_0xfca836=_0x42a77c/_0x1e58cb,_0x290107=Math['max'](_0x42a77c,_0x1e58cb);
ig['ua']['mobile']&&(_0x290107=0x280),minSize=Math['min'](_0x42a77c,_0x1e58cb),_0xb93d6>_0xfca836?(_0x517168>_0x1e58cb&&(_0x517168=_0x1e58cb),_0x54c51d=Math['floor'](window['innerWidth']/window['innerHeight']*_0x517168),_0x54c51d>_0x290107&&(_0x54c51d=_0x290107),_0x517168=Math['floor'](window['innerHeight']/window['innerWidth']*_0x54c51d)):(_0x54c51d>_0x42a77c&&(_0x54c51d=_0x42a77c),_0x517168=Math['floor'](window['innerHeight']/window['innerWidth']*_0x54c51d),_0x517168>_0x290107&&(_0x517168=_0x290107),_0x54c51d=Math['floor'](window['innerWidth']/window['innerHeight']*_0x517168)),_0x42a77c=_0xb93d6=0x1,window['innerWidth']>_0x290107&&(_0xb93d6=window['innerWidth']/_0x290107),window['innerHeight']>_0x290107&&(_0x42a77c=window['innerHeight']/_0x290107),wgl['system']['engine']['setSize'](_0x54c51d,_0x517168),wgl['system']['engine']['resize'](),wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0xb93d6,_0x42a77c)),ig['gameScene']['zoomFactor']=0x1,ig['ua']['mobile']&&minSize<_0x290107&&(ig['gameScene']['zoomFactor']=_0x290107/minSize),ig['wglW']=_0x54c51d,ig['wglH']=_0x517168,ig['wglInnerW']=window['innerWidth'],ig['wglInnerH']=window['innerHeight'],console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
}),ig['Entity']['inject']({
'init':function(_0x342537,_0x289695,_0x3ee404){
this['parent'](_0x342537,_0x289695,_0x3ee404),!this['anchorType']&&!_0x3ee404['anchorType']&&(this['anchorType']='none'),this['anchoredPositionX']=_0x342537,this['anchoredPositionY']=_0x289695;

},'setAnchoredPosition':function(_0x10fcd0,_0x97dc3f,_0x4365d7){
_0x4365d7||(_0x4365d7='default'),this['anchorType']=_0x4365d7,this['anchoredPositionX']=_0x10fcd0,this['anchoredPositionY']=_0x97dc3f;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x4a14be=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x4a14be['x'],this['pos']['y']=_0x4a14be['y'];

}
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
},'init':function(_0x17436b,_0xa4c71d,_0x4b595d){
this['parent'](_0x17436b,_0xa4c71d,_0x4b595d),this['_offset']['x']=this['offset']['x'],this['_offset']['y']=this['offset']['y'],this['_size']['x']=this['size']['x'],this['_size']['y']=this['size']['y'],this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x58e2e3=ig['system']['context'];
_0x58e2e3['save'](),this['centeredScale']?(_0x58e2e3['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x58e2e3['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x58e2e3['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x58e2e3['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0)),_0x58e2e3['restore']();

},'setScale':function(_0xdc5bd4,_0x19ab55){
var _0x4dfe99=this['size']['x'],_0x2886bc=this['size']['y'];
this['scale']['x']=_0xdc5bd4||this['scale']['x'],this['scale']['y']=_0x19ab55||this['scale']['y'],this['_scale']['x']=this['scale']['x']/ ig['system']['scale'],this['_scale']['y']=this['scale']['y']/ ig['system']['scale'],this['offset']['x']=this['_offset']['x']*this['_scale']['x'],this['offset']['y']=this['_offset']['y']*this['_scale']['y'],this['size']['x']=this['_size']['x']*this['_scale']['x'],this['size']['y']=this['_size']['y']*this['_scale']['y'],this['pos']['x']+=(_0x4dfe99-this['size']['x'])/0x2,this['pos']['y']+=(_0x2886bc-this['size']['y'])/0x2;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x4b88bc,_0x5b8c69,_0x33a0b7){
this['parent'](_0x4b88bc,_0x5b8c69,_0x33a0b7),0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0),this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2,this['pos']['y']=-this['size']['y']-0xc8,this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2,_0x4b88bc=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
}),_0x5b8c69=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
}),_0x4b88bc['chain'](_0x5b8c69),_0x4b88bc['start'](),this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer'),this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x57e8ec){
for(k in dynamicClickableEntityDivs)if(k==_0x57e8ec)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x4d788a,_0x66ebbe,_0x47b3ba){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x4d788a)?(ig['game']['showOverlay']([_0x4d788a]),$('#'+_0x4d788a)['find']('[href]')['attr']('href',_0x66ebbe)):this['createClickableOutboundLayer'](_0x4d788a,_0x66ebbe,'media/graphics/misc/invisible.png',_0x47b3ba));

},'createClickableOutboundLayer':function(_0x31826f,_0x5ecc98,_0x482f0c,_0x272905){
var _0x2715e1=ig['$new']('div');
_0x2715e1['id']=_0x31826f,document['body']['appendChild'](_0x2715e1),_0x2715e1=$('#'+_0x2715e1['id']),_0x2715e1['css']('float','left'),_0x2715e1['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x32245e=window['innerHeight']/mobileHeight,_0x3285bc=window['innerWidth']/mobileWidth;
_0x2715e1['css']('left',this['pos']['x']*_0x3285bc),_0x2715e1['css']('top',this['pos']['y']*_0x32245e),_0x2715e1['css']('width',this['size']['x']*_0x3285bc),_0x2715e1['css']('height',this['size']['y']*_0x32245e);

}else _0x32245e=w/0x2-destW/0x2,_0x3285bc=h/0x2-destH/0x2,console['log'](_0x32245e,_0x3285bc),_0x2715e1['css']('left',_0x32245e+this['pos']['x']*multiplier),_0x2715e1['css']('top',_0x3285bc+this['pos']['y']*multiplier),_0x2715e1['css']('width',this['size']['x']*multiplier),_0x2715e1['css']('height',this['size']['y']*multiplier);
_0x272905?_0x2715e1['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x5ecc98+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x482f0c+'\x27></a>'):_0x2715e1['html']('<a\x20href=\x27'+_0x5ecc98+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x482f0c+'\x27></a>'),dynamicClickableEntityDivs[_0x31826f]={

},dynamicClickableEntityDivs[_0x31826f]['width']=this['size']['x']*multiplier,dynamicClickableEntityDivs[_0x31826f]['height']=this['size']['y']*multiplier,dynamicClickableEntityDivs[_0x31826f]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x31826f]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff',ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']),ig['system']['context']['fillStyle']='#000',ig['system']['context']['font']='12px\x20Arial',ig['system']['context']['textAlign']='left',0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1,this['parent'](),this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

}),this['END_BRANDING_SPLASH'],ig['baked']=!0x0,ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x1c17fd,_0x534ac3,_0x146302){
this['parent'](_0x1c17fd,_0x534ac3,_0x146302),!ig['global']['wm']&&!isNaN(_0x146302['zIndex'])&&(this['zIndex']=_0x146302['zIndex']),_0x1c17fd=Math['floor'](0x100*Math['random']()),_0x534ac3=Math['floor'](0x100*Math['random']()),_0x146302=Math['floor'](0x100*Math['random']()),this['fillColor']='rgba('+_0x1c17fd+','+_0x146302+','+_0x534ac3+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

}
});

}),ig['baked']=!0x0,ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x4e6085){
this['pos']=new Vector2(_0x4e6085['pos']['x'],_0x4e6085['pos']['y']),this['size']=new Vector2(_0x4e6085['size']['x'],_0x4e6085['size']['y']);
var _0x2911df='more-games',_0x11ab25='www.google.com',_0x3e07b6=!0x1;
_0x4e6085['div_layer_name']&&(_0x2911df=_0x4e6085['div_layer_name']),_0x4e6085['link']&&(_0x11ab25=_0x4e6085['link']),_0x4e6085['newWindow']&&(_0x3e07b6=_0x4e6085['newWindow']),this['createClickableLayer'](_0x2911df,_0x11ab25,_0x3e07b6);

},'createClickableLayer':function(_0x5cff39,_0x6539a7,_0x54e3ed){
this['identifier']=_0x5cff39;
var _0x1592eb=ig['domHandler']['getElementById']('#'+_0x5cff39);
_0x1592eb?(ig['domHandler']['show'](_0x1592eb),ig['domHandler']['attr'](_0x1592eb,'href',_0x6539a7)):this['createClickableOutboundLayer'](_0x5cff39,_0x6539a7,this['invisImagePath'],_0x54e3ed);

},'update':function(_0x1ec43f,_0xd63837){
this['pos']['x']==_0x1ec43f&&this['pos']['y']==_0xd63837||(this['pos']['x']=_0x1ec43f,this['pos']['y']=_0xd63837,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x124f85,_0x84c0f0,_0x4f4a0d,_0x514f01){
var _0x15562d=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x15562d,'id',_0x124f85);
var _0x3b6a80=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x15562d,'mousedown',function(_0x3bfce3){
_0x3bfce3['preventDefault']();

}),_0x514f01?(ig['domHandler']['attr'](_0x3b6a80,'href',_0x84c0f0),ig['domHandler']['attr'](_0x3b6a80,'target','_blank')):ig['domHandler']['attr'](_0x3b6a80,'href',_0x84c0f0),_0x84c0f0=ig['domHandler']['create']('img'),ig['domHandler']['css'](_0x84c0f0,{
'width':'100%','height':'100%'
}),ig['domHandler']['attr'](_0x84c0f0,'src',_0x4f4a0d),_0x4f4a0d=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x514f01=ig['domHandler']['getElementById']('#canvas'),_0x514f01=ig['domHandler']['getOffsets'](_0x514f01);
var _0x2a691a=_0x514f01['left'],_0xe1b2f2=_0x514f01['top'];
console['log'](_0x514f01['left']),ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x514f01=Math['floor'](_0x2a691a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xe1b2f2=Math['floor'](_0xe1b2f2+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x2a691a=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4f4a0d=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x514f01=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe1b2f2=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2a691a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4f4a0d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x514f01=ig['domHandler']['getElementById']('#canvas'),_0x514f01=ig['domHandler']['getOffsets'](_0x514f01),_0x2a691a=_0x514f01['left'],_0xe1b2f2=_0x514f01['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x514f01=Math['floor'](_0x2a691a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xe1b2f2=Math['floor'](_0xe1b2f2+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x2a691a=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4f4a0d=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x514f01=Math['floor'](_0x2a691a+this['pos']['x']*_0x4f4a0d)+'px',_0xe1b2f2=Math['floor'](_0xe1b2f2+this['pos']['y']*_0x4f4a0d)+'px',_0x2a691a=Math['floor'](this['size']['x']*_0x4f4a0d)+'px',_0x4f4a0d=Math['floor'](this['size']['y']*_0x4f4a0d)+'px');
ig['domHandler']['css'](_0x15562d,{
'float':'left','position':'absolute','left':_0x514f01,'top':_0xe1b2f2,'width':_0x2a691a,'height':_0x4f4a0d,'z-index':0x3
}),ig['domHandler']['addEvent'](_0x15562d,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1),ig['domHandler']['appendChild'](_0x3b6a80,_0x84c0f0),ig['domHandler']['appendChild'](_0x15562d,_0x3b6a80),ig['domHandler']['appendToBody'](_0x15562d),ig['sizeHandler']['dynamicClickableEntityDivs'][_0x124f85]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][_0x124f85]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x124f85]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x124f85]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][_0x124f85]['entity_pos_y']=this['pos']['y'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x169db6,_0x11e266,_0x204184){
this['parent'](_0x169db6,_0x11e266,_0x204184);
if(!ig['global']['wm']){
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x204184&&_0x204184['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}
}this['div_layer_name']=_0x204184['div_layer_name']?_0x204184['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x193410=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x193410);

},'hide':function(){
var _0xc07446=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0xc07446);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x3a5c03,_0x1000a3,_0x374b7c){
this['parent'](_0x3a5c03,_0x1000a3,_0x374b7c);
if(_0x374b7c)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x3a5c03=_0x374b7c['div_layer_name'],console['log']('settings.centralize:',_0x374b7c['centralize']),_0x374b7c['centralize']){
case'true':console['log']('centralize\x20true'),centralize=!0x0;
break;
case'false':console['log']('centralize\x20false'),centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x3a5c03='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x3a5c03,'centralize':centralize
});

}catch(_0x2a13b7){
console['log'](_0x2a13b7);

}this['kill']();

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/game/moregames-button.png',0x9b,0x9b),'size':{
'x':0x9b,'y':0x9b
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xda683b,_0x5b6db8,_0x508632){
this['parent'](_0xda683b,_0x5b6db8,_0x508632),ig['global']['wm']||(this['div_layer_name']=_0x508632['div_layer_name']?_0x508632['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent'](),this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x586665=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x586665&&ig['domHandler']['show'](_0x586665);

},'hide':function(){
var _0x1a6c71=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1a6c71&&ig['domHandler']['hide'](_0x1a6c71);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5ba030){
this['objectArray']['push'](_0x5ba030);

},'clickObject':function(_0x50f8b9){
this['isFirstPressed']&&'function'==typeof _0x50f8b9['clicked']&&(_0x50f8b9['clicked'](),this['addToClickedObjectList'](_0x50f8b9)),this['isPressed']&&!this['isReleased']&&'function'==typeof _0x50f8b9['clicking']&&_0x50f8b9['clicking'](),this['isReleased']&&'function'==typeof _0x50f8b9['released']&&(_0x50f8b9['released'](),this['removeFromClickedObjectList'](_0x50f8b9));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent'](),this['refreshPos']();
var _0x2c2e1a=null,_0x2a2a6c=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x2a2a6c&&(_0x2a2a6c=this['objectArray'][a]['zIndex'],_0x2c2e1a=this['objectArray'][a]);
if(null!=_0x2c2e1a)null!=this['hoveringItem']?this['hoveringItem']!=_0x2c2e1a&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x2c2e1a['over']&&_0x2c2e1a['over']()):'function'==typeof _0x2c2e1a['over']&&_0x2c2e1a['over'](),this['hoveringItem']=_0x2c2e1a,this['clickObject'](_0x2c2e1a),this['objectArray']=[];
else{
if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x2c2e1a=0x0;
_0x2c2e1a<this['clickedObjectList']['length'];
_0x2c2e1a++)_0x2a2a6c=this['clickedObjectList'][_0x2c2e1a],'function'==typeof _0x2a2a6c['releasedOutside']&&_0x2a2a6c['releasedOutside']();
this['clickedObjectList']=[];

}
}this['isFirstPressed']=ig['input']['pressed']('click'),this['isReleased']=ig['input']['released']('click'),this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0xa997ed){
this['clickedObjectList']['push'](_0xa997ed);

},'removeFromClickedObjectList':function(_0x32ab0e){
for(var _0x247f2b=[],_0x1e9c71=0x0;
_0x1e9c71<this['clickedObjectList']['length'];
_0x1e9c71++){
var _0x365de2=this['clickedObjectList'][_0x1e9c71];
_0x365de2!=_0x32ab0e&&_0x247f2b['push'](_0x365de2);

}this['clickedObjectList']=_0x247f2b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x237c6f,_0x37e83c,_0x103edd){
this['parent'](_0x237c6f,_0x37e83c,_0x103edd);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x157618,_0x3275d1,_0x2e2969){
this['parent'](_0x157618,_0x3275d1,_0x2e2969),this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x3b622d){
for(k in dynamicClickableEntityDivs)if(k==_0x3b622d)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x7f7dc2,_0x3a1b54,_0x46737c){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x7f7dc2)?(ig['game']['showOverlay']([_0x7f7dc2]),$('#'+_0x7f7dc2)['find']('[href]')['attr']('href',_0x3a1b54)):this['createClickableOutboundLayer'](_0x7f7dc2,_0x3a1b54,'media/graphics/misc/invisible.png',_0x46737c));

},'createClickableOutboundLayer':function(_0x261ee9,_0x574c83,_0x1d1b86,_0xc8798e){
var _0x49fbd8=ig['$new']('div');
_0x49fbd8['id']=_0x261ee9,document['body']['appendChild'](_0x49fbd8),$('#'+_0x49fbd8['id'])['css']('float','left'),$('#'+_0x49fbd8['id'])['css']('width',this['size']['x']*multiplier),$('#'+_0x49fbd8['id'])['css']('height',this['size']['y']*multiplier),$('#'+_0x49fbd8['id'])['css']('position','absolute');
var _0x1f6fc2=w/0x2-destW/0x2,_0x54ed63=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x49fbd8['id'])['css']('left',this['pos']['x']),$('#'+_0x49fbd8['id'])['css']('top',this['pos']['y'])):($('#'+_0x49fbd8['id'])['css']('left',_0x1f6fc2+this['pos']['x']*multiplier),$('#'+_0x49fbd8['id'])['css']('top',_0x54ed63+this['pos']['y']*multiplier)),_0xc8798e?$('#'+_0x49fbd8['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x574c83+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d1b86+'\x27></a>'):$('#'+_0x49fbd8['id'])['html']('<a\x20href=\x27'+_0x574c83+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x1d1b86+'\x27></a>'),dynamicClickableEntityDivs[_0x261ee9]={

},dynamicClickableEntityDivs[_0x261ee9]['width']=$('#'+_0x49fbd8['id'])['width'](),dynamicClickableEntityDivs[_0x261ee9]['height']=$('#'+_0x49fbd8['id'])['height'](),dynamicClickableEntityDivs[_0x261ee9]['entity_pos_x']=this['pos']['x'],dynamicClickableEntityDivs[_0x261ee9]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0,this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x6f736d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x6f736d['length'];
i++)_0x6f736d[i]!=this&&(_0x6f736d[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x2361fa=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2361fa['length'];
i++)_0x2361fa[i]!=this&&(_0x2361fa[i]['isSelected']=!0x1);

},'update':function(){
this['parent'](),this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.opening-marketjs-logo')['requires']('impact.entity')['defines'](function(){
EntityOpeningMarketJSLogo=ig['Entity']['extend']({
'objects':[],'letterM':null,'logoShield':null,'text':null,'localTweens':[],'logoOriX':0x0,'logoOriY':0x0,'textOriX':0x0,'textOriY':0x0,'logoCanvas':null,'init':function(_0x4a7ca5,_0x5df65e,_0x40d47e){
this['parent'](_0x4a7ca5,_0x5df65e,_0x40d47e),logoSize=0x94/0x3c0*Math['min'](ig['system']['width'],ig['system']['height']),this['text']=this['addObject']('drawText',0x0,0x0,logoSize,logoSize),this['cover']=this['addObject']('drawCover',0x0,0x0,logoSize,logoSize),this['logoShield']=this['addObject']('drawLogoShield',0x0,0x0,logoSize,logoSize),this['letterM']=this['addObject']('drawLetterM',0x0,0x0,logoSize,logoSize),this['logoOriX']=0x0-2.2*logoSize,this['logoOriY']=0x0,this['textOriX']=0x0-1.378*logoSize,this['textOriY']=0x0-0.5*logoSize,this['logoShield']['x']=0x0,this['logoShield']['y']=0x0,this['logoShield']['scaleX']=0x0,this['logoShield']['scaleY']=0x0,this['logoShield']['alpha']=0x0,this['letterM']['x']=this['logoShield']['x'],this['letterM']['y']=this['logoShield']['y'],this['letterM']['scaleX']=0x0,this['letterM']['scaleY']=0x0,this['letterM']['alpha']=0x0,this['text']['x']=4.6*-logoSize,this['text']['y']=this['textOriY'],this['cover']['x']=this['logoShield']['x'],this['cover']['y']=0x0,this['addLocalDelayedCall'](0.6,function(){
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

},'addObject':function(_0xade019,_0x578021,_0x40e934,_0x175d76,_0x14bde5){
return _0xade019={
'x':_0x578021,'y':_0x40e934,'width':_0x175d76,'height':_0x14bde5,'scaleX':0x1,'scaleY':0x1,'alpha':0x1,'drawFunctionName':_0xade019
},this['objects']['push'](_0xade019),_0xade019;

},'update':function(){
this['parent']();
if(!ig['wm']){
this['unlockWebAudio']();
var _0x3daff6=ig['system']['tick'];
_0x3daff6>0x1/0x3c&&(_0x3daff6=0x1/0x3c),this['updateLocalTween'](_0x3daff6),this['cover']['x']=this['logoShield']['x'],_SETTINGS['DeveloperBranding']['Splash']['Enabled']||(this['playBgm'](),ig['game']['director']['nextLevel'](),this['kill']());

}
},'playBgm':function(){
ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4b8ec8){

}
},'addLocalDelayedCall':function(_0x59fbbc,_0x1b8250){
this['addLocalTweenTo'](null,{

},_0x59fbbc,this['easeNone'],0x0,_0x1b8250);

},'addLocalTweenTo':function(_0x194dad,_0x151e56,_0x5e3c5c,_0x4f75bf,_0x1001b5,_0x49aa56){
'undefined'==typeof _0x1001b5&&(_0x1001b5=0x0),'undefined'==typeof _0x4f75bf&&(_0x4f75bf=this['easeNone']),'undefined'==typeof _0x49aa56&&(_0x49aa56=null),_0x5e3c5c={
'obj':_0x194dad,'endProperties':_0x151e56,'duration':_0x5e3c5c,'easing':_0x4f75bf,'delay':_0x1001b5,'elapsed':0x0,'deltaProperties':{

},'startProperties':{

},'onComplete':_0x49aa56
};
for(var _0x541c60 in _0x151e56)Object['hasOwnProperty']['call'](_0x151e56,_0x541c60)&&(_0x5e3c5c['startProperties'][_0x541c60]=_0x194dad[_0x541c60],_0x5e3c5c['deltaProperties'][_0x541c60]=_0x151e56[_0x541c60]-_0x194dad[_0x541c60]);
this['localTweens']['push'](_0x5e3c5c);

},'updateLocalTween':function(_0x14ff25){
for(var _0x1ebd7d=0x0;
_0x1ebd7d<this['localTweens']['length'];
_0x1ebd7d++){
var _0x5da6b6=this['localTweens'][_0x1ebd7d];
if(0x0<_0x5da6b6['delay'])_0x5da6b6['delay']-=_0x14ff25;
else{
_0x5da6b6['elapsed']+=_0x14ff25;
for(var _0x4be1e9 in _0x5da6b6['deltaProperties'])if(Object['hasOwnProperty']['call'](_0x5da6b6['deltaProperties'],_0x4be1e9)){
var _0x2aba99=_0x5da6b6['deltaProperties'][_0x4be1e9],_0x1418ef=_0x5da6b6['startProperties'][_0x4be1e9],_0x3c3a9b=_0x5da6b6['easing'],_0x58dfa5=_0x5da6b6['elapsed']/_0x5da6b6['duration'];
0x1<_0x58dfa5&&(_0x58dfa5=0x1),_0x58dfa5=_0x3c3a9b(_0x58dfa5),_0x5da6b6['obj'][_0x4be1e9]=_0x1418ef+_0x2aba99*_0x58dfa5;

}if(_0x5da6b6['elapsed']>=_0x5da6b6['duration']&&(this['localTweens']['splice'](_0x1ebd7d,0x1),_0x1ebd7d--,_0x5da6b6['onComplete']))_0x5da6b6['onComplete']();

}
}
},'quadOut':function(_0x1c15f7){
return-_0x1c15f7*(_0x1c15f7-0x2);

},'quartOut':function(_0x32a8e5){
return-(--_0x32a8e5*_0x32a8e5*_0x32a8e5*_0x32a8e5-0x1);

},'backOut':function(_0x54a9ba){
return(_0x54a9ba-=0x1)*_0x54a9ba*(2.70158*_0x54a9ba+1.70158)+0x1;

},'easeNone':function(_0xb6fe0e){
return _0xb6fe0e;

},'draw':function(){
this['parent']();
if(!ig['global']['wm']){
var _0x290779=ig['system']['context'];
_0x290779['fillStyle']='#ffffff',_0x290779['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
for(_0x290779=0x0;
_0x290779<this['objects']['length'];
_0x290779++){
var _0x12cf45=this['objects'][_0x290779];
0x1<_0x12cf45['alpha']&&(_0x12cf45['alpha']=0x1);
if(0x0!=_0x12cf45['scaleX']&&0x0!=_0x12cf45['scaleY']&&0x0<_0x12cf45['alpha'])this[_0x12cf45['drawFunctionName']](_0x12cf45);

}
}
},'drawLogoShield':function(_0x4768cf){
this['logoCanvas']||(this['logoCanvas']=ig['$new']('canvas'),this['logoCanvas']['width']=0x2*Math['max'](ig['system']['width'],ig['system']['height']),this['logoCanvas']['height']=0x2*Math['max'](ig['system']['width'],ig['system']['height']));
var _0x496171=this['logoCanvas']['getContext']('2d'),_0xdc5bb7=_0x4768cf['width']*_0x4768cf['scaleX'],_0x15c5cc=_0x4768cf['height']*_0x4768cf['scaleY'],_0x3e786e=0x0,_0x5e662c=0x0;
_0x496171['clearRect'](0x0,0x0,this['logoCanvas']['width'],this['logoCanvas']['height']),_0x496171['save'](),_0x496171['fillStyle']='#e35026',_0x496171['beginPath'](),_0x496171['moveTo'](_0x3e786e+0.06*_0xdc5bb7,_0x5e662c),_0x496171['lineTo'](_0x3e786e+0.94*_0xdc5bb7,_0x5e662c),_0x496171['lineTo'](_0x3e786e+0.86*_0xdc5bb7,_0x5e662c+0.89*_0x15c5cc),_0x496171['lineTo'](_0x3e786e+0.5*_0xdc5bb7,_0x5e662c+_0x15c5cc),_0x496171['lineTo'](_0x3e786e+0.14*_0xdc5bb7,_0x5e662c+0.89*_0x15c5cc),_0x496171['closePath'](),_0x496171['fill'](),_0x496171['fillStyle']='#ee652b',_0x496171['beginPath'](),_0x496171['moveTo'](_0x3e786e+0.5*_0xdc5bb7,_0x5e662c+0.07*_0x15c5cc),_0x496171['lineTo'](_0x3e786e+0.86*_0xdc5bb7,_0x5e662c+0.07*_0x15c5cc),_0x496171['lineTo'](_0x3e786e+0.79*_0xdc5bb7,_0x5e662c+0.84*_0x15c5cc),_0x496171['lineTo'](_0x3e786e+0.5*_0xdc5bb7,_0x5e662c+0.92*_0x15c5cc),_0x496171['closePath'](),_0x496171['fill'](),_0x496171['restore'](),_0x3e786e=ig['system']['width']/0x2+_0x4768cf['x']-_0xdc5bb7/0x2,_0x5e662c=ig['system']['height']/0x2+_0x4768cf['y']-_0x15c5cc/0x2,_0x496171=ig['system']['context'],_0x496171['globalAlpha']=_0x4768cf['alpha'],_0x496171['drawImage'](this['logoCanvas'],0x0,0x0,_0xdc5bb7,_0x15c5cc,_0x3e786e,_0x5e662c,_0xdc5bb7,_0x15c5cc),_0x496171['globalAlpha']=0x1;

},'drawLetterM':function(_0x4ace45){
var _0xb82d91=ig['system']['context'],_0x2b266d=_0x4ace45['width']*_0x4ace45['scaleX'],_0x26b41c=_0x4ace45['height']*_0x4ace45['scaleY'],_0x5e3b98=ig['system']['width']/0x2+_0x4ace45['x']-_0x2b266d/0x2,_0x84228e=ig['system']['height']/0x2+_0x4ace45['y']-_0x26b41c/0x2;
_0xb82d91['save'](),_0xb82d91['globalAlpha']=_0x4ace45['alpha'],_0xb82d91['fillStyle']='#ffffff',_0xb82d91['beginPath'](),_0xb82d91['moveTo'](_0x5e3b98+0.25*_0x2b266d,_0x84228e+0.2*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.4*_0x2b266d,_0x84228e+0.2*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.5*_0x2b266d,_0x84228e+0.37*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.6*_0x2b266d,_0x84228e+0.2*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.75*_0x2b266d,_0x84228e+0.2*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.75*_0x2b266d,_0x84228e+0.7*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.6*_0x2b266d,_0x84228e+0.7*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.6*_0x2b266d,_0x84228e+0.45*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.5*_0x2b266d,_0x84228e+0.63*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.4*_0x2b266d,_0x84228e+0.45*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.4*_0x2b266d,_0x84228e+0.7*_0x26b41c),_0xb82d91['lineTo'](_0x5e3b98+0.25*_0x2b266d,_0x84228e+0.7*_0x26b41c),_0xb82d91['closePath'](),_0xb82d91['fill'](),_0xb82d91['globalAlpha']=0x1,_0xb82d91['restore']();

},'drawText':function(_0x59bc83){
if(ig['splashLogoFontLoaded']){
var _0x3d90ed=ig['system']['context'],_0x32824a=_0x59bc83['height']*_0x59bc83['scaleY'],_0x244ca1=ig['system']['width']/0x2+_0x59bc83['x'],_0x2103d3=ig['system']['height']/0x2+_0x59bc83['y'];
_0x3d90ed['save'](),_0x3d90ed['globalAlpha']=_0x59bc83['alpha'],_0x59bc83=Math['round'](0x73/0x98*_0x32824a);
var _0x2f5368=Math['round'](0x3e/0x98*_0x32824a);
_0x3d90ed['textAlign']='left',_0x3d90ed['fillStyle']='#316198',_0x3d90ed['font']=_0x59bc83+'px\x20logofont',_0x3d90ed_0x3d90ed['font']=_0x2f5368+'px\x20logofont',_0x3d90ed['fillText']('HTML5\x20gaming\x20solutions',_0x244ca1-0.02*_0x2f5368,_0x2103d3+_0x32824a-0.1*_0x2f5368),_0x3d90ed['globalAlpha']=0x1,_0x3d90ed['restore']();

}
},'drawCover':function(_0x431d0c){
var _0x5bf38e=ig['system']['context'],_0x1f2712=ig['system']['width']/0x2+_0x431d0c['x'];
_0x5bf38e['save'](),_0x5bf38e['globalAlpha']=_0x431d0c['alpha'],_0x5bf38e['fillStyle']='#ffffff',_0x5bf38e['fillRect'](_0x1f2712-ig['system']['width'],0x0,ig['system']['width'],ig['system']['height']),_0x5bf38e['globalAlpha']=0x1,_0x5bf38e['restore']();

}
});
if('undefined'==typeof window['FontFaceObserver']){
var _0x5761db=function(_0x589229,_0x61e6b4){
document['addEventListener']?_0x589229['addEventListener']('scroll',_0x61e6b4,!0x1):_0x589229['attachEvent']('scroll',_0x61e6b4);

},_0x34b369=function(_0x41fc77){
this['a']=document['createElement']('div'),this['a']['setAttribute']('aria-hidden','true'),this['a']['appendChild'](document['createTextNode'](_0x41fc77)),this['b']=document['createElement']('span'),this['c']=document['createElement']('span'),this['h']=document['createElement']('span'),this['f']=document['createElement']('span'),this['g']=-0x1,this['b']['style']['cssText']='max-width:none;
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

},_0x29683c=function(_0x52618a,_0x182809){
_0x52618a['a']['style']['cssText']='max-width:none;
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
font:'+_0x182809+';
';

},_0x260ce6=function(_0x3ded7b){
var _0x1aecde=_0x3ded7b['a']['offsetWidth'],_0x1b515c=_0x1aecde+0x64;
return _0x3ded7b['f']['style']['width']=_0x1b515c+'px',_0x3ded7b['c']['scrollLeft']=_0x1b515c,_0x3ded7b['b']['scrollLeft']=_0x3ded7b['b']['scrollWidth']+0x64,_0x3ded7b['g']!==_0x1aecde?(_0x3ded7b['g']=_0x1aecde,!0x0):!0x1;

},_0x372d16=function(_0xacdab5,_0xc38ff6){
function _0x323c47(){
var _0x82b162=_0x511f31;
_0x260ce6(_0x82b162)&&_0x82b162['a']['parentNode']&&_0xc38ff6(_0x82b162['g']);

}var _0x511f31=_0xacdab5;
_0x5761db(_0xacdab5['b'],_0x323c47),_0x5761db(_0xacdab5['c'],_0x323c47),_0x260ce6(_0xacdab5);

},_0x8d8537=function(_0x5d3f19,_0x4c31e5){
var _0x5b277d=_0x4c31e5||{

};
this['family']=_0x5d3f19,this['style']=_0x5b277d['style']||'normal',this['weight']=_0x5b277d['weight']||'normal',this['stretch']=_0x5b277d['stretch']||'normal';

},_0x2d638f=function(){
return null===_0xbf4b35&&(_0xbf4b35=!!document['fonts']),_0xbf4b35;

},_0x3e4c22=function(){
if(null===_0x1e8c9f){
var _0x1b6a46=document['createElement']('div');
try{
_0x1b6a46['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x13d8db){

}_0x1e8c9f=''!==_0x1b6a46['style']['font'];

}return _0x1e8c9f;

},_0x122e71=function(_0x4aeba6,_0x6c809a){
return[_0x4aeba6['style'],_0x4aeba6['weight'],_0x3e4c22()?_0x4aeba6['stretch']:'','100px',_0x6c809a]['join']('\x20');

},_0x5e00f3=null,_0x3dc852=null,_0x1e8c9f=null,_0xbf4b35=null;
_0x8d8537['prototype']['load']=function(_0x136237,_0x4bc47e){
var _0xa4b7ce=this,_0x5d30ae=_0x136237||'BESbswy',_0x154e0b=0x0,_0x1ec002=_0x4bc47e||0xbb8,_0x48bfa7=new Date()['getTime']();
return new Promise(function(_0x1de155,_0xb1f0d7){
var _0x4981d7;
if(_0x4981d7=_0x2d638f())null===_0x3dc852&&(_0x2d638f()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4981d7=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3dc852=!!_0x4981d7&&0x25b>parseInt(_0x4981d7[0x1],0xa)):_0x3dc852=!0x1),_0x4981d7=!_0x3dc852;
if(_0x4981d7){
_0x4981d7=new Promise(function(_0xbe96ee,_0x461e0c){
function _0x105942(){
new Date()['getTime']()-_0x48bfa7>=_0x1ec002?_0x461e0c(Error(''+_0x1ec002+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x122e71(_0xa4b7ce,'\x22'+_0xa4b7ce['family']+'\x22'),_0x5d30ae)['then'](function(_0x2cc5c2){
0x1<=_0x2cc5c2['length']?_0xbe96ee():setTimeout(_0x105942,0x19);

},_0x461e0c);

}_0x105942();

});
var _0x4857b2=new Promise(function(_0x3d9558,_0x17c034){
_0x154e0b=setTimeout(function(){
_0x17c034(Error(''+_0x1ec002+'ms\x20timeout\x20exceeded'));

},_0x1ec002);

});
Promise['race']([_0x4857b2,_0x4981d7])['then'](function(){
clearTimeout(_0x154e0b),_0x1de155(_0xa4b7ce);

},_0xb1f0d7);

}else{
var _0x5650f3=function(){
function _0x41f243(){
var _0xec0cd5;
if(_0xec0cd5=-0x1!=_0x2b0fba&&-0x1!=_0x286e1f||-0x1!=_0x2b0fba&&-0x1!=_0x5ac9b3||-0x1!=_0x286e1f&&-0x1!=_0x5ac9b3)(_0xec0cd5=_0x2b0fba!=_0x286e1f&&_0x2b0fba!=_0x5ac9b3&&_0x286e1f!=_0x5ac9b3)||(null===_0x5e00f3&&(_0xec0cd5=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x5e00f3=!!_0xec0cd5&&(0x218>parseInt(_0xec0cd5[0x1],0xa)||0x218===parseInt(_0xec0cd5[0x1],0xa)&&0xb>=parseInt(_0xec0cd5[0x2],0xa))),_0xec0cd5=_0x5e00f3&&(_0x2b0fba==_0x46ae55&&_0x286e1f==_0x46ae55&&_0x5ac9b3==_0x46ae55||_0x2b0fba==_0x42a405&&_0x286e1f==_0x42a405&&_0x5ac9b3==_0x42a405||_0x2b0fba==_0x22ff7b&&_0x286e1f==_0x22ff7b&&_0x5ac9b3==_0x22ff7b)),_0xec0cd5=!_0xec0cd5;
_0xec0cd5&&(_0x5ac2c1['parentNode']&&_0x5ac2c1['parentNode']['removeChild'](_0x5ac2c1),clearTimeout(_0x154e0b),_0x1de155(_0xa4b7ce));

}function _0x13131d(){
if(new Date()['getTime']()-_0x48bfa7>=_0x1ec002)_0x5ac2c1['parentNode']&&_0x5ac2c1['parentNode']['removeChild'](_0x5ac2c1),_0xb1f0d7(Error(''+_0x1ec002+'ms\x20timeout\x20exceeded'));
else{
var _0x32f907=document['hidden'];
if(!0x0===_0x32f907||void 0x0===_0x32f907)_0x2b0fba=_0x5441cd['a']['offsetWidth'],_0x286e1f=_0x5bf561['a']['offsetWidth'],_0x5ac9b3=_0x225de8['a']['offsetWidth'],_0x41f243();
_0x154e0b=setTimeout(_0x13131d,0x32);

}
}var _0x5441cd=new _0x34b369(_0x5d30ae),_0x5bf561=new _0x34b369(_0x5d30ae),_0x225de8=new _0x34b369(_0x5d30ae),_0x2b0fba=-0x1,_0x286e1f=-0x1,_0x5ac9b3=-0x1,_0x46ae55=-0x1,_0x42a405=-0x1,_0x22ff7b=-0x1,_0x5ac2c1=document['createElement']('div');
_0x5ac2c1['dir']='ltr',_0x29683c(_0x5441cd,_0x122e71(_0xa4b7ce,'sans-serif')),_0x29683c(_0x5bf561,_0x122e71(_0xa4b7ce,'serif')),_0x29683c(_0x225de8,_0x122e71(_0xa4b7ce,'monospace')),_0x5ac2c1['appendChild'](_0x5441cd['a']),_0x5ac2c1['appendChild'](_0x5bf561['a']),_0x5ac2c1['appendChild'](_0x225de8['a']),document['body']['appendChild'](_0x5ac2c1),_0x46ae55=_0x5441cd['a']['offsetWidth'],_0x42a405=_0x5bf561['a']['offsetWidth'],_0x22ff7b=_0x225de8['a']['offsetWidth'],_0x13131d(),_0x372d16(_0x5441cd,function(_0x5aa441){
_0x2b0fba=_0x5aa441,_0x41f243();

}),_0x29683c(_0x5441cd,_0x122e71(_0xa4b7ce,'\x22'+_0xa4b7ce['family']+'\x22,sans-serif')),_0x372d16(_0x5bf561,function(_0x1db542){
_0x286e1f=_0x1db542,_0x41f243();

}),_0x29683c(_0x5bf561,_0x122e71(_0xa4b7ce,'\x22'+_0xa4b7ce['family']+'\x22,serif')),_0x372d16(_0x225de8,function(_0x31480f){
_0x5ac9b3=_0x31480f,_0x41f243();

}),_0x29683c(_0x225de8,_0x122e71(_0xa4b7ce,'\x22'+_0xa4b7ce['family']+'\x22,monospace'));

};
document['body']?_0x5650f3():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3edf9c(){
document['removeEventListener']('DOMContentLoaded',_0x3edf9c),_0x5650f3();

}):document['attachEvent']('onreadystatechange',function _0x40e515(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x40e515),_0x5650f3();

});

}
});

},'object'===typeof module?module['exports']=_0x8d8537:(window['FontFaceObserver']=_0x8d8537,window['FontFaceObserver']['prototype']['load']=_0x8d8537['prototype']['load']),console['log']('font\x20loader\x20not\x20exist\x20:\x20create\x20new\x20instance\x20of\x20font\x20loader');

}_0x8d8537=document['createElement']('style'),_0x8d8537['type']='text/css',_0x8d8537['appendChild'](document['createTextNode']('@font-face\x20{
font-family:\x20\x27logofont\x27;
src:\x20url(\x27media/fonts/logofont.woff2\x27)\x20format(\x27woff2\x27),url(\x27media/fonts/logofont.woff\x27)\x20format(\x27woff\x27),url(\x27media/fonts/logofont.ttf\x27)\x20format(\x27truetype\x27)
}')),document['head']['appendChild'](_0x8d8537),ig['splashLogoFontLoaded']=!0x1,new FontFaceObserver('logofont')['load']()['then'](function(){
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

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/play-button.png',0xcd,0xcd),'size':{
'x':0xcd,'y':0xcd
},'gAlpha':0x0,'targetAlpha':0x1,'isEnabled':!0x0,'init':function(_0x4625f5,_0x2f620c,_0x2e1b6e){
this['parent'](_0x4625f5,_0x2f620c,_0x2e1b6e),this['setAnchoredPosition'](_0x4625f5-this['size']['x']/0x2,_0x2f620c-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['pressed']=this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0,ig['game']['titleController']['onPlayClicked'](),console['log']('Finish\x20animate\x20play\x20button');

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting-big')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSettingBig=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/settings-button.png',0x9b,0x9b),'size':{
'x':0x9b,'y':0x9b
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x3c521a,_0x1ae38d,_0x2e6a43){
this['parent'](_0x3c521a,_0x1ae38d,_0x2e6a43),null!=_0x2e6a43['onClicked']&&(this['onClickCallback']=_0x2e6a43['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](_0x3c521a-this['size']['x']/0x2,_0x1ae38d-this['size']['y']/0x2,'middle-center'),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x535270,_0x188a0c,_0x23a1a2,_0x30a571){
return _0x535270=ig['game']['spawnEntity'](_0x535270,this['pos']['x']+_0x188a0c,this['pos']['y']+_0x23a1a2,_0x30a571),_0x535270['childX']=_0x188a0c,_0x535270['childY']=_0x23a1a2,this['childArr']['push'](_0x535270),_0x535270;

},'kill':function(){
for(var _0x3a9857=this['childArr']['length']-0x1;
0x0<=_0x3a9857;
_0x3a9857--)this['childArr']['pop']()['kill']();
this['childArr']=null,this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-toggle')['requires']('impact.entity')['defines'](function(){
EntityButtonToggle=ig['Entity']['extend']({
'size':{
'x':0x73,'y':0x4b
},'onSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-on.png',0x73,0x4b),'offSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-off.png',0x73,0x4b),'type':ig['Entity']['TYPE']['B'],'state':!0x1,'onClickCallback':null,'init':function(_0x3b258e,_0x555eb3,_0x10843a){
this['parent'](_0x3b258e,_0x555eb3,_0x10843a),this['setAnchoredPosition'](_0x3b258e,_0x555eb3-this['size']['y']/0x2,'center-middle'),this['onAnim']=new ig['Animation'](this['onSheet'],0x1,[0x0]),this['offAnim']=new ig['Animation'](this['offSheet'],0x1,[0x0]),null!=_0x10843a['onClicked']&&(this['onClickCallback']=_0x10843a['onClicked']),null!=_0x10843a['state']&&this['changeState'](_0x10843a['state']),ig['game']['sortEntitiesDeferred']();

},'changeState':function(_0x57f708){
(this['state']=_0x57f708)?(this['currentAnim']=this['onAnim'],this['stateTxt']=_STRINGS['Game']['On']):(this['currentAnim']=this['offAnim'],this['stateTxt']=_STRINGS['Game']['OFF']);

},'released':function(){
this['changeState'](!this['state']);
if(null!=this['onClickCallback'])this['onClickCallback'](this['state']);

},'draw':function(){
this['parent']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-home.png',0x73,0x73),'size':{
'x':0x73,'y':0x73
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0xb463d6,_0x5091a2,_0x46a91c){
this['parent'](_0xb463d6,_0x5091a2,_0x46a91c),null!=_0x46a91c['onClicked']&&(this['onClickCallback']=_0x46a91c['onClicked']),this['setAnchoredPosition'](_0xb463d6-this['size']['x']/0x2,_0x5091a2-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'],ig['global']['wm']||this['setScale'](0.1,0.001);

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'show':function(){
this['setScale'](0x1,0x1);

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-toggle','game.entities.buttons.button-home')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'bg':new ig['Image']('media/graphics/sprites/game/popup/popup.png'),'musicImg':new ig['Image']('media/graphics/sprites/game/popup/music.png'),'soundImg':new ig['Image']('media/graphics/sprites/game/popup/sound.png'),'init':function(_0x24fdcb,_0x563e01,_0x4ba8d4){
this['parent'](_0x24fdcb,_0x563e01,_0x4ba8d4),this['setAnchoredPosition'](0x0,0x0,'middle-center'),_0x24fdcb=ig['game']['getMusicVolume'](),_0x563e01=ig['game']['getSoundVolume'](),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x19,-0x4b,{
'zIndex':this['zIndex']+0xa,'state':_0x24fdcb,'onClicked':function(_0xef7c35){
this['changeBGMVolume'](_0xef7c35);

}['bind'](this)
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x19,0x19,{
'zIndex':this['zIndex']+0xa,'state':_0x563e01,'onClicked':function(_0x1b7b6f){
this['changeSFXVolume'](_0x1b7b6f);

}['bind'](this)
}),this['buttonHome']=this['spawnEntity'](EntityButtonHome,0x0,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['goBackHome']();

}['bind'](this)
}),this['buttonHome']['show'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent'](),this['bg']['draw'](this['pos']['x']-this['bg']['width']/0x2,this['pos']['y']-this['bg']['height']/0x2);
var _0x59a87a=ig['system']['context'];
_0x59a87a['font']='40px\x20louisgeorge',_0x59a87a['fillStyle']='#50398b',_0x59a87a['textAlign']='center',_0x59a87a['textBaseline']='middle',_0x59a87a['fillText'](_STRINGS['Game']['Setting'],this['pos']['x'],this['pos']['y']-0xaf),this['musicImg']['draw'](this['pos']['x']-0x32-this['musicImg']['width'],this['pos']['y']-0x4b-this['musicImg']['height']/0x2),this['soundImg']['draw'](this['pos']['x']-0x32-this['soundImg']['width'],this['pos']['y']+0x19-this['soundImg']['height']/0x2);

},'changeBGMVolume':function(_0x447233){
_0x447233?ig['soundHandler']['unmuteBGM'](!0x0):ig['soundHandler']['muteBGM'](!0x0),ig['game']['setMusicVolume'](_0x447233);

},'changeSFXVolume':function(_0xc07ac9){
_0xc07ac9?ig['soundHandler']['unmuteSFX'](!0x0):ig['soundHandler']['muteSFX'](!0x0),ig['game']['setSoundVolume'](_0xc07ac9);

},'goBackHome':function(){
this['controller']['hideSettingPanel']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.level-item')['requires']('impact.entity')['defines'](function(){
EntityLevelItem=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'onClickCallback':null,'size':{
'x':0x8c,'y':0x8c
},'isEnabled':!0x0,'levelImg':new ig['Image']('media/graphics/sprites/game/btn-level.png'),'lockedImg':new ig['Image']('media/graphics/sprites/game/btn-level-lock.png'),'locked':!0x0,'index':0x0,'init':function(_0x5be0f7,_0x52c8e7,_0x116079){
this['parent'](_0x5be0f7,_0x52c8e7,_0x116079),null!=_0x116079['onClicked']&&(this['onClickCallback']=_0x116079['onClicked']),this['setAnchoredPosition'](_0x5be0f7-this['size']['x']/0x2,_0x52c8e7-this['size']['y']/0x2,'top-center'),this['startYPos']=this['anchoredPositionY'];

},'draw':function(){
this['parent']();
if(this['locked'])this['lockedImg']['draw'](this['pos']['x'],this['pos']['y']);
else{
this['levelImg']['draw'](this['pos']['x'],this['pos']['y']);
var _0xf0f8f7=ig['system']['context'];
_0xf0f8f7['font']='55px\x20louisgeorge',_0xf0f8f7['fillStyle']='#000000',_0xf0f8f7['textAlign']='center',_0xf0f8f7['textBaseline']='middle',_0xf0f8f7['fillText'](this['index']+0x1,this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);

}
},'clicked':function(){
this['isEnabled']&&!this['locked']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.1,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.1,{

})['start'](),this['pressed']=!0x1);

},'released':function(){
this['isEnabled']&&this['pressed']&&!this['locked']&&(this['pressed']=this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.1,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback'](this['index']);

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-home-small')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHomeSmall=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/btn-home-small.png',0x46,0x46),'size':{
'x':0x46,'y':0x46
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x4f09b8,_0x1fd985,_0x12902b){
this['parent'](_0x4f09b8,_0x1fd985,_0x12902b),null!=_0x12902b['onClicked']&&(this['onClickCallback']=_0x12902b['onClicked']),this['setAnchoredPosition'](0x19,0x19,'top-left'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.level-select-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.gameplay.level-item','game.entities.buttons.button-home-small')['defines'](function(){
EntityLevelSelectController=EntityPopupController['extend']({
'maxInPage':0x14,'maxInColumn':0x4,'levels':[],'init':function(_0x4de47a,_0x3bda04,_0x30dea8){
this['parent'](_0x4de47a,_0x3bda04,_0x30dea8),this['setAnchoredPosition'](0x0,0x0,'middle-center'),this['buttonHome']=this['spawnEntity'](EntityButtonHomeSmall,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['goBackHome']();

}['bind'](this)
}),this['createLevels'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent']();
var _0x4b07c2=ig['system']['context'];
_0x4b07c2['font']='55px\x20louisgeorge',_0x4b07c2['fillStyle']='#000000',_0x4b07c2['textAlign']='center',_0x4b07c2['textBaseline']='top',_0x4b07c2['fillText'](_STRINGS['Game']['LevelSelect'],ig['responsive']['width']/0x2+0x2,0x98),_0x4b07c2['fillStyle']='#ffffff',_0x4b07c2['fillText'](_STRINGS['Game']['LevelSelect'],ig['responsive']['width']/0x2,0x96);

},'goBackHome':function(){
this['controller']['hideLevelSelect']();

},'createLevels':function(){
for(var _0x3fc8d9=ig['wordsdb']['Groups'][0x0]['Levels']['length'],_0x3c9be2=Math['ceil'](_0x3fc8d9/this['maxInColumn']),_0x50fbe4=new Vector2(-0xf0,0x1f4),_0x57f113=0x0,_0x28f711=0x0;
_0x28f711<_0x3c9be2;
_0x28f711++){
var _0x534af6=this['maxInColumn'];
_0x3fc8d9<(_0x28f711+0x1)*_0x534af6&&(_0x534af6=_0x3fc8d9-_0x28f711*this['maxInColumn']);
for(var _0x1cd200=0x0;
_0x1cd200<_0x534af6;
_0x1cd200++){
var _0x52a9ca=this['spawnEntity'](EntityLevelItem,0xa0*_0x1cd200+_0x50fbe4['x'],_0x50fbe4['y']+0xa0*_0x28f711,{
'zIndex':this['zIndex']+0x1,'index':_0x57f113,'onClicked':function(_0x4fec76){
this['onSelectLevel'](_0x4fec76);

}['bind'](this)
});
if(0x0==_0x57f113||_0x57f113<=ig['game']['sessionData']['level'])_0x52a9ca['locked']=!0x1;
this['levels']['push'](_0x52a9ca),_0x57f113++;

}
}
},'onSelectLevel':function(_0x3255b1){
ig['game']['currentLevel']=_0x3255b1,this['controller']['startTransitionOut']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','game.entities.buttons.button-play','game.entities.buttons.button-setting-big','game.entities.controllers.setting-controller','game.entities.controllers.level-select-controller','game.entities.buttons.button-more-games')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'title':new ig['Image']('media/graphics/sprites/game/title.png'),'playBtn':null,'settingBtn':null,'bg':[new ig['Image']('media/graphics/sprites/backgrounds/background1.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background2.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background3.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background4.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background5.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background6.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background7.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background8.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background9.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background10.jpg')],'titlePos':0x0,'init':function(_0x4a4916,_0x46a0f7,_0xc620b6){
this['parent'](_0x4a4916,_0x46a0f7,_0xc620b6),ig['game']['titleController']=this,ig['game']['gameController']=null,this['titlePos']=-0x64,_0x4a4916=Math['floor'](0xa*Math['random']()),this['currentBg']=this['bg'][_0x4a4916],_SETTINGS['MoreGames']['Enabled']?(this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1
}),this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,-0xc8,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1
}),this['moreBtn']['setAnchoredPosition'](-0xc8-this['moreBtn']['size']['x']/0x2,ig['responsive']['height']/0x2+0xc8+-this['moreBtn']['size']['y']/0x2,'center-middle'),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSettingBig,0xc8,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['showSettingPanel']();

}['bind'](this)
})):(this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0x0,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1
}),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSettingBig,0x0,ig['responsive']['height']/0x2+0xc8,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['showSettingPanel']();

}['bind'](this)
})),this['showObjects']();

},'onPlayClicked':function(){
this['hideObjects'](function(){
this['levelSelect']=ig['game']['spawnEntity'](EntityLevelSelectController,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
});

}['bind'](this));

},'hideLevelSelect':function(){
this['levelSelect']['kill'](),null==this['levelSelect'],this['showObjects']();

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

},'draw':function(){
this['parent']();
var _0x38657d=ig['system']['context'];
_0x38657d['fillStyle']='#ffffff',_0x38657d['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x38657d=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x4f7ff2;
_0x4f7ff2=ig['responsive']['width']>ig['responsive']['height']?ig['responsive']['width']/this['currentBg']['width']:ig['responsive']['height']/this['currentBg']['height'],ig['responsive']['drawScaledImage'](this['currentBg'],_0x38657d['x'],_0x38657d['y'],_0x4f7ff2,_0x4f7ff2,0.5,0.5),this['title']['draw'](ig['responsive']['width']/0x2-this['title']['width']/0x2,this['titlePos']);

},'showSettingPanel':function(){
console['log']('Show\x20setting\x20panel'),null==this['settingPanel']&&(this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
}),this['setButtonsActive'](!0x1));

},'setButtonsActive':function(_0x2c9868){
this['playBtn']['isEnabled']=_0x2c9868,this['settingBtn']['isEnabled']=_0x2c9868,null!=this['moreBtn']&&(this['moreBtn']['isEnabled']=_0x2c9868),_0x2c9868?null!=this['moreBtn']&&this['moreBtn']['show']():null!=this['moreBtn']&&this['moreBtn']['hide']();

},'hideSettingPanel':function(){
this['setButtonsActive'](!0x0),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

},'showObjects':function(){
this['tween']({
'titlePos':0.2*ig['responsive']['height']
},0.2,{

})['start'](),this['playBtn']['tween']({
'anchoredPositionY':0xfa
},0.2,{

})['start'](),this['playBtn']['startYPos']=0xfa,_SETTINGS['MoreGames']['Enabled']?(this['moreBtn']['tween']({
'anchoredPositionY':0x190
},0.2,{

})['start'](),this['moreBtn']['startYPos']=0x190,this['settingBtn']['tween']({
'anchoredPositionY':0x190
},0.2,{

})['start'](),this['settingBtn']['startYPos']=0x190):(this['settingBtn']['tween']({
'anchoredPositionY':0x1f4
},0.2,{

})['start'](),this['settingBtn']['startYPos']=0x1f4);

},'hideObjects':function(_0x247570){
this['tween']({
'titlePos':-0x12c
},0.2,{

})['start'](),this['playBtn']['tween']({
'anchoredPositionY':ig['responsive']['height']
},0.2,{
'onComplete':function(){
null!=_0x247570&&_0x247570();

}['bind'](this)
})['start'](),_SETTINGS['MoreGames']['Enabled']&&this['moreBtn']['tween']({
'anchoredPositionY':ig['responsive']['height']/0x2+0x1f4
},0.2,{

})['start'](),this['settingBtn']['tween']({
'anchoredPositionY':ig['responsive']['height']/0x2+0x1f4
},0.2,{

})['start']();

}
});

}),ig['baked']=!0x0,ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.sparkle')['requires']('impact.entity')['defines'](function(){
EntitySparkle=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'movementSpeed':0x1,'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'targetPos':{
'x':0x0,'y':0x0
},'zIndex':0x34,'size':{
'x':0x96,'y':0x96
},'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/fx-sparkle2.png',0x96,0x96),'init':function(_0x145752,_0x512c12,_0x42dd3b){
this['parent'](_0x145752,_0x512c12,_0x42dd3b),this['setAnchoredPosition'](_0x145752-0x19,_0x512c12-0x19,'middle-center'),this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]),this['currentAnim']=this['hit']=new ig['Animation'](this['animSheet'],0.1,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12,0x13,0x14,0x15]),ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent'](),0x15==this['currentAnim']['frame']&&this['kill']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.question-block')['requires']('impact.entity','game.entities.gameplay.sparkle')['defines'](function(){
EntityQuestionBlock=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':{
'x':0x69,'y':0x69
},'text':'','position':{
'x':0x0,'y':0x0
},'shown':!0x1,'index':0x0,'blocks':new ig['AnimationSheet']('media/graphics/sprites/game/blocks.png',0x69,0x69),'answered':!0x1,'init':function(_0x3c64c9,_0x3e80e0,_0x4aa30e){
this['parent'](_0x3c64c9,_0x3e80e0,_0x4aa30e),this['setAnchoredPosition'](_0x3c64c9+this['position']['x']*this['size']['x']-this['size']['x']/0x2,_0x3e80e0+this['position']['y']*this['size']['y']-this['size']['y']/0x2,'middle-center'),this['text']=this['text']['toUpperCase'](),this['idle']=new ig['Animation'](this['blocks'],0x1,[0x0]),this['filled']=new ig['Animation'](this['blocks'],0x1,[ig['game']['gameController']['colorIndex']]),this['currentAnim']=this['idle'];

},'draw':function(){
this['parent']();
var _0x2c9fb7=ig['system']['context'];
this['shown']&&(_0x2c9fb7['font']='55px\x20louisgeorge',_0x2c9fb7['fillStyle']='#000000',_0x2c9fb7['textAlign']='center',_0x2c9fb7['textBaseline']='middle',_0x2c9fb7['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2));

},'setShown':function(_0x7b334a){
this['answered']=!0x0,this['tween']({
'test':!0x0
},_0x7b334a,{
'onComplete':function(){
this['currentAnim']=this['filled'],this['shown']=!0x0,ig['game']['spawnEntity'](EntitySparkle,this['anchoredPositionX'],this['anchoredPositionY'],{
'zIndex':this['zIndex']+0x5
});

}['bind'](this)
})['start']();

},'hide':function(){
this['shown']=!0x1,this['currentAnim']=this['idle'];

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.letter-block')['requires']('impact.entity')['defines'](function(){
EntityLetterBlock=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'onClickCallback':null,'size':{
'x':0x64,'y':0x64
},'text':'','position':{
'x':0x0,'y':0x0
},'angle':0x0,'radius':0x78,'isEnabled':!0x0,'added':!0x1,'colorType':'#fd6dbd\x20#ffe902\x20#ff803d\x20#58e9ff\x20#c93afd\x20#ff4d4d\x20#19b222\x20#61fea1\x20#27a2ff'['split']('\x20'),'init':function(_0x5ad41d,_0x111551,_0x33739a){
this['parent'](_0x5ad41d,_0x111551,_0x33739a),null!=_0x33739a['onClicked']&&(this['onClickCallback']=_0x33739a['onClicked']),_0x5ad41d+=this['radius']*Math['cos'](this['angle']*Math['PI']/0xb4),_0x111551+=this['radius']*Math['sin'](this['angle']*Math['PI']/0xb4),this['setAnchoredPosition'](_0x5ad41d-this['size']['x']/0x2,_0x111551-this['size']['y']/0x2,'middle-center'),this['text']=this['text']['toUpperCase']();

},'draw':function(){
this['parent']();
var _0x47ac50=ig['system']['context'];
this['added']&&(_0x47ac50['beginPath'](),_0x47ac50['arc'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,0x32,0x0,0x2*Math['PI'],!0x1),_0x47ac50['fillStyle']=this['colorType'][ig['game']['gameController']['colorIndex']-0x1],_0x47ac50['fill']()),_0x47ac50['font']='75px\x20louisgeorge',_0x47ac50['fillStyle']='#000000',_0x47ac50['textAlign']='center',_0x47ac50['textBaseline']='middle',_0x47ac50['fillText'](this['text'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2+0x4);

},'clicked':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&!this['added']&&(this['controller']['addTarget'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,this['text']),this['added']=!0x0,ig['soundHandler']['sfxPlayer']['play']('tile'));

},'reset':function(){
this['added']=!0x1;

},'clicking':function(){

},'over':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&(this['controller']['active']&&!this['added'])&&(this['controller']['addTarget'](this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2,this['text']),this['added']=!0x0,ig['soundHandler']['sfxPlayer']['play']('tile'));

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.floating-coin')['requires']('impact.entity')['defines'](function(){
EntityFloatingCoin=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'movementSpeed':0x1,'scale':{
'x':0x1,'y':0x1
},'centeredScale':!0x0,'targetPos':{
'x':0x0,'y':0x0
},'zIndex':0x34,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/coins-single.png',0x2d,0x2d),'init':function(_0x2f314a,_0x4de124,_0x127e62){
this['parent'](_0x2f314a,_0x4de124,_0x127e62),this['setAnchoredPosition'](_0x2f314a,_0x4de124,'middle-left'),this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]),this['tween']({
'anchoredPositionX':this['targetPos']['x'],'anchoredPositionY':this['targetPos']['y']
},0.75,{
'onComplete':function(){
this['tween']({
'anchoredPositionY':this['anchoredPositionY']
},0.05,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start'](),ig['game']['sortEntitiesDeferred']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.tutorial-finger')['requires']('impact.entity')['defines'](function(){
EntityTutorialFinger=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/tutorial-finger.png',0x48,0x5c),'targetPoints':[],'alpha':0x0,'size':{
'x':0x48,'y':0x5c
},'currentTarget':0x0,'init':function(_0x43cc54,_0x26a944,_0x5f16f5){
this['parent'](_0x43cc54,_0x26a944,_0x5f16f5),this['setAnchoredPosition'](_0x43cc54,_0x26a944,'middle-center'),this['currentAnim']=this['idle']=new ig['Animation'](this['animSheet'],0x1,[0x0]),setTimeout(function(){
this['findTargets']();

}['bind'](this),0x1f4),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
var _0x5c7e4f=ig['system']['context'];
_0x5c7e4f['globalAlpha']=this['alpha'],this['parent'](),_0x5c7e4f['globalAlpha']=0x1;

},'findTargets':function(){
var _0x4b5d1d=this['controller']['levelData']['Words'][0x0]['answer'];
this['targetPoints']=[];
for(var _0x1616d4=0x0;
_0x1616d4<_0x4b5d1d['length'];
_0x1616d4++)for(var _0x479328=0x0;
_0x479328<this['controller']['letters']['length'];
_0x479328++)if(_0x4b5d1d[_0x1616d4]['toUpperCase']()==this['controller']['letters'][_0x479328]['text']){
_0x479328=this['controller']['letters'][_0x1616d4],_0x479328=new Vector2(_0x479328['anchoredPositionX']+_0x479328['size']['x']/0x2-this['size']['x']/0x2,_0x479328['anchoredPositionY']+_0x479328['size']['y']/0x2),this['targetPoints']['push'](_0x479328);
break;

}this['animateHand']();

},'update':function(){
ig['game']['gameController']['isPaused']||(this['parent'](),0x0<this['currentTarget']&&this['currentTarget']<this['targetPoints']['length']&&(this['anchoredPositionX']=this['lerp'](this['anchoredPositionX'],this['targetPoints'][this['currentTarget']]['x'],0.1),this['anchoredPositionY']=this['lerp'](this['anchoredPositionY'],this['targetPoints'][this['currentTarget']]['y'],0.1),0x1>=Math['abs'](this['anchoredPositionY']-this['targetPoints'][this['currentTarget']]['y'])&&this['currentTarget']++,this['currentTarget']>=this['targetPoints']['length']&&this['hideHand']()));

},'animateHand':function(){
this['setAnchoredPosition'](this['targetPoints'][0x0]['x'],this['targetPoints'][0x0]['y'],'middle-center'),this['tween']({
'alpha':0x1
},0.2,{
'onComplete':function(){
this['currentTarget']++;

}['bind'](this)
})['start']();

},'hideHand':function(){
this['tween']({
'alpha':0x0
},0.2,{
'onComplete':function(){
this['currentTarget']=0x0,setTimeout(function(){
this['animateHand']();

}['bind'](this),0x5dc);

}['bind'](this)
})['start']();

},'lerp':function(_0x3baa38,_0x41368b,_0x373913){
return(0x1-_0x373913)*_0x3baa38+_0x373913*_0x41368b;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.puzzle-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.gameplay.question-block','game.entities.gameplay.letter-block','game.entities.gameplay.floating-coin','game.entities.gameplay.tutorial-finger')['defines'](function(){
EntityPuzzleController=EntityPopupController['extend']({
'circle':new ig['Image']('media/graphics/sprites/game/circle.png'),'levelId':0x0,'levelData':null,'questions':[],'letters':[],'startPos':{
'x':0x0,'y':0x0
},'targetPoints':[],'answerCheck':'','active':!0x1,'correctCount':0x0,'isWinning':!0x1,'answered':[],'blockSize':0x69,'colorType':'#fd6dbd\x20#ffe902\x20#ff803d\x20#58e9ff\x20#c93afd\x20#ff4d4d\x20#19b222\x20#61fea1\x20#27a2ff'['split']('\x20'),'timerBar':new ig['Image']('media/graphics/sprites/game/timer-bar.png'),'timerFill':new ig['Image']('media/graphics/sprites/game/timer-fill.png'),'bonusTimer':0x0,'tutorialHand':null,'init':function(_0x32fba6,_0x521c9c,_0xd9497){
this['parent'](_0x32fba6,_0x521c9c,_0xd9497),this['bonusTimer']=ig['game']['gameController']['maxBonus'],this['setStartPos'](),this['showWords'](),this['showletters'](),ig['game']['sessionData']['firstTimePlay']&&(this['tutorialHand']=this['spawnEntity'](EntityTutorialFinger,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
})),ig['game']['sortEntitiesDeferred']();

},'setStartPos':function(){
for(var _0xbefc79=new Vector2(0x0,0x0),_0x361eb5=0x0;
_0x361eb5<this['levelData']['Words']['length'];
_0x361eb5++){
var _0x3ee627=this['levelData']['Words'][_0x361eb5];
'across'==_0x3ee627['orientation']?_0x3ee627['startx']+_0x3ee627['answer']['length']>_0xbefc79['x']&&(_0xbefc79['x']=_0x3ee627['startx']+_0x3ee627['answer']['length']):_0x3ee627['starty']+_0x3ee627['answer']['length']>_0xbefc79['y']&&(_0xbefc79['y']=_0x3ee627['starty']+_0x3ee627['answer']['length']);

}this['startPos']['x']=0x0-_0xbefc79['x']/0x2*this['blockSize']+this['blockSize']/0x2,this['startPos']['y']=-ig['responsive']['height']/0x4+0x96-_0xbefc79['y']/0x2*this['blockSize']+0x64;

},'showWords':function(){
for(var _0x4d3355=0x0,_0x1811a4=0x0;
_0x1811a4<this['levelData']['Words']['length'];
_0x1811a4++)for(var _0x29bd46=this['levelData']['Words'][_0x1811a4],_0x15d668=0x0;
_0x15d668<_0x29bd46['answer']['length'];
_0x15d668++){
var _0x41f4c1;
_0x41f4c1='across'==_0x29bd46['orientation']?new Vector2(_0x29bd46['startx']+_0x15d668,_0x29bd46['starty']):new Vector2(_0x29bd46['startx'],_0x29bd46['starty']+_0x15d668),this['isPlaceTaken'](_0x41f4c1)||(_0x41f4c1=this['spawnEntity'](EntityQuestionBlock,this['startPos']['x'],this['startPos']['y'],{
'zIndex':this['zIndex']+0x1,'position':{
'x':_0x41f4c1['x'],'y':_0x41f4c1['y']
},'text':_0x29bd46['answer'][_0x15d668],'index':_0x4d3355
}),this['questions']['push'](_0x41f4c1),_0x4d3355++);

}
},'isPlaceTaken':function(_0x3650fb){
for(var _0x241835=0x0;
_0x241835<this['questions']['length'];
_0x241835++)if(this['questions'][_0x241835]['position']['x']==_0x3650fb['x']&&this['questions'][_0x241835]['position']['y']==_0x3650fb['y'])return!0x0;
return!0x1;

},'showletters':function(){
for(var _0x3f1d87=0x168/this['levelData']['Letter']['length'],_0x27faf6=_0x3f1d87,_0x1d0165=ig['responsive']['height']/0x4+0x96,_0x4d99ca=0x0;
_0x4d99ca<this['levelData']['Letter']['length'];
_0x4d99ca++){
var _0x3bde99=this['spawnEntity'](EntityLetterBlock,0x0,_0x1d0165,{
'zIndex':this['zIndex']+0x1,'text':this['levelData']['Letter'][_0x4d99ca],'angle':_0x27faf6,'controller':this
});
this['letters']['push'](_0x3bde99),_0x27faf6+=_0x3f1d87;

}
},'addTarget':function(_0x1365a6,_0x314a04,_0x1a3f40){
this['targetPoints']['push'](new Vector2(_0x1365a6,_0x314a04)),this['answerCheck']+=_0x1a3f40;

},'checkAnswer':function(){
this['resetLetters']();
if(!this['answered']['includes'](this['answerCheck']))for(var _0x43412e=0x0;
_0x43412e<this['levelData']['Words']['length'];
_0x43412e++){
var _0x2a079c=this['levelData']['Words'][_0x43412e];
if(this['answerCheck']==_0x2a079c['answer']['toUpperCase']()){
this['showCorrectAnswer'](_0x2a079c),ig['soundHandler']['sfxPlayer']['play']('correct'),this['answered']['push'](this['answerCheck']),this['correctCount']+=0x1;
if(this['levelId']>=ig['game']['sessionData']['level']){
ig['game']['gameController']['addCoin'](ig['game']['coinReward']);
for(var _0x58f498=new Vector2(ig['game']['gameController']['coinBoard']['anchoredPositionX']+0x11,ig['game']['gameController']['coinBoard']['anchoredPositionY']+0xf),_0x43412e=0x0;
0x3>_0x43412e;
_0x43412e++)this['tween']({
'test':!0x0
},0.15*_0x43412e,{
'onComplete':function(){
ig['game']['spawnEntity'](EntityFloatingCoin,ig['responsive']['width']/0x2,0x0,{
'targetPos':_0x58f498
});

}['bind'](this)
})['start']();

}this['checkWinning']();
break;

}
}
},'resetLetters':function(){
for(var _0x5afb9b=0x0;
_0x5afb9b<this['letters']['length'];
_0x5afb9b++)this['letters'][_0x5afb9b]['reset']();

},'showCorrectAnswer':function(_0x503e33){
ig['game']['sessionData']['firstTimePlay']&&(ig['game']['sessionData']['firstTimePlay']=!0x1,ig['game']['saveAll'](),null!=this['tutorialHand']&&(this['tutorialHand']['kill'](),this['tutorialHand']=null));
for(var _0x1a113f=0x0;
_0x1a113f<_0x503e33['answer']['length'];
_0x1a113f++){
var _0x550078;
_0x550078='across'==_0x503e33['orientation']?new Vector2(_0x503e33['startx']+_0x1a113f,_0x503e33['starty']):new Vector2(_0x503e33['startx'],_0x503e33['starty']+_0x1a113f),_0x550078=this['findByPos'](_0x550078['x'],_0x550078['y']),null!=_0x550078&&(_0x550078['hide'](),_0x550078['setShown'](0.15*_0x1a113f));

}
},'showHintAnswer':function(_0x4a3960){
console['log']('Index\x20:\x20'+_0x4a3960+',\x20length\x20'+this['questions']['length']),this['questions'][_0x4a3960]['setShown'](0x0);
var _0x55554d=!0x0,_0x4833e6=!0x0,_0x1a494a=0x0,_0xc66dc7=0x0;
_0x4a3960=this['questions'][_0x4a3960]['position'];
for(var _0x122d99=_0x4a3960['x'],_0x460fda=_0x4a3960['y'],_0x5076d6=0x0;
_0x5076d6<this['questions']['length'];
_0x5076d6++)this['questions'][_0x5076d6]['position']['x']===_0x4a3960['x']&&(_0xc66dc7++,this['questions'][_0x5076d6]['answered']||(_0x4833e6=!0x1),this['questions'][_0x5076d6]['position']['y']<_0x460fda&&(_0x460fda=this['questions'][_0x5076d6]['position']['y']),console['log']('Down\x20Letter\x20'+this['questions'][_0x5076d6]['text']+',\x20pos\x20:\x20'+this['questions'][_0x5076d6]['pos']['x']+',\x20shown\x20:\x20'+this['questions'][_0x5076d6]['answered'])),this['questions'][_0x5076d6]['position']['y']===_0x4a3960['y']&&(_0x1a494a++,this['questions'][_0x5076d6]['answered']||(_0x55554d=!0x1),this['questions'][_0x5076d6]['position']['x']<_0x122d99&&(_0x122d99=this['questions'][_0x5076d6]['position']['x']),console['log']('ACROSS\x20Letter\x20'+this['questions'][_0x5076d6]['text']+',\x20pos\x20:\x20'+this['questions'][_0x5076d6]['pos']['y']+',\x20shown\x20:\x20'+this['questions'][_0x5076d6]['answered']));
0x1>=_0x1a494a&&(_0x55554d=!0x1),0x1>=_0xc66dc7&&(_0x4833e6=!0x1),_0x55554d&&(_0x55554d=this['findWordByPos'](_0x122d99,_0x4a3960['y'],'across'),console['log']('Correct\x20'+_0x55554d['answer']),null!=_0x55554d&&this['showCorrectAnswer'](_0x55554d),this['correctCount']++),_0x4833e6&&(_0x55554d=this['findWordByPos'](_0x4a3960['x'],_0x460fda,'down'),console['log']('Correct\x20'+_0x55554d['answer']),null!=_0x55554d&&this['showCorrectAnswer'](_0x55554d),this['correctCount']++),this['checkWinning']();

},'checkWinning':function(){
if(this['correctCount']>=this['levelData']['Words']['length']){
this['isWinning']=!0x0;
var _0x48bc4e=ig['game']['gameController']['baseScore']+ig['game']['gameController']['currentLevel']*ig['game']['gameController']['additionScore'],_0x1864a5=Math['floor'](this['bonusTimer']),_0x484778=_0x48bc4e+_0x1864a5,_0x24433c=ig['game']['gameController']['checkBestScore'](_0x484778),_0x2c6cb5=ig['game']['sessionData']['best'][ig['game']['gameController']['currentLevel']];
ig['game']['gameController']['addScore'](_0x484778),ig['game']['gameController']['showResult'](_0x48bc4e,_0x1864a5,_0x2c6cb5,_0x24433c);

}
},'findByPos':function(_0x227445,_0x38b743){
for(var _0x5ce9b6=0x0;
_0x5ce9b6<this['questions']['length'];
_0x5ce9b6++)if(this['questions'][_0x5ce9b6]['position']['x']==_0x227445&&this['questions'][_0x5ce9b6]['position']['y']==_0x38b743)return this['questions'][_0x5ce9b6];
return null;

},'findWordByPos':function(_0x4b1093,_0x5686e7,_0x127e76){
for(var _0x37e19b=0x0;
_0x37e19b<this['levelData']['Words']['length'];
_0x37e19b++){
var _0x5b88c7=this['levelData']['Words'][_0x37e19b];
if(_0x5b88c7['orientation']==_0x127e76&&_0x5b88c7['startx']==_0x4b1093&&_0x5b88c7['starty']==_0x5686e7)return _0x5b88c7;

}return null;

},'draw':function(){
this['parent']();
var _0x55b000=ig['system']['context'];
_0x55b000['font']='40px\x20louisgeorge',_0x55b000['fillStyle']='#000000',_0x55b000['textAlign']='center',_0x55b000['textBaseline']='top',_0x55b000['fillText'](_STRINGS['Game']['Level']+'\x20'+(ig['game']['gameController']['currentLevel']+0x1),(ig['responsive']['width']+this['size']['x'])/0x2+0x2,0x1b),_0x55b000['fillStyle']='#ffffff',_0x55b000['fillText'](_STRINGS['Game']['Level']+'\x20'+(ig['game']['gameController']['currentLevel']+0x1),(ig['responsive']['width']+this['size']['x'])/0x2,0x19),this['timerBar']['draw']((ig['responsive']['width']-this['timerBar']['width'])/0x2,0x55),this['timerFill']['draw']((ig['responsive']['width']-this['timerBar']['width'])/0x2,0x55,0x0,this['timerFill']['height']/0x9*(ig['game']['gameController']['colorIndex']-0x1),this['bonusTimer']/ ig['game']['gameController']['maxBonus']*this['timerFill']['width'],this['timerFill']['height']/0x9),_0x55b000['beginPath'](),_0x55b000['lineWidth']=0xf,_0x55b000['strokeStyle']=this['colorType'][ig['game']['gameController']['colorIndex']-0x1],this['circle']['draw']((ig['responsive']['width']-this['circle']['width'])/0x2,(ig['responsive']['height']-this['circle']['height'])/0x2+ig['responsive']['height']/0x4+0x96);
if(0x0<this['targetPoints']['length']&&this['active']){
for(var _0xf1ab6a=0x0;
_0xf1ab6a<this['targetPoints']['length']-0x1;
)_0x55b000['moveTo'](this['targetPoints'][_0xf1ab6a]['x'],this['targetPoints'][_0xf1ab6a]['y']),_0x55b000['lineTo'](this['targetPoints'][_0xf1ab6a+0x1]['x'],this['targetPoints'][_0xf1ab6a+0x1]['y']),_0x55b000['stroke'](),_0xf1ab6a+=0x1;
_0x55b000['moveTo'](this['targetPoints'][_0xf1ab6a]['x'],this['targetPoints'][_0xf1ab6a]['y']),_0x55b000['lineTo'](ig['game']['inputPos']['x'],ig['game']['inputPos']['y']),_0x55b000['stroke']();

}
},'update':function(){
this['parent'](),!this['isWinning']&&!ig['game']['gameController']['isPaused']&&(this['detectActivation'](),0x0<this['bonusTimer']&&(this['bonusTimer']-=ig['system']['tick']));

},'clearTargets':function(){
this['targetPoints']=[],this['answerCheck']='',this['active']=!0x1;

},'detectActivation':function(){
if(this['active'])ig['domHandler']['getElementById'](document)['mouseleave'](function(){
return ig['input']['clearState']('click'),ig['input']['clearPressed'](),this['clearTargets'](),!0x1;

}['bind'](this)),ig['input']['released']('click')&&(this['checkAnswer'](),this['clearTargets']());
else{
if(ig['input']['state']('click'))return this['active']=!0x0;

}return!0x1;

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/btn-settings-small.png',0x46,0x46),'size':{
'x':0x46,'y':0x46
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x3064bf,_0x2334b5,_0x58339e){
this['parent'](_0x3064bf,_0x2334b5,_0x58339e),null!=_0x58339e['onClicked']&&(this['onClickCallback']=_0x58339e['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](0x19,0x19,'top-left'),this['startYPos']=this['anchoredPositionY'];

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.score-board')['requires']('game.entities.buttons.button')['defines'](function(){
EntityScoreBoard=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/score.png',0xa0,0x3c),'size':{
'x':0xa0,'y':0x3c
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x462020,_0x4f8575,_0x1edd5f){
this['parent'](_0x462020,_0x4f8575,_0x1edd5f),null!=_0x1edd5f['onClicked']&&(this['onClickCallback']=_0x1edd5f['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](-0x19-this['size']['x'],0x3c,'top-right');

},'clicked':function(){

},'draw':function(){
this['parent']();
var _0x290f7f=ig['system']['context'];
_0x290f7f['font']='30px\x20louisgeorge',_0x290f7f['fillStyle']='#ffffff',_0x290f7f['textAlign']='center',_0x290f7f['textBaseline']='middle',_0x290f7f['fillText'](_STRINGS['Game']['Score'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']-this['size']['y']/0x2),_0x290f7f['fillText'](ig['game']['sessionData']['score'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+this['size']['y']/0x2);

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-restart')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonRestart=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-restart.png',0x73,0x73),'size':{
'x':0x73,'y':0x73
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x4fb6ef,_0x281eee,_0x56c198){
this['parent'](_0x4fb6ef,_0x281eee,_0x56c198),null!=_0x56c198['onClicked']&&(this['onClickCallback']=_0x56c198['onClicked']),this['setAnchoredPosition'](_0x4fb6ef-this['size']['x']/0x2,_0x281eee-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'],ig['global']['wm']||this['setScale'](0.1,0.001);

},'show':function(){
this['setScale'](0x1,0x1);

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-continue')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonContinue=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/popup/btn-play.png',0x73,0x73),'size':{
'x':0x73,'y':0x73
},'gAlpha':0x0,'targetAlpha':0x1,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x415941,_0x2c4819,_0x15020c){
this['parent'](_0x415941,_0x2c4819,_0x15020c),null!=_0x15020c['onClicked']&&(this['onClickCallback']=_0x15020c['onClicked']),this['setAnchoredPosition'](_0x415941-this['size']['x']/0x2,_0x2c4819-this['size']['y']/0x2,'center-middle'),this['addAnim']('idle',0x1,[0x0]),this['startYPos']=this['anchoredPositionY'],ig['global']['wm']||this['setScale'](0.1,0.001);

},'show':function(){
this['setScale'](0x1,0x1);

},'clicked':function(){
this['isEnabled']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0xa
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'clicking':function(){

},'draw':function(){
this['parent']();

},'leave':function(){
this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1;

},'released':function(){
this['isEnabled']&&this['pressed']&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.paused-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-toggle','game.entities.buttons.button-home','game.entities.buttons.button-restart','game.entities.buttons.button-continue')['defines'](function(){
EntityPausedController=EntityPopupController['extend']({
'bg':new ig['Image']('media/graphics/sprites/game/popup/popup.png'),'musicImg':new ig['Image']('media/graphics/sprites/game/popup/music.png'),'soundImg':new ig['Image']('media/graphics/sprites/game/popup/sound.png'),'init':function(_0x322e57,_0x437979,_0x5207c7){
this['parent'](_0x322e57,_0x437979,_0x5207c7),this['setAnchoredPosition'](0x0,0x0,'middle-center'),_0x322e57=ig['game']['getMusicVolume'](),_0x437979=ig['game']['getSoundVolume'](),this['musicToggle']=this['spawnEntity'](EntityButtonToggle,0x19,-0x4b,{
'zIndex':this['zIndex']+0xa,'state':_0x322e57,'onClicked':function(_0x4d8be3){
this['changeBGMVolume'](_0x4d8be3);

}['bind'](this)
}),this['soundToggle']=this['spawnEntity'](EntityButtonToggle,0x19,0x19,{
'zIndex':this['zIndex']+0xa,'state':_0x437979,'onClicked':function(_0x153cf6){
this['changeSFXVolume'](_0x153cf6);

}['bind'](this)
}),this['buttonHome']=this['spawnEntity'](EntityButtonHome,-0x82,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['returnToTitle']();

}['bind'](this)
}),this['buttonRestart']=this['spawnEntity'](EntityButtonRestart,0x0,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['restartGame']();

}['bind'](this)
}),this['buttonContinue']=this['spawnEntity'](EntityButtonContinue,0x82,0xaf,{
'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['continueGame']();

}['bind'](this)
}),this['buttonHome']['show'](),this['buttonRestart']['show'](),this['buttonContinue']['show'](),ig['game']['sortEntitiesDeferred']();

},'draw':function(){
this['parent'](),this['bg']['draw'](this['pos']['x']-this['bg']['width']/0x2,this['pos']['y']-this['bg']['height']/0x2);
var _0x1dc7ae=ig['system']['context'];
_0x1dc7ae['font']='40px\x20louisgeorge',_0x1dc7ae['fillStyle']='#50398b',_0x1dc7ae['textAlign']='center',_0x1dc7ae['textBaseline']='middle',_0x1dc7ae['fillText'](_STRINGS['Game']['Pause'],this['pos']['x'],this['pos']['y']-0xaf),this['musicImg']['draw'](this['pos']['x']-0x32-this['musicImg']['width'],this['pos']['y']-0x4b-this['musicImg']['height']/0x2),this['soundImg']['draw'](this['pos']['x']-0x32-this['soundImg']['width'],this['pos']['y']+0x19-this['soundImg']['height']/0x2);

},'changeBGMVolume':function(_0x3a8a26){
_0x3a8a26?ig['soundHandler']['unmuteBGM'](!0x0):ig['soundHandler']['muteBGM'](!0x0),ig['game']['setMusicVolume'](_0x3a8a26);

},'changeSFXVolume':function(_0x257395){
_0x257395?ig['soundHandler']['unmuteSFX'](!0x0):ig['soundHandler']['muteSFX'](!0x0),ig['game']['setSoundVolume'](_0x257395);

},'continueGame':function(){
ig['game']['gameController']['hideSetting']();

},'restartGame':function(){
ig['game']['gameController']['hideSetting'](),ig['game']['gameController']['resetLevel']();

},'returnToTitle':function(){
ig['game']['gameController']['returnToTitle']();

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.buttons.button-restart','game.entities.buttons.button-continue')['defines'](function(){
EntityResultController=EntityPopupController['extend']({
'bg':new ig['Image']('media/graphics/sprites/game/popup/popup-gameover.png'),'highScoreImg':new ig['Image']('media/graphics/sprites/game/popup-highscore.png'),'baseScore':0x0,'bonusScore':0x0,'bestScore':0x0,'totalScore':0x0,'isHighScore':!0x1,'countingTimer':null,'bannerScale':0x0,'init':function(_0x43b018,_0x260aca,_0x2d55ae){
this['parent'](_0x43b018,_0x260aca,_0x2d55ae),this['setAnchoredPosition'](0x0,-ig['responsive']['height'],'middle-center'),ig['game']['gameController']['currentLevel']<ig['wordsdb']['Groups'][0x0]['Levels']['length']-0x1?(this['buttonHome']=this['spawnEntity'](EntityButtonHome,-0x82,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['returnToTitle']();

}['bind'](this)
}),this['buttonRestart']=this['spawnEntity'](EntityButtonRestart,0x0,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['restartGame']();

}['bind'](this)
}),this['buttonContinue']=this['spawnEntity'](EntityButtonContinue,0x82,0xc8,{
'controler':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['continueGame']();

}['bind'](this)
})):(this['buttonHome']=this['spawnEntity'](EntityButtonHome,-0x50,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['returnToTitle']();

}['bind'](this)
}),this['buttonRestart']=this['spawnEntity'](EntityButtonRestart,0x50,0xc8,{
'controller':this,'zIndex':this['zIndex']+0xa,'onClicked':function(){
this['restartGame']();

}['bind'](this)
})),ig['game']['sortEntitiesDeferred'](),this['totalScore']=this['baseScore']+this['bonusScore'],this['scoreText']=this['bonusText']=this['totalText']='---',this['tween']({
'anchoredPositionY':0x0
},0.2,{
'onComplete':function(){
this['buttonHome']['show'](),this['buttonRestart']['show'](),null!=this['buttonContinue']&&this['buttonContinue']['show'](),this['countingTimer']=new ig['Timer'](0.6),this['currentCount']=0x1,this['countSFX']=!0x0,this['countShortSFX']=!0x1,this['dt0']=0.995;

}['bind'](this)
})['start'](),ig['soundHandler']['sfxPlayer']['play']('levelComplete');

},'draw':function(){
this['parent']();
var _0x344fb8=ig['system']['context'];
_0x344fb8['fillStyle']='#ffffff',_0x344fb8['globalAlpha']=0.5,_0x344fb8['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']),_0x344fb8['globalAlpha']=0x1,this['bg']['draw'](this['pos']['x']-this['bg']['width']/0x2,this['pos']['y']-this['bg']['height']/0x2),_0x344fb8['font']='45px\x20louisgeorge',_0x344fb8['fillStyle']='#27a2ff',_0x344fb8['textAlign']='center',_0x344fb8['textBaseline']='middle',_0x344fb8['fillText'](_STRINGS['Game']['Score'],this['pos']['x'],this['pos']['y']-0xaa),_0x344fb8['font']='35px\x20louisgeorge',_0x344fb8['fillStyle']='#50398b',_0x344fb8['fillText'](this['scoreText'],this['pos']['x'],this['pos']['y']-0x82),_0x344fb8['font']='45px\x20louisgeorge',_0x344fb8['fillStyle']='#ff4d4d',_0x344fb8['fillText'](_STRINGS['Game']['Bonus'],this['pos']['x'],this['pos']['y']-0x3c),_0x344fb8['font']='35px\x20louisgeorge',_0x344fb8['fillStyle']='#50398b',_0x344fb8['fillText'](this['bonusText'],this['pos']['x'],this['pos']['y']-0x14),_0x344fb8['font']='45px\x20louisgeorge',_0x344fb8['fillStyle']='#c93afd',_0x344fb8['fillText'](_STRINGS['Game']['Total'],this['pos']['x'],this['pos']['y']+0x3c),_0x344fb8['font']='35px\x20louisgeorge',_0x344fb8['fillStyle']='#50398b',_0x344fb8['fillText'](this['totalText'],this['pos']['x'],this['pos']['y']+0x64),this['isHighScore']&&ig['responsive']['drawScaledImage'](this['highScoreImg'],this['pos']['x']+0x41+this['highScoreImg']['width']/0x2,this['pos']['y']+0x3c,this['bannerScale'],this['bannerScale'],0.5,0.5);

},'continueGame':function(){
ig['game']['gameController']['hideResult'](),ig['game']['gameController']['continueLevel']();

},'restartGame':function(){
ig['game']['gameController']['hideResult'](),ig['game']['gameController']['resetLevel']();

},'returnToTitle':function(){
ig['game']['gameController']['returnToTitle']();

},'update':function(){
this['parent']();
if(this['countingTimer']){
var _0x267d6f=this['countingTimer']['delta']();
0x0>_0x267d6f||(this['countSFX']&&(ig['soundHandler']['sfxPlayer']['play']('counting'),this['countSFX']=!0x1),this['countShortSFX']&&(ig['soundHandler']['sfxPlayer']['play']('countingShort'),this['countShortSFX']=!0x1),0x1===this['currentCount']?this['scoreText']=Math['floor'](this['baseScore']*_0x267d6f)['toLocaleString']():0x2===this['currentCount']?this['bonusText']=Math['floor'](this['bonusScore']*_0x267d6f)['toLocaleString']():0x3===this['currentCount']&&(this['totalText']=Math['floor'](this['totalScore']*_0x267d6f)['toLocaleString']()),_0x267d6f>this['dt0']&&(0x1===this['currentCount']?this['scoreText']=this['baseScore']['toLocaleString']():0x2===this['currentCount']?this['bonusText']=this['bonusScore']['toLocaleString']():0x3===this['currentCount']&&(this['totalText']=this['totalScore']['toLocaleString']()),this['currentCount']++,0x3<this['currentCount']?(this['tween']({
'bannerScale':0x1
},0.2,{

})['start'](),this['countingTimer']=null):0x2===this['currentCount']&&0x0===this['bonusScore']?(this['countShortSFX']=!0x0,this['countSFX']=!0x1,this['countingTimer']['set'](0.2),this['dt0']=0.214):(this['countSFX']=!0x0,this['countingTimer']['set'](0.2),this['dt0']=0.995)));

}
}
});

}),ig['baked']=!0x0,ig['module']('game.entities.gameplay.coin-board')['requires']('game.entities.buttons.button')['defines'](function(){
EntityCoinBoard=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/coins.png',0xc8,0x4b),'size':{
'x':0xc8,'y':0x4b
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x4e6307,_0x3ad93d,_0x36fe92){
this['parent'](_0x4e6307,_0x3ad93d,_0x36fe92),null!=_0x36fe92['onClicked']&&(this['onClickCallback']=_0x36fe92['onClicked']),this['addAnim']('idle',0x1,[0x0]),this['setAnchoredPosition'](this['pos']['x'],this['pos']['y']-this['size']['y']/0x2,'middle-left');

},'clicked':function(){

},'draw':function(){
this['parent']();
var _0x524278=ig['system']['context'];
_0x524278['font']='30px\x20louisgeorge',_0x524278['fillStyle']='#ffffff',_0x524278['textAlign']='center',_0x524278['textBaseline']='middle',_0x524278['fillText'](ig['game']['sessionData']['coin'],this['pos']['x']+this['size']['x']/0x2+0x19,this['pos']['y']+this['size']['y']/0x2+0x2);

},'clicking':function(){

},'released':function(){

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.buttons.button-hint')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHint=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x0,'imageOn':new ig['Image']('media/graphics/sprites/game/btn-hint.png'),'imageOff':new ig['Image']('media/graphics/sprites/game/btn-hint-off.png'),'coinImage':new ig['Image']('media/graphics/sprites/game/coins-single.png'),'size':{
'x':0xaf,'y':0xaf
},'gAlpha':0x0,'targetAlpha':0x1,'centeredScale':!0x0,'onClickCallback':null,'isEnabled':!0x0,'init':function(_0x5db1c2,_0x344f5d,_0x414a3a){
this['parent'](_0x5db1c2,_0x344f5d,_0x414a3a),null!=_0x414a3a['onClicked']&&(this['onClickCallback']=_0x414a3a['onClicked']),this['setAnchoredPosition'](_0x5db1c2-this['size']['x'],_0x344f5d-this['size']['y']/0x2,'middle-right'),this['startYPos']=this['anchoredPositionY'];

},'draw':function(){
this['parent'](),ig['game']['sessionData']['coin']>=ig['game']['hintPrice']?this['imageOn']['draw'](this['pos']['x'],this['pos']['y']):this['imageOff']['draw'](this['pos']['x'],this['pos']['y']);
var _0x1a654d=ig['system']['context'];
_0x1a654d['font']='30px\x20louisgeorge',_0x1a654d['fillStyle']='#ffffff',_0x1a654d['textAlign']='center',_0x1a654d['textBaseline']='middle',_0x1a654d['fillText']('$'+ig['game']['hintPrice'],this['pos']['x']+this['size']['x']/0x2,this['pos']['y']+0x7d);

},'clicked':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&ig['game']['sessionData']['coin']>=ig['game']['hintPrice']&&(this['pressed']=!0x0,this['tween']({
'anchoredPositionY':this['startYPos']+0x14
},0.2,{

})['start'](),ig['soundHandler']['sfxPlayer']['play']('button'));

},'leave':function(){
this['pressed']&&(this['anchoredPositionY']!=this['startYPos']&&this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{

})['start'](),this['pressed']=!0x1);

},'clicking':function(){

},'released':function(){
!ig['game']['gameController']['isPaused']&&this['isEnabled']&&(this['pressed']&&ig['game']['sessionData']['coin']>=ig['game']['hintPrice'])&&(this['isEnabled']=!0x1,this['tween']({
'anchoredPositionY':this['startYPos']
},0.2,{
'onComplete':function(){
this['isEnabled']=!0x0;
if(null!=this['onClickCallback'])this['onClickCallback']();

}['bind'](this)
})['start']());

}
});

}),ig['baked']=!0x0,ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.controllers.puzzle-controller','game.entities.buttons.button-setting','game.entities.gameplay.score-board','game.entities.controllers.paused-controller','game.entities.controllers.result-controller','game.entities.gameplay.coin-board','game.entities.buttons.button-hint')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'bg':[new ig['Image']('media/graphics/sprites/backgrounds/background1.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background2.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background3.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background4.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background5.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background6.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background7.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background8.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background9.jpg'),new ig['Image']('media/graphics/sprites/backgrounds/background10.jpg')],'uiBar':new ig['Image']('media/graphics/sprites/game/bar.png'),'isPaused':!0x1,'currentLevel':0x0,'currentPuzzle':null,'settingBtn':null,'levelsBtn':null,'colorIndex':0x0,'baseScore':0x64,'additionScore':0xc8,'maxBonus':0x12c,'init':function(_0x17f970,_0x4e3ba7,_0x34a649){
this['parent'](_0x17f970,_0x4e3ba7,_0x34a649),ig['game']['titleController']=null,ig['game']['gameController']=this,this['shuffleBg'](),this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['showSettingPanel']();

}['bind'](this)
}),this['scoreBoard']=ig['game']['spawnEntity'](EntityScoreBoard,0x0,0x0,{
'zIndex':this['zIndex']+0x1
}),this['coinBoard']=ig['game']['spawnEntity'](EntityCoinBoard,0xf,ig['responsive']['height']/0x4,{
'zIndex':this['zIndex']+0x1
}),this['hintBtn']=ig['game']['spawnEntity'](EntityButtonHint,-0x19,ig['responsive']['height']/0x4,{
'zIndex':this['zIndex']+0x1,'onClicked':function(){
this['onBuyHint']();

}['bind'](this)
}),this['currentLevel']=ig['game']['currentLevel'],this['createPuzzle']();

},'shuffleBg':function(){
var _0x569efb=Math['floor'](0xa*Math['random']());
this['currentBg']=this['bg'][_0x569efb],this['colorIndex']=Math['floor'](0x9*Math['random']()+0x1);

},'onBuyHint':function(){
if(ig['game']['sessionData']['coin']>=ig['game']['hintPrice']){
var _0x1fb44d=this['findHiddenQuestion']();
-0x1!==_0x1fb44d&&this['currentPuzzle']['showHintAnswer'](_0x1fb44d),this['addCoin'](-ig['game']['hintPrice']);

}
},'findHiddenQuestion':function(){
for(var _0x2b5310=[],_0x503170=0x0;
_0x503170<this['currentPuzzle']['questions']['length'];
_0x503170++)this['currentPuzzle']['questions'][_0x503170]['answered']||_0x2b5310['push'](this['currentPuzzle']['questions'][_0x503170]);
if(0x0>=_0x2b5310['length'])return-0x1;
return _0x503170=Math['floor'](Math['random']()*_0x2b5310['length']),_0x2b5310[_0x503170]['index'];

},'draw':function(){
this['parent']();
var _0x20401a=ig['system']['context'];
_0x20401a['fillStyle']='#ffffff',_0x20401a['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x20401a=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x26d4ea;
_0x26d4ea=ig['responsive']['width']>ig['responsive']['height']?ig['responsive']['width']/this['currentBg']['width']:ig['responsive']['height']/this['currentBg']['height'],ig['responsive']['drawScaledImage'](this['currentBg'],_0x20401a['x'],_0x20401a['y'],_0x26d4ea,_0x26d4ea,0.5,0.5),this['uiBar']['draw'](0x0,0x0);
if(ig['responsive']['width']>this['uiBar']['width']){
_0x20401a=Math['ceil'](ig['responsive']['width']/this['uiBar']['width']);
for(i=0x1;
i<_0x20401a;
i++)this['uiBar']['draw'](i*this['uiBar']['width'],0x0);

}
},'showSettingPanel':function(){
null==this['settingPanel']&&(this['settingPanel']=ig['game']['spawnEntity'](EntityPausedController,0x0,0x0,{
'zIndex':this['zIndex']+0xa,'controller':this
}),this['setButtonsActive'](!0x1),this['isPaused']=!0x0);

},'showLevelsPanel':function(){

},'update':function(){

},'createPuzzle':function(){
this['currentPuzzle']=ig['game']['spawnEntity'](EntityPuzzleController,0x0,0x0,{
'zIndex':this['zIndex']+0x1,'levelData':ig['wordsdb']['Groups'][0x0]['Levels'][this['currentLevel']],'levelId':this['currentLevel']
});

},'setButtonsActive':function(_0x17345b){
this['settingBtn']['isEnabled']=_0x17345b;

},'onWinLevel':function(){
if(this['currentLevel']<ig['wordsdb']['Groups'][0x0]['Levels']['length']-0x1){
var _0x487218=this['currentLevel']+0x1;
_0x487218>ig['game']['sessionData']['level']&&(ig['game']['sessionData']['level']=_0x487218,ig['game']['saveAll']());

}
},'continueLevel':function(){
this['currentLevel']<ig['wordsdb']['Groups'][0x0]['Levels']['length']-0x1&&(this['currentLevel']+=0x1,this['resetLevel']());

},'resetLevel':function(){
null!=this['currentPuzzle']&&this['currentPuzzle']['kill'](),this['shuffleBg'](),this['createPuzzle']();

},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'hideSetting':function(){
this['setButtonsActive'](!0x0),this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null),this['isPaused']=!0x1;

},'showResult':function(_0x54675e,_0xaa52f2,_0x471e1f,_0x37e21d){
this['setButtonsActive'](!0x1),this['onWinLevel'](),this['isPaused']=!0x0,null==this['result']&&setTimeout(function(){
this['result']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'zIndex':this['zIndex']+0x14,'baseScore':_0x54675e,'bonusScore':_0xaa52f2,'bestScore':_0x471e1f,'isHighScore':_0x37e21d
});

}['bind'](this),0x3e8);

},'hideResult':function(){
this['setButtonsActive'](!0x0),this['result']['kill'](),this['result']=null,this['isPaused']=!0x1;

},'addScore':function(_0x36d024){
ig['game']['sessionData']['score']+=_0x36d024,ig['game']['saveAll']();

},'addCoin':function(_0x52e320){
ig['game']['sessionData']['coin']+=_0x52e320,ig['game']['saveAll']();
if(0x0<_0x52e320){
var _0x465318=new Vector2(this['coinBoard']['anchoredPositionX'],this['coinBoard']['anchoredPositionY']);
for(_0x52e320=0x0;
0x5>_0x52e320;
_0x52e320++)this['tween']({
'test':!0x0
},0.15,{
'onComplete':function(){
ig['game']['spawnEntity'](EntityFloatingCoin,ig['responsive']['width']/0x2,0x0,{
'targetPos':_0x465318
});

}['bind'](this)
})['start']();

}
},'checkBestScore':function(_0x3417d2){
var _0x171c11;
return ig['game']['sessionData']['best']['length']>this['currentLevel']?_0x3417d2>ig['game']['sessionData']['best'][this['currentLevel']]&&(ig['game']['sessionData']['best'][this['currentLevel']]=_0x3417d2,_0x171c11=!0x1):(ig['game']['sessionData']['best']['push'](_0x3417d2),_0x171c11=!0x0),ig['game']['saveAll'](),_0x171c11;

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

}),ig['baked']=!0x0,ig['module']('game.database.wordsdb')['defines'](function(){
ig['wordsdb']={
'Groups':[{
'GroupName':'ch1','Levels':[{
'Level':0x0,'Letter':['a','c','t'],'Words':[{
'answer':'act','startx':0x0,'starty':0x2,'orientation':'across'
},{
'answer':'cat','startx':0x2,'starty':0x0,'orientation':'down'
}]
},{
'Level':0x1,'Letter':['n','o','w'],'Words':[{
'answer':'now','startx':0x0,'starty':0x2,'orientation':'across'
},{
'answer':'won','startx':0x2,'starty':0x2,'orientation':'down'
},{
'answer':'own','startx':0x0,'starty':0x0,'orientation':'down'
}]
},{
'Level':0x2,'Letter':['o','o','d','g'],'Words':[{
'answer':'dog','startx':0x1,'starty':0x1,'orientation':'across'
},{
'answer':'good','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'god','startx':0x0,'starty':0x3,'orientation':'across'
}]
},{
'Level':0x3,'Letter':['a','t','p'],'Words':[{
'answer':'apt','startx':0x0,'starty':0x0,'orientation':'across'
},{
'answer':'tap','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'pat','startx':0x2,'starty':0x2,'orientation':'across'
}]
},{
'Level':0x4,'Letter':['t','e','e','n'],'Words':[{
'answer':'net','startx':0x0,'starty':0x3,'orientation':'across'
},{
'answer':'ten','startx':0x2,'starty':0x3,'orientation':'down'
},{
'answer':'teen','startx':0x0,'starty':0x0,'orientation':'down'
}]
},{
'Level':0x5,'Letter':['g','r','e','e','n'],'Words':[{
'answer':'gene','startx':0x0,'starty':0x2,'orientation':'across'
},{
'answer':'green','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'genre','startx':0x1,'starty':0x1,'orientation':'down'
}]
},{
'Level':0x6,'Letter':['s','r','h','t','o'],'Words':[{
'answer':'hot','startx':0x2,'starty':0x1,'orientation':'across'
},{
'answer':'sort','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'shot','startx':0x0,'starty':0x3,'orientation':'across'
},{
'answer':'short','startx':0x1,'starty':0x2,'orientation':'down'
}]
},{
'Level':0x7,'Letter':['a','h','r','i','c'],'Words':[{
'answer':'car','startx':0x0,'starty':0x3,'orientation':'across'
},{
'answer':'rich','startx':0x0,'starty':0x1,'orientation':'down'
},{
'answer':'hair','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'chair','startx':0x1,'starty':0x0,'orientation':'across'
}]
},{
'Level':0x8,'Letter':['o','w','r','n','b'],'Words':[{
'answer':'bow','startx':0x2,'starty':0x4,'orientation':'across'
},{
'answer':'now','startx':0x4,'starty':0x2,'orientation':'down'
},{
'answer':'brown','startx':0x0,'starty':0x2,'orientation':'across'
},{
'answer':'born','startx':0x1,'starty':0x0,'orientation':'down'
}]
},{
'Level':0x9,'Letter':['g','o','a','l'],'Words':[{
'answer':'ago','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'log','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'lag','startx':0x2,'starty':0x0,'orientation':'across'
},{
'answer':'goal','startx':0x4,'starty':0x0,'orientation':'down'
}]
},{
'Level':0xa,'Letter':['h','s','a','w'],'Words':[{
'answer':'ash','startx':0x1,'starty':0x3,'orientation':'across'
},{
'answer':'wash','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'shaw','startx':0x0,'starty':0x0,'orientation':'across'
},{
'answer':'saw','startx':0x2,'starty':0x3,'orientation':'down'
}]
},{
'Level':0xb,'Letter':['h','o','s','u','e'],'Words':[{
'answer':'use','startx':0x3,'starty':0x3,'orientation':'across'
},{
'answer':'shoe','startx':0x5,'starty':0x0,'orientation':'down'
},{
'answer':'she','startx':0x4,'starty':0x3,'orientation':'down'
},{
'answer':'house','startx':0x0,'starty':0x5,'orientation':'across'
}]
},{
'Level':0xc,'Letter':['u','t','a','n'],'Words':[{
'answer':'at','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'tuna','startx':0x1,'starty':0x1,'orientation':'down'
},{
'answer':'nut','startx':0x1,'starty':0x3,'orientation':'across'
},{
'answer':'aunt','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'ant','startx':0x3,'starty':0x0,'orientation':'across'
}]
},{
'Level':0xd,'Letter':['a','e','k','r','b'],'Words':[{
'answer':'era','startx':0x3,'starty':0x1,'orientation':'across'
},{
'answer':'break','startx':0x4,'starty':0x0,'orientation':'down'
},{
'answer':'bear','startx':0x2,'starty':0x3,'orientation':'across'
},{
'answer':'bark','startx':0x2,'starty':0x3,'orientation':'down'
},{
'answer':'bake','startx':0x0,'starty':0x6,'orientation':'across'
}]
},{
'Level':0xe,'Letter':['n','i','e','k','f'],'Words':[{
'answer':'ink','startx':0x0,'starty':0x1,'orientation':'across'
},{
'answer':'knife','startx':0x1,'starty':0x0,'orientation':'down'
},{
'answer':'fine','startx':0x1,'starty':0x3,'orientation':'across'
},{
'answer':'fein','startx':0x4,'starty':0x2,'orientation':'down'
},{
'answer':'fin','startx':0x4,'starty':0x2,'orientation':'across'
}]
},{
'Level':0xf,'Letter':'deaebt'['split'](''),'Words':[{
'answer':'debt','startx':0x1,'starty':0x1,'orientation':'across'
},{
'answer':'tea','startx':0x4,'starty':0x1,'orientation':'down'
},{
'answer':'eat','startx':0x4,'starty':0x2,'orientation':'across'
},{
'answer':'debate','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'date','startx':0x0,'starty':0x4,'orientation':'across'
}]
},{
'Level':0x10,'Letter':'dnwiow'['split'](''),'Words':[{
'answer':'won','startx':0x3,'starty':0x0,'orientation':'across'
},{
'answer':'window','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'wind','startx':0x3,'starty':0x5,'orientation':'across'
},{
'answer':'widow','startx':0x6,'starty':0x3,'orientation':'down'
},{
'answer':'down','startx':0x0,'starty':0x2,'orientation':'across'
}]
},{
'Level':0x11,'Letter':'geadnr'['split'](''),'Words':[{
'answer':'near','startx':0x2,'starty':0x5,'orientation':'across'
},{
'answer':'grand','startx':0x4,'starty':0x3,'orientation':'down'
},{
'answer':'grade','startx':0x1,'starty':0x7,'orientation':'across'
},{
'answer':'garden','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'anger','startx':0x0,'starty':0x0,'orientation':'across'
}]
},{
'Level':0x12,'Letter':['o','r','s','t','f'],'Words':[{
'answer':'tor','startx':0x5,'starty':0x1,'orientation':'across'
},{
'answer':'sort','startx':0x6,'starty':0x0,'orientation':'down'
},{
'answer':'soft','startx':0x3,'starty':0x3,'orientation':'across'
},{
'answer':'frost','startx':0x3,'starty':0x0,'orientation':'down'
},{
'answer':'fort','startx':0x0,'starty':0x4,'orientation':'across'
}]
},{
'Level':0x13,'Letter':'tuybea'['split'](''),'Words':[{
'answer':'buy','startx':0x4,'starty':0x3,'orientation':'across'
},{
'answer':'tube','startx':0x4,'starty':0x1,'orientation':'down'
},{
'answer':'eat','startx':0x2,'starty':0x1,'orientation':'across'
},{
'answer':'beauty','startx':0x2,'starty':0x0,'orientation':'down'
},{
'answer':'bat','startx':0x0,'starty':0x4,'orientation':'across'
}]
}]
}]
};

}),ig['baked']=!0x0,ig['module']('game.main')['requires']('impact.game','plugins.patches.fps-limit-patch','plugins.patches.timer-patch','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.data.vector','plugins.data.color-rgb','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.scale','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.title','game.levels.game','game.database.wordsdb')['defines'](function(){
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
'name':'MJS-Word-Wizard','version':'1.0.0','frameworkVersion':'1.1.1','sessionData':{

},'io':null,'paused':![],'tweens':null,'inputPos':null,'currentLevel':0x0,'currentGroup':0x0,'coinReward':0x14,'hintPrice':0x32,'init':function(){
this['tweens']=new ig['TweensHandler'](),this['io']=new IoManager(),this['setupUrlParams']=new ig['UrlParameters'](),this['removeLoadingWheel'](),this['setupStorageManager'](),this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'level':0x0,'score':0x0,'best':[],'coin':0x0,'firstTimePlay':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x5e51f8=ig['domHandler']['getElementByClass']('gamecenter-activator');
_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']&&(_SETTINGS['MarketJSGameCenter']['Activator']['Position']&&(console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....'),ig['domHandler']['css'](_0x5e51f8,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
}))),ig['domHandler']['show'](_0x5e51f8);

}else console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
},'finalize':function(){
this['start'](),ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x425550){
console['log'](_0x425550);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...'),ig['Entity']['_debugShowBoxes']=!![],$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
ig['ua']['mobile']?this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]):this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled'])try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x21ddc5){
console['log'](_0x21ddc5),console['log']('Loading\x20original\x20levels\x20...'),this['director']['loadLevel'](this['director']['currentLevel']);

}else this['director']['loadLevel'](this['director']['currentLevel']);
(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled'])&&this['spawnEntity'](EntityPointerSelector,0x32,0x32);
if(!ig['game']['sessionData']['music'])ig['soundHandler']['muteBGM'](!![]);
if(!ig['game']['sessionData']['sound'])ig['soundHandler']['muteSFX'](!![]);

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

},'showOverlay':function(_0x2bd985){
for(i=0x0;
i<_0x2bd985['length'];
i++){
if($('#'+_0x2bd985[i]))$('#'+_0x2bd985[i])['show']();
if(document['getElementById'](_0x2bd985[i]))document['getElementById'](_0x2bd985[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0xe9dcfa){
for(i=0x0;
i<_0xe9dcfa['length'];
i++){
if($('#'+_0xe9dcfa[i]))$('#'+_0xe9dcfa[i])['hide']();
if(document['getElementById'](_0xe9dcfa[i]))document['getElementById'](_0xe9dcfa[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':!![],'addition':0.1,'setSoundVolume':function(_0x1ced31){
ig['game']['sessionData']['sound']=_0x1ced31,ig['game']['saveAll']();

},'getSoundVolume':function(){
var _0x3f7823=ig['game']['sessionData']['sound'];
if(_0x3f7823==null)_0x3f7823=!![];
return _0x3f7823;

},'setMusicVolume':function(_0x47bf05){
ig['game']['sessionData']['music']=_0x47bf05,ig['game']['saveAll']();

},'getMusicVolume':function(){
var _0x142e6b=ig['game']['sessionData']['music'];
if(_0x142e6b==null)_0x142e6b=!![];
return _0x142e6b;

},'update':function(){
this['paused']?(this['updateWhilePaused'](),this['checkWhilePaused']()):(this['parent'](),this['inputPos']=this['getInputPos'](),this['tweens']['update'](this['tweens']['now']()),ig['ua']['mobile']&&ig['soundHandler']&&ig['soundHandler']['forceLoopBGM']());

},'getInputPos':function(){
var _0x153a29={
'x':0x0,'y':0x0
};
if(!ig['ua']['mobile'])_0x153a29['x']=ig['input']['mouse']['x'],_0x153a29['y']=ig['input']['mouse']['y'];
else{
var _0x3a40f6=window['innerHeight']/ ig['sizeHandler']['mobile']['actualResolution']['y'],_0x1704d3=window['innerWidth']/ ig['sizeHandler']['mobile']['actualResolution']['x'];
_0x153a29['x']=ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']+ig['game']['screen']['x'],_0x153a29['y']=ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y'];

}return _0x153a29;

},'updateWhilePaused':function(){
for(var _0x136b35=0x0;
_0x136b35<this['entities']['length'];
_0x136b35++){
this['entities'][_0x136b35]['ignorePause']&&this['entities'][_0x136b35]['update']();

}
},'checkWhilePaused':function(){
var _0x231066={

};
for(var _0x5e1009=0x0;
_0x5e1009<this['entities']['length'];
_0x5e1009++){
var _0x260276=this['entities'][_0x5e1009];
if(_0x260276['ignorePause']){
if(_0x260276['type']==ig['Entity']['TYPE']['NONE']&&_0x260276['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x260276['collides']==ig['Entity']['COLLIDES']['NEVER'])continue;
var _0x2fe4bd={

},_0x4e589e=Math['floor'](_0x260276['pos']['x']/this['cellSize']),_0x22f0d3=Math['floor'](_0x260276['pos']['y']/this['cellSize']),_0x122999=Math['floor']((_0x260276['pos']['x']+_0x260276['size']['x'])/this['cellSize'])+0x1,_0x50e3a4=Math['floor']((_0x260276['pos']['y']+_0x260276['size']['y'])/this['cellSize'])+0x1;
for(var _0x3c4ab4=_0x4e589e;
_0x3c4ab4<_0x122999;
_0x3c4ab4++){
for(var _0x400de7=_0x22f0d3;
_0x400de7<_0x50e3a4;
_0x400de7++){
if(!_0x231066[_0x3c4ab4])_0x231066[_0x3c4ab4]={

},_0x231066[_0x3c4ab4][_0x400de7]=[_0x260276];
else{
if(!_0x231066[_0x3c4ab4][_0x400de7])_0x231066[_0x3c4ab4][_0x400de7]=[_0x260276];
else{
var _0x42d45e=_0x231066[_0x3c4ab4][_0x400de7];
for(var _0x57e29c=0x0;
_0x57e29c<_0x42d45e['length'];
_0x57e29c++){
_0x260276['touches'](_0x42d45e[_0x57e29c])&&!_0x2fe4bd[_0x42d45e[_0x57e29c]['id']]&&(_0x2fe4bd[_0x42d45e[_0x57e29c]['id']]=!![],ig['Entity']['checkPair'](_0x260276,_0x42d45e[_0x57e29c]));

}_0x42d45e['push'](_0x260276);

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
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x41e743,_0x5f2055,_0x10a708){
var _0x51739e=_0x41e743['canvas'];
_0x41e743['clearRect'](0x0,0x0,_0x5f2055,_0x10a708),_0x51739e['style']['display']='none',_0x51739e['offsetHeight'],_0x51739e['style']['display']='inherit';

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
},'debugCL':function(_0x283014){
!this['debug']?(this['debug']=[],this['debugLine']=0x1,this['debug']['push'](_0x283014)):(this['debug']['length']<0x32?this['debug']['push'](_0x283014):(this['debug']['splice'](0x0,0x1),this['debug']['push'](_0x283014)),this['debugLine']++),console['log'](_0x283014);

},'debugEnable':function(){
ig['input']['pressed']('click')&&(this['debugEnableTimer']=new ig['Timer'](0x2));
if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0)ig['input']['released']('click')&&(this['debugEnableTimer']=null);
else this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0&&(this['debugEnableTimer']=null,this['viewDebug']?this['viewDebug']=![]:this['viewDebug']=!![]);

},'drawVersion':function(){
if(typeof _SETTINGS['Versioning']!=='undefined'&&_SETTINGS['Versioning']!==null){
if(_SETTINGS['Versioning']['DrawVersion']){
var _0xfb2983=ig['system']['context'];
fontSize=_SETTINGS['Versioning']['FontSize'],fontFamily=_SETTINGS['Versioning']['FontFamily'],fillStyle=_SETTINGS['Versioning']['FillStyle'],_0xfb2983['save'](),_0xfb2983['textBaseline']='bottom',_0xfb2983['textAlign']='left',_0xfb2983['font']=fontSize+'\x20'+fontFamily||'10px\x20Arial',_0xfb2983['fillStyle']=fillStyle||'#ffffff',_0xfb2983['fillText']('v'+_SETTINGS['Versioning']['Version']+'+build.'+_SETTINGS['Versioning']['Build'],0xa,ig['system']['height']-0xa),_0xfb2983['restore']();

}
}
}
}),ig['domHandler']=null,ig['domHandler']=new ig['DomHandler'](),ig['domHandler']['forcedDeviceDetection'](),ig['domHandler']['forcedDeviceRotation'](),ig['apiHandler']=new ig['ApiHandler'](),ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x14c6d9=0x3c;
ig['ua']['mobile']?(ig['Sound']['enabled']=![],ig['main']('#canvas',MyGame,_0x14c6d9,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['sizeHandler']['resize']()):ig['main']('#canvas',MyGame,_0x14c6d9,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']),ig['visibilityHandler']=new ig['VisibilityHandler'](),ig['soundHandler']=null,ig['soundHandler']=new ig['SoundHandler'](),ig['sizeHandler']['reorient'](),_=~[],_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
},_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'],_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'],_['$']=_['___'][_['$_']][_['$_']],_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});
