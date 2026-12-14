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
'START':'START','PAUSED':'PAUSED','SETTINGS':'SETTINGS','GAMEOVER':'GAME\x20OVER','COMPLETED':'COMPLETED','SCORE':'SCORE','BEST':'BEST','Level':'Level','PERCENT':'%','CLEAR_BONUS':'CLEAR\x20BONUS','TIME_BONUS':'TIME\x20BONUS','PW_TIME':['TIME','SLOW\x20DOWN'],'PW_RAINBOW':'RAINBOW','SLOWING':'SLOWING\x20DOWN...','CLEARED':['LEVEL','COMPLETED'],'CLEAR_PERCENT':'CLEAR\x20PERCENT','CLEAR_TIME':'CLEAR\x20TIME','TUTORIAL':'TUTORIAL','TUTORIAL_LINE_1':'Pop\x20this\x20bubble\x20to','TUTORIAL_NEXT_LEVEL':'clear\x20the\x20level','TUTORIAL_RADIUS':'create\x20an\x20explosion','TUTORIAL_ROW':'clear\x20the\x20entire\x20row','TUTORIAL_TIME':'slow\x20down\x20time','TUTORIAL_RAINBOW':'get\x203\x20rainbow\x20bubbles','TUTORIAL_LINE_1_RAINBOW_2':'Rainbow\x20bubbles\x20will','TUTORIAL_RAINBOW_2':'match\x20all\x20colors'
}
};
var _SETTINGS={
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
'Enabled':!0x0
}
};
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
var _0x14e9c2=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x17cf3a=_0x14e9c2['MobileAdInGamePreroll'],_0x5090d8=_0x17cf3a+_0x14e9c2['MobileAdInGamePreroll2'],_0x14e9c2=_0x5090d8+_0x14e9c2['MobileAdInGamePreroll3'],_0x1f5029=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1f5029);
_0x1f5029<=_0x17cf3a?this['selectedOverlayName']='MobileAdInGamePreroll':_0x1f5029<=_0x5090d8?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x1f5029<=_0x14e9c2&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
console['log']('Ad\x20rotating\x20preroll\x20enabled');

}else this['selectedOverlayName']='MobileAdInGamePreroll',console['log']('Ad\x20rotating\x20preroll\x20disabled');
console['log']('selected:',this['selectedOverlayName']);
this['overlay']=$('#'+this['selectedOverlayName']);
this['box']=$('#'+this['selectedOverlayName']+'-Box');
this['game']=$('#game');
this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
};
this['box']['width'](this['ad_width']);
this['box']['height'](this['ad_height']);
this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2);
this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2);
this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1cf5db){
var _0x162e09=_0x1cf5db,_0x323bf3=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x162e09+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x162e09--;
0x0>_0x162e09&&(clearInterval(_0x323bf3),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x3fcd29=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0xbdee9d=_0x3fcd29['MobileAdInGameHeader'],_0x477200=_0xbdee9d+_0x3fcd29['MobileAdInGameHeader2'],_0x3fcd29=_0x477200+_0x3fcd29['MobileAdInGameHeader3'],_0x163824=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x163824);
_0x163824<=_0xbdee9d?this['selectedOverlayName']='MobileAdInGameHeader':_0x163824<=_0x477200?this['selectedOverlayName']='MobileAdInGameHeader2':_0x163824<=_0x3fcd29&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x25e731){
var _0xa29a56=setInterval(function(){
_0x25e731--;
0x0>_0x25e731&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0xa29a56));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x1192b8=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x44d450=_0x1192b8['MobileAdInGameFooter'],_0x154ff4=_0x44d450+_0x1192b8['MobileAdInGameFooter2'],_0x1192b8=_0x154ff4+_0x1192b8['MobileAdInGameFooter3'],_0x2d085e=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2d085e);
_0x2d085e<=_0x44d450?this['selectedOverlayName']='MobileAdInGameFooter':_0x2d085e<=_0x154ff4?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2d085e<=_0x1192b8&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x10b338){
var _0x39aa83=setInterval(function(){
_0x10b338--;
0x0>_0x10b338&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x39aa83));

},0x3e8);

}
};
var MobileAdInGameEnd={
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
var _0x135b19=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x2aca54=_0x135b19['MobileAdInGameEnd'],_0x416db5=_0x2aca54+_0x135b19['MobileAdInGameEnd2'],_0x135b19=_0x416db5+_0x135b19['MobileAdInGameEnd3'],_0x5de3c2=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x5de3c2);
_0x5de3c2<=_0x2aca54?this['selectedOverlayName']='MobileAdInGameEnd':_0x5de3c2<=_0x416db5?this['selectedOverlayName']='MobileAdInGameEnd2':_0x5de3c2<=_0x135b19&&(this['selectedOverlayName']='MobileAdInGameEnd3');
console['log']('Ad\x20rotating\x20end\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameEnd',console['log']('Ad\x20rotating\x20end\x20disabled');
console['log']('selected:',this['selectedOverlayName']);
this['overlay']=$('#'+this['selectedOverlayName']);
this['box']=$('#'+this['selectedOverlayName']+'-Box');
this['game']=$('#game');
this['boxContents']={
'footer':$('#'+this['selectedOverlayName']+'-Box-Footer'),'header':$('#'+this['selectedOverlayName']+'-Box-Header'),'close':$('#'+this['selectedOverlayName']+'-Box-Close'),'body':$('#'+this['selectedOverlayName']+'-Box-Body')
};
this['box']['width'](this['ad_width']);
this['box']['height'](this['ad_height']);
this['box']['css']('left',(this['overlay']['width']()-this['box']['width']())/0x2);
this['box']['css']('top',(this['overlay']['height']()-this['box']['height']()-this['boxContents']['header']['height']()-this['boxContents']['footer']['height']())/0x2);
this['overlay']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x50f80c){
var _0x10e003=_0x50f80c,_0x506baa=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x10e003+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x10e003--;
0x0>_0x10e003&&(clearInterval(_0x506baa),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x1c6e2a,_0x32fc2a){
var _0x9b677e=function(){
var _0x1671ca=!![];
return function(_0x419e39,_0x11f26a){
var _0x32a428=_0x1671ca?function(){
if(_0x11f26a){
var _0x42baa8=_0x11f26a['apply'](_0x419e39,arguments);
_0x11f26a=null;
return _0x42baa8;

}
}:function(){

};
_0x1671ca=![];
return _0x32a428;

};

}();
var _0x5a98d6=_0x9b677e(this,function(){
var _0x2c6b06=function(){

};
var _0x5cf3bd;
try{
var _0x5c43e3=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x5cf3bd=_0x5c43e3();

}catch(_0x3fbbad){
_0x5cf3bd=window;

}if(!_0x5cf3bd['console']){
_0x5cf3bd['console']=function(_0x389d4e){
var _0x46ac36={

};
_0x46ac36['log']=_0x389d4e;
_0x46ac36['warn']=_0x389d4e;
_0x46ac36['debug']=_0x389d4e;
_0x46ac36['info']=_0x389d4e;
_0x46ac36['error']=_0x389d4e;
_0x46ac36['exception']=_0x389d4e;
_0x46ac36['table']=_0x389d4e;
_0x46ac36['trace']=_0x389d4e;
return _0x46ac36;

}(_0x2c6b06);

}else{
_0x5cf3bd['console']['log']=_0x2c6b06;
_0x5cf3bd['console']['warn']=_0x2c6b06;
_0x5cf3bd['console']['debug']=_0x2c6b06;
_0x5cf3bd['console']['info']=_0x2c6b06;
_0x5cf3bd['console']['error']=_0x2c6b06;
_0x5cf3bd['console']['exception']=_0x2c6b06;
_0x5cf3bd['console']['table']=_0x2c6b06;
_0x5cf3bd['console']['trace']=_0x2c6b06;

}
});
_0x5a98d6();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x1c6e2a['document']?_0x32fc2a(_0x1c6e2a,!0x0):function(_0x93de95){
if(!_0x93de95['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x32fc2a(_0x93de95);

}:_0x32fc2a(_0x1c6e2a);

}('undefined'!=typeof window?window:this,function(_0x3942cc,_0x40c471){
function _0x1fd80b(_0x36e7c0,_0x4052e5){
_0x4052e5=_0x4052e5||_0x2cb5af;
var _0x15fb6f=_0x4052e5['createElement']('script');
_0x15fb6f['text']=_0x36e7c0;
_0x4052e5['head']['appendChild'](_0x15fb6f)['parentNode']['removeChild'](_0x15fb6f);

}function _0x145046(_0x5037ad){
var _0x3c0dba=!!_0x5037ad&&'length'in _0x5037ad&&_0x5037ad['length'],_0x4a1797=_0x454116['type'](_0x5037ad);
return'function'!==_0x4a1797&&!_0x454116['isWindow'](_0x5037ad)&&('array'===_0x4a1797||0x0===_0x3c0dba||'number'==typeof _0x3c0dba&&0x0<_0x3c0dba&&_0x3c0dba-0x1 in _0x5037ad);

}function _0x18544c(_0x5c702f,_0x1494ef){
return _0x5c702f['nodeName']&&_0x5c702f['nodeName']['toLowerCase']()===_0x1494ef['toLowerCase']();

}function _0x15c39d(_0x315bca,_0x283c86,_0x44b00e){
return _0x454116['isFunction'](_0x283c86)?_0x454116['grep'](_0x315bca,function(_0x3681c8,_0x1ec2d8){
return!!_0x283c86['call'](_0x3681c8,_0x1ec2d8,_0x3681c8)!==_0x44b00e;

}):_0x283c86['nodeType']?_0x454116['grep'](_0x315bca,function(_0x3db695){
return _0x3db695===_0x283c86!==_0x44b00e;

}):'string'!=typeof _0x283c86?_0x454116['grep'](_0x315bca,function(_0x34535b){
return-0x1<_0x2dcd3['call'](_0x283c86,_0x34535b)!==_0x44b00e;

}):_0x37d3bb['test'](_0x283c86)?_0x454116['filter'](_0x283c86,_0x315bca,_0x44b00e):(_0x283c86=_0x454116['filter'](_0x283c86,_0x315bca),_0x454116['grep'](_0x315bca,function(_0x13d8ab){
return-0x1<_0x2dcd3['call'](_0x283c86,_0x13d8ab)!==_0x44b00e&&0x1===_0x13d8ab['nodeType'];

}));

}function _0x5d77c4(_0x46e5f8,_0x36ae18){
for(;
(_0x46e5f8=_0x46e5f8[_0x36ae18])&&0x1!==_0x46e5f8['nodeType'];
);
return _0x46e5f8;

}function _0x2a6437(_0x3a44d3){
return _0x3a44d3;

}function _0x7e0814(_0xad76c2){
throw _0xad76c2;

}function _0x69f446(_0x566406,_0x42b1bb,_0x2be6f9,_0xa3de42){
var _0x3ec7a7;
try{
_0x566406&&_0x454116['isFunction'](_0x3ec7a7=_0x566406['promise'])?_0x3ec7a7['call'](_0x566406)['done'](_0x42b1bb)['fail'](_0x2be6f9):_0x566406&&_0x454116['isFunction'](_0x3ec7a7=_0x566406['then'])?_0x3ec7a7['call'](_0x566406,_0x42b1bb,_0x2be6f9):_0x42b1bb['apply'](void 0x0,[_0x566406]['slice'](_0xa3de42));

}catch(_0x413860){
_0x2be6f9['apply'](void 0x0,[_0x413860]);

}
}function _0x496885(){
_0x2cb5af['removeEventListener']('DOMContentLoaded',_0x496885);
_0x3942cc['removeEventListener']('load',_0x496885);
_0x454116['ready']();

}function _0xabb276(){
this['expando']=_0x454116['expando']+_0xabb276['uid']++;

}function _0x3121b4(_0x3b6293,_0x3404da,_0x2d2c82){
var _0x52a5f3;
if(void 0x0===_0x2d2c82&&0x1===_0x3b6293['nodeType'])if(_0x52a5f3='data-'+_0x3404da['replace'](_0xbae9c,'-$&')['toLowerCase'](),_0x2d2c82=_0x3b6293['getAttribute'](_0x52a5f3),'string'==typeof _0x2d2c82){
try{
_0x2d2c82='true'===_0x2d2c82||'false'!==_0x2d2c82&&('null'===_0x2d2c82?null:_0x2d2c82===+_0x2d2c82+''?+_0x2d2c82:_0x4c9bf9['test'](_0x2d2c82)?JSON['parse'](_0x2d2c82):_0x2d2c82);

}catch(_0x3629a0){

}_0x4cb6fc['set'](_0x3b6293,_0x3404da,_0x2d2c82);

}else _0x2d2c82=void 0x0;
return _0x2d2c82;

}function _0x570ec6(_0x55b6a1,_0x2461d0,_0x5da5be,_0x494d31){
var _0x5113be,_0x193705=0x1,_0x47c7b8=0x14,_0x52d912=_0x494d31?function(){
return _0x494d31['cur']();

}:function(){
return _0x454116['css'](_0x55b6a1,_0x2461d0,'');

},_0x497f3c=_0x52d912(),_0x5b1773=_0x5da5be&&_0x5da5be[0x3]||(_0x454116['cssNumber'][_0x2461d0]?'':'px'),_0x18b8b4=(_0x454116['cssNumber'][_0x2461d0]||'px'!==_0x5b1773&&+_0x497f3c)&&_0x411344['exec'](_0x454116['css'](_0x55b6a1,_0x2461d0));
if(_0x18b8b4&&_0x18b8b4[0x3]!==_0x5b1773){
_0x5b1773=_0x5b1773||_0x18b8b4[0x3];
_0x5da5be=_0x5da5be||[];
_0x18b8b4=+_0x497f3c||0x1;
do _0x193705=_0x193705||'.5',_0x18b8b4/=_0x193705,_0x454116['style'](_0x55b6a1,_0x2461d0,_0x18b8b4+_0x5b1773);
while(_0x193705!==(_0x193705=_0x52d912()/_0x497f3c)&&0x1!==_0x193705&&--_0x47c7b8);

}return _0x5da5be&&(_0x18b8b4=+_0x18b8b4||+_0x497f3c||0x0,_0x5113be=_0x5da5be[0x1]?_0x18b8b4+(_0x5da5be[0x1]+0x1)*_0x5da5be[0x2]:+_0x5da5be[0x2],_0x494d31&&(_0x494d31['unit']=_0x5b1773,_0x494d31['start']=_0x18b8b4,_0x494d31['end']=_0x5113be)),_0x5113be;

}function _0x4772bd(_0x539f3a,_0x32bdff){
for(var _0x5d5757,_0x3627c8,_0x5356ff=[],_0x5da878=0x0,_0x39498f=_0x539f3a['length'];
_0x5da878<_0x39498f;
_0x5da878++)if(_0x3627c8=_0x539f3a[_0x5da878],_0x3627c8['style'])if(_0x5d5757=_0x3627c8['style']['display'],_0x32bdff){
if('none'===_0x5d5757&&(_0x5356ff[_0x5da878]=_0x4aaeb4['get'](_0x3627c8,'display')||null,_0x5356ff[_0x5da878]||(_0x3627c8['style']['display']='')),''===_0x3627c8['style']['display']&&_0x5b687b(_0x3627c8)){
_0x5d5757=_0x5356ff;
var _0x3976dc=_0x5da878,_0x1a6aff,_0x2f20ba=void 0x0;
_0x1a6aff=_0x3627c8['ownerDocument'];
var _0x3d9b77=_0x3627c8['nodeName'];
_0x1a6aff=(_0x3627c8=_0x129192[_0x3d9b77])?_0x3627c8:(_0x2f20ba=_0x1a6aff['body']['appendChild'](_0x1a6aff['createElement'](_0x3d9b77)),_0x3627c8=_0x454116['css'](_0x2f20ba,'display'),_0x2f20ba['parentNode']['removeChild'](_0x2f20ba),'none'===_0x3627c8&&(_0x3627c8='block'),_0x129192[_0x3d9b77]=_0x3627c8,_0x3627c8);
_0x5d5757[_0x3976dc]=_0x1a6aff;

}
}else'none'!==_0x5d5757&&(_0x5356ff[_0x5da878]='none',_0x4aaeb4['set'](_0x3627c8,'display',_0x5d5757));
for(_0x5da878=0x0;
_0x5da878<_0x39498f;
_0x5da878++)null!=_0x5356ff[_0x5da878]&&(_0x539f3a[_0x5da878]['style']['display']=_0x5356ff[_0x5da878]);
return _0x539f3a;

}function _0x4193f3(_0x27f419,_0x35d2a1){
var _0x554f2f;
return _0x554f2f='undefined'!=typeof _0x27f419['getElementsByTagName']?_0x27f419['getElementsByTagName'](_0x35d2a1||'*'):'undefined'!=typeof _0x27f419['querySelectorAll']?_0x27f419['querySelectorAll'](_0x35d2a1||'*'):[],void 0x0===_0x35d2a1||_0x35d2a1&&_0x18544c(_0x27f419,_0x35d2a1)?_0x454116['merge']([_0x27f419],_0x554f2f):_0x554f2f;

}function _0x3ef6bc(_0x4232f6,_0x26d440){
for(var _0xcf84f0=0x0,_0x3e2ce6=_0x4232f6['length'];
_0xcf84f0<_0x3e2ce6;
_0xcf84f0++)_0x4aaeb4['set'](_0x4232f6[_0xcf84f0],'globalEval',!_0x26d440||_0x4aaeb4['get'](_0x26d440[_0xcf84f0],'globalEval'));

}function _0x594bb7(_0x49878b,_0x2f5dcd,_0x1205de,_0xb41409,_0xf7783e){
for(var _0x3fe66b,_0x363b08,_0x33290b,_0x5e0e48,_0x58ea93=_0x2f5dcd['createDocumentFragment'](),_0x9b184=[],_0x203d93=0x0,_0x3dc5c0=_0x49878b['length'];
_0x203d93<_0x3dc5c0;
_0x203d93++)if(_0x3fe66b=_0x49878b[_0x203d93],_0x3fe66b||0x0===_0x3fe66b)if('object'===_0x454116['type'](_0x3fe66b))_0x454116['merge'](_0x9b184,_0x3fe66b['nodeType']?[_0x3fe66b]:_0x3fe66b);
else if(_0x392420['test'](_0x3fe66b)){
_0x363b08=_0x363b08||_0x58ea93['appendChild'](_0x2f5dcd['createElement']('div'));
_0x33290b=(_0x3ef256['exec'](_0x3fe66b)||['',''])[0x1]['toLowerCase']();
_0x33290b=_0x909b95[_0x33290b]||_0x909b95['_default'];
_0x363b08['innerHTML']=_0x33290b[0x1]+_0x454116['htmlPrefilter'](_0x3fe66b)+_0x33290b[0x2];
for(_0x33290b=_0x33290b[0x0];
_0x33290b--;
)_0x363b08=_0x363b08['lastChild'];
_0x454116['merge'](_0x9b184,_0x363b08['childNodes']);
_0x363b08=_0x58ea93['firstChild'];
_0x363b08['textContent']='';

}else _0x9b184['push'](_0x2f5dcd['createTextNode'](_0x3fe66b));
_0x58ea93['textContent']='';
for(_0x203d93=0x0;
_0x3fe66b=_0x9b184[_0x203d93++];
)if(_0xb41409&&-0x1<_0x454116['inArray'](_0x3fe66b,_0xb41409))_0xf7783e&&_0xf7783e['push'](_0x3fe66b);
else if(_0x5e0e48=_0x454116['contains'](_0x3fe66b['ownerDocument'],_0x3fe66b),_0x363b08=_0x4193f3(_0x58ea93['appendChild'](_0x3fe66b),'script'),_0x5e0e48&&_0x3ef6bc(_0x363b08),_0x1205de)for(_0x33290b=0x0;
_0x3fe66b=_0x363b08[_0x33290b++];
)_0x48eb92['test'](_0x3fe66b['type']||'')&&_0x1205de['push'](_0x3fe66b);
return _0x58ea93;

}function _0x23d22d(){
return!0x0;

}function _0x150189(){
return!0x1;

}function _0x1bd7c1(){
try{
return _0x2cb5af['activeElement'];

}catch(_0x4539c2){

}
}function _0x56d5a7(_0x2480b3,_0x4e3269,_0x1b8905,_0x56a568,_0x13f61f,_0xef0ac){
var _0x3f953c,_0x51d042;
if('object'==typeof _0x4e3269){
'string'!=typeof _0x1b8905&&(_0x56a568=_0x56a568||_0x1b8905,_0x1b8905=void 0x0);
for(_0x51d042 in _0x4e3269)_0x56d5a7(_0x2480b3,_0x51d042,_0x1b8905,_0x56a568,_0x4e3269[_0x51d042],_0xef0ac);
return _0x2480b3;

}if(null==_0x56a568&&null==_0x13f61f?(_0x13f61f=_0x1b8905,_0x56a568=_0x1b8905=void 0x0):null==_0x13f61f&&('string'==typeof _0x1b8905?(_0x13f61f=_0x56a568,_0x56a568=void 0x0):(_0x13f61f=_0x56a568,_0x56a568=_0x1b8905,_0x1b8905=void 0x0)),!0x1===_0x13f61f)_0x13f61f=_0x150189;
else if(!_0x13f61f)return _0x2480b3;
return 0x1===_0xef0ac&&(_0x3f953c=_0x13f61f,_0x13f61f=function(_0x1793aa){
return _0x454116()['off'](_0x1793aa),_0x3f953c['apply'](this,arguments);

},_0x13f61f['guid']=_0x3f953c['guid']||(_0x3f953c['guid']=_0x454116['guid']++)),_0x2480b3['each'](function(){
_0x454116['event']['add'](this,_0x4e3269,_0x13f61f,_0x56a568,_0x1b8905);

});

}function _0x243356(_0x42aaa7,_0x415dcc){
return _0x18544c(_0x42aaa7,'table')&&_0x18544c(0xb!==_0x415dcc['nodeType']?_0x415dcc:_0x415dcc['firstChild'],'tr')?_0x454116('>tbody',_0x42aaa7)[0x0]||_0x42aaa7:_0x42aaa7;

}function _0x3ea66c(_0x7f9e31){
return _0x7f9e31['type']=(null!==_0x7f9e31['getAttribute']('type'))+'/'+_0x7f9e31['type'],_0x7f9e31;

}function _0x47ca1c(_0x2a7480){
var _0xa06f02=_0x13731f['exec'](_0x2a7480['type']);
return _0xa06f02?_0x2a7480['type']=_0xa06f02[0x1]:_0x2a7480['removeAttribute']('type'),_0x2a7480;

}function _0x386459(_0x53e1d4,_0x2f41cb){
var _0x5880d0,_0x2d29a1,_0x1797e5,_0x2e2f3b,_0x3178f5,_0x214643;
if(0x1===_0x2f41cb['nodeType']){
if(_0x4aaeb4['hasData'](_0x53e1d4)&&(_0x5880d0=_0x4aaeb4['access'](_0x53e1d4),_0x2d29a1=_0x4aaeb4['set'](_0x2f41cb,_0x5880d0),_0x214643=_0x5880d0['events']))for(_0x1797e5 in(delete _0x2d29a1['handle'],_0x2d29a1['events']={

},_0x214643)){
_0x5880d0=0x0;
for(_0x2d29a1=_0x214643[_0x1797e5]['length'];
_0x5880d0<_0x2d29a1;
_0x5880d0++)_0x454116['event']['add'](_0x2f41cb,_0x1797e5,_0x214643[_0x1797e5][_0x5880d0]);

}_0x4cb6fc['hasData'](_0x53e1d4)&&(_0x2e2f3b=_0x4cb6fc['access'](_0x53e1d4),_0x3178f5=_0x454116['extend']({

},_0x2e2f3b),_0x4cb6fc['set'](_0x2f41cb,_0x3178f5));

}
}function _0x282deb(_0x1dcaba,_0x36e1fb,_0xe70c61,_0x3dbe6a){
_0x36e1fb=_0x5ad3d1['apply']([],_0x36e1fb);
var _0x2ceace,_0x1221cb,_0x5e04b7,_0x3a2016,_0x5afdb8=0x0,_0x1b21e6=_0x1dcaba['length'],_0x1aacb9=_0x1b21e6-0x1,_0x1513f3=_0x36e1fb[0x0],_0x579588=_0x454116['isFunction'](_0x1513f3);
if(_0x579588||0x1<_0x1b21e6&&'string'==typeof _0x1513f3&&!_0x47c8ee['checkClone']&&_0x41bab2['test'](_0x1513f3))return _0x1dcaba['each'](function(_0x19f9b5){
var _0x3f1e86=_0x1dcaba['eq'](_0x19f9b5);
_0x579588&&(_0x36e1fb[0x0]=_0x1513f3['call'](this,_0x19f9b5,_0x3f1e86['html']()));
_0x282deb(_0x3f1e86,_0x36e1fb,_0xe70c61,_0x3dbe6a);

});
if(_0x1b21e6&&(_0x2ceace=_0x594bb7(_0x36e1fb,_0x1dcaba[0x0]['ownerDocument'],!0x1,_0x1dcaba,_0x3dbe6a),_0x1221cb=_0x2ceace['firstChild'],0x1===_0x2ceace['childNodes']['length']&&(_0x2ceace=_0x1221cb),_0x1221cb||_0x3dbe6a)){
_0x1221cb=_0x454116['map'](_0x4193f3(_0x2ceace,'script'),_0x3ea66c);
for(_0x5e04b7=_0x1221cb['length'];
_0x5afdb8<_0x1b21e6;
_0x5afdb8++)_0x3a2016=_0x2ceace,_0x5afdb8!==_0x1aacb9&&(_0x3a2016=_0x454116['clone'](_0x3a2016,!0x0,!0x0),_0x5e04b7&&_0x454116['merge'](_0x1221cb,_0x4193f3(_0x3a2016,'script'))),_0xe70c61['call'](_0x1dcaba[_0x5afdb8],_0x3a2016,_0x5afdb8);
if(_0x5e04b7){
_0x2ceace=_0x1221cb[_0x1221cb['length']-0x1]['ownerDocument'];
_0x454116['map'](_0x1221cb,_0x47ca1c);
for(_0x5afdb8=0x0;
_0x5afdb8<_0x5e04b7;
_0x5afdb8++)_0x3a2016=_0x1221cb[_0x5afdb8],_0x48eb92['test'](_0x3a2016['type']||'')&&!_0x4aaeb4['access'](_0x3a2016,'globalEval')&&_0x454116['contains'](_0x2ceace,_0x3a2016)&&(_0x3a2016['src']?_0x454116['_evalUrl']&&_0x454116['_evalUrl'](_0x3a2016['src']):_0x1fd80b(_0x3a2016['textContent']['replace'](_0x17bfe9,''),_0x2ceace));

}
}return _0x1dcaba;

}function _0x5b7578(_0xbe7999,_0x4cce59,_0x28666e){
for(var _0x4cbb27=_0x4cce59?_0x454116['filter'](_0x4cce59,_0xbe7999):_0xbe7999,_0x55348f=0x0;
null!=(_0x4cce59=_0x4cbb27[_0x55348f]);
_0x55348f++)_0x28666e||0x1!==_0x4cce59['nodeType']||_0x454116['cleanData'](_0x4193f3(_0x4cce59)),_0x4cce59['parentNode']&&(_0x28666e&&_0x454116['contains'](_0x4cce59['ownerDocument'],_0x4cce59)&&_0x3ef6bc(_0x4193f3(_0x4cce59,'script')),_0x4cce59['parentNode']['removeChild'](_0x4cce59));
return _0xbe7999;

}function _0x1b5de1(_0x1f5823,_0x16964f,_0x46836e){
var _0x1759e4,_0x1959f0,_0x191cf7,_0x4d87c6,_0x1d28bf=_0x1f5823['style'];
return _0x46836e=_0x46836e||_0x11a03c(_0x1f5823),_0x46836e&&(_0x4d87c6=_0x46836e['getPropertyValue'](_0x16964f)||_0x46836e[_0x16964f],''!==_0x4d87c6||_0x454116['contains'](_0x1f5823['ownerDocument'],_0x1f5823)||(_0x4d87c6=_0x454116['style'](_0x1f5823,_0x16964f)),!_0x47c8ee['pixelMarginRight']()&&_0x9ce242['test'](_0x4d87c6)&&_0x39dcb2['test'](_0x16964f)&&(_0x1759e4=_0x1d28bf['width'],_0x1959f0=_0x1d28bf['minWidth'],_0x191cf7=_0x1d28bf['maxWidth'],_0x1d28bf['minWidth']=_0x1d28bf['maxWidth']=_0x1d28bf['width']=_0x4d87c6,_0x4d87c6=_0x46836e['width'],_0x1d28bf['width']=_0x1759e4,_0x1d28bf['minWidth']=_0x1959f0,_0x1d28bf['maxWidth']=_0x191cf7)),void 0x0!==_0x4d87c6?_0x4d87c6+'':_0x4d87c6;

}function _0x195a24(_0x568c48,_0x551458){
return{
'get':function(){
return _0x568c48()?void delete this['get']:(this['get']=_0x551458)['apply'](this,arguments);

}
};

}function _0x192bce(_0x465605){
var _0x253907=_0x454116['cssProps'][_0x465605];
if(!_0x253907){
var _0x253907=_0x454116['cssProps'],_0x4a789c;
_0x4a5847:if(_0x4a789c=_0x465605,!(_0x4a789c in _0x3fa808)){
for(var _0x332162=_0x4a789c[0x0]['toUpperCase']()+_0x4a789c['slice'](0x1),_0x3461b3=_0x58689a['length'];
_0x3461b3--;
)if(_0x4a789c=_0x58689a[_0x3461b3]+_0x332162,_0x4a789c in _0x3fa808)break _0x4a5847;
_0x4a789c=void 0x0;

}_0x253907=_0x253907[_0x465605]=_0x4a789c||_0x465605;

}return _0x253907;

}function _0x38a6dc(_0x4be2a8,_0xf1eed8,_0x5c9498){
return(_0x4be2a8=_0x411344['exec'](_0xf1eed8))?Math['max'](0x0,_0x4be2a8[0x2]-(_0x5c9498||0x0))+(_0x4be2a8[0x3]||'px'):_0xf1eed8;

}function _0x1e355b(_0x1aceff,_0x1519dc,_0x476fdd,_0x321b6a,_0x3c460d){
var _0x2b96e4=0x0;
for(_0x1519dc=_0x476fdd===(_0x321b6a?'border':'content')?0x4:'width'===_0x1519dc?0x1:0x0;
0x4>_0x1519dc;
_0x1519dc+=0x2)'margin'===_0x476fdd&&(_0x2b96e4+=_0x454116['css'](_0x1aceff,_0x476fdd+_0x481ef6[_0x1519dc],!0x0,_0x3c460d)),_0x321b6a?('content'===_0x476fdd&&(_0x2b96e4-=_0x454116['css'](_0x1aceff,'padding'+_0x481ef6[_0x1519dc],!0x0,_0x3c460d)),'margin'!==_0x476fdd&&(_0x2b96e4-=_0x454116['css'](_0x1aceff,'border'+_0x481ef6[_0x1519dc]+'Width',!0x0,_0x3c460d))):(_0x2b96e4+=_0x454116['css'](_0x1aceff,'padding'+_0x481ef6[_0x1519dc],!0x0,_0x3c460d),'padding'!==_0x476fdd&&(_0x2b96e4+=_0x454116['css'](_0x1aceff,'border'+_0x481ef6[_0x1519dc]+'Width',!0x0,_0x3c460d)));
return _0x2b96e4;

}function _0x1da967(_0xff7e0e,_0x4615be,_0x2e32df){
var _0x2fabb6,_0x122f08=_0x11a03c(_0xff7e0e),_0x3133da=_0x1b5de1(_0xff7e0e,_0x4615be,_0x122f08),_0x1c74a0='border-box'===_0x454116['css'](_0xff7e0e,'boxSizing',!0x1,_0x122f08);
return _0x9ce242['test'](_0x3133da)?_0x3133da:(_0x2fabb6=_0x1c74a0&&(_0x47c8ee['boxSizingReliable']()||_0x3133da===_0xff7e0e['style'][_0x4615be]),'auto'===_0x3133da&&(_0x3133da=_0xff7e0e['offset'+_0x4615be[0x0]['toUpperCase']()+_0x4615be['slice'](0x1)]),_0x3133da=parseFloat(_0x3133da)||0x0,_0x3133da+_0x1e355b(_0xff7e0e,_0x4615be,_0x2e32df||(_0x1c74a0?'border':'content'),_0x2fabb6,_0x122f08)+'px');

}function _0x1a3b2e(_0x5b32c4,_0x1ca2f4,_0x369738,_0x54daf6,_0x24c8a1){
return new _0x1a3b2e['prototype']['init'](_0x5b32c4,_0x1ca2f4,_0x369738,_0x54daf6,_0x24c8a1);

}function _0x4cc39b(){
_0xbabd7d&&(!0x1===_0x2cb5af['hidden']&&_0x3942cc['requestAnimationFrame']?_0x3942cc['requestAnimationFrame'](_0x4cc39b):_0x3942cc['setTimeout'](_0x4cc39b,_0x454116['fx']['interval']),_0x454116['fx']['tick']());

}function _0x27a1c7(){
return _0x3942cc['setTimeout'](function(){
_0x42c1b7=void 0x0;

}),_0x42c1b7=_0x454116['now']();

}function _0x37800a(_0x2e452a,_0x41b64d){
var _0x4f6138,_0x29336d=0x0,_0x4973b={
'height':_0x2e452a
};
for(_0x41b64d=_0x41b64d?0x1:0x0;
0x4>_0x29336d;
_0x29336d+=0x2-_0x41b64d)_0x4f6138=_0x481ef6[_0x29336d],_0x4973b['margin'+_0x4f6138]=_0x4973b['padding'+_0x4f6138]=_0x2e452a;
return _0x41b64d&&(_0x4973b['opacity']=_0x4973b['width']=_0x2e452a),_0x4973b;

}function _0xf624d0(_0x3f57b7,_0x59951a,_0x549ffa){
for(var _0xfbe8da,_0x26f7d2=(_0x57be91['tweeners'][_0x59951a]||[])['concat'](_0x57be91['tweeners']['*']),_0x4180bc=0x0,_0xdc2d13=_0x26f7d2['length'];
_0x4180bc<_0xdc2d13;
_0x4180bc++)if(_0xfbe8da=_0x26f7d2[_0x4180bc]['call'](_0x549ffa,_0x59951a,_0x3f57b7))return _0xfbe8da;

}function _0x57be91(_0x46cf79,_0x149722,_0x539474){
var _0x1df43d,_0xca7a6d,_0x4fcd9c=0x0,_0x1d4acb=_0x57be91['prefilters']['length'],_0x3d2f2d=_0x454116['Deferred']()['always'](function(){
delete _0x2b78d1['elem'];

}),_0x2b78d1=function(){
if(_0xca7a6d)return!0x1;
for(var _0x578d4c=_0x42c1b7||_0x27a1c7(),_0x578d4c=Math['max'](0x0,_0x540a80['startTime']+_0x540a80['duration']-_0x578d4c),_0x354aee=0x1-(_0x578d4c/_0x540a80['duration']||0x0),_0x115c8e=0x0,_0x265aa5=_0x540a80['tweens']['length'];
_0x115c8e<_0x265aa5;
_0x115c8e++)_0x540a80['tweens'][_0x115c8e]['run'](_0x354aee);
return _0x3d2f2d['notifyWith'](_0x46cf79,[_0x540a80,_0x354aee,_0x578d4c]),0x1>_0x354aee&&_0x265aa5?_0x578d4c:(_0x265aa5||_0x3d2f2d['notifyWith'](_0x46cf79,[_0x540a80,0x1,0x0]),_0x3d2f2d['resolveWith'](_0x46cf79,[_0x540a80]),!0x1);

},_0x540a80=_0x3d2f2d['promise']({
'elem':_0x46cf79,'props':_0x454116['extend']({

},_0x149722),'opts':_0x454116['extend'](!0x0,{
'specialEasing':{

},'easing':_0x454116['easing']['_default']
},_0x539474),'originalProperties':_0x149722,'originalOptions':_0x539474,'startTime':_0x42c1b7||_0x27a1c7(),'duration':_0x539474['duration'],'tweens':[],'createTween':function(_0x1a6b28,_0x3184d8){
var _0x12bcda=_0x454116['Tween'](_0x46cf79,_0x540a80['opts'],_0x1a6b28,_0x3184d8,_0x540a80['opts']['specialEasing'][_0x1a6b28]||_0x540a80['opts']['easing']);
return _0x540a80['tweens']['push'](_0x12bcda),_0x12bcda;

},'stop':function(_0x23f0c0){
var _0x320d7b=0x0,_0x431544=_0x23f0c0?_0x540a80['tweens']['length']:0x0;
if(_0xca7a6d)return this;
for(_0xca7a6d=!0x0;
_0x320d7b<_0x431544;
_0x320d7b++)_0x540a80['tweens'][_0x320d7b]['run'](0x1);
return _0x23f0c0?(_0x3d2f2d['notifyWith'](_0x46cf79,[_0x540a80,0x1,0x0]),_0x3d2f2d['resolveWith'](_0x46cf79,[_0x540a80,_0x23f0c0])):_0x3d2f2d['rejectWith'](_0x46cf79,[_0x540a80,_0x23f0c0]),this;

}
});
_0x149722=_0x540a80['props'];
_0x539474=_0x540a80['opts']['specialEasing'];
var _0x31353c,_0x2d0949,_0xa53c32,_0x39c82b;
for(_0x1df43d in _0x149722)if(_0x31353c=_0x454116['camelCase'](_0x1df43d),_0x2d0949=_0x539474[_0x31353c],_0xa53c32=_0x149722[_0x1df43d],Array['isArray'](_0xa53c32)&&(_0x2d0949=_0xa53c32[0x1],_0xa53c32=_0x149722[_0x1df43d]=_0xa53c32[0x0]),_0x1df43d!==_0x31353c&&(_0x149722[_0x31353c]=_0xa53c32,delete _0x149722[_0x1df43d]),_0x39c82b=_0x454116['cssHooks'][_0x31353c],_0x39c82b&&'expand'in _0x39c82b)for(_0x1df43d in(_0xa53c32=_0x39c82b['expand'](_0xa53c32),delete _0x149722[_0x31353c],_0xa53c32))_0x1df43d in _0x149722||(_0x149722[_0x1df43d]=_0xa53c32[_0x1df43d],_0x539474[_0x1df43d]=_0x2d0949);
else _0x539474[_0x31353c]=_0x2d0949;
for(;
_0x4fcd9c<_0x1d4acb;
_0x4fcd9c++)if(_0x1df43d=_0x57be91['prefilters'][_0x4fcd9c]['call'](_0x540a80,_0x46cf79,_0x149722,_0x540a80['opts']))return _0x454116['isFunction'](_0x1df43d['stop'])&&(_0x454116['_queueHooks'](_0x540a80['elem'],_0x540a80['opts']['queue'])['stop']=_0x454116['proxy'](_0x1df43d['stop'],_0x1df43d)),_0x1df43d;
return _0x454116['map'](_0x149722,_0xf624d0,_0x540a80),_0x454116['isFunction'](_0x540a80['opts']['start'])&&_0x540a80['opts']['start']['call'](_0x46cf79,_0x540a80),_0x540a80['progress'](_0x540a80['opts']['progress'])['done'](_0x540a80['opts']['done'],_0x540a80['opts']['complete'])['fail'](_0x540a80['opts']['fail'])['always'](_0x540a80['opts']['always']),_0x454116['fx']['timer'](_0x454116['extend'](_0x2b78d1,{
'elem':_0x46cf79,'anim':_0x540a80,'queue':_0x540a80['opts']['queue']
})),_0x540a80;

}function _0x1388d3(_0x15ab65){
return(_0x15ab65['match'](_0x86e365)||[])['join']('\x20');

}function _0x534191(_0x1847eb){
return _0x1847eb['getAttribute']&&_0x1847eb['getAttribute']('class')||'';

}function _0x495aff(_0x3d2666,_0x1ad804,_0x1d509d,_0x20900f){
var _0x2019b7;
if(Array['isArray'](_0x1ad804))_0x454116['each'](_0x1ad804,function(_0x48115c,_0x3a4c6d){
_0x1d509d||_0x1d37bc['test'](_0x3d2666)?_0x20900f(_0x3d2666,_0x3a4c6d):_0x495aff(_0x3d2666+'['+('object'==typeof _0x3a4c6d&&null!=_0x3a4c6d?_0x48115c:'')+']',_0x3a4c6d,_0x1d509d,_0x20900f);

});
else if(_0x1d509d||'object'!==_0x454116['type'](_0x1ad804))_0x20900f(_0x3d2666,_0x1ad804);
else for(_0x2019b7 in _0x1ad804)_0x495aff(_0x3d2666+'['+_0x2019b7+']',_0x1ad804[_0x2019b7],_0x1d509d,_0x20900f);

}function _0x196621(_0x501761){
return function(_0x19b0b7,_0x2df0a6){
'string'!=typeof _0x19b0b7&&(_0x2df0a6=_0x19b0b7,_0x19b0b7='*');
var _0x3c0a79,_0x184e62=0x0,_0x53356=_0x19b0b7['toLowerCase']()['match'](_0x86e365)||[];
if(_0x454116['isFunction'](_0x2df0a6))for(;
_0x3c0a79=_0x53356[_0x184e62++];
)'+'===_0x3c0a79[0x0]?(_0x3c0a79=_0x3c0a79['slice'](0x1)||'*',(_0x501761[_0x3c0a79]=_0x501761[_0x3c0a79]||[])['unshift'](_0x2df0a6)):(_0x501761[_0x3c0a79]=_0x501761[_0x3c0a79]||[])['push'](_0x2df0a6);

};

}function _0x5284d8(_0x250613,_0x301be5,_0x28f908,_0x439168){
function _0x338ee1(_0x2ba8bf){
var _0x59846a;
return _0x30d787[_0x2ba8bf]=!0x0,_0x454116['each'](_0x250613[_0x2ba8bf]||[],function(_0x1e40f1,_0x3d997f){
var _0x575d05=_0x3d997f(_0x301be5,_0x28f908,_0x439168);
return'string'!=typeof _0x575d05||_0x543c6f||_0x30d787[_0x575d05]?_0x543c6f?!(_0x59846a=_0x575d05):void 0x0:(_0x301be5['dataTypes']['unshift'](_0x575d05),_0x338ee1(_0x575d05),!0x1);

}),_0x59846a;

}var _0x30d787={

},_0x543c6f=_0x250613===_0x48ff94;
return _0x338ee1(_0x301be5['dataTypes'][0x0])||!_0x30d787['*']&&_0x338ee1('*');

}function _0x2e767a(_0x45e251,_0x24c18a){
var _0x1ef200,_0x35c706,_0x464eed=_0x454116['ajaxSettings']['flatOptions']||{

};
for(_0x1ef200 in _0x24c18a)void 0x0!==_0x24c18a[_0x1ef200]&&((_0x464eed[_0x1ef200]?_0x45e251:_0x35c706||(_0x35c706={

}))[_0x1ef200]=_0x24c18a[_0x1ef200]);
return _0x35c706&&_0x454116['extend'](!0x0,_0x45e251,_0x35c706),_0x45e251;

}var _0x568316=[],_0x2cb5af=_0x3942cc['document'],_0x7018d2=Object['getPrototypeOf'],_0x20f1e8=_0x568316['slice'],_0x5ad3d1=_0x568316['concat'],_0x14b8f1=_0x568316['push'],_0x2dcd3=_0x568316['indexOf'],_0x283bb2={

},_0x3e25a1=_0x283bb2['toString'],_0x3d1490=_0x283bb2['hasOwnProperty'],_0x231373=_0x3d1490['toString'],_0x4a57b0=_0x231373['call'](Object),_0x47c8ee={

},_0x454116=function(_0x2e814f,_0x51090b){
return new _0x454116['fn']['init'](_0x2e814f,_0x51090b);

},_0x186bdb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x37c05a=/^-ms-/,_0x507c0d=/-([a-z])/g,_0x25b932=function(_0xe35617,_0x23f251){
return _0x23f251['toUpperCase']();

};
_0x454116['fn']=_0x454116['prototype']={
'jquery':'3.2.1','constructor':_0x454116,'length':0x0,'toArray':function(){
return _0x20f1e8['call'](this);

},'get':function(_0xb44e55){
return null==_0xb44e55?_0x20f1e8['call'](this):0x0>_0xb44e55?this[_0xb44e55+this['length']]:this[_0xb44e55];

},'pushStack':function(_0x4d587c){
_0x4d587c=_0x454116['merge'](this['constructor'](),_0x4d587c);
return _0x4d587c['prevObject']=this,_0x4d587c;

},'each':function(_0x6f6c6b){
return _0x454116['each'](this,_0x6f6c6b);

},'map':function(_0x53dda1){
return this['pushStack'](_0x454116['map'](this,function(_0x4b0927,_0x11d32f){
return _0x53dda1['call'](_0x4b0927,_0x11d32f,_0x4b0927);

}));

},'slice':function(){
return this['pushStack'](_0x20f1e8['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x9c9fe4){
var _0x480092=this['length'];
_0x9c9fe4=+_0x9c9fe4+(0x0>_0x9c9fe4?_0x480092:0x0);
return this['pushStack'](0x0<=_0x9c9fe4&&_0x9c9fe4<_0x480092?[this[_0x9c9fe4]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x14b8f1,'sort':_0x568316['sort'],'splice':_0x568316['splice']
};
_0x454116['extend']=_0x454116['fn']['extend']=function(){
var _0x16f814,_0x33cb23,_0x1dc7d6,_0x4f5231,_0x230b71,_0x1d96bc,_0x489d90=arguments[0x0]||{

},_0x24d581=0x1,_0x3a7436=arguments['length'],_0x350b9e=!0x1;
'boolean'==typeof _0x489d90&&(_0x350b9e=_0x489d90,_0x489d90=arguments[_0x24d581]||{

},_0x24d581++);
'object'==typeof _0x489d90||_0x454116['isFunction'](_0x489d90)||(_0x489d90={

});
for(_0x24d581===_0x3a7436&&(_0x489d90=this,_0x24d581--);
_0x24d581<_0x3a7436;
_0x24d581++)if(null!=(_0x16f814=arguments[_0x24d581]))for(_0x33cb23 in _0x16f814)_0x1dc7d6=_0x489d90[_0x33cb23],_0x4f5231=_0x16f814[_0x33cb23],_0x489d90!==_0x4f5231&&(_0x350b9e&&_0x4f5231&&(_0x454116['isPlainObject'](_0x4f5231)||(_0x230b71=Array['isArray'](_0x4f5231)))?(_0x230b71?(_0x230b71=!0x1,_0x1d96bc=_0x1dc7d6&&Array['isArray'](_0x1dc7d6)?_0x1dc7d6:[]):_0x1d96bc=_0x1dc7d6&&_0x454116['isPlainObject'](_0x1dc7d6)?_0x1dc7d6:{

},_0x489d90[_0x33cb23]=_0x454116['extend'](_0x350b9e,_0x1d96bc,_0x4f5231)):void 0x0!==_0x4f5231&&(_0x489d90[_0x33cb23]=_0x4f5231));
return _0x489d90;

};
_0x454116['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1d1c9e){
throw Error(_0x1d1c9e);

},'noop':function(){

},'isFunction':function(_0x2c5efa){
return'function'===_0x454116['type'](_0x2c5efa);

},'isWindow':function(_0x1a6ea3){
return null!=_0x1a6ea3&&_0x1a6ea3===_0x1a6ea3['window'];

},'isNumeric':function(_0x29c505){
var _0xafcf59=_0x454116['type'](_0x29c505);
return('number'===_0xafcf59||'string'===_0xafcf59)&&!isNaN(_0x29c505-parseFloat(_0x29c505));

},'isPlainObject':function(_0x403f31){
var _0x4ce23f,_0x572e7d;
return!(!_0x403f31||'[object\x20Object]'!==_0x3e25a1['call'](_0x403f31))&&(!(_0x4ce23f=_0x7018d2(_0x403f31))||(_0x572e7d=_0x3d1490['call'](_0x4ce23f,'constructor')&&_0x4ce23f['constructor'],'function'==typeof _0x572e7d&&_0x231373['call'](_0x572e7d)===_0x4a57b0));

},'isEmptyObject':function(_0x13212f){
for(var _0x184a1c in _0x13212f)return!0x1;
return!0x0;

},'type':function(_0x28fb4b){
return null==_0x28fb4b?_0x28fb4b+'':'object'==typeof _0x28fb4b||'function'==typeof _0x28fb4b?_0x283bb2[_0x3e25a1['call'](_0x28fb4b)]||'object':typeof _0x28fb4b;

},'globalEval':function(_0x38d77c){
_0x1fd80b(_0x38d77c);

},'camelCase':function(_0x540d76){
return _0x540d76['replace'](_0x37c05a,'ms-')['replace'](_0x507c0d,_0x25b932);

},'each':function(_0x376fa1,_0x15ccaf){
var _0x35de56,_0x39dd85=0x0;
if(_0x145046(_0x376fa1))for(_0x35de56=_0x376fa1['length'];
_0x39dd85<_0x35de56&&!0x1!==_0x15ccaf['call'](_0x376fa1[_0x39dd85],_0x39dd85,_0x376fa1[_0x39dd85]);
_0x39dd85++);
else for(_0x39dd85 in _0x376fa1)if(!0x1===_0x15ccaf['call'](_0x376fa1[_0x39dd85],_0x39dd85,_0x376fa1[_0x39dd85]))break;
return _0x376fa1;

},'trim':function(_0x509411){
return null==_0x509411?'':(_0x509411+'')['replace'](_0x186bdb,'');

},'makeArray':function(_0x1526f0,_0x2eb35e){
var _0x5a61b0=_0x2eb35e||[];
return null!=_0x1526f0&&(_0x145046(Object(_0x1526f0))?_0x454116['merge'](_0x5a61b0,'string'==typeof _0x1526f0?[_0x1526f0]:_0x1526f0):_0x14b8f1['call'](_0x5a61b0,_0x1526f0)),_0x5a61b0;

},'inArray':function(_0x40712b,_0x329c31,_0x3fac6e){
return null==_0x329c31?-0x1:_0x2dcd3['call'](_0x329c31,_0x40712b,_0x3fac6e);

},'merge':function(_0x64a45c,_0x17df70){
for(var _0x2bd433=+_0x17df70['length'],_0x2dbd24=0x0,_0xf4a88d=_0x64a45c['length'];
_0x2dbd24<_0x2bd433;
_0x2dbd24++)_0x64a45c[_0xf4a88d++]=_0x17df70[_0x2dbd24];
return _0x64a45c['length']=_0xf4a88d,_0x64a45c;

},'grep':function(_0x5c58fc,_0x535955,_0x336711){
for(var _0x429701=[],_0x45cd16=0x0,_0x14e3aa=_0x5c58fc['length'],_0x33738e=!_0x336711;
_0x45cd16<_0x14e3aa;
_0x45cd16++)_0x336711=!_0x535955(_0x5c58fc[_0x45cd16],_0x45cd16),_0x336711!==_0x33738e&&_0x429701['push'](_0x5c58fc[_0x45cd16]);
return _0x429701;

},'map':function(_0x490ba4,_0x54d8a0,_0x38d3b3){
var _0x1b74bf,_0x534f19,_0x4b8b77=0x0,_0x53c430=[];
if(_0x145046(_0x490ba4))for(_0x1b74bf=_0x490ba4['length'];
_0x4b8b77<_0x1b74bf;
_0x4b8b77++)_0x534f19=_0x54d8a0(_0x490ba4[_0x4b8b77],_0x4b8b77,_0x38d3b3),null!=_0x534f19&&_0x53c430['push'](_0x534f19);
else for(_0x4b8b77 in _0x490ba4)_0x534f19=_0x54d8a0(_0x490ba4[_0x4b8b77],_0x4b8b77,_0x38d3b3),null!=_0x534f19&&_0x53c430['push'](_0x534f19);
return _0x5ad3d1['apply']([],_0x53c430);

},'guid':0x1,'proxy':function(_0x4c9a35,_0x7ebb37){
var _0x9caa20,_0x474558,_0x272f75;
if('string'==typeof _0x7ebb37&&(_0x9caa20=_0x4c9a35[_0x7ebb37],_0x7ebb37=_0x4c9a35,_0x4c9a35=_0x9caa20),_0x454116['isFunction'](_0x4c9a35))return _0x474558=_0x20f1e8['call'](arguments,0x2),_0x272f75=function(){
return _0x4c9a35['apply'](_0x7ebb37||this,_0x474558['concat'](_0x20f1e8['call'](arguments)));

},_0x272f75['guid']=_0x4c9a35['guid']=_0x4c9a35['guid']||_0x454116['guid']++,_0x272f75;

},'now':Date['now'],'support':_0x47c8ee
});
'function'==typeof Symbol&&(_0x454116['fn'][Symbol['iterator']]=_0x568316[Symbol['iterator']]);
_0x454116['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x26e0a6,_0x25238b){
_0x283bb2['[object\x20'+_0x25238b+']']=_0x25238b['toLowerCase']();

});
var _0x6a7a54,_0x1b4a19=_0x3942cc,_0x449519=function(_0x561c15,_0x8212f,_0x4261ab,_0x126fb9){
var _0x42801d,_0x2b79e1,_0x8ab452,_0x23c29f,_0x11687f,_0x4931c5=_0x8212f&&_0x8212f['ownerDocument'],_0x1dea54=_0x8212f?_0x8212f['nodeType']:0x9;
if(_0x4261ab=_0x4261ab||[],'string'!=typeof _0x561c15||!_0x561c15||0x1!==_0x1dea54&&0x9!==_0x1dea54&&0xb!==_0x1dea54)return _0x4261ab;
if(!_0x126fb9&&((_0x8212f?_0x8212f['ownerDocument']||_0x8212f:_0x302983)!==_0x1e6a25&&_0x5d38fc(_0x8212f),_0x8212f=_0x8212f||_0x1e6a25,_0x312dbb)){
if(0xb!==_0x1dea54&&(_0x23c29f=_0x3b3ea7['exec'](_0x561c15)))if(_0x42801d=_0x23c29f[0x1])if(0x9===_0x1dea54){
if(!(_0x2b79e1=_0x8212f['getElementById'](_0x42801d)))return _0x4261ab;
if(_0x2b79e1['id']===_0x42801d)return _0x4261ab['push'](_0x2b79e1),_0x4261ab;

}else{
if(_0x4931c5&&(_0x2b79e1=_0x4931c5['getElementById'](_0x42801d))&&_0x43d8b6(_0x8212f,_0x2b79e1)&&_0x2b79e1['id']===_0x42801d)return _0x4261ab['push'](_0x2b79e1),_0x4261ab;

}else{
if(_0x23c29f[0x2])return _0x32a44a['apply'](_0x4261ab,_0x8212f['getElementsByTagName'](_0x561c15)),_0x4261ab;
if((_0x42801d=_0x23c29f[0x3])&&_0xd3ec59['getElementsByClassName']&&_0x8212f['getElementsByClassName'])return _0x32a44a['apply'](_0x4261ab,_0x8212f['getElementsByClassName'](_0x42801d)),_0x4261ab;

}if(_0xd3ec59['qsa']&&!_0x1bb47d[_0x561c15+'\x20']&&(!_0x4aaccb||!_0x4aaccb['test'](_0x561c15))){
if(0x1!==_0x1dea54)_0x4931c5=_0x8212f,_0x11687f=_0x561c15;
else if('object'!==_0x8212f['nodeName']['toLowerCase']()){
(_0x8ab452=_0x8212f['getAttribute']('id'))?_0x8ab452=_0x8ab452['replace'](_0x5dd1a2,_0x41b400):_0x8212f['setAttribute']('id',_0x8ab452=_0x3ba061);
_0x2b79e1=_0x392e9e(_0x561c15);
for(_0x42801d=_0x2b79e1['length'];
_0x42801d--;
)_0x2b79e1[_0x42801d]='#'+_0x8ab452+'\x20'+_0x1624f0(_0x2b79e1[_0x42801d]);
_0x11687f=_0x2b79e1['join'](',');
_0x4931c5=_0x1e55ef['test'](_0x561c15)&&_0x498bef(_0x8212f['parentNode'])||_0x8212f;

}if(_0x11687f)try{
return _0x32a44a['apply'](_0x4261ab,_0x4931c5['querySelectorAll'](_0x11687f)),_0x4261ab;

}catch(_0x454920){

}finally{
_0x8ab452===_0x3ba061&&_0x8212f['removeAttribute']('id');

}
}
}return _0x52f0fe(_0x561c15['replace'](_0x2294b8,'$1'),_0x8212f,_0x4261ab,_0x126fb9);

},_0x2344ae=function(){
function _0x5649eb(_0x4246d0,_0x497ea8){
return _0x4ebe12['push'](_0x4246d0+'\x20')>_0x38bcab['cacheLength']&&delete _0x5649eb[_0x4ebe12['shift']()],_0x5649eb[_0x4246d0+'\x20']=_0x497ea8;

}var _0x4ebe12=[];
return _0x5649eb;

},_0x39fd34=function(_0x2faeee){
return _0x2faeee[_0x3ba061]=!0x0,_0x2faeee;

},_0x55f5d1=function(_0x4be6c4){
var _0x39d5fe=_0x1e6a25['createElement']('fieldset');
try{
return!!_0x4be6c4(_0x39d5fe);

}catch(_0x9d0595){
return!0x1;

}finally{
_0x39d5fe['parentNode']&&_0x39d5fe['parentNode']['removeChild'](_0x39d5fe);

}
},_0x425dd2=function(_0x10f5a0,_0xb3f36d){
for(var _0x44f824=_0x10f5a0['split']('|'),_0x12a943=_0x44f824['length'];
_0x12a943--;
)_0x38bcab['attrHandle'][_0x44f824[_0x12a943]]=_0xb3f36d;

},_0x456235=function(_0x31d086,_0x375b19){
var _0x3d4dcc=_0x375b19&&_0x31d086,_0x342e01=_0x3d4dcc&&0x1===_0x31d086['nodeType']&&0x1===_0x375b19['nodeType']&&_0x31d086['sourceIndex']-_0x375b19['sourceIndex'];
if(_0x342e01)return _0x342e01;
if(_0x3d4dcc)for(;
_0x3d4dcc=_0x3d4dcc['nextSibling'];
)if(_0x3d4dcc===_0x375b19)return-0x1;
return _0x31d086?0x1:-0x1;

},_0x3144f3=function(_0x3a17b8){
return function(_0xfe666){
return'input'===_0xfe666['nodeName']['toLowerCase']()&&_0xfe666['type']===_0x3a17b8;

};

},_0x3cfeb2=function(_0x375d9e){
return function(_0x5275f8){
var _0x590a37=_0x5275f8['nodeName']['toLowerCase']();
return('input'===_0x590a37||'button'===_0x590a37)&&_0x5275f8['type']===_0x375d9e;

};

},_0x12d0bf=function(_0x38c17b){
return function(_0x4ed648){
return'form'in _0x4ed648?_0x4ed648['parentNode']&&!0x1===_0x4ed648['disabled']?'label'in _0x4ed648?'label'in _0x4ed648['parentNode']?_0x4ed648['parentNode']['disabled']===_0x38c17b:_0x4ed648['disabled']===_0x38c17b:_0x4ed648['isDisabled']===_0x38c17b||_0x4ed648['isDisabled']!==!_0x38c17b&&_0x1894fb(_0x4ed648)===_0x38c17b:_0x4ed648['disabled']===_0x38c17b:'label'in _0x4ed648&&_0x4ed648['disabled']===_0x38c17b;

};

},_0x228864=function(_0x490130){
return _0x39fd34(function(_0x4bf4e9){
return _0x4bf4e9=+_0x4bf4e9,_0x39fd34(function(_0xc1f31,_0x44cd36){
for(var _0x6542b6,_0x5b4b32=_0x490130([],_0xc1f31['length'],_0x4bf4e9),_0x5d98e2=_0x5b4b32['length'];
_0x5d98e2--;
)_0xc1f31[_0x6542b6=_0x5b4b32[_0x5d98e2]]&&(_0xc1f31[_0x6542b6]=!(_0x44cd36[_0x6542b6]=_0xc1f31[_0x6542b6]));

});

});

},_0x498bef=function(_0x2dbc3a){
return _0x2dbc3a&&'undefined'!=typeof _0x2dbc3a['getElementsByTagName']&&_0x2dbc3a;

},_0x1d595e=function(){

},_0x1624f0=function(_0x38ef49){
for(var _0x31a512=0x0,_0x459f13=_0x38ef49['length'],_0x1b5048='';
_0x31a512<_0x459f13;
_0x31a512++)_0x1b5048+=_0x38ef49[_0x31a512]['value'];
return _0x1b5048;

},_0x57b67e=function(_0x29d87d,_0x3921a9,_0x1375e){
var _0x2a3a5c=_0x3921a9['dir'],_0x3f9555=_0x3921a9['next'],_0x12a9c3=_0x3f9555||_0x2a3a5c,_0x116db2=_0x1375e&&'parentNode'===_0x12a9c3,_0x4aa393=_0x184c5c++;
return _0x3921a9['first']?function(_0x5e7fd9,_0x4aaa02,_0x37e4a3){
for(;
_0x5e7fd9=_0x5e7fd9[_0x2a3a5c];
)if(0x1===_0x5e7fd9['nodeType']||_0x116db2)return _0x29d87d(_0x5e7fd9,_0x4aaa02,_0x37e4a3);
return!0x1;

}:function(_0x4fb036,_0x362f7b,_0x3058f8){
var _0x5bf6f2,_0x5af05c,_0x267a91,_0x261e62=[_0x3150fb,_0x4aa393];
if(_0x3058f8)for(;
_0x4fb036=_0x4fb036[_0x2a3a5c];
){
if((0x1===_0x4fb036['nodeType']||_0x116db2)&&_0x29d87d(_0x4fb036,_0x362f7b,_0x3058f8))return!0x0;

}else for(;
_0x4fb036=_0x4fb036[_0x2a3a5c];
)if(0x1===_0x4fb036['nodeType']||_0x116db2)if(_0x267a91=_0x4fb036[_0x3ba061]||(_0x4fb036[_0x3ba061]={

}),_0x5af05c=_0x267a91[_0x4fb036['uniqueID']]||(_0x267a91[_0x4fb036['uniqueID']]={

}),_0x3f9555&&_0x3f9555===_0x4fb036['nodeName']['toLowerCase']())_0x4fb036=_0x4fb036[_0x2a3a5c]||_0x4fb036;
else{
if((_0x5bf6f2=_0x5af05c[_0x12a9c3])&&_0x5bf6f2[0x0]===_0x3150fb&&_0x5bf6f2[0x1]===_0x4aa393)return _0x261e62[0x2]=_0x5bf6f2[0x2];
if(_0x5af05c[_0x12a9c3]=_0x261e62,_0x261e62[0x2]=_0x29d87d(_0x4fb036,_0x362f7b,_0x3058f8))return!0x0;

}return!0x1;

};

},_0x108eeb=function(_0x56db4f){
return 0x1<_0x56db4f['length']?function(_0x1b35b9,_0x1b9c9c,_0x29846c){
for(var _0x26d538=_0x56db4f['length'];
_0x26d538--;
)if(!_0x56db4f[_0x26d538](_0x1b35b9,_0x1b9c9c,_0x29846c))return!0x1;
return!0x0;

}:_0x56db4f[0x0];

},_0x31b5eb=function(_0x4e20f2,_0x2dddc2,_0x269a94,_0x187790,_0x191da9){
for(var _0x372d11,_0x1c1191=[],_0x3e04d2=0x0,_0x22e95f=_0x4e20f2['length'],_0x6e6431=null!=_0x2dddc2;
_0x3e04d2<_0x22e95f;
_0x3e04d2++)(_0x372d11=_0x4e20f2[_0x3e04d2])&&(_0x269a94&&!_0x269a94(_0x372d11,_0x187790,_0x191da9)||(_0x1c1191['push'](_0x372d11),_0x6e6431&&_0x2dddc2['push'](_0x3e04d2)));
return _0x1c1191;

},_0x4859f1=function(_0xe6d784,_0x14cfef,_0x115c1b,_0x18779e,_0x1e28bf,_0x2f8c63){
return _0x18779e&&!_0x18779e[_0x3ba061]&&(_0x18779e=_0x4859f1(_0x18779e)),_0x1e28bf&&!_0x1e28bf[_0x3ba061]&&(_0x1e28bf=_0x4859f1(_0x1e28bf,_0x2f8c63)),_0x39fd34(function(_0x1f89da,_0xce45e1,_0x4e7ea1,_0x400a59){
var _0x462edc,_0x14458b,_0x12190a=[],_0x1f0ee2=[],_0x6d0ca1=_0xce45e1['length'],_0x32a272;
if(!(_0x32a272=_0x1f89da)){
_0x32a272=_0x14cfef||'*';
for(var _0x44fe4f=_0x4e7ea1['nodeType']?[_0x4e7ea1]:_0x4e7ea1,_0xafc005=[],_0x4b5b71=0x0,_0x4669f7=_0x44fe4f['length'];
_0x4b5b71<_0x4669f7;
_0x4b5b71++)_0x449519(_0x32a272,_0x44fe4f[_0x4b5b71],_0xafc005);
_0x32a272=_0xafc005;

}_0x32a272=!_0xe6d784||!_0x1f89da&&_0x14cfef?_0x32a272:_0x31b5eb(_0x32a272,_0x12190a,_0xe6d784,_0x4e7ea1,_0x400a59);
_0x44fe4f=_0x115c1b?_0x1e28bf||(_0x1f89da?_0xe6d784:_0x6d0ca1||_0x18779e)?[]:_0xce45e1:_0x32a272;
if(_0x115c1b&&_0x115c1b(_0x32a272,_0x44fe4f,_0x4e7ea1,_0x400a59),_0x18779e){
_0x462edc=_0x31b5eb(_0x44fe4f,_0x1f0ee2);
_0x18779e(_0x462edc,[],_0x4e7ea1,_0x400a59);
for(_0x4e7ea1=_0x462edc['length'];
_0x4e7ea1--;
)(_0x14458b=_0x462edc[_0x4e7ea1])&&(_0x44fe4f[_0x1f0ee2[_0x4e7ea1]]=!(_0x32a272[_0x1f0ee2[_0x4e7ea1]]=_0x14458b));

}if(_0x1f89da){
if(_0x1e28bf||_0xe6d784){
if(_0x1e28bf){
_0x462edc=[];
for(_0x4e7ea1=_0x44fe4f['length'];
_0x4e7ea1--;
)(_0x14458b=_0x44fe4f[_0x4e7ea1])&&_0x462edc['push'](_0x32a272[_0x4e7ea1]=_0x14458b);
_0x1e28bf(null,_0x44fe4f=[],_0x462edc,_0x400a59);

}for(_0x4e7ea1=_0x44fe4f['length'];
_0x4e7ea1--;
)(_0x14458b=_0x44fe4f[_0x4e7ea1])&&-0x1<(_0x462edc=_0x1e28bf?_0x4b46d1(_0x1f89da,_0x14458b):_0x12190a[_0x4e7ea1])&&(_0x1f89da[_0x462edc]=!(_0xce45e1[_0x462edc]=_0x14458b));

}
}else _0x44fe4f=_0x31b5eb(_0x44fe4f===_0xce45e1?_0x44fe4f['splice'](_0x6d0ca1,_0x44fe4f['length']):_0x44fe4f),_0x1e28bf?_0x1e28bf(null,_0xce45e1,_0x44fe4f,_0x400a59):_0x32a44a['apply'](_0xce45e1,_0x44fe4f);

});

},_0x383169=function(_0x34d73e){
var _0x2f45bc,_0x8b9489,_0x1f2465,_0x489b2b=_0x34d73e['length'],_0x51b125=_0x38bcab['relative'][_0x34d73e[0x0]['type']];
_0x8b9489=_0x51b125||_0x38bcab['relative']['\x20'];
for(var _0x538d74=_0x51b125?0x1:0x0,_0x40b4d7=_0x57b67e(function(_0x53e09b){
return _0x53e09b===_0x2f45bc;

},_0x8b9489,!0x0),_0x148af6=_0x57b67e(function(_0x439f62){
return-0x1<_0x4b46d1(_0x2f45bc,_0x439f62);

},_0x8b9489,!0x0),_0x5e7b5a=[function(_0x4e585c,_0x151911,_0x232c49){
_0x4e585c=!_0x51b125&&(_0x232c49||_0x151911!==_0x2e580b)||((_0x2f45bc=_0x151911)['nodeType']?_0x40b4d7(_0x4e585c,_0x151911,_0x232c49):_0x148af6(_0x4e585c,_0x151911,_0x232c49));
return _0x2f45bc=null,_0x4e585c;

}];
_0x538d74<_0x489b2b;
_0x538d74++)if(_0x8b9489=_0x38bcab['relative'][_0x34d73e[_0x538d74]['type']])_0x5e7b5a=[_0x57b67e(_0x108eeb(_0x5e7b5a),_0x8b9489)];
else{
if(_0x8b9489=_0x38bcab['filter'][_0x34d73e[_0x538d74]['type']]['apply'](null,_0x34d73e[_0x538d74]['matches']),_0x8b9489[_0x3ba061]){
for(_0x1f2465=++_0x538d74;
_0x1f2465<_0x489b2b&&!_0x38bcab['relative'][_0x34d73e[_0x1f2465]['type']];
_0x1f2465++);
return _0x4859f1(0x1<_0x538d74&&_0x108eeb(_0x5e7b5a),0x1<_0x538d74&&_0x1624f0(_0x34d73e['slice'](0x0,_0x538d74-0x1)['concat']({
'value':'\x20'===_0x34d73e[_0x538d74-0x2]['type']?'*':''
}))['replace'](_0x2294b8,'$1'),_0x8b9489,_0x538d74<_0x1f2465&&_0x383169(_0x34d73e['slice'](_0x538d74,_0x1f2465)),_0x1f2465<_0x489b2b&&_0x383169(_0x34d73e=_0x34d73e['slice'](_0x1f2465)),_0x1f2465<_0x489b2b&&_0x1624f0(_0x34d73e));

}_0x5e7b5a['push'](_0x8b9489);

}return _0x108eeb(_0x5e7b5a);

},_0x307726,_0xd3ec59,_0x38bcab,_0x12ea38,_0x49df52,_0x392e9e,_0x5f3c0e,_0x52f0fe,_0x2e580b,_0x131adb,_0x454de9,_0x5d38fc,_0x1e6a25,_0x5ce2e0,_0x312dbb,_0x4aaccb,_0x41cec0,_0x39c1e6,_0x43d8b6,_0x3ba061='sizzle'+0x1*new Date(),_0x302983=_0x1b4a19['document'],_0x3150fb=0x0,_0x184c5c=0x0,_0x2669c2=_0x2344ae(),_0x3fb4c7=_0x2344ae(),_0x1bb47d=_0x2344ae(),_0x5de3f0=function(_0x5e9abc,_0x1b0397){
return _0x5e9abc===_0x1b0397&&(_0x454de9=!0x0),0x0;

},_0x4c7a7d={

}['hasOwnProperty'],_0x290af7=[],_0x13f6e8=_0x290af7['pop'],_0x3c7b20=_0x290af7['push'],_0x32a44a=_0x290af7['push'],_0x5df6d5=_0x290af7['slice'],_0x4b46d1=function(_0x9aed6d,_0x531fa9){
for(var _0x26184a=0x0,_0x35fd72=_0x9aed6d['length'];
_0x26184a<_0x35fd72;
_0x26184a++)if(_0x9aed6d[_0x26184a]===_0x531fa9)return _0x26184a;
return-0x1;

},_0x1ed2d2=/[\x20\t\r\n\f]+/g,_0x2294b8=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x2fcaeb=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x2ecf07=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x1f0bae=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x590aed=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x580590=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x473de1={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x50c4fa=/^(?:input|select|textarea|button)$/i,_0x3ad1e8=/^h\d$/i,_0x1ac746=/^[^{
]+\{
\s*\[native \w/,_0x3b3ea7=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x1e55ef=/[+~]/,_0x4b0a0b=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x1e46bb=function(_0x15195a,_0x5d3375,_0x2d0a76){
_0x15195a='0x'+_0x5d3375-0x10000;
return _0x15195a!==_0x15195a||_0x2d0a76?_0x5d3375:0x0>_0x15195a?String['fromCharCode'](_0x15195a+0x10000):String['fromCharCode'](_0x15195a>>0xa|0xd800,0x3ff&_0x15195a|0xdc00);

},_0x5dd1a2=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x41b400=function(_0x3e0cc0,_0x20e1f9){
return _0x20e1f9?' '===_0x3e0cc0?'�':_0x3e0cc0['slice'](0x0,-0x1)+'\x5c'+_0x3e0cc0['charCodeAt'](_0x3e0cc0['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x3e0cc0;

},_0x5b7253=function(){
_0x5d38fc();

},_0x1894fb=_0x57b67e(function(_0xee63dc){
return!0x0===_0xee63dc['disabled']&&('form'in _0xee63dc||'label'in _0xee63dc);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x32a44a['apply'](_0x290af7=_0x5df6d5['call'](_0x302983['childNodes']),_0x302983['childNodes']),_0x290af7[_0x302983['childNodes']['length']]['nodeType'];

}catch(_0xfc5ceb){
_0x32a44a={
'apply':_0x290af7['length']?function(_0x42eadd,_0xcb25f6){
_0x3c7b20['apply'](_0x42eadd,_0x5df6d5['call'](_0xcb25f6));

}:function(_0x38586e,_0x475b4b){
for(var _0x4630ad=_0x38586e['length'],_0x279baa=0x0;
_0x38586e[_0x4630ad++]=_0x475b4b[_0x279baa++];
);
_0x38586e['length']=_0x4630ad-0x1;

}
};

}_0xd3ec59=_0x449519['support']={

};
_0x49df52=_0x449519['isXML']=function(_0x3372fc){
_0x3372fc=_0x3372fc&&(_0x3372fc['ownerDocument']||_0x3372fc)['documentElement'];
return!!_0x3372fc&&'HTML'!==_0x3372fc['nodeName'];

};
_0x5d38fc=_0x449519['setDocument']=function(_0x3eac75){
var _0x2507d2,_0x1c6c87;
_0x3eac75=_0x3eac75?_0x3eac75['ownerDocument']||_0x3eac75:_0x302983;
return _0x3eac75!==_0x1e6a25&&0x9===_0x3eac75['nodeType']&&_0x3eac75['documentElement']?(_0x1e6a25=_0x3eac75,_0x5ce2e0=_0x1e6a25['documentElement'],_0x312dbb=!_0x49df52(_0x1e6a25),_0x302983!==_0x1e6a25&&(_0x1c6c87=_0x1e6a25['defaultView'])&&_0x1c6c87['top']!==_0x1c6c87&&(_0x1c6c87['addEventListener']?_0x1c6c87['addEventListener']('unload',_0x5b7253,!0x1):_0x1c6c87['attachEvent']&&_0x1c6c87['attachEvent']('onunload',_0x5b7253)),_0xd3ec59['attributes']=_0x55f5d1(function(_0x1271c5){
return _0x1271c5['className']='i',!_0x1271c5['getAttribute']('className');

}),_0xd3ec59['getElementsByTagName']=_0x55f5d1(function(_0x101c73){
return _0x101c73['appendChild'](_0x1e6a25['createComment']('')),!_0x101c73['getElementsByTagName']('*')['length'];

}),_0xd3ec59['getElementsByClassName']=_0x1ac746['test'](_0x1e6a25['getElementsByClassName']),_0xd3ec59['getById']=_0x55f5d1(function(_0x197591){
return _0x5ce2e0['appendChild'](_0x197591)['id']=_0x3ba061,!_0x1e6a25['getElementsByName']||!_0x1e6a25['getElementsByName'](_0x3ba061)['length'];

}),_0xd3ec59['getById']?(_0x38bcab['filter']['ID']=function(_0x149c6a){
var _0x68cc24=_0x149c6a['replace'](_0x4b0a0b,_0x1e46bb);
return function(_0x15d256){
return _0x15d256['getAttribute']('id')===_0x68cc24;

};

},_0x38bcab['find']['ID']=function(_0xd1655d,_0x2efeb8){
if('undefined'!=typeof _0x2efeb8['getElementById']&&_0x312dbb){
var _0x8b736=_0x2efeb8['getElementById'](_0xd1655d);
return _0x8b736?[_0x8b736]:[];

}
}):(_0x38bcab['filter']['ID']=function(_0x55bb03){
var _0x16c2fc=_0x55bb03['replace'](_0x4b0a0b,_0x1e46bb);
return function(_0x581d4d){
return(_0x581d4d='undefined'!=typeof _0x581d4d['getAttributeNode']&&_0x581d4d['getAttributeNode']('id'))&&_0x581d4d['value']===_0x16c2fc;

};

},_0x38bcab['find']['ID']=function(_0x5bfe80,_0x587c9b){
if('undefined'!=typeof _0x587c9b['getElementById']&&_0x312dbb){
var _0x528c3f,_0x5eede2,_0x56ca71,_0x25e8d8=_0x587c9b['getElementById'](_0x5bfe80);
if(_0x25e8d8){
if(_0x528c3f=_0x25e8d8['getAttributeNode']('id'),_0x528c3f&&_0x528c3f['value']===_0x5bfe80)return[_0x25e8d8];
_0x56ca71=_0x587c9b['getElementsByName'](_0x5bfe80);
for(_0x5eede2=0x0;
_0x25e8d8=_0x56ca71[_0x5eede2++];
)if(_0x528c3f=_0x25e8d8['getAttributeNode']('id'),_0x528c3f&&_0x528c3f['value']===_0x5bfe80)return[_0x25e8d8];

}return[];

}
}),_0x38bcab['find']['TAG']=_0xd3ec59['getElementsByTagName']?function(_0x40a4a7,_0x24be32){
return'undefined'!=typeof _0x24be32['getElementsByTagName']?_0x24be32['getElementsByTagName'](_0x40a4a7):_0xd3ec59['qsa']?_0x24be32['querySelectorAll'](_0x40a4a7):void 0x0;

}:function(_0x243a8d,_0xb3315a){
var _0x13b97b,_0x5b834a=[],_0xc6a785=0x0,_0x71d62d=_0xb3315a['getElementsByTagName'](_0x243a8d);
if('*'===_0x243a8d){
for(;
_0x13b97b=_0x71d62d[_0xc6a785++];
)0x1===_0x13b97b['nodeType']&&_0x5b834a['push'](_0x13b97b);
return _0x5b834a;

}return _0x71d62d;

},_0x38bcab['find']['CLASS']=_0xd3ec59['getElementsByClassName']&&function(_0x57b4e0,_0x5f5cfe){
if('undefined'!=typeof _0x5f5cfe['getElementsByClassName']&&_0x312dbb)return _0x5f5cfe['getElementsByClassName'](_0x57b4e0);

},_0x41cec0=[],_0x4aaccb=[],(_0xd3ec59['qsa']=_0x1ac746['test'](_0x1e6a25['querySelectorAll']))&&(_0x55f5d1(function(_0x5357c5){
_0x5ce2e0['appendChild'](_0x5357c5)['innerHTML']='<a\x20id=\x27'+_0x3ba061+'\x27></a><select\x20id=\x27'+_0x3ba061+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x5357c5['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x4aaccb['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x5357c5['querySelectorAll']('[selected]')['length']||_0x4aaccb['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x5357c5['querySelectorAll']('[id~='+_0x3ba061+'-]')['length']||_0x4aaccb['push']('~=');
_0x5357c5['querySelectorAll'](':checked')['length']||_0x4aaccb['push'](':checked');
_0x5357c5['querySelectorAll']('a#'+_0x3ba061+'+*')['length']||_0x4aaccb['push']('.#.+[+~]');

}),_0x55f5d1(function(_0xfda3cf){
_0xfda3cf['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x5b8de9=_0x1e6a25['createElement']('input');
_0x5b8de9['setAttribute']('type','hidden');
_0xfda3cf['appendChild'](_0x5b8de9)['setAttribute']('name','D');
_0xfda3cf['querySelectorAll']('[name=d]')['length']&&_0x4aaccb['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0xfda3cf['querySelectorAll'](':enabled')['length']&&_0x4aaccb['push'](':enabled',':disabled');
_0x5ce2e0['appendChild'](_0xfda3cf)['disabled']=!0x0;
0x2!==_0xfda3cf['querySelectorAll'](':disabled')['length']&&_0x4aaccb['push'](':enabled',':disabled');
_0xfda3cf['querySelectorAll']('*,:x');
_0x4aaccb['push'](',.*:');

})),(_0xd3ec59['matchesSelector']=_0x1ac746['test'](_0x39c1e6=_0x5ce2e0['matches']||_0x5ce2e0['webkitMatchesSelector']||_0x5ce2e0['mozMatchesSelector']||_0x5ce2e0['oMatchesSelector']||_0x5ce2e0['msMatchesSelector']))&&_0x55f5d1(function(_0x4e8eaf){
_0xd3ec59['disconnectedMatch']=_0x39c1e6['call'](_0x4e8eaf,'*');
_0x39c1e6['call'](_0x4e8eaf,'[s!=\x27\x27]:x');
_0x41cec0['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x4aaccb=_0x4aaccb['length']&&RegExp(_0x4aaccb['join']('|')),_0x41cec0=_0x41cec0['length']&&RegExp(_0x41cec0['join']('|')),_0x2507d2=_0x1ac746['test'](_0x5ce2e0['compareDocumentPosition']),_0x43d8b6=_0x2507d2||_0x1ac746['test'](_0x5ce2e0['contains'])?function(_0x34d4da,_0x33a803){
var _0xe48f85=0x9===_0x34d4da['nodeType']?_0x34d4da['documentElement']:_0x34d4da,_0x1fd2ee=_0x33a803&&_0x33a803['parentNode'];
return _0x34d4da===_0x1fd2ee||!(!_0x1fd2ee||0x1!==_0x1fd2ee['nodeType']||!(_0xe48f85['contains']?_0xe48f85['contains'](_0x1fd2ee):_0x34d4da['compareDocumentPosition']&&0x10&_0x34d4da['compareDocumentPosition'](_0x1fd2ee)));

}:function(_0x38fcde,_0x5389ab){
if(_0x5389ab)for(;
_0x5389ab=_0x5389ab['parentNode'];
)if(_0x5389ab===_0x38fcde)return!0x0;
return!0x1;

},_0x5de3f0=_0x2507d2?function(_0x3c9697,_0x39e233){
if(_0x3c9697===_0x39e233)return _0x454de9=!0x0,0x0;
var _0x318f32=!_0x3c9697['compareDocumentPosition']-!_0x39e233['compareDocumentPosition'];
return _0x318f32?_0x318f32:(_0x318f32=(_0x3c9697['ownerDocument']||_0x3c9697)===(_0x39e233['ownerDocument']||_0x39e233)?_0x3c9697['compareDocumentPosition'](_0x39e233):0x1,0x1&_0x318f32||!_0xd3ec59['sortDetached']&&_0x39e233['compareDocumentPosition'](_0x3c9697)===_0x318f32?_0x3c9697===_0x1e6a25||_0x3c9697['ownerDocument']===_0x302983&&_0x43d8b6(_0x302983,_0x3c9697)?-0x1:_0x39e233===_0x1e6a25||_0x39e233['ownerDocument']===_0x302983&&_0x43d8b6(_0x302983,_0x39e233)?0x1:_0x131adb?_0x4b46d1(_0x131adb,_0x3c9697)-_0x4b46d1(_0x131adb,_0x39e233):0x0:0x4&_0x318f32?-0x1:0x1);

}:function(_0x2154f0,_0x315f67){
if(_0x2154f0===_0x315f67)return _0x454de9=!0x0,0x0;
var _0x181546,_0x2cfcd6=0x0;
_0x181546=_0x2154f0['parentNode'];
var _0x2a5e3c=_0x315f67['parentNode'],_0x2d1a04=[_0x2154f0],_0x3939eb=[_0x315f67];
if(!_0x181546||!_0x2a5e3c)return _0x2154f0===_0x1e6a25?-0x1:_0x315f67===_0x1e6a25?0x1:_0x181546?-0x1:_0x2a5e3c?0x1:_0x131adb?_0x4b46d1(_0x131adb,_0x2154f0)-_0x4b46d1(_0x131adb,_0x315f67):0x0;
if(_0x181546===_0x2a5e3c)return _0x456235(_0x2154f0,_0x315f67);
for(_0x181546=_0x2154f0;
_0x181546=_0x181546['parentNode'];
)_0x2d1a04['unshift'](_0x181546);
for(_0x181546=_0x315f67;
_0x181546=_0x181546['parentNode'];
)_0x3939eb['unshift'](_0x181546);
for(;
_0x2d1a04[_0x2cfcd6]===_0x3939eb[_0x2cfcd6];
)_0x2cfcd6++;
return _0x2cfcd6?_0x456235(_0x2d1a04[_0x2cfcd6],_0x3939eb[_0x2cfcd6]):_0x2d1a04[_0x2cfcd6]===_0x302983?-0x1:_0x3939eb[_0x2cfcd6]===_0x302983?0x1:0x0;

},_0x1e6a25):_0x1e6a25;

};
_0x449519['matches']=function(_0x402644,_0x46db8c){
return _0x449519(_0x402644,null,null,_0x46db8c);

};
_0x449519['matchesSelector']=function(_0x1d40b0,_0x5a6797){
if((_0x1d40b0['ownerDocument']||_0x1d40b0)!==_0x1e6a25&&_0x5d38fc(_0x1d40b0),_0x5a6797=_0x5a6797['replace'](_0x1f0bae,'=\x27$1\x27]'),_0xd3ec59['matchesSelector']&&_0x312dbb&&!_0x1bb47d[_0x5a6797+'\x20']&&(!_0x41cec0||!_0x41cec0['test'](_0x5a6797))&&(!_0x4aaccb||!_0x4aaccb['test'](_0x5a6797)))try{
var _0x2bb3f5=_0x39c1e6['call'](_0x1d40b0,_0x5a6797);
if(_0x2bb3f5||_0xd3ec59['disconnectedMatch']||_0x1d40b0['document']&&0xb!==_0x1d40b0['document']['nodeType'])return _0x2bb3f5;

}catch(_0x22b748){

}return 0x0<_0x449519(_0x5a6797,_0x1e6a25,null,[_0x1d40b0])['length'];

};
_0x449519['contains']=function(_0x316cd1,_0x368ea4){
return(_0x316cd1['ownerDocument']||_0x316cd1)!==_0x1e6a25&&_0x5d38fc(_0x316cd1),_0x43d8b6(_0x316cd1,_0x368ea4);

};
_0x449519['attr']=function(_0xc56a96,_0x24130e){
(_0xc56a96['ownerDocument']||_0xc56a96)!==_0x1e6a25&&_0x5d38fc(_0xc56a96);
var _0x3f3395=_0x38bcab['attrHandle'][_0x24130e['toLowerCase']()],_0x3f3395=_0x3f3395&&_0x4c7a7d['call'](_0x38bcab['attrHandle'],_0x24130e['toLowerCase']())?_0x3f3395(_0xc56a96,_0x24130e,!_0x312dbb):void 0x0;
return void 0x0!==_0x3f3395?_0x3f3395:_0xd3ec59['attributes']||!_0x312dbb?_0xc56a96['getAttribute'](_0x24130e):(_0x3f3395=_0xc56a96['getAttributeNode'](_0x24130e))&&_0x3f3395['specified']?_0x3f3395['value']:null;

};
_0x449519['escape']=function(_0x517272){
return(_0x517272+'')['replace'](_0x5dd1a2,_0x41b400);

};
_0x449519['error']=function(_0x1bf210){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x1bf210);

};
_0x449519['uniqueSort']=function(_0xca2a05){
var _0x52f4,_0x2cb3b7=[],_0x2511bb=0x0,_0x541e5e=0x0;
if(_0x454de9=!_0xd3ec59['detectDuplicates'],_0x131adb=!_0xd3ec59['sortStable']&&_0xca2a05['slice'](0x0),_0xca2a05['sort'](_0x5de3f0),_0x454de9){
for(;
_0x52f4=_0xca2a05[_0x541e5e++];
)_0x52f4===_0xca2a05[_0x541e5e]&&(_0x2511bb=_0x2cb3b7['push'](_0x541e5e));
for(;
_0x2511bb--;
)_0xca2a05['splice'](_0x2cb3b7[_0x2511bb],0x1);

}return _0x131adb=null,_0xca2a05;

};
_0x12ea38=_0x449519['getText']=function(_0x474dbf){
var _0x20aad1,_0x5261e9='',_0x26c68f=0x0;
if(_0x20aad1=_0x474dbf['nodeType'])if(0x1===_0x20aad1||0x9===_0x20aad1||0xb===_0x20aad1){
if('string'==typeof _0x474dbf['textContent'])return _0x474dbf['textContent'];
for(_0x474dbf=_0x474dbf['firstChild'];
_0x474dbf;
_0x474dbf=_0x474dbf['nextSibling'])_0x5261e9+=_0x12ea38(_0x474dbf);

}else{
if(0x3===_0x20aad1||0x4===_0x20aad1)return _0x474dbf['nodeValue'];

}else for(;
_0x20aad1=_0x474dbf[_0x26c68f++];
)_0x5261e9+=_0x12ea38(_0x20aad1);
return _0x5261e9;

};
_0x38bcab=_0x449519['selectors']={
'cacheLength':0x32,'createPseudo':_0x39fd34,'match':_0x473de1,'attrHandle':{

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
'ATTR':function(_0x576130){
return _0x576130[0x1]=_0x576130[0x1]['replace'](_0x4b0a0b,_0x1e46bb),_0x576130[0x3]=(_0x576130[0x3]||_0x576130[0x4]||_0x576130[0x5]||'')['replace'](_0x4b0a0b,_0x1e46bb),'~='===_0x576130[0x2]&&(_0x576130[0x3]='\x20'+_0x576130[0x3]+'\x20'),_0x576130['slice'](0x0,0x4);

},'CHILD':function(_0x17e24a){
return _0x17e24a[0x1]=_0x17e24a[0x1]['toLowerCase'](),'nth'===_0x17e24a[0x1]['slice'](0x0,0x3)?(_0x17e24a[0x3]||_0x449519['error'](_0x17e24a[0x0]),_0x17e24a[0x4]=+(_0x17e24a[0x4]?_0x17e24a[0x5]+(_0x17e24a[0x6]||0x1):0x2*('even'===_0x17e24a[0x3]||'odd'===_0x17e24a[0x3])),_0x17e24a[0x5]=+(_0x17e24a[0x7]+_0x17e24a[0x8]||'odd'===_0x17e24a[0x3])):_0x17e24a[0x3]&&_0x449519['error'](_0x17e24a[0x0]),_0x17e24a;

},'PSEUDO':function(_0x536407){
var _0x1db2ef,_0x4ff47d=!_0x536407[0x6]&&_0x536407[0x2];
return _0x473de1['CHILD']['test'](_0x536407[0x0])?null:(_0x536407[0x3]?_0x536407[0x2]=_0x536407[0x4]||_0x536407[0x5]||'':_0x4ff47d&&_0x590aed['test'](_0x4ff47d)&&(_0x1db2ef=_0x392e9e(_0x4ff47d,!0x0))&&(_0x1db2ef=_0x4ff47d['indexOf'](')',_0x4ff47d['length']-_0x1db2ef)-_0x4ff47d['length'])&&(_0x536407[0x0]=_0x536407[0x0]['slice'](0x0,_0x1db2ef),_0x536407[0x2]=_0x4ff47d['slice'](0x0,_0x1db2ef)),_0x536407['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x45cf14){
var _0x1d5c6c=_0x45cf14['replace'](_0x4b0a0b,_0x1e46bb)['toLowerCase']();
return'*'===_0x45cf14?function(){
return!0x0;

}:function(_0x10cd6a){
return _0x10cd6a['nodeName']&&_0x10cd6a['nodeName']['toLowerCase']()===_0x1d5c6c;

};

},'CLASS':function(_0x2e1a0f){
var _0x4aa74e=_0x2669c2[_0x2e1a0f+'\x20'];
return _0x4aa74e||(_0x4aa74e=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2e1a0f+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2669c2(_0x2e1a0f,function(_0x381370){
return _0x4aa74e['test']('string'==typeof _0x381370['className']&&_0x381370['className']||'undefined'!=typeof _0x381370['getAttribute']&&_0x381370['getAttribute']('class')||'');

});

},'ATTR':function(_0x1ce89c,_0x3cd053,_0x2ee24e){
return function(_0x313697){
_0x313697=_0x449519['attr'](_0x313697,_0x1ce89c);
return null==_0x313697?'!='===_0x3cd053:!_0x3cd053||(_0x313697+='','='===_0x3cd053?_0x313697===_0x2ee24e:'!='===_0x3cd053?_0x313697!==_0x2ee24e:'^='===_0x3cd053?_0x2ee24e&&0x0===_0x313697['indexOf'](_0x2ee24e):'*='===_0x3cd053?_0x2ee24e&&-0x1<_0x313697['indexOf'](_0x2ee24e):'$='===_0x3cd053?_0x2ee24e&&_0x313697['slice'](-_0x2ee24e['length'])===_0x2ee24e:'~='===_0x3cd053?-0x1<('\x20'+_0x313697['replace'](_0x1ed2d2,'\x20')+'\x20')['indexOf'](_0x2ee24e):'|='===_0x3cd053&&(_0x313697===_0x2ee24e||_0x313697['slice'](0x0,_0x2ee24e['length']+0x1)===_0x2ee24e+'-'));

};

},'CHILD':function(_0x29a2eb,_0x149043,_0x504cd6,_0x5c4ba3,_0x59de32){
var _0x248219='nth'!==_0x29a2eb['slice'](0x0,0x3),_0x535f3a='last'!==_0x29a2eb['slice'](-0x4),_0x257e1d='of-type'===_0x149043;
return 0x1===_0x5c4ba3&&0x0===_0x59de32?function(_0x155f11){
return!!_0x155f11['parentNode'];

}:function(_0x5e7aba,_0x25cd69,_0x1dc8df){
var _0x45e722,_0x3b9c4b,_0x1795a2,_0x4fc418,_0x58bee4,_0x155d70;
_0x25cd69=_0x248219!==_0x535f3a?'nextSibling':'previousSibling';
var _0x32f9fb=_0x5e7aba['parentNode'],_0x42e7b3=_0x257e1d&&_0x5e7aba['nodeName']['toLowerCase']();
_0x1dc8df=!_0x1dc8df&&!_0x257e1d;
var _0x5b31ed=!0x1;
if(_0x32f9fb){
if(_0x248219){
for(;
_0x25cd69;
){
for(_0x4fc418=_0x5e7aba;
_0x4fc418=_0x4fc418[_0x25cd69];
)if(_0x257e1d?_0x4fc418['nodeName']['toLowerCase']()===_0x42e7b3:0x1===_0x4fc418['nodeType'])return!0x1;
_0x155d70=_0x25cd69='only'===_0x29a2eb&&!_0x155d70&&'nextSibling';

}return!0x0;

}if(_0x155d70=[_0x535f3a?_0x32f9fb['firstChild']:_0x32f9fb['lastChild']],_0x535f3a&&_0x1dc8df){
_0x4fc418=_0x32f9fb;
_0x1795a2=_0x4fc418[_0x3ba061]||(_0x4fc418[_0x3ba061]={

});
_0x3b9c4b=_0x1795a2[_0x4fc418['uniqueID']]||(_0x1795a2[_0x4fc418['uniqueID']]={

});
_0x45e722=_0x3b9c4b[_0x29a2eb]||[];
_0x5b31ed=(_0x58bee4=_0x45e722[0x0]===_0x3150fb&&_0x45e722[0x1])&&_0x45e722[0x2];
for(_0x4fc418=_0x58bee4&&_0x32f9fb['childNodes'][_0x58bee4];
_0x4fc418=++_0x58bee4&&_0x4fc418&&_0x4fc418[_0x25cd69]||(_0x5b31ed=_0x58bee4=0x0)||_0x155d70['pop']();
)if(0x1===_0x4fc418['nodeType']&&++_0x5b31ed&&_0x4fc418===_0x5e7aba){
_0x3b9c4b[_0x29a2eb]=[_0x3150fb,_0x58bee4,_0x5b31ed];
break;

}
}else if(_0x1dc8df&&(_0x4fc418=_0x5e7aba,_0x1795a2=_0x4fc418[_0x3ba061]||(_0x4fc418[_0x3ba061]={

}),_0x3b9c4b=_0x1795a2[_0x4fc418['uniqueID']]||(_0x1795a2[_0x4fc418['uniqueID']]={

}),_0x45e722=_0x3b9c4b[_0x29a2eb]||[],_0x58bee4=_0x45e722[0x0]===_0x3150fb&&_0x45e722[0x1],_0x5b31ed=_0x58bee4),!0x1===_0x5b31ed)for(;
(_0x4fc418=++_0x58bee4&&_0x4fc418&&_0x4fc418[_0x25cd69]||(_0x5b31ed=_0x58bee4=0x0)||_0x155d70['pop']())&&(!(_0x257e1d?_0x4fc418['nodeName']['toLowerCase']()===_0x42e7b3:0x1===_0x4fc418['nodeType'])||!++_0x5b31ed||!(_0x1dc8df&&(_0x1795a2=_0x4fc418[_0x3ba061]||(_0x4fc418[_0x3ba061]={

}),_0x3b9c4b=_0x1795a2[_0x4fc418['uniqueID']]||(_0x1795a2[_0x4fc418['uniqueID']]={

}),_0x3b9c4b[_0x29a2eb]=[_0x3150fb,_0x5b31ed]),_0x4fc418===_0x5e7aba));
);
return _0x5b31ed-=_0x59de32,_0x5b31ed===_0x5c4ba3||0x0===_0x5b31ed%_0x5c4ba3&&0x0<=_0x5b31ed/_0x5c4ba3;

}
};

},'PSEUDO':function(_0x587517,_0x28496f){
var _0x618962,_0x3b8630=_0x38bcab['pseudos'][_0x587517]||_0x38bcab['setFilters'][_0x587517['toLowerCase']()]||_0x449519['error']('unsupported\x20pseudo:\x20'+_0x587517);
return _0x3b8630[_0x3ba061]?_0x3b8630(_0x28496f):0x1<_0x3b8630['length']?(_0x618962=[_0x587517,_0x587517,'',_0x28496f],_0x38bcab['setFilters']['hasOwnProperty'](_0x587517['toLowerCase']())?_0x39fd34(function(_0x5a2ecb,_0x1a5547){
for(var _0x8ef9c7,_0x4b8846=_0x3b8630(_0x5a2ecb,_0x28496f),_0x221ce7=_0x4b8846['length'];
_0x221ce7--;
)_0x8ef9c7=_0x4b46d1(_0x5a2ecb,_0x4b8846[_0x221ce7]),_0x5a2ecb[_0x8ef9c7]=!(_0x1a5547[_0x8ef9c7]=_0x4b8846[_0x221ce7]);

}):function(_0x45b421){
return _0x3b8630(_0x45b421,0x0,_0x618962);

}):_0x3b8630;

}
},'pseudos':{
'not':_0x39fd34(function(_0x17f964){
var _0x3eae0e=[],_0x31c9b7=[],_0x458e69=_0x5f3c0e(_0x17f964['replace'](_0x2294b8,'$1'));
return _0x458e69[_0x3ba061]?_0x39fd34(function(_0x4be424,_0x48a5bd,_0x37715f,_0x252709){
var _0x47bb09;
_0x37715f=_0x458e69(_0x4be424,null,_0x252709,[]);
for(_0x252709=_0x4be424['length'];
_0x252709--;
)(_0x47bb09=_0x37715f[_0x252709])&&(_0x4be424[_0x252709]=!(_0x48a5bd[_0x252709]=_0x47bb09));

}):function(_0x417c37,_0x802951,_0x3825cb){
return _0x3eae0e[0x0]=_0x417c37,_0x458e69(_0x3eae0e,null,_0x3825cb,_0x31c9b7),_0x3eae0e[0x0]=null,!_0x31c9b7['pop']();

};

}),'has':_0x39fd34(function(_0x43965f){
return function(_0x17937b){
return 0x0<_0x449519(_0x43965f,_0x17937b)['length'];

};

}),'contains':_0x39fd34(function(_0x4b96c3){
return _0x4b96c3=_0x4b96c3['replace'](_0x4b0a0b,_0x1e46bb),function(_0x1cbb72){
return-0x1<(_0x1cbb72['textContent']||_0x1cbb72['innerText']||_0x12ea38(_0x1cbb72))['indexOf'](_0x4b96c3);

};

}),'lang':_0x39fd34(function(_0x1fc731){
return _0x580590['test'](_0x1fc731||'')||_0x449519['error']('unsupported\x20lang:\x20'+_0x1fc731),_0x1fc731=_0x1fc731['replace'](_0x4b0a0b,_0x1e46bb)['toLowerCase'](),function(_0x2a2515){
var _0x394af8;
do if(_0x394af8=_0x312dbb?_0x2a2515['lang']:_0x2a2515['getAttribute']('xml:lang')||_0x2a2515['getAttribute']('lang'))return _0x394af8=_0x394af8['toLowerCase'](),_0x394af8===_0x1fc731||0x0===_0x394af8['indexOf'](_0x1fc731+'-');
while((_0x2a2515=_0x2a2515['parentNode'])&&0x1===_0x2a2515['nodeType']);
return!0x1;

};

}),'target':function(_0xdde5d9){
var _0x161672=_0x1b4a19['location']&&_0x1b4a19['location']['hash'];
return _0x161672&&_0x161672['slice'](0x1)===_0xdde5d9['id'];

},'root':function(_0x2fe5ef){
return _0x2fe5ef===_0x5ce2e0;

},'focus':function(_0x5a2031){
return _0x5a2031===_0x1e6a25['activeElement']&&(!_0x1e6a25['hasFocus']||_0x1e6a25['hasFocus']())&&!(!_0x5a2031['type']&&!_0x5a2031['href']&&!~_0x5a2031['tabIndex']);

},'enabled':_0x12d0bf(!0x1),'disabled':_0x12d0bf(!0x0),'checked':function(_0x5971f6){
var _0x515d9d=_0x5971f6['nodeName']['toLowerCase']();
return'input'===_0x515d9d&&!!_0x5971f6['checked']||'option'===_0x515d9d&&!!_0x5971f6['selected'];

},'selected':function(_0x2e1b5a){
return _0x2e1b5a['parentNode']&&_0x2e1b5a['parentNode']['selectedIndex'],!0x0===_0x2e1b5a['selected'];

},'empty':function(_0x18c1f4){
for(_0x18c1f4=_0x18c1f4['firstChild'];
_0x18c1f4;
_0x18c1f4=_0x18c1f4['nextSibling'])if(0x6>_0x18c1f4['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0xa5c690){
return!_0x38bcab['pseudos']['empty'](_0xa5c690);

},'header':function(_0x23026e){
return _0x3ad1e8['test'](_0x23026e['nodeName']);

},'input':function(_0x45fc8a){
return _0x50c4fa['test'](_0x45fc8a['nodeName']);

},'button':function(_0x16f023){
var _0x28214f=_0x16f023['nodeName']['toLowerCase']();
return'input'===_0x28214f&&'button'===_0x16f023['type']||'button'===_0x28214f;

},'text':function(_0x47f689){
var _0x5e2535;
return'input'===_0x47f689['nodeName']['toLowerCase']()&&'text'===_0x47f689['type']&&(null==(_0x5e2535=_0x47f689['getAttribute']('type'))||'text'===_0x5e2535['toLowerCase']());

},'first':_0x228864(function(){
return[0x0];

}),'last':_0x228864(function(_0x3ed597,_0x4aebd8){
return[_0x4aebd8-0x1];

}),'eq':_0x228864(function(_0x3af126,_0x3ae41e,_0x549e3d){
return[0x0>_0x549e3d?_0x549e3d+_0x3ae41e:_0x549e3d];

}),'even':_0x228864(function(_0x13300f,_0xf96364){
for(var _0x5ecef1=0x0;
_0x5ecef1<_0xf96364;
_0x5ecef1+=0x2)_0x13300f['push'](_0x5ecef1);
return _0x13300f;

}),'odd':_0x228864(function(_0x4afec6,_0xf1733b){
for(var _0x24c096=0x1;
_0x24c096<_0xf1733b;
_0x24c096+=0x2)_0x4afec6['push'](_0x24c096);
return _0x4afec6;

}),'lt':_0x228864(function(_0x6b01c3,_0x2f1bb9,_0x320cf2){
for(_0x2f1bb9=0x0>_0x320cf2?_0x320cf2+_0x2f1bb9:_0x320cf2;
0x0<=--_0x2f1bb9;
)_0x6b01c3['push'](_0x2f1bb9);
return _0x6b01c3;

}),'gt':_0x228864(function(_0x3d1ccb,_0x216ad6,_0x4c3329){
for(_0x4c3329=0x0>_0x4c3329?_0x4c3329+_0x216ad6:_0x4c3329;
++_0x4c3329<_0x216ad6;
)_0x3d1ccb['push'](_0x4c3329);
return _0x3d1ccb;

})
}
};
_0x38bcab['pseudos']['nth']=_0x38bcab['pseudos']['eq'];
for(_0x307726 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x38bcab['pseudos'][_0x307726]=_0x3144f3(_0x307726);
for(_0x307726 in{
'submit':!0x0,'reset':!0x0
})_0x38bcab['pseudos'][_0x307726]=_0x3cfeb2(_0x307726);
_0x1d595e['prototype']=_0x38bcab['filters']=_0x38bcab['pseudos'];
_0x38bcab['setFilters']=new _0x1d595e();
_0x392e9e=_0x449519['tokenize']=function(_0x44de21,_0x67f706){
var _0x27e6cb,_0x3b35a9,_0x4bcd06,_0x5b83d1,_0x63cf8,_0x1613fb,_0x430edd;
if(_0x63cf8=_0x3fb4c7[_0x44de21+'\x20'])return _0x67f706?0x0:_0x63cf8['slice'](0x0);
_0x63cf8=_0x44de21;
_0x1613fb=[];
for(_0x430edd=_0x38bcab['preFilter'];
_0x63cf8;
){
_0x27e6cb&&!(_0x3b35a9=_0x2fcaeb['exec'](_0x63cf8))||(_0x3b35a9&&(_0x63cf8=_0x63cf8['slice'](_0x3b35a9[0x0]['length'])||_0x63cf8),_0x1613fb['push'](_0x4bcd06=[]));
_0x27e6cb=!0x1;
(_0x3b35a9=_0x2ecf07['exec'](_0x63cf8))&&(_0x27e6cb=_0x3b35a9['shift'](),_0x4bcd06['push']({
'value':_0x27e6cb,'type':_0x3b35a9[0x0]['replace'](_0x2294b8,'\x20')
}),_0x63cf8=_0x63cf8['slice'](_0x27e6cb['length']));
for(_0x5b83d1 in _0x38bcab['filter'])!(_0x3b35a9=_0x473de1[_0x5b83d1]['exec'](_0x63cf8))||_0x430edd[_0x5b83d1]&&!(_0x3b35a9=_0x430edd[_0x5b83d1](_0x3b35a9))||(_0x27e6cb=_0x3b35a9['shift'](),_0x4bcd06['push']({
'value':_0x27e6cb,'type':_0x5b83d1,'matches':_0x3b35a9
}),_0x63cf8=_0x63cf8['slice'](_0x27e6cb['length']));
if(!_0x27e6cb)break;

}return _0x67f706?_0x63cf8['length']:_0x63cf8?_0x449519['error'](_0x44de21):_0x3fb4c7(_0x44de21,_0x1613fb)['slice'](0x0);

};
_0x6a7a54=(_0x5f3c0e=_0x449519['compile']=function(_0x30d289,_0x4d7075){
var _0x5456dc,_0x52406e=[],_0x36cf90=[],_0x5bab8d=_0x1bb47d[_0x30d289+'\x20'];
if(!_0x5bab8d){
_0x4d7075||(_0x4d7075=_0x392e9e(_0x30d289));
for(_0x5456dc=_0x4d7075['length'];
_0x5456dc--;
)_0x5bab8d=_0x383169(_0x4d7075[_0x5456dc]),_0x5bab8d[_0x3ba061]?_0x52406e['push'](_0x5bab8d):_0x36cf90['push'](_0x5bab8d);
_0x5456dc=_0x1bb47d;
var _0xa11d7c=0x0<_0x52406e['length'],_0x3865c0=0x0<_0x36cf90['length'],_0x5bab8d=function(_0xecb76f,_0x505905,_0x569fa9,_0x4a604f,_0x24e7a0){
var _0x5b3c8f,_0x2dbbed,_0x4b8360,_0x21bce5=0x0,_0x5ee9a5='0',_0xd86453=_0xecb76f&&[],_0x6994e7=[],_0x4f803b=_0x2e580b,_0x4172a2=_0xecb76f||_0x3865c0&&_0x38bcab['find']['TAG']('*',_0x24e7a0),_0x5c35a3=_0x3150fb+=null==_0x4f803b?0x1:Math['random']()||0.1,_0x521094=_0x4172a2['length'];
for(_0x24e7a0&&(_0x2e580b=_0x505905===_0x1e6a25||_0x505905||_0x24e7a0);
_0x5ee9a5!==_0x521094&&null!=(_0x5b3c8f=_0x4172a2[_0x5ee9a5]);
_0x5ee9a5++){
if(_0x3865c0&&_0x5b3c8f){
_0x2dbbed=0x0;
for(_0x505905||_0x5b3c8f['ownerDocument']===_0x1e6a25||(_0x5d38fc(_0x5b3c8f),_0x569fa9=!_0x312dbb);
_0x4b8360=_0x36cf90[_0x2dbbed++];
)if(_0x4b8360(_0x5b3c8f,_0x505905||_0x1e6a25,_0x569fa9)){
_0x4a604f['push'](_0x5b3c8f);
break;

}_0x24e7a0&&(_0x3150fb=_0x5c35a3);

}_0xa11d7c&&((_0x5b3c8f=!_0x4b8360&&_0x5b3c8f)&&_0x21bce5--,_0xecb76f&&_0xd86453['push'](_0x5b3c8f));

}if(_0x21bce5+=_0x5ee9a5,_0xa11d7c&&_0x5ee9a5!==_0x21bce5){
for(_0x2dbbed=0x0;
_0x4b8360=_0x52406e[_0x2dbbed++];
)_0x4b8360(_0xd86453,_0x6994e7,_0x505905,_0x569fa9);
if(_0xecb76f){
if(0x0<_0x21bce5)for(;
_0x5ee9a5--;
)_0xd86453[_0x5ee9a5]||_0x6994e7[_0x5ee9a5]||(_0x6994e7[_0x5ee9a5]=_0x13f6e8['call'](_0x4a604f));
_0x6994e7=_0x31b5eb(_0x6994e7);

}_0x32a44a['apply'](_0x4a604f,_0x6994e7);
_0x24e7a0&&!_0xecb76f&&0x0<_0x6994e7['length']&&0x1<_0x21bce5+_0x52406e['length']&&_0x449519['uniqueSort'](_0x4a604f);

}return _0x24e7a0&&(_0x3150fb=_0x5c35a3,_0x2e580b=_0x4f803b),_0xd86453;

},_0x5bab8d=_0xa11d7c?_0x39fd34(_0x5bab8d):_0x5bab8d,_0x5bab8d=_0x5456dc(_0x30d289,_0x5bab8d);
_0x5bab8d['selector']=_0x30d289;

}return _0x5bab8d;

},_0x52f0fe=_0x449519['select']=function(_0x4e215b,_0x4f7dfb,_0x1fdc65,_0x1865fe){
var _0x3b8ec8,_0x448d41,_0x5ba7bb,_0xa740ee,_0x5bacf2,_0x2ebe27='function'==typeof _0x4e215b&&_0x4e215b,_0x2043ca=!_0x1865fe&&_0x392e9e(_0x4e215b=_0x2ebe27['selector']||_0x4e215b);
if(_0x1fdc65=_0x1fdc65||[],0x1===_0x2043ca['length']){
if(_0x448d41=_0x2043ca[0x0]=_0x2043ca[0x0]['slice'](0x0),0x2<_0x448d41['length']&&'ID'===(_0x5ba7bb=_0x448d41[0x0])['type']&&0x9===_0x4f7dfb['nodeType']&&_0x312dbb&&_0x38bcab['relative'][_0x448d41[0x1]['type']]){
if(_0x4f7dfb=(_0x38bcab['find']['ID'](_0x5ba7bb['matches'][0x0]['replace'](_0x4b0a0b,_0x1e46bb),_0x4f7dfb)||[])[0x0],!_0x4f7dfb)return _0x1fdc65;
_0x2ebe27&&(_0x4f7dfb=_0x4f7dfb['parentNode']);
_0x4e215b=_0x4e215b['slice'](_0x448d41['shift']()['value']['length']);

}for(_0x3b8ec8=_0x473de1['needsContext']['test'](_0x4e215b)?0x0:_0x448d41['length'];
_0x3b8ec8--&&!(_0x5ba7bb=_0x448d41[_0x3b8ec8],_0x38bcab['relative'][_0xa740ee=_0x5ba7bb['type']]);
)if((_0x5bacf2=_0x38bcab['find'][_0xa740ee])&&(_0x1865fe=_0x5bacf2(_0x5ba7bb['matches'][0x0]['replace'](_0x4b0a0b,_0x1e46bb),_0x1e55ef['test'](_0x448d41[0x0]['type'])&&_0x498bef(_0x4f7dfb['parentNode'])||_0x4f7dfb))){
if(_0x448d41['splice'](_0x3b8ec8,0x1),_0x4e215b=_0x1865fe['length']&&_0x1624f0(_0x448d41),!_0x4e215b)return _0x32a44a['apply'](_0x1fdc65,_0x1865fe),_0x1fdc65;
break;

}
}return(_0x2ebe27||_0x5f3c0e(_0x4e215b,_0x2043ca))(_0x1865fe,_0x4f7dfb,!_0x312dbb,_0x1fdc65,!_0x4f7dfb||_0x1e55ef['test'](_0x4e215b)&&_0x498bef(_0x4f7dfb['parentNode'])||_0x4f7dfb),_0x1fdc65;

},_0xd3ec59['sortStable']=_0x3ba061['split']('')['sort'](_0x5de3f0)['join']('')===_0x3ba061,_0xd3ec59['detectDuplicates']=!!_0x454de9,_0x5d38fc(),_0xd3ec59['sortDetached']=_0x55f5d1(function(_0x3c3c7e){
return 0x1&_0x3c3c7e['compareDocumentPosition'](_0x1e6a25['createElement']('fieldset'));

}),_0x55f5d1(function(_0x202676){
return _0x202676['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x202676['firstChild']['getAttribute']('href');

})||_0x425dd2('type|href|height|width',function(_0x4e23e0,_0x396500,_0x2d4a66){
if(!_0x2d4a66)return _0x4e23e0['getAttribute'](_0x396500,'type'===_0x396500['toLowerCase']()?0x1:0x2);

}),_0xd3ec59['attributes']&&_0x55f5d1(function(_0x89858b){
return _0x89858b['innerHTML']='<input/>',_0x89858b['firstChild']['setAttribute']('value',''),''===_0x89858b['firstChild']['getAttribute']('value');

})||_0x425dd2('value',function(_0x5dafaf,_0x3efd93,_0x208971){
if(!_0x208971&&'input'===_0x5dafaf['nodeName']['toLowerCase']())return _0x5dafaf['defaultValue'];

}),_0x55f5d1(function(_0xa8bd4c){
return null==_0xa8bd4c['getAttribute']('disabled');

})||_0x425dd2('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x57559c,_0x1be270,_0x46dc19){
var _0x5b2ddd;
if(!_0x46dc19)return!0x0===_0x57559c[_0x1be270]?_0x1be270['toLowerCase']():(_0x5b2ddd=_0x57559c['getAttributeNode'](_0x1be270))&&_0x5b2ddd['specified']?_0x5b2ddd['value']:null;

}),_0x449519);
_0x454116['find']=_0x6a7a54;
_0x454116['expr']=_0x6a7a54['selectors'];
_0x454116['expr'][':']=_0x454116['expr']['pseudos'];
_0x454116['uniqueSort']=_0x454116['unique']=_0x6a7a54['uniqueSort'];
_0x454116['text']=_0x6a7a54['getText'];
_0x454116['isXMLDoc']=_0x6a7a54['isXML'];
_0x454116['contains']=_0x6a7a54['contains'];
_0x454116['escapeSelector']=_0x6a7a54['escape'];
var _0x540ab6=function(_0x1bd28c,_0x25c03c,_0x217e34){
for(var _0x5955e6=[],_0x2b923f=void 0x0!==_0x217e34;
(_0x1bd28c=_0x1bd28c[_0x25c03c])&&0x9!==_0x1bd28c['nodeType'];
)if(0x1===_0x1bd28c['nodeType']){
if(_0x2b923f&&_0x454116(_0x1bd28c)['is'](_0x217e34))break;
_0x5955e6['push'](_0x1bd28c);

}return _0x5955e6;

},_0x2b56d6=function(_0x25a630,_0x1a0391){
for(var _0x178a5d=[];
_0x25a630;
_0x25a630=_0x25a630['nextSibling'])0x1===_0x25a630['nodeType']&&_0x25a630!==_0x1a0391&&_0x178a5d['push'](_0x25a630);
return _0x178a5d;

},_0x3fcc9b=_0x454116['expr']['match']['needsContext'],_0x940083=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x37d3bb=/^.[^:#\[\.,]*$/;
_0x454116['filter']=function(_0xe489a0,_0x2b6413,_0x41968b){
var _0x387a54=_0x2b6413[0x0];
return _0x41968b&&(_0xe489a0=':not('+_0xe489a0+')'),0x1===_0x2b6413['length']&&0x1===_0x387a54['nodeType']?_0x454116['find']['matchesSelector'](_0x387a54,_0xe489a0)?[_0x387a54]:[]:_0x454116['find']['matches'](_0xe489a0,_0x454116['grep'](_0x2b6413,function(_0x1fbcdf){
return 0x1===_0x1fbcdf['nodeType'];

}));

};
_0x454116['fn']['extend']({
'find':function(_0x3f46ab){
var _0x455881,_0x229c56,_0xaca5f5=this['length'],_0x4d266e=this;
if('string'!=typeof _0x3f46ab)return this['pushStack'](_0x454116(_0x3f46ab)['filter'](function(){
for(_0x455881=0x0;
_0x455881<_0xaca5f5;
_0x455881++)if(_0x454116['contains'](_0x4d266e[_0x455881],this))return!0x0;

}));
_0x229c56=this['pushStack']([]);
for(_0x455881=0x0;
_0x455881<_0xaca5f5;
_0x455881++)_0x454116['find'](_0x3f46ab,_0x4d266e[_0x455881],_0x229c56);
return 0x1<_0xaca5f5?_0x454116['uniqueSort'](_0x229c56):_0x229c56;

},'filter':function(_0x31d4ad){
return this['pushStack'](_0x15c39d(this,_0x31d4ad||[],!0x1));

},'not':function(_0x4f9878){
return this['pushStack'](_0x15c39d(this,_0x4f9878||[],!0x0));

},'is':function(_0x5e36b9){
return!!_0x15c39d(this,'string'==typeof _0x5e36b9&&_0x3fcc9b['test'](_0x5e36b9)?_0x454116(_0x5e36b9):_0x5e36b9||[],!0x1)['length'];

}
});
var _0x178bcf,_0xb9c530=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x454116['fn']['init']=function(_0xfd74c1,_0x102e9f,_0x3cfe9d){
var _0x2198fa,_0x343acb;
if(!_0xfd74c1)return this;
if(_0x3cfe9d=_0x3cfe9d||_0x178bcf,'string'==typeof _0xfd74c1){
if(_0x2198fa='<'===_0xfd74c1[0x0]&&'>'===_0xfd74c1[_0xfd74c1['length']-0x1]&&0x3<=_0xfd74c1['length']?[null,_0xfd74c1,null]:_0xb9c530['exec'](_0xfd74c1),!_0x2198fa||!_0x2198fa[0x1]&&_0x102e9f)return!_0x102e9f||_0x102e9f['jquery']?(_0x102e9f||_0x3cfe9d)['find'](_0xfd74c1):this['constructor'](_0x102e9f)['find'](_0xfd74c1);
if(_0x2198fa[0x1]){
if(_0x102e9f=_0x102e9f instanceof _0x454116?_0x102e9f[0x0]:_0x102e9f,_0x454116['merge'](this,_0x454116['parseHTML'](_0x2198fa[0x1],_0x102e9f&&_0x102e9f['nodeType']?_0x102e9f['ownerDocument']||_0x102e9f:_0x2cb5af,!0x0)),_0x940083['test'](_0x2198fa[0x1])&&_0x454116['isPlainObject'](_0x102e9f))for(_0x2198fa in _0x102e9f)_0x454116['isFunction'](this[_0x2198fa])?this[_0x2198fa](_0x102e9f[_0x2198fa]):this['attr'](_0x2198fa,_0x102e9f[_0x2198fa]);
return this;

}return _0x343acb=_0x2cb5af['getElementById'](_0x2198fa[0x2]),_0x343acb&&(this[0x0]=_0x343acb,this['length']=0x1),this;

}return _0xfd74c1['nodeType']?(this[0x0]=_0xfd74c1,this['length']=0x1,this):_0x454116['isFunction'](_0xfd74c1)?void 0x0!==_0x3cfe9d['ready']?_0x3cfe9d['ready'](_0xfd74c1):_0xfd74c1(_0x454116):_0x454116['makeArray'](_0xfd74c1,this);

})['prototype']=_0x454116['fn'];
_0x178bcf=_0x454116(_0x2cb5af);
var _0x3e1556=/^(?:parents|prev(?:Until|All))/,_0x410f28={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x454116['fn']['extend']({
'has':function(_0x39af81){
var _0x5c22ef=_0x454116(_0x39af81,this),_0x4b87c6=_0x5c22ef['length'];
return this['filter'](function(){
for(var _0x36826c=0x0;
_0x36826c<_0x4b87c6;
_0x36826c++)if(_0x454116['contains'](this,_0x5c22ef[_0x36826c]))return!0x0;

});

},'closest':function(_0x54582f,_0x225dad){
var _0x9d87df,_0x526f56=0x0,_0x7e3beb=this['length'],_0x21b669=[],_0x71fde4='string'!=typeof _0x54582f&&_0x454116(_0x54582f);
if(!_0x3fcc9b['test'](_0x54582f))for(;
_0x526f56<_0x7e3beb;
_0x526f56++)for(_0x9d87df=this[_0x526f56];
_0x9d87df&&_0x9d87df!==_0x225dad;
_0x9d87df=_0x9d87df['parentNode'])if(0xb>_0x9d87df['nodeType']&&(_0x71fde4?-0x1<_0x71fde4['index'](_0x9d87df):0x1===_0x9d87df['nodeType']&&_0x454116['find']['matchesSelector'](_0x9d87df,_0x54582f))){
_0x21b669['push'](_0x9d87df);
break;

}return this['pushStack'](0x1<_0x21b669['length']?_0x454116['uniqueSort'](_0x21b669):_0x21b669);

},'index':function(_0x2756e2){
return _0x2756e2?'string'==typeof _0x2756e2?_0x2dcd3['call'](_0x454116(_0x2756e2),this[0x0]):_0x2dcd3['call'](this,_0x2756e2['jquery']?_0x2756e2[0x0]:_0x2756e2):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x522855,_0x2582bf){
return this['pushStack'](_0x454116['uniqueSort'](_0x454116['merge'](this['get'](),_0x454116(_0x522855,_0x2582bf))));

},'addBack':function(_0x2d0c48){
return this['add'](null==_0x2d0c48?this['prevObject']:this['prevObject']['filter'](_0x2d0c48));

}
});
_0x454116['each']({
'parent':function(_0x3631f9){
return(_0x3631f9=_0x3631f9['parentNode'])&&0xb!==_0x3631f9['nodeType']?_0x3631f9:null;

},'parents':function(_0x47ae4d){
return _0x540ab6(_0x47ae4d,'parentNode');

},'parentsUntil':function(_0x2c5762,_0xa4ef32,_0x4a99a7){
return _0x540ab6(_0x2c5762,'parentNode',_0x4a99a7);

},'next':function(_0x2ecf08){
return _0x5d77c4(_0x2ecf08,'nextSibling');

},'prev':function(_0x90114a){
return _0x5d77c4(_0x90114a,'previousSibling');

},'nextAll':function(_0xbe003c){
return _0x540ab6(_0xbe003c,'nextSibling');

},'prevAll':function(_0x1676fa){
return _0x540ab6(_0x1676fa,'previousSibling');

},'nextUntil':function(_0x2cb52e,_0x25e0fe,_0x291533){
return _0x540ab6(_0x2cb52e,'nextSibling',_0x291533);

},'prevUntil':function(_0x260dc8,_0x22d233,_0x165531){
return _0x540ab6(_0x260dc8,'previousSibling',_0x165531);

},'siblings':function(_0x5cf5fc){
return _0x2b56d6((_0x5cf5fc['parentNode']||{

})['firstChild'],_0x5cf5fc);

},'children':function(_0x32160a){
return _0x2b56d6(_0x32160a['firstChild']);

},'contents':function(_0x10be79){
return _0x18544c(_0x10be79,'iframe')?_0x10be79['contentDocument']:(_0x18544c(_0x10be79,'template')&&(_0x10be79=_0x10be79['content']||_0x10be79),_0x454116['merge']([],_0x10be79['childNodes']));

}
},function(_0x13c05c,_0x2c31d0){
_0x454116['fn'][_0x13c05c]=function(_0x5e3f46,_0x1d7c7c){
var _0x1b1876=_0x454116['map'](this,_0x2c31d0,_0x5e3f46);
return'Until'!==_0x13c05c['slice'](-0x5)&&(_0x1d7c7c=_0x5e3f46),_0x1d7c7c&&'string'==typeof _0x1d7c7c&&(_0x1b1876=_0x454116['filter'](_0x1d7c7c,_0x1b1876)),0x1<this['length']&&(_0x410f28[_0x13c05c]||_0x454116['uniqueSort'](_0x1b1876),_0x3e1556['test'](_0x13c05c)&&_0x1b1876['reverse']()),this['pushStack'](_0x1b1876);

};

});
var _0x86e365=/[^\x20\t\r\n\f]+/g;
_0x454116['Callbacks']=function(_0x440366){
var _0x2e1030;
if('string'==typeof _0x440366){
var _0x215d11={

};
_0x2e1030=(_0x454116['each'](_0x440366['match'](_0x86e365)||[],function(_0x5d26da,_0xab804f){
_0x215d11[_0xab804f]=!0x0;

}),_0x215d11);

}else _0x2e1030=_0x454116['extend']({

},_0x440366);
_0x440366=_0x2e1030;
var _0x139e0f,_0x488f70,_0x107356,_0x4d68f2,_0x6a8106=[],_0x472988=[],_0x2baf50=-0x1,_0x1a4e0a=function(){
_0x4d68f2=_0x4d68f2||_0x440366['once'];
for(_0x107356=_0x139e0f=!0x0;
_0x472988['length'];
_0x2baf50=-0x1)for(_0x488f70=_0x472988['shift']();
++_0x2baf50<_0x6a8106['length'];
)!0x1===_0x6a8106[_0x2baf50]['apply'](_0x488f70[0x0],_0x488f70[0x1])&&_0x440366['stopOnFalse']&&(_0x2baf50=_0x6a8106['length'],_0x488f70=!0x1);
_0x440366['memory']||(_0x488f70=!0x1);
_0x139e0f=!0x1;
_0x4d68f2&&(_0x6a8106=_0x488f70?[]:'');

},_0x481132={
'add':function(){
return _0x6a8106&&(_0x488f70&&!_0x139e0f&&(_0x2baf50=_0x6a8106['length']-0x1,_0x472988['push'](_0x488f70)),function _0x3dea82(_0x19b6e0){
_0x454116['each'](_0x19b6e0,function(_0x13672b,_0x2a39d6){
_0x454116['isFunction'](_0x2a39d6)?_0x440366['unique']&&_0x481132['has'](_0x2a39d6)||_0x6a8106['push'](_0x2a39d6):_0x2a39d6&&_0x2a39d6['length']&&'string'!==_0x454116['type'](_0x2a39d6)&&_0x3dea82(_0x2a39d6);

});

}(arguments),_0x488f70&&!_0x139e0f&&_0x1a4e0a()),this;

},'remove':function(){
return _0x454116['each'](arguments,function(_0x166bf4,_0x3e5b39){
for(var _0xbe0fef;
-0x1<(_0xbe0fef=_0x454116['inArray'](_0x3e5b39,_0x6a8106,_0xbe0fef));
)_0x6a8106['splice'](_0xbe0fef,0x1),_0xbe0fef<=_0x2baf50&&_0x2baf50--;

}),this;

},'has':function(_0x598aea){
return _0x598aea?-0x1<_0x454116['inArray'](_0x598aea,_0x6a8106):0x0<_0x6a8106['length'];

},'empty':function(){
return _0x6a8106&&(_0x6a8106=[]),this;

},'disable':function(){
return _0x4d68f2=_0x472988=[],_0x6a8106=_0x488f70='',this;

},'disabled':function(){
return!_0x6a8106;

},'lock':function(){
return _0x4d68f2=_0x472988=[],_0x488f70||_0x139e0f||(_0x6a8106=_0x488f70=''),this;

},'locked':function(){
return!!_0x4d68f2;

},'fireWith':function(_0x3db7fd,_0x464323){
return _0x4d68f2||(_0x464323=_0x464323||[],_0x464323=[_0x3db7fd,_0x464323['slice']?_0x464323['slice']():_0x464323],_0x472988['push'](_0x464323),_0x139e0f||_0x1a4e0a()),this;

},'fire':function(){
return _0x481132['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x107356;

}
};
return _0x481132;

};
_0x454116['extend']({
'Deferred':function(_0x3f405d){
var _0x37fdac=[['notify','progress',_0x454116['Callbacks']('memory'),_0x454116['Callbacks']('memory'),0x2],['resolve','done',_0x454116['Callbacks']('once\x20memory'),_0x454116['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x454116['Callbacks']('once\x20memory'),_0x454116['Callbacks']('once\x20memory'),0x1,'rejected']],_0x5ad3f5='pending',_0x56a211={
'state':function(){
return _0x5ad3f5;

},'always':function(){
return _0x51f404['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x4cd87f){
return _0x56a211['then'](null,_0x4cd87f);

},'pipe':function(){
var _0x243b46=arguments;
return _0x454116['Deferred'](function(_0x10ebe8){
_0x454116['each'](_0x37fdac,function(_0x339349,_0x37006e){
var _0x381fef=_0x454116['isFunction'](_0x243b46[_0x37006e[0x4]])&&_0x243b46[_0x37006e[0x4]];
_0x51f404[_0x37006e[0x1]](function(){
var _0x49c991=_0x381fef&&_0x381fef['apply'](this,arguments);
_0x49c991&&_0x454116['isFunction'](_0x49c991['promise'])?_0x49c991['promise']()['progress'](_0x10ebe8['notify'])['done'](_0x10ebe8['resolve'])['fail'](_0x10ebe8['reject']):_0x10ebe8[_0x37006e[0x0]+'With'](this,_0x381fef?[_0x49c991]:arguments);

});

});
_0x243b46=null;

})['promise']();

},'then':function(_0x31f406,_0x29b1a4,_0x448723){
function _0x224ff3(_0x535aca,_0x43ba6c,_0x40db0e,_0x4ef65b){
return function(){
var _0x2dcdfc=this,_0x346896=arguments,_0x357af6=function(){
var _0x521056,_0x434e38;
if(!(_0x535aca<_0x469433)){
if(_0x521056=_0x40db0e['apply'](_0x2dcdfc,_0x346896),_0x521056===_0x43ba6c['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x434e38=_0x521056&&('object'==typeof _0x521056||'function'==typeof _0x521056)&&_0x521056['then'];
_0x454116['isFunction'](_0x434e38)?_0x4ef65b?_0x434e38['call'](_0x521056,_0x224ff3(_0x469433,_0x43ba6c,_0x2a6437,_0x4ef65b),_0x224ff3(_0x469433,_0x43ba6c,_0x7e0814,_0x4ef65b)):(_0x469433++,_0x434e38['call'](_0x521056,_0x224ff3(_0x469433,_0x43ba6c,_0x2a6437,_0x4ef65b),_0x224ff3(_0x469433,_0x43ba6c,_0x7e0814,_0x4ef65b),_0x224ff3(_0x469433,_0x43ba6c,_0x2a6437,_0x43ba6c['notifyWith']))):(_0x40db0e!==_0x2a6437&&(_0x2dcdfc=void 0x0,_0x346896=[_0x521056]),(_0x4ef65b||_0x43ba6c['resolveWith'])(_0x2dcdfc,_0x346896));

}
},_0x5146da=_0x4ef65b?_0x357af6:function(){
try{
_0x357af6();

}catch(_0x58c199){
_0x454116['Deferred']['exceptionHook']&&_0x454116['Deferred']['exceptionHook'](_0x58c199,_0x5146da['stackTrace']),_0x535aca+0x1>=_0x469433&&(_0x40db0e!==_0x7e0814&&(_0x2dcdfc=void 0x0,_0x346896=[_0x58c199]),_0x43ba6c['rejectWith'](_0x2dcdfc,_0x346896));

}
};
_0x535aca?_0x5146da():(_0x454116['Deferred']['getStackHook']&&(_0x5146da['stackTrace']=_0x454116['Deferred']['getStackHook']()),_0x3942cc['setTimeout'](_0x5146da));

};

}var _0x469433=0x0;
return _0x454116['Deferred'](function(_0x381937){
_0x37fdac[0x0][0x3]['add'](_0x224ff3(0x0,_0x381937,_0x454116['isFunction'](_0x448723)?_0x448723:_0x2a6437,_0x381937['notifyWith']));
_0x37fdac[0x1][0x3]['add'](_0x224ff3(0x0,_0x381937,_0x454116['isFunction'](_0x31f406)?_0x31f406:_0x2a6437));
_0x37fdac[0x2][0x3]['add'](_0x224ff3(0x0,_0x381937,_0x454116['isFunction'](_0x29b1a4)?_0x29b1a4:_0x7e0814));

})['promise']();

},'promise':function(_0x294e14){
return null!=_0x294e14?_0x454116['extend'](_0x294e14,_0x56a211):_0x56a211;

}
},_0x51f404={

};
return _0x454116['each'](_0x37fdac,function(_0x4e2363,_0x29d3b8){
var _0xae42d3=_0x29d3b8[0x2],_0x2085b0=_0x29d3b8[0x5];
_0x56a211[_0x29d3b8[0x1]]=_0xae42d3['add'];
_0x2085b0&&_0xae42d3['add'](function(){
_0x5ad3f5=_0x2085b0;

},_0x37fdac[0x3-_0x4e2363][0x2]['disable'],_0x37fdac[0x0][0x2]['lock']);
_0xae42d3['add'](_0x29d3b8[0x3]['fire']);
_0x51f404[_0x29d3b8[0x0]]=function(){
return _0x51f404[_0x29d3b8[0x0]+'With'](this===_0x51f404?void 0x0:this,arguments),this;

};
_0x51f404[_0x29d3b8[0x0]+'With']=_0xae42d3['fireWith'];

}),_0x56a211['promise'](_0x51f404),_0x3f405d&&_0x3f405d['call'](_0x51f404,_0x51f404),_0x51f404;

},'when':function(_0x572217){
var _0x54d1ab=arguments['length'],_0x2f25f8=_0x54d1ab,_0x286cd7=Array(_0x2f25f8),_0x1ff8a2=_0x20f1e8['call'](arguments),_0x1dbd3a=_0x454116['Deferred'](),_0x4c0fb1=function(_0x5b4008){
return function(_0x52fa80){
_0x286cd7[_0x5b4008]=this;
_0x1ff8a2[_0x5b4008]=0x1<arguments['length']?_0x20f1e8['call'](arguments):_0x52fa80;
--_0x54d1ab||_0x1dbd3a['resolveWith'](_0x286cd7,_0x1ff8a2);

};

};
if(0x1>=_0x54d1ab&&(_0x69f446(_0x572217,_0x1dbd3a['done'](_0x4c0fb1(_0x2f25f8))['resolve'],_0x1dbd3a['reject'],!_0x54d1ab),'pending'===_0x1dbd3a['state']()||_0x454116['isFunction'](_0x1ff8a2[_0x2f25f8]&&_0x1ff8a2[_0x2f25f8]['then'])))return _0x1dbd3a['then']();
for(;
_0x2f25f8--;
)_0x69f446(_0x1ff8a2[_0x2f25f8],_0x4c0fb1(_0x2f25f8),_0x1dbd3a['reject']);
return _0x1dbd3a['promise']();

}
});
var _0x337a2e=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x454116['Deferred']['exceptionHook']=function(_0x4529ee,_0x5ab9f3){
_0x3942cc['console']&&_0x3942cc['console']['warn']&&_0x4529ee&&_0x337a2e['test'](_0x4529ee['name'])&&_0x3942cc['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4529ee['message'],_0x4529ee['stack'],_0x5ab9f3);

};
_0x454116['readyException']=function(_0x3b19b5){
_0x3942cc['setTimeout'](function(){
throw _0x3b19b5;

});

};
var _0x334613=_0x454116['Deferred']();
_0x454116['fn']['ready']=function(_0x5ba74e){
return _0x334613['then'](_0x5ba74e)['catch'](function(_0x763473){
_0x454116['readyException'](_0x763473);

}),this;

};
_0x454116['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x2726e6){
(!0x0===_0x2726e6?--_0x454116['readyWait']:_0x454116['isReady'])||(_0x454116['isReady']=!0x0,!0x0!==_0x2726e6&&0x0<--_0x454116['readyWait']||_0x334613['resolveWith'](_0x2cb5af,[_0x454116]));

}
});
_0x454116['ready']['then']=_0x334613['then'];
'complete'===_0x2cb5af['readyState']||'loading'!==_0x2cb5af['readyState']&&!_0x2cb5af['documentElement']['doScroll']?_0x3942cc['setTimeout'](_0x454116['ready']):(_0x2cb5af['addEventListener']('DOMContentLoaded',_0x496885),_0x3942cc['addEventListener']('load',_0x496885));
var _0x4fe5bd=function(_0x312ace,_0x4108c7,_0x528398,_0xc5cd60,_0x44a2c8,_0x3344c6,_0x1a99b5){
var _0x511a01=0x0,_0x4cca92=_0x312ace['length'],_0x36f74b=null==_0x528398;
if('object'===_0x454116['type'](_0x528398))for(_0x511a01 in(_0x44a2c8=!0x0,_0x528398))_0x4fe5bd(_0x312ace,_0x4108c7,_0x511a01,_0x528398[_0x511a01],!0x0,_0x3344c6,_0x1a99b5);
else if(void 0x0!==_0xc5cd60&&(_0x44a2c8=!0x0,_0x454116['isFunction'](_0xc5cd60)||(_0x1a99b5=!0x0),_0x36f74b&&(_0x1a99b5?(_0x4108c7['call'](_0x312ace,_0xc5cd60),_0x4108c7=null):(_0x36f74b=_0x4108c7,_0x4108c7=function(_0x995845,_0x5494bc,_0x224a2c){
return _0x36f74b['call'](_0x454116(_0x995845),_0x224a2c);

})),_0x4108c7))for(;
_0x511a01<_0x4cca92;
_0x511a01++)_0x4108c7(_0x312ace[_0x511a01],_0x528398,_0x1a99b5?_0xc5cd60:_0xc5cd60['call'](_0x312ace[_0x511a01],_0x511a01,_0x4108c7(_0x312ace[_0x511a01],_0x528398)));
return _0x44a2c8?_0x312ace:_0x36f74b?_0x4108c7['call'](_0x312ace):_0x4cca92?_0x4108c7(_0x312ace[0x0],_0x528398):_0x3344c6;

},_0x3b1595=function(_0x3a9aec){
return 0x1===_0x3a9aec['nodeType']||0x9===_0x3a9aec['nodeType']||!+_0x3a9aec['nodeType'];

};
_0xabb276['uid']=0x1;
_0xabb276['prototype']={
'cache':function(_0x42d245){
var _0x553622=_0x42d245[this['expando']];
return _0x553622||(_0x553622={

},_0x3b1595(_0x42d245)&&(_0x42d245['nodeType']?_0x42d245[this['expando']]=_0x553622:Object['defineProperty'](_0x42d245,this['expando'],{
'value':_0x553622,'configurable':!0x0
}))),_0x553622;

},'set':function(_0x589f38,_0x594b44,_0x9fd672){
var _0x42123b;
_0x589f38=this['cache'](_0x589f38);
if('string'==typeof _0x594b44)_0x589f38[_0x454116['camelCase'](_0x594b44)]=_0x9fd672;
else for(_0x42123b in _0x594b44)_0x589f38[_0x454116['camelCase'](_0x42123b)]=_0x594b44[_0x42123b];
return _0x589f38;

},'get':function(_0x47b976,_0x3f93d3){
return void 0x0===_0x3f93d3?this['cache'](_0x47b976):_0x47b976[this['expando']]&&_0x47b976[this['expando']][_0x454116['camelCase'](_0x3f93d3)];

},'access':function(_0x513c2a,_0x3b37a1,_0x4670ee){
return void 0x0===_0x3b37a1||_0x3b37a1&&'string'==typeof _0x3b37a1&&void 0x0===_0x4670ee?this['get'](_0x513c2a,_0x3b37a1):(this['set'](_0x513c2a,_0x3b37a1,_0x4670ee),void 0x0!==_0x4670ee?_0x4670ee:_0x3b37a1);

},'remove':function(_0x583d08,_0x3adc5c){
var _0x3d501c,_0x38a5c0=_0x583d08[this['expando']];
if(void 0x0!==_0x38a5c0){
if(void 0x0!==_0x3adc5c){
Array['isArray'](_0x3adc5c)?_0x3adc5c=_0x3adc5c['map'](_0x454116['camelCase']):(_0x3adc5c=_0x454116['camelCase'](_0x3adc5c),_0x3adc5c=_0x3adc5c in _0x38a5c0?[_0x3adc5c]:_0x3adc5c['match'](_0x86e365)||[]);
for(_0x3d501c=_0x3adc5c['length'];
_0x3d501c--;
)delete _0x38a5c0[_0x3adc5c[_0x3d501c]];

}(void 0x0===_0x3adc5c||_0x454116['isEmptyObject'](_0x38a5c0))&&(_0x583d08['nodeType']?_0x583d08[this['expando']]=void 0x0:delete _0x583d08[this['expando']]);

}
},'hasData':function(_0x4c2e26){
_0x4c2e26=_0x4c2e26[this['expando']];
return void 0x0!==_0x4c2e26&&!_0x454116['isEmptyObject'](_0x4c2e26);

}
};
var _0x4aaeb4=new _0xabb276(),_0x4cb6fc=new _0xabb276(),_0x4c9bf9=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0xbae9c=/[A-Z]/g;
_0x454116['extend']({
'hasData':function(_0x553845){
return _0x4cb6fc['hasData'](_0x553845)||_0x4aaeb4['hasData'](_0x553845);

},'data':function(_0x4ce829,_0x4d1417,_0x3b4b00){
return _0x4cb6fc['access'](_0x4ce829,_0x4d1417,_0x3b4b00);

},'removeData':function(_0x31880a,_0x3fd2d3){
_0x4cb6fc['remove'](_0x31880a,_0x3fd2d3);

},'_data':function(_0x18414f,_0x14dbfd,_0x11307c){
return _0x4aaeb4['access'](_0x18414f,_0x14dbfd,_0x11307c);

},'_removeData':function(_0x3c3933,_0xa94963){
_0x4aaeb4['remove'](_0x3c3933,_0xa94963);

}
});
_0x454116['fn']['extend']({
'data':function(_0x236590,_0x107e16){
var _0x48de3f,_0x2c619c,_0x212714,_0x361015=this[0x0],_0x43205e=_0x361015&&_0x361015['attributes'];
if(void 0x0===_0x236590){
if(this['length']&&(_0x212714=_0x4cb6fc['get'](_0x361015),0x1===_0x361015['nodeType']&&!_0x4aaeb4['get'](_0x361015,'hasDataAttrs'))){
for(_0x48de3f=_0x43205e['length'];
_0x48de3f--;
)_0x43205e[_0x48de3f]&&(_0x2c619c=_0x43205e[_0x48de3f]['name'],0x0===_0x2c619c['indexOf']('data-')&&(_0x2c619c=_0x454116['camelCase'](_0x2c619c['slice'](0x5)),_0x3121b4(_0x361015,_0x2c619c,_0x212714[_0x2c619c])));
_0x4aaeb4['set'](_0x361015,'hasDataAttrs',!0x0);

}return _0x212714;

}return'object'==typeof _0x236590?this['each'](function(){
_0x4cb6fc['set'](this,_0x236590);

}):_0x4fe5bd(this,function(_0x5585c5){
var _0x2426b1;
if(_0x361015&&void 0x0===_0x5585c5){
if((_0x2426b1=_0x4cb6fc['get'](_0x361015,_0x236590),void 0x0!==_0x2426b1)||(_0x2426b1=_0x3121b4(_0x361015,_0x236590),void 0x0!==_0x2426b1))return _0x2426b1;

}else this['each'](function(){
_0x4cb6fc['set'](this,_0x236590,_0x5585c5);

});

},null,_0x107e16,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x537d18){
return this['each'](function(){
_0x4cb6fc['remove'](this,_0x537d18);

});

}
});
_0x454116['extend']({
'queue':function(_0x35cd0c,_0x3bb3d9,_0x49143c){
var _0x522ac2;
if(_0x35cd0c)return _0x3bb3d9=(_0x3bb3d9||'fx')+'queue',_0x522ac2=_0x4aaeb4['get'](_0x35cd0c,_0x3bb3d9),_0x49143c&&(!_0x522ac2||Array['isArray'](_0x49143c)?_0x522ac2=_0x4aaeb4['access'](_0x35cd0c,_0x3bb3d9,_0x454116['makeArray'](_0x49143c)):_0x522ac2['push'](_0x49143c)),_0x522ac2||[];

},'dequeue':function(_0x363df8,_0x14ff70){
_0x14ff70=_0x14ff70||'fx';
var _0x3b2fb0=_0x454116['queue'](_0x363df8,_0x14ff70),_0x4fa2a6=_0x3b2fb0['length'],_0xf291e8=_0x3b2fb0['shift'](),_0x4d777a=_0x454116['_queueHooks'](_0x363df8,_0x14ff70),_0x94422b=function(){
_0x454116['dequeue'](_0x363df8,_0x14ff70);

};
'inprogress'===_0xf291e8&&(_0xf291e8=_0x3b2fb0['shift'](),_0x4fa2a6--);
_0xf291e8&&('fx'===_0x14ff70&&_0x3b2fb0['unshift']('inprogress'),delete _0x4d777a['stop'],_0xf291e8['call'](_0x363df8,_0x94422b,_0x4d777a));
!_0x4fa2a6&&_0x4d777a&&_0x4d777a['empty']['fire']();

},'_queueHooks':function(_0x331ccd,_0x165a74){
var _0x22be6f=_0x165a74+'queueHooks';
return _0x4aaeb4['get'](_0x331ccd,_0x22be6f)||_0x4aaeb4['access'](_0x331ccd,_0x22be6f,{
'empty':_0x454116['Callbacks']('once\x20memory')['add'](function(){
_0x4aaeb4['remove'](_0x331ccd,[_0x165a74+'queue',_0x22be6f]);

})
});

}
});
_0x454116['fn']['extend']({
'queue':function(_0x2621fb,_0x5dda28){
var _0x52df7a=0x2;
return'string'!=typeof _0x2621fb&&(_0x5dda28=_0x2621fb,_0x2621fb='fx',_0x52df7a--),arguments['length']<_0x52df7a?_0x454116['queue'](this[0x0],_0x2621fb):void 0x0===_0x5dda28?this:this['each'](function(){
var _0x2c4218=_0x454116['queue'](this,_0x2621fb,_0x5dda28);
_0x454116['_queueHooks'](this,_0x2621fb);
'fx'===_0x2621fb&&'inprogress'!==_0x2c4218[0x0]&&_0x454116['dequeue'](this,_0x2621fb);

});

},'dequeue':function(_0x10897f){
return this['each'](function(){
_0x454116['dequeue'](this,_0x10897f);

});

},'clearQueue':function(_0x480791){
return this['queue'](_0x480791||'fx',[]);

},'promise':function(_0x341a43,_0x5415a2){
var _0x2fd7b1,_0x15e53c=0x1,_0x21d59e=_0x454116['Deferred'](),_0x282a09=this,_0x38b2cc=this['length'],_0x49d379=function(){
--_0x15e53c||_0x21d59e['resolveWith'](_0x282a09,[_0x282a09]);

};
'string'!=typeof _0x341a43&&(_0x5415a2=_0x341a43,_0x341a43=void 0x0);
for(_0x341a43=_0x341a43||'fx';
_0x38b2cc--;
)(_0x2fd7b1=_0x4aaeb4['get'](_0x282a09[_0x38b2cc],_0x341a43+'queueHooks'))&&_0x2fd7b1['empty']&&(_0x15e53c++,_0x2fd7b1['empty']['add'](_0x49d379));
return _0x49d379(),_0x21d59e['promise'](_0x5415a2);

}
});
var _0x194dcc=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x411344=RegExp('^(?:([+-])=|)('+_0x194dcc+')([a-z%]*)$','i'),_0x481ef6=['Top','Right','Bottom','Left'],_0x5b687b=function(_0x487b2c,_0x46e46a){
return _0x487b2c=_0x46e46a||_0x487b2c,'none'===_0x487b2c['style']['display']||''===_0x487b2c['style']['display']&&_0x454116['contains'](_0x487b2c['ownerDocument'],_0x487b2c)&&'none'===_0x454116['css'](_0x487b2c,'display');

},_0x42a67e=function(_0x4302ca,_0x22e992,_0x5d5a27,_0x200b0d){
var _0x50bc24,_0x4c21b5={

};
for(_0x50bc24 in _0x22e992)_0x4c21b5[_0x50bc24]=_0x4302ca['style'][_0x50bc24],_0x4302ca['style'][_0x50bc24]=_0x22e992[_0x50bc24];
_0x5d5a27=_0x5d5a27['apply'](_0x4302ca,_0x200b0d||[]);
for(_0x50bc24 in _0x22e992)_0x4302ca['style'][_0x50bc24]=_0x4c21b5[_0x50bc24];
return _0x5d5a27;

},_0x129192={

};
_0x454116['fn']['extend']({
'show':function(){
return _0x4772bd(this,!0x0);

},'hide':function(){
return _0x4772bd(this);

},'toggle':function(_0x6c73dc){
return'boolean'==typeof _0x6c73dc?_0x6c73dc?this['show']():this['hide']():this['each'](function(){
_0x5b687b(this)?_0x454116(this)['show']():_0x454116(this)['hide']();

});

}
});
var _0x37889d=/^(?:checkbox|radio)$/i,_0x3ef256=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x48eb92=/^$|\/(?:java|ecma)script/i,_0x909b95={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x909b95['optgroup']=_0x909b95['option'];
_0x909b95['tbody']=_0x909b95['tfoot']=_0x909b95['colgroup']=_0x909b95['caption']=_0x909b95['thead'];
_0x909b95['th']=_0x909b95['td'];
var _0x392420=/<|&#?\w+;
/,_0x45b689=_0x2cb5af['createDocumentFragment']()['appendChild'](_0x2cb5af['createElement']('div')),_0x2f13c4=_0x2cb5af['createElement']('input');
_0x2f13c4['setAttribute']('type','radio');
_0x2f13c4['setAttribute']('checked','checked');
_0x2f13c4['setAttribute']('name','t');
_0x45b689['appendChild'](_0x2f13c4);
_0x47c8ee['checkClone']=_0x45b689['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x45b689['innerHTML']='<textarea>x</textarea>';
_0x47c8ee['noCloneChecked']=!!_0x45b689['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x4fcdad=_0x2cb5af['documentElement'],_0x24d52c=/^key/,_0xf0fdcb=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x33979a=/^([^.]*)(?:\.(.+)|)/;
_0x454116['event']={
'global':{

},'add':function(_0x475392,_0x278a10,_0x2de931,_0x3fe3cb,_0x36a852){
var _0x177484,_0x5741f7,_0x3a528e,_0x42239d,_0x1bbf44,_0x55c786,_0x18f940,_0x495a49,_0x237ee5,_0x4b76f1;
if(_0x1bbf44=_0x4aaeb4['get'](_0x475392)){
_0x2de931['handler']&&(_0x177484=_0x2de931,_0x2de931=_0x177484['handler'],_0x36a852=_0x177484['selector']);
_0x36a852&&_0x454116['find']['matchesSelector'](_0x4fcdad,_0x36a852);
_0x2de931['guid']||(_0x2de931['guid']=_0x454116['guid']++);
(_0x42239d=_0x1bbf44['events'])||(_0x42239d=_0x1bbf44['events']={

});
(_0x5741f7=_0x1bbf44['handle'])||(_0x5741f7=_0x1bbf44['handle']=function(_0x45123d){
return'undefined'!=typeof _0x454116&&_0x454116['event']['triggered']!==_0x45123d['type']?_0x454116['event']['dispatch']['apply'](_0x475392,arguments):void 0x0;

});
_0x278a10=(_0x278a10||'')['match'](_0x86e365)||[''];
for(_0x1bbf44=_0x278a10['length'];
_0x1bbf44--;
)_0x3a528e=_0x33979a['exec'](_0x278a10[_0x1bbf44])||[],_0x237ee5=_0x4b76f1=_0x3a528e[0x1],_0x3a528e=(_0x3a528e[0x2]||'')['split']('.')['sort'](),_0x237ee5&&(_0x18f940=_0x454116['event']['special'][_0x237ee5]||{

},_0x237ee5=(_0x36a852?_0x18f940['delegateType']:_0x18f940['bindType'])||_0x237ee5,_0x18f940=_0x454116['event']['special'][_0x237ee5]||{

},_0x55c786=_0x454116['extend']({
'type':_0x237ee5,'origType':_0x4b76f1,'data':_0x3fe3cb,'handler':_0x2de931,'guid':_0x2de931['guid'],'selector':_0x36a852,'needsContext':_0x36a852&&_0x454116['expr']['match']['needsContext']['test'](_0x36a852),'namespace':_0x3a528e['join']('.')
},_0x177484),(_0x495a49=_0x42239d[_0x237ee5])||(_0x495a49=_0x42239d[_0x237ee5]=[],_0x495a49['delegateCount']=0x0,_0x18f940['setup']&&!0x1!==_0x18f940['setup']['call'](_0x475392,_0x3fe3cb,_0x3a528e,_0x5741f7)||_0x475392['addEventListener']&&_0x475392['addEventListener'](_0x237ee5,_0x5741f7)),_0x18f940['add']&&(_0x18f940['add']['call'](_0x475392,_0x55c786),_0x55c786['handler']['guid']||(_0x55c786['handler']['guid']=_0x2de931['guid'])),_0x36a852?_0x495a49['splice'](_0x495a49['delegateCount']++,0x0,_0x55c786):_0x495a49['push'](_0x55c786),_0x454116['event']['global'][_0x237ee5]=!0x0);

}
},'remove':function(_0x4afd8e,_0x52ae81,_0x38266b,_0x110ff9,_0x30d535){
var _0x585024,_0xc36b02,_0x11fa93,_0x523cef,_0x308845,_0x9530df,_0x28f927,_0xb3810,_0x3c673b,_0x44a931,_0x546a8b,_0x5115d4=_0x4aaeb4['hasData'](_0x4afd8e)&&_0x4aaeb4['get'](_0x4afd8e);
if(_0x5115d4&&(_0x523cef=_0x5115d4['events'])){
_0x52ae81=(_0x52ae81||'')['match'](_0x86e365)||[''];
for(_0x308845=_0x52ae81['length'];
_0x308845--;
)if(_0x11fa93=_0x33979a['exec'](_0x52ae81[_0x308845])||[],_0x3c673b=_0x546a8b=_0x11fa93[0x1],_0x44a931=(_0x11fa93[0x2]||'')['split']('.')['sort'](),_0x3c673b){
_0x28f927=_0x454116['event']['special'][_0x3c673b]||{

};
_0x3c673b=(_0x110ff9?_0x28f927['delegateType']:_0x28f927['bindType'])||_0x3c673b;
_0xb3810=_0x523cef[_0x3c673b]||[];
_0x11fa93=_0x11fa93[0x2]&&RegExp('(^|\x5c.)'+_0x44a931['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0xc36b02=_0x585024=_0xb3810['length'];
_0x585024--;
)_0x9530df=_0xb3810[_0x585024],!_0x30d535&&_0x546a8b!==_0x9530df['origType']||_0x38266b&&_0x38266b['guid']!==_0x9530df['guid']||_0x11fa93&&!_0x11fa93['test'](_0x9530df['namespace'])||_0x110ff9&&_0x110ff9!==_0x9530df['selector']&&('**'!==_0x110ff9||!_0x9530df['selector'])||(_0xb3810['splice'](_0x585024,0x1),_0x9530df['selector']&&_0xb3810['delegateCount']--,_0x28f927['remove']&&_0x28f927['remove']['call'](_0x4afd8e,_0x9530df));
_0xc36b02&&!_0xb3810['length']&&(_0x28f927['teardown']&&!0x1!==_0x28f927['teardown']['call'](_0x4afd8e,_0x44a931,_0x5115d4['handle'])||_0x454116['removeEvent'](_0x4afd8e,_0x3c673b,_0x5115d4['handle']),delete _0x523cef[_0x3c673b]);

}else for(_0x3c673b in _0x523cef)_0x454116['event']['remove'](_0x4afd8e,_0x3c673b+_0x52ae81[_0x308845],_0x38266b,_0x110ff9,!0x0);
_0x454116['isEmptyObject'](_0x523cef)&&_0x4aaeb4['remove'](_0x4afd8e,'handle\x20events');

}
},'dispatch':function(_0x1218ec){
var _0x5ebf22=_0x454116['event']['fix'](_0x1218ec),_0x515e98,_0x58d3fb,_0x556ddd,_0x3dc2db,_0x1a77a2,_0x193f6e,_0x2abe68=Array(arguments['length']);
_0x58d3fb=(_0x4aaeb4['get'](this,'events')||{

})[_0x5ebf22['type']]||[];
var _0x40e2f9=_0x454116['event']['special'][_0x5ebf22['type']]||{

};
_0x2abe68[0x0]=_0x5ebf22;
for(_0x515e98=0x1;
_0x515e98<arguments['length'];
_0x515e98++)_0x2abe68[_0x515e98]=arguments[_0x515e98];
if(_0x5ebf22['delegateTarget']=this,!_0x40e2f9['preDispatch']||!0x1!==_0x40e2f9['preDispatch']['call'](this,_0x5ebf22)){
_0x193f6e=_0x454116['event']['handlers']['call'](this,_0x5ebf22,_0x58d3fb);
for(_0x515e98=0x0;
(_0x3dc2db=_0x193f6e[_0x515e98++])&&!_0x5ebf22['isPropagationStopped']();
){
_0x5ebf22['currentTarget']=_0x3dc2db['elem'];
for(_0x58d3fb=0x0;
(_0x1a77a2=_0x3dc2db['handlers'][_0x58d3fb++])&&!_0x5ebf22['isImmediatePropagationStopped']();
)_0x5ebf22['rnamespace']&&!_0x5ebf22['rnamespace']['test'](_0x1a77a2['namespace'])||(_0x5ebf22['handleObj']=_0x1a77a2,_0x5ebf22['data']=_0x1a77a2['data'],_0x556ddd=((_0x454116['event']['special'][_0x1a77a2['origType']]||{

})['handle']||_0x1a77a2['handler'])['apply'](_0x3dc2db['elem'],_0x2abe68),void 0x0!==_0x556ddd&&!0x1===(_0x5ebf22['result']=_0x556ddd)&&(_0x5ebf22['preventDefault'](),_0x5ebf22['stopPropagation']()));

}return _0x40e2f9['postDispatch']&&_0x40e2f9['postDispatch']['call'](this,_0x5ebf22),_0x5ebf22['result'];

}
},'handlers':function(_0x45bbcc,_0x2a401b){
var _0xc718b8,_0x23989f,_0xdbf8d8,_0x5261db,_0x29839d,_0x20a694=[],_0x20fea6=_0x2a401b['delegateCount'],_0x42ae7b=_0x45bbcc['target'];
if(_0x20fea6&&_0x42ae7b['nodeType']&&!('click'===_0x45bbcc['type']&&0x1<=_0x45bbcc['button']))for(;
_0x42ae7b!==this;
_0x42ae7b=_0x42ae7b['parentNode']||this)if(0x1===_0x42ae7b['nodeType']&&('click'!==_0x45bbcc['type']||!0x0!==_0x42ae7b['disabled'])){
_0x5261db=[];
_0x29839d={

};
for(_0xc718b8=0x0;
_0xc718b8<_0x20fea6;
_0xc718b8++)_0x23989f=_0x2a401b[_0xc718b8],_0xdbf8d8=_0x23989f['selector']+'\x20',void 0x0===_0x29839d[_0xdbf8d8]&&(_0x29839d[_0xdbf8d8]=_0x23989f['needsContext']?-0x1<_0x454116(_0xdbf8d8,this)['index'](_0x42ae7b):_0x454116['find'](_0xdbf8d8,this,null,[_0x42ae7b])['length']),_0x29839d[_0xdbf8d8]&&_0x5261db['push'](_0x23989f);
_0x5261db['length']&&_0x20a694['push']({
'elem':_0x42ae7b,'handlers':_0x5261db
});

}return _0x42ae7b=this,_0x20fea6<_0x2a401b['length']&&_0x20a694['push']({
'elem':_0x42ae7b,'handlers':_0x2a401b['slice'](_0x20fea6)
}),_0x20a694;

},'addProp':function(_0x3cca86,_0x36c140){
Object['defineProperty'](_0x454116['Event']['prototype'],_0x3cca86,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x454116['isFunction'](_0x36c140)?function(){
if(this['originalEvent'])return _0x36c140(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x3cca86];

},'set':function(_0x22ce89){
Object['defineProperty'](this,_0x3cca86,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x22ce89
});

}
});

},'fix':function(_0x17ed5c){
return _0x17ed5c[_0x454116['expando']]?_0x17ed5c:new _0x454116['Event'](_0x17ed5c);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x1bd7c1()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x1bd7c1()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x18544c(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x219a4c){
return _0x18544c(_0x219a4c['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x2b22f5){
void 0x0!==_0x2b22f5['result']&&_0x2b22f5['originalEvent']&&(_0x2b22f5['originalEvent']['returnValue']=_0x2b22f5['result']);

}
}
}
};
_0x454116['removeEvent']=function(_0xbd6ef6,_0x3f961b,_0x3dc4f0){
_0xbd6ef6['removeEventListener']&&_0xbd6ef6['removeEventListener'](_0x3f961b,_0x3dc4f0);

};
_0x454116['Event']=function(_0x1a923c,_0x2be8ed){
return this instanceof _0x454116['Event']?(_0x1a923c&&_0x1a923c['type']?(this['originalEvent']=_0x1a923c,this['type']=_0x1a923c['type'],this['isDefaultPrevented']=_0x1a923c['defaultPrevented']||void 0x0===_0x1a923c['defaultPrevented']&&!0x1===_0x1a923c['returnValue']?_0x23d22d:_0x150189,this['target']=_0x1a923c['target']&&0x3===_0x1a923c['target']['nodeType']?_0x1a923c['target']['parentNode']:_0x1a923c['target'],this['currentTarget']=_0x1a923c['currentTarget'],this['relatedTarget']=_0x1a923c['relatedTarget']):this['type']=_0x1a923c,_0x2be8ed&&_0x454116['extend'](this,_0x2be8ed),this['timeStamp']=_0x1a923c&&_0x1a923c['timeStamp']||_0x454116['now'](),void(this[_0x454116['expando']]=!0x0)):new _0x454116['Event'](_0x1a923c,_0x2be8ed);

};
_0x454116['Event']['prototype']={
'constructor':_0x454116['Event'],'isDefaultPrevented':_0x150189,'isPropagationStopped':_0x150189,'isImmediatePropagationStopped':_0x150189,'isSimulated':!0x1,'preventDefault':function(){
var _0x185aba=this['originalEvent'];
this['isDefaultPrevented']=_0x23d22d;
_0x185aba&&!this['isSimulated']&&_0x185aba['preventDefault']();

},'stopPropagation':function(){
var _0x59f8da=this['originalEvent'];
this['isPropagationStopped']=_0x23d22d;
_0x59f8da&&!this['isSimulated']&&_0x59f8da['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x4d84fb=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x23d22d;
_0x4d84fb&&!this['isSimulated']&&_0x4d84fb['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x454116['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x1039d0){
var _0x4f91c2=_0x1039d0['button'];
return null==_0x1039d0['which']&&_0x24d52c['test'](_0x1039d0['type'])?null!=_0x1039d0['charCode']?_0x1039d0['charCode']:_0x1039d0['keyCode']:!_0x1039d0['which']&&void 0x0!==_0x4f91c2&&_0xf0fdcb['test'](_0x1039d0['type'])?0x1&_0x4f91c2?0x1:0x2&_0x4f91c2?0x3:0x4&_0x4f91c2?0x2:0x0:_0x1039d0['which'];

}
},_0x454116['event']['addProp']);
_0x454116['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x53ad2e,_0x583aae){
_0x454116['event']['special'][_0x53ad2e]={
'delegateType':_0x583aae,'bindType':_0x583aae,'handle':function(_0x10c99d){
var _0x4861f6,_0x2d1d6a=_0x10c99d['relatedTarget'],_0x12b3f0=_0x10c99d['handleObj'];
return _0x2d1d6a&&(_0x2d1d6a===this||_0x454116['contains'](this,_0x2d1d6a))||(_0x10c99d['type']=_0x12b3f0['origType'],_0x4861f6=_0x12b3f0['handler']['apply'](this,arguments),_0x10c99d['type']=_0x583aae),_0x4861f6;

}
};

});
_0x454116['fn']['extend']({
'on':function(_0x21543,_0x44e520,_0x58827e,_0xa65cd8){
return _0x56d5a7(this,_0x21543,_0x44e520,_0x58827e,_0xa65cd8);

},'one':function(_0x3f7796,_0x54585e,_0x5b436f,_0x2b8d80){
return _0x56d5a7(this,_0x3f7796,_0x54585e,_0x5b436f,_0x2b8d80,0x1);

},'off':function(_0x231969,_0xb12957,_0x5db054){
var _0x2d4613,_0x20d094;
if(_0x231969&&_0x231969['preventDefault']&&_0x231969['handleObj'])return _0x2d4613=_0x231969['handleObj'],_0x454116(_0x231969['delegateTarget'])['off'](_0x2d4613['namespace']?_0x2d4613['origType']+'.'+_0x2d4613['namespace']:_0x2d4613['origType'],_0x2d4613['selector'],_0x2d4613['handler']),this;
if('object'==typeof _0x231969){
for(_0x20d094 in _0x231969)this['off'](_0x20d094,_0xb12957,_0x231969[_0x20d094]);
return this;

}return!0x1!==_0xb12957&&'function'!=typeof _0xb12957||(_0x5db054=_0xb12957,_0xb12957=void 0x0),!0x1===_0x5db054&&(_0x5db054=_0x150189),this['each'](function(){
_0x454116['event']['remove'](this,_0x231969,_0x5db054,_0xb12957);

});

}
});
var _0x2eddbc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x111ea6=/<script|<style|<link/i,_0x41bab2=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x13731f=/^true\/(.*)/,_0x17bfe9=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x454116['extend']({
'htmlPrefilter':function(_0x583408){
return _0x583408['replace'](_0x2eddbc,'<$1></$2>');

},'clone':function(_0x2e5edf,_0x410b59,_0x11907a){
var _0x5a92d0,_0x27ab2f,_0x595bee,_0x15dadd,_0x49e9df=_0x2e5edf['cloneNode'](!0x0),_0x2148e7=_0x454116['contains'](_0x2e5edf['ownerDocument'],_0x2e5edf);
if(!_0x47c8ee['noCloneChecked']&&!(0x1!==_0x2e5edf['nodeType']&&0xb!==_0x2e5edf['nodeType']||_0x454116['isXMLDoc'](_0x2e5edf))){
_0x15dadd=_0x4193f3(_0x49e9df);
_0x595bee=_0x4193f3(_0x2e5edf);
_0x5a92d0=0x0;
for(_0x27ab2f=_0x595bee['length'];
_0x5a92d0<_0x27ab2f;
_0x5a92d0++){
var _0x16d8c0=_0x595bee[_0x5a92d0],_0x4e5a1b=_0x15dadd[_0x5a92d0],_0x5a547=_0x4e5a1b['nodeName']['toLowerCase']();
'input'===_0x5a547&&_0x37889d['test'](_0x16d8c0['type'])?_0x4e5a1b['checked']=_0x16d8c0['checked']:'input'!==_0x5a547&&'textarea'!==_0x5a547||(_0x4e5a1b['defaultValue']=_0x16d8c0['defaultValue']);

}
}if(_0x410b59)if(_0x11907a){
_0x595bee=_0x595bee||_0x4193f3(_0x2e5edf);
_0x15dadd=_0x15dadd||_0x4193f3(_0x49e9df);
_0x5a92d0=0x0;
for(_0x27ab2f=_0x595bee['length'];
_0x5a92d0<_0x27ab2f;
_0x5a92d0++)_0x386459(_0x595bee[_0x5a92d0],_0x15dadd[_0x5a92d0]);

}else _0x386459(_0x2e5edf,_0x49e9df);
return _0x15dadd=_0x4193f3(_0x49e9df,'script'),0x0<_0x15dadd['length']&&_0x3ef6bc(_0x15dadd,!_0x2148e7&&_0x4193f3(_0x2e5edf,'script')),_0x49e9df;

},'cleanData':function(_0x423264){
for(var _0x19cd78,_0x2f2d83,_0x116bf0,_0x9a0119=_0x454116['event']['special'],_0x52e482=0x0;
void 0x0!==(_0x2f2d83=_0x423264[_0x52e482]);
_0x52e482++)if(_0x3b1595(_0x2f2d83)){
if(_0x19cd78=_0x2f2d83[_0x4aaeb4['expando']]){
if(_0x19cd78['events'])for(_0x116bf0 in _0x19cd78['events'])_0x9a0119[_0x116bf0]?_0x454116['event']['remove'](_0x2f2d83,_0x116bf0):_0x454116['removeEvent'](_0x2f2d83,_0x116bf0,_0x19cd78['handle']);
_0x2f2d83[_0x4aaeb4['expando']]=void 0x0;

}_0x2f2d83[_0x4cb6fc['expando']]&&(_0x2f2d83[_0x4cb6fc['expando']]=void 0x0);

}
}
});
_0x454116['fn']['extend']({
'detach':function(_0x530d42){
return _0x5b7578(this,_0x530d42,!0x0);

},'remove':function(_0x4f00c2){
return _0x5b7578(this,_0x4f00c2);

},'text':function(_0x17d23a){
return _0x4fe5bd(this,function(_0x2fdbd6){
return void 0x0===_0x2fdbd6?_0x454116['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x2fdbd6);

});

},null,_0x17d23a,arguments['length']);

},'append':function(){
return _0x282deb(this,arguments,function(_0x3abbae){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x243356(this,_0x3abbae)['appendChild'](_0x3abbae);

});

},'prepend':function(){
return _0x282deb(this,arguments,function(_0x2a8721){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x18556f=_0x243356(this,_0x2a8721);
_0x18556f['insertBefore'](_0x2a8721,_0x18556f['firstChild']);

}
});

},'before':function(){
return _0x282deb(this,arguments,function(_0x77a879){
this['parentNode']&&this['parentNode']['insertBefore'](_0x77a879,this);

});

},'after':function(){
return _0x282deb(this,arguments,function(_0x238e2f){
this['parentNode']&&this['parentNode']['insertBefore'](_0x238e2f,this['nextSibling']);

});

},'empty':function(){
for(var _0xeb812c,_0x3b7f3a=0x0;
null!=(_0xeb812c=this[_0x3b7f3a]);
_0x3b7f3a++)0x1===_0xeb812c['nodeType']&&(_0x454116['cleanData'](_0x4193f3(_0xeb812c,!0x1)),_0xeb812c['textContent']='');
return this;

},'clone':function(_0x2cd97a,_0x380940){
return _0x2cd97a=null!=_0x2cd97a&&_0x2cd97a,_0x380940=null==_0x380940?_0x2cd97a:_0x380940,this['map'](function(){
return _0x454116['clone'](this,_0x2cd97a,_0x380940);

});

},'html':function(_0x134fcc){
return _0x4fe5bd(this,function(_0x3a7185){
var _0x521e51=this[0x0]||{

},_0x51810f=0x0,_0x487ec4=this['length'];
if(void 0x0===_0x3a7185&&0x1===_0x521e51['nodeType'])return _0x521e51['innerHTML'];
if('string'==typeof _0x3a7185&&!_0x111ea6['test'](_0x3a7185)&&!_0x909b95[(_0x3ef256['exec'](_0x3a7185)||['',''])[0x1]['toLowerCase']()]){
_0x3a7185=_0x454116['htmlPrefilter'](_0x3a7185);
try{
for(;
_0x51810f<_0x487ec4;
_0x51810f++)_0x521e51=this[_0x51810f]||{

},0x1===_0x521e51['nodeType']&&(_0x454116['cleanData'](_0x4193f3(_0x521e51,!0x1)),_0x521e51['innerHTML']=_0x3a7185);
_0x521e51=0x0;

}catch(_0xd80699){

}
}_0x521e51&&this['empty']()['append'](_0x3a7185);

},null,_0x134fcc,arguments['length']);

},'replaceWith':function(){
var _0x1dfc01=[];
return _0x282deb(this,arguments,function(_0x4b4949){
var _0x1a63c8=this['parentNode'];
0x0>_0x454116['inArray'](this,_0x1dfc01)&&(_0x454116['cleanData'](_0x4193f3(this)),_0x1a63c8&&_0x1a63c8['replaceChild'](_0x4b4949,this));

},_0x1dfc01);

}
});
_0x454116['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x2ccb6d,_0x4b6fd6){
_0x454116['fn'][_0x2ccb6d]=function(_0x3dd1a6){
for(var _0x36ed90=[],_0x4745d0=_0x454116(_0x3dd1a6),_0x3d1598=_0x4745d0['length']-0x1,_0x39ad55=0x0;
_0x39ad55<=_0x3d1598;
_0x39ad55++)_0x3dd1a6=_0x39ad55===_0x3d1598?this:this['clone'](!0x0),_0x454116(_0x4745d0[_0x39ad55])[_0x4b6fd6](_0x3dd1a6),_0x14b8f1['apply'](_0x36ed90,_0x3dd1a6['get']());
return this['pushStack'](_0x36ed90);

};

});
var _0x39dcb2=/^margin/,_0x9ce242=RegExp('^('+_0x194dcc+')(?!px)[a-z%]+$','i'),_0x11a03c=function(_0x95451d){
var _0x529507=_0x95451d['ownerDocument']['defaultView'];
return _0x529507&&_0x529507['opener']||(_0x529507=_0x3942cc),_0x529507['getComputedStyle'](_0x95451d);

},_0x516b0c=function(){
if(_0x4eb544){
_0x4eb544['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x4eb544['innerHTML']='';
_0x4fcdad['appendChild'](_0x1c44ae);
var _0x134bf1=_0x3942cc['getComputedStyle'](_0x4eb544);
_0x32cfbe='1%'!==_0x134bf1['top'];
_0x4badd0='2px'===_0x134bf1['marginLeft'];
_0x27318e='4px'===_0x134bf1['width'];
_0x4eb544['style']['marginRight']='50%';
_0x52b89d='4px'===_0x134bf1['marginRight'];
_0x4fcdad['removeChild'](_0x1c44ae);
_0x4eb544=null;

}
},_0x32cfbe,_0x27318e,_0x52b89d,_0x4badd0,_0x1c44ae=_0x2cb5af['createElement']('div'),_0x4eb544=_0x2cb5af['createElement']('div');
_0x4eb544['style']&&(_0x4eb544['style']['backgroundClip']='content-box',_0x4eb544['cloneNode'](!0x0)['style']['backgroundClip']='',_0x47c8ee['clearCloneStyle']='content-box'===_0x4eb544['style']['backgroundClip'],_0x1c44ae['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x1c44ae['appendChild'](_0x4eb544),_0x454116['extend'](_0x47c8ee,{
'pixelPosition':function(){
return _0x516b0c(),_0x32cfbe;

},'boxSizingReliable':function(){
return _0x516b0c(),_0x27318e;

},'pixelMarginRight':function(){
return _0x516b0c(),_0x52b89d;

},'reliableMarginLeft':function(){
return _0x516b0c(),_0x4badd0;

}
}));
!0x0;
var _0x4086be=/^(none|table(?!-c[ea]).+)/,_0x123bc4=/^--/,_0xdbec6d={
'position':'absolute','visibility':'hidden','display':'block'
},_0x561cc2={
'letterSpacing':'0','fontWeight':'400'
},_0x58689a=['Webkit','Moz','ms'],_0x3fa808=_0x2cb5af['createElement']('div')['style'];
_0x454116['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x121e1d,_0x139d21){
if(_0x139d21){
var _0xf76d50=_0x1b5de1(_0x121e1d,'opacity');
return''===_0xf76d50?'1':_0xf76d50;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x369ffe,_0x262f61,_0x16b1fe,_0x46e076){
if(_0x369ffe&&0x3!==_0x369ffe['nodeType']&&0x8!==_0x369ffe['nodeType']&&_0x369ffe['style']){
var _0x576a74,_0x5b66ff,_0xc6ebb5,_0xcfd6d3=_0x454116['camelCase'](_0x262f61),_0x112aff=_0x123bc4['test'](_0x262f61),_0x9e672c=_0x369ffe['style'];
return _0x112aff||(_0x262f61=_0x192bce(_0xcfd6d3)),_0xc6ebb5=_0x454116['cssHooks'][_0x262f61]||_0x454116['cssHooks'][_0xcfd6d3],void 0x0===_0x16b1fe?_0xc6ebb5&&'get'in _0xc6ebb5&&void 0x0!==(_0x576a74=_0xc6ebb5['get'](_0x369ffe,!0x1,_0x46e076))?_0x576a74:_0x9e672c[_0x262f61]:(_0x5b66ff=typeof _0x16b1fe,'string'===_0x5b66ff&&(_0x576a74=_0x411344['exec'](_0x16b1fe))&&_0x576a74[0x1]&&(_0x16b1fe=_0x570ec6(_0x369ffe,_0x262f61,_0x576a74),_0x5b66ff='number'),null!=_0x16b1fe&&_0x16b1fe===_0x16b1fe&&('number'===_0x5b66ff&&(_0x16b1fe+=_0x576a74&&_0x576a74[0x3]||(_0x454116['cssNumber'][_0xcfd6d3]?'':'px')),_0x47c8ee['clearCloneStyle']||''!==_0x16b1fe||0x0!==_0x262f61['indexOf']('background')||(_0x9e672c[_0x262f61]='inherit'),_0xc6ebb5&&'set'in _0xc6ebb5&&void 0x0===(_0x16b1fe=_0xc6ebb5['set'](_0x369ffe,_0x16b1fe,_0x46e076))||(_0x112aff?_0x9e672c['setProperty'](_0x262f61,_0x16b1fe):_0x9e672c[_0x262f61]=_0x16b1fe)),void 0x0);

}
},'css':function(_0x5e758d,_0x146183,_0xd355ad,_0x5dc8c4){
var _0x5b1fff,_0xf531c3,_0x1f936d,_0x2ecc2=_0x454116['camelCase'](_0x146183);
return _0x123bc4['test'](_0x146183)||(_0x146183=_0x192bce(_0x2ecc2)),_0x1f936d=_0x454116['cssHooks'][_0x146183]||_0x454116['cssHooks'][_0x2ecc2],_0x1f936d&&'get'in _0x1f936d&&(_0x5b1fff=_0x1f936d['get'](_0x5e758d,!0x0,_0xd355ad)),void 0x0===_0x5b1fff&&(_0x5b1fff=_0x1b5de1(_0x5e758d,_0x146183,_0x5dc8c4)),'normal'===_0x5b1fff&&_0x146183 in _0x561cc2&&(_0x5b1fff=_0x561cc2[_0x146183]),''===_0xd355ad||_0xd355ad?(_0xf531c3=parseFloat(_0x5b1fff),!0x0===_0xd355ad||isFinite(_0xf531c3)?_0xf531c3||0x0:_0x5b1fff):_0x5b1fff;

}
});
_0x454116['each'](['height','width'],function(_0x31d649,_0x1bb852){
_0x454116['cssHooks'][_0x1bb852]={
'get':function(_0x400375,_0x143a72,_0x255b26){
if(_0x143a72)return!_0x4086be['test'](_0x454116['css'](_0x400375,'display'))||_0x400375['getClientRects']()['length']&&_0x400375['getBoundingClientRect']()['width']?_0x1da967(_0x400375,_0x1bb852,_0x255b26):_0x42a67e(_0x400375,_0xdbec6d,function(){
return _0x1da967(_0x400375,_0x1bb852,_0x255b26);

});

},'set':function(_0x51dabc,_0x32b437,_0x46859c){
var _0x5d9429,_0x23771e=_0x46859c&&_0x11a03c(_0x51dabc);
_0x46859c=_0x46859c&&_0x1e355b(_0x51dabc,_0x1bb852,_0x46859c,'border-box'===_0x454116['css'](_0x51dabc,'boxSizing',!0x1,_0x23771e),_0x23771e);
return _0x46859c&&(_0x5d9429=_0x411344['exec'](_0x32b437))&&'px'!==(_0x5d9429[0x3]||'px')&&(_0x51dabc['style'][_0x1bb852]=_0x32b437,_0x32b437=_0x454116['css'](_0x51dabc,_0x1bb852)),_0x38a6dc(_0x51dabc,_0x32b437,_0x46859c);

}
};

});
_0x454116['cssHooks']['marginLeft']=_0x195a24(_0x47c8ee['reliableMarginLeft'],function(_0x265c51,_0x37c656){
if(_0x37c656)return(parseFloat(_0x1b5de1(_0x265c51,'marginLeft'))||_0x265c51['getBoundingClientRect']()['left']-_0x42a67e(_0x265c51,{
'marginLeft':0x0
},function(){
return _0x265c51['getBoundingClientRect']()['left'];

}))+'px';

});
_0x454116['each']({
'margin':'','padding':'','border':'Width'
},function(_0x140c4f,_0x71caee){
_0x454116['cssHooks'][_0x140c4f+_0x71caee]={
'expand':function(_0x192b7c){
var _0x142a60=0x0,_0xa31d74={

};
for(_0x192b7c='string'==typeof _0x192b7c?_0x192b7c['split']('\x20'):[_0x192b7c];
0x4>_0x142a60;
_0x142a60++)_0xa31d74[_0x140c4f+_0x481ef6[_0x142a60]+_0x71caee]=_0x192b7c[_0x142a60]||_0x192b7c[_0x142a60-0x2]||_0x192b7c[0x0];
return _0xa31d74;

}
};
_0x39dcb2['test'](_0x140c4f)||(_0x454116['cssHooks'][_0x140c4f+_0x71caee]['set']=_0x38a6dc);

});
_0x454116['fn']['extend']({
'css':function(_0x51c0bb,_0xb36e68){
return _0x4fe5bd(this,function(_0x35fe80,_0x3e962a,_0x43bc3f){
var _0xb3e4db,_0x1caac1={

},_0x51c7e0=0x0;
if(Array['isArray'](_0x3e962a)){
_0x43bc3f=_0x11a03c(_0x35fe80);
for(_0xb3e4db=_0x3e962a['length'];
_0x51c7e0<_0xb3e4db;
_0x51c7e0++)_0x1caac1[_0x3e962a[_0x51c7e0]]=_0x454116['css'](_0x35fe80,_0x3e962a[_0x51c7e0],!0x1,_0x43bc3f);
return _0x1caac1;

}return void 0x0!==_0x43bc3f?_0x454116['style'](_0x35fe80,_0x3e962a,_0x43bc3f):_0x454116['css'](_0x35fe80,_0x3e962a);

},_0x51c0bb,_0xb36e68,0x1<arguments['length']);

}
});
_0x454116['Tween']=_0x1a3b2e;
_0x1a3b2e['prototype']={
'constructor':_0x1a3b2e,'init':function(_0x1c090d,_0x1b6b1d,_0x23c3f3,_0x445f90,_0x58c5d1,_0x12449d){
this['elem']=_0x1c090d;
this['prop']=_0x23c3f3;
this['easing']=_0x58c5d1||_0x454116['easing']['_default'];
this['options']=_0x1b6b1d;
this['start']=this['now']=this['cur']();
this['end']=_0x445f90;
this['unit']=_0x12449d||(_0x454116['cssNumber'][_0x23c3f3]?'':'px');

},'cur':function(){
var _0xcdfa0d=_0x1a3b2e['propHooks'][this['prop']];
return _0xcdfa0d&&_0xcdfa0d['get']?_0xcdfa0d['get'](this):_0x1a3b2e['propHooks']['_default']['get'](this);

},'run':function(_0x251365){
var _0x2665d1,_0x50b280=_0x1a3b2e['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x2665d1=_0x454116['easing'][this['easing']](_0x251365,this['options']['duration']*_0x251365,0x0,0x1,this['options']['duration']):this['pos']=_0x2665d1=_0x251365,this['now']=(this['end']-this['start'])*_0x2665d1+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x50b280&&_0x50b280['set']?_0x50b280['set'](this):_0x1a3b2e['propHooks']['_default']['set'](this),this;

}
};
_0x1a3b2e['prototype']['init']['prototype']=_0x1a3b2e['prototype'];
_0x1a3b2e['propHooks']={
'_default':{
'get':function(_0x5c440e){
var _0x1d1f72;
return 0x1!==_0x5c440e['elem']['nodeType']||null!=_0x5c440e['elem'][_0x5c440e['prop']]&&null==_0x5c440e['elem']['style'][_0x5c440e['prop']]?_0x5c440e['elem'][_0x5c440e['prop']]:(_0x1d1f72=_0x454116['css'](_0x5c440e['elem'],_0x5c440e['prop'],''),_0x1d1f72&&'auto'!==_0x1d1f72?_0x1d1f72:0x0);

},'set':function(_0x1e6822){
_0x454116['fx']['step'][_0x1e6822['prop']]?_0x454116['fx']['step'][_0x1e6822['prop']](_0x1e6822):0x1!==_0x1e6822['elem']['nodeType']||null==_0x1e6822['elem']['style'][_0x454116['cssProps'][_0x1e6822['prop']]]&&!_0x454116['cssHooks'][_0x1e6822['prop']]?_0x1e6822['elem'][_0x1e6822['prop']]=_0x1e6822['now']:_0x454116['style'](_0x1e6822['elem'],_0x1e6822['prop'],_0x1e6822['now']+_0x1e6822['unit']);

}
}
};
_0x1a3b2e['propHooks']['scrollTop']=_0x1a3b2e['propHooks']['scrollLeft']={
'set':function(_0x320d6a){
_0x320d6a['elem']['nodeType']&&_0x320d6a['elem']['parentNode']&&(_0x320d6a['elem'][_0x320d6a['prop']]=_0x320d6a['now']);

}
};
_0x454116['easing']={
'linear':function(_0x3bae9b){
return _0x3bae9b;

},'swing':function(_0x2ae4f2){
return 0.5-Math['cos'](_0x2ae4f2*Math['PI'])/0x2;

},'_default':'swing'
};
_0x454116['fx']=_0x1a3b2e['prototype']['init'];
_0x454116['fx']['step']={

};
var _0x42c1b7,_0xbabd7d,_0x3cc939=/^(?:toggle|show|hide)$/,_0x59950a=/queueHooks$/;
_0x454116['Animation']=_0x454116['extend'](_0x57be91,{
'tweeners':{
'*':[function(_0x34d8cc,_0x5c1faf){
var _0x281c38=this['createTween'](_0x34d8cc,_0x5c1faf);
return _0x570ec6(_0x281c38['elem'],_0x34d8cc,_0x411344['exec'](_0x5c1faf),_0x281c38),_0x281c38;

}]
},'tweener':function(_0x3861c6,_0x6cb156){
_0x454116['isFunction'](_0x3861c6)?(_0x6cb156=_0x3861c6,_0x3861c6=['*']):_0x3861c6=_0x3861c6['match'](_0x86e365);
for(var _0x3f120a,_0x496aea=0x0,_0x46e1e6=_0x3861c6['length'];
_0x496aea<_0x46e1e6;
_0x496aea++)_0x3f120a=_0x3861c6[_0x496aea],_0x57be91['tweeners'][_0x3f120a]=_0x57be91['tweeners'][_0x3f120a]||[],_0x57be91['tweeners'][_0x3f120a]['unshift'](_0x6cb156);

},'prefilters':[function(_0x2cae68,_0xf430f1,_0x38c708){
var _0x301fb9,_0x276c2b,_0x5873a8,_0x359d1a,_0x578b26,_0x2104dc,_0x1bdac2,_0x2102d2,_0x5f47af='width'in _0xf430f1||'height'in _0xf430f1,_0x319033=this,_0x5589e0={

},_0x466e45=_0x2cae68['style'],_0xec3d25=_0x2cae68['nodeType']&&_0x5b687b(_0x2cae68),_0x4a2813=_0x4aaeb4['get'](_0x2cae68,'fxshow');
_0x38c708['queue']||(_0x359d1a=_0x454116['_queueHooks'](_0x2cae68,'fx'),null==_0x359d1a['unqueued']&&(_0x359d1a['unqueued']=0x0,_0x578b26=_0x359d1a['empty']['fire'],_0x359d1a['empty']['fire']=function(){
_0x359d1a['unqueued']||_0x578b26();

}),_0x359d1a['unqueued']++,_0x319033['always'](function(){
_0x319033['always'](function(){
_0x359d1a['unqueued']--;
_0x454116['queue'](_0x2cae68,'fx')['length']||_0x359d1a['empty']['fire']();

});

}));
for(_0x301fb9 in _0xf430f1)if(_0x276c2b=_0xf430f1[_0x301fb9],_0x3cc939['test'](_0x276c2b)){
if(delete _0xf430f1[_0x301fb9],_0x5873a8=_0x5873a8||'toggle'===_0x276c2b,_0x276c2b===(_0xec3d25?'hide':'show')){
if('show'!==_0x276c2b||!_0x4a2813||void 0x0===_0x4a2813[_0x301fb9])continue;
_0xec3d25=!0x0;

}_0x5589e0[_0x301fb9]=_0x4a2813&&_0x4a2813[_0x301fb9]||_0x454116['style'](_0x2cae68,_0x301fb9);

}if(_0x2104dc=!_0x454116['isEmptyObject'](_0xf430f1),_0x2104dc||!_0x454116['isEmptyObject'](_0x5589e0))for(_0x301fb9 in(_0x5f47af&&0x1===_0x2cae68['nodeType']&&(_0x38c708['overflow']=[_0x466e45['overflow'],_0x466e45['overflowX'],_0x466e45['overflowY']],_0x1bdac2=_0x4a2813&&_0x4a2813['display'],null==_0x1bdac2&&(_0x1bdac2=_0x4aaeb4['get'](_0x2cae68,'display')),_0x2102d2=_0x454116['css'](_0x2cae68,'display'),'none'===_0x2102d2&&(_0x1bdac2?_0x2102d2=_0x1bdac2:(_0x4772bd([_0x2cae68],!0x0),_0x1bdac2=_0x2cae68['style']['display']||_0x1bdac2,_0x2102d2=_0x454116['css'](_0x2cae68,'display'),_0x4772bd([_0x2cae68]))),('inline'===_0x2102d2||'inline-block'===_0x2102d2&&null!=_0x1bdac2)&&'none'===_0x454116['css'](_0x2cae68,'float')&&(_0x2104dc||(_0x319033['done'](function(){
_0x466e45['display']=_0x1bdac2;

}),null==_0x1bdac2&&(_0x2102d2=_0x466e45['display'],_0x1bdac2='none'===_0x2102d2?'':_0x2102d2)),_0x466e45['display']='inline-block')),_0x38c708['overflow']&&(_0x466e45['overflow']='hidden',_0x319033['always'](function(){
_0x466e45['overflow']=_0x38c708['overflow'][0x0];
_0x466e45['overflowX']=_0x38c708['overflow'][0x1];
_0x466e45['overflowY']=_0x38c708['overflow'][0x2];

})),_0x2104dc=!0x1,_0x5589e0))_0x2104dc||(_0x4a2813?'hidden'in _0x4a2813&&(_0xec3d25=_0x4a2813['hidden']):_0x4a2813=_0x4aaeb4['access'](_0x2cae68,'fxshow',{
'display':_0x1bdac2
}),_0x5873a8&&(_0x4a2813['hidden']=!_0xec3d25),_0xec3d25&&_0x4772bd([_0x2cae68],!0x0),_0x319033['done'](function(){
_0xec3d25||_0x4772bd([_0x2cae68]);
_0x4aaeb4['remove'](_0x2cae68,'fxshow');
for(_0x301fb9 in _0x5589e0)_0x454116['style'](_0x2cae68,_0x301fb9,_0x5589e0[_0x301fb9]);

})),_0x2104dc=_0xf624d0(_0xec3d25?_0x4a2813[_0x301fb9]:0x0,_0x301fb9,_0x319033),_0x301fb9 in _0x4a2813||(_0x4a2813[_0x301fb9]=_0x2104dc['start'],_0xec3d25&&(_0x2104dc['end']=_0x2104dc['start'],_0x2104dc['start']=0x0));

}],'prefilter':function(_0x2c674e,_0x278d5f){
_0x278d5f?_0x57be91['prefilters']['unshift'](_0x2c674e):_0x57be91['prefilters']['push'](_0x2c674e);

}
});
_0x454116['speed']=function(_0x579ae0,_0x35e9ac,_0x58bab3){
var _0x24d575=_0x579ae0&&'object'==typeof _0x579ae0?_0x454116['extend']({

},_0x579ae0):{
'complete':_0x58bab3||!_0x58bab3&&_0x35e9ac||_0x454116['isFunction'](_0x579ae0)&&_0x579ae0,'duration':_0x579ae0,'easing':_0x58bab3&&_0x35e9ac||_0x35e9ac&&!_0x454116['isFunction'](_0x35e9ac)&&_0x35e9ac
};
return _0x454116['fx']['off']?_0x24d575['duration']=0x0:'number'!=typeof _0x24d575['duration']&&(_0x24d575['duration']in _0x454116['fx']['speeds']?_0x24d575['duration']=_0x454116['fx']['speeds'][_0x24d575['duration']]:_0x24d575['duration']=_0x454116['fx']['speeds']['_default']),null!=_0x24d575['queue']&&!0x0!==_0x24d575['queue']||(_0x24d575['queue']='fx'),_0x24d575['old']=_0x24d575['complete'],_0x24d575['complete']=function(){
_0x454116['isFunction'](_0x24d575['old'])&&_0x24d575['old']['call'](this);
_0x24d575['queue']&&_0x454116['dequeue'](this,_0x24d575['queue']);

},_0x24d575;

};
_0x454116['fn']['extend']({
'fadeTo':function(_0x8fdf4d,_0x1b81bc,_0x354e61,_0x495c22){
return this['filter'](_0x5b687b)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1b81bc
},_0x8fdf4d,_0x354e61,_0x495c22);

},'animate':function(_0x4eb30b,_0x1bfde6,_0x4d95b1,_0x4944c5){
var _0x4df45a=_0x454116['isEmptyObject'](_0x4eb30b),_0x53805a=_0x454116['speed'](_0x1bfde6,_0x4d95b1,_0x4944c5);
_0x1bfde6=function(){
var _0x17ef7e=_0x57be91(this,_0x454116['extend']({

},_0x4eb30b),_0x53805a);
(_0x4df45a||_0x4aaeb4['get'](this,'finish'))&&_0x17ef7e['stop'](!0x0);

};
return _0x1bfde6['finish']=_0x1bfde6,_0x4df45a||!0x1===_0x53805a['queue']?this['each'](_0x1bfde6):this['queue'](_0x53805a['queue'],_0x1bfde6);

},'stop':function(_0xaeedc9,_0x2fdfb6,_0x281bd1){
var _0x25d6dd=function(_0x5085ab){
var _0x43f7e6=_0x5085ab['stop'];
delete _0x5085ab['stop'];
_0x43f7e6(_0x281bd1);

};
return'string'!=typeof _0xaeedc9&&(_0x281bd1=_0x2fdfb6,_0x2fdfb6=_0xaeedc9,_0xaeedc9=void 0x0),_0x2fdfb6&&!0x1!==_0xaeedc9&&this['queue'](_0xaeedc9||'fx',[]),this['each'](function(){
var _0x33dda0=!0x0,_0x275aff=null!=_0xaeedc9&&_0xaeedc9+'queueHooks',_0x4e56d0=_0x454116['timers'],_0x36b40a=_0x4aaeb4['get'](this);
if(_0x275aff)_0x36b40a[_0x275aff]&&_0x36b40a[_0x275aff]['stop']&&_0x25d6dd(_0x36b40a[_0x275aff]);
else for(_0x275aff in _0x36b40a)_0x36b40a[_0x275aff]&&_0x36b40a[_0x275aff]['stop']&&_0x59950a['test'](_0x275aff)&&_0x25d6dd(_0x36b40a[_0x275aff]);
for(_0x275aff=_0x4e56d0['length'];
_0x275aff--;
)_0x4e56d0[_0x275aff]['elem']!==this||null!=_0xaeedc9&&_0x4e56d0[_0x275aff]['queue']!==_0xaeedc9||(_0x4e56d0[_0x275aff]['anim']['stop'](_0x281bd1),_0x33dda0=!0x1,_0x4e56d0['splice'](_0x275aff,0x1));
!_0x33dda0&&_0x281bd1||_0x454116['dequeue'](this,_0xaeedc9);

});

},'finish':function(_0x2c3132){
return!0x1!==_0x2c3132&&(_0x2c3132=_0x2c3132||'fx'),this['each'](function(){
var _0x22bc17,_0x79d2a5=_0x4aaeb4['get'](this),_0x180c24=_0x79d2a5[_0x2c3132+'queue'];
_0x22bc17=_0x79d2a5[_0x2c3132+'queueHooks'];
var _0x25dedb=_0x454116['timers'],_0x18b8d2=_0x180c24?_0x180c24['length']:0x0;
_0x79d2a5['finish']=!0x0;
_0x454116['queue'](this,_0x2c3132,[]);
_0x22bc17&&_0x22bc17['stop']&&_0x22bc17['stop']['call'](this,!0x0);
for(_0x22bc17=_0x25dedb['length'];
_0x22bc17--;
)_0x25dedb[_0x22bc17]['elem']===this&&_0x25dedb[_0x22bc17]['queue']===_0x2c3132&&(_0x25dedb[_0x22bc17]['anim']['stop'](!0x0),_0x25dedb['splice'](_0x22bc17,0x1));
for(_0x22bc17=0x0;
_0x22bc17<_0x18b8d2;
_0x22bc17++)_0x180c24[_0x22bc17]&&_0x180c24[_0x22bc17]['finish']&&_0x180c24[_0x22bc17]['finish']['call'](this);
delete _0x79d2a5['finish'];

});

}
});
_0x454116['each'](['toggle','show','hide'],function(_0x45d394,_0x1d96ff){
var _0x27b067=_0x454116['fn'][_0x1d96ff];
_0x454116['fn'][_0x1d96ff]=function(_0x27a343,_0x480ce3,_0x2b6caf){
return null==_0x27a343||'boolean'==typeof _0x27a343?_0x27b067['apply'](this,arguments):this['animate'](_0x37800a(_0x1d96ff,!0x0),_0x27a343,_0x480ce3,_0x2b6caf);

};

});
_0x454116['each']({
'slideDown':_0x37800a('show'),'slideUp':_0x37800a('hide'),'slideToggle':_0x37800a('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x24e07c,_0x41c334){
_0x454116['fn'][_0x24e07c]=function(_0x3d8207,_0xc69a20,_0x2b4941){
return this['animate'](_0x41c334,_0x3d8207,_0xc69a20,_0x2b4941);

};

});
_0x454116['timers']=[];
_0x454116['fx']['tick']=function(){
var _0x2b775d,_0x4c44fb=0x0,_0x2397f8=_0x454116['timers'];
for(_0x42c1b7=_0x454116['now']();
_0x4c44fb<_0x2397f8['length'];
_0x4c44fb++)_0x2b775d=_0x2397f8[_0x4c44fb],_0x2b775d()||_0x2397f8[_0x4c44fb]!==_0x2b775d||_0x2397f8['splice'](_0x4c44fb--,0x1);
_0x2397f8['length']||_0x454116['fx']['stop']();
_0x42c1b7=void 0x0;

};
_0x454116['fx']['timer']=function(_0x549f43){
_0x454116['timers']['push'](_0x549f43);
_0x454116['fx']['start']();

};
_0x454116['fx']['interval']=0xd;
_0x454116['fx']['start']=function(){
_0xbabd7d||(_0xbabd7d=!0x0,_0x4cc39b());

};
_0x454116['fx']['stop']=function(){
_0xbabd7d=null;

};
_0x454116['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x454116['fn']['delay']=function(_0x437621,_0x6cd4da){
return _0x437621=_0x454116['fx']?_0x454116['fx']['speeds'][_0x437621]||_0x437621:_0x437621,_0x6cd4da=_0x6cd4da||'fx',this['queue'](_0x6cd4da,function(_0x2d1995,_0x494a84){
var _0x162d0e=_0x3942cc['setTimeout'](_0x2d1995,_0x437621);
_0x494a84['stop']=function(){
_0x3942cc['clearTimeout'](_0x162d0e);

};

});

};
var _0x3a92fa=_0x2cb5af['createElement']('input'),_0x190c50=_0x2cb5af['createElement']('select')['appendChild'](_0x2cb5af['createElement']('option'));
_0x3a92fa['type']='checkbox';
_0x47c8ee['checkOn']=''!==_0x3a92fa['value'];
_0x47c8ee['optSelected']=_0x190c50['selected'];
_0x3a92fa=_0x2cb5af['createElement']('input');
_0x3a92fa['value']='t';
_0x3a92fa['type']='radio';
_0x47c8ee['radioValue']='t'===_0x3a92fa['value'];
var _0x42294b,_0x31632a=_0x454116['expr']['attrHandle'];
_0x454116['fn']['extend']({
'attr':function(_0x127744,_0x178a0d){
return _0x4fe5bd(this,_0x454116['attr'],_0x127744,_0x178a0d,0x1<arguments['length']);

},'removeAttr':function(_0x44682c){
return this['each'](function(){
_0x454116['removeAttr'](this,_0x44682c);

});

}
});
_0x454116['extend']({
'attr':function(_0x5cbcf6,_0x1a6ad8,_0x5e9834){
var _0x326a5d,_0x564bc0,_0x18b438=_0x5cbcf6['nodeType'];
if(0x3!==_0x18b438&&0x8!==_0x18b438&&0x2!==_0x18b438)return'undefined'==typeof _0x5cbcf6['getAttribute']?_0x454116['prop'](_0x5cbcf6,_0x1a6ad8,_0x5e9834):(0x1===_0x18b438&&_0x454116['isXMLDoc'](_0x5cbcf6)||(_0x564bc0=_0x454116['attrHooks'][_0x1a6ad8['toLowerCase']()]||(_0x454116['expr']['match']['bool']['test'](_0x1a6ad8)?_0x42294b:void 0x0)),void 0x0!==_0x5e9834?null===_0x5e9834?void _0x454116['removeAttr'](_0x5cbcf6,_0x1a6ad8):_0x564bc0&&'set'in _0x564bc0&&void 0x0!==(_0x326a5d=_0x564bc0['set'](_0x5cbcf6,_0x5e9834,_0x1a6ad8))?_0x326a5d:(_0x5cbcf6['setAttribute'](_0x1a6ad8,_0x5e9834+''),_0x5e9834):_0x564bc0&&'get'in _0x564bc0&&null!==(_0x326a5d=_0x564bc0['get'](_0x5cbcf6,_0x1a6ad8))?_0x326a5d:(_0x326a5d=_0x454116['find']['attr'](_0x5cbcf6,_0x1a6ad8),null==_0x326a5d?void 0x0:_0x326a5d));

},'attrHooks':{
'type':{
'set':function(_0x19028a,_0x50f25f){
if(!_0x47c8ee['radioValue']&&'radio'===_0x50f25f&&_0x18544c(_0x19028a,'input')){
var _0x35cbf1=_0x19028a['value'];
return _0x19028a['setAttribute']('type',_0x50f25f),_0x35cbf1&&(_0x19028a['value']=_0x35cbf1),_0x50f25f;

}
}
}
},'removeAttr':function(_0x27c09b,_0x5281fe){
var _0x245418,_0x59bd69=0x0,_0x51f8e6=_0x5281fe&&_0x5281fe['match'](_0x86e365);
if(_0x51f8e6&&0x1===_0x27c09b['nodeType'])for(;
_0x245418=_0x51f8e6[_0x59bd69++];
)_0x27c09b['removeAttribute'](_0x245418);

}
});
_0x42294b={
'set':function(_0xb0b75a,_0x36a8b8,_0x5eb794){
return!0x1===_0x36a8b8?_0x454116['removeAttr'](_0xb0b75a,_0x5eb794):_0xb0b75a['setAttribute'](_0x5eb794,_0x5eb794),_0x5eb794;

}
};
_0x454116['each'](_0x454116['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x2c8298,_0xab3ab1){
var _0x3f9fa8=_0x31632a[_0xab3ab1]||_0x454116['find']['attr'];
_0x31632a[_0xab3ab1]=function(_0x4f83da,_0x59d4ec,_0x16db3e){
var _0x471ec9,_0x1d7f1e,_0x5e7ec5=_0x59d4ec['toLowerCase']();
return _0x16db3e||(_0x1d7f1e=_0x31632a[_0x5e7ec5],_0x31632a[_0x5e7ec5]=_0x471ec9,_0x471ec9=null!=_0x3f9fa8(_0x4f83da,_0x59d4ec,_0x16db3e)?_0x5e7ec5:null,_0x31632a[_0x5e7ec5]=_0x1d7f1e),_0x471ec9;

};

});
var _0x205db7=/^(?:input|select|textarea|button)$/i,_0x2cd341=/^(?:a|area)$/i;
_0x454116['fn']['extend']({
'prop':function(_0x4f45d2,_0x5a595d){
return _0x4fe5bd(this,_0x454116['prop'],_0x4f45d2,_0x5a595d,0x1<arguments['length']);

},'removeProp':function(_0x25c4ae){
return this['each'](function(){
delete this[_0x454116['propFix'][_0x25c4ae]||_0x25c4ae];

});

}
});
_0x454116['extend']({
'prop':function(_0x5e4ab7,_0x1688fd,_0x58d5f8){
var _0x3b0947,_0x3891c8,_0x212711=_0x5e4ab7['nodeType'];
if(0x3!==_0x212711&&0x8!==_0x212711&&0x2!==_0x212711)return 0x1===_0x212711&&_0x454116['isXMLDoc'](_0x5e4ab7)||(_0x1688fd=_0x454116['propFix'][_0x1688fd]||_0x1688fd,_0x3891c8=_0x454116['propHooks'][_0x1688fd]),void 0x0!==_0x58d5f8?_0x3891c8&&'set'in _0x3891c8&&void 0x0!==(_0x3b0947=_0x3891c8['set'](_0x5e4ab7,_0x58d5f8,_0x1688fd))?_0x3b0947:_0x5e4ab7[_0x1688fd]=_0x58d5f8:_0x3891c8&&'get'in _0x3891c8&&null!==(_0x3b0947=_0x3891c8['get'](_0x5e4ab7,_0x1688fd))?_0x3b0947:_0x5e4ab7[_0x1688fd];

},'propHooks':{
'tabIndex':{
'get':function(_0x51ce5d){
var _0x326b83=_0x454116['find']['attr'](_0x51ce5d,'tabindex');
return _0x326b83?parseInt(_0x326b83,0xa):_0x205db7['test'](_0x51ce5d['nodeName'])||_0x2cd341['test'](_0x51ce5d['nodeName'])&&_0x51ce5d['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x47c8ee['optSelected']||(_0x454116['propHooks']['selected']={
'get':function(_0x48507c){
_0x48507c=_0x48507c['parentNode'];
return _0x48507c&&_0x48507c['parentNode']&&_0x48507c['parentNode']['selectedIndex'],null;

},'set':function(_0x122a2e){
_0x122a2e=_0x122a2e['parentNode'];
_0x122a2e&&(_0x122a2e['selectedIndex'],_0x122a2e['parentNode']&&_0x122a2e['parentNode']['selectedIndex']);

}
});
_0x454116['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x454116['propFix'][this['toLowerCase']()]=this;

});
_0x454116['fn']['extend']({
'addClass':function(_0x27c336){
var _0x5aba7b,_0x3d703d,_0xbc4b80,_0x556e2b,_0x31c73b,_0xcea453,_0x38b06a=0x0;
if(_0x454116['isFunction'](_0x27c336))return this['each'](function(_0x5a43ec){
_0x454116(this)['addClass'](_0x27c336['call'](this,_0x5a43ec,_0x534191(this)));

});
if('string'==typeof _0x27c336&&_0x27c336)for(_0x5aba7b=_0x27c336['match'](_0x86e365)||[];
_0x3d703d=this[_0x38b06a++];
)if(_0x556e2b=_0x534191(_0x3d703d),_0xbc4b80=0x1===_0x3d703d['nodeType']&&'\x20'+_0x1388d3(_0x556e2b)+'\x20'){
for(_0xcea453=0x0;
_0x31c73b=_0x5aba7b[_0xcea453++];
)0x0>_0xbc4b80['indexOf']('\x20'+_0x31c73b+'\x20')&&(_0xbc4b80+=_0x31c73b+'\x20');
_0xbc4b80=_0x1388d3(_0xbc4b80);
_0x556e2b!==_0xbc4b80&&_0x3d703d['setAttribute']('class',_0xbc4b80);

}return this;

},'removeClass':function(_0x304cab){
var _0x374ec9,_0x567682,_0x2f7c99,_0x113ad1,_0x41e836,_0x4bfa05,_0x2fa4d7=0x0;
if(_0x454116['isFunction'](_0x304cab))return this['each'](function(_0x3661c1){
_0x454116(this)['removeClass'](_0x304cab['call'](this,_0x3661c1,_0x534191(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x304cab&&_0x304cab)for(_0x374ec9=_0x304cab['match'](_0x86e365)||[];
_0x567682=this[_0x2fa4d7++];
)if(_0x113ad1=_0x534191(_0x567682),_0x2f7c99=0x1===_0x567682['nodeType']&&'\x20'+_0x1388d3(_0x113ad1)+'\x20'){
for(_0x4bfa05=0x0;
_0x41e836=_0x374ec9[_0x4bfa05++];
)for(;
-0x1<_0x2f7c99['indexOf']('\x20'+_0x41e836+'\x20');
)_0x2f7c99=_0x2f7c99['replace']('\x20'+_0x41e836+'\x20','\x20');
_0x2f7c99=_0x1388d3(_0x2f7c99);
_0x113ad1!==_0x2f7c99&&_0x567682['setAttribute']('class',_0x2f7c99);

}return this;

},'toggleClass':function(_0x2fd48b,_0x204b01){
var _0x2f4a57=typeof _0x2fd48b;
return'boolean'==typeof _0x204b01&&'string'===_0x2f4a57?_0x204b01?this['addClass'](_0x2fd48b):this['removeClass'](_0x2fd48b):_0x454116['isFunction'](_0x2fd48b)?this['each'](function(_0x209d3e){
_0x454116(this)['toggleClass'](_0x2fd48b['call'](this,_0x209d3e,_0x534191(this),_0x204b01),_0x204b01);

}):this['each'](function(){
var _0x18e8f5,_0x53f456,_0x59431f,_0x246c60;
if('string'===_0x2f4a57){
_0x53f456=0x0;
_0x59431f=_0x454116(this);
for(_0x246c60=_0x2fd48b['match'](_0x86e365)||[];
_0x18e8f5=_0x246c60[_0x53f456++];
)_0x59431f['hasClass'](_0x18e8f5)?_0x59431f['removeClass'](_0x18e8f5):_0x59431f['addClass'](_0x18e8f5);

}else void 0x0!==_0x2fd48b&&'boolean'!==_0x2f4a57||(_0x18e8f5=_0x534191(this),_0x18e8f5&&_0x4aaeb4['set'](this,'__className__',_0x18e8f5),this['setAttribute']&&this['setAttribute']('class',_0x18e8f5||!0x1===_0x2fd48b?'':_0x4aaeb4['get'](this,'__className__')||''));

});

},'hasClass':function(_0x5aa9d7){
var _0x2bd416,_0xfb9fe1=0x0;
for(_0x5aa9d7='\x20'+_0x5aa9d7+'\x20';
_0x2bd416=this[_0xfb9fe1++];
)if(0x1===_0x2bd416['nodeType']&&-0x1<('\x20'+_0x1388d3(_0x534191(_0x2bd416))+'\x20')['indexOf'](_0x5aa9d7))return!0x0;
return!0x1;

}
});
var _0x410bb7=/\r/g;
_0x454116['fn']['extend']({
'val':function(_0x37e95b){
var _0x1b1485,_0x346b64,_0x35ea70,_0x557242=this[0x0];
if(arguments['length'])return _0x35ea70=_0x454116['isFunction'](_0x37e95b),this['each'](function(_0x4ff3da){
var _0x46ff08;
0x1===this['nodeType']&&(_0x46ff08=_0x35ea70?_0x37e95b['call'](this,_0x4ff3da,_0x454116(this)['val']()):_0x37e95b,null==_0x46ff08?_0x46ff08='':'number'==typeof _0x46ff08?_0x46ff08+='':Array['isArray'](_0x46ff08)&&(_0x46ff08=_0x454116['map'](_0x46ff08,function(_0x473424){
return null==_0x473424?'':_0x473424+'';

})),_0x1b1485=_0x454116['valHooks'][this['type']]||_0x454116['valHooks'][this['nodeName']['toLowerCase']()],_0x1b1485&&'set'in _0x1b1485&&void 0x0!==_0x1b1485['set'](this,_0x46ff08,'value')||(this['value']=_0x46ff08));

});
if(_0x557242)return _0x1b1485=_0x454116['valHooks'][_0x557242['type']]||_0x454116['valHooks'][_0x557242['nodeName']['toLowerCase']()],_0x1b1485&&'get'in _0x1b1485&&void 0x0!==(_0x346b64=_0x1b1485['get'](_0x557242,'value'))?_0x346b64:(_0x346b64=_0x557242['value'],'string'==typeof _0x346b64?_0x346b64['replace'](_0x410bb7,''):null==_0x346b64?'':_0x346b64);

}
});
_0x454116['extend']({
'valHooks':{
'option':{
'get':function(_0x4d69af){
var _0x2f6e9c=_0x454116['find']['attr'](_0x4d69af,'value');
return null!=_0x2f6e9c?_0x2f6e9c:_0x1388d3(_0x454116['text'](_0x4d69af));

}
},'select':{
'get':function(_0x392db2){
var _0x2ffd5d,_0x20361a,_0x5e759a=_0x392db2['options'],_0x5bc649=_0x392db2['selectedIndex'],_0x21dcdf='select-one'===_0x392db2['type'],_0x323dfb=_0x21dcdf?null:[],_0x5b41dc=_0x21dcdf?_0x5bc649+0x1:_0x5e759a['length'];
for(_0x20361a=0x0>_0x5bc649?_0x5b41dc:_0x21dcdf?_0x5bc649:0x0;
_0x20361a<_0x5b41dc;
_0x20361a++)if(_0x2ffd5d=_0x5e759a[_0x20361a],(_0x2ffd5d['selected']||_0x20361a===_0x5bc649)&&!_0x2ffd5d['disabled']&&(!_0x2ffd5d['parentNode']['disabled']||!_0x18544c(_0x2ffd5d['parentNode'],'optgroup'))){
if(_0x392db2=_0x454116(_0x2ffd5d)['val'](),_0x21dcdf)return _0x392db2;
_0x323dfb['push'](_0x392db2);

}return _0x323dfb;

},'set':function(_0x1dffcd,_0x58d69b){
for(var _0x440164,_0x38c596,_0x1f9c57=_0x1dffcd['options'],_0x1ef5aa=_0x454116['makeArray'](_0x58d69b),_0x19cd92=_0x1f9c57['length'];
_0x19cd92--;
)_0x38c596=_0x1f9c57[_0x19cd92],(_0x38c596['selected']=-0x1<_0x454116['inArray'](_0x454116['valHooks']['option']['get'](_0x38c596),_0x1ef5aa))&&(_0x440164=!0x0);
return _0x440164||(_0x1dffcd['selectedIndex']=-0x1),_0x1ef5aa;

}
}
}
});
_0x454116['each'](['radio','checkbox'],function(){
_0x454116['valHooks'][this]={
'set':function(_0x2ad711,_0x7e682c){
if(Array['isArray'](_0x7e682c))return _0x2ad711['checked']=-0x1<_0x454116['inArray'](_0x454116(_0x2ad711)['val'](),_0x7e682c);

}
};
_0x47c8ee['checkOn']||(_0x454116['valHooks'][this]['get']=function(_0x23f436){
return null===_0x23f436['getAttribute']('value')?'on':_0x23f436['value'];

});

});
var _0x4a7d77=/^(?:focusinfocus|focusoutblur)$/;
_0x454116['extend'](_0x454116['event'],{
'trigger':function(_0x29efc1,_0x5bf579,_0x29792a,_0x4c5dff){
var _0x5e70a9,_0x3aa3b0,_0x274648,_0x5ecdf3,_0x383cce,_0x3d8880,_0x258a47,_0x56e875=[_0x29792a||_0x2cb5af],_0x40be6c=_0x3d1490['call'](_0x29efc1,'type')?_0x29efc1['type']:_0x29efc1;
_0x5e70a9=_0x3d1490['call'](_0x29efc1,'namespace')?_0x29efc1['namespace']['split']('.'):[];
if(_0x3aa3b0=_0x274648=_0x29792a=_0x29792a||_0x2cb5af,0x3!==_0x29792a['nodeType']&&0x8!==_0x29792a['nodeType']&&!_0x4a7d77['test'](_0x40be6c+_0x454116['event']['triggered'])&&(-0x1<_0x40be6c['indexOf']('.')&&(_0x5e70a9=_0x40be6c['split']('.'),_0x40be6c=_0x5e70a9['shift'](),_0x5e70a9['sort']()),_0x383cce=0x0>_0x40be6c['indexOf'](':')&&'on'+_0x40be6c,_0x29efc1=_0x29efc1[_0x454116['expando']]?_0x29efc1:new _0x454116['Event'](_0x40be6c,'object'==typeof _0x29efc1&&_0x29efc1),_0x29efc1['isTrigger']=_0x4c5dff?0x2:0x3,_0x29efc1['namespace']=_0x5e70a9['join']('.'),_0x29efc1['rnamespace']=_0x29efc1['namespace']?RegExp('(^|\x5c.)'+_0x5e70a9['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x29efc1['result']=void 0x0,_0x29efc1['target']||(_0x29efc1['target']=_0x29792a),_0x5bf579=null==_0x5bf579?[_0x29efc1]:_0x454116['makeArray'](_0x5bf579,[_0x29efc1]),_0x258a47=_0x454116['event']['special'][_0x40be6c]||{

},_0x4c5dff||!_0x258a47['trigger']||!0x1!==_0x258a47['trigger']['apply'](_0x29792a,_0x5bf579))){
if(!_0x4c5dff&&!_0x258a47['noBubble']&&!_0x454116['isWindow'](_0x29792a)){
_0x5ecdf3=_0x258a47['delegateType']||_0x40be6c;
for(_0x4a7d77['test'](_0x5ecdf3+_0x40be6c)||(_0x3aa3b0=_0x3aa3b0['parentNode']);
_0x3aa3b0;
_0x3aa3b0=_0x3aa3b0['parentNode'])_0x56e875['push'](_0x3aa3b0),_0x274648=_0x3aa3b0;
_0x274648===(_0x29792a['ownerDocument']||_0x2cb5af)&&_0x56e875['push'](_0x274648['defaultView']||_0x274648['parentWindow']||_0x3942cc);

}for(_0x5e70a9=0x0;
(_0x3aa3b0=_0x56e875[_0x5e70a9++])&&!_0x29efc1['isPropagationStopped']();
)_0x29efc1['type']=0x1<_0x5e70a9?_0x5ecdf3:_0x258a47['bindType']||_0x40be6c,(_0x3d8880=(_0x4aaeb4['get'](_0x3aa3b0,'events')||{

})[_0x29efc1['type']]&&_0x4aaeb4['get'](_0x3aa3b0,'handle'))&&_0x3d8880['apply'](_0x3aa3b0,_0x5bf579),(_0x3d8880=_0x383cce&&_0x3aa3b0[_0x383cce])&&_0x3d8880['apply']&&_0x3b1595(_0x3aa3b0)&&(_0x29efc1['result']=_0x3d8880['apply'](_0x3aa3b0,_0x5bf579),!0x1===_0x29efc1['result']&&_0x29efc1['preventDefault']());
return _0x29efc1['type']=_0x40be6c,_0x4c5dff||_0x29efc1['isDefaultPrevented']()||_0x258a47['_default']&&!0x1!==_0x258a47['_default']['apply'](_0x56e875['pop'](),_0x5bf579)||!_0x3b1595(_0x29792a)||_0x383cce&&_0x454116['isFunction'](_0x29792a[_0x40be6c])&&!_0x454116['isWindow'](_0x29792a)&&(_0x274648=_0x29792a[_0x383cce],_0x274648&&(_0x29792a[_0x383cce]=null),_0x454116['event']['triggered']=_0x40be6c,_0x29792a[_0x40be6c](),_0x454116['event']['triggered']=void 0x0,_0x274648&&(_0x29792a[_0x383cce]=_0x274648)),_0x29efc1['result'];

}
},'simulate':function(_0x2a72a2,_0x8f71a8,_0x14b8f0){
_0x2a72a2=_0x454116['extend'](new _0x454116['Event'](),_0x14b8f0,{
'type':_0x2a72a2,'isSimulated':!0x0
});
_0x454116['event']['trigger'](_0x2a72a2,null,_0x8f71a8);

}
});
_0x454116['fn']['extend']({
'trigger':function(_0x2d9562,_0x50ff55){
return this['each'](function(){
_0x454116['event']['trigger'](_0x2d9562,_0x50ff55,this);

});

},'triggerHandler':function(_0x19f55d,_0xdbf012){
var _0xf6b296=this[0x0];
if(_0xf6b296)return _0x454116['event']['trigger'](_0x19f55d,_0xdbf012,_0xf6b296,!0x0);

}
});
_0x454116['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x5c7e49,_0x49f8e6){
_0x454116['fn'][_0x49f8e6]=function(_0xc1a4b3,_0x38eb96){
return 0x0<arguments['length']?this['on'](_0x49f8e6,null,_0xc1a4b3,_0x38eb96):this['trigger'](_0x49f8e6);

};

});
_0x454116['fn']['extend']({
'hover':function(_0x164aeb,_0x545a60){
return this['mouseenter'](_0x164aeb)['mouseleave'](_0x545a60||_0x164aeb);

}
});
_0x47c8ee['focusin']='onfocusin'in _0x3942cc;
_0x47c8ee['focusin']||_0x454116['each']({
'focus':'focusin','blur':'focusout'
},function(_0x5d8a7e,_0x1203ec){
var _0x358205=function(_0x303ddc){
_0x454116['event']['simulate'](_0x1203ec,_0x303ddc['target'],_0x454116['event']['fix'](_0x303ddc));

};
_0x454116['event']['special'][_0x1203ec]={
'setup':function(){
var _0x491f4c=this['ownerDocument']||this,_0x4b9c9c=_0x4aaeb4['access'](_0x491f4c,_0x1203ec);
_0x4b9c9c||_0x491f4c['addEventListener'](_0x5d8a7e,_0x358205,!0x0);
_0x4aaeb4['access'](_0x491f4c,_0x1203ec,(_0x4b9c9c||0x0)+0x1);

},'teardown':function(){
var _0x31a1f9=this['ownerDocument']||this,_0x50a495=_0x4aaeb4['access'](_0x31a1f9,_0x1203ec)-0x1;
_0x50a495?_0x4aaeb4['access'](_0x31a1f9,_0x1203ec,_0x50a495):(_0x31a1f9['removeEventListener'](_0x5d8a7e,_0x358205,!0x0),_0x4aaeb4['remove'](_0x31a1f9,_0x1203ec));

}
};

});
var _0x11be59=_0x3942cc['location'],_0x15d6f6=_0x454116['now'](),_0x379794=/\?/;
_0x454116['parseXML']=function(_0x144d2b){
var _0x73c1d4;
if(!_0x144d2b||'string'!=typeof _0x144d2b)return null;
try{
_0x73c1d4=new _0x3942cc['DOMParser']()['parseFromString'](_0x144d2b,'text/xml');

}catch(_0x5922b6){
_0x73c1d4=void 0x0;

}return _0x73c1d4&&!_0x73c1d4['getElementsByTagName']('parsererror')['length']||_0x454116['error']('Invalid\x20XML:\x20'+_0x144d2b),_0x73c1d4;

};
var _0x1d37bc=/\[\]$/,_0x4ac7cc=/\r?\n/g,_0x461b07=/^(?:submit|button|image|reset|file)$/i,_0x480833=/^(?:input|select|textarea|keygen)/i;
_0x454116['param']=function(_0x24669e,_0x529a2b){
var _0x5c68b8,_0x1ce4e6=[],_0x1cb8d1=function(_0x35830a,_0x147b72){
var _0x4632b2=_0x454116['isFunction'](_0x147b72)?_0x147b72():_0x147b72;
_0x1ce4e6[_0x1ce4e6['length']]=encodeURIComponent(_0x35830a)+'='+encodeURIComponent(null==_0x4632b2?'':_0x4632b2);

};
if(Array['isArray'](_0x24669e)||_0x24669e['jquery']&&!_0x454116['isPlainObject'](_0x24669e))_0x454116['each'](_0x24669e,function(){
_0x1cb8d1(this['name'],this['value']);

});
else for(_0x5c68b8 in _0x24669e)_0x495aff(_0x5c68b8,_0x24669e[_0x5c68b8],_0x529a2b,_0x1cb8d1);
return _0x1ce4e6['join']('&');

};
_0x454116['fn']['extend']({
'serialize':function(){
return _0x454116['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x51a7e2=_0x454116['prop'](this,'elements');
return _0x51a7e2?_0x454116['makeArray'](_0x51a7e2):this;

})['filter'](function(){
var _0x2a1c89=this['type'];
return this['name']&&!_0x454116(this)['is'](':disabled')&&_0x480833['test'](this['nodeName'])&&!_0x461b07['test'](_0x2a1c89)&&(this['checked']||!_0x37889d['test'](_0x2a1c89));

})['map'](function(_0x95745c,_0x2a776d){
var _0x121480=_0x454116(this)['val']();
return null==_0x121480?null:Array['isArray'](_0x121480)?_0x454116['map'](_0x121480,function(_0x50889f){
return{
'name':_0x2a776d['name'],'value':_0x50889f['replace'](_0x4ac7cc,'\x0d\x0a')
};

}):{
'name':_0x2a776d['name'],'value':_0x121480['replace'](_0x4ac7cc,'\x0d\x0a')
};

})['get']();

}
});
var _0x347fa9=/%20/g,_0x3c32e5=/#.*$/,_0x3a4e1e=/([?&])_=[^&]*/,_0x56df0d=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x2cd930=/^(?:GET|HEAD)$/,_0x3da45d=/^\/\//,_0x594932={

},_0x48ff94={

},_0xe0b75c='*/'['concat']('*'),_0x2be971=_0x2cb5af['createElement']('a');
_0x2be971['href']=_0x11be59['href'];
_0x454116['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x11be59['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x11be59['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0xe0b75c,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x454116['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x5ea74f,_0x220505){
return _0x220505?_0x2e767a(_0x2e767a(_0x5ea74f,_0x454116['ajaxSettings']),_0x220505):_0x2e767a(_0x454116['ajaxSettings'],_0x5ea74f);

},'ajaxPrefilter':_0x196621(_0x594932),'ajaxTransport':_0x196621(_0x48ff94),'ajax':function(_0x437ad4,_0x30c114){
function _0x5b8ac7(_0x5eedd5,_0x532dd0,_0x5da4fc,_0x1b7b7c){
var _0x48039f,_0x4fb903,_0x4be570,_0x27a7bb,_0x72891d=_0x532dd0;
if(!_0xe2669a){
_0xe2669a=!0x0;
_0x270c69&&_0x3942cc['clearTimeout'](_0x270c69);
_0x2b135a=void 0x0;
_0x1b70a1=_0x1b7b7c||'';
_0x521e35['readyState']=0x0<_0x5eedd5?0x4:0x0;
_0x1b7b7c=0xc8<=_0x5eedd5&&0x12c>_0x5eedd5||0x130===_0x5eedd5;
if(_0x5da4fc){
_0x4be570=_0x403dce;
for(var _0x4e8942=_0x521e35,_0x1a9fc1,_0x1e034e,_0x23bbcc,_0x44d914,_0x4334db=_0x4be570['contents'],_0x5f5075=_0x4be570['dataTypes'];
'*'===_0x5f5075[0x0];
)_0x5f5075['shift'](),void 0x0===_0x1a9fc1&&(_0x1a9fc1=_0x4be570['mimeType']||_0x4e8942['getResponseHeader']('Content-Type'));
if(_0x1a9fc1)for(_0x1e034e in _0x4334db)if(_0x4334db[_0x1e034e]&&_0x4334db[_0x1e034e]['test'](_0x1a9fc1)){
_0x5f5075['unshift'](_0x1e034e);
break;

}if(_0x5f5075[0x0]in _0x5da4fc)_0x23bbcc=_0x5f5075[0x0];
else{
for(_0x1e034e in _0x5da4fc){
if(!_0x5f5075[0x0]||_0x4be570['converters'][_0x1e034e+'\x20'+_0x5f5075[0x0]]){
_0x23bbcc=_0x1e034e;
break;

}_0x44d914||(_0x44d914=_0x1e034e);

}_0x23bbcc=_0x23bbcc||_0x44d914;

}_0x4be570=_0x5da4fc=_0x23bbcc?(_0x23bbcc!==_0x5f5075[0x0]&&_0x5f5075['unshift'](_0x23bbcc),_0x5da4fc[_0x23bbcc]):void 0x0;

}var _0x1b0430;
_0x47f0e4:{
_0x5da4fc=_0x403dce;
_0x1a9fc1=_0x4be570;
_0x1e034e=_0x521e35;
_0x23bbcc=_0x1b7b7c;
var _0x128e4f,_0x1469af,_0x320e38;
_0x4be570={

};
_0x4e8942=_0x5da4fc['dataTypes']['slice']();
if(_0x4e8942[0x1])for(_0x128e4f in _0x5da4fc['converters'])_0x4be570[_0x128e4f['toLowerCase']()]=_0x5da4fc['converters'][_0x128e4f];
for(_0x44d914=_0x4e8942['shift']();
_0x44d914;
)if(_0x5da4fc['responseFields'][_0x44d914]&&(_0x1e034e[_0x5da4fc['responseFields'][_0x44d914]]=_0x1a9fc1),!_0x320e38&&_0x23bbcc&&_0x5da4fc['dataFilter']&&(_0x1a9fc1=_0x5da4fc['dataFilter'](_0x1a9fc1,_0x5da4fc['dataType'])),_0x320e38=_0x44d914,_0x44d914=_0x4e8942['shift']())if('*'===_0x44d914)_0x44d914=_0x320e38;
else if('*'!==_0x320e38&&_0x320e38!==_0x44d914){
if(_0x128e4f=_0x4be570[_0x320e38+'\x20'+_0x44d914]||_0x4be570['*\x20'+_0x44d914],!_0x128e4f)for(_0x1b0430 in _0x4be570)if(_0x1469af=_0x1b0430['split']('\x20'),_0x1469af[0x1]===_0x44d914&&(_0x128e4f=_0x4be570[_0x320e38+'\x20'+_0x1469af[0x0]]||_0x4be570['*\x20'+_0x1469af[0x0]])){
!0x0===_0x128e4f?_0x128e4f=_0x4be570[_0x1b0430]:!0x0!==_0x4be570[_0x1b0430]&&(_0x44d914=_0x1469af[0x0],_0x4e8942['unshift'](_0x1469af[0x1]));
break;

}if(!0x0!==_0x128e4f)if(_0x128e4f&&_0x5da4fc['throws'])_0x1a9fc1=_0x128e4f(_0x1a9fc1);
else try{
_0x1a9fc1=_0x128e4f(_0x1a9fc1);

}catch(_0x5b2a93){
_0x1b0430={
'state':'parsererror','error':_0x128e4f?_0x5b2a93:'No\x20conversion\x20from\x20'+_0x320e38+'\x20to\x20'+_0x44d914
};
break _0x47f0e4;

}
}_0x1b0430={
'state':'success','data':_0x1a9fc1
};

}_0x4be570=_0x1b0430;
_0x1b7b7c?(_0x403dce['ifModified']&&(_0x27a7bb=_0x521e35['getResponseHeader']('Last-Modified'),_0x27a7bb&&(_0x454116['lastModified'][_0x530e63]=_0x27a7bb),_0x27a7bb=_0x521e35['getResponseHeader']('etag'),_0x27a7bb&&(_0x454116['etag'][_0x530e63]=_0x27a7bb)),0xcc===_0x5eedd5||'HEAD'===_0x403dce['type']?_0x72891d='nocontent':0x130===_0x5eedd5?_0x72891d='notmodified':(_0x72891d=_0x4be570['state'],_0x48039f=_0x4be570['data'],_0x4fb903=_0x4be570['error'],_0x1b7b7c=!_0x4fb903)):(_0x4fb903=_0x72891d,!_0x5eedd5&&_0x72891d||(_0x72891d='error',0x0>_0x5eedd5&&(_0x5eedd5=0x0)));
_0x521e35['status']=_0x5eedd5;
_0x521e35['statusText']=(_0x532dd0||_0x72891d)+'';
_0x1b7b7c?_0x48a52a['resolveWith'](_0x597ebd,[_0x48039f,_0x72891d,_0x521e35]):_0x48a52a['rejectWith'](_0x597ebd,[_0x521e35,_0x72891d,_0x4fb903]);
_0x521e35['statusCode'](_0x22b6ad);
_0x22b6ad=void 0x0;
_0x100530&&_0x29afd1['trigger'](_0x1b7b7c?'ajaxSuccess':'ajaxError',[_0x521e35,_0x403dce,_0x1b7b7c?_0x48039f:_0x4fb903]);
_0x40ce4b['fireWith'](_0x597ebd,[_0x521e35,_0x72891d]);
_0x100530&&(_0x29afd1['trigger']('ajaxComplete',[_0x521e35,_0x403dce]),--_0x454116['active']||_0x454116['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x437ad4&&(_0x30c114=_0x437ad4,_0x437ad4=void 0x0);
_0x30c114=_0x30c114||{

};
var _0x2b135a,_0x530e63,_0x1b70a1,_0x5608bd,_0x270c69,_0x57009c,_0xe2669a,_0x100530,_0x285a70,_0x1d78e6,_0x403dce=_0x454116['ajaxSetup']({

},_0x30c114),_0x597ebd=_0x403dce['context']||_0x403dce,_0x29afd1=_0x403dce['context']&&(_0x597ebd['nodeType']||_0x597ebd['jquery'])?_0x454116(_0x597ebd):_0x454116['event'],_0x48a52a=_0x454116['Deferred'](),_0x40ce4b=_0x454116['Callbacks']('once\x20memory'),_0x22b6ad=_0x403dce['statusCode']||{

},_0x24d921={

},_0x18f10a={

},_0x30c8ba='canceled',_0x521e35={
'readyState':0x0,'getResponseHeader':function(_0x4b2adf){
var _0x14882e;
if(_0xe2669a){
if(!_0x5608bd)for(_0x5608bd={

};
_0x14882e=_0x56df0d['exec'](_0x1b70a1);
)_0x5608bd[_0x14882e[0x1]['toLowerCase']()]=_0x14882e[0x2];
_0x14882e=_0x5608bd[_0x4b2adf['toLowerCase']()];

}return null==_0x14882e?null:_0x14882e;

},'getAllResponseHeaders':function(){
return _0xe2669a?_0x1b70a1:null;

},'setRequestHeader':function(_0x3c6468,_0x48ac98){
return null==_0xe2669a&&(_0x3c6468=_0x18f10a[_0x3c6468['toLowerCase']()]=_0x18f10a[_0x3c6468['toLowerCase']()]||_0x3c6468,_0x24d921[_0x3c6468]=_0x48ac98),this;

},'overrideMimeType':function(_0x4ee0fc){
return null==_0xe2669a&&(_0x403dce['mimeType']=_0x4ee0fc),this;

},'statusCode':function(_0x1ffda6){
var _0x3bf87d;
if(_0x1ffda6)if(_0xe2669a)_0x521e35['always'](_0x1ffda6[_0x521e35['status']]);
else for(_0x3bf87d in _0x1ffda6)_0x22b6ad[_0x3bf87d]=[_0x22b6ad[_0x3bf87d],_0x1ffda6[_0x3bf87d]];
return this;

},'abort':function(_0x521f23){
_0x521f23=_0x521f23||_0x30c8ba;
return _0x2b135a&&_0x2b135a['abort'](_0x521f23),_0x5b8ac7(0x0,_0x521f23),this;

}
};
if(_0x48a52a['promise'](_0x521e35),_0x403dce['url']=((_0x437ad4||_0x403dce['url']||_0x11be59['href'])+'')['replace'](_0x3da45d,_0x11be59['protocol']+'//'),_0x403dce['type']=_0x30c114['method']||_0x30c114['type']||_0x403dce['method']||_0x403dce['type'],_0x403dce['dataTypes']=(_0x403dce['dataType']||'*')['toLowerCase']()['match'](_0x86e365)||[''],null==_0x403dce['crossDomain']){
_0x57009c=_0x2cb5af['createElement']('a');
try{
_0x57009c['href']=_0x403dce['url'],_0x57009c['href']=_0x57009c['href'],_0x403dce['crossDomain']=_0x2be971['protocol']+'//'+_0x2be971['host']!=_0x57009c['protocol']+'//'+_0x57009c['host'];

}catch(_0x345c41){
_0x403dce['crossDomain']=!0x0;

}
}if(_0x403dce['data']&&_0x403dce['processData']&&'string'!=typeof _0x403dce['data']&&(_0x403dce['data']=_0x454116['param'](_0x403dce['data'],_0x403dce['traditional'])),_0x5284d8(_0x594932,_0x403dce,_0x30c114,_0x521e35),_0xe2669a)return _0x521e35;
(_0x100530=_0x454116['event']&&_0x403dce['global'])&&0x0===_0x454116['active']++&&_0x454116['event']['trigger']('ajaxStart');
_0x403dce['type']=_0x403dce['type']['toUpperCase']();
_0x403dce['hasContent']=!_0x2cd930['test'](_0x403dce['type']);
_0x530e63=_0x403dce['url']['replace'](_0x3c32e5,'');
_0x403dce['hasContent']?_0x403dce['data']&&_0x403dce['processData']&&0x0===(_0x403dce['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x403dce['data']=_0x403dce['data']['replace'](_0x347fa9,'+')):(_0x1d78e6=_0x403dce['url']['slice'](_0x530e63['length']),_0x403dce['data']&&(_0x530e63+=(_0x379794['test'](_0x530e63)?'&':'?')+_0x403dce['data'],delete _0x403dce['data']),!0x1===_0x403dce['cache']&&(_0x530e63=_0x530e63['replace'](_0x3a4e1e,'$1'),_0x1d78e6=(_0x379794['test'](_0x530e63)?'&':'?')+'_='+_0x15d6f6++ +_0x1d78e6),_0x403dce['url']=_0x530e63+_0x1d78e6);
_0x403dce['ifModified']&&(_0x454116['lastModified'][_0x530e63]&&_0x521e35['setRequestHeader']('If-Modified-Since',_0x454116['lastModified'][_0x530e63]),_0x454116['etag'][_0x530e63]&&_0x521e35['setRequestHeader']('If-None-Match',_0x454116['etag'][_0x530e63]));
(_0x403dce['data']&&_0x403dce['hasContent']&&!0x1!==_0x403dce['contentType']||_0x30c114['contentType'])&&_0x521e35['setRequestHeader']('Content-Type',_0x403dce['contentType']);
_0x521e35['setRequestHeader']('Accept',_0x403dce['dataTypes'][0x0]&&_0x403dce['accepts'][_0x403dce['dataTypes'][0x0]]?_0x403dce['accepts'][_0x403dce['dataTypes'][0x0]]+('*'!==_0x403dce['dataTypes'][0x0]?',\x20'+_0xe0b75c+';
\x20q=0.01':''):_0x403dce['accepts']['*']);
for(_0x285a70 in _0x403dce['headers'])_0x521e35['setRequestHeader'](_0x285a70,_0x403dce['headers'][_0x285a70]);
if(_0x403dce['beforeSend']&&(!0x1===_0x403dce['beforeSend']['call'](_0x597ebd,_0x521e35,_0x403dce)||_0xe2669a))return _0x521e35['abort']();
if(_0x30c8ba='abort',_0x40ce4b['add'](_0x403dce['complete']),_0x521e35['done'](_0x403dce['success']),_0x521e35['fail'](_0x403dce['error']),_0x2b135a=_0x5284d8(_0x48ff94,_0x403dce,_0x30c114,_0x521e35)){
if(_0x521e35['readyState']=0x1,_0x100530&&_0x29afd1['trigger']('ajaxSend',[_0x521e35,_0x403dce]),_0xe2669a)return _0x521e35;
_0x403dce['async']&&0x0<_0x403dce['timeout']&&(_0x270c69=_0x3942cc['setTimeout'](function(){
_0x521e35['abort']('timeout');

},_0x403dce['timeout']));
try{
_0xe2669a=!0x1,_0x2b135a['send'](_0x24d921,_0x5b8ac7);

}catch(_0x483618){
if(_0xe2669a)throw _0x483618;
_0x5b8ac7(-0x1,_0x483618);

}
}else _0x5b8ac7(-0x1,'No\x20Transport');
return _0x521e35;

},'getJSON':function(_0x47952b,_0x2e6942,_0x3dbeaa){
return _0x454116['get'](_0x47952b,_0x2e6942,_0x3dbeaa,'json');

},'getScript':function(_0x554ceb,_0x57f6aa){
return _0x454116['get'](_0x554ceb,void 0x0,_0x57f6aa,'script');

}
});
_0x454116['each'](['get','post'],function(_0x1eec4c,_0x2abbe0){
_0x454116[_0x2abbe0]=function(_0xa88459,_0x5d31fc,_0xb3e65a,_0x4bd1c0){
return _0x454116['isFunction'](_0x5d31fc)&&(_0x4bd1c0=_0x4bd1c0||_0xb3e65a,_0xb3e65a=_0x5d31fc,_0x5d31fc=void 0x0),_0x454116['ajax'](_0x454116['extend']({
'url':_0xa88459,'type':_0x2abbe0,'dataType':_0x4bd1c0,'data':_0x5d31fc,'success':_0xb3e65a
},_0x454116['isPlainObject'](_0xa88459)&&_0xa88459));

};

});
_0x454116['_evalUrl']=function(_0x322663){
return _0x454116['ajax']({
'url':_0x322663,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x454116['fn']['extend']({
'wrapAll':function(_0x1c6a85){
var _0x5d8f11;
return this[0x0]&&(_0x454116['isFunction'](_0x1c6a85)&&(_0x1c6a85=_0x1c6a85['call'](this[0x0])),_0x5d8f11=_0x454116(_0x1c6a85,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x5d8f11['insertBefore'](this[0x0]),_0x5d8f11['map'](function(){
for(var _0x46f20a=this;
_0x46f20a['firstElementChild'];
)_0x46f20a=_0x46f20a['firstElementChild'];
return _0x46f20a;

})['append'](this)),this;

},'wrapInner':function(_0x23ac00){
return _0x454116['isFunction'](_0x23ac00)?this['each'](function(_0x2138aa){
_0x454116(this)['wrapInner'](_0x23ac00['call'](this,_0x2138aa));

}):this['each'](function(){
var _0x2074ee=_0x454116(this),_0x2ef825=_0x2074ee['contents']();
_0x2ef825['length']?_0x2ef825['wrapAll'](_0x23ac00):_0x2074ee['append'](_0x23ac00);

});

},'wrap':function(_0x3ab844){
var _0x9ddf71=_0x454116['isFunction'](_0x3ab844);
return this['each'](function(_0x199f73){
_0x454116(this)['wrapAll'](_0x9ddf71?_0x3ab844['call'](this,_0x199f73):_0x3ab844);

});

},'unwrap':function(_0x458e0f){
return this['parent'](_0x458e0f)['not']('body')['each'](function(){
_0x454116(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x454116['expr']['pseudos']['hidden']=function(_0x5dba95){
return!_0x454116['expr']['pseudos']['visible'](_0x5dba95);

};
_0x454116['expr']['pseudos']['visible']=function(_0x32775a){
return!(!_0x32775a['offsetWidth']&&!_0x32775a['offsetHeight']&&!_0x32775a['getClientRects']()['length']);

};
_0x454116['ajaxSettings']['xhr']=function(){
try{
return new _0x3942cc['XMLHttpRequest']();

}catch(_0x398d3e){

}
};
var _0x41546e={
'0':0xc8,1223:0xcc
},_0x31eb35=_0x454116['ajaxSettings']['xhr']();
_0x47c8ee['cors']=!!_0x31eb35&&'withCredentials'in _0x31eb35;
_0x47c8ee['ajax']=_0x31eb35=!!_0x31eb35;
_0x454116['ajaxTransport'](function(_0x5b6a37){
var _0x43cbc1,_0x288b01;
if(_0x47c8ee['cors']||_0x31eb35&&!_0x5b6a37['crossDomain'])return{
'send':function(_0x17a188,_0x86498){
var _0x1697a0,_0x2642f7=_0x5b6a37['xhr']();
if(_0x2642f7['open'](_0x5b6a37['type'],_0x5b6a37['url'],_0x5b6a37['async'],_0x5b6a37['username'],_0x5b6a37['password']),_0x5b6a37['xhrFields'])for(_0x1697a0 in _0x5b6a37['xhrFields'])_0x2642f7[_0x1697a0]=_0x5b6a37['xhrFields'][_0x1697a0];
_0x5b6a37['mimeType']&&_0x2642f7['overrideMimeType']&&_0x2642f7['overrideMimeType'](_0x5b6a37['mimeType']);
_0x5b6a37['crossDomain']||_0x17a188['X-Requested-With']||(_0x17a188['X-Requested-With']='XMLHttpRequest');
for(_0x1697a0 in _0x17a188)_0x2642f7['setRequestHeader'](_0x1697a0,_0x17a188[_0x1697a0]);
_0x43cbc1=function(_0x36fc5b){
return function(){
_0x43cbc1&&(_0x43cbc1=_0x288b01=_0x2642f7['onload']=_0x2642f7['onerror']=_0x2642f7['onabort']=_0x2642f7['onreadystatechange']=null,'abort'===_0x36fc5b?_0x2642f7['abort']():'error'===_0x36fc5b?'number'!=typeof _0x2642f7['status']?_0x86498(0x0,'error'):_0x86498(_0x2642f7['status'],_0x2642f7['statusText']):_0x86498(_0x41546e[_0x2642f7['status']]||_0x2642f7['status'],_0x2642f7['statusText'],'text'!==(_0x2642f7['responseType']||'text')||'string'!=typeof _0x2642f7['responseText']?{
'binary':_0x2642f7['response']
}:{
'text':_0x2642f7['responseText']
},_0x2642f7['getAllResponseHeaders']()));

};

};
_0x2642f7['onload']=_0x43cbc1();
_0x288b01=_0x2642f7['onerror']=_0x43cbc1('error');
void 0x0!==_0x2642f7['onabort']?_0x2642f7['onabort']=_0x288b01:_0x2642f7['onreadystatechange']=function(){
0x4===_0x2642f7['readyState']&&_0x3942cc['setTimeout'](function(){
_0x43cbc1&&_0x288b01();

});

};
_0x43cbc1=_0x43cbc1('abort');
try{
_0x2642f7['send'](_0x5b6a37['hasContent']&&_0x5b6a37['data']||null);

}catch(_0x179a24){
if(_0x43cbc1)throw _0x179a24;

}
},'abort':function(){
_0x43cbc1&&_0x43cbc1();

}
};

});
_0x454116['ajaxPrefilter'](function(_0x535b30){
_0x535b30['crossDomain']&&(_0x535b30['contents']['script']=!0x1);

});
_0x454116['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x340118){
return _0x454116['globalEval'](_0x340118),_0x340118;

}
}
});
_0x454116['ajaxPrefilter']('script',function(_0x38dc94){
void 0x0===_0x38dc94['cache']&&(_0x38dc94['cache']=!0x1);
_0x38dc94['crossDomain']&&(_0x38dc94['type']='GET');

});
_0x454116['ajaxTransport']('script',function(_0x473bbd){
if(_0x473bbd['crossDomain']){
var _0x10d488,_0x49efa7;
return{
'send':function(_0x647cc3,_0x2c04ad){
_0x10d488=_0x454116('<script>')['prop']({
'charset':_0x473bbd['scriptCharset'],'src':_0x473bbd['url']
})['on']('load\x20error',_0x49efa7=function(_0xd86983){
_0x10d488['remove']();
_0x49efa7=null;
_0xd86983&&_0x2c04ad('error'===_0xd86983['type']?0x194:0xc8,_0xd86983['type']);

});
_0x2cb5af['head']['appendChild'](_0x10d488[0x0]);

},'abort':function(){
_0x49efa7&&_0x49efa7();

}
};

}
});
var _0x14aa92=[],_0x209222=/(=)\?(?=&|$)|\?\?/;
_0x454116['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x4437fc=_0x14aa92['pop']()||_0x454116['expando']+'_'+_0x15d6f6++;
return this[_0x4437fc]=!0x0,_0x4437fc;

}
});
_0x454116['ajaxPrefilter']('json\x20jsonp',function(_0x1f11d8,_0x18c129,_0x5dd5d0){
var _0x3e291b,_0x56f7a0,_0x9b8a6a,_0x47caad=!0x1!==_0x1f11d8['jsonp']&&(_0x209222['test'](_0x1f11d8['url'])?'url':'string'==typeof _0x1f11d8['data']&&0x0===(_0x1f11d8['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x209222['test'](_0x1f11d8['data'])&&'data');
if(_0x47caad||'jsonp'===_0x1f11d8['dataTypes'][0x0])return _0x3e291b=_0x1f11d8['jsonpCallback']=_0x454116['isFunction'](_0x1f11d8['jsonpCallback'])?_0x1f11d8['jsonpCallback']():_0x1f11d8['jsonpCallback'],_0x47caad?_0x1f11d8[_0x47caad]=_0x1f11d8[_0x47caad]['replace'](_0x209222,'$1'+_0x3e291b):!0x1!==_0x1f11d8['jsonp']&&(_0x1f11d8['url']+=(_0x379794['test'](_0x1f11d8['url'])?'&':'?')+_0x1f11d8['jsonp']+'='+_0x3e291b),_0x1f11d8['converters']['script\x20json']=function(){
return _0x9b8a6a||_0x454116['error'](_0x3e291b+'\x20was\x20not\x20called'),_0x9b8a6a[0x0];

},_0x1f11d8['dataTypes'][0x0]='json',_0x56f7a0=_0x3942cc[_0x3e291b],_0x3942cc[_0x3e291b]=function(){
_0x9b8a6a=arguments;

},_0x5dd5d0['always'](function(){
void 0x0===_0x56f7a0?_0x454116(_0x3942cc)['removeProp'](_0x3e291b):_0x3942cc[_0x3e291b]=_0x56f7a0;
_0x1f11d8[_0x3e291b]&&(_0x1f11d8['jsonpCallback']=_0x18c129['jsonpCallback'],_0x14aa92['push'](_0x3e291b));
_0x9b8a6a&&_0x454116['isFunction'](_0x56f7a0)&&_0x56f7a0(_0x9b8a6a[0x0]);
_0x9b8a6a=_0x56f7a0=void 0x0;

}),'script';

});
var _0x4fb5f0=_0x47c8ee,_0x46f2f0,_0x43cad3=_0x2cb5af['implementation']['createHTMLDocument']('')['body'];
_0x46f2f0=(_0x43cad3['innerHTML']='<form></form><form></form>',0x2===_0x43cad3['childNodes']['length']);
_0x4fb5f0['createHTMLDocument']=_0x46f2f0;
_0x454116['parseHTML']=function(_0x3746af,_0x2bc019,_0x4102aa){
if('string'!=typeof _0x3746af)return[];
'boolean'==typeof _0x2bc019&&(_0x4102aa=_0x2bc019,_0x2bc019=!0x1);
var _0x59c49a,_0x4483c3,_0x19cd86;
return _0x2bc019||(_0x47c8ee['createHTMLDocument']?(_0x2bc019=_0x2cb5af['implementation']['createHTMLDocument'](''),_0x59c49a=_0x2bc019['createElement']('base'),_0x59c49a['href']=_0x2cb5af['location']['href'],_0x2bc019['head']['appendChild'](_0x59c49a)):_0x2bc019=_0x2cb5af),_0x4483c3=_0x940083['exec'](_0x3746af),_0x19cd86=!_0x4102aa&&[],_0x4483c3?[_0x2bc019['createElement'](_0x4483c3[0x1])]:(_0x4483c3=_0x594bb7([_0x3746af],_0x2bc019,_0x19cd86),_0x19cd86&&_0x19cd86['length']&&_0x454116(_0x19cd86)['remove'](),_0x454116['merge']([],_0x4483c3['childNodes']));

};
_0x454116['fn']['load']=function(_0x4c863d,_0x48111a,_0x2020e3){
var _0x4109e0,_0x1c1afa,_0x3db2d1,_0x1e7d22=this,_0x4ae564=_0x4c863d['indexOf']('\x20');
return-0x1<_0x4ae564&&(_0x4109e0=_0x1388d3(_0x4c863d['slice'](_0x4ae564)),_0x4c863d=_0x4c863d['slice'](0x0,_0x4ae564)),_0x454116['isFunction'](_0x48111a)?(_0x2020e3=_0x48111a,_0x48111a=void 0x0):_0x48111a&&'object'==typeof _0x48111a&&(_0x1c1afa='POST'),0x0<_0x1e7d22['length']&&_0x454116['ajax']({
'url':_0x4c863d,'type':_0x1c1afa||'GET','dataType':'html','data':_0x48111a
})['done'](function(_0x58767b){
_0x3db2d1=arguments;
_0x1e7d22['html'](_0x4109e0?_0x454116('<div>')['append'](_0x454116['parseHTML'](_0x58767b))['find'](_0x4109e0):_0x58767b);

})['always'](_0x2020e3&&function(_0x585b96,_0x4351e3){
_0x1e7d22['each'](function(){
_0x2020e3['apply'](this,_0x3db2d1||[_0x585b96['responseText'],_0x4351e3,_0x585b96]);

});

}),this;

};
_0x454116['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x272787,_0x1c03fe){
_0x454116['fn'][_0x1c03fe]=function(_0x9804e3){
return this['on'](_0x1c03fe,_0x9804e3);

};

});
_0x454116['expr']['pseudos']['animated']=function(_0x18ebde){
return _0x454116['grep'](_0x454116['timers'],function(_0x3187c9){
return _0x18ebde===_0x3187c9['elem'];

})['length'];

};
_0x454116['offset']={
'setOffset':function(_0x31c529,_0x3aee7c,_0x254841){
var _0x59c507,_0x406ac2,_0x391c77,_0x5da35d,_0x2403a8,_0x19668e,_0x308ff5=_0x454116['css'](_0x31c529,'position'),_0x932454=_0x454116(_0x31c529),_0x2b2de2={

};
'static'===_0x308ff5&&(_0x31c529['style']['position']='relative');
_0x2403a8=_0x932454['offset']();
_0x391c77=_0x454116['css'](_0x31c529,'top');
_0x19668e=_0x454116['css'](_0x31c529,'left');
('absolute'===_0x308ff5||'fixed'===_0x308ff5)&&-0x1<(_0x391c77+_0x19668e)['indexOf']('auto')?(_0x59c507=_0x932454['position'](),_0x5da35d=_0x59c507['top'],_0x406ac2=_0x59c507['left']):(_0x5da35d=parseFloat(_0x391c77)||0x0,_0x406ac2=parseFloat(_0x19668e)||0x0);
_0x454116['isFunction'](_0x3aee7c)&&(_0x3aee7c=_0x3aee7c['call'](_0x31c529,_0x254841,_0x454116['extend']({

},_0x2403a8)));
null!=_0x3aee7c['top']&&(_0x2b2de2['top']=_0x3aee7c['top']-_0x2403a8['top']+_0x5da35d);
null!=_0x3aee7c['left']&&(_0x2b2de2['left']=_0x3aee7c['left']-_0x2403a8['left']+_0x406ac2);
'using'in _0x3aee7c?_0x3aee7c['using']['call'](_0x31c529,_0x2b2de2):_0x932454['css'](_0x2b2de2);

}
};
_0x454116['fn']['extend']({
'offset':function(_0x4334f7){
if(arguments['length'])return void 0x0===_0x4334f7?this:this['each'](function(_0x3a8919){
_0x454116['offset']['setOffset'](this,_0x4334f7,_0x3a8919);

});
var _0x397121,_0x332ed3,_0xf3698c,_0x265892,_0x3021f6=this[0x0];
if(_0x3021f6)return _0x3021f6['getClientRects']()['length']?(_0xf3698c=_0x3021f6['getBoundingClientRect'](),_0x397121=_0x3021f6['ownerDocument'],_0x332ed3=_0x397121['documentElement'],_0x265892=_0x397121['defaultView'],{
'top':_0xf3698c['top']+_0x265892['pageYOffset']-_0x332ed3['clientTop'],'left':_0xf3698c['left']+_0x265892['pageXOffset']-_0x332ed3['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x26abe2,_0x3e0da4,_0x1dcc96=this[0x0],_0x79ce6={
'top':0x0,'left':0x0
};
return'fixed'===_0x454116['css'](_0x1dcc96,'position')?_0x3e0da4=_0x1dcc96['getBoundingClientRect']():(_0x26abe2=this['offsetParent'](),_0x3e0da4=this['offset'](),_0x18544c(_0x26abe2[0x0],'html')||(_0x79ce6=_0x26abe2['offset']()),_0x79ce6={
'top':_0x79ce6['top']+_0x454116['css'](_0x26abe2[0x0],'borderTopWidth',!0x0),'left':_0x79ce6['left']+_0x454116['css'](_0x26abe2[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x3e0da4['top']-_0x79ce6['top']-_0x454116['css'](_0x1dcc96,'marginTop',!0x0),'left':_0x3e0da4['left']-_0x79ce6['left']-_0x454116['css'](_0x1dcc96,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x145d12=this['offsetParent'];
_0x145d12&&'static'===_0x454116['css'](_0x145d12,'position');
)_0x145d12=_0x145d12['offsetParent'];
return _0x145d12||_0x4fcdad;

});

}
});
_0x454116['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x194639,_0x2bbaaf){
var _0x9ddb1b='pageYOffset'===_0x2bbaaf;
_0x454116['fn'][_0x194639]=function(_0x18268b){
return _0x4fe5bd(this,function(_0x24a14a,_0x16fa03,_0x5dc9e7){
var _0x13a8d7;
return _0x454116['isWindow'](_0x24a14a)?_0x13a8d7=_0x24a14a:0x9===_0x24a14a['nodeType']&&(_0x13a8d7=_0x24a14a['defaultView']),void 0x0===_0x5dc9e7?_0x13a8d7?_0x13a8d7[_0x2bbaaf]:_0x24a14a[_0x16fa03]:void(_0x13a8d7?_0x13a8d7['scrollTo'](_0x9ddb1b?_0x13a8d7['pageXOffset']:_0x5dc9e7,_0x9ddb1b?_0x5dc9e7:_0x13a8d7['pageYOffset']):_0x24a14a[_0x16fa03]=_0x5dc9e7);

},_0x194639,_0x18268b,arguments['length']);

};

});
_0x454116['each'](['top','left'],function(_0x4b6cc1,_0x4c2320){
_0x454116['cssHooks'][_0x4c2320]=_0x195a24(_0x47c8ee['pixelPosition'],function(_0x5a833d,_0x4ab226){
if(_0x4ab226)return _0x4ab226=_0x1b5de1(_0x5a833d,_0x4c2320),_0x9ce242['test'](_0x4ab226)?_0x454116(_0x5a833d)['position']()[_0x4c2320]+'px':_0x4ab226;

});

});
_0x454116['each']({
'Height':'height','Width':'width'
},function(_0x7f31f0,_0x29b820){
_0x454116['each']({
'padding':'inner'+_0x7f31f0,'content':_0x29b820,'':'outer'+_0x7f31f0
},function(_0xddd09b,_0x5557cd){
_0x454116['fn'][_0x5557cd]=function(_0x12abec,_0x7bc9d3){
var _0x1296cb=arguments['length']&&(_0xddd09b||'boolean'!=typeof _0x12abec),_0x1ff557=_0xddd09b||(!0x0===_0x12abec||!0x0===_0x7bc9d3?'margin':'border');
return _0x4fe5bd(this,function(_0x29729d,_0x22904e,_0x2f31c5){
var _0xc8ce98;
return _0x454116['isWindow'](_0x29729d)?0x0===_0x5557cd['indexOf']('outer')?_0x29729d['inner'+_0x7f31f0]:_0x29729d['document']['documentElement']['client'+_0x7f31f0]:0x9===_0x29729d['nodeType']?(_0xc8ce98=_0x29729d['documentElement'],Math['max'](_0x29729d['body']['scroll'+_0x7f31f0],_0xc8ce98['scroll'+_0x7f31f0],_0x29729d['body']['offset'+_0x7f31f0],_0xc8ce98['offset'+_0x7f31f0],_0xc8ce98['client'+_0x7f31f0])):void 0x0===_0x2f31c5?_0x454116['css'](_0x29729d,_0x22904e,_0x1ff557):_0x454116['style'](_0x29729d,_0x22904e,_0x2f31c5,_0x1ff557);

},_0x29b820,_0x1296cb?_0x12abec:void 0x0,_0x1296cb);

};

});

});
_0x454116['fn']['extend']({
'bind':function(_0x463f13,_0x4b64df,_0x4da6d6){
return this['on'](_0x463f13,null,_0x4b64df,_0x4da6d6);

},'unbind':function(_0x5a2e9c,_0x31bd51){
return this['off'](_0x5a2e9c,null,_0x31bd51);

},'delegate':function(_0x57bcea,_0xda5367,_0x28c0f7,_0x79348e){
return this['on'](_0xda5367,_0x57bcea,_0x28c0f7,_0x79348e);

},'undelegate':function(_0x3981ce,_0x51854c,_0x19866e){
return 0x1===arguments['length']?this['off'](_0x3981ce,'**'):this['off'](_0x51854c,_0x3981ce||'**',_0x19866e);

}
});
_0x454116['holdReady']=function(_0x1fcbd6){
_0x1fcbd6?_0x454116['readyWait']++:_0x454116['ready'](!0x0);

};
_0x454116['isArray']=Array['isArray'];
_0x454116['parseJSON']=JSON['parse'];
_0x454116['nodeName']=_0x18544c;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x454116;

});
var _0x165446=_0x3942cc['jQuery'],_0x56ee43=_0x3942cc['$'];
return _0x454116['noConflict']=function(_0x17ac7f){
return _0x3942cc['$']===_0x454116&&(_0x3942cc['$']=_0x56ee43),_0x17ac7f&&_0x3942cc['jQuery']===_0x454116&&(_0x3942cc['jQuery']=_0x165446),_0x454116;

},_0x40c471||(_0x3942cc['jQuery']=_0x3942cc['$']=_0x454116),_0x454116;

});
function getInternetExplorerVersion(){
var _0x24a653=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x24a653=parseFloat(RegExp['$1']));
return _0x24a653;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x277e86){
for(var _0x1ea305=window['location']['search']['substring'](0x1)['split']('&'),_0x295114=0x0;
_0x295114<_0x1ea305['length'];
_0x295114++){
var _0x13ac99=_0x1ea305[_0x295114]['match'](/([^=]+?)=(.+)/);
if(_0x13ac99&&decodeURIComponent(_0x13ac99[0x1])==_0x277e86)return decodeURIComponent(_0x13ac99[0x2]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x2a75ef,_0x483b74){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x483b74||null;
this['settings']={

};
for(var _0x35e351 in this['defaults'])this['settings'][_0x35e351]=this['defaults'][_0x35e351];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2a75ef))for(var _0x71e1e0 in _0x2a75ef)this['settings'][_0x71e1e0]=_0x2a75ef[_0x71e1e0];
'[object\x20Function]'===Object['prototype']['toString']['call'](jukebox['Manager'])&&(jukebox['Manager']=new jukebox['Manager']());
this['resource']=this['isPlaying']=null;
this['resource']='[object\x20Object]'===Object['prototype']['toString']['call'](jukebox['Manager'])?jukebox['Manager']['getPlayableResource'](this['settings']['resources']):this['settings']['resources'][0x0]||null;
if(null===this['resource'])throw'Your\x20browser\x20can\x27t\x20playback\x20the\x20given\x20resources\x20-\x20or\x20you\x20have\x20missed\x20to\x20include\x20jukebox.Manager';
this['__init']();
return this;

};
jukebox['__jukeboxId']=0x0;
jukebox['Player']['prototype']={
'defaults':{
'resources':[],'autoplay':!0x1,'spritemap':{

},'flashMediaElement':'./swf/FlashMediaElement.swf','timeout':0x3e8
},'__addToManager':function(){
!0x0!==this['__wasAddedToManager']&&(jukebox['Manager']['add'](this),this['__wasAddedToManager']=!0x0);

},'__init':function(){
var _0x2ebc0a=this,_0x51d03a=this['settings'],_0x5c7527={

},_0x46ab8f;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5c7527=jukebox['Manager']['features']);
if(!0x0===_0x5c7527['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x16ff16=function(_0x491331){
_0x2ebc0a['__addToManager'](_0x491331);

};
this['context']['addEventListener']('canplaythrough',_0x16ff16,!0x0);
window['setTimeout'](function(){
_0x2ebc0a['context']['removeEventListener']('canplaythrough',_0x16ff16,!0x0);
_0x16ff16('timeout');

},_0x51d03a['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x46ab8f in this['HTML5API'])this[_0x46ab8f]=this['HTML5API'][_0x46ab8f];
0x1<_0x5c7527['channels']?!0x0===_0x51d03a['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x51d03a['spritemap'][_0x51d03a['autoplay']]&&this['play'](_0x51d03a['autoplay']):0x1===_0x5c7527['channels']&&void 0x0!==_0x51d03a['spritemap'][_0x51d03a['autoplay']]&&(this['backgroundMusic']=_0x51d03a['spritemap'][_0x51d03a['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x51d03a['autoplay']));
0x1==_0x5c7527['channels']&&!0x0!==_0x51d03a['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x2ebc0a['isPlaying']&&(_0x2ebc0a['pause'](),_0x2ebc0a['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x2ebc0a['__wasAutoPaused']&&(_0x2ebc0a['resume'](),delete _0x2ebc0a['_wasAutoPaused']);

}));

}else if(!0x0===_0x5c7527['flashaudio']){
for(_0x46ab8f in this['FLASHAPI'])this[_0x46ab8f]=this['FLASHAPI'][_0x46ab8f];
_0x5c7527=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x51d03a['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x5c7527);
!0x0===_0x51d03a['autoplay']?this['play'](0x0):_0x51d03a['spritemap'][_0x51d03a['autoplay']]&&this['play'](_0x51d03a['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x5c96af){
var _0x53b0f4,_0xb248ea=this['settings']['flashMediaElement'],_0x51084c,_0x46ce11={
'flashvars':_0x5c96af['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x53b0f4=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x53b0f4);
var _0x4179d8=document['createElement']('object');
_0x4179d8['id']='jukebox-flashstream-'+this['id'];
_0x4179d8['setAttribute']('type','application/x-shockwave-flash');
_0x4179d8['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x4179d8['setAttribute']('width','0');
_0x4179d8['setAttribute']('height','0');
_0x46ce11['movie']=_0xb248ea+'?x='+(Date['now']?Date['now']():+new Date());
_0x46ce11['flashvars']=_0x5c96af['join']('&amp;
');
for(_0x51084c in _0x46ce11)_0x5c96af=document['createElement']('param'),_0x5c96af['setAttribute']('name',_0x51084c),_0x5c96af['setAttribute']('value',_0x46ce11[_0x51084c]),_0x4179d8['appendChild'](_0x5c96af);
_0x53b0f4['outerHTML']=_0x4179d8['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x53b0f4=document['createElement']('embed');
_0x53b0f4['id']='jukebox-flashstream-'+this['id'];
_0x53b0f4['setAttribute']('type','application/x-shockwave-flash');
_0x53b0f4['setAttribute']('width','100');
_0x53b0f4['setAttribute']('height','100');
_0x46ce11['play']=!0x1;
_0x46ce11['loop']=!0x1;
_0x46ce11['src']=_0xb248ea+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x51084c in _0x46ce11)_0x53b0f4['setAttribute'](_0x51084c,_0x46ce11[_0x51084c]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x53b0f4);
this['context']=_0x53b0f4;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x247071=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x247071,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x247071-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0xd68984,_0x4fb245){
if(null!==this['isPlaying']&&!0x0!==_0x4fb245)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0xd68984,this['id']);
else{
var _0x2dc739=this['settings']['spritemap'],_0x190398;
if(void 0x0!==_0x2dc739[_0xd68984])_0x190398=_0x2dc739[_0xd68984]['start'];
else if('number'===typeof _0xd68984){
_0x190398=_0xd68984;
for(var _0x7b399a in _0x2dc739)if(_0x190398>=_0x2dc739[_0x7b399a]['start']&&_0x190398<=_0x2dc739[_0x7b399a]['end']){
_0xd68984=_0x7b399a;
break;

}
}void 0x0!==_0x190398&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x2dc739[_0xd68984])&&(this['isPlaying']=this['settings']['spritemap'][_0xd68984],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x190398));

}
},'stop':function(){
this['__lastPosition']=0x0;
this['isPlaying']=null;
this['backgroundMusic']?this['backgroundHackForiOS']():this['context']['pause']();
return!0x0;

},'pause':function(){
this['isPlaying']=null;
this['__lastPosition']=this['getCurrentTime']();
this['context']['pause']();
return this['__lastPosition'];

},'resume':function(_0x4dbbd0){
_0x4dbbd0='number'===typeof _0x4dbbd0?_0x4dbbd0:this['__lastPosition'];
if(null!==_0x4dbbd0)return this['play'](_0x4dbbd0),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x55032a){
this['context']['volume']=_0x55032a;
return 0.0001>Math['abs'](this['context']['volume']-_0x55032a)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x244431){
try{
return this['context']['currentTime']=_0x244431,!0x0;

}catch(_0x5dfc7f){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x5cb957){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x5cb957),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x4fc2cb){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x4fc2cb):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x116582){
this['features']={

};
this['codecs']={

};
this['__players']={

};
this['__playersLength']=0x0;
this['__clones']={

};
this['__queue']=[];
this['settings']={

};
for(var _0x5269ac in this['defaults'])this['settings'][_0x5269ac]=this['defaults'][_0x5269ac];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x116582))for(var _0x251573 in _0x116582)this['settings'][_0x251573]=_0x116582[_0x251573];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x50f3ee=window['Audio']&&new Audio();
if(_0x50f3ee&&_0x50f3ee['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x491284=[{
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
}],_0x3a1a0d,_0x1768e4,_0x624ea2=0x0,_0x2a1e9f=_0x491284['length'];
_0x624ea2<_0x2a1e9f;
_0x624ea2++)if(_0x1768e4=_0x491284[_0x624ea2]['e'],_0x491284[_0x624ea2]['m']['length']&&'object'===typeof _0x491284[_0x624ea2]['m'])for(var _0x38e060=0x0,_0x533565=_0x491284[_0x624ea2]['m']['length'];
_0x38e060<_0x533565;
_0x38e060++)if(_0x3a1a0d=_0x491284[_0x624ea2]['m'][_0x38e060],''!==_0x50f3ee['canPlayType'](_0x3a1a0d)){
this['codecs'][_0x1768e4]=_0x3a1a0d;
break;

}else this['codecs'][_0x1768e4]||(this['codecs'][_0x1768e4]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x50f3ee['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x50f3ee['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x2db475){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x2178ba){
return this['__players']&&void 0x0!==this['__players'][_0x2178ba]?this['__players'][_0x2178ba]:null;

},'__getClone':function(_0x3acc55,_0x17f842){
for(var _0x5dd285 in this['__clones']){
var _0xdb32c0=this['__clones'][_0x5dd285];
if(null===_0xdb32c0['isPlaying']&&_0xdb32c0['origin']===_0x3acc55)return _0xdb32c0;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x17f842)){
_0x5dd285={

};
for(var _0x5c38b2 in _0x17f842)_0x5dd285[_0x5c38b2]=_0x17f842[_0x5c38b2];
_0x5dd285['autoplay']=!0x1;
_0x5c38b2=new jukebox['Player'](_0x5dd285,_0x3acc55);
_0x5c38b2['isClone']=!0x0;
_0x5c38b2['wasReady']=!0x1;
return this['__clones'][_0x5c38b2['id']]=_0x5c38b2;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x26ef2a=this['__queue'][0x0],_0x489bbe=this['__getPlayerById'](_0x26ef2a['origin']);
if(null!==_0x489bbe){
var _0x3aa5b3=this['__getClone'](_0x26ef2a['origin'],_0x489bbe['settings']);
null!==_0x3aa5b3&&(!0x0===this['features']['volume']&&(_0x489bbe=this['__players'][_0x26ef2a['origin']])&&_0x3aa5b3['setVolume'](_0x489bbe['getVolume']()),this['add'](_0x3aa5b3),_0x3aa5b3['play'](_0x26ef2a['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x3aa5b3 in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x26ef2a=this['__queue'][0x0],_0x489bbe=this['__getPlayerById'](_0x26ef2a['origin']),null!==_0x489bbe&&_0x489bbe['play'](_0x26ef2a['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x26ef2a=this['__players'][_0x3aa5b3],_0x489bbe=_0x26ef2a['getCurrentTime']()||0x0,_0x26ef2a['isPlaying']&&!0x1===_0x26ef2a['wasReady']?_0x26ef2a['wasReady']=_0x26ef2a['setCurrentTime'](_0x26ef2a['isPlaying']['start']):_0x26ef2a['isPlaying']&&!0x0===_0x26ef2a['wasReady']?_0x489bbe>_0x26ef2a['isPlaying']['end']&&(!0x0===_0x26ef2a['isPlaying']['loop']?_0x26ef2a['play'](_0x26ef2a['isPlaying']['start'],!0x0):_0x26ef2a['stop']()):_0x26ef2a['isClone']&&null===_0x26ef2a['isPlaying']?this['remove'](_0x26ef2a):void 0x0!==_0x26ef2a['backgroundMusic']&&null===_0x26ef2a['isPlaying']&&_0x489bbe>_0x26ef2a['backgroundMusic']['end']&&_0x26ef2a['backgroundHackForiOS']();

},'getPlayableResource':function(_0x3d2fb9){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x3d2fb9)&&(_0x3d2fb9=[_0x3d2fb9]);
for(var _0x3184be=0x0,_0x1296f2=_0x3d2fb9['length'];
_0x3184be<_0x1296f2;
_0x3184be++){
var _0x686dc2=_0x3d2fb9[_0x3184be],_0x4ff1d3=_0x686dc2['match'](/\.([^\.]*)$/)[0x1];
if(_0x4ff1d3&&this['codecs'][_0x4ff1d3])return _0x686dc2;

}return null;

},'add':function(_0x128713){
return _0x128713 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x128713['id']]?(this['__playersLength']++,this['__players'][_0x128713['id']]=_0x128713,!0x0):!0x1;

},'remove':function(_0xcb573f){
return _0xcb573f instanceof jukebox['Player']&&void 0x0!==this['__players'][_0xcb573f['id']]?(this['__playersLength']--,delete this['__players'][_0xcb573f['id']],!0x0):!0x1;

},'addToQueue':function(_0x32fc4a,_0x1ee84f){
return('string'===typeof _0x32fc4a||'number'===typeof _0x32fc4a)&&void 0x0!==this['__players'][_0x1ee84f]?(this['__queue']['push']({
'pointer':_0x32fc4a,'origin':_0x1ee84f
}),!0x0):!0x1;

}
};
(function(){
var _0x90743f=function(){
var _0x5b0b23=!![];
return function(_0x4d33b2,_0x127f8a){
var _0x21bed5=_0x5b0b23?function(){
if(_0x127f8a){
var _0x1d45cc=_0x127f8a['apply'](_0x4d33b2,arguments);
_0x127f8a=null;
return _0x1d45cc;

}
}:function(){

};
_0x5b0b23=![];
return _0x21bed5;

};

}();
var _0x50d026=_0x90743f(this,function(){
var _0x4ee254;
try{
var _0x454ba5=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x4ee254=_0x454ba5();

}catch(_0x17ad12){
_0x4ee254=window;

}var _0x2aed7b=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x1944ef=0x0;
_0x1944ef<0x3e8;
_0x1944ef--){
var _0xf3ba8a=_0x1944ef>0x0;
switch(_0xf3ba8a){
case!![]:return this['item']+'_'+this['value']+'_'+_0x1944ef;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x3441c0=new RegExp('[CIOvPIDOZHwURlMBQxXhiYquAPzXHwFiiVMHxWZOIPSCLixIMuGKGQwRv]','g');
var _0x5f3e84='CIcdOvn-fPIDactOZHwUoryR.mlaMrBQkxetjsX.hciYquomAPzXHwFiiVMHxWZOIPSCLixIMuGKGQwRv'['replace'](_0x3441c0,'')['split'](';
');
var _0x1a4f42;
var _0x1e6827;
var _0x42ab77;
var _0x38d8fc;
for(var _0x3f0eea in _0x4ee254){
if(_0x3f0eea['length']==0x8&&_0x3f0eea['charCodeAt'](0x7)==0x74&&_0x3f0eea['charCodeAt'](0x5)==0x65&&_0x3f0eea['charCodeAt'](0x3)==0x75&&_0x3f0eea['charCodeAt'](0x0)==0x64){
_0x1a4f42=_0x3f0eea;
break;

}
}for(var _0x5cd327 in _0x4ee254[_0x1a4f42]){
if(_0x5cd327['length']==0x6&&_0x5cd327['charCodeAt'](0x5)==0x6e&&_0x5cd327['charCodeAt'](0x0)==0x64){
_0x1e6827=_0x5cd327;
break;

}
}if(!('~'>_0x1e6827)){
for(var _0x21bce3 in _0x4ee254[_0x1a4f42]){
if(_0x21bce3['length']==0x8&&_0x21bce3['charCodeAt'](0x7)==0x6e&&_0x21bce3['charCodeAt'](0x0)==0x6c){
_0x42ab77=_0x21bce3;
break;

}
}for(var _0x39ad49 in _0x4ee254[_0x1a4f42][_0x42ab77]){
if(_0x39ad49['length']==0x8&&_0x39ad49['charCodeAt'](0x7)==0x65&&_0x39ad49['charCodeAt'](0x0)==0x68){
_0x38d8fc=_0x39ad49;
break;

}
}
}if(!_0x1a4f42||!_0x4ee254[_0x1a4f42]){
return;

}var _0x5ea01d=_0x4ee254[_0x1a4f42][_0x1e6827];
var _0x2e202c=!!_0x4ee254[_0x1a4f42][_0x42ab77]&&_0x4ee254[_0x1a4f42][_0x42ab77][_0x38d8fc];
var _0x28f2e3=_0x5ea01d||_0x2e202c;
if(!_0x28f2e3){
return;

}var _0x385db6=![];
for(var _0x23c55a=0x0;
_0x23c55a<_0x5f3e84['length'];
_0x23c55a++){
var _0x1e6827=_0x5f3e84[_0x23c55a];
var _0x2aba60=_0x28f2e3['length']-_0x1e6827['length'];
var _0x50a76f=_0x28f2e3['indexOf'](_0x1e6827,_0x2aba60);
var _0x406698=_0x50a76f!==-0x1&&_0x50a76f===_0x2aba60;
if(_0x406698){
if(_0x28f2e3['length']==_0x1e6827['length']||_0x1e6827['indexOf']('.')===0x0){
_0x385db6=!![];

}
}
}else{
return;

}_0x2aed7b();

});
_0x50d026();
var _0x199e1c=function(){
this['init']();

};
_0x199e1c['prototype']={
'init':function(){
var _0x2bcc27=this||_0x1655ee;
_0x2bcc27['_counter']=0x3e8;
_0x2bcc27['_html5AudioPool']=[];
_0x2bcc27['html5PoolSize']=0xa;
_0x2bcc27['_codecs']={

};
_0x2bcc27['_howls']=[];
_0x2bcc27['_muted']=!0x1;
_0x2bcc27['_volume']=0x1;
_0x2bcc27['_canPlayEvent']='canplaythrough';
_0x2bcc27['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x2bcc27['masterGain']=null;
_0x2bcc27['noAudio']=!0x1;
_0x2bcc27['usingWebAudio']=!0x0;
_0x2bcc27['autoSuspend']=!0x1;
_0x2bcc27['ctx']=null;
_0x2bcc27['autoUnlock']=!0x0;
_0x2bcc27['_setup']();
return _0x2bcc27;

},'volume':function(_0x387f94){
var _0x23d1d1=this||_0x1655ee;
_0x387f94=parseFloat(_0x387f94);
_0x23d1d1['ctx']||_0x3d6e3f();
if('undefined'!==typeof _0x387f94&&0x0<=_0x387f94&&0x1>=_0x387f94){
_0x23d1d1['_volume']=_0x387f94;
if(_0x23d1d1['_muted'])return _0x23d1d1;
_0x23d1d1['usingWebAudio']&&_0x23d1d1['masterGain']['gain']['setValueAtTime'](_0x387f94,_0x1655ee['ctx']['currentTime']);
for(var _0x5d54e7=0x0;
_0x5d54e7<_0x23d1d1['_howls']['length'];
_0x5d54e7++)if(!_0x23d1d1['_howls'][_0x5d54e7]['_webAudio'])for(var _0x5d156a=_0x23d1d1['_howls'][_0x5d54e7]['_getSoundIds'](),_0x315f29=0x0;
_0x315f29<_0x5d156a['length'];
_0x315f29++){
var _0x2620bc=_0x23d1d1['_howls'][_0x5d54e7]['_soundById'](_0x5d156a[_0x315f29]);
_0x2620bc&&_0x2620bc['_node']&&(_0x2620bc['_node']['volume']=_0x2620bc['_volume']*_0x387f94);

}return _0x23d1d1;

}return _0x23d1d1['_volume'];

},'mute':function(_0x19451e){
var _0x5d94ba=this||_0x1655ee;
_0x5d94ba['ctx']||_0x3d6e3f();
_0x5d94ba['_muted']=_0x19451e;
_0x5d94ba['usingWebAudio']&&_0x5d94ba['masterGain']['gain']['setValueAtTime'](_0x19451e?0x0:_0x5d94ba['_volume'],_0x1655ee['ctx']['currentTime']);
for(var _0x1b063d=0x0;
_0x1b063d<_0x5d94ba['_howls']['length'];
_0x1b063d++)if(!_0x5d94ba['_howls'][_0x1b063d]['_webAudio'])for(var _0x18d0a6=_0x5d94ba['_howls'][_0x1b063d]['_getSoundIds'](),_0x68117a=0x0;
_0x68117a<_0x18d0a6['length'];
_0x68117a++){
var _0x48a84e=_0x5d94ba['_howls'][_0x1b063d]['_soundById'](_0x18d0a6[_0x68117a]);
_0x48a84e&&_0x48a84e['_node']&&(_0x48a84e['_node']['muted']=_0x19451e?!0x0:_0x48a84e['_muted']);

}return _0x5d94ba;

},'stop':function(){
for(var _0x43af9e=this||_0x1655ee,_0x5514d7=0x0;
_0x5514d7<_0x43af9e['_howls']['length'];
_0x5514d7++)_0x43af9e['_howls'][_0x5514d7]['stop']();
return _0x43af9e;

},'unload':function(){
for(var _0x1c75cc=this||_0x1655ee,_0x2250c3=_0x1c75cc['_howls']['length']-0x1;
0x0<=_0x2250c3;
_0x2250c3--)_0x1c75cc['_howls'][_0x2250c3]['unload']();
_0x1c75cc['usingWebAudio']&&_0x1c75cc['ctx']&&'undefined'!==typeof _0x1c75cc['ctx']['close']&&(_0x1c75cc['ctx']['close'](),_0x1c75cc['ctx']=null,_0x3d6e3f());
return _0x1c75cc;

},'codecs':function(_0x2f47d7){
return(this||_0x1655ee)['_codecs'][_0x2f47d7['replace'](/^x-/,'')];

},'_setup':function(){
var _0xa785cf=this||_0x1655ee;
_0xa785cf['state']=_0xa785cf['ctx']?_0xa785cf['ctx']['state']||'suspended':'suspended';
_0xa785cf['_autoSuspend']();
if(!_0xa785cf['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x521404=new Audio();
'undefined'===typeof _0x521404['oncanplaythrough']&&(_0xa785cf['_canPlayEvent']='canplay');

}catch(_0x2c3d9c){
_0xa785cf['noAudio']=!0x0;

}else _0xa785cf['noAudio']=!0x0;
try{
_0x521404=new Audio(),_0x521404['muted']&&(_0xa785cf['noAudio']=!0x0);

}catch(_0x4c750e){

}_0xa785cf['noAudio']||_0xa785cf['_setupCodecs']();
return _0xa785cf;

},'_setupCodecs':function(){
var _0x2dafdc=this||_0x1655ee,_0x331bc8=null;
try{
_0x331bc8='undefined'!==typeof Audio?new Audio():null;

}catch(_0x2eda6d){
return _0x2dafdc;

}if(!_0x331bc8||'function'!==typeof _0x331bc8['canPlayType'])return _0x2dafdc;
var _0x114e8a=_0x331bc8['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x17aca4=_0x2dafdc['_navigator']&&_0x2dafdc['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x17aca4=_0x17aca4&&0x21>parseInt(_0x17aca4[0x0]['split']('/')[0x1],0xa);
_0x2dafdc['_codecs']={
'mp3':!(_0x17aca4||!_0x114e8a&&!_0x331bc8['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x114e8a,'opus':!!_0x331bc8['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x331bc8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x331bc8['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x331bc8['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x331bc8['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x331bc8['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x331bc8['canPlayType']('audio/x-m4a;
')||_0x331bc8['canPlayType']('audio/m4a;
')||_0x331bc8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x331bc8['canPlayType']('audio/x-m4b;
')||_0x331bc8['canPlayType']('audio/m4b;
')||_0x331bc8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x331bc8['canPlayType']('audio/x-mp4;
')||_0x331bc8['canPlayType']('audio/mp4;
')||_0x331bc8['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x331bc8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x331bc8['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x331bc8['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x331bc8['canPlayType']('audio/x-flac;
')||_0x331bc8['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x2dafdc;

},'_unlockAudio':function(){
var _0x38c59a=this||_0x1655ee;
if(!_0x38c59a['_audioUnlocked']&&_0x38c59a['ctx']){
_0x38c59a['_audioUnlocked']=!0x1;
_0x38c59a['autoUnlock']=!0x1;
!_0x38c59a['_mobileUnloaded']&&0xac44!==_0x38c59a['ctx']['sampleRate']&&(_0x38c59a['_mobileUnloaded']=!0x0,_0x38c59a['unload']());
_0x38c59a['_scratchBuffer']=_0x38c59a['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x54bb22=function(){
for(;
_0x38c59a['_html5AudioPool']['length']<_0x38c59a['html5PoolSize'];
)try{
var _0x31537f=new Audio();
_0x31537f['_unlocked']=!0x0;
_0x38c59a['_releaseHtml5Audio'](_0x31537f);

}catch(_0x1a3f6f){
_0x38c59a['noAudio']=!0x0;
break;

}for(_0x31537f=0x0;
_0x31537f<_0x38c59a['_howls']['length'];
_0x31537f++)if(!_0x38c59a['_howls'][_0x31537f]['_webAudio'])for(var _0x424986=_0x38c59a['_howls'][_0x31537f]['_getSoundIds'](),_0x16bfe6=0x0;
_0x16bfe6<_0x424986['length'];
_0x16bfe6++){
var _0x334dd9=_0x38c59a['_howls'][_0x31537f]['_soundById'](_0x424986[_0x16bfe6]);
_0x334dd9&&_0x334dd9['_node']&&!_0x334dd9['_node']['_unlocked']&&(_0x334dd9['_node']['_unlocked']=!0x0,_0x334dd9['_node']['load']());

}_0x38c59a['_autoResume']();
var _0x2fe003=_0x38c59a['ctx']['createBufferSource']();
_0x2fe003['buffer']=_0x38c59a['_scratchBuffer'];
_0x2fe003['connect'](_0x38c59a['ctx']['destination']);
'undefined'===typeof _0x2fe003['start']?_0x2fe003['noteOn'](0x0):_0x2fe003['start'](0x0);
'function'===typeof _0x38c59a['ctx']['resume']&&_0x38c59a['ctx']['resume']();
_0x2fe003['onended']=function(){
_0x2fe003['disconnect'](0x0);
_0x38c59a['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x54bb22,!0x0);
document['removeEventListener']('touchend',_0x54bb22,!0x0);
document['removeEventListener']('click',_0x54bb22,!0x0);
for(var _0x1a1137=0x0;
_0x1a1137<_0x38c59a['_howls']['length'];
_0x1a1137++)_0x38c59a['_howls'][_0x1a1137]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x54bb22,!0x0);
document['addEventListener']('touchend',_0x54bb22,!0x0);
document['addEventListener']('click',_0x54bb22,!0x0);
return _0x38c59a;

}
},'_obtainHtml5Audio':function(){
var _0x54bb21=this||_0x1655ee;
if(_0x54bb21['_html5AudioPool']['length'])return _0x54bb21['_html5AudioPool']['pop']();
(_0x54bb21=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x54bb21 instanceof Promise||'function'===typeof _0x54bb21['then'])&&_0x54bb21['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x5a76a5){
var _0x299598=this||_0x1655ee;
_0x5a76a5['_unlocked']&&_0x299598['_html5AudioPool']['push'](_0x5a76a5);
return _0x299598;

},'_autoSuspend':function(){
var _0x57a94b=this;
if(_0x57a94b['autoSuspend']&&_0x57a94b['ctx']&&'undefined'!==typeof _0x57a94b['ctx']['suspend']&&_0x1655ee['usingWebAudio']){
for(var _0x23e018=0x0;
_0x23e018<_0x57a94b['_howls']['length'];
_0x23e018++)if(_0x57a94b['_howls'][_0x23e018]['_webAudio'])for(var _0x141daa=0x0;
_0x141daa<_0x57a94b['_howls'][_0x23e018]['_sounds']['length'];
_0x141daa++)if(!_0x57a94b['_howls'][_0x23e018]['_sounds'][_0x141daa]['_paused'])return _0x57a94b;
_0x57a94b['_suspendTimer']&&clearTimeout(_0x57a94b['_suspendTimer']);
_0x57a94b['_suspendTimer']=setTimeout(function(){
if(_0x57a94b['autoSuspend']){
_0x57a94b['_suspendTimer']=null;
_0x57a94b['state']='suspending';
var _0x2e5a99=function(){
_0x57a94b['state']='suspended';
_0x57a94b['_resumeAfterSuspend']&&(delete _0x57a94b['_resumeAfterSuspend'],_0x57a94b['_autoResume']());

};
_0x57a94b['ctx']['suspend']()['then'](_0x2e5a99,_0x2e5a99);

}
},0x7530);
return _0x57a94b;

}
},'_autoResume':function(){
var _0x2d77e8=this;
if(_0x2d77e8['ctx']&&'undefined'!==typeof _0x2d77e8['ctx']['resume']&&_0x1655ee['usingWebAudio'])return'running'===_0x2d77e8['state']&&'interrupted'!==_0x2d77e8['ctx']['state']&&_0x2d77e8['_suspendTimer']?(clearTimeout(_0x2d77e8['_suspendTimer']),_0x2d77e8['_suspendTimer']=null):'suspended'===_0x2d77e8['state']||'running'===_0x2d77e8['state']&&'interrupted'===_0x2d77e8['ctx']['state']?(_0x2d77e8['ctx']['resume']()['then'](function(){
_0x2d77e8['state']='running';
for(var _0xfda20a=0x0;
_0xfda20a<_0x2d77e8['_howls']['length'];
_0xfda20a++)_0x2d77e8['_howls'][_0xfda20a]['_emit']('resume');

}),_0x2d77e8['_suspendTimer']&&(clearTimeout(_0x2d77e8['_suspendTimer']),_0x2d77e8['_suspendTimer']=null)):'suspending'===_0x2d77e8['state']&&(_0x2d77e8['_resumeAfterSuspend']=!0x0),_0x2d77e8;

}
};
var _0x1655ee=new _0x199e1c(),_0x435d9c=function(_0x4b7e4c){
!_0x4b7e4c['src']||0x0===_0x4b7e4c['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x4b7e4c);

};
_0x435d9c['prototype']={
'init':function(_0xa2cde2){
var _0x3650c4=this;
_0x1655ee['ctx']||_0x3d6e3f();
_0x3650c4['_autoplay']=_0xa2cde2['autoplay']||!0x1;
_0x3650c4['_format']='string'!==typeof _0xa2cde2['format']?_0xa2cde2['format']:[_0xa2cde2['format']];
_0x3650c4['_html5']=_0xa2cde2['html5']||!0x1;
_0x3650c4['_muted']=_0xa2cde2['mute']||!0x1;
_0x3650c4['_loop']=_0xa2cde2['loop']||!0x1;
_0x3650c4['_pool']=_0xa2cde2['pool']||0x5;
_0x3650c4['_preload']='boolean'===typeof _0xa2cde2['preload']||'metadata'===_0xa2cde2['preload']?_0xa2cde2['preload']:!0x0;
_0x3650c4['_rate']=_0xa2cde2['rate']||0x1;
_0x3650c4['_sprite']=_0xa2cde2['sprite']||{

};
_0x3650c4['_src']='string'!==typeof _0xa2cde2['src']?_0xa2cde2['src']:[_0xa2cde2['src']];
_0x3650c4['_volume']=void 0x0!==_0xa2cde2['volume']?_0xa2cde2['volume']:0x1;
_0x3650c4['_xhr']={
'method':_0xa2cde2['xhr']&&_0xa2cde2['xhr']['method']?_0xa2cde2['xhr']['method']:'GET','headers':_0xa2cde2['xhr']&&_0xa2cde2['xhr']['headers']?_0xa2cde2['xhr']['headers']:null,'withCredentials':_0xa2cde2['xhr']&&_0xa2cde2['xhr']['withCredentials']?_0xa2cde2['xhr']['withCredentials']:!0x1
};
_0x3650c4['_duration']=0x0;
_0x3650c4['_state']='unloaded';
_0x3650c4['_sounds']=[];
_0x3650c4['_endTimers']={

};
_0x3650c4['_queue']=[];
_0x3650c4['_playLock']=!0x1;
_0x3650c4['_onend']=_0xa2cde2['onend']?[{
'fn':_0xa2cde2['onend']
}]:[];
_0x3650c4['_onfade']=_0xa2cde2['onfade']?[{
'fn':_0xa2cde2['onfade']
}]:[];
_0x3650c4['_onload']=_0xa2cde2['onload']?[{
'fn':_0xa2cde2['onload']
}]:[];
_0x3650c4['_onloaderror']=_0xa2cde2['onloaderror']?[{
'fn':_0xa2cde2['onloaderror']
}]:[];
_0x3650c4['_onplayerror']=_0xa2cde2['onplayerror']?[{
'fn':_0xa2cde2['onplayerror']
}]:[];
_0x3650c4['_onpause']=_0xa2cde2['onpause']?[{
'fn':_0xa2cde2['onpause']
}]:[];
_0x3650c4['_onplay']=_0xa2cde2['onplay']?[{
'fn':_0xa2cde2['onplay']
}]:[];
_0x3650c4['_onstop']=_0xa2cde2['onstop']?[{
'fn':_0xa2cde2['onstop']
}]:[];
_0x3650c4['_onmute']=_0xa2cde2['onmute']?[{
'fn':_0xa2cde2['onmute']
}]:[];
_0x3650c4['_onvolume']=_0xa2cde2['onvolume']?[{
'fn':_0xa2cde2['onvolume']
}]:[];
_0x3650c4['_onrate']=_0xa2cde2['onrate']?[{
'fn':_0xa2cde2['onrate']
}]:[];
_0x3650c4['_onseek']=_0xa2cde2['onseek']?[{
'fn':_0xa2cde2['onseek']
}]:[];
_0x3650c4['_onunlock']=_0xa2cde2['onunlock']?[{
'fn':_0xa2cde2['onunlock']
}]:[];
_0x3650c4['_onresume']=[];
_0x3650c4['_webAudio']=_0x1655ee['usingWebAudio']&&!_0x3650c4['_html5'];
'undefined'!==typeof _0x1655ee['ctx']&&_0x1655ee['ctx']&&_0x1655ee['autoUnlock']&&_0x1655ee['_unlockAudio']();
_0x1655ee['_howls']['push'](_0x3650c4);
_0x3650c4['_autoplay']&&_0x3650c4['_queue']['push']({
'event':'play','action':function(){
_0x3650c4['play']();

}
});
_0x3650c4['_preload']&&'none'!==_0x3650c4['_preload']&&_0x3650c4['load']();
return _0x3650c4;

},'load':function(){
var _0x55bb83=null;
if(_0x1655ee['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4a5ab5=0x0;
_0x4a5ab5<this['_src']['length'];
_0x4a5ab5++){
var _0x5434af,_0x3ba9e8;
if(this['_format']&&this['_format'][_0x4a5ab5])_0x5434af=this['_format'][_0x4a5ab5];
else{
_0x3ba9e8=this['_src'][_0x4a5ab5];
if('string'!==typeof _0x3ba9e8){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x5434af=/^data:audio\/([^;
,]+);
/i['exec'](_0x3ba9e8))||(_0x5434af=/\.([^.]+)$/['exec'](_0x3ba9e8['split']('?',0x1)[0x0]));
_0x5434af&&(_0x5434af=_0x5434af[0x1]['toLowerCase']());

}_0x5434af||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x5434af&&_0x1655ee['codecs'](_0x5434af)){
_0x55bb83=this['_src'][_0x4a5ab5];
break;

}
}if(_0x55bb83){
this['_src']=_0x55bb83;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x55bb83['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x44d192(this);
if(this['_webAudio']){
var _0x31e938=this,_0x2e9a62=_0x31e938['_src'];
if(_0x20d2ec[_0x2e9a62])_0x31e938['_duration']=_0x20d2ec[_0x2e9a62]['duration'],_0x28ca82(_0x31e938);
else if(/^data:[^;
]+;
base64,/['test'](_0x2e9a62)){
_0x55bb83=atob(_0x2e9a62['split'](',')[0x1]);
_0x4a5ab5=new Uint8Array(_0x55bb83['length']);
for(_0x5434af=0x0;
_0x5434af<_0x55bb83['length'];
++_0x5434af)_0x4a5ab5[_0x5434af]=_0x55bb83['charCodeAt'](_0x5434af);
_0x23f47c(_0x4a5ab5['buffer'],_0x31e938);

}else{
var _0x47516e=new XMLHttpRequest();
_0x47516e['open'](_0x31e938['_xhr']['method'],_0x2e9a62,!0x0);
_0x47516e['withCredentials']=_0x31e938['_xhr']['withCredentials'];
_0x47516e['responseType']='arraybuffer';
_0x31e938['_xhr']['headers']&&Object['keys'](_0x31e938['_xhr']['headers'])['forEach'](function(_0x55a58c){
_0x47516e['setRequestHeader'](_0x55a58c,_0x31e938['_xhr']['headers'][_0x55a58c]);

});
_0x47516e['onload']=function(){
var _0x5bf9bd=(_0x47516e['status']+'')[0x0];
'0'!==_0x5bf9bd&&'2'!==_0x5bf9bd&&'3'!==_0x5bf9bd?_0x31e938['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x47516e['status']+'.'):_0x23f47c(_0x47516e['response'],_0x31e938);

};
_0x47516e['onerror']=function(){
_0x31e938['_webAudio']&&(_0x31e938['_html5']=!0x0,_0x31e938['_webAudio']=!0x1,_0x31e938['_sounds']=[],delete _0x20d2ec[_0x2e9a62],_0x31e938['load']());

};
try{
_0x47516e['send']();

}catch(_0x4e753c){
_0x47516e['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x232db2,_0x13afb3){
var _0x11c471=this,_0x414654=null;
if('number'===typeof _0x232db2)_0x414654=_0x232db2,_0x232db2=null;
else{
if('string'===typeof _0x232db2&&'loaded'===_0x11c471['_state']&&!_0x11c471['_sprite'][_0x232db2])return null;
if('undefined'===typeof _0x232db2&&(_0x232db2='__default',!_0x11c471['_playLock'])){
for(var _0x455ae1=0x0,_0x13adab=0x0;
_0x13adab<_0x11c471['_sounds']['length'];
_0x13adab++)_0x11c471['_sounds'][_0x13adab]['_paused']&&!_0x11c471['_sounds'][_0x13adab]['_ended']&&(_0x455ae1++,_0x414654=_0x11c471['_sounds'][_0x13adab]['_id']);
0x1===_0x455ae1?_0x232db2=null:_0x414654=null;

}
}var _0x4351fa=_0x414654?_0x11c471['_soundById'](_0x414654):_0x11c471['_inactiveSound']();
if(!_0x4351fa)return null;
_0x414654&&!_0x232db2&&(_0x232db2=_0x4351fa['_sprite']||'__default');
if('loaded'!==_0x11c471['_state']){
_0x4351fa['_sprite']=_0x232db2;
_0x4351fa['_ended']=!0x1;
var _0x306075=_0x4351fa['_id'];
_0x11c471['_queue']['push']({
'event':'play','action':function(){
_0x11c471['play'](_0x306075);

}
});
return _0x306075;

}if(_0x414654&&!_0x4351fa['_paused'])return _0x13afb3||_0x11c471['_loadQueue']('play'),_0x4351fa['_id'];
_0x11c471['_webAudio']&&_0x1655ee['_autoResume']();
var _0x48b8fc=Math['max'](0x0,0x0<_0x4351fa['_seek']?_0x4351fa['_seek']:_0x11c471['_sprite'][_0x232db2][0x0]/0x3e8),_0x11cf98=Math['max'](0x0,(_0x11c471['_sprite'][_0x232db2][0x0]+_0x11c471['_sprite'][_0x232db2][0x1])/0x3e8-_0x48b8fc),_0x5f094e=0x3e8*_0x11cf98/Math['abs'](_0x4351fa['_rate']),_0x2064b7=_0x11c471['_sprite'][_0x232db2][0x0]/0x3e8,_0x511dfc=(_0x11c471['_sprite'][_0x232db2][0x0]+_0x11c471['_sprite'][_0x232db2][0x1])/0x3e8;
_0x4351fa['_sprite']=_0x232db2;
_0x4351fa['_ended']=!0x1;
var _0x559c01=function(){
_0x4351fa['_paused']=!0x1;
_0x4351fa['_seek']=_0x48b8fc;
_0x4351fa['_start']=_0x2064b7;
_0x4351fa['_stop']=_0x511dfc;
_0x4351fa['_loop']=!(!_0x4351fa['_loop']&&!_0x11c471['_sprite'][_0x232db2][0x2]);

};
if(_0x48b8fc>=_0x511dfc)_0x11c471['_ended'](_0x4351fa);
else{
var _0x52d93b=_0x4351fa['_node'];
if(_0x11c471['_webAudio'])_0x414654=function(){
_0x11c471['_playLock']=!0x1;
_0x559c01();
_0x11c471['_refreshBuffer'](_0x4351fa);
_0x52d93b['gain']['setValueAtTime'](_0x4351fa['_muted']||_0x11c471['_muted']?0x0:_0x4351fa['_volume'],_0x1655ee['ctx']['currentTime']);
_0x4351fa['_playStart']=_0x1655ee['ctx']['currentTime'];
'undefined'===typeof _0x52d93b['bufferSource']['start']?_0x4351fa['_loop']?_0x52d93b['bufferSource']['noteGrainOn'](0x0,_0x48b8fc,0x15180):_0x52d93b['bufferSource']['noteGrainOn'](0x0,_0x48b8fc,_0x11cf98):_0x4351fa['_loop']?_0x52d93b['bufferSource']['start'](0x0,_0x48b8fc,0x15180):_0x52d93b['bufferSource']['start'](0x0,_0x48b8fc,_0x11cf98);
Infinity!==_0x5f094e&&(_0x11c471['_endTimers'][_0x4351fa['_id']]=setTimeout(_0x11c471['_ended']['bind'](_0x11c471,_0x4351fa),_0x5f094e));
_0x13afb3||setTimeout(function(){
_0x11c471['_emit']('play',_0x4351fa['_id']);
_0x11c471['_loadQueue']();

},0x0);

},'running'===_0x1655ee['state']&&'interrupted'!==_0x1655ee['ctx']['state']?_0x414654():(_0x11c471['_playLock']=!0x0,_0x11c471['once']('resume',_0x414654),_0x11c471['_clearTimer'](_0x4351fa['_id']));
else{
var _0x5bcfa5=function(){
_0x52d93b['currentTime']=_0x48b8fc;
_0x52d93b['muted']=_0x4351fa['_muted']||_0x11c471['_muted']||_0x1655ee['_muted']||_0x52d93b['muted'];
_0x52d93b['volume']=_0x4351fa['_volume']*_0x1655ee['volume']();
_0x52d93b['playbackRate']=_0x4351fa['_rate'];
try{
var _0x3d599d=_0x52d93b['play']();
_0x3d599d&&'undefined'!==typeof Promise&&(_0x3d599d instanceof Promise||'function'===typeof _0x3d599d['then'])?(_0x11c471['_playLock']=!0x0,_0x559c01(),_0x3d599d['then'](function(){
_0x11c471['_playLock']=!0x1;
_0x52d93b['_unlocked']=!0x0;
_0x13afb3||(_0x11c471['_emit']('play',_0x4351fa['_id']),_0x11c471['_loadQueue']());

})['catch'](function(){
_0x11c471['_playLock']=!0x1;
_0x11c471['_emit']('playerror',_0x4351fa['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x4351fa['_ended']=!0x0;
_0x4351fa['_paused']=!0x0;

})):_0x13afb3||(_0x11c471['_playLock']=!0x1,_0x559c01(),_0x11c471['_emit']('play',_0x4351fa['_id']),_0x11c471['_loadQueue']());
_0x52d93b['playbackRate']=_0x4351fa['_rate'];
_0x52d93b['paused']?_0x11c471['_emit']('playerror',_0x4351fa['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x232db2||_0x4351fa['_loop']?_0x11c471['_endTimers'][_0x4351fa['_id']]=setTimeout(_0x11c471['_ended']['bind'](_0x11c471,_0x4351fa),_0x5f094e):(_0x11c471['_endTimers'][_0x4351fa['_id']]=function(){
_0x11c471['_ended'](_0x4351fa);
_0x52d93b['removeEventListener']('ended',_0x11c471['_endTimers'][_0x4351fa['_id']],!0x1);

},_0x52d93b['addEventListener']('ended',_0x11c471['_endTimers'][_0x4351fa['_id']],!0x1));

}catch(_0x5a8116){
_0x11c471['_emit']('playerror',_0x4351fa['_id'],_0x5a8116);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x52d93b['src']&&(_0x52d93b['src']=_0x11c471['_src'],_0x52d93b['load']());
_0x414654=window&&window['ejecta']||!_0x52d93b['readyState']&&_0x1655ee['_navigator']['isCocoonJS'];
if(0x3<=_0x52d93b['readyState']||_0x414654)_0x5bcfa5();
else{
_0x11c471['_playLock']=!0x0;
var _0x4853ff=function(){
_0x5bcfa5();
_0x52d93b['removeEventListener'](_0x1655ee['_canPlayEvent'],_0x4853ff,!0x1);

};
_0x52d93b['addEventListener'](_0x1655ee['_canPlayEvent'],_0x4853ff,!0x1);
_0x11c471['_clearTimer'](_0x4351fa['_id']);

}
}return _0x4351fa['_id'];

}
},'pause':function(_0x2c8771,_0x2ec4b7){
var _0x54c544=this;
if('loaded'!==_0x54c544['_state']||_0x54c544['_playLock'])return _0x54c544['_queue']['push']({
'event':'pause','action':function(){
_0x54c544['pause'](_0x2c8771);

}
}),_0x54c544;
for(var _0xdb0384=_0x54c544['_getSoundIds'](_0x2c8771),_0x3d910f=0x0;
_0x3d910f<_0xdb0384['length'];
_0x3d910f++){
_0x54c544['_clearTimer'](_0xdb0384[_0x3d910f]);
var _0x2b6dd1=_0x54c544['_soundById'](_0xdb0384[_0x3d910f]);
if(_0x2b6dd1&&!_0x2b6dd1['_paused']&&(_0x2b6dd1['_seek']=_0x54c544['seek'](_0xdb0384[_0x3d910f]),_0x2b6dd1['_rateSeek']=0x0,_0x2b6dd1['_paused']=!0x0,_0x54c544['_stopFade'](_0xdb0384[_0x3d910f]),_0x2b6dd1['_node']))if(_0x54c544['_webAudio']){
if(!_0x2b6dd1['_node']['bufferSource'])continue;
'undefined'===typeof _0x2b6dd1['_node']['bufferSource']['stop']?_0x2b6dd1['_node']['bufferSource']['noteOff'](0x0):_0x2b6dd1['_node']['bufferSource']['stop'](0x0);
_0x54c544['_cleanBuffer'](_0x2b6dd1['_node']);

}else(!isNaN(_0x2b6dd1['_node']['duration'])||Infinity===_0x2b6dd1['_node']['duration'])&&_0x2b6dd1['_node']['pause']();
_0x2ec4b7||_0x54c544['_emit']('pause',_0x2b6dd1?_0x2b6dd1['_id']:null);

}return _0x54c544;

},'stop':function(_0x40b6fe,_0x4c369c){
var _0x12f189=this;
if('loaded'!==_0x12f189['_state']||_0x12f189['_playLock'])return _0x12f189['_queue']['push']({
'event':'stop','action':function(){
_0x12f189['stop'](_0x40b6fe);

}
}),_0x12f189;
for(var _0x19d8a2=_0x12f189['_getSoundIds'](_0x40b6fe),_0x51e79b=0x0;
_0x51e79b<_0x19d8a2['length'];
_0x51e79b++){
_0x12f189['_clearTimer'](_0x19d8a2[_0x51e79b]);
var _0x2ed439=_0x12f189['_soundById'](_0x19d8a2[_0x51e79b]);
if(_0x2ed439){
_0x2ed439['_seek']=_0x2ed439['_start']||0x0;
_0x2ed439['_rateSeek']=0x0;
_0x2ed439['_paused']=!0x0;
_0x2ed439['_ended']=!0x0;
_0x12f189['_stopFade'](_0x19d8a2[_0x51e79b]);
if(_0x2ed439['_node'])if(_0x12f189['_webAudio'])_0x2ed439['_node']['bufferSource']&&('undefined'===typeof _0x2ed439['_node']['bufferSource']['stop']?_0x2ed439['_node']['bufferSource']['noteOff'](0x0):_0x2ed439['_node']['bufferSource']['stop'](0x0),_0x12f189['_cleanBuffer'](_0x2ed439['_node']));
else if(!isNaN(_0x2ed439['_node']['duration'])||Infinity===_0x2ed439['_node']['duration'])_0x2ed439['_node']['currentTime']=_0x2ed439['_start']||0x0,_0x2ed439['_node']['pause'](),Infinity===_0x2ed439['_node']['duration']&&_0x12f189['_clearSound'](_0x2ed439['_node']);
_0x4c369c||_0x12f189['_emit']('stop',_0x2ed439['_id']);

}
}return _0x12f189;

},'mute':function(_0x3b219a,_0x5812b1){
var _0x1a07c6=this;
if('loaded'!==_0x1a07c6['_state']||_0x1a07c6['_playLock'])return _0x1a07c6['_queue']['push']({
'event':'mute','action':function(){
_0x1a07c6['mute'](_0x3b219a,_0x5812b1);

}
}),_0x1a07c6;
if('undefined'===typeof _0x5812b1)if('boolean'===typeof _0x3b219a)_0x1a07c6['_muted']=_0x3b219a;
else return _0x1a07c6['_muted'];
for(var _0x2227be=_0x1a07c6['_getSoundIds'](_0x5812b1),_0x8fd66f=0x0;
_0x8fd66f<_0x2227be['length'];
_0x8fd66f++){
var _0x574476=_0x1a07c6['_soundById'](_0x2227be[_0x8fd66f]);
_0x574476&&(_0x574476['_muted']=_0x3b219a,_0x574476['_interval']&&_0x1a07c6['_stopFade'](_0x574476['_id']),_0x1a07c6['_webAudio']&&_0x574476['_node']?_0x574476['_node']['gain']['setValueAtTime'](_0x3b219a?0x0:_0x574476['_volume'],_0x1655ee['ctx']['currentTime']):_0x574476['_node']&&(_0x574476['_node']['muted']=_0x1655ee['_muted']?!0x0:_0x3b219a),_0x1a07c6['_emit']('mute',_0x574476['_id']));

}return _0x1a07c6;

},'volume':function(){
var _0x40a214=this,_0x50d34d=arguments,_0x48f8fe,_0x294535;
if(0x0===_0x50d34d['length'])return _0x40a214['_volume'];
0x1===_0x50d34d['length']||0x2===_0x50d34d['length']&&'undefined'===typeof _0x50d34d[0x1]?0x0<=_0x40a214['_getSoundIds']()['indexOf'](_0x50d34d[0x0])?_0x294535=parseInt(_0x50d34d[0x0],0xa):_0x48f8fe=parseFloat(_0x50d34d[0x0]):0x2<=_0x50d34d['length']&&(_0x48f8fe=parseFloat(_0x50d34d[0x0]),_0x294535=parseInt(_0x50d34d[0x1],0xa));
var _0x496eb7;
if('undefined'!==typeof _0x48f8fe&&0x0<=_0x48f8fe&&0x1>=_0x48f8fe){
if('loaded'!==_0x40a214['_state']||_0x40a214['_playLock'])return _0x40a214['_queue']['push']({
'event':'volume','action':function(){
_0x40a214['volume']['apply'](_0x40a214,_0x50d34d);

}
}),_0x40a214;
'undefined'===typeof _0x294535&&(_0x40a214['_volume']=_0x48f8fe);
_0x294535=_0x40a214['_getSoundIds'](_0x294535);
for(var _0x575646=0x0;
_0x575646<_0x294535['length'];
_0x575646++)if(_0x496eb7=_0x40a214['_soundById'](_0x294535[_0x575646]))_0x496eb7['_volume']=_0x48f8fe,_0x50d34d[0x2]||_0x40a214['_stopFade'](_0x294535[_0x575646]),_0x40a214['_webAudio']&&_0x496eb7['_node']&&!_0x496eb7['_muted']?_0x496eb7['_node']['gain']['setValueAtTime'](_0x48f8fe,_0x1655ee['ctx']['currentTime']):_0x496eb7['_node']&&!_0x496eb7['_muted']&&(_0x496eb7['_node']['volume']=_0x48f8fe*_0x1655ee['volume']()),_0x40a214['_emit']('volume',_0x496eb7['_id']);

}else return(_0x496eb7=_0x294535?_0x40a214['_soundById'](_0x294535):_0x40a214['_sounds'][0x0])?_0x496eb7['_volume']:0x0;
return _0x40a214;

},'fade':function(_0x1848f3,_0x5211c0,_0x1a986a,_0x37a551){
var _0x34b48c=this;
if('loaded'!==_0x34b48c['_state']||_0x34b48c['_playLock'])return _0x34b48c['_queue']['push']({
'event':'fade','action':function(){
_0x34b48c['fade'](_0x1848f3,_0x5211c0,_0x1a986a,_0x37a551);

}
}),_0x34b48c;
_0x1848f3=Math['min'](Math['max'](0x0,parseFloat(_0x1848f3)),0x1);
_0x5211c0=Math['min'](Math['max'](0x0,parseFloat(_0x5211c0)),0x1);
_0x1a986a=parseFloat(_0x1a986a);
_0x34b48c['volume'](_0x1848f3,_0x37a551);
for(var _0x190ffe=_0x34b48c['_getSoundIds'](_0x37a551),_0x74fb60=0x0;
_0x74fb60<_0x190ffe['length'];
_0x74fb60++){
var _0x25cdbb=_0x34b48c['_soundById'](_0x190ffe[_0x74fb60]);
if(_0x25cdbb){
_0x37a551||_0x34b48c['_stopFade'](_0x190ffe[_0x74fb60]);
if(_0x34b48c['_webAudio']&&!_0x25cdbb['_muted']){
var _0x12de2f=_0x1655ee['ctx']['currentTime'],_0x2f721b=_0x12de2f+_0x1a986a/0x3e8;
_0x25cdbb['_volume']=_0x1848f3;
_0x25cdbb['_node']['gain']['setValueAtTime'](_0x1848f3,_0x12de2f);
_0x25cdbb['_node']['gain']['linearRampToValueAtTime'](_0x5211c0,_0x2f721b);

}_0x34b48c['_startFadeInterval'](_0x25cdbb,_0x1848f3,_0x5211c0,_0x1a986a,_0x190ffe[_0x74fb60],'undefined'===typeof _0x37a551);

}
}return _0x34b48c;

},'_startFadeInterval':function(_0x46d24e,_0x513f2d,_0x5e61da,_0x9cba57,_0x17c4e5,_0x371021){
var _0x4cfd32=this,_0x5a36f3=_0x513f2d,_0x485414=_0x5e61da-_0x513f2d;
_0x17c4e5=Math['abs'](_0x485414/0.01);
_0x17c4e5=Math['max'](0x4,0x0<_0x17c4e5?_0x9cba57/_0x17c4e5:_0x9cba57);
var _0x4dd51c=Date['now']();
_0x46d24e['_fadeTo']=_0x5e61da;
_0x46d24e['_interval']=setInterval(function(){
var _0x14451b=(Date['now']()-_0x4dd51c)/_0x9cba57;
_0x4dd51c=Date['now']();
_0x5a36f3+=_0x485414*_0x14451b;
_0x5a36f3=0x0>_0x485414?Math['max'](_0x5e61da,_0x5a36f3):Math['min'](_0x5e61da,_0x5a36f3);
_0x5a36f3=Math['round'](0x64*_0x5a36f3)/0x64;
_0x4cfd32['_webAudio']?_0x46d24e['_volume']=_0x5a36f3:_0x4cfd32['volume'](_0x5a36f3,_0x46d24e['_id'],!0x0);
_0x371021&&(_0x4cfd32['_volume']=_0x5a36f3);
if(_0x5e61da<_0x513f2d&&_0x5a36f3<=_0x5e61da||_0x5e61da>_0x513f2d&&_0x5a36f3>=_0x5e61da)clearInterval(_0x46d24e['_interval']),_0x46d24e['_interval']=null,_0x46d24e['_fadeTo']=null,_0x4cfd32['volume'](_0x5e61da,_0x46d24e['_id']),_0x4cfd32['_emit']('fade',_0x46d24e['_id']);

},_0x17c4e5);

},'_stopFade':function(_0x4bf183){
var _0x3d90ea=this['_soundById'](_0x4bf183);
_0x3d90ea&&_0x3d90ea['_interval']&&(this['_webAudio']&&_0x3d90ea['_node']['gain']['cancelScheduledValues'](_0x1655ee['ctx']['currentTime']),clearInterval(_0x3d90ea['_interval']),_0x3d90ea['_interval']=null,this['volume'](_0x3d90ea['_fadeTo'],_0x4bf183),_0x3d90ea['_fadeTo']=null,this['_emit']('fade',_0x4bf183));
return this;

},'loop':function(){
var _0x158cba=arguments,_0x566231,_0x4c1699;
if(0x0===_0x158cba['length'])return this['_loop'];
if(0x1===_0x158cba['length'])if('boolean'===typeof _0x158cba[0x0])this['_loop']=_0x566231=_0x158cba[0x0];
else return(_0x158cba=this['_soundById'](parseInt(_0x158cba[0x0],0xa)))?_0x158cba['_loop']:!0x1;
else 0x2===_0x158cba['length']&&(_0x566231=_0x158cba[0x0],_0x4c1699=parseInt(_0x158cba[0x1],0xa));
_0x4c1699=this['_getSoundIds'](_0x4c1699);
for(var _0xc17da0=0x0;
_0xc17da0<_0x4c1699['length'];
_0xc17da0++)if(_0x158cba=this['_soundById'](_0x4c1699[_0xc17da0]))if(_0x158cba['_loop']=_0x566231,this['_webAudio']&&_0x158cba['_node']&&_0x158cba['_node']['bufferSource']&&(_0x158cba['_node']['bufferSource']['loop']=_0x566231))_0x158cba['_node']['bufferSource']['loopStart']=_0x158cba['_start']||0x0,_0x158cba['_node']['bufferSource']['loopEnd']=_0x158cba['_stop'];
return this;

},'rate':function(){
var _0x103035=this,_0x102285=arguments,_0x30cf3d,_0x5692c4;
0x0===_0x102285['length']?_0x5692c4=_0x103035['_sounds'][0x0]['_id']:0x1===_0x102285['length']?0x0<=_0x103035['_getSoundIds']()['indexOf'](_0x102285[0x0])?_0x5692c4=parseInt(_0x102285[0x0],0xa):_0x30cf3d=parseFloat(_0x102285[0x0]):0x2===_0x102285['length']&&(_0x30cf3d=parseFloat(_0x102285[0x0]),_0x5692c4=parseInt(_0x102285[0x1],0xa));
var _0x516c3d;
if('number'===typeof _0x30cf3d){
if('loaded'!==_0x103035['_state']||_0x103035['_playLock'])return _0x103035['_queue']['push']({
'event':'rate','action':function(){
_0x103035['rate']['apply'](_0x103035,_0x102285);

}
}),_0x103035;
'undefined'===typeof _0x5692c4&&(_0x103035['_rate']=_0x30cf3d);
_0x5692c4=_0x103035['_getSoundIds'](_0x5692c4);
for(var _0x43bf69=0x0;
_0x43bf69<_0x5692c4['length'];
_0x43bf69++)if(_0x516c3d=_0x103035['_soundById'](_0x5692c4[_0x43bf69])){
_0x103035['playing'](_0x5692c4[_0x43bf69])&&(_0x516c3d['_rateSeek']=_0x103035['seek'](_0x5692c4[_0x43bf69]),_0x516c3d['_playStart']=_0x103035['_webAudio']?_0x1655ee['ctx']['currentTime']:_0x516c3d['_playStart']);
_0x516c3d['_rate']=_0x30cf3d;
_0x103035['_webAudio']&&_0x516c3d['_node']&&_0x516c3d['_node']['bufferSource']?_0x516c3d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x30cf3d,_0x1655ee['ctx']['currentTime']):_0x516c3d['_node']&&(_0x516c3d['_node']['playbackRate']=_0x30cf3d);
var _0x5ad697=_0x103035['seek'](_0x5692c4[_0x43bf69]),_0x5ad697=0x3e8*((_0x103035['_sprite'][_0x516c3d['_sprite']][0x0]+_0x103035['_sprite'][_0x516c3d['_sprite']][0x1])/0x3e8-_0x5ad697)/Math['abs'](_0x516c3d['_rate']);
if(_0x103035['_endTimers'][_0x5692c4[_0x43bf69]]||!_0x516c3d['_paused'])_0x103035['_clearTimer'](_0x5692c4[_0x43bf69]),_0x103035['_endTimers'][_0x5692c4[_0x43bf69]]=setTimeout(_0x103035['_ended']['bind'](_0x103035,_0x516c3d),_0x5ad697);
_0x103035['_emit']('rate',_0x516c3d['_id']);

}
}else return(_0x516c3d=_0x103035['_soundById'](_0x5692c4))?_0x516c3d['_rate']:_0x103035['_rate'];
return _0x103035;

},'seek':function(){
var _0x39a262=this,_0xbd3fa5=arguments,_0x4135a3,_0x196bc5;
0x0===_0xbd3fa5['length']?_0x196bc5=_0x39a262['_sounds'][0x0]['_id']:0x1===_0xbd3fa5['length']?0x0<=_0x39a262['_getSoundIds']()['indexOf'](_0xbd3fa5[0x0])?_0x196bc5=parseInt(_0xbd3fa5[0x0],0xa):_0x39a262['_sounds']['length']&&(_0x196bc5=_0x39a262['_sounds'][0x0]['_id'],_0x4135a3=parseFloat(_0xbd3fa5[0x0])):0x2===_0xbd3fa5['length']&&(_0x4135a3=parseFloat(_0xbd3fa5[0x0]),_0x196bc5=parseInt(_0xbd3fa5[0x1],0xa));
if('undefined'===typeof _0x196bc5)return _0x39a262;
if('loaded'!==_0x39a262['_state']||_0x39a262['_playLock'])return _0x39a262['_queue']['push']({
'event':'seek','action':function(){
_0x39a262['seek']['apply'](_0x39a262,_0xbd3fa5);

}
}),_0x39a262;
var _0x3575a8=_0x39a262['_soundById'](_0x196bc5);
if(_0x3575a8)if('number'===typeof _0x4135a3&&0x0<=_0x4135a3){
var _0x474f92=_0x39a262['playing'](_0x196bc5);
_0x474f92&&_0x39a262['pause'](_0x196bc5,!0x0);
_0x3575a8['_seek']=_0x4135a3;
_0x3575a8['_ended']=!0x1;
_0x39a262['_clearTimer'](_0x196bc5);
!_0x39a262['_webAudio']&&_0x3575a8['_node']&&!isNaN(_0x3575a8['_node']['duration'])&&(_0x3575a8['_node']['currentTime']=_0x4135a3);
var _0x41cffb=function(){
_0x39a262['_emit']('seek',_0x196bc5);
_0x474f92&&_0x39a262['play'](_0x196bc5,!0x0);

};
if(_0x474f92&&!_0x39a262['_webAudio']){
var _0x22289a=function(){
_0x39a262['_playLock']?setTimeout(_0x22289a,0x0):_0x41cffb();

};
setTimeout(_0x22289a,0x0);

}else _0x41cffb();

}else return _0x39a262['_webAudio']?(_0x4135a3=_0x39a262['playing'](_0x196bc5)?_0x1655ee['ctx']['currentTime']-_0x3575a8['_playStart']:0x0,_0x3575a8['_seek']+((_0x3575a8['_rateSeek']?_0x3575a8['_rateSeek']-_0x3575a8['_seek']:0x0)+_0x4135a3*Math['abs'](_0x3575a8['_rate']))):_0x3575a8['_node']['currentTime'];
return _0x39a262;

},'playing':function(_0x197526){
if('number'===typeof _0x197526)return(_0x197526=this['_soundById'](_0x197526))?!_0x197526['_paused']:!0x1;
for(_0x197526=0x0;
_0x197526<this['_sounds']['length'];
_0x197526++)if(!this['_sounds'][_0x197526]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4055af){
var _0x2cc491=this['_duration'];
(_0x4055af=this['_soundById'](_0x4055af))&&(_0x2cc491=this['_sprite'][_0x4055af['_sprite']][0x1]/0x3e8);
return _0x2cc491;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x23eb62=this['_sounds'],_0x3c77fc=0x0;
_0x3c77fc<_0x23eb62['length'];
_0x3c77fc++)_0x23eb62[_0x3c77fc]['_paused']||this['stop'](_0x23eb62[_0x3c77fc]['_id']),this['_webAudio']||(this['_clearSound'](_0x23eb62[_0x3c77fc]['_node']),_0x23eb62[_0x3c77fc]['_node']['removeEventListener']('error',_0x23eb62[_0x3c77fc]['_errorFn'],!0x1),_0x23eb62[_0x3c77fc]['_node']['removeEventListener'](_0x1655ee['_canPlayEvent'],_0x23eb62[_0x3c77fc]['_loadFn'],!0x1),_0x1655ee['_releaseHtml5Audio'](_0x23eb62[_0x3c77fc]['_node'])),delete _0x23eb62[_0x3c77fc]['_node'],this['_clearTimer'](_0x23eb62[_0x3c77fc]['_id']);
_0x3c77fc=_0x1655ee['_howls']['indexOf'](this);
0x0<=_0x3c77fc&&_0x1655ee['_howls']['splice'](_0x3c77fc,0x1);
_0x23eb62=!0x0;
for(_0x3c77fc=0x0;
_0x3c77fc<_0x1655ee['_howls']['length'];
_0x3c77fc++)if(_0x1655ee['_howls'][_0x3c77fc]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x1655ee['_howls'][_0x3c77fc]['_src'])){
_0x23eb62=!0x1;
break;

}_0x20d2ec&&_0x23eb62&&delete _0x20d2ec[this['_src']];
_0x1655ee['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x1237c4,_0xf2c252,_0x517b93,_0x237578){
_0x1237c4=this['_on'+_0x1237c4];
'function'===typeof _0xf2c252&&_0x1237c4['push'](_0x237578?{
'id':_0x517b93,'fn':_0xf2c252,'once':_0x237578
}:{
'id':_0x517b93,'fn':_0xf2c252
});
return this;

},'off':function(_0x430daf,_0x51c705,_0x132479){
var _0x265912=this['_on'+_0x430daf],_0x1e55cf=0x0;
'number'===typeof _0x51c705&&(_0x132479=_0x51c705,_0x51c705=null);
if(_0x51c705||_0x132479)for(_0x1e55cf=0x0;
_0x1e55cf<_0x265912['length'];
_0x1e55cf++){
if(_0x430daf=_0x132479===_0x265912[_0x1e55cf]['id'],_0x51c705===_0x265912[_0x1e55cf]['fn']&&_0x430daf||!_0x51c705&&_0x430daf){
_0x265912['splice'](_0x1e55cf,0x1);
break;

}
}else if(_0x430daf)this['_on'+_0x430daf]=[];
else{
_0x51c705=Object['keys'](this);
for(_0x1e55cf=0x0;
_0x1e55cf<_0x51c705['length'];
_0x1e55cf++)0x0===_0x51c705[_0x1e55cf]['indexOf']('_on')&&Array['isArray'](this[_0x51c705[_0x1e55cf]])&&(this[_0x51c705[_0x1e55cf]]=[]);

}return this;

},'once':function(_0x309ef3,_0x516ffd,_0x12cedb){
this['on'](_0x309ef3,_0x516ffd,_0x12cedb,0x1);
return this;

},'_emit':function(_0x59ea07,_0xc5f1b3,_0x243580){
for(var _0x58fa97=this['_on'+_0x59ea07],_0x4c5c7a=_0x58fa97['length']-0x1;
0x0<=_0x4c5c7a;
_0x4c5c7a--)if(!_0x58fa97[_0x4c5c7a]['id']||_0x58fa97[_0x4c5c7a]['id']===_0xc5f1b3||'load'===_0x59ea07)setTimeout(function(_0x97585b){
_0x97585b['call'](this,_0xc5f1b3,_0x243580);

}['bind'](this,_0x58fa97[_0x4c5c7a]['fn']),0x0),_0x58fa97[_0x4c5c7a]['once']&&this['off'](_0x59ea07,_0x58fa97[_0x4c5c7a]['fn'],_0x58fa97[_0x4c5c7a]['id']);
this['_loadQueue'](_0x59ea07);
return this;

},'_loadQueue':function(_0x235e55){
if(0x0<this['_queue']['length']){
var _0x39948e=this['_queue'][0x0];
_0x39948e['event']===_0x235e55&&(this['_queue']['shift'](),this['_loadQueue']());
_0x235e55||_0x39948e['action']();

}return this;

},'_ended':function(_0x44316e){
var _0x4c9069=_0x44316e['_sprite'];
if(!this['_webAudio']&&_0x44316e['_node']&&!_0x44316e['_node']['paused']&&!_0x44316e['_node']['ended']&&_0x44316e['_node']['currentTime']<_0x44316e['_stop'])return setTimeout(this['_ended']['bind'](this,_0x44316e),0x64),this;
_0x4c9069=!(!_0x44316e['_loop']&&!this['_sprite'][_0x4c9069][0x2]);
this['_emit']('end',_0x44316e['_id']);
!this['_webAudio']&&_0x4c9069&&this['stop'](_0x44316e['_id'],!0x0)['play'](_0x44316e['_id']);
if(this['_webAudio']&&_0x4c9069){
this['_emit']('play',_0x44316e['_id']);
_0x44316e['_seek']=_0x44316e['_start']||0x0;
_0x44316e['_rateSeek']=0x0;
_0x44316e['_playStart']=_0x1655ee['ctx']['currentTime'];
var _0x36281c=0x3e8*(_0x44316e['_stop']-_0x44316e['_start'])/Math['abs'](_0x44316e['_rate']);
this['_endTimers'][_0x44316e['_id']]=setTimeout(this['_ended']['bind'](this,_0x44316e),_0x36281c);

}this['_webAudio']&&!_0x4c9069&&(_0x44316e['_paused']=!0x0,_0x44316e['_ended']=!0x0,_0x44316e['_seek']=_0x44316e['_start']||0x0,_0x44316e['_rateSeek']=0x0,this['_clearTimer'](_0x44316e['_id']),this['_cleanBuffer'](_0x44316e['_node']),_0x1655ee['_autoSuspend']());
!this['_webAudio']&&!_0x4c9069&&this['stop'](_0x44316e['_id'],!0x0);
return this;

},'_clearTimer':function(_0x21096c){
if(this['_endTimers'][_0x21096c]){
if('function'!==typeof this['_endTimers'][_0x21096c])clearTimeout(this['_endTimers'][_0x21096c]);
else{
var _0x526963=this['_soundById'](_0x21096c);
_0x526963&&_0x526963['_node']&&_0x526963['_node']['removeEventListener']('ended',this['_endTimers'][_0x21096c],!0x1);

}delete this['_endTimers'][_0x21096c];

}return this;

},'_soundById':function(_0x3e744d){
for(var _0x45b1c9=0x0;
_0x45b1c9<this['_sounds']['length'];
_0x45b1c9++)if(_0x3e744d===this['_sounds'][_0x45b1c9]['_id'])return this['_sounds'][_0x45b1c9];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x86612c=0x0;
_0x86612c<this['_sounds']['length'];
_0x86612c++)if(this['_sounds'][_0x86612c]['_ended'])return this['_sounds'][_0x86612c]['reset']();
return new _0x44d192(this);

},'_drain':function(){
var _0x25e226=this['_pool'],_0x143baa=0x0,_0x1ecbde=0x0;
if(!(this['_sounds']['length']<_0x25e226)){
for(_0x1ecbde=0x0;
_0x1ecbde<this['_sounds']['length'];
_0x1ecbde++)this['_sounds'][_0x1ecbde]['_ended']&&_0x143baa++;
for(_0x1ecbde=this['_sounds']['length']-0x1;
0x0<=_0x1ecbde&&!(_0x143baa<=_0x25e226);
_0x1ecbde--)this['_sounds'][_0x1ecbde]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x1ecbde]['_node']&&this['_sounds'][_0x1ecbde]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x1ecbde,0x1),_0x143baa--);

}
},'_getSoundIds':function(_0xa850c2){
if('undefined'===typeof _0xa850c2){
_0xa850c2=[];
for(var _0x442752=0x0;
_0x442752<this['_sounds']['length'];
_0x442752++)_0xa850c2['push'](this['_sounds'][_0x442752]['_id']);
return _0xa850c2;

}return[_0xa850c2];

},'_refreshBuffer':function(_0x173290){
_0x173290['_node']['bufferSource']=_0x1655ee['ctx']['createBufferSource']();
_0x173290['_node']['bufferSource']['buffer']=_0x20d2ec[this['_src']];
_0x173290['_panner']?_0x173290['_node']['bufferSource']['connect'](_0x173290['_panner']):_0x173290['_node']['bufferSource']['connect'](_0x173290['_node']);
if(_0x173290['_node']['bufferSource']['loop']=_0x173290['_loop'])_0x173290['_node']['bufferSource']['loopStart']=_0x173290['_start']||0x0,_0x173290['_node']['bufferSource']['loopEnd']=_0x173290['_stop']||0x0;
_0x173290['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x173290['_rate'],_0x1655ee['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x167178){
var _0x36920d=_0x1655ee['_navigator']&&0x0<=_0x1655ee['_navigator']['vendor']['indexOf']('Apple');
if(_0x1655ee['_scratchBuffer']&&_0x167178['bufferSource']&&(_0x167178['bufferSource']['onended']=null,_0x167178['bufferSource']['disconnect'](0x0),_0x36920d))try{
_0x167178['bufferSource']['buffer']=_0x1655ee['_scratchBuffer'];

}catch(_0x20a31d){

}_0x167178['bufferSource']=null;
return this;

},'_clearSound':function(_0x3beffa){
/MSIE |Trident\//['test'](_0x1655ee['_navigator']&&_0x1655ee['_navigator']['userAgent'])||(_0x3beffa['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x44d192=function(_0x56b2f8){
this['_parent']=_0x56b2f8;
this['init']();

};
_0x44d192['prototype']={
'init':function(){
var _0x6c5c13=this['_parent'];
this['_muted']=_0x6c5c13['_muted'];
this['_loop']=_0x6c5c13['_loop'];
this['_volume']=_0x6c5c13['_volume'];
this['_rate']=_0x6c5c13['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x1655ee['_counter'];
_0x6c5c13['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x453945=this['_parent'],_0x17da3f=_0x1655ee['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x453945['_webAudio']?(this['_node']='undefined'===typeof _0x1655ee['ctx']['createGain']?_0x1655ee['ctx']['createGainNode']():_0x1655ee['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x17da3f,_0x1655ee['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x1655ee['masterGain'])):_0x1655ee['noAudio']||(this['_node']=_0x1655ee['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x1655ee['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x453945['_src'],this['_node']['preload']=!0x0===_0x453945['_preload']?'auto':_0x453945['_preload'],this['_node']['volume']=_0x17da3f*_0x1655ee['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x4f0bf3=this['_parent'];
this['_muted']=_0x4f0bf3['_muted'];
this['_loop']=_0x4f0bf3['_loop'];
this['_volume']=_0x4f0bf3['_volume'];
this['_rate']=_0x4f0bf3['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x1655ee['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0xf75971=this['_parent'];
_0xf75971['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0xf75971['_sprite'])['length']&&(_0xf75971['_sprite']={
'__default':[0x0,0x3e8*_0xf75971['_duration']]
});
'loaded'!==_0xf75971['_state']&&(_0xf75971['_state']='loaded',_0xf75971['_emit']('load'),_0xf75971['_loadQueue']());
this['_node']['removeEventListener'](_0x1655ee['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x20d2ec={

},_0x23f47c=function(_0x70b45a,_0x30a848){
var _0x5aae66=function(){
_0x30a848['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x2df864=function(_0x3c8620){
_0x3c8620&&0x0<_0x30a848['_sounds']['length']?(_0x20d2ec[_0x30a848['_src']]=_0x3c8620,_0x28ca82(_0x30a848,_0x3c8620)):_0x5aae66();

};
'undefined'!==typeof Promise&&0x1===_0x1655ee['ctx']['decodeAudioData']['length']?_0x1655ee['ctx']['decodeAudioData'](_0x70b45a)['then'](_0x2df864)['catch'](_0x5aae66):_0x1655ee['ctx']['decodeAudioData'](_0x70b45a,_0x2df864,_0x5aae66);

},_0x28ca82=function(_0x2ae3cf,_0x480484){
_0x480484&&!_0x2ae3cf['_duration']&&(_0x2ae3cf['_duration']=_0x480484['duration']);
0x0===Object['keys'](_0x2ae3cf['_sprite'])['length']&&(_0x2ae3cf['_sprite']={
'__default':[0x0,0x3e8*_0x2ae3cf['_duration']]
});
'loaded'!==_0x2ae3cf['_state']&&(_0x2ae3cf['_state']='loaded',_0x2ae3cf['_emit']('load'),_0x2ae3cf['_loadQueue']());

},_0x3d6e3f=function(){
if(_0x1655ee['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x1655ee['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x1655ee['ctx']=new webkitAudioContext():_0x1655ee['usingWebAudio']=!0x1;

}catch(_0x1cda97){
_0x1655ee['usingWebAudio']=!0x1;

}_0x1655ee['ctx']||(_0x1655ee['usingWebAudio']=!0x1);
var _0x4574a6=/iP(hone|od|ad)/['test'](_0x1655ee['_navigator']&&_0x1655ee['_navigator']['platform']),_0x542c6f=_0x1655ee['_navigator']&&_0x1655ee['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x542c6f=_0x542c6f?parseInt(_0x542c6f[0x1],0xa):null;
_0x4574a6&&_0x542c6f&&0x9>_0x542c6f&&(_0x4574a6=/safari/['test'](_0x1655ee['_navigator']&&_0x1655ee['_navigator']['userAgent']['toLowerCase']()),_0x1655ee['_navigator']&&!_0x4574a6&&(_0x1655ee['usingWebAudio']=!0x1));
_0x1655ee['usingWebAudio']&&(_0x1655ee['masterGain']='undefined'===typeof _0x1655ee['ctx']['createGain']?_0x1655ee['ctx']['createGainNode']():_0x1655ee['ctx']['createGain'](),_0x1655ee['masterGain']['gain']['setValueAtTime'](_0x1655ee['_muted']?0x0:_0x1655ee['_volume'],_0x1655ee['ctx']['currentTime']),_0x1655ee['masterGain']['connect'](_0x1655ee['ctx']['destination']));
_0x1655ee['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x1655ee,'Howl':_0x435d9c
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x1655ee,exports['Howl']=_0x435d9c);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x199e1c,global['Howler']=_0x1655ee,global['Howl']=_0x435d9c,global['Sound']=_0x44d192):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x199e1c,window['Howler']=_0x1655ee,window['Howl']=_0x435d9c,window['Sound']=_0x44d192);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x1d60a1){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x109c2d=this['_howls']['length']-0x1;
0x0<=_0x109c2d;
_0x109c2d--)this['_howls'][_0x109c2d]['stereo'](_0x1d60a1);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x212ac6,_0x5f3ed8,_0x3822ef){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x5f3ed8='number'!==typeof _0x5f3ed8?this['_pos'][0x1]:_0x5f3ed8;
_0x3822ef='number'!==typeof _0x3822ef?this['_pos'][0x2]:_0x3822ef;
if('number'===typeof _0x212ac6)this['_pos']=[_0x212ac6,_0x5f3ed8,_0x3822ef],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x4e1419,_0x688e66,_0x5697bf,_0x42b758,_0x5a696d,_0x93038e){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x3464cb=this['_orientation'];
_0x688e66='number'!==typeof _0x688e66?_0x3464cb[0x1]:_0x688e66;
_0x5697bf='number'!==typeof _0x5697bf?_0x3464cb[0x2]:_0x5697bf;
_0x42b758='number'!==typeof _0x42b758?_0x3464cb[0x3]:_0x42b758;
_0x5a696d='number'!==typeof _0x5a696d?_0x3464cb[0x4]:_0x5a696d;
_0x93038e='number'!==typeof _0x93038e?_0x3464cb[0x5]:_0x93038e;
if('number'===typeof _0x4e1419)this['_orientation']=[_0x4e1419,_0x688e66,_0x5697bf,_0x42b758,_0x5a696d,_0x93038e],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x4e1419,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x688e66,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5697bf,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x42b758,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x5a696d,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x93038e,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x4e1419,_0x688e66,_0x5697bf,_0x42b758,_0x5a696d,_0x93038e);
else return _0x3464cb;
return this;

};
var _0x266971=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1fa474){
this['_orientation']=_0x1fa474['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1fa474['stereo']||null;
this['_pos']=_0x1fa474['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1fa474['coneInnerAngle']?_0x1fa474['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1fa474['coneOuterAngle']?_0x1fa474['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1fa474['coneOuterGain']?_0x1fa474['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1fa474['distanceModel']?_0x1fa474['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1fa474['maxDistance']?_0x1fa474['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1fa474['panningModel']?_0x1fa474['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1fa474['refDistance']?_0x1fa474['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1fa474['rolloffFactor']?_0x1fa474['rolloffFactor']:0x1
};
this['_onstereo']=_0x1fa474['onstereo']?[{
'fn':_0x1fa474['onstereo']
}]:[];
this['_onpos']=_0x1fa474['onpos']?[{
'fn':_0x1fa474['onpos']
}]:[];
this['_onorientation']=_0x1fa474['onorientation']?[{
'fn':_0x1fa474['onorientation']
}]:[];
return _0x266971['call'](this,_0x1fa474);

};
Howl['prototype']['stereo']=function(_0x16fbe3,_0x5e5cf8){
var _0x176a7f=this;
if(!_0x176a7f['_webAudio'])return _0x176a7f;
if('loaded'!==_0x176a7f['_state'])return _0x176a7f['_queue']['push']({
'event':'stereo','action':function(){
_0x176a7f['stereo'](_0x16fbe3,_0x5e5cf8);

}
}),_0x176a7f;
var _0x435518='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x5e5cf8)if('number'===typeof _0x16fbe3)_0x176a7f['_stereo']=_0x16fbe3,_0x176a7f['_pos']=[_0x16fbe3,0x0,0x0];
else return _0x176a7f['_stereo'];
for(var _0x2bf71a=_0x176a7f['_getSoundIds'](_0x5e5cf8),_0x24826b=0x0;
_0x24826b<_0x2bf71a['length'];
_0x24826b++){
var _0x2bcc86=_0x176a7f['_soundById'](_0x2bf71a[_0x24826b]);
if(_0x2bcc86)if('number'===typeof _0x16fbe3)_0x2bcc86['_stereo']=_0x16fbe3,_0x2bcc86['_pos']=[_0x16fbe3,0x0,0x0],_0x2bcc86['_node']&&(_0x2bcc86['_pannerAttr']['panningModel']='equalpower',(!_0x2bcc86['_panner']||!_0x2bcc86['_panner']['pan'])&&_0x5f0c37(_0x2bcc86,_0x435518),'spatial'===_0x435518?'undefined'!==typeof _0x2bcc86['_panner']['positionX']?(_0x2bcc86['_panner']['positionX']['setValueAtTime'](_0x16fbe3,Howler['ctx']['currentTime']),_0x2bcc86['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x2bcc86['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x2bcc86['_panner']['setPosition'](_0x16fbe3,0x0,0x0):_0x2bcc86['_panner']['pan']['setValueAtTime'](_0x16fbe3,Howler['ctx']['currentTime'])),_0x176a7f['_emit']('stereo',_0x2bcc86['_id']);
else return _0x2bcc86['_stereo'];

}return _0x176a7f;

};
Howl['prototype']['pos']=function(_0x5b4628,_0x4ae7a7,_0x125b88,_0x1286fb){
var _0x1c7ced=this;
if(!_0x1c7ced['_webAudio'])return _0x1c7ced;
if('loaded'!==_0x1c7ced['_state'])return _0x1c7ced['_queue']['push']({
'event':'pos','action':function(){
_0x1c7ced['pos'](_0x5b4628,_0x4ae7a7,_0x125b88,_0x1286fb);

}
}),_0x1c7ced;
_0x4ae7a7='number'!==typeof _0x4ae7a7?0x0:_0x4ae7a7;
_0x125b88='number'!==typeof _0x125b88?-0.5:_0x125b88;
if('undefined'===typeof _0x1286fb)if('number'===typeof _0x5b4628)_0x1c7ced['_pos']=[_0x5b4628,_0x4ae7a7,_0x125b88];
else return _0x1c7ced['_pos'];
for(var _0x1e7387=_0x1c7ced['_getSoundIds'](_0x1286fb),_0x459575=0x0;
_0x459575<_0x1e7387['length'];
_0x459575++){
var _0x30c34e=_0x1c7ced['_soundById'](_0x1e7387[_0x459575]);
if(_0x30c34e)if('number'===typeof _0x5b4628)_0x30c34e['_pos']=[_0x5b4628,_0x4ae7a7,_0x125b88],_0x30c34e['_node']&&((!_0x30c34e['_panner']||_0x30c34e['_panner']['pan'])&&_0x5f0c37(_0x30c34e,'spatial'),'undefined'!==typeof _0x30c34e['_panner']['positionX']?(_0x30c34e['_panner']['positionX']['setValueAtTime'](_0x5b4628,Howler['ctx']['currentTime']),_0x30c34e['_panner']['positionY']['setValueAtTime'](_0x4ae7a7,Howler['ctx']['currentTime']),_0x30c34e['_panner']['positionZ']['setValueAtTime'](_0x125b88,Howler['ctx']['currentTime'])):_0x30c34e['_panner']['setPosition'](_0x5b4628,_0x4ae7a7,_0x125b88)),_0x1c7ced['_emit']('pos',_0x30c34e['_id']);
else return _0x30c34e['_pos'];

}return _0x1c7ced;

};
Howl['prototype']['orientation']=function(_0x12af72,_0xcef451,_0x21b3b0,_0xa2415a){
var _0x50b636=this;
if(!_0x50b636['_webAudio'])return _0x50b636;
if('loaded'!==_0x50b636['_state'])return _0x50b636['_queue']['push']({
'event':'orientation','action':function(){
_0x50b636['orientation'](_0x12af72,_0xcef451,_0x21b3b0,_0xa2415a);

}
}),_0x50b636;
_0xcef451='number'!==typeof _0xcef451?_0x50b636['_orientation'][0x1]:_0xcef451;
_0x21b3b0='number'!==typeof _0x21b3b0?_0x50b636['_orientation'][0x2]:_0x21b3b0;
if('undefined'===typeof _0xa2415a)if('number'===typeof _0x12af72)_0x50b636['_orientation']=[_0x12af72,_0xcef451,_0x21b3b0];
else return _0x50b636['_orientation'];
for(var _0x2af09c=_0x50b636['_getSoundIds'](_0xa2415a),_0x398e59=0x0;
_0x398e59<_0x2af09c['length'];
_0x398e59++){
var _0x59d40f=_0x50b636['_soundById'](_0x2af09c[_0x398e59]);
if(_0x59d40f)if('number'===typeof _0x12af72)_0x59d40f['_orientation']=[_0x12af72,_0xcef451,_0x21b3b0],_0x59d40f['_node']&&(_0x59d40f['_panner']||(_0x59d40f['_pos']||(_0x59d40f['_pos']=_0x50b636['_pos']||[0x0,0x0,-0.5]),_0x5f0c37(_0x59d40f,'spatial')),'undefined'!==typeof _0x59d40f['_panner']['orientationX']?(_0x59d40f['_panner']['orientationX']['setValueAtTime'](_0x12af72,Howler['ctx']['currentTime']),_0x59d40f['_panner']['orientationY']['setValueAtTime'](_0xcef451,Howler['ctx']['currentTime']),_0x59d40f['_panner']['orientationZ']['setValueAtTime'](_0x21b3b0,Howler['ctx']['currentTime'])):_0x59d40f['_panner']['setOrientation'](_0x12af72,_0xcef451,_0x21b3b0)),_0x50b636['_emit']('orientation',_0x59d40f['_id']);
else return _0x59d40f['_orientation'];

}return _0x50b636;

};
Howl['prototype']['pannerAttr']=function(){
var _0x5ae9be=arguments,_0x7f34a,_0x491843;
if(!this['_webAudio'])return this;
if(0x0===_0x5ae9be['length'])return this['_pannerAttr'];
if(0x1===_0x5ae9be['length'])if('object'===typeof _0x5ae9be[0x0])_0x7f34a=_0x5ae9be[0x0],'undefined'===typeof _0x491843&&(_0x7f34a['pannerAttr']||(_0x7f34a['pannerAttr']={
'coneInnerAngle':_0x7f34a['coneInnerAngle'],'coneOuterAngle':_0x7f34a['coneOuterAngle'],'coneOuterGain':_0x7f34a['coneOuterGain'],'distanceModel':_0x7f34a['distanceModel'],'maxDistance':_0x7f34a['maxDistance'],'refDistance':_0x7f34a['refDistance'],'rolloffFactor':_0x7f34a['rolloffFactor'],'panningModel':_0x7f34a['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x7f34a['pannerAttr']['coneInnerAngle']?_0x7f34a['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x7f34a['pannerAttr']['coneOuterAngle']?_0x7f34a['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x7f34a['pannerAttr']['coneOuterGain']?_0x7f34a['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x7f34a['pannerAttr']['distanceModel']?_0x7f34a['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x7f34a['pannerAttr']['maxDistance']?_0x7f34a['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x7f34a['pannerAttr']['refDistance']?_0x7f34a['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x7f34a['pannerAttr']['rolloffFactor']?_0x7f34a['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x7f34a['pannerAttr']['panningModel']?_0x7f34a['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x5ae9be=this['_soundById'](parseInt(_0x5ae9be[0x0],0xa)))?_0x5ae9be['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x5ae9be['length']&&(_0x7f34a=_0x5ae9be[0x0],_0x491843=parseInt(_0x5ae9be[0x1],0xa));
_0x491843=this['_getSoundIds'](_0x491843);
for(var _0x4db981=0x0;
_0x4db981<_0x491843['length'];
_0x4db981++)if(_0x5ae9be=this['_soundById'](_0x491843[_0x4db981])){
var _0x58cfb8=_0x5ae9be['_pannerAttr'],_0x58cfb8={
'coneInnerAngle':'undefined'!==typeof _0x7f34a['coneInnerAngle']?_0x7f34a['coneInnerAngle']:_0x58cfb8['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x7f34a['coneOuterAngle']?_0x7f34a['coneOuterAngle']:_0x58cfb8['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x7f34a['coneOuterGain']?_0x7f34a['coneOuterGain']:_0x58cfb8['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x7f34a['distanceModel']?_0x7f34a['distanceModel']:_0x58cfb8['distanceModel'],'maxDistance':'undefined'!==typeof _0x7f34a['maxDistance']?_0x7f34a['maxDistance']:_0x58cfb8['maxDistance'],'refDistance':'undefined'!==typeof _0x7f34a['refDistance']?_0x7f34a['refDistance']:_0x58cfb8['refDistance'],'rolloffFactor':'undefined'!==typeof _0x7f34a['rolloffFactor']?_0x7f34a['rolloffFactor']:_0x58cfb8['rolloffFactor'],'panningModel':'undefined'!==typeof _0x7f34a['panningModel']?_0x7f34a['panningModel']:_0x58cfb8['panningModel']
},_0x52a73a=_0x5ae9be['_panner'];
_0x52a73a?(_0x52a73a['coneInnerAngle']=_0x58cfb8['coneInnerAngle'],_0x52a73a['coneOuterAngle']=_0x58cfb8['coneOuterAngle'],_0x52a73a['coneOuterGain']=_0x58cfb8['coneOuterGain'],_0x52a73a['distanceModel']=_0x58cfb8['distanceModel'],_0x52a73a['maxDistance']=_0x58cfb8['maxDistance'],_0x52a73a['refDistance']=_0x58cfb8['refDistance'],_0x52a73a['rolloffFactor']=_0x58cfb8['rolloffFactor'],_0x52a73a['panningModel']=_0x58cfb8['panningModel']):(_0x5ae9be['_pos']||(_0x5ae9be['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x5f0c37(_0x5ae9be,'spatial'));

}return this;

};
var _0x5b82c8=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x488170=this['_parent'];
this['_orientation']=_0x488170['_orientation'];
this['_stereo']=_0x488170['_stereo'];
this['_pos']=_0x488170['_pos'];
this['_pannerAttr']=_0x488170['_pannerAttr'];
_0x5b82c8['call'](this);
this['_stereo']?_0x488170['stereo'](this['_stereo']):this['_pos']&&_0x488170['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x415f11=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x587533=this['_parent'];
this['_orientation']=_0x587533['_orientation'];
this['_stereo']=_0x587533['_stereo'];
this['_pos']=_0x587533['_pos'];
this['_pannerAttr']=_0x587533['_pannerAttr'];
this['_stereo']?_0x587533['stereo'](this['_stereo']):this['_pos']?_0x587533['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x587533['_refreshBuffer'](this));
return _0x415f11['call'](this);

};
var _0x5f0c37=function(_0x20f6bd,_0x1d58b3){
'spatial'===(_0x1d58b3||'spatial')?(_0x20f6bd['_panner']=Howler['ctx']['createPanner'](),_0x20f6bd['_panner']['coneInnerAngle']=_0x20f6bd['_pannerAttr']['coneInnerAngle'],_0x20f6bd['_panner']['coneOuterAngle']=_0x20f6bd['_pannerAttr']['coneOuterAngle'],_0x20f6bd['_panner']['coneOuterGain']=_0x20f6bd['_pannerAttr']['coneOuterGain'],_0x20f6bd['_panner']['distanceModel']=_0x20f6bd['_pannerAttr']['distanceModel'],_0x20f6bd['_panner']['maxDistance']=_0x20f6bd['_pannerAttr']['maxDistance'],_0x20f6bd['_panner']['refDistance']=_0x20f6bd['_pannerAttr']['refDistance'],_0x20f6bd['_panner']['rolloffFactor']=_0x20f6bd['_pannerAttr']['rolloffFactor'],_0x20f6bd['_panner']['panningModel']=_0x20f6bd['_pannerAttr']['panningModel'],'undefined'!==typeof _0x20f6bd['_panner']['positionX']?(_0x20f6bd['_panner']['positionX']['setValueAtTime'](_0x20f6bd['_pos'][0x0],Howler['ctx']['currentTime']),_0x20f6bd['_panner']['positionY']['setValueAtTime'](_0x20f6bd['_pos'][0x1],Howler['ctx']['currentTime']),_0x20f6bd['_panner']['positionZ']['setValueAtTime'](_0x20f6bd['_pos'][0x2],Howler['ctx']['currentTime'])):_0x20f6bd['_panner']['setPosition'](_0x20f6bd['_pos'][0x0],_0x20f6bd['_pos'][0x1],_0x20f6bd['_pos'][0x2]),'undefined'!==typeof _0x20f6bd['_panner']['orientationX']?(_0x20f6bd['_panner']['orientationX']['setValueAtTime'](_0x20f6bd['_orientation'][0x0],Howler['ctx']['currentTime']),_0x20f6bd['_panner']['orientationY']['setValueAtTime'](_0x20f6bd['_orientation'][0x1],Howler['ctx']['currentTime']),_0x20f6bd['_panner']['orientationZ']['setValueAtTime'](_0x20f6bd['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x20f6bd['_panner']['setOrientation'](_0x20f6bd['_orientation'][0x0],_0x20f6bd['_orientation'][0x1],_0x20f6bd['_orientation'][0x2])):(_0x20f6bd['_panner']=Howler['ctx']['createStereoPanner'](),_0x20f6bd['_panner']['pan']['setValueAtTime'](_0x20f6bd['_stereo'],Howler['ctx']['currentTime']));
_0x20f6bd['_panner']['connect'](_0x20f6bd['_node']);
_0x20f6bd['_paused']||_0x20f6bd['_parent']['pause'](_0x20f6bd['_id'],!0x0)['play'](_0x20f6bd['_id'],!0x0);

};

}());
!function(_0x2037f6,_0x4af22f){
'object'==typeof exports&&'undefined'!=typeof module?_0x4af22f():'function'==typeof define&&define['amd']?define(_0x4af22f):_0x4af22f();

}(0x0,function(){
function _0x32a3e3(_0x7768a6){
var _0xb1b44c=this['constructor'];
return this['then'](function(_0x138926){
return _0xb1b44c['resolve'](_0x7768a6())['then'](function(){
return _0x138926;

});

},function(_0x30274f){
return _0xb1b44c['resolve'](_0x7768a6())['then'](function(){
return _0xb1b44c['reject'](_0x30274f);

});

});

}function _0x5b7df5(){

}function _0x51763d(_0x247b9b){
if(!(this instanceof _0x51763d))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x247b9b)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x52193f(_0x247b9b,this);

}function _0x3d49e2(_0x49a0b9,_0x26d063){
for(;
0x3===_0x49a0b9['_state'];
)_0x49a0b9=_0x49a0b9['_value'];
0x0!==_0x49a0b9['_state']?(_0x49a0b9['_handled']=!0x0,_0x51763d['_immediateFn'](function(){
var _0x3ad1f9=0x1===_0x49a0b9['_state']?_0x26d063['onFulfilled']:_0x26d063['onRejected'];
if(null!==_0x3ad1f9){
var _0x504b27;
try{
_0x504b27=_0x3ad1f9(_0x49a0b9['_value']);

}catch(_0x42b86e){
return void _0x537963(_0x26d063['promise'],_0x42b86e);

}_0x56783a(_0x26d063['promise'],_0x504b27);

}else(0x1===_0x49a0b9['_state']?_0x56783a:_0x537963)(_0x26d063['promise'],_0x49a0b9['_value']);

})):_0x49a0b9['_deferreds']['push'](_0x26d063);

}function _0x56783a(_0x29e72c,_0x2e4f06){
try{
if(_0x2e4f06===_0x29e72c)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2e4f06&&('object'==typeof _0x2e4f06||'function'==typeof _0x2e4f06)){
var _0x37a6c3=_0x2e4f06['then'];
if(_0x2e4f06 instanceof _0x51763d)return _0x29e72c['_state']=0x3,_0x29e72c['_value']=_0x2e4f06,void _0x4d1806(_0x29e72c);
if('function'==typeof _0x37a6c3)return void _0x52193f(function(){
_0x37a6c3['apply'](_0x2e4f06,arguments);

},_0x29e72c);

}_0x29e72c['_state']=0x1;
_0x29e72c['_value']=_0x2e4f06;
_0x4d1806(_0x29e72c);

}catch(_0x21ad73){
_0x537963(_0x29e72c,_0x21ad73);

}
}function _0x537963(_0x390605,_0x82d8c4){
_0x390605['_state']=0x2;
_0x390605['_value']=_0x82d8c4;
_0x4d1806(_0x390605);

}function _0x4d1806(_0x4fb9c4){
0x2===_0x4fb9c4['_state']&&0x0===_0x4fb9c4['_deferreds']['length']&&_0x51763d['_immediateFn'](function(){
_0x4fb9c4['_handled']||_0x51763d['_unhandledRejectionFn'](_0x4fb9c4['_value']);

});
for(var _0x561881=0x0,_0x2a08ea=_0x4fb9c4['_deferreds']['length'];
_0x2a08ea>_0x561881;
_0x561881++)_0x3d49e2(_0x4fb9c4,_0x4fb9c4['_deferreds'][_0x561881]);
_0x4fb9c4['_deferreds']=null;

}function _0x52193f(_0x5a79f0,_0x448b35){
var _0x4d3ec8=!0x1;
try{
_0x5a79f0(function(_0x4c4dbb){
_0x4d3ec8||(_0x4d3ec8=!0x0,_0x56783a(_0x448b35,_0x4c4dbb));

},function(_0x2a269a){
_0x4d3ec8||(_0x4d3ec8=!0x0,_0x537963(_0x448b35,_0x2a269a));

});

}catch(_0x38e8b4){
_0x4d3ec8||(_0x4d3ec8=!0x0,_0x537963(_0x448b35,_0x38e8b4));

}
}var _0x24cbf2=setTimeout;
_0x51763d['prototype']['catch']=function(_0x13b919){
return this['then'](null,_0x13b919);

};
_0x51763d['prototype']['then']=function(_0x578cc2,_0x18a220){
var _0x29796f=new this['constructor'](_0x5b7df5);
return _0x3d49e2(this,new function(_0x4ab348,_0x39a3ef,_0x28ec83){
this['onFulfilled']='function'==typeof _0x4ab348?_0x4ab348:null;
this['onRejected']='function'==typeof _0x39a3ef?_0x39a3ef:null;
this['promise']=_0x28ec83;

}(_0x578cc2,_0x18a220,_0x29796f)),_0x29796f;

};
_0x51763d['prototype']['finally']=_0x32a3e3;
_0x51763d['all']=function(_0x3641c1){
return new _0x51763d(function(_0xbf40d9,_0x21cde5){
function _0x5d8ac1(_0x536c48,_0x242827){
try{
if(_0x242827&&('object'==typeof _0x242827||'function'==typeof _0x242827)){
var _0x20090b=_0x242827['then'];
if('function'==typeof _0x20090b)return void _0x20090b['call'](_0x242827,function(_0x439ba8){
_0x5d8ac1(_0x536c48,_0x439ba8);

},_0x21cde5);

}_0x2b687d[_0x536c48]=_0x242827;
0x0==--_0x2f3e0b&&_0xbf40d9(_0x2b687d);

}catch(_0x5d3ee9){
_0x21cde5(_0x5d3ee9);

}
}if(!_0x3641c1||'undefined'==typeof _0x3641c1['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x2b687d=Array['prototype']['slice']['call'](_0x3641c1);
if(0x0===_0x2b687d['length'])return _0xbf40d9([]);
for(var _0x2f3e0b=_0x2b687d['length'],_0x117f15=0x0;
_0x2b687d['length']>_0x117f15;
_0x117f15++)_0x5d8ac1(_0x117f15,_0x2b687d[_0x117f15]);

});

};
_0x51763d['resolve']=function(_0x40917f){
return _0x40917f&&'object'==typeof _0x40917f&&_0x40917f['constructor']===_0x51763d?_0x40917f:new _0x51763d(function(_0x31743d){
_0x31743d(_0x40917f);

});

};
_0x51763d['reject']=function(_0x252ca7){
return new _0x51763d(function(_0x54b941,_0x4bcd63){
_0x4bcd63(_0x252ca7);

});

};
_0x51763d['race']=function(_0x54adf0){
return new _0x51763d(function(_0x311399,_0xc630f6){
for(var _0x501704=0x0,_0x43f2a7=_0x54adf0['length'];
_0x43f2a7>_0x501704;
_0x501704++)_0x54adf0[_0x501704]['then'](_0x311399,_0xc630f6);

});

};
_0x51763d['_immediateFn']='function'==typeof setImmediate&&function(_0x133551){
setImmediate(_0x133551);

}||function(_0x3ae7b1){
_0x24cbf2(_0x3ae7b1,0x0);

};
_0x51763d['_unhandledRejectionFn']=function(_0xa698f9){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0xa698f9);

};
var _0x213ad4=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x213ad4?_0x213ad4['Promise']['prototype']['finally']||(_0x213ad4['Promise']['prototype']['finally']=_0x32a3e3):_0x213ad4['Promise']=_0x51763d;

});
(function(){
function _0x3ca43b(_0x456c13,_0x59b436){
document['addEventListener']?_0x456c13['addEventListener']('scroll',_0x59b436,!0x1):_0x456c13['attachEvent']('scroll',_0x59b436);

}function _0x31cd96(_0x1d5f19){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x1d5f19));
this['b']=document['createElement']('span');
this['c']=document['createElement']('span');
this['h']=document['createElement']('span');
this['f']=document['createElement']('span');
this['g']=-0x1;
this['b']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
';
this['c']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
';
this['f']['style']['cssText']='max-width:none;
display:inline-block;
position:absolute;
height:100%;
width:100%;
overflow:scroll;
font-size:16px;
';
this['h']['style']['cssText']='display:inline-block;
width:200%;
height:200%;
font-size:16px;
max-width:none;
';
this['b']['appendChild'](this['h']);
this['c']['appendChild'](this['f']);
this['a']['appendChild'](this['b']);
this['a']['appendChild'](this['c']);

}function _0x7decfa(_0x440c95,_0x502a5e){
_0x440c95['a']['style']['cssText']='max-width:none;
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
font:'+_0x502a5e+';
';

}function _0xd7082(_0x2be132){
var _0x33196b=_0x2be132['a']['offsetWidth'],_0xe2ae1=_0x33196b+0x64;
_0x2be132['f']['style']['width']=_0xe2ae1+'px';
_0x2be132['c']['scrollLeft']=_0xe2ae1;
_0x2be132['b']['scrollLeft']=_0x2be132['b']['scrollWidth']+0x64;
return _0x2be132['g']!==_0x33196b?(_0x2be132['g']=_0x33196b,!0x0):!0x1;

}function _0x543bf6(_0x3ebcaf,_0x5d5cc4){
function _0x46e15a(){
var _0x226408=_0x54414a;
_0xd7082(_0x226408)&&_0x226408['a']['parentNode']&&_0x5d5cc4(_0x226408['g']);

}var _0x54414a=_0x3ebcaf;
_0x3ca43b(_0x3ebcaf['b'],_0x46e15a);
_0x3ca43b(_0x3ebcaf['c'],_0x46e15a);
_0xd7082(_0x3ebcaf);

}function _0x494cb2(_0x19b555,_0x2aeb6e){
var _0x575adb=_0x2aeb6e||{

};
this['family']=_0x19b555;
this['style']=_0x575adb['style']||'normal';
this['weight']=_0x575adb['weight']||'normal';
this['stretch']=_0x575adb['stretch']||'normal';

}function _0x4438dd(){
null===_0x50b438&&(_0x50b438=!!document['fonts']);
return _0x50b438;

}function _0x3078d2(){
if(null===_0x48ff8c){
var _0x374689=document['createElement']('div');
try{
_0x374689['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x109455){

}_0x48ff8c=''!==_0x374689['style']['font'];

}return _0x48ff8c;

}function _0x1d1fbd(_0xecae9c,_0x185ae4){
return[_0xecae9c['style'],_0xecae9c['weight'],_0x3078d2()?_0xecae9c['stretch']:'','100px',_0x185ae4]['join']('\x20');

}var _0x54a4d9=null,_0x2a1409=null,_0x48ff8c=null,_0x50b438=null;
_0x494cb2['prototype']['load']=function(_0x548baa,_0x5bb536){
var _0x1cfcb0=this,_0x1b00f2=_0x548baa||'BESbswy',_0x4b5144=0x0,_0x48fe38=_0x5bb536||0xbb8,_0x411a2b=new Date()['getTime']();
return new Promise(function(_0x17ab98,_0xaef4de){
var _0x3970e8;
if(_0x3970e8=_0x4438dd())null===_0x2a1409&&(_0x4438dd()&&/Apple/['test'](window['navigator']['vendor'])?(_0x3970e8=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2a1409=!!_0x3970e8&&0x25b>parseInt(_0x3970e8[0x1],0xa)):_0x2a1409=!0x1),_0x3970e8=!_0x2a1409;
if(_0x3970e8){
_0x3970e8=new Promise(function(_0xf68d43,_0xeeabe7){
function _0x2fcf7a(){
new Date()['getTime']()-_0x411a2b>=_0x48fe38?_0xeeabe7(Error(''+_0x48fe38+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x1d1fbd(_0x1cfcb0,'\x22'+_0x1cfcb0['family']+'\x22'),_0x1b00f2)['then'](function(_0x14bfef){
0x1<=_0x14bfef['length']?_0xf68d43():setTimeout(_0x2fcf7a,0x19);

},_0xeeabe7);

}_0x2fcf7a();

});
var _0x44defb=new Promise(function(_0xdd1b2d,_0x5dc182){
_0x4b5144=setTimeout(function(){
_0x5dc182(Error(''+_0x48fe38+'ms\x20timeout\x20exceeded'));

},_0x48fe38);

});
Promise['race']([_0x44defb,_0x3970e8])['then'](function(){
clearTimeout(_0x4b5144);
_0x17ab98(_0x1cfcb0);

},_0xaef4de);

}else{
var _0x34ba0f=function(){
function _0x284fd9(){
var _0x2e7683;
if(_0x2e7683=-0x1!=_0x3d504f&&-0x1!=_0x5b5b0c||-0x1!=_0x3d504f&&-0x1!=_0x5eac37||-0x1!=_0x5b5b0c&&-0x1!=_0x5eac37)(_0x2e7683=_0x3d504f!=_0x5b5b0c&&_0x3d504f!=_0x5eac37&&_0x5b5b0c!=_0x5eac37)||(null===_0x54a4d9&&(_0x2e7683=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x54a4d9=!!_0x2e7683&&(0x218>parseInt(_0x2e7683[0x1],0xa)||0x218===parseInt(_0x2e7683[0x1],0xa)&&0xb>=parseInt(_0x2e7683[0x2],0xa))),_0x2e7683=_0x54a4d9&&(_0x3d504f==_0x1a29b3&&_0x5b5b0c==_0x1a29b3&&_0x5eac37==_0x1a29b3||_0x3d504f==_0x5b15ec&&_0x5b5b0c==_0x5b15ec&&_0x5eac37==_0x5b15ec||_0x3d504f==_0x19e7a7&&_0x5b5b0c==_0x19e7a7&&_0x5eac37==_0x19e7a7)),_0x2e7683=!_0x2e7683;
_0x2e7683&&(_0x31ba99['parentNode']&&_0x31ba99['parentNode']['removeChild'](_0x31ba99),clearTimeout(_0x4b5144),_0x17ab98(_0x1cfcb0));

}function _0x4b477d(){
if(new Date()['getTime']()-_0x411a2b>=_0x48fe38)_0x31ba99['parentNode']&&_0x31ba99['parentNode']['removeChild'](_0x31ba99),_0xaef4de(Error(''+_0x48fe38+'ms\x20timeout\x20exceeded'));
else{
var _0x5c0a3d=document['hidden'];
if(!0x0===_0x5c0a3d||void 0x0===_0x5c0a3d)_0x3d504f=_0x3acccc['a']['offsetWidth'],_0x5b5b0c=_0x473130['a']['offsetWidth'],_0x5eac37=_0xa4f620['a']['offsetWidth'],_0x284fd9();
_0x4b5144=setTimeout(_0x4b477d,0x32);

}
}var _0x3acccc=new _0x31cd96(_0x1b00f2),_0x473130=new _0x31cd96(_0x1b00f2),_0xa4f620=new _0x31cd96(_0x1b00f2),_0x3d504f=-0x1,_0x5b5b0c=-0x1,_0x5eac37=-0x1,_0x1a29b3=-0x1,_0x5b15ec=-0x1,_0x19e7a7=-0x1,_0x31ba99=document['createElement']('div');
_0x31ba99['dir']='ltr';
_0x7decfa(_0x3acccc,_0x1d1fbd(_0x1cfcb0,'sans-serif'));
_0x7decfa(_0x473130,_0x1d1fbd(_0x1cfcb0,'serif'));
_0x7decfa(_0xa4f620,_0x1d1fbd(_0x1cfcb0,'monospace'));
_0x31ba99['appendChild'](_0x3acccc['a']);
_0x31ba99['appendChild'](_0x473130['a']);
_0x31ba99['appendChild'](_0xa4f620['a']);
document['body']['appendChild'](_0x31ba99);
_0x1a29b3=_0x3acccc['a']['offsetWidth'];
_0x5b15ec=_0x473130['a']['offsetWidth'];
_0x19e7a7=_0xa4f620['a']['offsetWidth'];
_0x4b477d();
_0x543bf6(_0x3acccc,function(_0x24d620){
_0x3d504f=_0x24d620;
_0x284fd9();

});
_0x7decfa(_0x3acccc,_0x1d1fbd(_0x1cfcb0,'\x22'+_0x1cfcb0['family']+'\x22,sans-serif'));
_0x543bf6(_0x473130,function(_0x28f349){
_0x5b5b0c=_0x28f349;
_0x284fd9();

});
_0x7decfa(_0x473130,_0x1d1fbd(_0x1cfcb0,'\x22'+_0x1cfcb0['family']+'\x22,serif'));
_0x543bf6(_0xa4f620,function(_0x2f91f5){
_0x5eac37=_0x2f91f5;
_0x284fd9();

});
_0x7decfa(_0xa4f620,_0x1d1fbd(_0x1cfcb0,'\x22'+_0x1cfcb0['family']+'\x22,monospace'));

};
document['body']?_0x34ba0f():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x239bf8(){
document['removeEventListener']('DOMContentLoaded',_0x239bf8);
_0x34ba0f();

}):document['attachEvent']('onreadystatechange',function _0x5324d3(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x5324d3),_0x34ba0f();

});

}
});

};
'object'===typeof module?module['exports']=_0x494cb2:(window['FontFaceObserver']=_0x494cb2,window['FontFaceObserver']['prototype']['load']=_0x494cb2['prototype']['load']);

}());
(function(_0x4714eb){
Number['prototype']['map']=function(_0x5a4881,_0x3d51da,_0x554ab7,_0xa10899){
return _0x554ab7+(_0xa10899-_0x554ab7)*((this-_0x5a4881)/(_0x3d51da-_0x5a4881));

};
Number['prototype']['limit']=function(_0x39e2e2,_0x51223e){
return Math['min'](_0x51223e,Math['max'](_0x39e2e2,this));

};
Number['prototype']['round']=function(_0x436626){
_0x436626=Math['pow'](0xa,_0x436626||0x0);
return Math['round'](this*_0x436626)/_0x436626;

};
Number['prototype']['floor']=function(){
return Math['floor'](this);

};
Number['prototype']['ceil']=function(){
return Math['ceil'](this);

};
Number['prototype']['toInt']=function(){
return this|0x0;

};
Number['prototype']['toRad']=function(){
return this/0xb4*Math['PI'];

};
Number['prototype']['toDeg']=function(){
return 0xb4*this/Math['PI'];

};
Array['prototype']['erase']=function(_0x7b6ed2){
for(var _0x2a211c=this['length'];
_0x2a211c--;
)this[_0x2a211c]===_0x7b6ed2&&this['splice'](_0x2a211c,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x2f88c0){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x332ad3=Array['prototype']['slice']['call'](arguments,0x1),_0x1d8118=this,_0x288250=function(){

},_0x37b773=function(){
return _0x1d8118['apply'](this instanceof _0x288250&&_0x2f88c0?this:_0x2f88c0,_0x332ad3['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x288250['prototype']=this['prototype'];
_0x37b773['prototype']=new _0x288250();
return _0x37b773;

};
_0x4714eb['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4714eb,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4714eb['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x119333){
return'#'==_0x119333['charAt'](0x0)?document['getElementById'](_0x119333['substr'](0x1)):document['getElementsByTagName'](_0x119333);

},'$new':function(_0x333168){
return document['createElement'](_0x333168);

},'copy':function(_0x15962b){
if(!_0x15962b||'object'!=typeof _0x15962b||_0x15962b instanceof HTMLElement||_0x15962b instanceof ig['Class'])return _0x15962b;
if(_0x15962b instanceof Array)for(var _0x22e7b6=[],_0x549bd2=0x0,_0xbad57b=_0x15962b['length'];
_0x549bd2<_0xbad57b;
_0x549bd2++)_0x22e7b6[_0x549bd2]=ig['copy'](_0x15962b[_0x549bd2]);
else for(_0x549bd2 in(_0x22e7b6={

},_0x15962b))_0x22e7b6[_0x549bd2]=ig['copy'](_0x15962b[_0x549bd2]);
return _0x22e7b6;

},'merge':function(_0x4dd253,_0x3a27a4){
for(var _0x22f0b8 in _0x3a27a4){
var _0x1d14e3=_0x3a27a4[_0x22f0b8];
if('object'!=typeof _0x1d14e3||_0x1d14e3 instanceof HTMLElement||_0x1d14e3 instanceof ig['Class']||null===_0x1d14e3)_0x4dd253[_0x22f0b8]=_0x1d14e3;
else{
if(!_0x4dd253[_0x22f0b8]||'object'!=typeof _0x4dd253[_0x22f0b8])_0x4dd253[_0x22f0b8]=_0x1d14e3 instanceof Array?[]:{

};
ig['merge'](_0x4dd253[_0x22f0b8],_0x1d14e3);

}
}return _0x4dd253;

},'ksort':function(_0x5b0042){
if(!_0x5b0042||'object'!=typeof _0x5b0042)return[];
var _0x1ed967=[],_0x2492b0=[],_0x4f79a2;
for(_0x4f79a2 in _0x5b0042)_0x1ed967['push'](_0x4f79a2);
_0x1ed967['sort']();
for(_0x4f79a2=0x0;
_0x4f79a2<_0x1ed967['length'];
_0x4f79a2++)_0x2492b0['push'](_0x5b0042[_0x1ed967[_0x4f79a2]]);
return _0x2492b0;

},'setVendorAttribute':function(_0x37d036,_0x572367,_0x475087){
var _0x457af8=_0x572367['charAt'](0x0)['toUpperCase']()+_0x572367['substr'](0x1);
_0x37d036[_0x572367]='undefined'!==typeof _0x37d036['imageSmoothingEnabled']?_0x37d036['ms'+_0x457af8]=_0x37d036['moz'+_0x457af8]=_0x37d036['o'+_0x457af8]=_0x475087:_0x37d036['ms'+_0x457af8]=_0x37d036['moz'+_0x457af8]=_0x37d036['webkit'+_0x457af8]=_0x37d036['o'+_0x457af8]=_0x475087;

},'getVendorAttribute':function(_0x364eb1,_0x587f61){
var _0x378572=_0x587f61['charAt'](0x0)['toUpperCase']()+_0x587f61['substr'](0x1);
return'undefined'!==typeof _0x364eb1['imageSmoothingEnabled']?_0x364eb1[_0x587f61]||_0x364eb1['ms'+_0x378572]||_0x364eb1['moz'+_0x378572]||_0x364eb1['o'+_0x378572]:_0x364eb1[_0x587f61]||_0x364eb1['ms'+_0x378572]||_0x364eb1['moz'+_0x378572]||_0x364eb1['webkit'+_0x378572]||_0x364eb1['o'+_0x378572];

},'normalizeVendorAttribute':function(_0x137110,_0x336fd2){
var _0x54c9aa=ig['getVendorAttribute'](_0x137110,_0x336fd2);
!_0x137110[_0x336fd2]&&_0x54c9aa&&(_0x137110[_0x336fd2]=_0x54c9aa);

},'getImagePixels':function(_0x345717,_0x3419ba,_0x283dcf,_0x3b0cbd,_0x3ff514){
var _0x3bb337=ig['$new']('canvas');
_0x3bb337['width']=_0x345717['width'];
_0x3bb337['height']=_0x345717['height'];
var _0x425059=_0x3bb337['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3bb337,_0x425059);
var _0x97c147=ig['getVendorAttribute'](_0x425059,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x425059,'getImageDataHD');
var _0x2ef09f=_0x345717['width']/_0x97c147,_0x308585=_0x345717['height']/_0x97c147;
_0x3bb337['width']=Math['ceil'](_0x2ef09f);
_0x3bb337['height']=Math['ceil'](_0x308585);
_0x425059['drawImage'](_0x345717,0x0,0x0,_0x2ef09f,_0x308585);
return 0x1===_0x97c147?_0x425059['getImageData'](_0x3419ba,_0x283dcf,_0x3b0cbd,_0x3ff514):_0x425059['getImageDataHD'](_0x3419ba,_0x283dcf,_0x3b0cbd,_0x3ff514);

},'module':function(_0x1120f1){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x1120f1]&&ig['modules'][_0x1120f1]['body'])throw'Module\x20\x27'+_0x1120f1+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x1120f1,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x1120f1]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0xdc6c){
ig['_current']['body']=_0xdc6c;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x3f1bfc){
ig['resources']['push'](_0x3f1bfc);

},'setNocache':function(_0x4219b5){
ig['nocache']=_0x4219b5?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x5077a8,_0x2960a7){
ig['modules'][_0x5077a8]={
'name':_0x5077a8,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x5a5ca2=ig['prefix']+ig['lib']+_0x5077a8['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x5adf25=ig['$new']('script');
_0x5adf25['type']='text/javascript';
_0x5adf25['src']=_0x5a5ca2;
_0x5adf25['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x5adf25['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x5077a8+'\x20at\x20'+_0x5a5ca2+'\x20required\x20from\x20'+_0x2960a7;

};
ig['$']('head')[0x0]['appendChild'](_0x5adf25);

},'_execModules':function(){
for(var _0x518e7f=!0x1,_0x31f0ea=0x0;
_0x31f0ea<ig['_loadQueue']['length'];
_0x31f0ea++){
for(var _0x3790db=ig['_loadQueue'][_0x31f0ea],_0x3457e6=!0x0,_0x2fa5d9=0x0;
_0x2fa5d9<_0x3790db['requires']['length'];
_0x2fa5d9++){
var _0x449427=_0x3790db['requires'][_0x2fa5d9];
ig['modules'][_0x449427]?ig['modules'][_0x449427]['loaded']||(_0x3457e6=!0x1):(_0x3457e6=!0x1,ig['_loadScript'](_0x449427,_0x3790db['name']));

}_0x3457e6&&_0x3790db['body']&&(ig['_loadQueue']['splice'](_0x31f0ea,0x1),_0x3790db['loaded']=!0x0,_0x3790db['body'](),_0x518e7f=!0x0,_0x31f0ea--);

}if(_0x518e7f)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x518e7f=[];
for(_0x31f0ea=0x0;
_0x31f0ea<ig['_loadQueue']['length'];
_0x31f0ea++){
_0x3457e6=[];
_0x449427=ig['_loadQueue'][_0x31f0ea]['requires'];
for(_0x2fa5d9=0x0;
_0x2fa5d9<_0x449427['length'];
_0x2fa5d9++)_0x3790db=ig['modules'][_0x449427[_0x2fa5d9]],(!_0x3790db||!_0x3790db['loaded'])&&_0x3457e6['push'](_0x449427[_0x2fa5d9]);
_0x518e7f['push'](ig['_loadQueue'][_0x31f0ea]['name']+'\x20(requires:\x20'+_0x3457e6['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x518e7f['join']('\x0a');

}
},'_DOMReady':function(){
if(!ig['modules']['dom.ready']['loaded']){
if(!document['body'])return setTimeout(ig['_DOMReady'],0xd);
ig['modules']['dom.ready']['loaded']=!0x0;
ig['_waitForOnload']--;
ig['_execModules']();

}return 0x0;

},'_boot':function(){
document['location']['href']['match'](/\?nocache/)&&ig['setNocache'](!0x0);
ig['ua']['pixelRatio']=_0x4714eb['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4714eb['innerWidth'],'height':_0x4714eb['innerHeight']
};
ig['ua']['screen']={
'width':_0x4714eb['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4714eb['screen']['availHeight']*ig['ua']['pixelRatio']
};
ig['ua']['iPhone']=/iPhone/i['test'](navigator['userAgent']);
ig['ua']['iPhone4']=ig['ua']['iPhone']&&0x2==ig['ua']['pixelRatio'];
ig['ua']['iPad']=/iPad/i['test'](navigator['userAgent']);
ig['ua']['android']=/android/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['is_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i['test'](navigator['userAgent']);
ig['ua']['is_safari_or_uiwebview']=/(iPhone|iPod|iPad).*AppleWebKit/i['test'](navigator['userAgent']);
ig['ua']['iOS']=ig['ua']['iPhone']||ig['ua']['iPad'];
ig['ua']['iOS6_tag']=/OS 6_/i['test'](navigator['userAgent']);
ig['ua']['iOS6']=(ig['ua']['iPhone']||ig['ua']['iPad'])&&ig['ua']['iOS6_tag'];
ig['ua']['iOSgt5']=ig['ua']['iOS']&&0x5<parseInt(navigator['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/)[0x1]);
ig['ua']['HTCONE']=/HTC_One/i['test'](navigator['userAgent']);
ig['ua']['winPhone']=/Windows Phone/i['test'](navigator['userAgent']);
ig['ua']['Kindle']=/Silk/i['test'](navigator['userAgent']);
ig['ua']['touchDevice']='ontouchstart'in _0x4714eb||_0x4714eb['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4714eb['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x4714eb,'requestAnimationFrame');
if(_0x4714eb['requestAnimationFrame']){
var _0x174068=0x1,_0x6f7980={

};
_0x4714eb['ig']['setAnimation']=function(_0x21e729){
var _0x224832=_0x174068++;
_0x6f7980[_0x224832]=!0x0;
var _0x57d9bc=function(){
_0x6f7980[_0x224832]&&(_0x4714eb['requestAnimationFrame'](_0x57d9bc),_0x21e729());

};
_0x4714eb['requestAnimationFrame'](_0x57d9bc);
return _0x224832;

};
_0x4714eb['ig']['clearAnimation']=function(_0x5c5753){
delete _0x6f7980[_0x5c5753];

};

}else _0x4714eb['ig']['setAnimation']=function(_0x4fc0f3){
return _0x4714eb['setInterval'](_0x4fc0f3,0x3e8/0x3c);

},_0x4714eb['ig']['clearAnimation']=function(_0x5bc1d7){
_0x4714eb['clearInterval'](_0x5bc1d7);

};
var _0xd72b1e=!0x1,_0x564113=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x424d96=0x0;
_0x4714eb['ig']['Class']=function(){

};
var _0x2d00a8=function(_0xfb1528){
var _0x1fb7e6=this['prototype'],_0x83c33f={

},_0x38dcb3;
for(_0x38dcb3 in _0xfb1528)'function'==typeof _0xfb1528[_0x38dcb3]&&'function'==typeof _0x1fb7e6[_0x38dcb3]&&_0x564113['test'](_0xfb1528[_0x38dcb3])?(_0x83c33f[_0x38dcb3]=_0x1fb7e6[_0x38dcb3],_0x1fb7e6[_0x38dcb3]=function(_0x574587,_0x3e7523){
return function(){
var _0x7e1b6f=this['parent'];
this['parent']=_0x83c33f[_0x574587];
var _0x10b30a=_0x3e7523['apply'](this,arguments);
this['parent']=_0x7e1b6f;
return _0x10b30a;

};

}(_0x38dcb3,_0xfb1528[_0x38dcb3])):_0x1fb7e6[_0x38dcb3]=_0xfb1528[_0x38dcb3];

};
_0x4714eb['ig']['Class']['extend']=function(_0x2c615d){
function _0x8761b0(){
if(!_0xd72b1e){
if(this['staticInstantiate']){
var _0x5db505=this['staticInstantiate']['apply'](this,arguments);
if(_0x5db505)return _0x5db505;

}for(var _0x34cf92 in this)'object'==typeof this[_0x34cf92]&&(this[_0x34cf92]=ig['copy'](this[_0x34cf92]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x36279c=this['prototype'];
_0xd72b1e=!0x0;
var _0x2dfdb0=new this();
_0xd72b1e=!0x1;
for(var _0x387a8d in _0x2c615d)_0x2dfdb0[_0x387a8d]='function'==typeof _0x2c615d[_0x387a8d]&&'function'==typeof _0x36279c[_0x387a8d]&&_0x564113['test'](_0x2c615d[_0x387a8d])?function(_0x3d32c8,_0x2daa73){
return function(){
var _0x5ce90b=this['parent'];
this['parent']=_0x36279c[_0x3d32c8];
var _0x1af56d=_0x2daa73['apply'](this,arguments);
this['parent']=_0x5ce90b;
return _0x1af56d;

};

}(_0x387a8d,_0x2c615d[_0x387a8d]):_0x2c615d[_0x387a8d];
_0x8761b0['prototype']=_0x2dfdb0;
_0x8761b0['prototype']['constructor']=_0x8761b0;
_0x8761b0['extend']=_0x4714eb['ig']['Class']['extend'];
_0x8761b0['inject']=_0x2d00a8;
_0x8761b0['classId']=_0x2dfdb0['classId']=++_0x424d96;
return _0x8761b0;

};
_0x4714eb['ImpactMixin']&&ig['merge'](ig,_0x4714eb['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x3ff72e){
return ig['Image']['cache'][_0x3ff72e]||null;

},'init':function(_0x39b1c7){
this['path']=_0x39b1c7;
this['load']();

},'load':function(_0x15d2fa){
this['loaded']?_0x15d2fa&&_0x15d2fa(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x15d2fa||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

},'reload':function(){
this['loaded']=!0x1;
this['data']=new Image();
this['data']['onload']=this['onload']['bind'](this);
this['data']['src']=this['path']+'?'+Date['now']();

},'onload':function(){
this['width']=this['data']['width'];
this['height']=this['data']['height'];
this['loaded']=!0x0;
0x1!=ig['system']['scale']&&this['resize'](ig['system']['scale']);
this['loadCallback']&&this['loadCallback'](this['path'],!0x0);

},'onerror':function(){
this['failed']=!0x0;
this['loadCallback']&&this['loadCallback'](this['path'],!0x1);

},'resize':function(_0x51eb17){
var _0x1ef9a5=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1f3c6b=this['width']*_0x51eb17,_0x41a52d=this['height']*_0x51eb17,_0x157f5d=ig['$new']('canvas');
_0x157f5d['width']=_0x1f3c6b;
_0x157f5d['height']=_0x41a52d;
for(var _0x29ff35=_0x157f5d['getContext']('2d'),_0x28d433=_0x29ff35['getImageData'](0x0,0x0,_0x1f3c6b,_0x41a52d),_0x3d098f=0x0;
_0x3d098f<_0x41a52d;
_0x3d098f++)for(var _0x2cdab6=0x0;
_0x2cdab6<_0x1f3c6b;
_0x2cdab6++){
var _0x2c0c38=0x4*(Math['floor'](_0x3d098f/_0x51eb17)*this['width']+Math['floor'](_0x2cdab6/_0x51eb17)),_0x460fee=0x4*(_0x3d098f*_0x1f3c6b+_0x2cdab6);
_0x28d433['data'][_0x460fee]=_0x1ef9a5['data'][_0x2c0c38];
_0x28d433['data'][_0x460fee+0x1]=_0x1ef9a5['data'][_0x2c0c38+0x1];
_0x28d433['data'][_0x460fee+0x2]=_0x1ef9a5['data'][_0x2c0c38+0x2];
_0x28d433['data'][_0x460fee+0x3]=_0x1ef9a5['data'][_0x2c0c38+0x3];

}_0x29ff35['putImageData'](_0x28d433,0x0,0x0);
this['data']=_0x157f5d;

},'draw':function(_0xc1ea6,_0x3f9d6e,_0x367c50,_0x2341bc,_0x4e7fcf,_0x35e3fb){
if(this['loaded']){
var _0x2459e0=ig['system']['scale'];
_0x4e7fcf=(_0x4e7fcf?_0x4e7fcf:this['width'])*_0x2459e0;
_0x35e3fb=(_0x35e3fb?_0x35e3fb:this['height'])*_0x2459e0;
ig['system']['context']['drawImage'](this['data'],_0x367c50?_0x367c50*_0x2459e0:0x0,_0x2341bc?_0x2341bc*_0x2459e0:0x0,_0x4e7fcf,_0x35e3fb,ig['system']['getDrawPos'](_0xc1ea6),ig['system']['getDrawPos'](_0x3f9d6e),_0x4e7fcf,_0x35e3fb);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x17f8af,_0xa52669,_0x30b558,_0x505abd,_0x3c36ff,_0x46a826,_0x5effb0){
_0x3c36ff=_0x3c36ff?_0x3c36ff:_0x505abd;
if(this['loaded']&&!(_0x505abd>this['width']||_0x3c36ff>this['height'])){
var _0x288404=ig['system']['scale'],_0x4f3976=Math['floor'](_0x505abd*_0x288404),_0x3ff86c=Math['floor'](_0x3c36ff*_0x288404),_0x599c2d=_0x46a826?-0x1:0x1,_0xb201b1=_0x5effb0?-0x1:0x1;
if(_0x46a826||_0x5effb0)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x599c2d,_0xb201b1);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x30b558*_0x505abd)%this['width']*_0x288404,Math['floor'](_0x30b558*_0x505abd/this['width'])*_0x3c36ff*_0x288404,_0x4f3976,_0x3ff86c,ig['system']['getDrawPos'](_0x17f8af)*_0x599c2d-(_0x46a826?_0x4f3976:0x0),ig['system']['getDrawPos'](_0xa52669)*_0xb201b1-(_0x5effb0?_0x3ff86c:0x0),_0x4f3976,_0x3ff86c);
(_0x46a826||_0x5effb0)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0xc0162a in ig['Image']['cache'])ig['Image']['cache'][_0xc0162a]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x3fa2a4){
this['_loadMetrics'](this['data']);
this['parent'](_0x3fa2a4);

},'widthForString':function(_0x177bf7){
if(-0x1!==_0x177bf7['indexOf']('\x0a')){
_0x177bf7=_0x177bf7['split']('\x0a');
for(var _0x27a25f=0x0,_0x292f9f=0x0;
_0x292f9f<_0x177bf7['length'];
_0x292f9f++)_0x27a25f=Math['max'](_0x27a25f,this['_widthForLine'](_0x177bf7[_0x292f9f]));
return _0x27a25f;

}return this['_widthForLine'](_0x177bf7);

},'_widthForLine':function(_0x536dbd){
for(var _0x2924fa=0x0,_0xa33fc9=0x0;
_0xa33fc9<_0x536dbd['length'];
_0xa33fc9++)_0x2924fa+=this['widthMap'][_0x536dbd['charCodeAt'](_0xa33fc9)-this['firstChar']]+this['letterSpacing'];
return _0x2924fa;

},'heightForString':function(_0xbdc261){
return _0xbdc261['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x355cc2,_0x327b9a,_0x382788,_0x16e3e4){
'string'!=typeof _0x355cc2&&(_0x355cc2=_0x355cc2['toString']());
if(-0x1!==_0x355cc2['indexOf']('\x0a')){
_0x355cc2=_0x355cc2['split']('\x0a');
for(var _0x103c59=this['height']+this['lineSpacing'],_0x3245f0=0x0;
_0x3245f0<_0x355cc2['length'];
_0x3245f0++)this['draw'](_0x355cc2[_0x3245f0],_0x327b9a,_0x382788+_0x3245f0*_0x103c59,_0x16e3e4);

}else{
if(_0x16e3e4==ig['Font']['ALIGN']['RIGHT']||_0x16e3e4==ig['Font']['ALIGN']['CENTER'])_0x3245f0=this['_widthForLine'](_0x355cc2),_0x327b9a-=_0x16e3e4==ig['Font']['ALIGN']['CENTER']?_0x3245f0/0x2:_0x3245f0;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x3245f0=0x0;
_0x3245f0<_0x355cc2['length'];
_0x3245f0++)_0x16e3e4=_0x355cc2['charCodeAt'](_0x3245f0),_0x327b9a+=this['_drawChar'](_0x16e3e4-this['firstChar'],_0x327b9a,_0x382788);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x355cc2['length'];

}
},'_drawChar':function(_0x4e63b9,_0x5c2efb,_0x87684){
if(!this['loaded']||0x0>_0x4e63b9||_0x4e63b9>=this['indices']['length'])return 0x0;
var _0x5364af=ig['system']['scale'],_0x36512b=this['widthMap'][_0x4e63b9]*_0x5364af,_0x5661ec=(this['height']-0x2)*_0x5364af;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4e63b9]*_0x5364af,0x0,_0x36512b,_0x5661ec,ig['system']['getDrawPos'](_0x5c2efb),ig['system']['getDrawPos'](_0x87684),_0x36512b,_0x5661ec);
return this['widthMap'][_0x4e63b9]+this['letterSpacing'];

},'_loadMetrics':function(_0x24c7f4){
this['height']=_0x24c7f4['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x412c7=ig['getImagePixels'](_0x24c7f4,0x0,_0x24c7f4['height']-0x1,_0x24c7f4['width'],0x1),_0x2c134f=0x0,_0x26c90a=0x0,_0x2e65b3=0x0;
_0x2e65b3<_0x24c7f4['width'];
_0x2e65b3++){
var _0x5a9633=0x4*_0x2e65b3+0x3;
0x7f<_0x412c7['data'][_0x5a9633]?_0x26c90a++:0x80>_0x412c7['data'][_0x5a9633]&&_0x26c90a&&(this['widthMap']['push'](_0x26c90a),this['indices']['push'](_0x2e65b3-_0x26c90a),_0x2c134f++,_0x26c90a=0x0);

}this['widthMap']['push'](_0x26c90a);
this['indices']['push'](_0x2e65b3-_0x26c90a);

}
});
ig['Font']['ALIGN']={
'LEFT':0x0,'RIGHT':0x1,'CENTER':0x2
};

});
ig['baked']=!0x0;
ig['module']('impact.sound')['defines'](function(){
ig['SoundManager']=ig['Class']['extend']({
'clips':{

},'volume':0x1,'format':null,'init':function(){
if(!ig['Sound']['enabled']||!window['Audio'])ig['Sound']['enabled']=!0x1;
else{
for(var _0x474c79=new Audio(),_0x3165c0=0x0;
_0x3165c0<ig['Sound']['use']['length'];
_0x3165c0++){
var _0x5ada69=ig['Sound']['use'][_0x3165c0];
if(_0x474c79['canPlayType'](_0x5ada69['mime'])){
this['format']=_0x5ada69;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x280631,_0x2e1581,_0x13d630){
var _0x41f8c5=ig['prefix']+_0x280631['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x280631]){
if(_0x2e1581&&this['clips'][_0x280631]['length']<ig['Sound']['channels'])for(_0x2e1581=this['clips'][_0x280631]['length'];
_0x2e1581<ig['Sound']['channels'];
_0x2e1581++){
var _0x3b5cf9=new Audio(_0x41f8c5);
_0x3b5cf9['load']();
this['clips'][_0x280631]['push'](_0x3b5cf9);

}return this['clips'][_0x280631][0x0];

}var _0x1d51ad=new Audio(_0x41f8c5);
_0x13d630&&(_0x1d51ad['addEventListener']('canplaythrough',function _0x17a093(_0x5047ad){
_0x1d51ad['removeEventListener']('canplaythrough',_0x17a093,!0x1);
_0x13d630(_0x280631,!0x0,_0x5047ad);

},!0x1),_0x1d51ad['addEventListener']('error',function(_0x1703fe){
_0x13d630(_0x280631,!0x1,_0x1703fe);

},!0x1));
_0x1d51ad['preload']='auto';
_0x1d51ad['load']();
this['clips'][_0x280631]=[_0x1d51ad];
if(_0x2e1581)for(_0x2e1581=0x1;
_0x2e1581<ig['Sound']['channels'];
_0x2e1581++)_0x3b5cf9=new Audio(_0x41f8c5),_0x3b5cf9['load'](),this['clips'][_0x280631]['push'](_0x3b5cf9);
return _0x1d51ad;

},'get':function(_0x3ee4c6){
_0x3ee4c6=this['clips'][_0x3ee4c6];
for(var _0x5b1404=0x0,_0x172abd;
_0x172abd=_0x3ee4c6[_0x5b1404++];
)if(_0x172abd['paused']||_0x172abd['ended'])return _0x172abd['ended']&&(_0x172abd['currentTime']=0x0),_0x172abd;
_0x3ee4c6[0x0]['pause']();
_0x3ee4c6[0x0]['currentTime']=0x0;
return _0x3ee4c6[0x0];

}
});
ig['Music']=ig['Class']['extend']({
'tracks':[],'namedTracks':{

},'currentTrack':null,'currentIndex':0x0,'random':!0x1,'_volume':0x1,'_loop':!0x1,'_fadeInterval':0x0,'_fadeTimer':null,'_endedCallbackBound':null,'init':function(){
this['_endedCallbackBound']=this['_endedCallback']['bind'](this);
Object['defineProperty']?(Object['defineProperty'](this,'volume',{
'get':this['getVolume']['bind'](this),'set':this['setVolume']['bind'](this)
}),Object['defineProperty'](this,'loop',{
'get':this['getLooping']['bind'](this),'set':this['setLooping']['bind'](this)
})):this['__defineGetter__']&&(this['__defineGetter__']('volume',this['getVolume']['bind'](this)),this['__defineSetter__']('volume',this['setVolume']['bind'](this)),this['__defineGetter__']('loop',this['getLooping']['bind'](this)),this['__defineSetter__']('loop',this['setLooping']['bind'](this)));

},'add':function(_0x1d482f,_0x316910){
if(ig['Sound']['enabled']){
var _0x4247fb=ig['soundManager']['load'](_0x1d482f instanceof ig['Sound']?_0x1d482f['path']:_0x1d482f,!0x1);
_0x4247fb['loop']=this['_loop'];
_0x4247fb['volume']=this['_volume'];
_0x4247fb['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x4247fb);
_0x316910&&(this['namedTracks'][_0x316910]=_0x4247fb);
this['currentTrack']||(this['currentTrack']=_0x4247fb);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x27c7b3){
if(_0x27c7b3&&this['namedTracks'][_0x27c7b3])_0x27c7b3=this['namedTracks'][_0x27c7b3],_0x27c7b3!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x27c7b3);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x203ee9){
this['_loop']=_0x203ee9;
for(var _0x36b486 in this['tracks'])this['tracks'][_0x36b486]['loop']=_0x203ee9;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x37824a){
this['_volume']=_0x37824a['limit'](0x0,0x1);
for(var _0x35f3e3 in this['tracks'])this['tracks'][_0x35f3e3]['volume']=this['_volume'];

},'fadeOut':function(_0x2454c8){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x2454c8),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x48e776=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x48e776?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x48e776;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x593b7b,_0x286f1d){
this['path']=_0x593b7b;
this['multiChannel']=!0x1!==_0x286f1d;
this['load']();

},'load':function(_0x170e25){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x170e25):ig['addResource'](this):_0x170e25&&_0x170e25(this['path'],!0x0);

},'play':function(){
ig['Sound']['enabled']&&(this['currentClip']=ig['soundManager']['get'](this['path']),this['currentClip']['volume']=ig['soundManager']['volume']*this['volume'],this['currentClip']['play']());

},'stop':function(){
this['currentClip']&&(this['currentClip']['pause'](),this['currentClip']['currentTime']=0x0);

}
});
ig['Sound']['FORMAT']={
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
};
ig['Sound']['use']=[ig['Sound']['FORMAT']['OGG'],ig['Sound']['FORMAT']['MP3']];
ig['Sound']['channels']=0x4;
ig['Sound']['enabled']=!0x0;

});
ig['baked']=!0x0;
ig['module']('impact.loader')['requires']('impact.image','impact.font','impact.sound')['defines'](function(){
ig['Loader']=ig['Class']['extend']({
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0xf3431f,_0x479a06){
this['gameClass']=_0xf3431f;
this['resources']=_0x479a06;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x297d0b=0x0;
_0x297d0b<this['resources']['length'];
_0x297d0b++)this['_unloaded']['push'](this['resources'][_0x297d0b]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x495a0e=0x0;
_0x495a0e<this['resources']['length'];
_0x495a0e++)this['loadResource'](this['resources'][_0x495a0e]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x197391){
_0x197391['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x52bec3,_0x5938df){
if(_0x5938df)this['_unloaded']['erase'](_0x52bec3);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x52bec3;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x20868b){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x20868b||0x0;

},'set':function(_0x9b9a05){
this['target']=_0x9b9a05||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x583191=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x583191;

},'delta':function(){
return(this['pausedAt']||ig['Timer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['Timer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['Timer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
});
ig['Timer']['_last']=0x0;
ig['Timer']['time']=Number['MIN_VALUE'];
ig['Timer']['timeScale']=0x1;
ig['Timer']['maxStep']=0.05;
ig['Timer']['step']=function(){
var _0x46fb81=Date['now']();
ig['Timer']['time']+=Math['min']((_0x46fb81-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x46fb81;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x3bb0e5,_0x3f4d7c,_0x2e5b08,_0x12c61,_0x264940){
this['fps']=_0x3f4d7c;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x3bb0e5);
this['resize'](_0x2e5b08,_0x12c61,_0x264940);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x49e493,_0x53c062,_0x2b8cc7){
this['width']=_0x49e493;
this['height']=_0x53c062;
this['scale']=_0x2b8cc7||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x160692){
this['running']?this['newGameClass']=_0x160692:this['setGameNow'](_0x160692);

},'setGameNow':function(_0x36b050){
ig['game']=new _0x36b050();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x6651b1){
if('function'==typeof _0x6651b1['run'])this['delegate']=_0x6651b1,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this));
this['running']=!0x0;

},'clear':function(_0x2cf134){
this['context']['fillStyle']=_0x2cf134;
this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step']();
ig['CustomTimer']['step']();
this['tick']=this['clock']['tick']();
this['delegate']['run']();
ig['input']['clearPressed']();
this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
});
ig['System']['DRAW']={
'AUTHENTIC':function(_0x512d1e){
return Math['round'](_0x512d1e)*this['scale'];

},'SMOOTH':function(_0x1280a4){
return Math['round'](_0x1280a4*this['scale']);

},'SUBPIXEL':function(_0x44915f){
return _0x44915f*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x12d993,_0x16ed34){
ig['setVendorAttribute'](_0x16ed34,'imageSmoothingEnabled',!0x1);
_0x12d993['style']['imageRendering']='-moz-crisp-edges';
_0x12d993['style']['imageRendering']='-o-crisp-edges';
_0x12d993['style']['imageRendering']='-webkit-optimize-contrast';
_0x12d993['style']['imageRendering']='crisp-edges';
_0x12d993['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3e909b,_0x438dff){
ig['setVendorAttribute'](_0x438dff,'imageSmoothingEnabled',!0x0);
_0x3e909b['style']['imageRendering']='';
_0x3e909b['style']['msInterpolationMode']='';

}
};
ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH'];

});
ig['baked']=!0x0;
ig['module']('impact.input')['defines'](function(){
ig['KEY']={
'MOUSE1':-0x1,'MOUSE2':-0x3,'MWHEEL_UP':-0x4,'MWHEEL_DOWN':-0x5,'BACKSPACE':0x8,'TAB':0x9,'ENTER':0xd,'PAUSE':0x13,'CAPS':0x14,'ESC':0x1b,'SPACE':0x20,'PAGE_UP':0x21,'PAGE_DOWN':0x22,'END':0x23,'HOME':0x24,'LEFT_ARROW':0x25,'UP_ARROW':0x26,'RIGHT_ARROW':0x27,'DOWN_ARROW':0x28,'INSERT':0x2d,'DELETE':0x2e,'_0':0x30,'_1':0x31,'_2':0x32,'_3':0x33,'_4':0x34,'_5':0x35,'_6':0x36,'_7':0x37,'_8':0x38,'_9':0x39,'A':0x41,'B':0x42,'C':0x43,'D':0x44,'E':0x45,'F':0x46,'G':0x47,'H':0x48,'I':0x49,'J':0x4a,'K':0x4b,'L':0x4c,'M':0x4d,'N':0x4e,'O':0x4f,'P':0x50,'Q':0x51,'R':0x52,'S':0x53,'T':0x54,'U':0x55,'V':0x56,'W':0x57,'X':0x58,'Y':0x59,'Z':0x5a,'NUMPAD_0':0x60,'NUMPAD_1':0x61,'NUMPAD_2':0x62,'NUMPAD_3':0x63,'NUMPAD_4':0x64,'NUMPAD_5':0x65,'NUMPAD_6':0x66,'NUMPAD_7':0x67,'NUMPAD_8':0x68,'NUMPAD_9':0x69,'MULTIPLY':0x6a,'ADD':0x6b,'SUBSTRACT':0x6d,'DECIMAL':0x6e,'DIVIDE':0x6f,'F1':0x70,'F2':0x71,'F3':0x72,'F4':0x73,'F5':0x74,'F6':0x75,'F7':0x76,'F8':0x77,'F9':0x78,'F10':0x79,'F11':0x7a,'F12':0x7b,'SHIFT':0x10,'CTRL':0x11,'ALT':0x12,'PLUS':0xbb,'COMMA':0xbc,'MINUS':0xbd,'PERIOD':0xbe
};
ig['Input']=ig['Class']['extend']({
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
var _0x1e51e9=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('wheel',_0x1e51e9,!0x1);
ig['system']['canvas']['addEventListener']('mousewheel',_0x1e51e9,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x1e51e9,!0x1);
ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1);
ig['ua']['touchDevice']&&(ig['system']['canvas']['addEventListener']('touchstart',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerDown',this['keydown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['keyup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['mousemove']['bind'](this),!0x1),ig['system']['canvas']['style']['msTouchAction']='none');

}
},'initKeyboard':function(){
this['isUsingKeyboard']||(this['isUsingKeyboard']=!0x0,window['addEventListener']('keydown',this['keydown']['bind'](this),!0x1),window['addEventListener']('keyup',this['keyup']['bind'](this),!0x1));

},'initAccelerometer':function(){
this['isUsingAccelerometer']||window['addEventListener']('devicemotion',this['devicemotion']['bind'](this),!0x1);

},'mousewheel':function(_0x332d61){
var _0x46d571=this['bindings'][0x0<(_0x332d61['wheelDelta']?_0x332d61['wheelDelta']:-0x1*_0x332d61['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x46d571&&(this['actions'][_0x46d571]=!0x0,this['presses'][_0x46d571]=!0x0,this['delayedKeyup'][_0x46d571]=!0x0,_0x332d61['stopPropagation'](),_0x332d61['preventDefault']());

},'mousemove':function(_0x1e286d){
var _0x2a6370=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2a6370=ig['system']['scale']*(_0x2a6370/ ig['system']['realWidth']),_0x34d1dd={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x34d1dd=ig['system']['canvas']['getBoundingClientRect']());
_0x1e286d=_0x1e286d['touches']?_0x1e286d['touches'][0x0]:_0x1e286d;
this['mouse']['x']=(_0x1e286d['clientX']-_0x34d1dd['left'])/_0x2a6370;
this['mouse']['y']=(_0x1e286d['clientY']-_0x34d1dd['top'])/_0x2a6370;

},'contextmenu':function(_0x2ac841){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x2ac841['stopPropagation'](),_0x2ac841['preventDefault']());

},'keydown':function(_0x1cf8cb){
var _0x49c1ab=_0x1cf8cb['target']['tagName'];
if(!('INPUT'==_0x49c1ab||'TEXTAREA'==_0x49c1ab))if(_0x49c1ab='keydown'==_0x1cf8cb['type']?_0x1cf8cb['keyCode']:0x2==_0x1cf8cb['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x1cf8cb['type']||'mousedown'==_0x1cf8cb['type'])&&this['mousemove'](_0x1cf8cb),_0x49c1ab=this['bindings'][_0x49c1ab])this['actions'][_0x49c1ab]=!0x0,this['locks'][_0x49c1ab]||(this['presses'][_0x49c1ab]=!0x0,this['locks'][_0x49c1ab]=!0x0),_0x1cf8cb['stopPropagation'](),_0x1cf8cb['preventDefault']();

},'keyup':function(_0x3bb01a){
var _0x29c15d=_0x3bb01a['target']['tagName'];
if(!('INPUT'==_0x29c15d||'TEXTAREA'==_0x29c15d))if(_0x29c15d=this['bindings']['keyup'==_0x3bb01a['type']?_0x3bb01a['keyCode']:0x2==_0x3bb01a['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x29c15d]=!0x0,_0x3bb01a['stopPropagation'](),_0x3bb01a['preventDefault']();

},'devicemotion':function(_0x54e82f){
this['accel']=_0x54e82f['accelerationIncludingGravity'];

},'bind':function(_0x1d4605,_0x449854){
0x0>_0x1d4605?this['initMouse']():0x0<_0x1d4605&&this['initKeyboard']();
this['bindings'][_0x1d4605]=_0x449854;

},'bindTouch':function(_0x7237f9,_0x546d50){
var _0x6a4c3=ig['$'](_0x7237f9),_0x24af9b=this;
_0x6a4c3['addEventListener']('touchstart',function(_0x218230){
_0x24af9b['touchStart'](_0x218230,_0x546d50);

},!0x1);
_0x6a4c3['addEventListener']('touchend',function(_0x42e708){
_0x24af9b['touchEnd'](_0x42e708,_0x546d50);

},!0x1);
_0x6a4c3['addEventListener']('MSPointerDown',function(_0x2cce9e){
_0x24af9b['touchStart'](_0x2cce9e,_0x546d50);

},!0x1);
_0x6a4c3['addEventListener']('MSPointerUp',function(_0x274a33){
_0x24af9b['touchEnd'](_0x274a33,_0x546d50);

},!0x1);

},'unbind':function(_0x8affb9){
this['delayedKeyup'][this['bindings'][_0x8affb9]]=!0x0;
this['bindings'][_0x8affb9]=null;

},'unbindAll':function(){
this['bindings']={

};
this['actions']={

};
this['presses']={

};
this['locks']={

};
this['delayedKeyup']={

};

},'state':function(_0x522ef4){
return this['actions'][_0x522ef4];

},'pressed':function(_0x431b99){
return this['presses'][_0x431b99];

},'released':function(_0x55d513){
return!!this['delayedKeyup'][_0x55d513];

},'clearPressed':function(){
for(var _0x2d865e in this['delayedKeyup'])this['actions'][_0x2d865e]=!0x1,this['locks'][_0x2d865e]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x4b1e7f,_0x2cbbc7){
this['actions'][_0x2cbbc7]=!0x0;
this['presses'][_0x2cbbc7]=!0x0;
_0x4b1e7f['stopPropagation']();
_0x4b1e7f['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5da0b4,_0x1c5eb7){
this['delayedKeyup'][_0x1c5eb7]=!0x0;
_0x5da0b4['stopPropagation']();
_0x5da0b4['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x2f11f7,_0x8ff082,_0x137e82,_0x1a51e7,_0x3fa96a,_0x4a97d6,_0x51ce72){
ig['system']=new ig['System'](_0x2f11f7,_0x137e82,_0x1a51e7,_0x3fa96a,_0x4a97d6||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
ig['splashLoader']=new(_0x51ce72||ig['Loader'])(_0x8ff082,ig['resources']);
ig['splashLoader']['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x50d743,_0x2965fd,_0x379bd3){
this['width']=_0x2965fd;
this['height']=_0x379bd3;
this['image']=new ig['Image'](_0x50d743);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x528cfb,_0x1868d6,_0x93e851,_0x1d1136){
this['sheet']=_0x528cfb;
this['pivot']={
'x':_0x528cfb['width']/0x2,'y':_0x528cfb['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x1868d6;
this['sequence']=_0x93e851;
this['stop']=!!_0x1d1136;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x4d30e4){
this['timer']['set'](this['frameTime']*-_0x4d30e4-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x181255=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x181255/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x181255%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x599999,_0x38f88e){
var _0x393785=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x599999>ig['system']['width']||_0x38f88e>ig['system']['height']||(0x0>_0x599999+_0x393785||0x0>_0x38f88e+_0x393785)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x599999,_0x38f88e,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x599999+this['pivot']['x']),ig['system']['getDrawPos'](_0x38f88e+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

}
});

});
ig['baked']=!0x0;
ig['module']('impact.entity')['requires']('impact.animation','impact.impact')['defines'](function(){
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
},'init':function(_0x3953eb,_0x328351,_0x315690){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x3953eb;
this['pos']['y']=this['last']['y']=_0x328351;
ig['merge'](this,_0x315690);

},'reset':function(_0x5b5251,_0xd588fc,_0x3ceeb6){
var _0x133da8=this['constructor']['prototype'];
this['pos']['x']=_0x5b5251;
this['pos']['y']=_0xd588fc;
this['last']['x']=_0x5b5251;
this['last']['y']=_0xd588fc;
this['vel']['x']=_0x133da8['vel']['x'];
this['vel']['y']=_0x133da8['vel']['y'];
this['accel']['x']=_0x133da8['accel']['x'];
this['accel']['y']=_0x133da8['accel']['y'];
this['health']=_0x133da8['health'];
this['_killed']=_0x133da8['_killed'];
this['standing']=_0x133da8['standing'];
this['type']=_0x133da8['type'];
this['checkAgainst']=_0x133da8['checkAgainst'];
this['collides']=_0x133da8['collides'];
ig['merge'](this,_0x3ceeb6);

},'addAnim':function(_0x3f8849,_0x32aeae,_0x4139d4,_0x24b4d8){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x3f8849+'\x20to.';
_0x32aeae=new ig['Animation'](this['animSheet'],_0x32aeae,_0x4139d4,_0x24b4d8);
this['anims'][_0x3f8849]=_0x32aeae;
this['currentAnim']||(this['currentAnim']=_0x32aeae);
return _0x32aeae;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x1cc0ec=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x1cc0ec);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x2e4592,_0x434986,_0x4dcc37,_0x40f435){
return _0x434986?(_0x2e4592+_0x434986*ig['system']['tick'])['limit'](-_0x40f435,_0x40f435):_0x4dcc37?(_0x434986=_0x4dcc37*ig['system']['tick'],0x0<_0x2e4592-_0x434986?_0x2e4592-_0x434986:0x0>_0x2e4592+_0x434986?_0x2e4592+_0x434986:0x0):_0x2e4592['limit'](-_0x40f435,_0x40f435);

},'handleMovementTrace':function(_0x3c74cc){
this['standing']=!0x1;
_0x3c74cc['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3c74cc['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3c74cc['collision']['slope']){
var _0x12bde1=_0x3c74cc['collision']['slope'];
if(0x0<this['bounciness']){
var _0x13c28f=this['vel']['x']*_0x12bde1['nx']+this['vel']['y']*_0x12bde1['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x12bde1['nx']*_0x13c28f)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x12bde1['ny']*_0x13c28f)*this['bounciness'];

}else _0x13c28f=(this['vel']['x']*_0x12bde1['x']+this['vel']['y']*_0x12bde1['y'])/(_0x12bde1['x']*_0x12bde1['x']+_0x12bde1['y']*_0x12bde1['y']),this['vel']['x']=_0x12bde1['x']*_0x13c28f,this['vel']['y']=_0x12bde1['y']*_0x13c28f,_0x12bde1=Math['atan2'](_0x12bde1['x'],_0x12bde1['y']),_0x12bde1>this['slopeStanding']['min']&&_0x12bde1<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x3c74cc['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x38517a){
this['health']-=_0x38517a;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x2b385c){
return!(this['pos']['x']>=_0x2b385c['pos']['x']+_0x2b385c['size']['x']||this['pos']['x']+this['size']['x']<=_0x2b385c['pos']['x']||this['pos']['y']>=_0x2b385c['pos']['y']+_0x2b385c['size']['y']||this['pos']['y']+this['size']['y']<=_0x2b385c['pos']['y']);

},'distanceTo':function(_0xaa9f1d){
var _0x1d8d7f=this['pos']['x']+this['size']['x']/0x2-(_0xaa9f1d['pos']['x']+_0xaa9f1d['size']['x']/0x2);
_0xaa9f1d=this['pos']['y']+this['size']['y']/0x2-(_0xaa9f1d['pos']['y']+_0xaa9f1d['size']['y']/0x2);
return Math['sqrt'](_0x1d8d7f*_0x1d8d7f+_0xaa9f1d*_0xaa9f1d);

},'angleTo':function(_0x59a57f){
return Math['atan2'](_0x59a57f['pos']['y']+_0x59a57f['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x59a57f['pos']['x']+_0x59a57f['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

},'check':function(){

},'collideWith':function(){

},'ready':function(){

},'erase':function(){

}
});
ig['Entity']['_lastId']=0x0;
ig['Entity']['COLLIDES']={
'NEVER':0x0,'LITE':0x1,'PASSIVE':0x2,'ACTIVE':0x4,'FIXED':0x8
};
ig['Entity']['TYPE']={
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3,'BUBBLE':0x4,'BLOCK':0x8,'FLYING_BUBBLE':0x10,'FALLING_BUBBLE':0x20
};
ig['Entity']['checkPair']=function(_0x1e5d41,_0x123058){
_0x1e5d41['checkAgainst']&_0x123058['type']&&_0x1e5d41['check'](_0x123058);
_0x123058['checkAgainst']&_0x1e5d41['type']&&_0x123058['check'](_0x1e5d41);
_0x1e5d41['collides']&&_0x123058['collides']&&_0x1e5d41['collides']+_0x123058['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x1e5d41,_0x123058);

};
ig['Entity']['solveCollision']=function(_0x5640bb,_0x3b5f15){
var _0x1f0a99=null;
if(_0x5640bb['collides']==ig['Entity']['COLLIDES']['LITE']||_0x3b5f15['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1f0a99=_0x5640bb;
else if(_0x3b5f15['collides']==ig['Entity']['COLLIDES']['LITE']||_0x5640bb['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x1f0a99=_0x3b5f15;
_0x5640bb['last']['x']+_0x5640bb['size']['x']>_0x3b5f15['last']['x']&&_0x5640bb['last']['x']<_0x3b5f15['last']['x']+_0x3b5f15['size']['x']?(_0x5640bb['last']['y']<_0x3b5f15['last']['y']?ig['Entity']['seperateOnYAxis'](_0x5640bb,_0x3b5f15,_0x1f0a99):ig['Entity']['seperateOnYAxis'](_0x3b5f15,_0x5640bb,_0x1f0a99),_0x5640bb['collideWith'](_0x3b5f15,'y'),_0x3b5f15['collideWith'](_0x5640bb,'y')):_0x5640bb['last']['y']+_0x5640bb['size']['y']>_0x3b5f15['last']['y']&&_0x5640bb['last']['y']<_0x3b5f15['last']['y']+_0x3b5f15['size']['y']&&(_0x5640bb['last']['x']<_0x3b5f15['last']['x']?ig['Entity']['seperateOnXAxis'](_0x5640bb,_0x3b5f15,_0x1f0a99):ig['Entity']['seperateOnXAxis'](_0x3b5f15,_0x5640bb,_0x1f0a99),_0x5640bb['collideWith'](_0x3b5f15,'x'),_0x3b5f15['collideWith'](_0x5640bb,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x199a70,_0x5fb4fc,_0x403ba3){
var _0x4b9f8e=_0x199a70['pos']['x']+_0x199a70['size']['x']-_0x5fb4fc['pos']['x'];
_0x403ba3?(_0x403ba3['vel']['x']=-_0x403ba3['vel']['x']*_0x403ba3['bounciness']+(_0x199a70===_0x403ba3?_0x5fb4fc:_0x199a70)['vel']['x'],_0x5fb4fc=ig['game']['collisionMap']['trace'](_0x403ba3['pos']['x'],_0x403ba3['pos']['y'],_0x403ba3==_0x199a70?-_0x4b9f8e:_0x4b9f8e,0x0,_0x403ba3['size']['x'],_0x403ba3['size']['y']),_0x403ba3['pos']['x']=_0x5fb4fc['pos']['x']):(_0x403ba3=(_0x199a70['vel']['x']-_0x5fb4fc['vel']['x'])/0x2,_0x199a70['vel']['x']=-_0x403ba3,_0x5fb4fc['vel']['x']=_0x403ba3,_0x403ba3=ig['game']['collisionMap']['trace'](_0x199a70['pos']['x'],_0x199a70['pos']['y'],-_0x4b9f8e/0x2,0x0,_0x199a70['size']['x'],_0x199a70['size']['y']),_0x199a70['pos']['x']=Math['floor'](_0x403ba3['pos']['x']),_0x199a70=ig['game']['collisionMap']['trace'](_0x5fb4fc['pos']['x'],_0x5fb4fc['pos']['y'],_0x4b9f8e/0x2,0x0,_0x5fb4fc['size']['x'],_0x5fb4fc['size']['y']),_0x5fb4fc['pos']['x']=Math['ceil'](_0x199a70['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x13e1ee,_0x267d1f,_0x1b970d){
var _0x3f3b7b=_0x13e1ee['pos']['y']+_0x13e1ee['size']['y']-_0x267d1f['pos']['y'];
if(_0x1b970d){
_0x267d1f=_0x13e1ee===_0x1b970d?_0x267d1f:_0x13e1ee;
_0x1b970d['vel']['y']=-_0x1b970d['vel']['y']*_0x1b970d['bounciness']+_0x267d1f['vel']['y'];
var _0x4b83ee=0x0;
_0x1b970d==_0x13e1ee&&Math['abs'](_0x1b970d['vel']['y']-_0x267d1f['vel']['y'])<_0x1b970d['minBounceVelocity']&&(_0x1b970d['standing']=!0x0,_0x4b83ee=_0x267d1f['vel']['x']*ig['system']['tick']);
_0x13e1ee=ig['game']['collisionMap']['trace'](_0x1b970d['pos']['x'],_0x1b970d['pos']['y'],_0x4b83ee,_0x1b970d==_0x13e1ee?-_0x3f3b7b:_0x3f3b7b,_0x1b970d['size']['x'],_0x1b970d['size']['y']);
_0x1b970d['pos']['y']=_0x13e1ee['pos']['y'];
_0x1b970d['pos']['x']=_0x13e1ee['pos']['x'];

}else ig['game']['gravity']&&(_0x267d1f['standing']||0x0<_0x13e1ee['vel']['y'])?(_0x1b970d=ig['game']['collisionMap']['trace'](_0x13e1ee['pos']['x'],_0x13e1ee['pos']['y'],0x0,-(_0x13e1ee['pos']['y']+_0x13e1ee['size']['y']-_0x267d1f['pos']['y']),_0x13e1ee['size']['x'],_0x13e1ee['size']['y']),_0x13e1ee['pos']['y']=_0x1b970d['pos']['y'],0x0<_0x13e1ee['bounciness']&&_0x13e1ee['vel']['y']>_0x13e1ee['minBounceVelocity']?_0x13e1ee['vel']['y']*=-_0x13e1ee['bounciness']:(_0x13e1ee['standing']=!0x0,_0x13e1ee['vel']['y']=0x0)):(_0x1b970d=(_0x13e1ee['vel']['y']-_0x267d1f['vel']['y'])/0x2,_0x13e1ee['vel']['y']=-_0x1b970d,_0x267d1f['vel']['y']=_0x1b970d,_0x4b83ee=_0x267d1f['vel']['x']*ig['system']['tick'],_0x1b970d=ig['game']['collisionMap']['trace'](_0x13e1ee['pos']['x'],_0x13e1ee['pos']['y'],_0x4b83ee,-_0x3f3b7b/0x2,_0x13e1ee['size']['x'],_0x13e1ee['size']['y']),_0x13e1ee['pos']['y']=_0x1b970d['pos']['y'],_0x13e1ee=ig['game']['collisionMap']['trace'](_0x267d1f['pos']['x'],_0x267d1f['pos']['y'],0x0,_0x3f3b7b/0x2,_0x267d1f['size']['x'],_0x267d1f['size']['y']),_0x267d1f['pos']['y']=_0x13e1ee['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x5a2539,_0x8cde65){
this['tilesize']=_0x5a2539;
this['data']=_0x8cde65;
this['height']=_0x8cde65['length'];
this['width']=_0x8cde65[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x38de45,_0x165b6d){
var _0x1e47e9=Math['floor'](_0x38de45/this['tilesize']),_0x13de03=Math['floor'](_0x165b6d/this['tilesize']);
return 0x0<=_0x1e47e9&&_0x1e47e9<this['width']&&0x0<=_0x13de03&&_0x13de03<this['height']?this['data'][_0x13de03][_0x1e47e9]:0x0;

},'setTile':function(_0x3acde3,_0x16a131,_0x401d3f){
_0x3acde3=Math['floor'](_0x3acde3/this['tilesize']);
_0x16a131=Math['floor'](_0x16a131/this['tilesize']);
0x0<=_0x3acde3&&_0x3acde3<this['width']&&0x0<=_0x16a131&&_0x16a131<this['height']&&(this['data'][_0x16a131][_0x3acde3]=_0x401d3f);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3982b8,_0x209c0f,_0x3791d5){
this['parent'](_0x3982b8,_0x209c0f);
this['tiledef']=_0x3791d5||ig['CollisionMap']['defaultTileDef'];
for(var _0x248dec in this['tiledef'])_0x248dec|0x0>this['lastSlope']&&(this['lastSlope']=_0x248dec|0x0);

},'trace':function(_0x1cbdd0,_0x316921,_0x1c1288,_0x104f93,_0x464bc8,_0x46136c){
var _0x2cd933={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1cbdd0,'y':_0x316921
},'tile':{
'x':0x0,'y':0x0
}
},_0x461ce1=Math['ceil'](Math['max'](Math['abs'](_0x1c1288),Math['abs'](_0x104f93))/this['tilesize']);
if(0x1<_0x461ce1)for(var _0x25e8fb=_0x1c1288/_0x461ce1,_0x518f8a=_0x104f93/_0x461ce1,_0x2a18d8=0x0;
_0x2a18d8<_0x461ce1&&(_0x25e8fb||_0x518f8a)&&!(this['_traceStep'](_0x2cd933,_0x1cbdd0,_0x316921,_0x25e8fb,_0x518f8a,_0x464bc8,_0x46136c,_0x1c1288,_0x104f93,_0x2a18d8),_0x1cbdd0=_0x2cd933['pos']['x'],_0x316921=_0x2cd933['pos']['y'],_0x2cd933['collision']['x']&&(_0x1c1288=_0x25e8fb=0x0),_0x2cd933['collision']['y']&&(_0x104f93=_0x518f8a=0x0),_0x2cd933['collision']['slope']);
_0x2a18d8++);
else this['_traceStep'](_0x2cd933,_0x1cbdd0,_0x316921,_0x1c1288,_0x104f93,_0x464bc8,_0x46136c,_0x1c1288,_0x104f93,0x0);
return _0x2cd933;

},'_traceStep':function(_0x12cd25,_0x3641fb,_0x26dce6,_0x30d876,_0x429d09,_0x51493b,_0x19cbb6,_0x5ef975,_0x1c5318,_0x337e45){
_0x12cd25['pos']['x']+=_0x30d876;
_0x12cd25['pos']['y']+=_0x429d09;
var _0x3f9573=0x0;
if(_0x30d876){
var _0x549991=0x0<_0x30d876?_0x51493b:0x0,_0x38f2d1=0x0>_0x30d876?this['tilesize']:0x0,_0x3f9573=Math['max'](Math['floor'](_0x26dce6/this['tilesize']),0x0),_0x5afa99=Math['min'](Math['ceil']((_0x26dce6+_0x19cbb6)/this['tilesize']),this['height']);
_0x30d876=Math['floor']((_0x12cd25['pos']['x']+_0x549991)/this['tilesize']);
var _0x17c126=Math['floor']((_0x3641fb+_0x549991)/this['tilesize']);
if(0x0<_0x337e45||_0x30d876==_0x17c126||0x0>_0x17c126||_0x17c126>=this['width'])_0x17c126=-0x1;
if(0x0<=_0x30d876&&_0x30d876<this['width'])for(var _0x286d52=_0x3f9573;
_0x286d52<_0x5afa99&&!(-0x1!=_0x17c126&&(_0x3f9573=this['data'][_0x286d52][_0x17c126],0x1<_0x3f9573&&_0x3f9573<=this['lastSlope']&&this['_checkTileDef'](_0x12cd25,_0x3f9573,_0x3641fb,_0x26dce6,_0x5ef975,_0x1c5318,_0x51493b,_0x19cbb6,_0x17c126,_0x286d52)));
_0x286d52++)if(_0x3f9573=this['data'][_0x286d52][_0x30d876],0x1==_0x3f9573||_0x3f9573>this['lastSlope']||0x1<_0x3f9573&&this['_checkTileDef'](_0x12cd25,_0x3f9573,_0x3641fb,_0x26dce6,_0x5ef975,_0x1c5318,_0x51493b,_0x19cbb6,_0x30d876,_0x286d52)){
if(0x1<_0x3f9573&&_0x3f9573<=this['lastSlope']&&_0x12cd25['collision']['slope'])break;
_0x12cd25['collision']['x']=!0x0;
_0x12cd25['tile']['x']=_0x3f9573;
_0x3641fb=_0x12cd25['pos']['x']=_0x30d876*this['tilesize']-_0x549991+_0x38f2d1;
_0x5ef975=0x0;
break;

}
}if(_0x429d09){
_0x549991=0x0<_0x429d09?_0x19cbb6:0x0;
_0x429d09=0x0>_0x429d09?this['tilesize']:0x0;
_0x3f9573=Math['max'](Math['floor'](_0x12cd25['pos']['x']/this['tilesize']),0x0);
_0x38f2d1=Math['min'](Math['ceil']((_0x12cd25['pos']['x']+_0x51493b)/this['tilesize']),this['width']);
_0x286d52=Math['floor']((_0x12cd25['pos']['y']+_0x549991)/this['tilesize']);
_0x5afa99=Math['floor']((_0x26dce6+_0x549991)/this['tilesize']);
if(0x0<_0x337e45||_0x286d52==_0x5afa99||0x0>_0x5afa99||_0x5afa99>=this['height'])_0x5afa99=-0x1;
if(0x0<=_0x286d52&&_0x286d52<this['height'])for(_0x30d876=_0x3f9573;
_0x30d876<_0x38f2d1&&!(-0x1!=_0x5afa99&&(_0x3f9573=this['data'][_0x5afa99][_0x30d876],0x1<_0x3f9573&&_0x3f9573<=this['lastSlope']&&this['_checkTileDef'](_0x12cd25,_0x3f9573,_0x3641fb,_0x26dce6,_0x5ef975,_0x1c5318,_0x51493b,_0x19cbb6,_0x30d876,_0x5afa99)));
_0x30d876++)if(_0x3f9573=this['data'][_0x286d52][_0x30d876],0x1==_0x3f9573||_0x3f9573>this['lastSlope']||0x1<_0x3f9573&&this['_checkTileDef'](_0x12cd25,_0x3f9573,_0x3641fb,_0x26dce6,_0x5ef975,_0x1c5318,_0x51493b,_0x19cbb6,_0x30d876,_0x286d52)){
if(0x1<_0x3f9573&&_0x3f9573<=this['lastSlope']&&_0x12cd25['collision']['slope'])break;
_0x12cd25['collision']['y']=!0x0;
_0x12cd25['tile']['y']=_0x3f9573;
_0x12cd25['pos']['y']=_0x286d52*this['tilesize']-_0x549991+_0x429d09;
break;

}
}
},'_checkTileDef':function(_0x6c3b51,_0xe70a55,_0x5e4e9e,_0x5b73b1,_0x585e46,_0x24d365,_0x205542,_0x3d0e85,_0x5bf2df,_0xb4990f){
var _0x39e30a=this['tiledef'][_0xe70a55];
if(!_0x39e30a)return!0x1;
_0xe70a55=(_0x39e30a[0x2]-_0x39e30a[0x0])*this['tilesize'];
var _0x2190dc=(_0x39e30a[0x3]-_0x39e30a[0x1])*this['tilesize'],_0x5c1457=_0x39e30a[0x4];
_0x205542=_0x5e4e9e+_0x585e46+(0x0>_0x2190dc?_0x205542:0x0)-(_0x5bf2df+_0x39e30a[0x0])*this['tilesize'];
_0x3d0e85=_0x5b73b1+_0x24d365+(0x0<_0xe70a55?_0x3d0e85:0x0)-(_0xb4990f+_0x39e30a[0x1])*this['tilesize'];
if(0x0<_0xe70a55*_0x3d0e85-_0x2190dc*_0x205542){
if(0x0>_0x585e46*-_0x2190dc+_0x24d365*_0xe70a55)return _0x5c1457;
_0x5bf2df=Math['sqrt'](_0xe70a55*_0xe70a55+_0x2190dc*_0x2190dc);
_0xb4990f=_0x2190dc/_0x5bf2df;
_0x5bf2df=-_0xe70a55/_0x5bf2df;
var _0x4607b0=_0x205542*_0xb4990f+_0x3d0e85*_0x5bf2df,_0x39e30a=_0xb4990f*_0x4607b0,_0x4607b0=_0x5bf2df*_0x4607b0;
if(_0x39e30a*_0x39e30a+_0x4607b0*_0x4607b0>=_0x585e46*_0x585e46+_0x24d365*_0x24d365)return _0x5c1457||0.5>_0xe70a55*(_0x3d0e85-_0x24d365)-_0x2190dc*(_0x205542-_0x585e46);
_0x6c3b51['pos']['x']=_0x5e4e9e+_0x585e46-_0x39e30a;
_0x6c3b51['pos']['y']=_0x5b73b1+_0x24d365-_0x4607b0;
_0x6c3b51['collision']['slope']={
'x':_0xe70a55,'y':_0x2190dc,'nx':_0xb4990f,'ny':_0x5bf2df
};
return!0x0;

}return!0x1;

}
});
var _0x4cc064=0x1/0x3,_0xd985bf=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0xd985bf,!0x0],6:[0x0,_0xd985bf,0x1,_0x4cc064,!0x0],7:[0x0,_0x4cc064,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0xd985bf,0x1,0x1,0x0,!0x0],43:[_0x4cc064,0x1,_0xd985bf,0x0,!0x0],54:[0x0,0x1,_0x4cc064,0x0,!0x0],27:[0x0,0x0,0x1,_0x4cc064,!0x0],28:[0x0,_0x4cc064,0x1,_0xd985bf,!0x0],29:[0x0,_0xd985bf,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x4cc064,0x1,!0x0],44:[_0x4cc064,0x0,_0xd985bf,0x1,!0x0],55:[_0xd985bf,0x0,0x1,0x1,!0x0],16:[0x1,_0x4cc064,0x0,0x0,!0x0],17:[0x1,_0xd985bf,0x0,_0x4cc064,!0x0],18:[0x1,0x1,0x0,_0xd985bf,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x4cc064,0x1,0x0,0x0,!0x0],41:[_0xd985bf,0x1,_0x4cc064,0x0,!0x0],52:[0x1,0x1,_0xd985bf,0x0,!0x0],38:[0x1,_0xd985bf,0x0,0x1,!0x0],39:[0x1,_0x4cc064,0x0,_0xd985bf,!0x0],40:[0x1,0x0,0x0,_0x4cc064,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0xd985bf,0x1,!0x0],42:[_0xd985bf,0x0,_0x4cc064,0x1,!0x0],53:[_0x4cc064,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3b6a1d,_0x3e9a81,_0x824f1a,_0x67382d){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3b6a1d+_0x824f1a,'y':_0x3e9a81+_0x67382d
},'tile':{
'x':0x0,'y':0x0
}
};

}
};

});
ig['baked']=!0x0;
ig['module']('impact.background-map')['requires']('impact.map','impact.image')['defines'](function(){
ig['BackgroundMap']=ig['Map']['extend']({
'tiles':null,'scroll':{
'x':0x0,'y':0x0
},'distance':0x1,'repeat':!0x1,'tilesetName':'','foreground':!0x1,'enabled':!0x0,'preRender':!0x1,'preRenderedChunks':null,'chunkSize':0x200,'debugChunks':!0x1,'anims':{

},'init':function(_0xd0640f,_0x1540bc,_0x385ede){
this['parent'](_0xd0640f,_0x1540bc);
this['setTileset'](_0x385ede);

},'setTileset':function(_0x5a2304){
this['tilesetName']=_0x5a2304 instanceof ig['Image']?_0x5a2304['path']:_0x5a2304;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x31379d,_0x29e2d2){
this['scroll']['x']=_0x31379d/this['distance'];
this['scroll']['y']=_0x29e2d2/this['distance'];

},'preRenderMapToChunks':function(){
var _0x2b8b26=this['width']*this['tilesize']*ig['system']['scale'],_0x485b29=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x2b8b26,_0x485b29),this['chunkSize']);
var _0x43f7a3=Math['ceil'](_0x2b8b26/this['chunkSize']),_0xe9e188=Math['ceil'](_0x485b29/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x587b1d=0x0;
_0x587b1d<_0xe9e188;
_0x587b1d++){
this['preRenderedChunks'][_0x587b1d]=[];
for(var _0x5a5615=0x0;
_0x5a5615<_0x43f7a3;
_0x5a5615++)this['preRenderedChunks'][_0x587b1d][_0x5a5615]=this['preRenderChunk'](_0x5a5615,_0x587b1d,_0x5a5615==_0x43f7a3-0x1?_0x2b8b26-_0x5a5615*this['chunkSize']:this['chunkSize'],_0x587b1d==_0xe9e188-0x1?_0x485b29-_0x587b1d*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x364c10,_0x449f87,_0x35660f,_0x26e2fc){
var _0x1a7031=_0x35660f/this['tilesize']/ ig['system']['scale']+0x1,_0x3e7be6=_0x26e2fc/this['tilesize']/ ig['system']['scale']+0x1,_0x1e1aac=_0x364c10*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1eed10=_0x449f87*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x364c10=Math['floor'](_0x364c10*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x449f87=Math['floor'](_0x449f87*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x3f688a=ig['$new']('canvas');
_0x3f688a['width']=_0x35660f;
_0x3f688a['height']=_0x26e2fc;
_0x3f688a['retinaResolutionEnabled']=!0x1;
_0x26e2fc=_0x3f688a['getContext']('2d');
ig['System']['scaleMode'](_0x3f688a,_0x26e2fc);
_0x35660f=ig['system']['context'];
ig['system']['context']=_0x26e2fc;
for(_0x26e2fc=0x0;
_0x26e2fc<_0x1a7031;
_0x26e2fc++)for(var _0x53bb25=0x0;
_0x53bb25<_0x3e7be6;
_0x53bb25++)if(_0x26e2fc+_0x364c10<this['width']&&_0x53bb25+_0x449f87<this['height']){
var _0x22983d=this['data'][_0x53bb25+_0x449f87][_0x26e2fc+_0x364c10];
_0x22983d&&this['tiles']['drawTile'](_0x26e2fc*this['tilesize']-_0x1e1aac,_0x53bb25*this['tilesize']-_0x1eed10,_0x22983d-0x1,this['tilesize']);

}ig['system']['context']=_0x35660f;
return _0x3f688a;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5f9e55=ig['system']['getDrawPos'](this['scroll']['x']),_0x549d83=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x9454e7=this['width']*this['tilesize']*ig['system']['scale'],_0x5f9e55=(_0x5f9e55%_0x9454e7+_0x9454e7)%_0x9454e7,_0x9454e7=this['height']*this['tilesize']*ig['system']['scale'],_0x549d83=(_0x549d83%_0x9454e7+_0x9454e7)%_0x9454e7;
var _0x9454e7=Math['max'](Math['floor'](_0x5f9e55/this['chunkSize']),0x0),_0x5540d0=Math['max'](Math['floor'](_0x549d83/this['chunkSize']),0x0),_0x88a3b2=Math['ceil']((_0x5f9e55+ig['system']['realWidth'])/this['chunkSize']),_0x3709cc=Math['ceil']((_0x549d83+ig['system']['realHeight'])/this['chunkSize']),_0x48b049=this['preRenderedChunks'][0x0]['length'],_0x464065=this['preRenderedChunks']['length'];
this['repeat']||(_0x88a3b2=Math['min'](_0x88a3b2,_0x48b049),_0x3709cc=Math['min'](_0x3709cc,_0x464065));
for(var _0x49a581=0x0;
_0x5540d0<_0x3709cc;
_0x5540d0++){
for(var _0x1747cd=0x0,_0x84ba6=_0x9454e7;
_0x84ba6<_0x88a3b2;
_0x84ba6++){
var _0x5d33d7=this['preRenderedChunks'][_0x5540d0%_0x464065][_0x84ba6%_0x48b049],_0x26a0cc=-_0x5f9e55+_0x84ba6*this['chunkSize']-_0x1747cd,_0xc076c6=-_0x549d83+_0x5540d0*this['chunkSize']-_0x49a581;
ig['system']['context']['drawImage'](_0x5d33d7,_0x26a0cc,_0xc076c6);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x26a0cc,_0xc076c6,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x5d33d7['width']<this['chunkSize']&&_0x26a0cc+_0x5d33d7['width']<ig['system']['realWidth']&&(_0x1747cd+=this['chunkSize']-_0x5d33d7['width'],_0x88a3b2++);

}this['repeat']&&_0x5d33d7['height']<this['chunkSize']&&_0xc076c6+_0x5d33d7['height']<ig['system']['realHeight']&&(_0x49a581+=this['chunkSize']-_0x5d33d7['height'],_0x3709cc++);

}
},'drawTiled':function(){
for(var _0x1dcbdc=0x0,_0x23a3be=null,_0x23bca8=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x4fac2b=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x333ea0=this['scroll']['x']%this['tilesize'],_0xfec168=this['scroll']['y']%this['tilesize'],_0x3e949b=-_0x333ea0-this['tilesize'],_0x333ea0=ig['system']['width']+this['tilesize']-_0x333ea0,_0x3e9143=ig['system']['height']+this['tilesize']-_0xfec168,_0x1a7027=-0x1,_0xfec168=-_0xfec168-this['tilesize'];
_0xfec168<_0x3e9143;
_0x1a7027++,_0xfec168+=this['tilesize']){
var _0x502f56=_0x1a7027+_0x4fac2b;
if(_0x502f56>=this['height']||0x0>_0x502f56){
if(!this['repeat'])continue;
_0x502f56=(_0x502f56%this['height']+this['height'])%this['height'];

}for(var _0x1bb084=-0x1,_0x5bfb5a=_0x3e949b;
_0x5bfb5a<_0x333ea0;
_0x1bb084++,_0x5bfb5a+=this['tilesize']){
_0x1dcbdc=_0x1bb084+_0x23bca8;
if(_0x1dcbdc>=this['width']||0x0>_0x1dcbdc){
if(!this['repeat'])continue;
_0x1dcbdc=(_0x1dcbdc%this['width']+this['width'])%this['width'];

}if(_0x1dcbdc=this['data'][_0x502f56][_0x1dcbdc])(_0x23a3be=this['anims'][_0x1dcbdc-0x1])?_0x23a3be['draw'](_0x5bfb5a,_0xfec168):this['tiles']['drawTile'](_0x5bfb5a,_0xfec168,_0x1dcbdc-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#000000','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'];
ig['game']=this;
return null;

},'loadLevel':function(_0x5deb59){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x3b5bb9=0x0;
_0x3b5bb9<_0x5deb59['entities']['length'];
_0x3b5bb9++){
var _0x2ecb46=_0x5deb59['entities'][_0x3b5bb9];
this['spawnEntity'](_0x2ecb46['type'],_0x2ecb46['x'],_0x2ecb46['y'],_0x2ecb46['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x3b5bb9=0x0;
_0x3b5bb9<_0x5deb59['layer']['length'];
_0x3b5bb9++)if(_0x2ecb46=_0x5deb59['layer'][_0x3b5bb9],'collision'==_0x2ecb46['name'])this['collisionMap']=new ig['CollisionMap'](_0x2ecb46['tilesize'],_0x2ecb46['data']);
else{
var _0x53a869=new ig['BackgroundMap'](_0x2ecb46['tilesize'],_0x2ecb46['data'],_0x2ecb46['tilesetName']);
_0x53a869['anims']=this['backgroundAnims'][_0x2ecb46['tilesetName']]||{

};
_0x53a869['repeat']=_0x2ecb46['repeat'];
_0x53a869['distance']=_0x2ecb46['distance'];
_0x53a869['foreground']=!!_0x2ecb46['foreground'];
_0x53a869['preRender']=!!_0x2ecb46['preRender'];
_0x53a869['name']=_0x2ecb46['name'];
this['backgroundMaps']['push'](_0x53a869);

}for(_0x3b5bb9=0x0;
_0x3b5bb9<this['entities']['length'];
_0x3b5bb9++)this['entities'][_0x3b5bb9]['ready']();

},'loadLevelDeferred':function(_0x2b1788){
this['_levelToLoad']=_0x2b1788;

},'getMapByName':function(_0x13fb49){
if('collision'==_0x13fb49)return this['collisionMap'];
for(var _0x44ce5c=0x0;
_0x44ce5c<this['backgroundMaps']['length'];
_0x44ce5c++)if(this['backgroundMaps'][_0x44ce5c]['name']==_0x13fb49)return this['backgroundMaps'][_0x44ce5c];
return null;

},'getEntityByName':function(_0x4f1650){
return this['namedEntities'][_0x4f1650];

},'getEntitiesByType':function(_0x4ffe00){
_0x4ffe00='string'===typeof _0x4ffe00?ig['global'][_0x4ffe00]:_0x4ffe00;
for(var _0x21f270=[],_0x59cdf2=0x0;
_0x59cdf2<this['entities']['length'];
_0x59cdf2++){
var _0x312319=this['entities'][_0x59cdf2];
_0x312319 instanceof _0x4ffe00&&!_0x312319['_killed']&&_0x21f270['push'](_0x312319);

}return _0x21f270;

},'spawnEntity':function(_0x29b47a,_0x3af115,_0xa4c1cc,_0x1b4a52){
var _0x312825='string'===typeof _0x29b47a?ig['global'][_0x29b47a]:_0x29b47a;
if(!_0x312825)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x29b47a;
_0x29b47a=new _0x312825(_0x3af115,_0xa4c1cc,_0x1b4a52||{

});
this['entities']['push'](_0x29b47a);
_0x29b47a['name']&&(this['namedEntities'][_0x29b47a['name']]=_0x29b47a);
return _0x29b47a;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x4fcc10){
_0x4fcc10['name']&&delete this['namedEntities'][_0x4fcc10['name']];
_0x4fcc10['_killed']=!0x0;
_0x4fcc10['type']=ig['Entity']['TYPE']['NONE'];
_0x4fcc10['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x4fcc10['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x4fcc10);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x451852=0x0;
_0x451852<this['_deferredKill']['length'];
_0x451852++)this['_deferredKill'][_0x451852]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x451852]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x44144c in this['backgroundAnims']){
var _0x451852=this['backgroundAnims'][_0x44144c],_0x232374;
for(_0x232374 in _0x451852)_0x451852[_0x232374]['update']();

}
},'updateEntities':function(){
for(var _0x265590=0x0;
_0x265590<this['entities']['length'];
_0x265590++){
var _0x53266=this['entities'][_0x265590];
_0x53266['_killed']||_0x53266['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x51a59e;
for(_0x51a59e=0x0;
_0x51a59e<this['backgroundMaps']['length'];
_0x51a59e++){
var _0x365476=this['backgroundMaps'][_0x51a59e];
if(_0x365476['foreground'])break;
_0x365476['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x365476['draw']();

}this['drawEntities']();
for(_0x51a59e;
_0x51a59e<this['backgroundMaps']['length'];
_0x51a59e++)_0x365476=this['backgroundMaps'][_0x51a59e],_0x365476['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x365476['draw']();

},'drawEntities':function(){
for(var _0x34534f=0x0;
_0x34534f<this['entities']['length'];
_0x34534f++)this['entities'][_0x34534f]['draw']();

},'checkEntities':function(){
for(var _0x251164={

},_0x1ff9f5=0x0;
_0x1ff9f5<this['entities']['length'];
_0x1ff9f5++){
var _0x4310dc=this['entities'][_0x1ff9f5];
if(!(_0x4310dc['type']==ig['Entity']['TYPE']['NONE']&&_0x4310dc['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x4310dc['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x20e52d={

},_0x3630a2=Math['floor'](_0x4310dc['pos']['y']/this['cellSize']),_0x5c7a79=Math['floor']((_0x4310dc['pos']['x']+_0x4310dc['size']['x'])/this['cellSize'])+0x1,_0x4db812=Math['floor']((_0x4310dc['pos']['y']+_0x4310dc['size']['y'])/this['cellSize'])+0x1,_0x3398a7=Math['floor'](_0x4310dc['pos']['x']/this['cellSize']);
_0x3398a7<_0x5c7a79;
_0x3398a7++)for(var _0x41694e=_0x3630a2;
_0x41694e<_0x4db812;
_0x41694e++)if(_0x251164[_0x3398a7])if(_0x251164[_0x3398a7][_0x41694e]){
for(var _0x206826=_0x251164[_0x3398a7][_0x41694e],_0x5c5032=0x0;
_0x5c5032<_0x206826['length'];
_0x5c5032++)_0x4310dc['touches'](_0x206826[_0x5c5032])&&!_0x20e52d[_0x206826[_0x5c5032]['id']]&&(_0x20e52d[_0x206826[_0x5c5032]['id']]=!0x0,ig['Entity']['checkPair'](_0x4310dc,_0x206826[_0x5c5032]));
_0x206826['push'](_0x4310dc);

}else _0x251164[_0x3398a7][_0x41694e]=[_0x4310dc];
else _0x251164[_0x3398a7]={

},_0x251164[_0x3398a7][_0x41694e]=[_0x4310dc];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x4059fc,_0x51ce31){
return _0x4059fc['zIndex']-_0x51ce31['zIndex'];

},'POS_X':function(_0x70a057,_0x2c2d78){
return _0x70a057['pos']['x']+_0x70a057['size']['x']-(_0x2c2d78['pos']['x']+_0x2c2d78['size']['x']);

},'POS_Y':function(_0x1a1096,_0x5d495b){
return _0x1a1096['pos']['y']+_0x1a1096['size']['y']-(_0x5d495b['pos']['y']+_0x5d495b['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('game.data')['requires']('impact.image')['defines'](function(){
FLOAT_DELTA=0.1;
_GAME_FONTS={
'montserrat':'montserrat','gothamRoundedBold':'gothamRoundedBold','junegull':'junegull'
};
IPHONE_X_RATIO=0x177/0x32c;
DESIGN_WIDTH=0x2d0;
DESIGN_HEIGHT=0x3c0;
SIZE_LANDSCAPE=0x3a8;
SIZE_PORTRAIT=0x360;
TOP_TEXT_SIZE=0x28;
_GAME_SETTINGS={
'TILE_MAP_DROP_ALL_BUBBLE_TIMEOUT':0x5,'TILE_MAP_HITTED_MOVE_BACK_DISTANCE':0xf,'TILE_MAP_HITTED_MOVE_BACK_TIME':0.1,'TILE_MAP_HITTED_MOVE_BACK_DELAY_TIME':0.1,'TILE_MAP_MOVE_SPEED':0x32,'TILE_MAP_MIN_MOVE_SPEED':0x19,'TILE_MAP_START_ROWS':0x4,'TILE_MAP_DEADLINE_ROWS':0x9,'TILE_MAP_VISIBLE_ROWS':0xd,'ROWS_TO_DEADLINE_ALERT':0x3,'ROWS_TO_DEADLINE_ALERT_STOP_FLASH':0x1,'TILE_MAP_MAX_ROW_IMMORTAL':0xc,'BUBBLE_SPEED':0x5dc,'BUBBLE_SWAP_TIME':0.1,'BUBBLE_DROP_ANIMATION_TIME':0.2,'NUMBER_BUBBLES_TO_POP':0x3,'TILE_MAP_MAX_COL':0xa,'BUBBLE_SIZE':0x48,'BUBBLE_ROW_DISTANCE_PERCENT':0.9,'TEXT_CHANGE_TIME':0.25,'COUNT_DOWN_TIME':0x3,'TEXT_HIDE_TIME':0x1,'TEXT_FLY_DISTANCE':{
'x':0x0,'y':-0xa
},'TEXT_FLY_TIME':0x1,'POP_DELAY':0.075,'BUBBLE_SHOW_TIME':0.5,'TEXT_LEVEL_CLEAR_TIME':0x1,'NEXT_LEVEL_BONUS_TIME_PROCESS_TIME':1.5,'NEXT_LEVEL_TIME_BONUS':0x2710,'NEXT_LEVEL_CLEAR_BONUS':0x2710,'PW_FREEZE_PERCENT':0.5,'PW_FREEZE_TIME':0xa,'PW_RAINBOW_BUBBLES':0x5,'BUBBLE_PUSH_BACK_SCALE_TIME':0.1,'BUBBLE_PUSH_BACK_SCALE_PERCENT_1':-0x4,'BUBBLE_PUSH_BACK_SCALE_PERCENT_2':-0x2,'BACKGROUND_SWITCH_TIME':0x1,'BACKGROUND_CHANGE_TIME':0x2,'RESET_LEVEL_TIME':0x1,'INIT_LEVEL_TIME':0x1,'HOME_TO_GAME_TIME':0.5
};
TEST_TIME=0x19;
TEST_DATA=[[0x63,0x4,0x4,0x4,0x4,0x4,0x65,0x4,0x4,0x4],[0x4,0x4,0x4,0x4,0x4,0x65,0x4,0x4,0x4],[0x4,0x4,0x4,0x4,0x65,0x3,0x3,0x3,0x3,0x3],[0x3,0x3,0x3,0x3,0x65,0x3,0x3,0x3,0x3]];
_LEVEL_DATA=[{
'TIME':0x23,'ROW':0x5,'TYPES_OF_BUBBLE':0x3,'POWER_UP':[],'RANDOM_POWER_UP':0x0,'TUTORIAL':[0x63]
},{
'TIME':0x23,'ROW':0x5,'TYPES_OF_BUBBLE':0x3,'POWER_UP':[0x64],'RANDOM_POWER_UP':0x1,'TUTORIAL':[0x64],'TUTORIAL_ROW':0x2
},{
'TIME':0x23,'ROW':0x5,'TYPES_OF_BUBBLE':0x3,'POWER_UP':[0x65],'RANDOM_POWER_UP':0x1,'TUTORIAL':[0x65],'TUTORIAL_ROW':0x2
},{
'TIME':0x2d,'ROW':0x7,'TYPES_OF_BUBBLE':0x3,'POWER_UP':[0x66],'RANDOM_POWER_UP':0x1,'TUTORIAL':[0x66],'TUTORIAL_ROW':0x4
},{
'TIME':0x2d,'ROW':0x7,'TYPES_OF_BUBBLE':0x3,'POWER_UP':[0x67],'RANDOM_POWER_UP':0x1,'TUTORIAL':[0x409,0x67],'TUTORIAL_ROW':0x4
},{
'TIME':0x32,'ROW':0x9,'TYPES_OF_BUBBLE':0x3,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x2
},{
'TIME':0x32,'ROW':0x9,'TYPES_OF_BUBBLE':0x4,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x3
},{
'TIME':0x32,'ROW':0x9,'TYPES_OF_BUBBLE':0x4,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x3
},{
'TIME':0x37,'ROW':0xb,'TYPES_OF_BUBBLE':0x4,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x3
},{
'TIME':0x37,'ROW':0xb,'TYPES_OF_BUBBLE':0x4,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x3
},{
'TIME':0x3c,'ROW':0xd,'TYPES_OF_BUBBLE':0x5,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x4
},{
'TIME':0x3c,'ROW':0xd,'TYPES_OF_BUBBLE':0x5,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x4
},{
'TIME':0x46,'ROW':0xf,'TYPES_OF_BUBBLE':0x5,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x4
},{
'TIME':0x46,'ROW':0xf,'TYPES_OF_BUBBLE':0x5,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x4
}];
_ENDLESS_LEVEL_DATA={
'TIME':0x50,'ROW':0x11,'TYPES_OF_BUBBLE':0x6,'POWER_UP':[0x64,0x65,0x66,0x67],'RANDOM_POWER_UP':0x5
};
BUBBLE_SET=[{
'ID_0':new ig['Image']('media/graphics/game/game/bubble/immortal.png'),'ID_1':new ig['Image']('media/graphics/game/game/bubble/bb1.png'),'ID_2':new ig['Image']('media/graphics/game/game/bubble/bb4.png'),'ID_3':new ig['Image']('media/graphics/game/game/bubble/bb5.png'),'ID_4':new ig['Image']('media/graphics/game/game/bubble/bb2.png'),'ID_5':new ig['Image']('media/graphics/game/game/bubble/bb6.png'),'ID_6':new ig['Image']('media/graphics/game/game/bubble/bb7.png'),'ID_7':new ig['Image']('media/graphics/game/game/bubble/bb8.png'),'ID_8':new ig['Image']('media/graphics/game/game/bubble/bb3.png'),'ID_9':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png'),'ID_99':new ig['Image']('media/graphics/game/game/bubble/next-level.png'),'ID_100':new ig['Image']('media/graphics/game/game/bubble/pw-radius.png'),'ID_101':new ig['Image']('media/graphics/game/game/bubble/pw-row.png'),'ID_102':new ig['Image']('media/graphics/game/game/bubble/pw-time.png'),'ID_103':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png')
},{
'ID_0':new ig['Image']('media/graphics/game/game/bubble/immortal.png'),'ID_1':new ig['Image']('media/graphics/game/game/bubble/bb2.png'),'ID_2':new ig['Image']('media/graphics/game/game/bubble/bb6.png'),'ID_3':new ig['Image']('media/graphics/game/game/bubble/bb7.png'),'ID_4':new ig['Image']('media/graphics/game/game/bubble/bb1.png'),'ID_5':new ig['Image']('media/graphics/game/game/bubble/bb4.png'),'ID_6':new ig['Image']('media/graphics/game/game/bubble/bb5.png'),'ID_7':new ig['Image']('media/graphics/game/game/bubble/bb3.png'),'ID_8':new ig['Image']('media/graphics/game/game/bubble/bb8.png'),'ID_9':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png'),'ID_99':new ig['Image']('media/graphics/game/game/bubble/next-level.png'),'ID_100':new ig['Image']('media/graphics/game/game/bubble/pw-radius.png'),'ID_101':new ig['Image']('media/graphics/game/game/bubble/pw-row.png'),'ID_102':new ig['Image']('media/graphics/game/game/bubble/pw-time.png'),'ID_103':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png')
},{
'ID_0':new ig['Image']('media/graphics/game/game/bubble/immortal.png'),'ID_1':new ig['Image']('media/graphics/game/game/bubble/bb1.png'),'ID_2':new ig['Image']('media/graphics/game/game/bubble/bb3.png'),'ID_3':new ig['Image']('media/graphics/game/game/bubble/bb8.png'),'ID_4':new ig['Image']('media/graphics/game/game/bubble/bb2.png'),'ID_5':new ig['Image']('media/graphics/game/game/bubble/bb6.png'),'ID_6':new ig['Image']('media/graphics/game/game/bubble/bb7.png'),'ID_7':new ig['Image']('media/graphics/game/game/bubble/bb4.png'),'ID_8':new ig['Image']('media/graphics/game/game/bubble/bb5.png'),'ID_9':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png'),'ID_99':new ig['Image']('media/graphics/game/game/bubble/next-level.png'),'ID_100':new ig['Image']('media/graphics/game/game/bubble/pw-radius.png'),'ID_101':new ig['Image']('media/graphics/game/game/bubble/pw-row.png'),'ID_102':new ig['Image']('media/graphics/game/game/bubble/pw-time.png'),'ID_103':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png')
},{
'ID_0':new ig['Image']('media/graphics/game/game/bubble/immortal.png'),'ID_1':new ig['Image']('media/graphics/game/game/bubble/bb3.png'),'ID_2':new ig['Image']('media/graphics/game/game/bubble/bb7.png'),'ID_3':new ig['Image']('media/graphics/game/game/bubble/bb8.png'),'ID_4':new ig['Image']('media/graphics/game/game/bubble/bb1.png'),'ID_5':new ig['Image']('media/graphics/game/game/bubble/bb4.png'),'ID_6':new ig['Image']('media/graphics/game/game/bubble/bb5.png'),'ID_7':new ig['Image']('media/graphics/game/game/bubble/bb2.png'),'ID_8':new ig['Image']('media/graphics/game/game/bubble/bb6.png'),'ID_9':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png'),'ID_99':new ig['Image']('media/graphics/game/game/bubble/next-level.png'),'ID_100':new ig['Image']('media/graphics/game/game/bubble/pw-radius.png'),'ID_101':new ig['Image']('media/graphics/game/game/bubble/pw-row.png'),'ID_102':new ig['Image']('media/graphics/game/game/bubble/pw-time.png'),'ID_103':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png')
}];

});
ig['baked']=!0x0;
ig['module']('plugins.patches.user-agent-patch')['defines'](function(){
ig['ua']['touchDevice']='ontouchstart'in window||window['navigator']['msMaxTouchPoints']||window['navigator']['maxTouchPoints'];
ig['ua']['is_mac']='MacIntel'===navigator['platform'];
ig['ua']['iOS']=ig['ua']['touchDevice']&&ig['ua']['is_mac']||ig['ua']['iOS'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['mobile'];

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x5400fa,_0x426a53){
_0x426a53['imageSmoothingEnabled']=_0x426a53['msImageSmoothingEnabled']=_0x426a53['mozImageSmoothingEnabled']=_0x426a53['oImageSmoothingEnabled']=!0x1;
_0x5400fa['style']['imageRendering']='-moz-crisp-edges';
_0x5400fa['style']['imageRendering']='-o-crisp-edges';
_0x5400fa['style']['imageRendering']='-webkit-optimize-contrast';
_0x5400fa['style']['imageRendering']='crisp-edges';
_0x5400fa['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x2ebc30,_0x40dec1){
_0x40dec1['imageSmoothingEnabled']=_0x40dec1['msImageSmoothingEnabled']=_0x40dec1['mozImageSmoothingEnabled']=_0x40dec1['oImageSmoothingEnabled']=!0x0;
_0x2ebc30['style']['imageRendering']='';
_0x2ebc30['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x4e5ec9=!0x1;
try{
_0x4e5ec9=window['self']!==window['top'],!0x1===_0x4e5ec9&&(_0x4e5ec9=0x0<window['frames']['length']);

}catch(_0x1b4be8){
_0x4e5ec9=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x366e58){
var _0x35857f=_0x366e58['target']['tagName'];
if(!('INPUT'==_0x35857f||'TEXTAREA'==_0x35857f))if(_0x35857f='keydown'==_0x366e58['type']?_0x366e58['keyCode']:0x2==_0x366e58['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x4e5ec9&&0x0>_0x35857f&&window['focus'](),('touchstart'==_0x366e58['type']||'mousedown'==_0x366e58['type'])&&this['mousemove'](_0x366e58),_0x35857f=this['bindings'][_0x35857f])this['actions'][_0x35857f]=!0x0,this['locks'][_0x35857f]||(this['presses'][_0x35857f]=!0x0,this['locks'][_0x35857f]=!0x0),_0x366e58['stopPropagation'](),_0x366e58['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x39a257){
var _0x2a2396=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x41a743={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x41a743=ig['system']['canvas']['getBoundingClientRect']());
_0x39a257=_0x39a257['touches']?_0x39a257['touches'][0x0]:_0x39a257;
this['mouse']['x']=(_0x39a257['clientX']-_0x41a743['left'])/_0x2a2396;
this['mouse']['y']=(_0x39a257['clientY']-_0x41a743['top'])/_0x2a2396;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x21dba4){

}
},'keyup':function(_0x3f3dd4){
var _0x26c5d4=_0x3f3dd4['target']['tagName'];
if(!('INPUT'==_0x26c5d4||'TEXTAREA'==_0x26c5d4))if(_0x26c5d4=this['bindings']['keyup'==_0x3f3dd4['type']?_0x3f3dd4['keyCode']:0x2==_0x3f3dd4['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x26c5d4]=!0x0;
_0x3f3dd4['stopPropagation']();
_0x3f3dd4['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x1392c0){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
},{
'name':'gothamRoundedBold','source':'media/fonts/gotham-rounded-bold'
},{
'name':'junegull','source':'media/fonts/junegull'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x4819f6=document['createElement']('style');
_0x4819f6['type']='text/css';
for(var _0xa7260f='',_0x1c62ed=0x0;
_0x1c62ed<this['fonts']['length'];
_0x1c62ed++)var _0x1fe9d6=this['fonts'][_0x1c62ed],_0xa7260f=_0xa7260f+('@font-face\x20{
font-family:\x20\x27'+_0x1fe9d6['name']+'\x27;
src:\x20url(\x27'+_0x1fe9d6['source']+'.eot\x27);
src:\x20url(\x27'+_0x1fe9d6['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x1fe9d6['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x1fe9d6['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x1fe9d6['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x1fe9d6['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x4819f6['appendChild'](document['createTextNode'](_0xa7260f));
document['head']['appendChild'](_0x4819f6);

}
},'isValid':function(){
for(var _0x5e5f7f=0x0;
_0x5e5f7f<this['fonts']['length'];
_0x5e5f7f++)if(!this['_isValidName'](this['fonts'][_0x5e5f7f]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x5f394d){
return-0x1==_0x5f394d['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x5bb583,_0x47cfd8){
this['onload']=_0x5bb583;
this['onerror']=_0x47cfd8;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5d4216=[],_0x2b891c=0x0;
_0x2b891c<this['fontInfo']['fonts']['length'];
_0x2b891c++){
var _0x2b54d8=new FontFaceObserver(this['fontInfo']['fonts'][_0x2b891c]['name']);
_0x5d4216['push'](_0x2b54d8['load']());

}Promise['all'](_0x5d4216)['then'](this['onload'])['catch'](this['onerror']);

}
});
ig['Loader']['inject']({
'parentLoad':!0x1,'load':function(){
this['parentLoad']=this['parent'];
new ig['FontLoader'](this['onFontLoad']['bind'](this),this['onFontError']['bind'](this))['load']();

},'onFontLoad':function(){
this['parentLoad']();

},'onFontError':function(){
console['error']('Font\x20is\x20not\x20loaded');
this['parentLoad']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.dom-handler')['defines'](function(){
ig['DomHandler']=ig['Class']['extend']({
'JQUERYAVAILABLE':!0x1,'init':function(){
this['JQUERYAVAILABLE']=this['_jqueryAvailable']();

},'_jqueryAvailable':function(){
return'undefined'!==typeof jQuery;

},'addEvent':function(_0x530880,_0x5e1926,_0x71550d,_0x559cc4){
if(this['JQUERYAVAILABLE'])_0x530880['on'](_0x5e1926,_0x71550d);
else _0x530880['addEventListener'](_0x5e1926,_0x71550d,_0x559cc4);

},'create':function(_0x32e6a6){
return this['JQUERYAVAILABLE']?$('<'+_0x32e6a6+'>'):ig['$new'](_0x32e6a6);

},'getElementByClass':function(_0x27ee17){
return this['JQUERYAVAILABLE']?$('.'+_0x27ee17):document['getElementsByClassName'](_0x27ee17);

},'getElementById':function(_0x57c088){
return this['JQUERYAVAILABLE']?0x0<$(_0x57c088)['length']?$(_0x57c088):null:ig['$'](_0x57c088);

},'appendChild':function(_0x3dbc95,_0x58a986){
this['JQUERYAVAILABLE']?_0x3dbc95['append'](_0x58a986):_0x3dbc95['appendChild'](_0x58a986);

},'appendToBody':function(_0x11c253){
this['JQUERYAVAILABLE']?$('body')['append'](_0x11c253):document['body']['appendChild'](_0x11c253);

},'resize':function(_0x476b11,_0x1723dd,_0x45bd19){
if(this['JQUERYAVAILABLE'])_0x476b11['width'](_0x1723dd['toFixed'](0x2)),_0x476b11['height'](_0x45bd19['toFixed'](0x2));
else{
var _0x42b5f3=_0x476b11['style']['visibility'];
_0x1723dd='width:'+_0x1723dd['toFixed'](0x2)+'px;
\x20height:'+_0x45bd19['toFixed'](0x2)+'px;
';
this['attr'](_0x476b11,'style',_0x1723dd);
_0x476b11['style']['visibility']=_0x42b5f3;

}
},'resizeOffsetLeft':function(_0x7697c2,_0x167ad9,_0x26dd97,_0xf98fb){
if(this['JQUERYAVAILABLE'])_0x7697c2['width'](_0x167ad9['toFixed'](0x2)),_0x7697c2['height'](_0x26dd97['toFixed'](0x2)),_0x7697c2['css']('left',_0xf98fb);
else{
var _0x52cf0d=_0x7697c2['style']['visibility'];
_0x167ad9='width:'+_0x167ad9['toFixed'](0x2)+'px;
\x20height:'+_0x26dd97['toFixed'](0x2)+'px;
\x20left:\x20'+_0xf98fb['toFixed'](0x2)+'px;
';
this['attr'](_0x7697c2,'style',_0x167ad9);
_0x7697c2['style']['visibility']=_0x52cf0d;

}
},'resizeOffset':function(_0x549deb,_0x30205c,_0x28ba7e,_0x32077b,_0x21b2bc){
if(this['JQUERYAVAILABLE'])_0x549deb['width'](_0x30205c['toFixed'](0x2)),_0x549deb['height'](_0x28ba7e['toFixed'](0x2)),_0x549deb['css']('left',_0x32077b),_0x549deb['css']('top',_0x21b2bc);
else{
var _0x350ef0=_0x549deb['style']['visibility'];
_0x30205c='width:'+_0x30205c['toFixed'](0x2)+'px;
\x20height:'+_0x28ba7e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x32077b['toFixed'](0x2)+'px;
\x20top:\x20'+_0x21b2bc['toFixed'](0x2)+'px;
';
this['attr'](_0x549deb,'style',_0x30205c);
_0x549deb['style']['visibility']=_0x350ef0;

}
},'css':function(_0x420ea9,_0x42e800){
if(this['JQUERYAVAILABLE'])_0x420ea9['css'](_0x42e800);
else{
var _0x3cee8a='',_0x48eb38;
for(_0x48eb38 in _0x42e800)_0x3cee8a+=_0x48eb38+':'+_0x42e800[_0x48eb38]+';
';
this['attr'](_0x420ea9,'style',_0x3cee8a);

}
},'getOffsets':function(_0x1028a5){
return this['JQUERYAVAILABLE']?(_0x1028a5=_0x1028a5['offset'](),{
'left':_0x1028a5['left'],'top':_0x1028a5['top']
}):{
'left':_0x1028a5['offsetLeft'],'top':_0x1028a5['offsetTop']
};

},'attr':function(_0x3f0df,_0x15ce0d,_0x2267db){
if('undefined'===typeof _0x2267db)return this['JQUERYAVAILABLE']?_0x3f0df['attr'](_0x15ce0d):_0x3f0df['getAttribute'](_0x15ce0d);
this['JQUERYAVAILABLE']?_0x3f0df['attr'](_0x15ce0d,_0x2267db):_0x3f0df['setAttribute'](_0x15ce0d,_0x2267db);

},'show':function(_0x32e0cb){
_0x32e0cb&&'undefined'!==typeof _0x32e0cb&&(this['JQUERYAVAILABLE']?(_0x32e0cb['show'](),_0x32e0cb['css']('visibility','visible')):_0x32e0cb&&(_0x32e0cb['style']?_0x32e0cb['style']['visibility']='visible':_0x32e0cb[0x0]&&(_0x32e0cb[0x0]['style']['visibility']='visible')));

},'hide':function(_0x2c380d){
_0x2c380d&&'undefined'!==typeof _0x2c380d&&(this['JQUERYAVAILABLE']?(_0x2c380d['hide'](),_0x2c380d['css']('visibility','hidden')):_0x2c380d&&(_0x2c380d['style']?_0x2c380d['style']['visibility']='hidden':_0x2c380d[0x0]&&(_0x2c380d[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x661a20){
for(var _0x304734=window['location']['search']['substring'](0x1)['split']('&'),_0x1644a0=0x0;
_0x1644a0<_0x304734['length'];
_0x1644a0++){
var _0x14e29d=_0x304734[_0x1644a0]['match'](/([^=]+?)=(.+)/);
if(_0x14e29d&&decodeURIComponent(_0x14e29d[0x1])==_0x661a20)return decodeURIComponent(_0x14e29d[0x2]);

}
},'forcedDeviceDetection':function(){
var _0x4bac1d=this['getQueryVariable']('device');
if(_0x4bac1d)switch(_0x4bac1d){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0xcc3fb2=this['getQueryVariable']('force-rotate');
if(_0xcc3fb2)switch(_0xcc3fb2){
case'portrait':console['log']('force\x20rotate\x20to\x20portrait');
window['orientation']=0x0;
break;
case'landscape':console['log']('force\x20rotate\x20to\x20horizontal');
window['orientation']=0x5a;
break;
default:alert('wrong\x20command/type\x20in\x20param\x20force-rotate.\x20Defaulting\x20value\x20to\x20portrait'),window['orientation']=0x0;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.vector')['defines'](function(){
Vector2=function(_0x982555,_0x37678d){
this['x']=_0x982555||0x0;
this['y']=_0x37678d||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0xa8560b){
typeof _0xa8560b===this['valType']&&(this['y']=_0xa8560b);
return this['y'];

},'col':function(_0x3746ef){
typeof _0x3746ef===this['valType']&&(this['x']=_0x3746ef);
return this['x'];

},'add':function(_0x30a076){
_0x30a076 instanceof Vector2?(this['x']+=_0x30a076['x'],this['y']+=_0x30a076['y']):(this['x']+=_0x30a076,this['y']+=_0x30a076);
return this;

},'sub':function(_0x414137){
_0x414137 instanceof Vector2?(this['x']-=_0x414137['x'],this['y']-=_0x414137['y']):(this['x']-=_0x414137,this['y']-=_0x414137);
return this;

},'mul':function(_0x3adf4c){
_0x3adf4c instanceof Vector2?(this['x']*=_0x3adf4c['x'],this['y']*=_0x3adf4c['y']):(this['x']*=_0x3adf4c,this['y']*=_0x3adf4c);
return this;

},'div':function(_0x4ec2b0){
_0x4ec2b0 instanceof Vector2?(0x0!=_0x4ec2b0['x']&&(this['x']/=_0x4ec2b0['x']),0x0!=_0x4ec2b0['y']&&(this['y']/=_0x4ec2b0['y'])):0x0!=_0x4ec2b0&&(this['x']/=_0x4ec2b0,this['y']/=_0x4ec2b0);
return this;

},'equals':function(_0x5590ac){
return this['x']==_0x5590ac['x']&&this['y']==_0x5590ac['y'];

},'dot':function(_0x40c6e0){
return this['x']*_0x40c6e0['x']+this['y']*_0x40c6e0['y'];

},'cross':function(_0x3f7e5f){
return this['x']*_0x3f7e5f['y']-this['y']*_0x3f7e5f['x'];

},'length':function(){
return Math['sqrt'](this['dot'](this));

},'norm':function(){
return this['div'](this['length']());

},'min':function(){
return Math['min'](this['x'],this['y']);

},'max':function(){
return Math['max'](this['x'],this['y']);

},'toAngles':function(){
return-Math['atan2'](-this['y'],this['x']);

},'angleTo':function(_0x47fd25){
return Math['acos'](this['dot'](_0x47fd25)/(this['length']()*_0x47fd25['length']()));

},'toArray':function(_0x374e6c){
return[this['x'],this['y']]['slice'](0x0,_0x374e6c||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x45994f,_0x28b4cd){
this['x']=_0x45994f;
this['y']=_0x28b4cd;
return this;

},'unit':function(){
var _0x257d44=this['length']();
if(0x0<_0x257d44)return new Vector2(this['x']/_0x257d44,this['y']/_0x257d44);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x48eb8b=this['x'];
this['x']=-this['y'];
this['y']=_0x48eb8b;
return this;

},'turnLeft':function(){
var _0x33cc79=this['x'];
this['x']=this['y'];
this['y']=-_0x33cc79;
return this;

},'rotate':function(_0x4e93a8){
var _0x407fc5=this['clone']();
this['x']=_0x407fc5['x']*Math['cos'](_0x4e93a8)-_0x407fc5['y']*Math['sin'](_0x4e93a8);
this['y']=_0x407fc5['x']*Math['sin'](_0x4e93a8)+_0x407fc5['y']*Math['cos'](_0x4e93a8);
return this;

}
};
Vector2['negative']=function(_0x22d410){
return new Vector2(-_0x22d410['x'],-_0x22d410['y']);

};
Vector2['add']=function(_0x425e9d,_0x58127c){
return _0x58127c instanceof Vector2?new Vector2(_0x425e9d['x']+_0x58127c['x'],_0x425e9d['y']+_0x58127c['y']):new Vector2(_0x425e9d['x']+v,_0x425e9d['y']+v);

};
Vector2['subtract']=function(_0x45dd62,_0x24f21a){
return _0x24f21a instanceof Vector2?new Vector2(_0x45dd62['x']-_0x24f21a['x'],_0x45dd62['y']-_0x24f21a['y']):new Vector2(_0x45dd62['x']-v,_0x45dd62['y']-v);

};
Vector2['multiply']=function(_0xc57e33,_0xe44c5a){
return _0xe44c5a instanceof Vector2?new Vector2(_0xc57e33['x']*_0xe44c5a['x'],_0xc57e33['y']*_0xe44c5a['y']):new Vector2(_0xc57e33['x']*v,_0xc57e33['y']*v);

};
Vector2['divide']=function(_0x5af71f,_0xa8df2e){
return _0xa8df2e instanceof Vector2?new Vector2(_0x5af71f['x']/_0xa8df2e['x'],_0x5af71f['y']/_0xa8df2e['y']):new Vector2(_0x5af71f['x']/v,_0x5af71f['y']/v);

};
Vector2['equals']=function(_0x131000,_0x42cdc6){
return _0x131000['x']==_0x42cdc6['x']&&_0x131000['y']==_0x42cdc6['y'];

};
Vector2['dot']=function(_0x484b7e,_0x41c957){
return _0x484b7e['x']*_0x41c957['x']+_0x484b7e['y']*_0x41c957['y'];

};
Vector2['cross']=function(_0x5ce39c,_0x12d2af){
return _0x5ce39c['x']*_0x12d2af['y']-_0x5ce39c['y']*_0x12d2af['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x3c0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x3c0)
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
},'init':function(_0x169e13){
this['domHandler']=_0x169e13;
if('undefined'===typeof _0x169e13)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x56476b=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x56476b['x'],this['mobile']['actualSize']['y']/_0x56476b['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x56c9e1=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x56c9e1=_0x56c9e1['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x56476b['x']*_0x56c9e1;
this['mobile']['actualSize']['y']=_0x56476b['y']*_0x56c9e1;
this['scaleRatioMultiplier']['x']=_0x56c9e1;
this['scaleRatioMultiplier']['y']=_0x56c9e1;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x56476b=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x56476b['x'],this['desktop']['actualSize']['y']/_0x56476b['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x56c9e1=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x56c9e1=_0x56c9e1['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x56476b['x']*_0x56c9e1,this['desktop']['actualSize']['y']=_0x56476b['y']*_0x56c9e1,this['scaleRatioMultiplier']['x']=_0x56c9e1,this['scaleRatioMultiplier']['y']=_0x56c9e1);

},'resizeLayers':function(){
for(var _0x35b5d1=0x0;
_0x35b5d1<this['coreDivsToResize']['length'];
_0x35b5d1++){
var _0x448546=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x35b5d1]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x1405e5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x170f94=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x1405e5&&(_0x1405e5=0x0);
0x0>_0x170f94&&(_0x170f94=0x0);
ig['domHandler']['resizeOffset'](_0x448546,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x1405e5,_0x170f94);
var _0x28e7fe=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x448546,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x28e7fe=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x1405e5=Math['min'](_0x28e7fe['x'],_0x28e7fe['y']),_0x28e7fe=this['mobile']['actualResolution']['y']*_0x1405e5,_0x5dc503=this['mobile']['actualResolution']['x']*_0x1405e5,_0x1405e5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x28e7fe/0x2),_0x170f94=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x5dc503/0x2);
0x0>_0x1405e5&&(_0x1405e5=0x0);
0x0>_0x170f94&&(_0x170f94=0x0);
ig['domHandler']['resizeOffset'](_0x448546,Math['floor'](_0x28e7fe),Math['floor'](_0x5dc503),_0x1405e5,_0x170f94);

}
}else ig['domHandler']['resize'](_0x448546,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x448546,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x1405e5=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x170f94=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x1405e5&&(_0x1405e5=0x0),0x0>_0x170f94&&(_0x170f94=0x0),ig['domHandler']['resizeOffset'](_0x448546,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x1405e5,_0x170f94));

}for(var _0x92ab4a in this['adsToResize'])_0x35b5d1=ig['domHandler']['getElementById']('#'+_0x92ab4a),_0x448546=ig['domHandler']['getElementById']('#'+_0x92ab4a+'-Box'),_0x28e7fe=(window['innerWidth']-this['adsToResize'][_0x92ab4a]['box-width'])/0x2+'px',_0x1405e5=(window['innerHeight']-this['adsToResize'][_0x92ab4a]['box-height'])/0x2+'px',_0x35b5d1&&ig['domHandler']['css'](_0x35b5d1,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x448546&&ig['domHandler']['css'](_0x448546,{
'left':_0x28e7fe,'top':_0x1405e5
});
_0x35b5d1=ig['domHandler']['getElementById']('#canvas');
_0x448546=ig['domHandler']['getOffsets'](_0x35b5d1);
_0x35b5d1=_0x448546['left'];
_0x448546=_0x448546['top'];
_0x28e7fe=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x92ab4a in this['dynamicClickableEntityDivs']){
_0x1405e5=ig['domHandler']['getElementById']('#'+_0x92ab4a);
if(ig['ua']['mobile']){
var _0x5dc503=this['dynamicClickableEntityDivs'][_0x92ab4a]['entity_pos_x'],_0x1df088=this['dynamicClickableEntityDivs'][_0x92ab4a]['entity_pos_y'],_0x1992ad=this['dynamicClickableEntityDivs'][_0x92ab4a]['width'],_0x170f94=this['dynamicClickableEntityDivs'][_0x92ab4a]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x5dc503=Math['floor'](_0x35b5d1+_0x5dc503*this['scaleRatioMultiplier']['x'])+'px',_0x1df088=Math['floor'](_0x448546+_0x1df088*this['scaleRatioMultiplier']['y'])+'px',_0x1992ad=Math['floor'](_0x1992ad*this['scaleRatioMultiplier']['x'])+'px',_0x170f94=Math['floor'](_0x170f94*this['scaleRatioMultiplier']['y'])+'px'):(_0x5dc503=Math['floor'](_0x5dc503*this['sizeRatio']['x'])+'px',_0x1df088=Math['floor'](_0x1df088*this['sizeRatio']['y'])+'px',_0x1992ad=Math['floor'](_0x1992ad*this['sizeRatio']['x'])+'px',_0x170f94=Math['floor'](_0x170f94*this['sizeRatio']['y'])+'px');

}else _0x5dc503=this['dynamicClickableEntityDivs'][_0x92ab4a]['entity_pos_x'],_0x1df088=this['dynamicClickableEntityDivs'][_0x92ab4a]['entity_pos_y'],_0x1992ad=this['dynamicClickableEntityDivs'][_0x92ab4a]['width'],_0x170f94=this['dynamicClickableEntityDivs'][_0x92ab4a]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x5dc503=Math['floor'](_0x5dc503*this['sizeRatio']['x'])+'px',_0x1df088=Math['floor'](_0x1df088*this['sizeRatio']['y'])+'px',_0x1992ad=Math['floor'](_0x1992ad*this['sizeRatio']['x'])+'px',_0x170f94=Math['floor'](_0x170f94*this['sizeRatio']['y'])+'px'):(_0x5dc503=Math['floor'](_0x35b5d1+_0x5dc503*this['scaleRatioMultiplier']['x'])+'px',_0x1df088=Math['floor'](_0x448546+_0x1df088*this['scaleRatioMultiplier']['y'])+'px',_0x1992ad=Math['floor'](_0x1992ad*this['scaleRatioMultiplier']['x'])+'px',_0x170f94=Math['floor'](_0x170f94*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x1405e5,{
'float':'left','position':'absolute','left':_0x5dc503,'top':_0x1df088,'width':_0x1992ad,'height':_0x170f94,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x92ab4a]['font-size']&&ig['domHandler']['css'](_0x1405e5,{
'font-size':this['dynamicClickableEntityDivs'][_0x92ab4a]['font-size']*_0x28e7fe+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x552425=!0x1,_0x552425=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x5905a4=this['domHandler']['getElementById']('#orientate'),_0x2752d2=this['domHandler']['getElementById']('#game');
_0x552425?(this['domHandler']['show'](_0x5905a4),this['domHandler']['hide'](_0x2752d2),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x2752d2),this['domHandler']['hide'](_0x5905a4),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x303832 in this['adsToResize']){
var _0x3d8b08=ig['domHandler']['getElementById']('#'+_0x303832),_0x966997=ig['domHandler']['getElementById']('#'+_0x303832+'-Box'),_0x59ca89=(window['innerWidth']-this['adsToResize'][_0x303832]['box-width'])/0x2+'px',_0x3fc1cb=(window['innerHeight']-this['adsToResize'][_0x303832]['box-height'])/0x2+'px';
_0x3d8b08&&ig['domHandler']['css'](_0x3d8b08,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x966997&&ig['domHandler']['css'](_0x966997,{
'left':_0x59ca89,'top':_0x3fc1cb
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x55133d){
_0x55133d['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x156ae2){
_0x156ae2['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x14d1fd){
_0x14d1fd['preventDefault']();
return!0x1;

},!0x1));

},'orientationInterval':null,'orientationTimeout':null,'orientationHandler':function(){
this['reorient']();
window['scrollTo'](0x0,0x1);

},'orientationDelayHandler':function(){
null==this['orientationInterval']&&(this['orientationInterval']=window['setInterval'](this['orientationHandler']['bind'](this),0x64));
null==this['orientationTimeout']&&(this['orientationTimeout']=window['setTimeout'](function(){
this['clearAllIntervals']();

}['bind'](this),0x7d0));

},'clearAllIntervals':function(){
window['clearInterval'](this['orientationInterval']);
this['orientationInterval']=null;
window['clearTimeout'](this['orientationTimeout']);
this['orientationTimeout']=null;

},'eventListenerSetup':function(){
ig['ua']['iOS']?(window['addEventListener']('orientationchange',this['orientationDelayHandler']['bind'](this)),window['addEventListener']('resize',this['orientationDelayHandler']['bind'](this))):(window['addEventListener']('orientationchange',this['orientationHandler']['bind'](this)),window['addEventListener']('resize',this['orientationHandler']['bind'](this)));
document['ontouchmove']=function(_0x242e05){
window['scrollTo'](0x0,0x1);
_0x242e05['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x90f9fa=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x4e019d='ontouchstart'in document['documentElement'];
if(_0x90f9fa&&_0x4e019d){
var _0x355355=_0x90f9fa=!0x1,_0x131616=0x0,_0x53d543=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x90f9fa=!0x0);

}catch(_0x47928c){

}try{
if(_0x90f9fa)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x48391d){

}_0x90f9fa=document['head']||document['body'];
_0x4e019d=document['createElement']('style');
_0x4e019d['type']='text/css';
_0x4e019d['styleSheet']?_0x4e019d['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x4e019d['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20'));
_0x90f9fa['appendChild'](_0x4e019d);
try{
addEventListener('test',null,{
get 'passive'(){
_0x355355=!0x0;

}
});

}catch(_0x126edd){

}document['addEventListener']('touchstart',function(_0x47e511){
0x1===_0x47e511['touches']['length']&&(_0x131616=_0x47e511['touches'][0x0]['clientY'],_0x53d543=0x0===window['pageYOffset']);

},!!_0x355355&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x4efa47){
var _0x3781a0;
if(_0x3781a0=_0x53d543){
_0x53d543=!0x1;
_0x3781a0=_0x4efa47['touches'][0x0]['clientY'];
var _0x119b4e=_0x3781a0-_0x131616;
_0x3781a0=(_0x131616=_0x3781a0,0x0<_0x119b4e);

}if(_0x3781a0)return _0x4efa47['preventDefault']();

},!!_0x355355&&{
'passive':!0x1
});

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.api-handler')['defines'](function(){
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
},'run':function(_0x16b75f,_0x259874){
if(this['apiAvailable'][_0x16b75f])this['apiAvailable'][_0x16b75f](_0x259874);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x4e2b6b){
this['debug']&&console['log']('play\x20sound\x20',_0x4e2b6b);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2a0be3){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x2a0be3?this['stayMuteFlag']=!0x0:_0x2a0be3&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x17881f){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x17881f?this['stayMuteFlag']=!0x1:_0x17881f&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x8d657,_0x2f0864){
this['parent'](_0x8d657,_0x2f0864);
for(var _0x1624c3 in _0x8d657)this['soundList'][_0x1624c3]=_0x1624c3,ig['music']['add'](_0x8d657[_0x1624c3]['path']+'.*',_0x1624c3);
_0x2f0864&&_0x2f0864['loop']&&(ig['music']['loop']=_0x2f0864['loop']);

},'play':function(_0x41ce8e){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x41ce8e?ig['music']['play'](_0x41ce8e):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x1a8b30){
console['log']('impactmusic:',_0x1a8b30);
ig['music']['volume']=0x0>_0x1a8b30?0x0:isNaN(_0x1a8b30)?0x1:0x1<_0x1a8b30?0x1:_0x1a8b30;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x2a208c){
this['parent'](_0x2a208c);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x1e4353){
this['parent'](_0x1e4353);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x49e33b,_0x90f04a){
this['parent'](_0x49e33b,_0x90f04a);
for(var _0xc7bddd in _0x49e33b){
var _0x57bb5d=new ig['Sound'](_0x49e33b[_0xc7bddd]['path']+'.*');
this['soundList'][_0xc7bddd]=_0x57bb5d;

}
},'play':function(_0x236403){
this['stayMuteFlag']||('object'===typeof _0x236403?(console['log'](_0x236403+'\x20exists'),_0x236403['play']()):'string'===typeof _0x236403&&this['soundList'][_0x236403]['play']());

},'stop':function(_0x50314e){
this['parent'](_0x50314e);
_0x50314e['stop']();

},'volume':function(_0x3595bc){
ig['soundManager']['volume']=0x0>_0x3595bc?0x0:isNaN(_0x3595bc)?0x1:0x1<_0x3595bc?0x1:_0x3595bc;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x180166){
this['parent'](_0x180166);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0xea6658){
this['parent'](_0xea6658);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x3e7b8c,_0x4caeef){
this['parent'](_0x3e7b8c,_0x4caeef);
for(var _0x30216d in _0x3e7b8c){
var _0x112662=_0x3e7b8c[_0x30216d]['path'],_0x112662=new Howl({
'src':[_0x112662+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x112662+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x30216d]=_0x112662;

}
},'play':function(_0xba1b9e){
if(this['_lastPlayed']){
if(this['_lastPlayed'][_0xba1b9e]&&0x32>Date['now']()-this['_lastPlayed'][_0xba1b9e])return;
this['_lastPlayed'][_0xba1b9e]=Date['now']();

}else this['_lastPlayed']={

};
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0xba1b9e?_0xba1b9e['play']():'string'===typeof _0xba1b9e&&this['soundList'][_0xba1b9e]['play']());

},'stop':function(_0x5708b9){
this['parent'](_0x5708b9);
'object'===typeof _0x5708b9?_0x5708b9['stop']():'string'===typeof _0x5708b9&&this['soundList'][_0x5708b9]['stop']();

},'volume':function(_0x3252f1){
for(var _0x8d76bb in this['soundList']){
if(0x0>_0x3252f1){
this['soundList'][_0x8d76bb]['volume'](0x0);
break;

}isNaN(_0x3252f1)?this['soundList'][_0x8d76bb]['volume'](0x1):0x1<_0x3252f1?this['soundList'][_0x8d76bb]['volume'](0x1):this['soundList'][_0x8d76bb]['volume'](_0x3252f1);

}
},'getVolume':function(){
for(var _0x33c3e3 in this['soundList'])return this['soundList'][_0x33c3e3]['volume']();

},'mute':function(_0x14f02e){
this['parent'](_0x14f02e);
Howler['mute'](!0x0);

},'unmute':function(_0x252bdd){
this['parent'](_0x252bdd);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x166a3c,_0x3c3e04){
this['parent'](_0x166a3c,_0x3c3e04);
for(var _0x58c5f0 in _0x166a3c){
var _0x3f9666=_0x166a3c[_0x58c5f0]['path'],_0x3f9666=new Howl({
'src':[_0x3f9666+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3f9666+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x58c5f0]=_0x3f9666;

}
},'play':function(_0x1e7029){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x1e7029)this['bgmPlaying']=!0x0,_0x1e7029['play']();
else if('string'===typeof _0x1e7029)this['bgmPlaying']=!0x0,this['soundList'][_0x1e7029]['play']();
else for(var _0x3dcd4a in this['soundList']){
this['soundList'][_0x3dcd4a]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x6b0f05){
this['parent'](_0x6b0f05);
if(this['bgmPlaying']){
for(var _0x3e3f89 in this['soundList'])this['soundList'][_0x3e3f89]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x545914){
console['log']('howler',_0x545914);
for(var _0x598a74 in this['soundList']){
if(0x0>_0x545914){
this['soundList'][_0x598a74]['volume'](0x0);
break;

}isNaN(_0x545914)?this['soundList'][_0x598a74]['volume'](0x1):0x1<_0x545914?this['soundList'][_0x598a74]['volume'](0x1):this['soundList'][_0x598a74]['volume'](_0x545914);

}
},'getVolume':function(){
for(var _0x51fafd in this['soundList'])return this['soundList'][_0x51fafd]['volume']();

},'mute':function(_0x2baa16){
this['parent'](_0x2baa16);
Howler['mute'](!0x0);

},'unmute':function(_0x41c074){
this['parent'](_0x41c074);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x356b76,_0x375d0b){
this['parent'](_0x356b76,_0x375d0b);
for(var _0x5c0243 in _0x356b76){
this['soundList'][_0x5c0243]=_0x5c0243;
var _0x75e1e4=_0x356b76[_0x5c0243]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x75e1e4+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x75e1e4+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x356b76[_0x5c0243]['startMp3'],'end':_0x356b76[_0x5c0243]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x59ce62){
console['log']('jukebox:',_0x59ce62);
0x0>=_0x59ce62?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x59ce62)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x59ce62?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x59ce62);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x479505){
this['parent'](_0x479505);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x38a726){
this['parent'](_0x38a726);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x5c6f44){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4b4e84){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x58f52d){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x5c6f44));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x5c6f44,this['initWebAudio'](_0x5c6f44));

},'initWebAudio':function(_0x43b2be){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x2a129b='start',_0x11abd1='stop',_0x574667=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x574667['start']&&(_0x2a129b='noteOn');
this['webaudio']['compatibility']['start']=_0x2a129b;
'function'!==typeof _0x574667['stop']&&(_0x11abd1='noteOff');
this['webaudio']['compatibility']['stop']=_0x11abd1;
for(var _0x5ae78c in _0x43b2be){
this['soundList'][_0x5ae78c]=_0x5ae78c;
var _0x11abd1=_0x43b2be[_0x5ae78c]['path'],_0x2a129b=_0x11abd1+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x5c07bf=_0x11abd1+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x5c07bf=_0x2a129b):(_0x11abd1=navigator['userAgent']['toLowerCase'](),-0x1!=_0x11abd1['indexOf']('safari')&&-0x1>=_0x11abd1['indexOf']('chrome')&&(_0x5c07bf=_0x2a129b),_0x11abd1['indexOf']('win64')&&(_0x5c07bf=_0x2a129b));
var _0x3356eb=new XMLHttpRequest();
_0x3356eb['open']('GET',_0x5c07bf,!0x0);
_0x3356eb['responseType']='arraybuffer';
_0x3356eb['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x3356eb['response'],function(_0x39b422){
this['webaudio']['buffer']=_0x39b422;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x5c07bf+'\x22.');

});

}['bind'](this);
_0x3356eb['send']();
if(0x4==_0x3356eb['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x215caa){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x43b2be));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x4bc12a=function(){
var _0x407479=webaudio['context'],_0x31c4aa=_0x407479['createBuffer'](0x1,0x1,0x5622),_0x2eec02=_0x407479['createBufferSource']();
_0x2eec02['buffer']=_0x31c4aa;
_0x2eec02['connect'](_0x407479['destination']);
'undefined'===typeof _0x2eec02['start']?_0x2eec02['noteOn'](0x0):_0x2eec02['start'](0x0);
setTimeout(function(){
(_0x2eec02['playbackState']===_0x2eec02['PLAYING_STATE']||_0x2eec02['playbackState']===_0x2eec02['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x4bc12a,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x4bc12a,!0x1);

}
},'initHTML5Audio':function(_0x39650f){
if(this['useHTML5Audio']&&this['audio']){
var _0xf14b25=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0xf14b25['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0xf14b25['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xf14b25['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xf14b25['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xf14b25['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0xf14b25['canPlayType']('audio/x-m4a;
')||_0xf14b25['canPlayType']('audio/m4a;
')||_0xf14b25['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xf14b25['canPlayType']('audio/x-mp4;
')||_0xf14b25['canPlayType']('audio/mp4;
')||_0xf14b25['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xf14b25['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,'')
};
this['is']={
'ff':Boolean(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']())),'ie':Boolean(document['all']&&!window['opera']),'opera':Boolean(window['opera']),'chrome':Boolean(window['chrome']),'safari':Boolean(!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']())&&window['getComputedStyle']&&!window['globalStorage']&&!window['opera'])
};
this['playDelay']=-0x3c;
this['stopDelay']=0x1e;
this['is']['chrome']&&(this['playDelay']=-0x19);
this['is']['chrome']&&(this['stopDelay']=0x19);
this['is']['ff']&&(this['playDelay']=-0x19);
this['is']['ff']&&(this['stopDelay']=0x55);
this['is']['opera']&&(this['playDelay']=0x5);
this['is']['opera']&&(this['stopDelay']=0x0);
for(var _0x2b1c66 in _0x39650f){
this['soundList'][_0x2b1c66]=_0x2b1c66;
var _0x306e29=_0x39650f[_0x2b1c66]['path'],_0xf14b25=_0x306e29+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x306e29=_0x306e29+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x302b09=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x302b09=_0xf14b25:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x302b09=_0x306e29);
if(_0x302b09){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x302b09=_0x306e29):(_0x39650f=navigator['userAgent']['toLowerCase'](),-0x1!=_0x39650f['indexOf']('safari')&&-0x1>=_0x39650f['indexOf']('chrome')&&(_0x302b09=_0x306e29));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x302b09;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x302b09;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x7ebb6c=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x7ebb6c,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x7ebb6c,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x3e81db,_0x561cde){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x561cde&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x17b112='start',_0xc8b453='stop',_0x1512ea=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1512ea['start']&&(_0x17b112='noteOn');
this['webaudio']['compatibility']['start']=_0x17b112;
'function'!==typeof _0x1512ea['stop']&&(_0xc8b453='noteOff');
this['webaudio']['compatibility']['stop']=_0xc8b453;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x966ba9){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x3e81db||isNaN(_0x3e81db))_0x3e81db=0x0,this['pausedTime']&&(_0x3e81db=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x3e81db,this['webaudio']['buffer']['duration']-_0x3e81db),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x3e81db));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x3e81db);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x34cbf9=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x3e81db)&&(_0x3e81db=0x0,this['pausedTime']&&(_0x3e81db=this['pausedTime'])),_0x17b112=this['_duration']-_0x3e81db,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x13d0ae=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x13d0ae;

}this['play']();

}['bind'](this),0x3e8*_0x17b112+this['playDelay']),0x4===_0x34cbf9['readyState']||!_0x34cbf9['readyState']&&navigator['isCocoonJS'])_0x34cbf9['readyState']=0x4,_0x34cbf9['currentTime']=_0x3e81db,_0x34cbf9['muted']=this['muteFlag']||_0x34cbf9['muted'],_0x34cbf9['volume']=this['_volume'],setTimeout(function(){
_0x34cbf9['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x25e1f2=function(){
typeof('function'==this['play'])&&(this['play'](),_0x34cbf9['removeEventListener']('canplaythrough',_0x25e1f2,!0x1));

}['bind'](this);
_0x34cbf9['addEventListener']('canplaythrough',_0x25e1f2,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x4c9800=this['audio'];
0x4==_0x4c9800['readyState']&&(this['pausedTime']=_0x4c9800['currentTime'],_0x4c9800['currentTime']=0x0,_0x4c9800['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0xd1532d){
if(isNaN(_0xd1532d)||null==_0xd1532d)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0xd1532d,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x49473e){
this['parent'](_0x49473e);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x26b1e2){
this['parent'](_0x26b1e2);
!this['stayMuteFlag']&&!0x0==this['muteFlag']&&(this['muteFlag']=!0x1,this['bgmPlaying']&&this['play']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-info')['defines'](function(){
SoundInfo=ig['Class']['extend']({
'FORMATS':{
'OGG':'.ogg','MP3':'.mp3'
},'sfx':{
'kittyopeningSound':{
'path':'media/audio/opening/kittyopening'
},'staticSound':{
'path':'media/audio/play/static'
},'openingSound':{
'path':'media/audio/opening/opening'
},'bubblePop':{
'path':'media/audio/game/pop'
},'bubbleStick':{
'path':'media/audio/game/stick'
},'gameover':{
'path':'media/audio/game/gameover'
},'boom':{
'path':'media/audio/game/boom'
},'nextLevel':{
'path':'media/audio/game/next-level'
},'buttonClick':{
'path':'media/audio/game/button-click'
},'buttonRelease':{
'path':'media/audio/game/button-release'
},'pwRow':{
'path':'media/audio/game/pw-row'
},'pwRainbow':{
'path':'media/audio/game/rainbow'
},'score':{
'path':'media/audio/game/score'
},'count':{
'path':'media/audio/game/count'
},'countEnd':{
'path':'media/audio/game/count-end'
}
},'bgm':{

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
ig['ua']['mobile']?(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x45b3da){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x45b3da);

},'muteBGM':function(_0x1f3159){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x1f3159);

},'unmuteSFX':function(_0x4813e4){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x4813e4);

},'unmuteBGM':function(_0xb19d7a){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0xb19d7a);

},'muteAll':function(_0x1821ab){
this['muteSFX'](_0x1821ab);
this['muteBGM'](_0x1821ab);

},'unmuteAll':function(_0x2afa76){
this['unlockWebAudio']();
this['unmuteSFX'](_0x2afa76);
this['unmuteBGM'](_0x2afa76);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x595942;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x57124f=this['bgmPlayer']['jukeboxPlayer'];
if(_0x57124f){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x595942=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x46a3b4=0.1;
ig['ua']['mobile']&&(_0x46a3b4=0.115,ig['ua']['android']&&(_0x46a3b4=0.45,_0x595942&&(_0x46a3b4=0.3)));
_0x57124f['settings']['spritemap']['music']&&(_0x595942=_0x57124f['settings']['spritemap']['music']['end']-_0x46a3b4,_0x57124f['getCurrentTime']()>=_0x595942&&(_0x595942=_0x57124f['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x57124f['play'](_0x595942,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x46a3b4)):_0x57124f['setCurrentTime'](_0x595942)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x595942=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x46a3b4=0.1,ig['ua']['mobile']&&(_0x46a3b4=0.115,ig['ua']['android']&&(_0x46a3b4=0.45,_0x595942&&(_0x46a3b4=0.3))),_0x57124f=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x57124f=0.05),ig['music']['currentTrack']&&(_0x595942=ig['music']['currentTrack']['duration']-_0x46a3b4,ig['music']['currentTrack']['currentTime']>=_0x595942&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x57124f,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x46a3b4)):ig['music']['currentTrack']['currentTime']=_0x57124f)));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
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
this['initVisibilityHandler']();
this['initFocusHandler']();
this['initPageTransitionHandler']();
ig['visibilityHandler']=this;

},'pauseHandler':function(){
ig['game']&&ig['game']['pauseGame']();
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},'resumeHandler':function(){
ig['game']&&ig['game']['resumeGame']();
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'initVisibilityHandler':function(){
this['browserPrefix']=this['getBrowserPrefix']();
this['hiddenPropertyName']=this['getHiddenPropertyName'](this['browserPrefix']);
this['visibilityEventName']=this['getVisibilityEventName'](this['browserPrefix']);
this['visibilityStateName']=this['getVisibilityStateName'](this['browserPrefix']);
this['visibilityEventName']&&document['addEventListener'](this['visibilityEventName'],this['onChange']['bind'](this),!0x0);

},'initFocusHandler':function(){
window['addEventListener']('blur',this['onChange']['bind'](this),!0x0);
document['addEventListener']('blur',this['onChange']['bind'](this),!0x0);
document['addEventListener']('focusout',this['onChange']['bind'](this),!0x0);
window['addEventListener']('focus',this['onChange']['bind'](this),!0x0);
document['addEventListener']('focus',this['onChange']['bind'](this),!0x0);
document['addEventListener']('focusin',this['onChange']['bind'](this),!0x0);

},'initPageTransitionHandler':function(){
window['addEventListener']('pagehide',this['onChange']['bind'](this),!0x0);
window['addEventListener']('pageshow',this['onChange']['bind'](this),!0x0);

},'getBrowserPrefix':function(){
var _0x2a57a7=null;
this['browserPrefixes']['forEach'](function(_0x450bef){
if(this['getHiddenPropertyName'](_0x450bef)in document)return _0x2a57a7=_0x450bef;

}['bind'](this));
return _0x2a57a7;

},'getHiddenPropertyName':function(_0x34472c){
return _0x34472c?_0x34472c+'Hidden':'hidden';

},'getVisibilityEventName':function(_0xff853a){
return(_0xff853a?_0xff853a:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x123027){
return _0x123027?_0x123027+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'onOverlayShow':function(){
this['systemPaused']();
this['isShowingOverlay']=!0x0;

},'onOverlayHide':function(){
this['isShowingOverlay']=!0x1;
this['systemResumed']();

},'systemPaused':function(){
if(this['isPaused'])return!0x1;
this['pauseHandler']();
return this['isPaused']=!0x0;

},'systemResumed':function(){
if(!this['isPaused']||!this['hasView']()||this['isShowingOverlay'])return!0x1;
if(!this['hasFocus']())if(ig['ua']['mobile'])if(this['isKaiOS']()){
if(!this['config']['allowResumeWithoutFocus']['mobile']['kaios'])return!0x1;

}else{
if(!this['config']['allowResumeWithoutFocus']['mobile']['default'])return!0x1;

}else if(!this['config']['allowResumeWithoutFocus']['desktop'])return!0x1;
this['focusOnResume']();
this['resumeHandler']();
this['focusAfterResume']();
this['isPaused']=!0x1;
return!0x0;

},'isKaiOS':function(){
return/KAIOS/['test'](navigator['userAgent'])||!0x1;

},'focusOnResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusOnResume']['mobile']['kaios']:this['config']['autoFocusOnResume']['mobile']['default']:this['config']['autoFocusOnResume']['desktop'];

},'focusAfterResume':function(){
return ig['ua']['mobile']?this['isKaiOS']()?this['config']['autoFocusAfterResume']['mobile']['kaios']:this['config']['autoFocusAfterResume']['mobile']['default']:this['config']['autoFocusAfterResume']['desktop'];

},'focus':function(_0x30ce7a){
window['focus']&&_0x30ce7a&&window['focus']();

},'handleDelayedEvent':function(_0x4e3114){
if(!this['hasView']()||'pause'===_0x4e3114['type']||'pageHide'===_0x4e3114['type']||'blur'===_0x4e3114['type']||'focusout'===_0x4e3114['type']){
if('blur'===_0x4e3114['type']||'focusout'===_0x4e3114['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x4e3114);

}if('focus'===_0x4e3114['type']||'focusin'===_0x4e3114['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x4e3114);

},'startDelayedEventHandler':function(_0x21e565){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x36e512){
this['handleDelayedEvent'](_0x36e512);

}['bind'](this,_0x21e565),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x21e565):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x956770){
this['handleDelayedEvent'](_0x956770);

}['bind'](this,_0x21e565),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x21e565):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x236923){
this['handleDelayedEvent'](_0x236923);

}['bind'](this,_0x21e565),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x21e565);

},'onChange':function(_0x5310f2){
this['startDelayedEventHandler'](_0x5310f2);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x5e5253){
return null!==this['get'](_0x5e5253);

},'initUnset':function(_0x39d0ef,_0x21c2b2){
null===this['get'](_0x39d0ef)&&this['set'](_0x39d0ef,_0x21c2b2);

},'get':function(_0x2b2a34){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2b2a34));

}catch(_0x4e8e57){
return window['localStorage']['getItem'](_0x2b2a34);

}
},'getInt':function(_0x150622){
return~~this['get'](_0x150622);

},'getFloat':function(_0x52f2a1){
return parseFloat(this['get'](_0x52f2a1));

},'getBool':function(_0x4476e1){
return!!this['get'](_0x4476e1);

},'key':function(_0x118700){
return this['isCapable']()?window['localStorage']['key'](_0x118700):null;

},'set':function(_0x11d27c,_0x278498){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x11d27c,JSON['stringify'](_0x278498));

}catch(_0x577ffd){
console['log'](_0x577ffd);

}
},'setHighest':function(_0x5b16ac,_0x3c9d46){
_0x3c9d46>this['getFloat'](_0x5b16ac)&&this['set'](_0x5b16ac,_0x3c9d46);

},'remove':function(_0x18f67b){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x18f67b);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.mouse')['defines'](function(){
Mouse=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'bindings':{
'click':[ig['KEY']['MOUSE1']]
},'init':function(){
ig['input']['initMouse']();
for(var _0x4c2a50 in this['bindings']){
this[_0x4c2a50]=_0x4c2a50;
for(var _0x25097c=0x0;
_0x25097c<this['bindings'][_0x4c2a50]['length'];
_0x25097c++)ig['input']['bind'](this['bindings'][_0x4c2a50][_0x25097c],_0x4c2a50);

}
},'getLast':function(){
return this['pos'];

},'getPos':function(){
this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['pos']['clone']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0xf394f0 in this['bindings']){
this[_0xf394f0]=_0xf394f0;
for(var _0x11b219=0x0;
_0x11b219<this['bindings'][_0xf394f0]['length'];
_0x11b219++)ig['input']['bind'](this['bindings'][_0xf394f0][_0x11b219],_0xf394f0);

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.gamepad-input')['defines'](function(){
ig['PADKEY']={
'BUTTON_0':0x0,'PADBUTTON_1':0x1,'BUTTON_2':0x2,'BUTTON_3':0x3,'BUTTON_LEFT_BUMPER':0x4,'BUTTON_RIGHT_BUMPER':0x5,'BUTTON_LEFT_TRIGGER':0x6,'BUTTON_RIGHT_TRIGGER':0x7,'BUTTON_LEFT_JOYSTICK':0xa,'BUTTON_RIGHT_JOYSTICK':0xb,'BUTTON_DPAD_UP':0xc,'BUTTON_DPAD_DOWN':0xd,'BUTTON_DPAD_LEFT':0xe,'BUTTON_DPAD_RIGHT':0xf,'BUTTON_MENU':0x10,'AXIS_LEFT_JOYSTICK_X':0x0,'AXIS_LEFT_JOYSTICK_Y':0x1,'AXIS_RIGHT_JOYSTICK_X':0x2,'AXIS_RIGHT_JOYSTICK_Y':0x3
};
ig['GamepadInput']=ig['Class']['extend']({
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
var _0x28ba46=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x28ba46&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x28ba46;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x46f22e){
return'object'==typeof _0x46f22e?_0x46f22e['pressed']:0x1==_0x46f22e;

},'buttonDown':function(_0x5006a0){
if(_0x5006a0=this['bindings'][_0x5006a0])this['states'][_0x5006a0]=!0x0,this['downLocks'][_0x5006a0]||(this['presses'][_0x5006a0]=!0x0,this['downLocks'][_0x5006a0]=!0x0);

},'buttonUp':function(_0x30b636){
if((_0x30b636=this['bindings'][_0x30b636])&&this['downLocks'][_0x30b636]&&!this['upLocks'][_0x30b636])this['states'][_0x30b636]=!0x1,this['releases'][_0x30b636]=!0x0,this['upLocks'][_0x30b636]=!0x0;

},'clearPressed':function(){
for(var _0x42c481 in this['releases'])this['states'][_0x42c481]=!0x1,this['downLocks'][_0x42c481]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x4dcfe7,_0x2d6210){
this['bindings'][_0x4dcfe7]=_0x2d6210;

},'unbind':function(_0x56683f){
this['releases'][this['bindings'][_0x56683f]]=!0x0;
this['bindings'][_0x56683f]=null;

},'unbindAll':function(){
this['bindings']={

};
this['states']={

};
this['presses']={

};
this['releases']={

};
this['downLocks']={

};
this['upLocks']={

};

},'state':function(_0x830485){
return this['states'][_0x830485];

},'pressed':function(_0x3a6293){
return this['presses'][_0x3a6293];

},'released':function(_0x5b9ea9){
return this['releases'][_0x5b9ea9];

},'clamp':function(_0x3add75,_0x1f5e0c,_0x10408d){
return _0x3add75<_0x1f5e0c?_0x1f5e0c:_0x3add75>_0x10408d?_0x10408d:_0x3add75;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x4b056c in this['bindings']){
for(var _0x4303d7=!0x1,_0x24b824=0x0;
_0x24b824<this['list']['length'];
_0x24b824++){
var _0x23fa00=this['list'][_0x24b824];
if(_0x23fa00&&_0x23fa00['buttons']&&this['buttonPressed'](_0x23fa00['buttons'][_0x4b056c])){
_0x4303d7=!0x0;
break;

}
}_0x4303d7?this['buttonDown'](_0x4b056c):this['buttonUp'](_0x4b056c);

}for(_0x24b824=0x0;
_0x24b824<this['list']['length'];
_0x24b824++)if((_0x23fa00=this['list'][_0x24b824])&&_0x23fa00['axes']){
_0x4b056c=_0x23fa00['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x4303d7=_0x23fa00['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x4043e5=_0x23fa00['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x23fa00=_0x23fa00['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x4b056c)?0x0:_0x4b056c;
this['leftStick']['y']+=isNaN(_0x4303d7)?0x0:_0x4303d7;
this['rightStick']['x']+=isNaN(_0x4043e5)?0x0:_0x4043e5;
this['rightStick']['y']+=isNaN(_0x23fa00)?0x0:_0x23fa00;

}0x0<this['list']['length']&&(this['leftStick']['x']=this['clamp'](this['leftStick']['x'],-0x1,0x1),this['leftStick']['y']=this['clamp'](this['leftStick']['y'],-0x1,0x1),this['rightStick']['x']=this['clamp'](this['rightStick']['x'],-0x1,0x1),this['rightStick']['y']=this['clamp'](this['rightStick']['y'],-0x1,0x1));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.gamepad')['requires']('plugins.io.gamepad-input')['defines'](function(){
Gamepad=ig['Class']['extend']({
'bindings':{
'padJump':[ig['PADKEY']['BUTTON_0']]
},'init':function(){
ig['gamepadInput']['start']();
for(var _0x53b227 in this['bindings'])for(var _0x4a4e34=0x0;
_0x4a4e34<this['bindings'][_0x53b227]['length'];
_0x4a4e34++)ig['gamepadInput']['bind'](this['bindings'][_0x53b227][_0x4a4e34],_0x53b227);

},'press':function(){

},'held':function(){

},'release':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch')['defines'](function(){
Multitouch=ig['Class']['extend']({
'init':function(){
ig['multitouchInput']['start']();

},'getTouchesPos':function(){
if(ig['ua']['mobile']){
if(0x0<ig['multitouchInput']['touches']['length']){
for(var _0x2062e0=[],_0x167c43=0x0;
_0x167c43<ig['multitouchInput']['touches']['length'];
_0x167c43++){
var _0x53a997=ig['multitouchInput']['touches'][_0x167c43];
_0x2062e0['push']({
'x':_0x53a997['x'],'y':_0x53a997['y']
});

}return _0x2062e0;

}return null;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.multitouch-input')['defines'](function(){
ig['MultitouchInput']=ig['Class']['extend']({
'isStart':!0x1,'touches':[],'multitouchCapable':!0x1,'lastEventUp':null,'start':function(){
this['isStart']||(this['isStart']=!0x0,navigator['maxTouchPoints']&&0x1<navigator['maxTouchPoints']&&(this['multitouchCapable']=!0x0),ig['ua']['touchDevice']&&(window['navigator']['msPointerEnabled']&&(ig['system']['canvas']['addEventListener']('MSPointerDown',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerUp',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('MSPointerMove',this['touchmove']['bind'](this),!0x1),ig['system']['canvas']['style']['msContentZooming']='none',ig['system']['canvas']['style']['msTouchAction']='none'),ig['system']['canvas']['addEventListener']('touchstart',this['touchdown']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchend',this['touchup']['bind'](this),!0x1),ig['system']['canvas']['addEventListener']('touchmove',this['touchmove']['bind'](this),!0x1)));

},'touchmove':function(_0x2a9698){
if(ig['ua']['touchDevice']){
var _0x5533bd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3cbe54=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5533bd=ig['system']['scale']*(_0x5533bd/ ig['system']['realWidth']),_0x3cbe54=ig['system']['scale']*(_0x3cbe54/ ig['system']['realHeight']);
if(_0x2a9698['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x2a9698['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x46137a={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x46137a=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x209813=0x0;
_0x209813<_0x2a9698['touches']['length'];
_0x209813++){
var _0x481f86=_0x2a9698['touches'][_0x209813];
_0x481f86&&this['touches']['push']({
'x':(_0x481f86['clientX']-_0x46137a['left'])/_0x5533bd,'y':(_0x481f86['clientY']-_0x46137a['top'])/_0x3cbe54
});

}
}else this['windowMove'](_0x2a9698);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4a366e){

}
},'touchdown':function(_0x573471){
var _0x12f04c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1d24fe=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x12f04c=ig['system']['scale']*(_0x12f04c/ ig['system']['realWidth']),_0x1d24fe=ig['system']['scale']*(_0x1d24fe/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x573471);
else if(ig['ua']['touchDevice']&&_0x573471['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x573471['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0xecc3e2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xecc3e2=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1f8265=0x0;
_0x1f8265<_0x573471['touches']['length'];
_0x1f8265++){
var _0x17fa51=_0x573471['touches'][_0x1f8265];
_0x17fa51&&this['touches']['push']({
'x':(_0x17fa51['clientX']-_0xecc3e2['left'])/_0x12f04c,'y':(_0x17fa51['clientY']-_0xecc3e2['top'])/_0x1d24fe
});

}
}
},'touchup':function(_0x2195e4){
var _0x1d10aa=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x1d10aa=ig['system']['scale']*(_0x1d10aa/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x2195e4);
else{
this['lastEventUp']=_0x2195e4;
var _0x56b461={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x56b461=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x2195e4=(_0x2195e4['changedTouches'][0x0]['clientX']-_0x56b461['left'])/_0x1d10aa;
for(_0x1d10aa=0x0;
_0x1d10aa<this['touches']['length'];
_0x1d10aa++)this['touches'][_0x1d10aa]['x']>=_0x2195e4-0x28&&this['touches'][_0x1d10aa]['x']<=_0x2195e4+0x28&&this['touches']['splice'](_0x1d10aa,0x1);

}
}if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x270b00){

}
},'windowKeyDown':function(_0x2a6cbc){
var _0x1920f3=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x47018a=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1920f3=ig['system']['scale']*(_0x1920f3/ ig['system']['realWidth']),_0x47018a=ig['system']['scale']*(_0x47018a/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x177937={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x177937=ig['system']['canvas']['getBoundingClientRect']());
_0x2a6cbc=_0x2a6cbc['changedTouches']?_0x2a6cbc['changedTouches']:[_0x2a6cbc];
for(var _0x4e2e80=0x0;
_0x4e2e80<_0x2a6cbc['length'];
++_0x4e2e80){
for(var _0x5c9510=_0x2a6cbc[_0x4e2e80],_0x32ca54='undefined'!=typeof _0x5c9510['identifier']?_0x5c9510['identifier']:'undefined'!=typeof _0x5c9510['pointerId']?_0x5c9510['pointerId']:0x1,_0x56fe5d=(_0x5c9510['clientX']-_0x177937['left'])/_0x1920f3,_0x5c9510=(_0x5c9510['clientY']-_0x177937['top'])/_0x47018a,_0x195538=0x0;
_0x195538<this['touches']['length'];
++_0x195538)this['touches'][_0x195538]['identifier']==_0x32ca54&&this['touches']['splice'](_0x195538,0x1);
this['touches']['push']({
'x':_0x56fe5d,'y':_0x5c9510,'identifier':_0x32ca54
});

}for(_0x1920f3=0x0;
_0x1920f3<this['touches']['length'];
_0x1920f3++);

}
},'windowKeyUp':function(_0x3a84dd){
_0x3a84dd='undefined'!=typeof _0x3a84dd['identifier']?_0x3a84dd['identifier']:'undefined'!=typeof _0x3a84dd['pointerId']?_0x3a84dd['pointerId']:0x1;
for(var _0x538aee=0x0;
_0x538aee<this['touches']['length'];
++_0x538aee)this['touches'][_0x538aee]['identifier']==_0x3a84dd&&this['touches']['splice'](_0x538aee,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x6ddc9){

}
},'windowMove':function(_0x28dd52){
var _0x19414f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1d8228=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x19414f=ig['system']['scale']*(_0x19414f/ ig['system']['realWidth']),_0x1d8228=ig['system']['scale']*(_0x1d8228/ ig['system']['realHeight']),_0x261426={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x261426=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x529364='undefined'!=typeof _0x28dd52['identifier']?_0x28dd52['identifier']:'undefined'!=typeof _0x28dd52['pointerId']?_0x28dd52['pointerId']:0x1,_0x48f8e9=0x0;
_0x48f8e9<this['touches']['length'];
++_0x48f8e9)if(this['touches'][_0x48f8e9]['identifier']==_0x529364){
var _0x30f470=(_0x28dd52['clientY']-_0x261426['top'])/_0x1d8228;
this['touches'][_0x48f8e9]['x']=(_0x28dd52['clientX']-_0x261426['left'])/_0x19414f;
this['touches'][_0x48f8e9]['y']=_0x30f470;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x41c3a6){

}
},'clear':function(){
for(var _0x26070d=0x0;
_0x26070d<this['released']['length'];
++_0x26070d)this['released'][_0x26070d]&&(this['released']['splice'](_0x26070d,0x1),_0x26070d--);

},'pollMultitouch':function(_0x46eccb){
!this['multitouchCapable']&&0x1<_0x46eccb&&(this['multitouchCapable']=!0x0);

},'spliceFromArray':function(_0xb23ab1,_0x1e6c5f){
for(var _0x3ae3b4=0x0;
_0x3ae3b4<_0x1e6c5f['length'];
_0x3ae3b4++)for(var _0x3e225f=0x0;
_0x3e225f<_0xb23ab1['length'];
_0x3e225f++)_0xb23ab1[_0x3e225f]['identifier']===_0x1e6c5f[_0x3ae3b4]['identifier']&&(_0xb23ab1['splice'](_0x3e225f,0x1),_0x3e225f--);

},'updateSizeProperties':function(){
var _0x4e450f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x5f09d5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'];
this['scaleX']=ig['system']['scale']*(_0x4e450f/ ig['system']['realWidth']);
this['scaleY']=ig['system']['scale']*(_0x5f09d5/ ig['system']['realHeight']);

},'upgrade':function(_0x2b4f1,_0x21f255,_0x3bb861){
var _0x2fbfa1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2fbfa1=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1968e5=(_0x3bb861['clientX']-_0x2fbfa1['left'])/this['scaleX'],_0x2fbfa1=(_0x3bb861['clientY']-_0x2fbfa1['top'])/this['scaleY'],_0x2e044d=0x0;
_0x2e044d<_0x2b4f1['length'];
_0x2e044d++)if(void 0x0!==typeof _0x2b4f1[_0x2e044d]['identifier']&&void 0x0!==typeof _0x3bb861['identifier']&&_0x3bb861['identifier']===_0x2b4f1[_0x2e044d]['identifier']){
_0x2b4f1['splice'](_0x2e044d,0x1);
_0x21f255['push']({
'identifier':_0x3bb861['identifier'],'x':_0x1968e5,'y':_0x2fbfa1
});
break;

}
},'updateArray':function(_0xcf258b,_0x4c6d6c){
var _0x3301ae={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3301ae=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x486401=(_0x4c6d6c['clientX']-_0x3301ae['left'])/this['scaleX'],_0x3301ae=(_0x4c6d6c['clientY']-_0x3301ae['top'])/this['scaleY'],_0x284845=0x0;
_0x284845<_0xcf258b['length'];
_0x284845++)if(void 0x0!==typeof _0xcf258b[_0x284845]['identifier']&&void 0x0!==typeof _0x4c6d6c['identifier']&&_0x4c6d6c['identifier']===_0xcf258b[_0x284845]['identifier']){
_0xcf258b[_0x284845]['x']=_0x486401;
_0xcf258b[_0x284845]['y']=_0x3301ae;
break;

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.fake-storage')['requires']('impact.game')['defines'](function(){
ig['FakeStorage']=ig['Class']['extend']({
'tempData':{

},'init':function(){
ig['FakeStorage']['instance']=this;

},'initUnset':function(_0x994eff,_0x3c70e3){
null===this['get'](_0x994eff)&&this['set'](_0x994eff,_0x3c70e3);

},'set':function(_0x16b534,_0x26896b){
this['tempData'][_0x16b534]=JSON['stringify'](_0x26896b);

},'setHighest':function(_0x5514ab,_0x56f452){
_0x56f452>this['getFloat'](_0x5514ab)&&this['set'](_0x5514ab,_0x56f452);

},'get':function(_0x5079ca){
return'undefined'==typeof this['tempData'][_0x5079ca]?null:JSON['parse'](this['tempData'][_0x5079ca]);

},'getInt':function(_0x291e9e){
return~~this['get'](_0x291e9e);

},'getFloat':function(_0x527b51){
return parseFloat(this['get'](_0x527b51));

},'getBool':function(_0x3503e5){
return!!this['get'](_0x3503e5);

},'isSet':function(_0xd72f33){
return null!==this['get'](_0xd72f33);

},'remove':function(_0x92741){
delete this['tempData'][_0x92741];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'version':'1.0.0','storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
ig['multitouchInput']=new ig['MultitouchInput']();
ig['gamepadInput']=new ig['GamepadInput']();
this['unbindAll']();
this['initStorage']();
this['initMouse']();
this['initKeyboard']();

},'unbindAll':function(){
ig['input']['unbindAll']();
ig['gamepadInput']['unbindAll']();

},'initStorage':function(){
try{
window['localStorage']['setItem']('test','test'),window['localStorage']['removeItem']('test'),this['storage']=new ig['Storage']();

}catch(_0x3260c1){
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

},'press':function(_0x25e1e5){
return ig['input']['pressed'](_0x25e1e5)||this['gamepad']&&this['gamepad']['press'](_0x25e1e5)?!0x0:!0x1;

},'held':function(_0xf640a1){
return ig['input']['state'](_0xf640a1)||this['gamepad']&&this['gamepad']['state'](_0xf640a1)?!0x0:!0x1;

},'release':function(_0x315527){
return ig['input']['released'](_0x315527)||this['gamepad']&&this['gamepad']['released'](_0x315527)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getLastClickPos':function(){
return this['mouse']['getLast']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x2fbb25,_0x319f4a,_0x27df6e,_0x2092c2,_0x302c3b){
return _0x2fbb25['x']>_0x319f4a+_0x2092c2||_0x2fbb25['x']<_0x319f4a||_0x2fbb25['y']>_0x27df6e+_0x302c3b||_0x2fbb25['y']<_0x27df6e?!0x1:!0x0;

},'clear':function(){
ig['multitouchInput']['clear']();

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x524072){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x26f2ec){
return'function'===typeof this['storage']['isSet']?this['storage']['isSet'](_0x26f2ec):null;

},'storageGet':function(_0xbeeaa6){
return'function'===typeof this['storage']['get']?this['storage']['get'](_0xbeeaa6):null;

},'storageSet':function(_0x10b322,_0x2291a4){
return'function'===typeof this['storage']['set']?this['storage']['set'](_0x10b322,_0x2291a4):null;

},'assert':function(_0x8713a9,_0x3dff2e,_0x412fe1){
if(_0x3dff2e!==_0x412fe1)throw'actualValue:'+_0x3dff2e+'\x20not\x20equal\x20to\x20testValue:'+_0x412fe1+'\x20at\x20'+_0x8713a9;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game';
ig['Game']['prototype']['version']='1.0.0';
ig['Game']['prototype']['sessionData']={

};
ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'level':0x1,'score':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x2dd28f=this['storage']['get'](this['storageName']);
if(null===_0x2dd28f||'undefined'===typeof _0x2dd28f)_0x2dd28f=this['initData']();
for(var _0x1c8ab3 in _0x2dd28f)this['sessionData'][_0x1c8ab3]=_0x2dd28f[_0x1c8ab3];
this['storage']['set'](this['storageName'],_0x2dd28f);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x18586d=this['storage']['get'](this['storageName']),_0x4d517a;
for(_0x4d517a in _0x18586d)_0x18586d[_0x4d517a]=this['sessionData'][_0x4d517a];
this['storage']['set'](this['storageName'],_0x18586d);

};
ig['Game']['prototype']['load']=function(_0xce6c84){
return this['storage']['get'](this['storageName'])[_0xce6c84];

};
ig['Game']['prototype']['save']=function(_0x282764,_0x529ce3){
var _0x638d03=this['storage']['get'](this['storageName']);
_0x638d03[_0x282764]=_0x529ce3;
this['storage']['set'](this['storageName'],_0x638d03);

};

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x49089e){
for(var _0x28292c=0x0;
_0x28292c<this['length'];
++_0x28292c)if(this[_0x28292c]===_0x49089e)return _0x28292c;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x5d2942=[],_0x45fab6=0x0;
_0x45fab6<this['tweens']['length'];
_0x45fab6++)this['tweens'][_0x45fab6]['update'](),this['tweens'][_0x45fab6]['complete']||_0x5d2942['push'](this['tweens'][_0x45fab6]);
this['tweens']=_0x5d2942;

}
};
ig['Entity']['prototype']['tween']=function(_0x3a3ad9,_0x2ce135,_0x3029e8){
_0x3a3ad9=new ig['Tween'](this,_0x3a3ad9,_0x2ce135,_0x3029e8);
this['tweens']['push'](_0x3a3ad9);
return _0x3a3ad9;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0xde1429=0x0;
_0xde1429<this['tweens']['length'];
_0xde1429++)this['tweens'][_0xde1429]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0xcee7a9=0x0;
_0xcee7a9<this['tweens']['length'];
_0xcee7a9++)this['tweens'][_0xcee7a9]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x198d3f){
for(var _0x1d64fb=0x0;
_0x1d64fb<this['tweens']['length'];
_0x1d64fb++)this['tweens'][_0x1d64fb]['stop'](_0x198d3f);

};
ig['Tween']=function(_0x1000a8,_0xfcc5da,_0x9e2fb0,_0x3bd209){
var _0x14c590={

},_0xc9a7a2={

},_0x522f79={

},_0x1c292b=0x0,_0x46b624=!0x1,_0x51abec=!0x1,_0x483c9c=!0x1;
this['duration']=_0x9e2fb0;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x3bd209);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x9182d){
_0x483c9c=_0x9182d;

};
this['initEnd']=function(_0x1b197a,_0x451d5b,_0x17cf99){
if('object'!==typeof _0x451d5b[_0x1b197a])_0x17cf99[_0x1b197a]=_0x451d5b[_0x1b197a];
else for(subprop in _0x451d5b[_0x1b197a])_0x17cf99[_0x1b197a]||(_0x17cf99[_0x1b197a]={

}),this['initEnd'](subprop,_0x451d5b[_0x1b197a],_0x17cf99[_0x1b197a]);

};
this['initStart']=function(_0x172795,_0x5b814d,_0x2e0293,_0x2e71d2){
if('object'!==typeof _0x2e0293[_0x172795])'undefined'!==typeof _0x5b814d[_0x172795]&&(_0x2e71d2[_0x172795]=_0x2e0293[_0x172795]);
else for(subprop in _0x2e0293[_0x172795])_0x2e71d2[_0x172795]||(_0x2e71d2[_0x172795]={

}),'undefined'!==typeof _0x5b814d[_0x172795]&&this['initStart'](subprop,_0x5b814d[_0x172795],_0x2e0293[_0x172795],_0x2e71d2[_0x172795]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x1c292b=0x0;
-0x1==_0x1000a8['tweens']['indexOf'](this)&&_0x1000a8['tweens']['push'](this);
_0x51abec=!0x0;
_0x46b624=new ig['Timer']();
for(var _0x4f6892 in _0xfcc5da)this['initEnd'](_0x4f6892,_0xfcc5da,_0xc9a7a2);
for(_0x4f6892 in _0xc9a7a2)this['initStart'](_0x4f6892,_0xc9a7a2,_0x1000a8,_0x14c590),this['initDelta'](_0x4f6892,_0x522f79,_0x1000a8,_0xc9a7a2);

};
this['initDelta']=function(_0x4efb7c,_0x374933,_0x1a049b,_0xf5e5d3){
if('object'!==typeof _0xf5e5d3[_0x4efb7c])_0x374933[_0x4efb7c]=_0xf5e5d3[_0x4efb7c]-_0x1a049b[_0x4efb7c];
else for(subprop in _0xf5e5d3[_0x4efb7c])_0x374933[_0x4efb7c]||(_0x374933[_0x4efb7c]={

}),this['initDelta'](subprop,_0x374933[_0x4efb7c],_0x1a049b[_0x4efb7c],_0xf5e5d3[_0x4efb7c]);

};
this['propUpdate']=function(_0x587140,_0x1004a0,_0x49fbfa,_0x4d8fdd,_0x391942){
if('object'!==typeof _0x49fbfa[_0x587140])_0x1004a0[_0x587140]='undefined'!=typeof _0x49fbfa[_0x587140]?_0x49fbfa[_0x587140]+_0x4d8fdd[_0x587140]*_0x391942:_0x1004a0[_0x587140];
else for(subprop in _0x49fbfa[_0x587140])this['propUpdate'](subprop,_0x1004a0[_0x587140],_0x49fbfa[_0x587140],_0x4d8fdd[_0x587140],_0x391942);

};
this['propSet']=function(_0x31fdf8,_0x2b52b1,_0x588eb5){
if('object'!==typeof _0x2b52b1[_0x31fdf8])_0x588eb5[_0x31fdf8]=_0x2b52b1[_0x31fdf8];
else for(subprop in _0x2b52b1[_0x31fdf8])_0x588eb5[_0x31fdf8]||(_0x588eb5[_0x31fdf8]={

}),this['propSet'](subprop,_0x2b52b1[_0x31fdf8],_0x588eb5[_0x31fdf8]);

};
this['update']=function(){
if(!_0x51abec)return!0x1;
if(this['delay']){
if(_0x46b624['delta']()<this['delay'])return;
this['delay']=0x0;
_0x46b624['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x6f0337=(_0x46b624['delta']()+_0x1c292b)/this['duration'],_0x6f0337=0x1<_0x6f0337?0x1:_0x6f0337,_0x19656b=this['easing'](_0x6f0337);
for(property in _0x522f79)this['propUpdate'](property,_0x1000a8,_0x14c590,_0x522f79,_0x19656b);
if(0x1<=_0x6f0337){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x483c9c&&_0x483c9c['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x14c590)this['propSet'](property,_0x14c590,_0x1000a8);
_0x1c292b=0x0;
_0x46b624['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x6f0337={

};
_0x19656b={

};
ig['merge'](_0x6f0337,_0xc9a7a2);
ig['merge'](_0x19656b,_0x14c590);
ig['merge'](_0x14c590,_0x6f0337);
ig['merge'](_0xc9a7a2,_0x19656b);
for(property in _0xc9a7a2)this['initDelta'](property,_0x522f79,_0x1000a8,_0xc9a7a2);
_0x1c292b=0x0;
_0x46b624['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x46b624&&_0x46b624['delta']&&(_0x1c292b+=_0x46b624['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x46b624&&_0x46b624['reset']&&_0x46b624['reset']();

};
this['stop']=function(_0x5aff7d){
_0x5aff7d&&(this['loop']=this['complete']=this['paused']=!0x1,_0x1c292b+=_0x9e2fb0,this['update']());
this['complete']=!0x0;

};

};
ig['Tween']['Loop']={
'Revert':0x1,'Reverse':0x2
};
ig['Tween']['Easing']={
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
};
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0xa8306f){
return _0xa8306f;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x13ec99){
return _0x13ec99*_0x13ec99;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x35f320){
return-_0x35f320*(_0x35f320-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5cbff3){
return 0x1>(_0x5cbff3*=0x2)?0.5*_0x5cbff3*_0x5cbff3:-0.5*(--_0x5cbff3*(_0x5cbff3-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x3fef16){
return _0x3fef16*_0x3fef16*_0x3fef16;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x590767){
return--_0x590767*_0x590767*_0x590767+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3bfec3){
return 0x1>(_0x3bfec3*=0x2)?0.5*_0x3bfec3*_0x3bfec3*_0x3bfec3:0.5*((_0x3bfec3-=0x2)*_0x3bfec3*_0x3bfec3+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x1541ba){
return _0x1541ba*_0x1541ba*_0x1541ba*_0x1541ba;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x52ef6d){
return-(--_0x52ef6d*_0x52ef6d*_0x52ef6d*_0x52ef6d-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x284c76){
return 0x1>(_0x284c76*=0x2)?0.5*_0x284c76*_0x284c76*_0x284c76*_0x284c76:-0.5*((_0x284c76-=0x2)*_0x284c76*_0x284c76*_0x284c76-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x419ba9){
return _0x419ba9*_0x419ba9*_0x419ba9*_0x419ba9*_0x419ba9;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x39fd15){
return(_0x39fd15-=0x1)*_0x39fd15*_0x39fd15*_0x39fd15*_0x39fd15+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3f19ac){
return 0x1>(_0x3f19ac*=0x2)?0.5*_0x3f19ac*_0x3f19ac*_0x3f19ac*_0x3f19ac*_0x3f19ac:0.5*((_0x3f19ac-=0x2)*_0x3f19ac*_0x3f19ac*_0x3f19ac*_0x3f19ac+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x224728){
return-Math['cos'](_0x224728*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3985a7){
return Math['sin'](_0x3985a7*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x461184){
return-0.5*(Math['cos'](Math['PI']*_0x461184)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x4e443f){
return 0x0==_0x4e443f?0x0:Math['pow'](0x2,0xa*(_0x4e443f-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x31b9b2){
return 0x1==_0x31b9b2?0x1:-Math['pow'](0x2,-0xa*_0x31b9b2)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x12078a){
return 0x0==_0x12078a?0x0:0x1==_0x12078a?0x1:0x1>(_0x12078a*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x12078a-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x12078a-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x253dd2){
return-(Math['sqrt'](0x1-_0x253dd2*_0x253dd2)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x4e070e){
return Math['sqrt'](0x1- --_0x4e070e*_0x4e070e);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x497cb6){
return 0x1>(_0x497cb6/=0.5)?-0.5*(Math['sqrt'](0x1-_0x497cb6*_0x497cb6)-0x1):0.5*(Math['sqrt'](0x1-(_0x497cb6-=0x2)*_0x497cb6)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x1cc13a){
var _0xf5fe63,_0xf56aa0=0.1,_0x621a66=0.4;
if(0x0==_0x1cc13a)return 0x0;
if(0x1==_0x1cc13a)return 0x1;
_0x621a66||(_0x621a66=0.3);
!_0xf56aa0||0x1>_0xf56aa0?(_0xf56aa0=0x1,_0xf5fe63=_0x621a66/0x4):_0xf5fe63=_0x621a66/(0x2*Math['PI'])*Math['asin'](0x1/_0xf56aa0);
return-(_0xf56aa0*Math['pow'](0x2,0xa*(_0x1cc13a-=0x1))*Math['sin'](0x2*(_0x1cc13a-_0xf5fe63)*Math['PI']/_0x621a66));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x1ee65d){
var _0xee059a,_0x52cc5a=0.1,_0x270d3c=0.4;
if(0x0==_0x1ee65d)return 0x0;
if(0x1==_0x1ee65d)return 0x1;
_0x270d3c||(_0x270d3c=0.3);
!_0x52cc5a||0x1>_0x52cc5a?(_0x52cc5a=0x1,_0xee059a=_0x270d3c/0x4):_0xee059a=_0x270d3c/(0x2*Math['PI'])*Math['asin'](0x1/_0x52cc5a);
return _0x52cc5a*Math['pow'](0x2,-0xa*_0x1ee65d)*Math['sin'](0x2*(_0x1ee65d-_0xee059a)*Math['PI']/_0x270d3c)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x51c386){
var _0x32fb56,_0x25fe23=0.1,_0x5421b0=0.4;
if(0x0==_0x51c386)return 0x0;
if(0x1==_0x51c386)return 0x1;
_0x5421b0||(_0x5421b0=0.3);
!_0x25fe23||0x1>_0x25fe23?(_0x25fe23=0x1,_0x32fb56=_0x5421b0/0x4):_0x32fb56=_0x5421b0/(0x2*Math['PI'])*Math['asin'](0x1/_0x25fe23);
return 0x1>(_0x51c386*=0x2)?-0.5*_0x25fe23*Math['pow'](0x2,0xa*(_0x51c386-=0x1))*Math['sin'](0x2*(_0x51c386-_0x32fb56)*Math['PI']/_0x5421b0):0.5*_0x25fe23*Math['pow'](0x2,-0xa*(_0x51c386-=0x1))*Math['sin'](0x2*(_0x51c386-_0x32fb56)*Math['PI']/_0x5421b0)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x415634){
return _0x415634*_0x415634*(2.70158*_0x415634-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x5be541){
return(_0x5be541-=0x1)*_0x5be541*(2.70158*_0x5be541+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4e70c5){
return 0x1>(_0x4e70c5*=0x2)?0.5*_0x4e70c5*_0x4e70c5*(3.5949095*_0x4e70c5-2.5949095):0.5*((_0x4e70c5-=0x2)*_0x4e70c5*(3.5949095*_0x4e70c5+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x4456c6){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x4456c6);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x703792){
return(_0x703792/=0x1)<0x1/2.75?7.5625*_0x703792*_0x703792:_0x703792<0x2/2.75?7.5625*(_0x703792-=1.5/2.75)*_0x703792+0.75:_0x703792<2.5/2.75?7.5625*(_0x703792-=2.25/2.75)*_0x703792+0.9375:7.5625*(_0x703792-=2.625/2.75)*_0x703792+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x2f8618){
return 0.5>_0x2f8618?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x2f8618):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x2f8618-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x56d648,_0x2132ac){
var _0x2ca1d0=_0x56d648['length']-0x1,_0x297802=_0x2ca1d0*_0x2132ac,_0x5465da=Math['floor'](_0x297802),_0xc8bcb8=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x2132ac?_0xc8bcb8(_0x56d648[0x0],_0x56d648[0x1],_0x297802):0x1<_0x2132ac?_0xc8bcb8(_0x56d648[_0x2ca1d0],_0x56d648[_0x2ca1d0-0x1],_0x2ca1d0-_0x297802):_0xc8bcb8(_0x56d648[_0x5465da],_0x56d648[_0x5465da+0x1>_0x2ca1d0?_0x2ca1d0:_0x5465da+0x1],_0x297802-_0x5465da);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x3d4444){
this['standing']=!0x1;
_0x3d4444['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3d4444['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3d4444['collision']['slope']){
var _0x364ec4=_0x3d4444['collision']['slope'];
if(0x0<this['bounciness']){
var _0x29d1b0=this['vel']['x']*_0x364ec4['nx']+this['vel']['y']*_0x364ec4['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x364ec4['nx']*_0x29d1b0)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x364ec4['ny']*_0x29d1b0)*this['bounciness'];

}else _0x29d1b0=(this['vel']['x']*_0x364ec4['x']+this['vel']['y']*_0x364ec4['y'])/(_0x364ec4['x']*_0x364ec4['x']+_0x364ec4['y']*_0x364ec4['y']),this['vel']['x']=_0x364ec4['x']*_0x29d1b0,this['vel']['y']=_0x364ec4['y']*_0x29d1b0,_0x364ec4=Math['atan2'](_0x364ec4['x'],_0x364ec4['y']),_0x364ec4>this['slopeStanding']['min']&&_0x364ec4<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x3d4444['pos']['x'];
this['pos']['y']=_0x3d4444['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x42b3dd){
for(var _0x4b5923=0x0;
_0x4b5923<this['length'];
++_0x4b5923)if(this[_0x4b5923]===_0x42b3dd)return _0x4b5923;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x54280a){
this['_tweens']['push'](_0x54280a);

},'remove':function(_0x3ebaba){
_0x3ebaba=this['_tweens']['indexOf'](_0x3ebaba);
-0x1!==_0x3ebaba&&this['_tweens']['splice'](_0x3ebaba,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x2282b0=0x0,_0x10e9bf=null;
_0x2282b0<this['_tweens']['length'];
)_0x10e9bf=this['_tweens'][_0x2282b0],_0x10e9bf['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x10e9bf),_0x10e9bf['pause']()),_0x2282b0++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x16ed50=0x0;
_0x16ed50<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x16ed50]['resume'](),_0x16ed50++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x5bd50d,_0x286a64){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x1d4d23=0x0;
for(_0x5bd50d=void 0x0!==_0x5bd50d?_0x5bd50d:ig['game']['tweens']['now']();
_0x1d4d23<this['_tweens']['length'];
)this['_tweens'][_0x1d4d23]['update'](_0x5bd50d)||_0x286a64?_0x1d4d23++:this['_tweens']['splice'](_0x1d4d23,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x2b4013){
this['_object']=_0x2b4013;

},'to':function(_0x14ef4b,_0x468c43){
this['_valuesEnd']=_0x14ef4b;
void 0x0!==_0x468c43&&(this['_duration']=_0x468c43);
return this;

},'start':function(_0x3e70fe){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3e70fe?_0x3e70fe:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x31bced in this['_valuesEnd']){
if(this['_valuesEnd'][_0x31bced]instanceof Array){
if(0x0===this['_valuesEnd'][_0x31bced]['length'])continue;
this['_valuesEnd'][_0x31bced]=[this['_object'][_0x31bced]]['concat'](this['_valuesEnd'][_0x31bced]);

}void 0x0!==this['_object'][_0x31bced]&&(this['_valuesStart'][_0x31bced]=this['_object'][_0x31bced],!0x1===this['_valuesStart'][_0x31bced]instanceof Array&&(this['_valuesStart'][_0x31bced]*=0x1),this['_valuesStartRepeat'][_0x31bced]=this['_valuesStart'][_0x31bced]||0x0);

}return this;

},'stop':function(){
if(!this['_isPlaying'])return this;
ig['game']['tweens']['remove'](this);
this['_isPlaying']=!0x1;
null!==this['_onStopCallback']&&this['_onStopCallback']['call'](this['_object'],this['_object']);
this['stopChainedTweens']();
return this;

},'pause':function(){
if(!this['_isPlaying'])return this;
ig['game']['tweens']['remove'](this);
this['_isPlaying']=!0x1;
this['_pauseTime']=ig['game']['tweens']['now']();
null!==this['_onPauseCallback']&&this['_onPauseCallback']['call'](this['_object'],this['_object']);
return this;

},'resume':function(){
if(this['_isPlaying']||!this['_pauseTime'])return this;
var _0x268415=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x268415;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x3eeafa=0x0,_0x159c99=this['_chainedTweens']['length'];
_0x3eeafa<_0x159c99;
_0x3eeafa++)this['_chainedTweens'][_0x3eeafa]['stop']();

},'delay':function(_0x4e3aa){
this['_delayTime']=_0x4e3aa;
return this;

},'repeat':function(_0x5ccfed){
this['_repeat']=_0x5ccfed;
return this;

},'repeatDelay':function(_0x3acfda){
this['_repeatDelayTime']=_0x3acfda;
return this;

},'yoyo':function(_0x46aaaa){
this['_yoyo']=_0x46aaaa;
return this;

},'easing':function(_0x45324c){
this['_easingFunction']=_0x45324c;
return this;

},'interpolation':function(_0x37f423){
this['_interpolationFunction']=_0x37f423;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x21f118){
this['_onStartCallback']=_0x21f118;
return this;

},'onUpdate':function(_0x4e4a2b){
this['_onUpdateCallback']=_0x4e4a2b;
return this;

},'onComplete':function(_0x24faa0){
this['_onCompleteCallback']=_0x24faa0;
return this;

},'onStop':function(_0x5558d4){
this['_onStopCallback']=_0x5558d4;
return this;

},'onPause':function(_0x18b704){
this['_onPauseCallback']=_0x18b704;
return this;

},'onResume':function(_0x46d38e){
this['_onResumeCallback']=_0x46d38e;
return this;

},'update':function(_0x1d0b68){
var _0x34f1f8,_0x5ade85,_0x46700a;
if(_0x1d0b68<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x5ade85=(_0x1d0b68-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x5ade85=0x1<_0x5ade85?0x1:_0x5ade85;
_0x46700a=this['_easingFunction'](_0x5ade85);
for(_0x34f1f8 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x34f1f8]){
var _0x169d65=this['_valuesStart'][_0x34f1f8]||0x0,_0x4a730a=this['_valuesEnd'][_0x34f1f8];
_0x4a730a instanceof Array?this['_object'][_0x34f1f8]=this['_interpolationFunction'](_0x4a730a,_0x46700a):('string'===typeof _0x4a730a&&(_0x4a730a='+'===_0x4a730a['charAt'](0x0)||'-'===_0x4a730a['charAt'](0x0)?_0x169d65+parseFloat(_0x4a730a):parseFloat(_0x4a730a)),'number'===typeof _0x4a730a&&(this['_object'][_0x34f1f8]=_0x169d65+(_0x4a730a-_0x169d65)*_0x46700a));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x46700a);
if(0x1===_0x5ade85)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x34f1f8 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x34f1f8]&&(this['_valuesStartRepeat'][_0x34f1f8]=_valuesStartRepeat[_0x34f1f8]+parseFloat(_valuesEnd[_0x34f1f8])),this['_yoyo']&&(_0x5ade85=this['_valuesStartRepeat'][_0x34f1f8],this['_valuesStartRepeat'][_0x34f1f8]=this['_valuesEnd'][_0x34f1f8],this['_valuesEnd'][_0x34f1f8]=_0x5ade85),this['_valuesStart'][_0x34f1f8]=this['_valuesStartRepeat'][_0x34f1f8];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x1d0b68+this['_repeatDelayTime']:_0x1d0b68+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x1d0b68=0x0;
for(_0x34f1f8=this['_chainedTweens']['length'];
_0x1d0b68<_0x34f1f8;
_0x1d0b68++)this['_chainedTweens'][_0x1d0b68]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x387956=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0xb608fd,_0x2fa540){
var _0x7b8032=_0xb608fd['length']-0x1,_0x1d201c=_0x7b8032*_0x2fa540,_0x16050b=Math['floor'](_0x1d201c),_0x5b74a7=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x2fa540?_0x5b74a7(_0xb608fd[0x0],_0xb608fd[0x1],_0x1d201c):0x1<_0x2fa540?_0x5b74a7(_0xb608fd[_0x7b8032],_0xb608fd[_0x7b8032-0x1],_0x7b8032-_0x1d201c):_0x5b74a7(_0xb608fd[_0x16050b],_0xb608fd[_0x16050b+0x1>_0x7b8032?_0x7b8032:_0x16050b+0x1],_0x1d201c-_0x16050b);

},'Bezier':function(_0x5b1598,_0x255f51){
for(var _0x2c2273=0x0,_0x5e5ee7=_0x5b1598['length']-0x1,_0x206f95=Math['pow'],_0x4bc354=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x73e177=0x0;
_0x73e177<=_0x5e5ee7;
_0x73e177++)_0x2c2273+=_0x206f95(0x1-_0x255f51,_0x5e5ee7-_0x73e177)*_0x206f95(_0x255f51,_0x73e177)*_0x5b1598[_0x73e177]*_0x4bc354(_0x5e5ee7,_0x73e177);
return _0x2c2273;

},'CatmullRom':function(_0x2d2a0b,_0x27b091){
var _0x23ecd8=_0x2d2a0b['length']-0x1,_0x5cd5f1=_0x23ecd8*_0x27b091,_0x3f6047=Math['floor'](_0x5cd5f1),_0x17f2d1=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x2d2a0b[0x0]===_0x2d2a0b[_0x23ecd8]?(0x0>_0x27b091&&(_0x3f6047=Math['floor'](_0x5cd5f1=_0x23ecd8*(0x1+_0x27b091))),_0x17f2d1(_0x2d2a0b[(_0x3f6047-0x1+_0x23ecd8)%_0x23ecd8],_0x2d2a0b[_0x3f6047],_0x2d2a0b[(_0x3f6047+0x1)%_0x23ecd8],_0x2d2a0b[(_0x3f6047+0x2)%_0x23ecd8],_0x5cd5f1-_0x3f6047)):0x0>_0x27b091?_0x2d2a0b[0x0]-(_0x17f2d1(_0x2d2a0b[0x0],_0x2d2a0b[0x0],_0x2d2a0b[0x1],_0x2d2a0b[0x1],-_0x5cd5f1)-_0x2d2a0b[0x0]):0x1<_0x27b091?_0x2d2a0b[_0x23ecd8]-(_0x17f2d1(_0x2d2a0b[_0x23ecd8],_0x2d2a0b[_0x23ecd8],_0x2d2a0b[_0x23ecd8-0x1],_0x2d2a0b[_0x23ecd8-0x1],_0x5cd5f1-_0x23ecd8)-_0x2d2a0b[_0x23ecd8]):_0x17f2d1(_0x2d2a0b[_0x3f6047?_0x3f6047-0x1:0x0],_0x2d2a0b[_0x3f6047],_0x2d2a0b[_0x23ecd8<_0x3f6047+0x1?_0x23ecd8:_0x3f6047+0x1],_0x2d2a0b[_0x23ecd8<_0x3f6047+0x2?_0x23ecd8:_0x3f6047+0x2],_0x5cd5f1-_0x3f6047);

},'Utils':{
'Linear':function(_0x2607dd,_0x29a23d,_0x1b4dc6){
return(_0x29a23d-_0x2607dd)*_0x1b4dc6+_0x2607dd;

},'Bernstein':function(_0x3d964f,_0x22081d){
var _0x2946da=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x2946da(_0x3d964f)/_0x2946da(_0x22081d)/_0x2946da(_0x3d964f-_0x22081d);

},'Factorial':function(_0x404b78){
var _0x5efc8a=0x1;
if(_0x387956[_0x404b78])return _0x387956[_0x404b78];
for(var _0x2e270a=_0x404b78;
0x1<_0x2e270a;
_0x2e270a--)_0x5efc8a*=_0x2e270a;
return _0x387956[_0x404b78]=_0x5efc8a;

},'CatmullRom':function(_0x1b9974,_0x14d560,_0x2c1c15,_0x4ef39e,_0x15ad92){
_0x1b9974=0.5*(_0x2c1c15-_0x1b9974);
_0x4ef39e=0.5*(_0x4ef39e-_0x14d560);
var _0x47f8be=_0x15ad92*_0x15ad92;
return(0x2*_0x14d560-0x2*_0x2c1c15+_0x1b9974+_0x4ef39e)*_0x15ad92*_0x47f8be+(-0x3*_0x14d560+0x3*_0x2c1c15-0x2*_0x1b9974-_0x4ef39e)*_0x47f8be+_0x1b9974*_0x15ad92+_0x14d560;

}
}
};

});
ig['baked']=!0x0;
ig['module']('plugins.url-parameters')['defines'](function(){
ig['UrlParameters']=ig['Class']['extend']({
'init':function(){
switch(getQueryVariable('iphone')){
case'true':ig['ua']['iPhone']=!0x0,console['log']('iPhone\x20mode');

}var _0x31342e=getQueryVariable('webview');
if(_0x31342e)switch(_0x31342e){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x31342e=getQueryVariable('debug'))switch(_0x31342e){
case'true':ig['game']['showDebugMenu'](),console['log']('debug\x20mode');

}switch(getQueryVariable('view')){
case'stats':ig['game']['resetPlayerStats'](),ig['game']['endGame']();

}getQueryVariable('ad');

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.director')['requires']('impact.impact')['defines'](function(){
ig['Director']=ig['Class']['extend']({
'init':function(_0xbf1885,_0x2b33d7){
this['game']=_0xbf1885;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x2b33d7);

},'loadLevel':function(_0x14b09c){
for(var _0x3bb02d in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x18f316=ig['domHandler']['getElementById']('#'+_0x3bb02d);
ig['domHandler']['hide'](_0x18f316);

}this['currentLevel']=_0x14b09c;
this['game']['loadLevel'](this['levels'][_0x14b09c]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x1473b4){
this['currentLevel']=_0x1473b4;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x1473b4]);
return!0x0;

},'append':function(_0x49307b){
newLevels=[];
return'object'===typeof _0x49307b?(_0x49307b['constructor']===[]['constructor']?newLevels=_0x49307b:newLevels[0x0]=_0x49307b,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x22e000){
var _0x5160f7=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x22e000&&(_0x5160f7=i);
return 0x0<=_0x5160f7?this['loadLevel'](_0x5160f7):!0x1;

},'firstLevel':function(){
return this['loadLevel'](0x0);

},'lastLevel':function(){
return this['loadLevel'](this['levels']['length']-0x1);

},'reloadLevel':function(){
return this['loadLevel'](this['currentLevel']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.impact-storage')['requires']('impact.game')['defines'](function(){
ig['Storage']=ig['Class']['extend']({
'staticInstantiate':function(){
return!ig['Storage']['instance']?null:ig['Storage']['instance'];

},'init':function(){
ig['Storage']['instance']=this;

},'isCapable':function(){
return'undefined'!==typeof window['localStorage'];

},'isSet':function(_0x230859){
return null!==this['get'](_0x230859);

},'initUnset':function(_0xa101db,_0xd569e1){
null===this['get'](_0xa101db)&&this['set'](_0xa101db,_0xd569e1);

},'get':function(_0x34abd5){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x34abd5));

}catch(_0x5199e6){
return window['localStorage']['getItem'](_0x34abd5);

}
},'getInt':function(_0x49a327){
return~~this['get'](_0x49a327);

},'getFloat':function(_0xa39bf7){
return parseFloat(this['get'](_0xa39bf7));

},'getBool':function(_0x2891a9){
return!!this['get'](_0x2891a9);

},'key':function(_0x178d3a){
return this['isCapable']()?window['localStorage']['key'](_0x178d3a):null;

},'set':function(_0x43f3e5,_0x3447b6){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x43f3e5,JSON['stringify'](_0x3447b6));

}catch(_0x13f419){
console['log'](_0x13f419);

}
},'setHighest':function(_0x2b1215,_0x1681a6){
_0x1681a6>this['getFloat'](_0x2b1215)&&this['set'](_0x2b1215,_0x1681a6);

},'remove':function(_0x486737){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x486737);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.fullscreen')['requires']('impact.entity','plugins.handlers.size-handler','plugins.director')['defines'](function(){
ig['Fullscreen']={
'enableFullscreenButton':!0x0,'_isEnabled':'notChecked','isEnabled':function(){
'notChecked'==this['_isEnabled']&&(this['_isEnabled']=document['fullscreenEnabled']||document['mozFullScreenEnabled']||document['webkitFullscreenEnabled']||document['msFullscreenEnabled']?!0x0:!0x1);
return this['_isEnabled'];

},'isFullscreen':function(){
return ig['Fullscreen']['isEnabled']()&&(document['fullscreenElement']||document['mozFullScreenElement']||document['webkitFullscreenElement']||document['msFullscreenElement'])?!0x0:!0x1;

},'toggleFullscreen':function(){
ig['Fullscreen']['isFullscreen']()?ig['Fullscreen']['exitFullscreen']():ig['Fullscreen']['requestFullscreen']();
ig['sizeHandler']['orientationDelayHandler']();
if(ig&&ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5c78f8){

}
},'requestFullscreen':function(){
var _0x2b8f6e=document['documentElement'];
_0x2b8f6e['requestFullscreen']?_0x2b8f6e['requestFullscreen']():_0x2b8f6e['webkitRequestFullscreen']?_0x2b8f6e['webkitRequestFullscreen']():_0x2b8f6e['mozRequestFullScreen']?_0x2b8f6e['mozRequestFullScreen']():_0x2b8f6e['msRequestFullscreen']?_0x2b8f6e['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0xdb9045){
var _0x349d4e=ig['Fullscreen']['divs'],_0x31d8a4;
for(_0x31d8a4 in _0x349d4e)_0x349d4e=ig['domHandler']['getElementById']('#'+_0x31d8a4),ig['domHandler']['hide'](_0x349d4e);
return this['parent'](_0xdb9045);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x3b1b0e=ig['Fullscreen']['divs'],_0x196846;
for(_0x196846 in _0x3b1b0e){
var _0x42c772=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x47af29=ig['domHandler']['getElementById']('#'+_0x196846),_0x598815=_0x3b1b0e[_0x196846]['entity_pos_x'],_0x28cb0d=_0x3b1b0e[_0x196846]['entity_pos_y'],_0x5212e7=_0x3b1b0e[_0x196846]['width'],_0x1be290=_0x3b1b0e[_0x196846]['height'],_0x33d9bd=ig['domHandler']['getElementById']('#canvas'),_0x3f0f90=ig['domHandler']['getOffsets'](_0x33d9bd);
ig['ua']['mobile']?(_0x33d9bd=_0x3f0f90['left'],_0x3f0f90=_0x3f0f90['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x598815=Math['floor'](_0x33d9bd+_0x598815*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x28cb0d=Math['floor'](_0x3f0f90+_0x28cb0d*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x5212e7=Math['floor'](_0x5212e7*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1be290=Math['floor'](_0x1be290*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x598815=Math['floor'](_0x598815*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x28cb0d=Math['floor'](_0x28cb0d*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x5212e7=Math['floor'](_0x5212e7*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1be290=Math['floor'](_0x1be290*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x33d9bd=_0x3f0f90['left'],_0x3f0f90=_0x3f0f90['top'],_0x598815=Math['floor'](_0x33d9bd+_0x598815*_0x42c772)+'px',_0x28cb0d=Math['floor'](_0x3f0f90+_0x28cb0d*_0x42c772)+'px',_0x5212e7=Math['floor'](_0x5212e7*_0x42c772)+'px',_0x1be290=Math['floor'](_0x1be290*_0x42c772)+'px');
ig['domHandler']['css'](_0x47af29,{
'float':'left','position':'absolute','left':_0x598815,'top':_0x28cb0d,'width':_0x5212e7,'height':_0x1be290,'z-index':0x3
});
_0x3b1b0e[_0x196846]['font-size']&&ig['domHandler']['css'](_0x47af29,{
'font-size':_0x3b1b0e[_0x196846]['font-size']*_0x42c772+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0x2710,'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x35675a,_0x1dbf06,_0x6ed445){
this['parent'](_0x35675a,_0x1dbf06,_0x6ed445);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();

},'destroy':function(){
this['parent']();
console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['createClickableLayer']();
this['isReady']=!0x0;

},'show':function(){
this['identifier']='fullscreen-button-layer';
var _0xb0efde=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xb0efde&&ig['domHandler']['show'](_0xb0efde);

},'hide':function(){
this['identifier']='fullscreen-button-layer';
var _0x50323c=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x50323c&&ig['domHandler']['hide'](_0x50323c);

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x3c1527=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x3c1527?(ig['domHandler']['show'](_0x3c1527),ig['domHandler']['attr'](_0x3c1527,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(){
this['parent']();
this['isReady']&&(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x556806=this['identifier'],_0x540c6a=this['invisImagePath'],_0x3ed3ea=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3ed3ea,'id',_0x556806);
ig['domHandler']['attr'](_0x3ed3ea,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x31b10f=ig['domHandler']['create']('a'),_0x49befb=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x49befb,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x49befb,'src',_0x540c6a);
_0x540c6a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x2c2b8c=ig['domHandler']['getElementById']('#canvas'),_0x339cca=ig['domHandler']['getOffsets'](_0x2c2b8c),_0x2c2b8c=_0x339cca['left'],_0x339cca=_0x339cca['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x2c2b8c=Math['floor'](_0x2c2b8c+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x339cca=Math['floor'](_0x339cca+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x42932d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x540c6a=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x2c2b8c=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x339cca=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x42932d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x540c6a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x2c2b8c=ig['domHandler']['getElementById']('#canvas'),_0x339cca=ig['domHandler']['getOffsets'](_0x2c2b8c),_0x2c2b8c=_0x339cca['left'],_0x339cca=_0x339cca['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x2c2b8c=Math['floor'](_0x2c2b8c+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x339cca=Math['floor'](_0x339cca+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x42932d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x540c6a=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x2c2b8c=Math['floor'](_0x2c2b8c+this['pos']['x']*_0x540c6a)+'px',_0x339cca=Math['floor'](_0x339cca+this['pos']['y']*_0x540c6a)+'px',_0x42932d=Math['floor'](this['size']['x']*_0x540c6a)+'px',_0x540c6a=Math['floor'](this['size']['y']*_0x540c6a)+'px');
ig['domHandler']['css'](_0x3ed3ea,{
'float':'left','position':'absolute','left':_0x2c2b8c,'top':_0x339cca,'width':_0x42932d,'height':_0x540c6a,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3ed3ea,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x31b10f,_0x49befb);
ig['domHandler']['appendChild'](_0x3ed3ea,_0x31b10f);
ig['domHandler']['appendToBody'](_0x3ed3ea);
ig['Fullscreen']['divs'][_0x556806]={

};
ig['Fullscreen']['divs'][_0x556806]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x556806]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x556806]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x556806]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x573739,_0xe51f4a,_0x551c65){
switch(_0x551c65){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x573739,_0xe51f4a);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x573739,_0xe51f4a);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x573739,_0xe51f4a);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x573739,_0xe51f4a);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x573739,_0xe51f4a);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x573739,_0xe51f4a);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x573739,_0xe51f4a);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x573739,_0xe51f4a);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x573739,_0xe51f4a);
default:return this['toAnchorDefault'](_0x573739,_0xe51f4a);

}
},'toAnchorDefault':function(_0x2bcf2d,_0x3669e3){
return{
'x':_0x2bcf2d+(this['width']-this['originalWidth'])/0x2,'y':_0x3669e3+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x46de5a,_0x2903e1){
return{
'x':_0x46de5a+this['halfWidth'],'y':_0x2903e1+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x5f4cdc,_0x50b839){
return{
'x':_0x5f4cdc,'y':_0x50b839+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x5247b4,_0x89405e){
return{
'x':_0x5247b4+this['halfWidth'],'y':_0x89405e
};

},'toAnchorRightMiddle':function(_0xa214b0,_0x38c182){
return{
'x':_0xa214b0+this['width'],'y':_0x38c182+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x5f8a69,_0x166255){
return{
'x':_0x5f8a69+this['halfWidth'],'y':_0x166255+this['height']
};

},'toAnchorTopLeft':function(_0x493a5e,_0xfeb80f){
return{
'x':_0x493a5e,'y':_0xfeb80f
};

},'toAnchorBottomLeft':function(_0x194790,_0x3eea14){
return{
'x':_0x194790,'y':_0x3eea14+this['height']
};

},'toAnchorTopRight':function(_0x27cdff,_0x3d4b64){
return{
'x':_0x27cdff+this['width'],'y':_0x3d4b64
};

},'toAnchorBottomRight':function(_0x367305,_0x1cad3f){
return{
'x':_0x367305+this['width'],'y':_0x1cad3f+this['height']
};

},'localToAnchorCenterMiddle':function(_0x276e54,_0x5544ec){
return{
'x':_0x276e54-this['halfWidth'],'y':_0x5544ec-this['halfHeight']
};

},'toLocalPos':function(_0x395c6e){
return new Vector2(_0x395c6e['x']+this['halfWidth'],_0x395c6e['y']+this['halfHeight']);

},'drawScaledImage':function(_0x3b52df,_0x4df1b4,_0x424e81,_0x214988,_0x4f9b73,_0x48dc4a,_0x4dce25){
_0x48dc4a||(_0x48dc4a=0x0);
_0x4dce25||(_0x4dce25=0x0);
var _0xb5a92f=ig['system']['context'];
_0xb5a92f['save']();
_0xb5a92f['translate'](_0x4df1b4,_0x424e81);
(0x1!=_0x214988||0x1!=_0x4f9b73)&&_0xb5a92f['scale'](_0x214988,_0x4f9b73);
_0x3b52df['draw'](-_0x3b52df['width']*_0x48dc4a,-_0x3b52df['height']*_0x4dce25);
_0xb5a92f['restore']();

},'drawPartImageBotToTop':function(_0x46bfb4,_0x2ba38b,_0x5c8623,_0xfa77e4,_0x4d95cf,_0x2d6d4b,_0x23b9eb,_0x5b5271){
_0x2d6d4b||(_0x2d6d4b=0x0);
_0x23b9eb||(_0x23b9eb=0x0);
var _0x17828f=ig['system']['context'];
_0x17828f['save']();
_0x17828f['translate'](_0x2ba38b,_0x5c8623+_0x46bfb4['height']*(0x1-_0x5b5271)*_0x4d95cf);
(0x1!=_0xfa77e4||0x1!=_0x4d95cf)&&_0x17828f['scale'](_0xfa77e4,_0x4d95cf);
_0x46bfb4['draw'](-_0x46bfb4['width']*_0x2d6d4b,-_0x46bfb4['height']*_0x23b9eb,0x0,_0x46bfb4['height']*(0x1-_0x5b5271),_0x46bfb4['width'],_0x46bfb4['height']*_0x5b5271);
_0x17828f['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']),ig['responsive']['originalWidth']=this['mobile']['actualResolution']['x'],ig['responsive']['originalHeight']=this['mobile']['actualResolution']['y']);
var _0x2046db=window['innerWidth'],_0x1d29b7=window['innerHeight'],_0x3da488=_0x2046db/_0x1d29b7,_0xad7946=this['originalResolution']['x']/this['originalResolution']['y'],_0x179e50=0x0,_0xf49388=0x0;
this['windowSize']=new Vector2(_0x2046db,_0x1d29b7);
_0x3da488<_0xad7946?(_0x179e50=this['originalResolution']['x'],_0xf49388=_0x179e50/_0x3da488,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0xf49388/this['originalResolution']['y']):(_0xf49388=this['originalResolution']['y'],_0x179e50=_0xf49388*_0x3da488,ig['responsive']['scaleX']=_0x179e50/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x2046db/_0x179e50,_0x1d29b7/_0xf49388);
this['desktop']['actualResolution']=new Vector2(_0x179e50,_0xf49388);
this['mobile']['actualResolution']=new Vector2(_0x179e50,_0xf49388);
this['desktop']['actualSize']=new Vector2(_0x2046db,_0x1d29b7);
this['mobile']['actualSize']=new Vector2(_0x2046db,_0x1d29b7);
ig['responsive']['width']=_0x179e50;
ig['responsive']['height']=_0xf49388;
ig['responsive']['halfWidth']=_0x179e50/0x2;
ig['responsive']['halfHeight']=_0xf49388/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);
ig['responsive']['scaleRatioMultiplier']=new Vector2(_0x2046db/_0x179e50,_0x1d29b7/_0xf49388);
ig['responsive']['ratio']=ig['responsive']['width']/ ig['responsive']['height'];

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x9958bd=0x0;
_0x9958bd<this['coreDivsToResize']['length'];
_0x9958bd++){
var _0x1e5e0f=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x9958bd]),_0x728e7f=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0xa438b0=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x728e7f&&(_0x728e7f=0x0);
0x0>_0xa438b0&&(_0xa438b0=0x0);
ig['domHandler']['resizeOffset'](_0x1e5e0f,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x728e7f,_0xa438b0);

}for(var _0x4e8eb0 in this['adsToResize'])_0x9958bd=ig['domHandler']['getElementById']('#'+_0x4e8eb0),_0x1e5e0f=ig['domHandler']['getElementById']('#'+_0x4e8eb0+'-Box'),_0x728e7f=(window['innerWidth']-this['adsToResize'][_0x4e8eb0]['box-width'])/0x2+'px',_0xa438b0=(window['innerHeight']-this['adsToResize'][_0x4e8eb0]['box-height'])/0x2+'px',_0x9958bd&&ig['domHandler']['css'](_0x9958bd,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1e5e0f&&ig['domHandler']['css'](_0x1e5e0f,{
'left':_0x728e7f,'top':_0xa438b0
});
_0x9958bd=ig['domHandler']['getElementById']('#canvas');
_0x1e5e0f=ig['domHandler']['getOffsets'](_0x9958bd);
_0x9958bd=_0x1e5e0f['left'];
_0x1e5e0f=_0x1e5e0f['top'];
_0x728e7f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x4e8eb0 in this['dynamicClickableEntityDivs'])_0xa438b0=ig['domHandler']['getElementById']('#'+_0x4e8eb0),ig['domHandler']['css'](_0xa438b0,{
'float':'left','position':'absolute','left':Math['floor'](_0x9958bd+this['dynamicClickableEntityDivs'][_0x4e8eb0]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x1e5e0f+this['dynamicClickableEntityDivs'][_0x4e8eb0]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x4e8eb0]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x4e8eb0]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x4e8eb0]['font-size']&&ig['domHandler']['css'](_0xa438b0,{
'font-size':this['dynamicClickableEntityDivs'][_0x4e8eb0]['font-size']*_0x728e7f+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig&&ig['game']&&(ig['game']['update'](),ig['game']['draw']());
0x1==ig['splashLoader']['loaderStatus']&&ig['splashLoader']['draw']();

}
});
ig['Entity']['inject']({
'_bubbleOffset':{
'x':0x0,'y':0x0
},'_canonOffset':{
'x':0x0,'y':0x0
},'_buttonOffset':{
'x':0x0,'y':0x0
},'init':function(_0x5f45f1,_0x16c91f,_0x1c25c1){
this['parent'](_0x5f45f1,_0x16c91f,_0x1c25c1);
this['anchorType']='none';
this['anchoredPositionX']=_0x5f45f1;
this['anchoredPositionY']=_0x16c91f;
this['responsiveWidth']=ig['responsive']['width'];
this['responsiveHeight']=ig['responsive']['height'];

},'setAnchoredPosition':function(_0xa9d87c,_0x48d7dd,_0x275cf9){
this['responsiveWidth']=ig['responsive']['width'];
this['responsiveHeight']=ig['responsive']['height'];
_0x275cf9||(_0x275cf9='default');
this['anchorType']=_0x275cf9;
this['anchoredPositionX']=_0xa9d87c;
this['anchoredPositionY']=_0x48d7dd;
''!=this['anchorType']&&'none'!=this['anchorType']&&(_0xa9d87c=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']),this['pos']['x']=_0xa9d87c['x'],this['pos']['y']=_0xa9d87c['y']);
'function'==typeof this['setAnchoredPositionChild']&&this['setAnchoredPositionChild']();

},'updateAnchoredPosition':function(){
if(''!=this['anchorType']&&'none'!=this['anchorType']){
this['responsiveWidth']!=ig['responsive']['width']&&(this['anchoredPositionX']*=ig['responsive']['width']/this['responsiveWidth'],this['responsiveWidth']=ig['responsive']['width']);
this['responsiveHeight']!=ig['responsive']['height']&&(this['anchoredPositionY']*=ig['responsive']['height']/this['responsiveHeight'],this['responsiveHeight']=ig['responsive']['height']);
var _0x57dd69=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x57dd69['x'];
this['pos']['y']=_0x57dd69['y'];

}
},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x5ae95a=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x5ae95a['x']+this['_bubbleOffset']['x']+this['_canonOffset']['x']+this['_buttonOffset']['x'];
this['pos']['y']=_0x5ae95a['y']+this['_bubbleOffset']['y']+this['_canonOffset']['y']+this['_buttonOffset']['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','_image_background':new ig['Image']('media/graphics/game/home/background.png'),'_image_logo':new ig['Image']('media/graphics/game/home/logo.png'),'loadingBarBG':new ig['Image']('media/graphics/splash/loading-bg.png'),'loadingBarFG':new ig['Image']('media/graphics/splash/loading-bar.png'),'init':function(_0x261827,_0x57fdf8){
this['parent'](_0x261827,_0x57fdf8);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['loaderStatus']=this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['splashLoader']['loaderStatus']=0x2;
ig['system']['setGame'](MyGame);

}):(ig['splashLoader']['loaderStatus']=0x2,ig['system']['setGame'](MyGame));

},'tapToStartDiv':function(_0x327070){
this['desktopCoverDIV']=document['getElementById'](this['tapToStartDivId']);
if(!this['desktopCoverDIV']){
this['desktopCoverDIV']=document['createElement']('div');
this['desktopCoverDIV']['id']=this['tapToStartDivId'];
this['desktopCoverDIV']['setAttribute']('class','play');
this['desktopCoverDIV']['setAttribute']('style','position:\x20absolute;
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
');
this['desktopCoverDIV']['innerHTML']='<div\x20style=\x27color:white;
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
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&(ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']),'function'===typeof ig['sizeHandler']['reorient']&&ig['sizeHandler']['reorient']()):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x139319){
console['log'](_0x139319);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x327070&&_0x327070();

});

}
},'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
var _0x5c1c1b=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x5c1c1b['addColorStop'](0x0,'#c191f6');
_0x5c1c1b['addColorStop'](0x1,'#7942de');
ig['system']['context']['fillStyle']=_0x5c1c1b;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x5c1c1b=0.5*ig['system']['width'],_0x5624ce=0.5*ig['system']['height'];
this['_image_background']['draw'](_0x5c1c1b-0.5*this['_image_background']['width'],0x0);
this['_image_logo']['draw'](_0x5c1c1b-0.5*this['_image_logo']['width'],_0x5624ce-0.5*this['_image_logo']['height']-0x96);
0x1<=this['_drawStatus']||(_0x5624ce+=0.2*ig['system']['height']+0x28,this['loadingBarBG']['draw'](_0x5c1c1b-0.5*this['loadingBarBG']['width'],_0x5624ce-0.5*this['loadingBarBG']['height']),this['loadingBarFG']['draw'](_0x5c1c1b-0.5*this['loadingBarFG']['width'],_0x5624ce-0.5*this['loadingBarFG']['height'],0x0,0x0,this['loadingBarFG']['width']*this['_drawStatus'],this['loadingBarFG']['height']));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.common-function')['defines'](function(){
ig['common']={

};
ig['common']['isOdd']=isOdd=function(_0x84273){
return _0x84273%0x2;

};
ig['common']['random']=random=function(_0x2d9ba2,_0x45a711){
return Math['round'](Math['random']()*(_0x45a711-_0x2d9ba2))+_0x2d9ba2;

};
ig['common']['randomExcept']=randomExcept=function(_0x97bb35,_0x451a9c,_0x941dcb){
var _0x45f173=Math['round'](Math['random']()*(_0x451a9c-_0x97bb35))+_0x97bb35;
return _0x45f173==_0x941dcb?this['randomExcept'](_0x97bb35,_0x451a9c,_0x941dcb):_0x45f173;

};
ig['distance']=function(_0x47e75f,_0x46fff7){
var _0x4891df=_0x47e75f['x']-_0x46fff7['x'],_0x584ebc=_0x47e75f['y']-_0x46fff7['y'];
return Math['sqrt'](_0x4891df*_0x4891df+_0x584ebc*_0x584ebc);

};
ig['common']['distanceTwoPoint']=distanceTwoPoint=function(_0x5b3aab,_0x7c4378){
return Math['sqrt']((_0x7c4378['x']-_0x5b3aab['x'])*(_0x7c4378['x']-_0x5b3aab['x'])+(_0x7c4378['y']-_0x5b3aab['y'])*(_0x7c4378['y']-_0x5b3aab['y']));

};
ig['common']['shuffleArray']=shuffleArray=function(_0xea4279){
for(var _0x26fa75=_0xea4279['length'],_0x341e21,_0x482a18;
0x0!==_0x26fa75;
)_0x482a18=Math['floor'](Math['random']()*_0x26fa75),_0x26fa75-=0x1,_0x341e21=_0xea4279[_0x26fa75],_0xea4279[_0x26fa75]=_0xea4279[_0x482a18],_0xea4279[_0x482a18]=_0x341e21;
return _0xea4279;

};
ig['common']['isInArray']=isInArray=function(){
vendors['filter'](function(_0x3a4661){
return'Magenic'===_0x3a4661['Name'];

});

};

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x1aebb8){
!ig['ua']['mobile']&&_0x1aebb8['_isCircle']?0.5*Math['min'](_0x1aebb8['size']['x'],_0x1aebb8['size']['y'])>=ig['common']['distanceTwoPoint']({
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
},{
'x':_0x1aebb8['pos']['x']+0.5*_0x1aebb8['size']['x'],'y':_0x1aebb8['pos']['y']+0.5*_0x1aebb8['size']['y']
})&&this['objectArray']['push'](_0x1aebb8):this['objectArray']['push'](_0x1aebb8);

},'clickObject':function(_0x219dbc){
this['isFirstPressed']&&'function'==typeof _0x219dbc['clicked']&&(_0x219dbc['clicked'](),this['addToClickedObjectList'](_0x219dbc));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x219dbc['clicking']&&_0x219dbc['clicking']();
this['isReleased']&&'function'==typeof _0x219dbc['released']&&(_0x219dbc['released'](),this['removeFromClickedObjectList'](_0x219dbc));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x40e0c1=null,_0xbaf383=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0xbaf383&&(_0xbaf383=this['objectArray'][a]['zIndex'],_0x40e0c1=this['objectArray'][a]);
if(null!=_0x40e0c1)null!=this['hoveringItem']?this['hoveringItem']!=_0x40e0c1&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x40e0c1['over']&&_0x40e0c1['over']()):'function'==typeof _0x40e0c1['over']&&_0x40e0c1['over'](),this['hoveringItem']=_0x40e0c1,this['clickObject'](_0x40e0c1),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x40e0c1=0x0;
_0x40e0c1<this['clickedObjectList']['length'];
_0x40e0c1++)_0xbaf383=this['clickedObjectList'][_0x40e0c1],'function'==typeof _0xbaf383['releasedOutside']&&_0xbaf383['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x527b4b){
this['clickedObjectList']['push'](_0x527b4b);

},'removeFromClickedObjectList':function(_0xe89518){
for(var _0x522c9c=[],_0x3b2150=0x0;
_0x3b2150<this['clickedObjectList']['length'];
_0x3b2150++){
var _0x56c1ee=this['clickedObjectList'][_0x3b2150];
_0x56c1ee!=_0xe89518&&_0x522c9c['push'](_0x56c1ee);

}this['clickedObjectList']=_0x522c9c;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x1,'y':0x1
},'init':function(_0x5af146,_0x220a37,_0x4ed7f7){
this['parent'](_0x5af146,_0x220a37,_0x4ed7f7);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.reusable')['requires']('game.entities.pointer','game.entities.pointer-selector')['defines'](function(){
ig['initPointer']=function(){
(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0])||(this['pointer']=ig['game']['spawnEntity'](EntityPointerSelector,0x0,0x0,{
'zIndex':0x1869f
}));

};
ig['getPointer']=function(){
var _0x65f994=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
_0x65f994||(_0x65f994=ig['game']['spawnEntity'](EntityPointerSelector,0x0,0x0));
return _0x65f994;

};
ig['anchorTogether']=function(_0x4ff567,_0x5469bf,_0x5793fa,_0x273fd0){
_0x4ff567['setAnchoredPosition'](_0x5469bf['anchoredPositionX']+_0x5793fa,_0x5469bf['anchoredPositionY']+_0x273fd0,_0x5469bf['anchorType']);

};
ig['anchorTogetherWithCurrentPos']=function(_0x464422,_0x2fa9d5){
var _0x1897a2=ig['responsive']['toAnchor'](0x0,0x0,_0x2fa9d5['anchorType']);
_0x464422['setAnchoredPosition'](_0x464422['pos']['x']-_0x1897a2['x'],_0x464422['pos']['y']-_0x1897a2['y'],_0x2fa9d5['anchorType']);

};
ig['anchorCurrentPos']=function(_0x29892f){
var _0x268626=ig['responsive']['toAnchor'](0x0,0x0,'middle-center');
_0x29892f['setAnchoredPosition'](_0x29892f['pos']['x']-_0x268626['x'],_0x29892f['pos']['y']-_0x268626['y'],'middle-center');

};
ig['isFunction']=function(_0x5dfca2){
return'function'==typeof _0x5dfca2;

};
ig['pauseAllTweens']=function(){
for(var _0x5d57c5=0x0;
_0x5d57c5<ig['game']['entities']['length'];
_0x5d57c5++)ig['game']['entities'][_0x5d57c5]['ignorePause']||ig['game']['entities'][_0x5d57c5]['pauseTweens']();

};
ig['resumeAllTweens']=function(){
for(var _0x373cdd=0x0;
_0x373cdd<ig['game']['entities']['length'];
_0x373cdd++)ig['game']['entities'][_0x373cdd]['ignorePause']||ig['game']['entities'][_0x373cdd]['resumeTweens']();

};
ig['disableItemUnderZIndex']=function(_0x288d18){
for(var _0x4d1bea=0x0;
_0x4d1bea<ig['game']['entities']['length'];
_0x4d1bea++){
var _0x332cb5=ig['game']['entities'][_0x4d1bea];
_0x332cb5['zIndex']<_0x288d18&&'function'==typeof _0x332cb5['enableByZIndex']&&_0x332cb5['disableByZIndex']();

}
};
ig['enableItemUnderZIndex']=function(_0x18346d){
for(var _0x50c8fe=0x0;
_0x50c8fe<ig['game']['entities']['length'];
_0x50c8fe++){
var _0x42fd06=ig['game']['entities'][_0x50c8fe];
_0x42fd06['zIndex']<_0x18346d&&'function'==typeof _0x42fd06['enableByZIndex']&&(_0x42fd06['enableByZIndex'](),cdebug['info']('Enable:\x20',_0x42fd06['id']));

}
};
ig['circle']=function(){

};

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.entities.entity-animation')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'setupAnimationSheet':function(_0x5441d0,_0xbc5468,_0x519cf7){
if(void 0x0===_0x5441d0)throw'No\x20Image\x20Found!';
void 0x0===_0xbc5468&&(_0xbc5468=0x1);
void 0x0===_0x519cf7&&(_0x519cf7=0x1);
var _0x3caa79=_0x5441d0['width']/_0xbc5468,_0x38561c=_0x5441d0['height']/_0x519cf7;
this['animSheet']=new ig['AnimationSheet'](_0x5441d0['path'],_0x3caa79,_0x38561c);
this['size']['x']=_0x3caa79;
this['size']['y']=_0x38561c;
this['_useScale']&&(this['_size']['x']=_0x3caa79,this['_size']['y']=_0x38561c);
0x1==_0xbc5468&&0x1==_0x519cf7&&this['addAnim']('idle',0x1,[0x0],!0x0);

},'addAnimationFrame':function(_0x5ee428,_0x52e048,_0x2a1750,_0x1ad44f){
this['addAnim'](_0x5ee428,_0x52e048,_0x2a1750,_0x1ad44f);

}
});
ig['Animation']['inject']({
'scale':{
'x':0x1,'y':0x1
},'draw':function(_0x520396,_0x3ccf09){
if(this['useAnimationScaling']){
var _0x3cf7e4=ig['system']['scale'];
ig['system']['context']['save']();
var _0x2186ca=_0x520396+this['sheet']['width']/0x2,_0x4862dd=_0x3ccf09+this['sheet']['height']/0x2;
ig['system']['context']['translate'](_0x2186ca*_0x3cf7e4,_0x4862dd*_0x3cf7e4);
ig['system']['context']['scale'](this['scale']['x'],this['scale']['y']);
ig['system']['context']['translate'](-_0x2186ca*_0x3cf7e4,-_0x4862dd*_0x3cf7e4);
this['parent'](_0x520396+0x0,_0x3ccf09+0x0);
ig['system']['context']['restore']();

}else this['parent'](_0x520396,_0x3ccf09);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.entities.entity-controller')['requires']('impact.entity')['defines'](function(){
Z_INDEX_INCRESE=0xa;
EntityController=ig['Entity']['extend']({
'_childArr':[],'init':function(_0xf96b2f,_0x4d1eb9,_0x17a583){
this['parent'](_0xf96b2f,_0x4d1eb9,_0x17a583);
this['_childArr']=[];

},'appear':function(){

},'disappear':function(){

},'spawnEntity':function(_0x2b0cbf,_0x15baae,_0x360dca,_0x260c9c){
var _0x5f058e=this['zIndex']+Z_INDEX_INCRESE;
void 0x0===_0x260c9c&&(_0x260c9c={

});
void 0x0===_0x260c9c['zIndex']&&(_0x260c9c['zIndex']=_0x5f058e);
this['ignorePause']&&(_0x260c9c['ignorePause']=!0x0);
_0x260c9c['parentEntity']=this;
_0x2b0cbf=ig['game']['spawnEntity'](_0x2b0cbf,this['pos']['x']+_0x15baae,this['pos']['y']+_0x360dca,_0x260c9c);
this['_childArr']['push'](_0x2b0cbf);
ig['game']['sortEntitiesDeferred']();
return _0x2b0cbf;

},'kill':function(){
if(this['_childArr']){
for(var _0x265c77=this['_childArr']['length']-0x1;
0x0<=_0x265c77;
_0x265c77--)this['_childArr']['pop']()['kill']();
this['_childArr']=null;
this['parent']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.entities.entity-button')['requires']('impact.entity')['defines'](function(){
BUTTON_OVER_SCALE=0.95;
BUTTON_CLICKING_SCALE=0.9;
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x5,0x5),'zIndex':0x0,'_visible':!0x0,'_enabled':!0x0,'_mouseOver':!0x1,'_clicking':!0x1,'onClickCallback':null,'init':function(_0x4ea7d5,_0x442e7f,_0x171e9e){
this['parent'](_0x4ea7d5,_0x442e7f,_0x171e9e);
!ig['global']['wm']&&!isNaN(_0x171e9e['zIndex'])&&(this['zIndex']=_0x171e9e['zIndex']);

},'clicked':function(){
if(!this['canFunction']())return!0x1;
this['_clicking']=!0x0;
ig['soundHandler']['sfxPlayer']['stop']('buttonRelease');
ig['soundHandler']['sfxPlayer']['play']('buttonClick');
return!0x0;

},'clicking':function(){

},'leave':function(){
this['_mouseOver']=!0x1;
if(!this['_clicking'])return!0x1;
this['_clicking']=!0x1;
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonRelease');
return!0x0;

},'over':function(){
if(!ig['ua']['mobile'])return this['_mouseOver']=!0x0;

},'released':function(){
if(!this['_clicking'])return!0x1;
this['_clicking']=!0x1;
if('function'==typeof this['onClickCallback'])this['onClickCallback']();
ig['soundHandler']['sfxPlayer']['stop']('buttonClick');
ig['soundHandler']['sfxPlayer']['play']('buttonRelease');
return!0x0;

},'invisible':function(){
this['_visible']=!0x1;
this['_previousEnable']=this['_enabled'];
this['_enabled']=!0x1;

},'visible':function(){
this['_visible']=!0x0;
this['_enabled']=this['_previousEnable']||!0x0;
this['_previousEnable']=null;

},'enable':function(){
this['_enabled']=!0x0;

},'disable':function(){
this['_enabled']=!0x1;

},'_enableByZIndex':!0x0,'enableByZIndex':function(){
this['_enableByZIndex']=!0x0;

},'disableByZIndex':function(){
this['_enableByZIndex']=!0x1;

},'canFunction':function(){
return this['_enabled']&&this['_visible']&&this['_enableByZIndex'];

},'update':function(){
this['parent']();

},'_handleButtonScale':function(_0x1f24f2){
var _0x29b7c4=0x1,_0x155467=0x1;
if(!this['canFunction']())return{
'x':_0x29b7c4,'y':_0x155467
};
if(this['_mouseOver']){
var _0x294221=ig['system']['scale'],_0xd1472e=this['pos']['x']+this['size']['x']/0x2,_0x47f647=this['pos']['y']+this['size']['y']/0x2;
_0x1f24f2['translate'](_0xd1472e*_0x294221,_0x47f647*_0x294221);
_0x29b7c4=_0x155467=this['_clicking']?BUTTON_CLICKING_SCALE:BUTTON_OVER_SCALE;
_0x1f24f2['scale'](_0x29b7c4,_0x155467);
_0x1f24f2['translate'](-_0xd1472e*_0x294221,-_0x47f647*_0x294221);

}return{
'x':_0x29b7c4,'y':_0x155467
};

},'draw':function(){
if(this['_visible']){
var _0x349d3c=ig['system']['context'];
_0x349d3c['save']();
this['_handleButtonScale'](_0x349d3c);
this['parent']();
_0x349d3c['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.entities.entity-custom')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'getCenterPoint':function(){
return{
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*this['size']['y']
};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.entities.entity-text')['requires']('impact.entity')['defines'](function(){
ENTITY_TEXT_TYPE={
'SIMPLE':0x0,'ROUND_NUMBER':0x1,'COMPLEX':0x2,'COMPLEX_ROUND_NUMBER':0x3
};
ENTITY_TEXT_UPDATE_TEXT_TIME=0.1;
EntityText=ig['Entity']['extend']({
'visible':!0x0,'text':'','textValue':0x0,'textPrefix':'','textPostfix':'','size':{
'x':0x1,'y':0x1
},'alpha':0x1,'fontSize':0x18,'fontStyle':'montserrat','fontWeight':'normal','fontColor':'rgb(255,\x20255,\x20255)','textAlign':'center','textBaseline':'middle','textType':ENTITY_TEXT_TYPE['SIMPLE'],'init':function(_0x467891,_0x13ffa7,_0x2d2b4a){
this['fontStyle']=_GAME_FONTS['gothamRoundedBold'];
this['parent'](_0x467891,_0x13ffa7,_0x2d2b4a);

},'handleText':function(){
switch(this['textType']){
case ENTITY_TEXT_TYPE['COMPLEX_ROUND_NUMBER']:this['text']=this['textPrefix']+Math['round'](this['textValue'])+this['textPostfix'];
break;
case ENTITY_TEXT_TYPE['COMPLEX']:this['text']=this['textPrefix']+this['textValue']+this['textPostfix'];
break;
case ENTITY_TEXT_TYPE['ROUND_NUMBER']:this['text']=Math['round'](this['textValue']);

}
},'measureSize':function(_0x244c12){
void 0x0===_0x244c12&&(_0x244c12=ig['system']['context'],_0x244c12['save'](),_0x244c12['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],this['measureSizeRestore']=!0x0);
var _0x28d17f=_0x244c12['measureText'](this['text'])['width'],_0x19ce0f=_0x244c12['measureText']('O')['width'];
this['size']['x']=_0x28d17f;
this['size']['y']=_0x19ce0f;
this['measureSizeRestore']&&(_0x244c12['restore'](),this['measureSizeRestore']=!0x1);

},'draw':function(){
if(!this['visible'])return!0x1;
this['handleText']();
var _0x40c88d=ig['system']['context'];
_0x40c88d['save']();
_0x40c88d['globalAlpha']=this['alpha'];
_0x40c88d['textAlign']=this['textAlign'];
_0x40c88d['textBaseline']=this['textBaseline'];
_0x40c88d['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'];
_0x40c88d['fillStyle']=this['fontColor'];
var _0x441e5f=this['getCenterPoint']();
_0x40c88d['fillText'](this['text'],_0x441e5f['x'],_0x441e5f['y'],this['maxWidth']);
_0x40c88d['restore']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.custom-plugins.all-plugins')['requires']('plugins.custom-plugins.splash-loader','plugins.custom-plugins.common-function','plugins.custom-plugins.reusable','plugins.custom-plugins.entities.entity-animation','plugins.custom-plugins.entities.entity-controller','plugins.custom-plugins.entities.entity-button','plugins.custom-plugins.entities.entity-custom','plugins.custom-plugins.entities.entity-text')['defines'](function(){
initCustomDebug=function(_0x42893e){
var _0x91fefc={

},_0x4591bf;
for(_0x4591bf in _0x42893e)'function'==typeof _0x42893e[_0x4591bf]&&(_0x91fefc[_0x4591bf]=function(){

});
return _0x91fefc;

};
_CUSTOM_DEBUG={

};
window['cd']=function(){

};
window['cdebug']=initCustomDebug(window['console']);

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x1a37b1,_0xa63f82,_0x5c6286,_0xe2c05f){
this['r']=_0x1a37b1||0x0;
this['g']=_0xa63f82||0x0;
this['b']=_0x5c6286||0x0;
this['a']=_0xe2c05f||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x32e5cf=this['r']['toString'](0x10),_0x40d613=this['g']['toString'](0x10),_0x218147=this['b']['toString'](0x10);
0x2>_0x32e5cf['length'];
)_0x32e5cf='0'+_0x32e5cf;
for(;
0x2>_0x40d613['length'];
)_0x40d613='0'+_0x40d613;
for(;
0x2>_0x218147['length'];
)_0x218147='0'+_0x218147;
return'#'+_0x32e5cf+_0x40d613+_0x218147;

},'getInvertedColor':function(){
return new ColorRGB(0xff-this['r'],0xff-this['g'],0xff-this['b'],0xff-this['a']);

},'clone':function(){
return new ColorRGB(this['r'],this['g'],this['b'],this['a']);

}
};

});
this['START_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('plugins.branding.splash')['requires']('impact.impact','impact.entity')['defines'](function(){
ig['BrandingSplash']=ig['Class']['extend']({
'init':function(){
ig['game']['spawnEntity'](EntityBranding,0x0,0x0);
console['log']('spawn\x20branding');

}
});
EntityBranding=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x478079,_0x18fbec,_0x5db727){
this['parent'](_0x478079,_0x18fbec,_0x5db727);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x478079=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x18fbec=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x478079['chain'](_0x18fbec);
_0x478079['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x24bf19){
for(k in dynamicClickableEntityDivs)if(k==_0x24bf19)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x2cdd18,_0x4dc7b7,_0x52960d){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x2cdd18)?(ig['game']['showOverlay']([_0x2cdd18]),$('#'+_0x2cdd18)['find']('[href]')['attr']('href',_0x4dc7b7)):this['createClickableOutboundLayer'](_0x2cdd18,_0x4dc7b7,'media/graphics/misc/invisible.png',_0x52960d));

},'createClickableOutboundLayer':function(_0xc38a97,_0x527c0a,_0xf74995,_0x39d11a){
var _0x49e884=ig['$new']('div');
_0x49e884['id']=_0xc38a97;
document['body']['appendChild'](_0x49e884);
_0x49e884=$('#'+_0x49e884['id']);
_0x49e884['css']('float','left');
_0x49e884['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x3608c8=window['innerHeight']/mobileHeight,_0x1ebd5d=window['innerWidth']/mobileWidth;
_0x49e884['css']('left',this['pos']['x']*_0x1ebd5d);
_0x49e884['css']('top',this['pos']['y']*_0x3608c8);
_0x49e884['css']('width',this['size']['x']*_0x1ebd5d);
_0x49e884['css']('height',this['size']['y']*_0x3608c8);

}else _0x3608c8=w/0x2-destW/0x2,_0x1ebd5d=h/0x2-destH/0x2,console['log'](_0x3608c8,_0x1ebd5d),_0x49e884['css']('left',_0x3608c8+this['pos']['x']*multiplier),_0x49e884['css']('top',_0x1ebd5d+this['pos']['y']*multiplier),_0x49e884['css']('width',this['size']['x']*multiplier),_0x49e884['css']('height',this['size']['y']*multiplier);
_0x39d11a?_0x49e884['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x527c0a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xf74995+'\x27></a>'):_0x49e884['html']('<a\x20href=\x27'+_0x527c0a+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xf74995+'\x27></a>');
dynamicClickableEntityDivs[_0xc38a97]={

};
dynamicClickableEntityDivs[_0xc38a97]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0xc38a97]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0xc38a97]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0xc38a97]['entity_pos_y']=this['pos']['y'];

},'draw':function(){
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['font']='12px\x20Arial';
ig['system']['context']['textAlign']='left';
0x140>=ig['system']['width']?ig['system']['context']!1:ig['system']['context']!1;
this['parent']();
this['splash']&&ig['system']['context']['drawImage'](this['splash']['data'],0x0,0x0,this['splash']['data']['width'],this['splash']['data']['height'],this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
this['END_BRANDING_SPLASH'];
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonBase=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x5b375d,_0x1afe6f,_0x4594ba){
this['parent'](_0x5b375d,_0x1afe6f,_0x4594ba);
!ig['global']['wm']&&!isNaN(_0x4594ba['zIndex'])&&(this['zIndex']=_0x4594ba['zIndex']);
_0x5b375d=Math['floor'](0x100*Math['random']());
_0x1afe6f=Math['floor'](0x100*Math['random']());
_0x4594ba=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x5b375d+','+_0x4594ba+','+_0x1afe6f+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x40bf47){
this['pos']=new Vector2(_0x40bf47['pos']['x'],_0x40bf47['pos']['y']);
this['size']=new Vector2(_0x40bf47['size']['x'],_0x40bf47['size']['y']);
var _0x45f24c='more-games',_0x232f9f='www.google.com',_0x35df1e=!0x1;
_0x40bf47['div_layer_name']&&(_0x45f24c=_0x40bf47['div_layer_name']);
_0x40bf47['link']&&(_0x232f9f=_0x40bf47['link']);
_0x40bf47['newWindow']&&(_0x35df1e=_0x40bf47['newWindow']);
this['createClickableLayer'](_0x45f24c,_0x232f9f,_0x35df1e);

},'createClickableLayer':function(_0x15b62b,_0x2b1bec,_0x384960){
this['identifier']=_0x15b62b;
var _0x51c0ca=ig['domHandler']['getElementById']('#'+_0x15b62b);
_0x51c0ca?(ig['domHandler']['show'](_0x51c0ca),ig['domHandler']['attr'](_0x51c0ca,'href',_0x2b1bec)):this['createClickableOutboundLayer'](_0x15b62b,_0x2b1bec,this['invisImagePath'],_0x384960);

},'update':function(_0x57b6a6,_0x57e49f){
this['pos']['x']===_0x57b6a6&&this['pos']['y']===_0x57e49f||(this['pos']['x']=_0x57b6a6,this['pos']['y']=_0x57e49f,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0xbb9291,_0xe25a5c,_0x223ccd,_0x597638){
var _0x247b12=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x247b12,'id',_0xbb9291);
var _0x1608ef=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x247b12,'mousedown',function(_0x385f69){
_0x385f69['preventDefault']();

});
_0x597638?(ig['domHandler']['attr'](_0x1608ef,'href',_0xe25a5c),ig['domHandler']['attr'](_0x1608ef,'target','_blank')):ig['domHandler']['attr'](_0x1608ef,'href',_0xe25a5c);
_0xe25a5c=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0xe25a5c,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0xe25a5c,'src',_0x223ccd);
_0x223ccd=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x597638=ig['domHandler']['getElementById']('#canvas');
var _0x348863=ig['domHandler']['getOffsets'](_0x597638);
_0x597638=_0x348863['left'];
_0x348863=_0x348863['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x597638=Math['floor'](_0x597638+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x348863=Math['floor'](_0x348863+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1a896d=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x223ccd=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x597638=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x348863=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a896d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x223ccd=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x597638=ig['domHandler']['getElementById']('#canvas'),_0x348863=ig['domHandler']['getOffsets'](_0x597638),_0x597638=_0x348863['left'],_0x348863=_0x348863['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x597638=Math['floor'](_0x597638+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x348863=Math['floor'](_0x348863+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a896d=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x223ccd=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x597638=Math['floor'](_0x597638+this['pos']['x']*_0x223ccd)+'px',_0x348863=Math['floor'](_0x348863+this['pos']['y']*_0x223ccd)+'px',_0x1a896d=Math['floor'](this['size']['x']*_0x223ccd)+'px',_0x223ccd=Math['floor'](this['size']['y']*_0x223ccd)+'px');
ig['domHandler']['css'](_0x247b12,{
'float':'left','position':'absolute','left':_0x597638,'top':_0x348863,'width':_0x1a896d,'height':_0x223ccd,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x247b12,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x1608ef,_0xe25a5c);
ig['domHandler']['appendChild'](_0x247b12,_0x1608ef);
ig['domHandler']['appendToBody'](_0x247b12);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xbb9291]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xbb9291]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xbb9291]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xbb9291]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0xbb9291]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButtonBase['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x4f71c9,_0x339434,_0x393d99){
this['parent'](_0x4f71c9,_0x339434,_0x393d99);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x393d99&&_0x393d99['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x393d99['div_layer_name']?_0x393d99['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x52c6bc=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x52c6bc);

},'hide':function(){
var _0x538605=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x538605);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.branding-logo-placeholder')['requires']('impact.entity','game.entities.buttons.button-branding-logo')['defines'](function(){
EntityBrandingLogoPlaceholder=ig['Entity']['extend']({
'gravityFactor':0x0,'size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x31a367,_0x2dd06b,_0x3a9484){
this['parent'](_0x31a367,_0x2dd06b,_0x3a9484);
if(_0x3a9484)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x31a367=_0x3a9484['div_layer_name'],console['log']('settings.centralize:',_0x3a9484['centralize']),_0x3a9484['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x31a367='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x31a367,'centralize':centralize
});

}catch(_0x28de35){
console['log'](_0x28de35);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.custom-plugins.entities.entity-button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/home/btn-moregame.png',0x5a,0x5a),'size':{
'x':0x5a,'y':0x5a
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x508cc0,_0x4533a8,_0x217bd0){
this['parent'](_0x508cc0,_0x4533a8,_0x217bd0);
ig['global']['wm']||(this['div_layer_name']=_0x217bd0['div_layer_name']?_0x217bd0['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x5dd1b0=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x5dd1b0&&ig['domHandler']['show'](_0x5dd1b0);

},'hide':function(){
var _0x23e404=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x23e404&&ig['domHandler']['hide'](_0x23e404);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

},'enable':function(){
this['isEnabled']=!0x0;
this['show']();

},'disable':function(){
this['isEnabled']=!0x1;
this['hide']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x250f94,_0x3cc283,_0x5c7a1a){
this['parent'](_0x250f94,_0x3cc283,_0x5c7a1a);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x48dd05){
console['log'](_0x48dd05);

}
}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'update':function(){
this['parent']();
this['updateOriginalShieldOpening']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawOriginalShieldOpening']());

},'updateOriginalShieldOpening':function(){
this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['sheildTimer']=new ig['Timer'](0.05));
this['sheildTimer']&&0x0<this['sheildTimer']['delta']()&&(0x3>this['shieldAnim']?(this['shieldAnim']++,this['sheildTimer']['reset']()):(this['sheildTimer']=null,this['moveTimer']=new ig['Timer'](0.001),this['mIconTimer']=new ig['Timer'](0.05),this['titleTimer']=new ig['Timer'](0.15)));
this['moveTimer']&&0x0<this['moveTimer']['delta']()&&(this['move']+=0.3,this['moveTimer']['reset']());
this['mIconTimer']&&0x0<this['mIconTimer']['delta']()&&(0xc>this['mIconAnim']?(this['mIconAnim']++,this['moveTimer']['reset']()):this['mIconTimer']=null);
this['titleTimer']&&0x0<this['titleTimer']['delta']()&&(0xb>this['titleAnim']?(this['titleAnim']++,this['titleTimer']['reset']()):(this['titleTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x1)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

},'drawOriginalShieldOpening':function(){
if(this['moveTimer']){
var _0x462e2e=ig['system']['context'];
_0x462e2e['save']();
var _0x4acd40=ig['system']['width']/0x2,_0x2e7495=ig['system']['height']/0x2;
_0x462e2e['translate'](_0x4acd40,_0x2e7495);
_0x462e2e['rotate'](this['move']*Math['PI']/0xb4);
_0x462e2e['beginPath']();
_0x462e2e['moveTo'](0x0,0x0);
for(var _0x378b21=0x0,_0x4bb451=0x1;
0x30>=_0x4bb451;
_0x4bb451+=0x1)_0x462e2e['lineTo'](0x0+0x320*Math['cos'](0x2*_0x4bb451*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x4bb451*Math['PI']/0x30)),_0x378b21++,0x2==_0x378b21&&(_0x378b21=0x0,_0x462e2e['lineTo'](0x0,0x0));
_0x462e2e['translate'](-_0x4acd40,-_0x2e7495);
_0x4acd40=_0x462e2e['createRadialGradient'](_0x4acd40,_0x2e7495,0x64,_0x4acd40,_0x2e7495,0xfa);
_0x4acd40['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x4acd40['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x462e2e['fillStyle']=_0x4acd40;
_0x462e2e['fill']();
_0x462e2e['restore']();

}this['shieldImage']['drawTile'](ig['system']['width']/0x2-0x5b,0x0-(0x300-ig['system']['height'])/0x2,this['shieldAnim'],0xb6,0x300);
this['moveTimer']&&(this['mIconImage']['drawTile'](ig['system']['width']/0x2-0x60,ig['system']['height']/0x2-0x46,this['mIconAnim'],0xa6,0xa0),this['titleImage']['drawTile'](ig['system']['width']/0x2-0xcc,ig['system']['height']/0x2+0x64,this['titleAnim'],0x199,0x4c));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-kitty')['requires']('impact.entity')['defines'](function(){
EntityOpeningKitty=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x4387ba,_0xb5493,_0xf6b9a3){
this['parent'](_0x4387ba,_0xb5493,_0xf6b9a3);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5a7ccc){

}
},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
if(this['initTimer']&&0x0<this['initTimer']['delta']()){
this['initTimer']=null;
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x360cf8){
console['log'](_0x360cf8);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0xe5ebac=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0xe5ebac['addColorStop'](0x0,'#ffed94');
_0xe5ebac['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0xe5ebac;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x2d8f,_0x12cb3f,_0x119f20){
this['parent'](_0x2d8f,_0x12cb3f,_0x119f20);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x48c60e){
for(k in dynamicClickableEntityDivs)if(k==_0x48c60e)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x132aa1,_0x1cd87e,_0x9a6b1d){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x132aa1)?(ig['game']['showOverlay']([_0x132aa1]),$('#'+_0x132aa1)['find']('[href]')['attr']('href',_0x1cd87e)):this['createClickableOutboundLayer'](_0x132aa1,_0x1cd87e,'media/graphics/misc/invisible.png',_0x9a6b1d));

},'createClickableOutboundLayer':function(_0x13ac9a,_0x360709,_0x24b80b,_0x59ef83){
var _0x3df693=ig['$new']('div');
_0x3df693['id']=_0x13ac9a;
document['body']['appendChild'](_0x3df693);
$('#'+_0x3df693['id'])['css']('float','left');
$('#'+_0x3df693['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x3df693['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x3df693['id'])['css']('position','absolute');
var _0x23f706=w/0x2-destW/0x2,_0x1a7d37=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x3df693['id'])['css']('left',this['pos']['x']),$('#'+_0x3df693['id'])['css']('top',this['pos']['y'])):($('#'+_0x3df693['id'])['css']('left',_0x23f706+this['pos']['x']*multiplier),$('#'+_0x3df693['id'])['css']('top',_0x1a7d37+this['pos']['y']*multiplier));
_0x59ef83?$('#'+_0x3df693['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x360709+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x24b80b+'\x27></a>'):$('#'+_0x3df693['id'])['html']('<a\x20href=\x27'+_0x360709+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x24b80b+'\x27></a>');
dynamicClickableEntityDivs[_0x13ac9a]={

};
dynamicClickableEntityDivs[_0x13ac9a]['width']=$('#'+_0x3df693['id'])['width']();
dynamicClickableEntityDivs[_0x13ac9a]['height']=$('#'+_0x3df693['id'])['height']();
dynamicClickableEntityDivs[_0x13ac9a]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x13ac9a]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x2c4cc4=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x2c4cc4['length'];
i++)_0x2c4cc4[i]!=this&&(_0x2c4cc4[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x49ee9d=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x49ee9d['length'];
i++)_0x49ee9d[i]!=this&&(_0x49ee9d[i]['isSelected']=!0x1);

},'update':function(){
this['parent']();
this['canSelectTimer']&&0x0<this['canSelectTimer']['delta']()&&(this['canSelect']=!0x0,this['canSelectTimer']=null);

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.opening')['requires']('impact.image','game.entities.opening-kitty')['defines'](function(){
LevelOpening={
'entities':[{
'type':'EntityOpeningKitty','x':0x208,'y':0xd4
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-simple')['requires']('plugins.custom-plugins.entities.entity-button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'_isCircle':!0x0,'_image_button':new ig['Image']('media/graphics/game/home/btn-play.png'),'init':function(_0x50f916,_0x54e12b,_0x5518ca){
this['parent'](_0x50f916,_0x54e12b,_0x5518ca);
this['setupAnimationSheet'](this['_image_button']);

},'update':function(){
this['parent']();

}
});
EntityButtonSettings=EntityButtonPlay['extend']({
'_image_button':new ig['Image']('media/graphics/game/home/btn-settings.png')
});
EntityButtonPause=EntityButtonPlay['extend']({
'_image_button':new ig['Image']('media/graphics/game/game/btn-paused.png')
});
EntityButtonHome=EntityButtonPlay['extend']({
'_image_button':new ig['Image']('media/graphics/game/popup/btn-home.png')
});
EntityButtonNext=EntityButtonPlay['extend']({
'_image_button':new ig['Image']('media/graphics/game/popup/btn-next.png')
});
EntityButtonContinue=EntityButtonPlay['extend']({
'_image_button':new ig['Image']('media/graphics/game/popup/btn-continue.png')
});
EntityButtonReplay=EntityButtonPlay['extend']({
'_image_button':new ig['Image']('media/graphics/game/popup/btn-replay.png')
});
EntityButtonMusicSFX=EntityButtonPlay['extend']({
'_isCircle':!0x1,'_image_button':new ig['Image']('media/graphics/game/popup/btn-music-sfx.png'),'isOn':!0x1,'init':function(_0x54c90d,_0x233d81,_0x565baf){
this['parent'](_0x54c90d,_0x233d81,_0x565baf);
this['setupAnimationSheet'](this['_image_button'],0x1,0x2);
this['addAnim']('on',0x1,[0x0],!0x0);
this['addAnim']('off',0x1,[0x1],!0x0);
this['currentAnim']=this['anims']['on'];

},'update':function(){
this['currentAnim']=this['isOn']?this['anims']['on']:this['anims']['off'];
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.ui')['requires']('impact.entity')['defines'](function(){
EntityDrawBackground=ig['Entity']['extend']({
'size':new Vector2(0x2d0,0x3c0),'zIndex':0x0,'color':{
'r':0x0,'g':0xa8,'b':0xf3
},'colorSet':[{
'r':0x0,'g':0xa8,'b':0xf3
},{
'r':0x94,'g':0xb8,'b':0xc8
},{
'r':0x9b,'g':0xc8,'b':0x9b
},{
'r':0xd2,'g':0x96,'b':0x64
},{
'r':0xd9,'g':0x41,'b':0xd9
}],'init':function(_0x269031,_0x38367e,_0x57e815){
this['parent'](_0x269031,_0x38367e,_0x57e815);
!ig['global']['wm']&&!isNaN(_0x57e815['zIndex'])&&(this['zIndex']=_0x57e815['zIndex']);
void 0x0!==_0x57e815['currentIndex']?(this['_currentIndex']=_0x57e815['currentIndex'],this['color']=this['colorSet'][this['_currentIndex']],this['changeColor'](null,!0x0)):(this['_currentIndex']=0x0,this['color']=this['colorSet'][this['_currentIndex']],ig['game']['EntityDrawBackgroundIndex']=this['_currentIndex']);

},'update':function(){
this['parent']();

},'changeColor':function(_0x2831f0,_0x17f60d){
_0x17f60d?(this['color']=this['colorSet'][this['_currentIndex']],ig['game']['EntityDrawBackgroundIndex']=this['_currentIndex']):(this['_currentIndex']=ig['common']['randomExcept'](0x0,this['colorSet']['length']-0x1,this['_currentIndex']),this['tween']({
'color':this['colorSet'][this['_currentIndex']]
},_GAME_SETTINGS['BACKGROUND_SWITCH_TIME'],{
'onComplete':function(){
this['color']=this['colorSet'][this['_currentIndex']];
ig['game']['EntityDrawBackgroundIndex']=this['_currentIndex'];
cd('last',ig['game']['EntityDrawBackgroundIndex']);
ig['isFunction'](_0x2831f0)&&_0x2831f0();

}['bind'](this)
})['start']());

},'draw':function(){
this['size']['x']=ig['responsive']['width'];
this['size']['y']=ig['responsive']['height'];
this['pos']=ig['responsive']['toAnchor'](0.5*-this['size']['x'],0.5*-this['size']['y'],'middle-center');
this['parent']();
var _0x5849dd=ig['system']['context'];
_0x5849dd['save']();
if(this['gradientDraw']){
var _0x3513f2=_0x5849dd['createLinearGradient'](0x0,this['pos']['y'],0x0,this['pos']['y']+this['size']['y']);
_0x3513f2['addColorStop'](0x0,this['gradientStartColor']);
_0x3513f2['addColorStop'](0x1,this['gradientEndColor']);
_0x5849dd['fillStyle']=_0x3513f2;

}else _0x5849dd['fillStyle']='rgb('+this['color']['r']+','+this['color']['g']+','+this['color']['b']+')';
_0x5849dd['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
_0x5849dd['restore']();

}
});
EntityBackground=ig['Entity']['extend']({
'_image':new ig['Image']('media/graphics/game/home/background.png'),'size':new Vector2(0x5,0x5),'zIndex':0x0,'init':function(_0x1fba9f,_0x264a83,_0x252a53){
this['parent'](_0x1fba9f,_0x264a83,_0x252a53);
!ig['global']['wm']&&!isNaN(_0x252a53['zIndex'])&&(this['zIndex']=_0x252a53['zIndex']);
this['setupAnimationSheet'](this['_image']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});
EntityPopupBackground=EntityBackground['extend']({
'_image':new ig['Image']('media/graphics/game/popup/background.png')
});
EntityLogo=EntityBackground['extend']({
'_image':new ig['Image']('media/graphics/game/home/logo.png')
});
EntityIconMusic=EntityBackground['extend']({
'_image':new ig['Image']('media/graphics/game/popup/icon-music.png')
});
EntityIconSFX=EntityBackground['extend']({
'_image':new ig['Image']('media/graphics/game/popup/icon-sfx.png')
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.text')['requires']('impact.entity','plugins.custom-plugins.entities.entity-text')['defines'](function(){
EntityTextSimple=EntityText['extend']({
'textType':ENTITY_TEXT_TYPE['SIMPLE']
});
EntityTextComplex=EntityText['extend']({
'textType':ENTITY_TEXT_TYPE['COMPLEX'],'doHide':function(_0x3cf8c6,_0x145d9e){
'undefined'===typeof _0x145d9e&&(_0x145d9e=0x0);
this['tween']({
'alpha':0x0
},_GAME_SETTINGS['TEXT_HIDE_TIME'],{
'delay':_0x145d9e,'onComplete':function(_0x5b7888){
ig['isFunction'](_0x5b7888)&&_0x5b7888();
this['kill']();

}['bind'](this,_0x3cf8c6)
})['start']();

}
});
EntityTextComplexRoundNumber=EntityText['extend']({
'textType':ENTITY_TEXT_TYPE['COMPLEX_ROUND_NUMBER'],'updateText':function(_0x4201aa,_0x97b1d6,_0x29e32e){
void 0x0==_0x97b1d6&&(_0x97b1d6=ENTITY_TEXT_UPDATE_TEXT_TIME);
this['textValue']!=_0x4201aa&&(this['stopTweens'](),this['tween']({
'textValue':_0x4201aa
},_0x97b1d6,{
'onComplete':function(_0x32bd03){
this['textValue']=_0x32bd03;
ig['isFunction'](_0x29e32e)&&_0x29e32e();

}['bind'](null,_0x4201aa)
})['start']());

},'doHide':function(_0x5795db){
this['tween']({
'alpha':0x0
},_GAME_SETTINGS['TEXT_HIDE_TIME'],{
'onComplete':function(_0x1c47a7){
ig['isFunction'](_0x1c47a7)&&_0x1c47a7();
this['kill']();

}['bind'](this,_0x5795db)
})['start']();

}
});
EntityBubbleScore=EntityText['extend']({
'text':'UNDIFINED','size':{
'x':0x1,'y':0x1
},'fontSize':0xe,'fontStyle':null,'flyOffset':{
'x':0x0,'y':0x0
},'init':function(_0x3d0e40,_0x1f6344,_0x943532){
this['parent'](_0x3d0e40,_0x1f6344,_0x943532);
_0x943532['text']&&(this['text']=_0x943532['text']);
_0x943532['fontSize']&&(this['fontSize']=_0x943532['fontSize']);
this['fontStyle']=_0x943532['fontStyle']?_0x943532['fontStyle']:_GAME_FONTS['gothamRoundedBold'];
this['doShow']();

},'doShow':function(){
this['alpha']=0.5;
this['tween']({
'flyOffset':_GAME_SETTINGS['TEXT_FLY_DISTANCE'],'alpha':0x1
},0.7*_GAME_SETTINGS['TEXT_FLY_TIME'],{
'onComplete':function(){
this['doHide']();

}['bind'](this)
})['start']();

},'doHide':function(){
this['tween']({
'alpha':0.5
},0.3*_GAME_SETTINGS['TEXT_FLY_TIME'],{
'onComplete':function(){
if(ig['isFunction'](this['onKillCallback']))this['onKillCallback']();
this['kill']();

}['bind'](this)
})['start']();

},'draw':function(){
this['parent']();
if(!this['visible'])return!0x1;
if(this['customText']){
var _0x34eaee=ig['system']['context'];
_0x34eaee['save']();
_0x34eaee['globalAlpha']=this['alpha'];
_0x34eaee['textAlign']=this['textAlign'];
_0x34eaee['textBaseline']=this['textBaseline'];
_0x34eaee['font']=this['fontWeight']+'\x20'+1.5*this['fontSize']+'px\x20'+this['fontStyle'];
_0x34eaee['fillStyle']=this['fontColor'];
var _0x53188b=this['getCenterPoint']();
_0x34eaee['fillText'](this['customText'],_0x53188b['x'],_0x53188b['y']-1.5*this['fontSize']);
_0x34eaee['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.settings-pause-controller')['requires']('plugins.custom-plugins.entities.entity-controller','game.entities.buttons.button-simple','game.entities.game.ui','game.entities.game.text')['defines'](function(){
EntitySettingsPauseController=EntityController['extend']({
'titleText':'UNDEFINED','onCloseCallback':null,'init':function(_0x410d56,_0x1ed148,_0x446392){
this['parent'](_0x410d56,_0x1ed148,_0x446392);
this['_background']=this['spawnEntity'](EntityPopupBackground,0x0,0x0,{

});
this['_background']['setAnchoredPosition'](0.5*-this['_background']['size']['x'],0.5*-this['_background']['size']['y'],'middle-center');
this['_textTitle']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':this['titleText'],'fontSize':0x50,'fontStyle':_GAME_FONTS['junegull'],'zIndex':this['zIndex']+0x64
});
this['_textTitle']['setAnchoredPosition'](0x0,0.25*-this['_background']['size']['y']-0x2e,'middle-center');
_0x410d56=0x0*this['_background']['size']['y'];
this['_iconSFX']=this['spawnEntity'](EntityIconSFX,0x0,0x0,{

});
this['_iconSFX']['setAnchoredPosition'](-0x5a-0.5*this['_iconSFX']['size']['x'],_0x410d56+0x0-0.5*this['_iconSFX']['size']['y'],'middle-center');
this['_btnSFX']=this['spawnEntity'](EntityButtonMusicSFX,0x0,0x0,{
'onClickCallback':function(){
this['isOn']=!this['isOn'];
ig['game']['sessionData']['sound']=this['isOn'];
ig['soundHandler']['sfxPlayer']['volume'](this['isOn']?0x1:0x0);
ig['game']['saveAll']();

}
});
this['_btnSFX']['setAnchoredPosition'](0x32-0.5*this['_btnSFX']['size']['x'],_0x410d56+0x0-0.5*this['_btnSFX']['size']['y'],'middle-center');
this['loadSoundSettings']();
ig['game']['sortEntitiesDeferred']();
ig['disableItemUnderZIndex'](this['zIndex']);

},'loadSoundSettings':function(){
var _0x190486=ig['game']['sessionData']['sound'];
this['_btnSFX']['isOn']=_0x190486;
ig['soundHandler']['sfxPlayer']['volume'](_0x190486?0x1:0x0);

}
});
EntitySettingsController=EntitySettingsPauseController['extend']({
'init':function(_0x286eeb,_0x4c1bba,_0xd4cdcf){
this['titleText']=_STRINGS['Game']['SETTINGS'];
this['parent'](_0x286eeb,_0x4c1bba,_0xd4cdcf);
_0x286eeb=0.25*this['_background']['size']['y']+0x23;
this['_btnHome']=this['spawnEntity'](EntityButtonHome,0x0,0x0,{
'onClickCallback':function(){
ig['enableItemUnderZIndex'](this['zIndex']);
if(ig['isFunction'](this['onCloseCallback']))this['onCloseCallback']();

}['bind'](this)
});
this['_btnHome']['setAnchoredPosition'](0.5*-this['_btnHome']['size']['x'],0.5*-this['_btnHome']['size']['y']+_0x286eeb,'middle-center');
ig['game']['sortEntitiesDeferred']();

}
});
EntityPauseController=EntitySettingsPauseController['extend']({
'init':function(_0xf9e0ac,_0x309c1b,_0x21504f){
this['titleText']=_STRINGS['Game']['PAUSED'];
this['parent'](_0xf9e0ac,_0x309c1b,_0x21504f);
_0xf9e0ac=0.25*this['_background']['size']['y']+0x23;
this['_btnHome']=this['spawnEntity'](EntityButtonHome,0x0,0x0,{
'onClickCallback':function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this)
});
this['_btnHome']['setAnchoredPosition'](0.5*-this['_btnHome']['size']['x']-0x64,0.5*-this['_btnHome']['size']['y']+_0xf9e0ac,'middle-center');
this['_btnContinue']=this['spawnEntity'](EntityButtonContinue,0x0,0x0,{
'onClickCallback':function(){
ig['enableItemUnderZIndex'](this['zIndex']);
if(ig['isFunction'](this['onCloseCallback']))this['onCloseCallback']();

}['bind'](this)
});
this['_btnContinue']['setAnchoredPosition'](0.5*-this['_btnContinue']['size']['x'],0.5*-this['_btnContinue']['size']['y']+_0xf9e0ac,'middle-center');
this['_btnReplay']=this['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'onClickCallback':function(){
ig['game']['director']['reloadLevel']();
if(ig['isFunction'](this['onCloseCallback']))this['onCloseCallback']();

}['bind'](this)
});
this['_btnReplay']['setAnchoredPosition'](0.5*-this['_btnReplay']['size']['x']+0x64,0.5*-this['_btnReplay']['size']['y']+_0xf9e0ac,'middle-center');
ig['game']['sortEntitiesDeferred']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.home-controller')['requires']('plugins.custom-plugins.entities.entity-controller','game.entities.buttons.button-simple','game.entities.game.ui','game.entities.controllers.settings-pause-controller','game.entities.buttons.button-more-games')['defines'](function(){
EntityHomeController=EntityController['extend']({
'zIndex':0x3e8,'init':function(_0x3dc824,_0x4b59f9,_0x532390){
this['parent'](_0x3dc824,_0x4b59f9,_0x532390);
this['_background']=this['spawnEntity'](EntityDrawBackground,0x0,0x0,{
'gradientDraw':!0x0,'gradientStartColor':'#c191f6','gradientEndColor':'#7942de'
});
this['_background']['setAnchoredPosition'](0.5*-this['_background']['size']['x'],0.5*-this['_background']['size']['y'],'middle-center');
this['_backgroundBubble']=this['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['_backgroundBubble']['setAnchoredPosition'](0.5*-this['_backgroundBubble']['size']['x'],0x0*this['_backgroundBubble']['size']['y'],'top-center');
this['_logo']=this['spawnEntity'](EntityLogo,0x0,0x0,{

});
this['_logo']['setAnchoredPosition'](0.5*-this['_logo']['size']['x'],0.5*-this['_logo']['size']['y']-0x96,'middle-center');
this['_buttonFullscreen']=this['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/game/home/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/game/home/exit-fullscreen.png')
});
this['_buttonPlay']=this['spawnEntity'](EntityButtonPlay,0x0,0x0,{
'onClickCallback':this['onPlay']['bind'](this)
});
this['_buttonPlay']['setAnchoredPosition'](0.5*-this['_buttonPlay']['size']['x'],0.5*-this['_buttonPlay']['size']['y']+0x96,'middle-center');
_0x3dc824=0x0;
_SETTINGS['MoreGames']['Enabled']&&(this['_buttonMoreGames']=this['spawnEntity'](EntityButtonMoreGames,0x0,0x0,{

}),this['_buttonMoreGames']['setAnchoredPosition'](0.5*-this['_buttonMoreGames']['size']['x']-0x64,0.5*-this['_buttonMoreGames']['size']['y']+0x12c,'middle-center'),_0x3dc824=0x64);
this['_buttonSettings']=this['spawnEntity'](EntityButtonSettings,0x0,0x0,{
'onClickCallback':function(){
this['_pausePopup']=this['spawnEntity'](EntitySettingsController,0x0,0x0,{
'zIndex':this['zIndex']+0x3e8,'onCloseCallback':function(){
this['_pausePopup']['kill']();
this['_pausePopup']=null;

}['bind'](this)
});
this['_pausePopup']['setAnchoredPosition'](0.5*-this['_pausePopup']['size']['x'],0.5*-this['_pausePopup']['size']['y'],'middle-center');

}['bind'](this)
});
this['_buttonSettings']['setAnchoredPosition'](0.5*-this['_buttonSettings']['size']['x']+_0x3dc824,0.5*-this['_buttonSettings']['size']['y']+0x12c,'middle-center');
ig['initPointer']();

},'onPlay':function(){
this['_logo']['tween']({
'_buttonOffset':{
'x':0x0,'y':0.5*-ig['system']['height']
}
},_GAME_SETTINGS['HOME_TO_GAME_TIME'],{
'onComplete':function(){

}['bind'](this)
})['start']();
this['_backgroundBubble']['tween']({
'_buttonOffset':{
'x':0x0,'y':0.5*-ig['system']['height']
}
},_GAME_SETTINGS['HOME_TO_GAME_TIME'],{
'onComplete':function(){

}['bind'](this)
})['start']();
this['_buttonFullscreen']['tween']({
'pos':{
'x':-this['_buttonFullscreen']['size']['x'],'y':0x0
}
},_GAME_SETTINGS['HOME_TO_GAME_TIME'],{
'onComplete':function(){

}['bind'](this)
})['start']();
this['_buttonPlay']['tween']({
'_buttonOffset':{
'x':0x0,'y':ig['responsive']['height']-this['_buttonPlay']['pos']['y']
}
},_GAME_SETTINGS['HOME_TO_GAME_TIME'],{
'onComplete':function(){
ig['game']['currentLevelData']=null;
ig['game']['director']['nextLevel']();

}['bind'](this)
})['start']();
this['_buttonSettings']['tween']({
'_buttonOffset':{
'x':0x0,'y':ig['responsive']['height']-this['_buttonPlay']['pos']['y']
}
},_GAME_SETTINGS['HOME_TO_GAME_TIME'],{
'onComplete':function(){

}['bind'](this)
})['start']();
_SETTINGS['MoreGames']['Enabled']&&this['_buttonMoreGames']['tween']({
'_buttonOffset':{
'x':0x0,'y':ig['responsive']['height']-this['_buttonPlay']['pos']['y']
}
},_GAME_SETTINGS['HOME_TO_GAME_TIME'],{
'onComplete':function(){

}['bind'](this)
})['start']();

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.home')['requires']('game.entities.controllers.home-controller')['defines'](function(){
LevelHome={
'entities':[{
'type':'EntityHomeController','x':0x0,'y':0x0,'settings':{

}
}],'layer':[]
};
LevelHomeResources=[];

});
ig['baked']=!0x0;
ig['module']('game.entities.game.game-area-tile-map')['requires']('impact.entity')['defines'](function(){
TileMap=function(_0x5c96f0,_0x1ed2fd,_0x13cf47,_0x2da894,_0x53bbc6){
this['col']=_0x5c96f0||0x0;
this['row']=_0x1ed2fd||0x0;
this['x']=_0x2da894||0x0;
this['y']=_0x53bbc6||0x0;
this['isOddRow']=_0x13cf47||!0x1;
this['stickedBubble']=null;
this['stickedCeil']=!0x0;
this['popedBubble']=[];

};
EntityGameAreaTileMap=EntityController['extend']({
'size':{
'x':0x2d0,'y':0x360
},'_tileMap':[],'_tileMapSpeed':0x0,'init':function(_0xf0578c,_0x5e7c7b,_0x44e848){
this['parent'](_0xf0578c,_0x5e7c7b,_0x44e848);
this['_spawnMap']();

},'_getVisiblePos':function(){
if(!this['parentEntity']['_timerEntity'])return{
'x':0x0,'y':0x0
};
var _0x581e1f=this['parentEntity']['_timerEntity']['size']['y']+TOP_TEXT_SIZE+0.5*_GAME_SETTINGS['BUBBLE_SIZE'],_0x56bfc7=this['_getTopPos']();
0x1>ig['responsive']['ratio']||(_0x56bfc7['y']-=_GAME_SETTINGS['BUBBLE_SIZE']);
_0x581e1f<_0x56bfc7['y']&&(_0x56bfc7['y']=_0x581e1f);
return _0x56bfc7;

},'_getTopPos':function(){
return 0x1>ig['responsive']['ratio']?{
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+0.5*_GAME_SETTINGS['BUBBLE_SIZE']
}:{
'x':this['pos']['x']+0.5*this['size']['x'],'y':this['pos']['y']+1.5*_GAME_SETTINGS['BUBBLE_SIZE']
};

},'_getCurrentAnchorPos':function(){
this['_anchorPos']=this['_getTopPos']();
return{
'x':this['_anchorPos']['x']+this['_anchorOffset']['x'],'y':this['_anchorPos']['y']+this['_anchorOffset']['y']
};

},'_spawnTileRow':function(_0x1e9fdd){
for(var _0xfddcaf=this['_getCurrentAnchorPos'](),_0x42f6bc=ig['common']['isOdd'](_0x1e9fdd),_0x49f8bb=_0x42f6bc?_GAME_SETTINGS['TILE_MAP_MAX_COL']-0x1:_GAME_SETTINGS['TILE_MAP_MAX_COL'],_0x59c305=_GAME_SETTINGS['BUBBLE_SIZE']*_0x49f8bb,_0x2b0854=[],_0xea09d9=0x0;
_0xea09d9<_0x49f8bb;
_0xea09d9++){
var _0x46bc13=new TileMap(_0xea09d9,_0x1e9fdd,_0x42f6bc,_0xfddcaf['x']-0.5*_0x59c305+_GAME_SETTINGS['BUBBLE_SIZE']*_0xea09d9+0.5*_GAME_SETTINGS['BUBBLE_SIZE'],_0xfddcaf['y']+_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['BUBBLE_ROW_DISTANCE_PERCENT']*_0x1e9fdd);
_0x2b0854['push'](_0x46bc13);

}this['_tileMap']['push'](_0x2b0854);

},'_getTile':function(_0x88080c,_0x3ff13c){
return!this['_tileMap']||!this['_tileMap'][_0x3ff13c]||!this['_tileMap'][_0x3ff13c][_0x88080c]?null:this['_tileMap'][_0x3ff13c][_0x88080c];

},'_getRowTile':function(_0x138914){
return!this['_tileMap']||!this['_tileMap'][_0x138914]?null:this['_tileMap'][_0x138914];

},'_shiftMap':function(){
this['_anchorOffset']['y']+=_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['BUBBLE_ROW_DISTANCE_PERCENT']*(_GAME_SETTINGS['TILE_MAP_START_ROWS']-(this['_tileMap']['length']-0x1));
this['updateTilePosition'](!0x0);

},'_spawnMap':function(){
this['_anchorOffset']={
'x':0x0,'y':0x0
};
this['_tileMap']=[];
var _0x3f904d=_GAME_SETTINGS['TILE_MAP_MAX_ROW_IMMORTAL'];
this['isEditor']&&(_0x3f904d=_GAME_SETTINGS['TILE_MAP_VISIBLE_ROWS']);
for(var _0x285e1b=0x0;
_0x285e1b<_0x3f904d;
_0x285e1b++)this['_spawnTileRow'](_0x285e1b);

},'_lastRowHaveBubble':function(){
for(var _0x21da46=this['_tileMap'][this['_tileMap']['length']-0x1],_0x4c00e7=0x0;
_0x4c00e7<_0x21da46['length'];
_0x4c00e7++)if(_0x21da46[_0x4c00e7]['stickedBubble'])return!0x0;
return!0x1;

},'updateEmtyLastRow':function(_0x3122fa){
(this['_lastRowHaveBubble']()||_0x3122fa)&&this['_spawnTileRow'](this['_tileMap']['length']);

},'updateTilePosition':function(_0x219c49){
for(var _0x1b557d=this['_getVisiblePos'](),_0x4d0788=this['_getCurrentAnchorPos'](),_0x2008fb=0x270f,_0x1b8768=0x0;
_0x1b8768<this['_tileMap']['length'];
_0x1b8768++)for(var _0x2b356e=this['_tileMap'][_0x1b8768],_0x395c8a=_GAME_SETTINGS['BUBBLE_SIZE']*_0x2b356e['length'],_0x20a149=0x0;
_0x20a149<_0x2b356e['length'];
_0x20a149++){
var _0x4f3105=_0x2b356e[_0x20a149];
_0x4f3105['x']=_0x4d0788['x']-0.5*_0x395c8a+_GAME_SETTINGS['BUBBLE_SIZE']*_0x20a149+0.5*_GAME_SETTINGS['BUBBLE_SIZE'];
_0x4f3105['y']=_0x4d0788['y']+_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['BUBBLE_ROW_DISTANCE_PERCENT']*_0x1b8768;
var _0x34172f=_0x4f3105['stickedBubble'];
if(_0x34172f){
_0x34172f['updateParentPosition'](_0x4f3105);
if(this['parentEntity']['_deadLine']){
var _0x56225a=this['parentEntity']['_deadLine']['pos']['y']-_0x4f3105['y'];
_0x56225a<=_0x2008fb&&(_0x2008fb=_0x56225a,this['_lowestBubble']=_0x34172f,_0x34172f['bubbleType']!=BUBBLE_TYPE['IMMORTAL']?(this['parentEntity']['_deadLineAlert']['pos']['x']=_0x4f3105['x']-0.5*this['parentEntity']['_deadLineAlert']['size']['x'],this['parentEntity']['_deadLineAlert']['pos']['y']=_0x4f3105['y']-0.5*this['parentEntity']['_deadLineAlert']['size']['y']):(this['parentEntity']['_deadLineAlert']['pos']['x']=-0x270f-0.5*this['parentEntity']['_deadLineAlert']['size']['x'],this['parentEntity']['_deadLineAlert']['pos']['y']=-0x270f-0.5*this['parentEntity']['_deadLineAlert']['size']['y']));

}this['isEditor']||_0x219c49?this['isEditor']&&(_0x34172f['currentAnim']['alpha']=0x1,_0x34172f['showed']=!0x0):0x0>=_0x1b557d['y']-_0x4f3105['y']?_0x34172f['showed']||(_0x34172f['currentAnim']['alpha']=0x0,_0x56225a=_GAME_SETTINGS['BUBBLE_SHOW_TIME'],this['_moveToStart']&&(_0x56225a=this['_moveToStartTime']),_0x34172f['tween']({
'currentAnim':{
'alpha':0x1
}
},_0x56225a,{
'onComplete':function(){

}['bind'](_0x34172f)
})['start'](),_0x34172f['showed']=!0x0):_0x34172f['showed']||(_0x34172f['currentAnim']['alpha']=0x0);

}for(_0x34172f=0x0;
_0x34172f<_0x4f3105['popedBubble']['length'];
_0x34172f++)(_0x56225a=_0x4f3105['popedBubble'][_0x34172f])&&!_0x56225a['_killed']&&_0x56225a['updateParentPosition'](_0x4f3105);

}
},'tileHittedMoveBack':function(){
if(this['_isDanger']){
if(this['_tileMapSpeed']>_GAME_SETTINGS['TILE_MAP_MIN_MOVE_SPEED'])return;

}else if(this['_tileMapSpeed']>_GAME_SETTINGS['TILE_MAP_MOVE_SPEED'])return;
this['tileHitted']=!0x0;
var _0xc5fd8=_GAME_SETTINGS['TILE_MAP_HITTED_MOVE_BACK_DISTANCE'];
this['_tileMapSpeed']>_GAME_SETTINGS['TILE_MAP_HITTED_MOVE_BACK_DISTANCE']&&(_0xc5fd8=_GAME_SETTINGS['TILE_MAP_HITTED_MOVE_BACK_DISTANCE']*_GAME_SETTINGS['TILE_MAP_HITTED_MOVE_BACK_DISTANCE']/this['_tileMapSpeed']);
this['tween']({
'_anchorOffset':{
'x':this['_anchorOffset']['x'],'y':this['_anchorOffset']['y']-_0xc5fd8
}
},_GAME_SETTINGS['TILE_MAP_HITTED_MOVE_BACK_TIME'],{
'onComplete':function(){
this['tween']({

},_GAME_SETTINGS['TILE_MAP_HITTED_MOVE_BACK_DELAY_TIME'],{
'onComplete':function(){
this['tileHitted']=!0x1;

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

},'updateAnchorOffset':function(){
!this['parentEntity']['paused']&&!ig['game']['systemPause']&&!this['tileHitted']&&this['tileMoving']&&(this['_anchorOffset']['y']+=this['_tileMapSpeed']*ig['system']['tick']*ig['CustomTimer']['timeScale']);

},'updateSpeed':function(){
if(this['_nextLevelBubble']){
this['_tileMapSpeed']=_GAME_SETTINGS['TILE_MAP_MOVE_SPEED'];
var _0x2c2002=this['parentEntity']['timeLeft'],_0x4a0188=this['getLowestBubbleTile'](),_0x2df0be=this['_nextLevelBubble']['parentTile'];
_0x4a0188&&_0x2df0be&&_0x2df0be['stickedBubble']&&(_0x2df0be=Math['abs'](_0x2df0be['stickedBubble']['pos']['y']+0.5*_GAME_SETTINGS['BUBBLE_SIZE']-this['parentEntity']['_deadLine']['pos']['y'])/_0x2c2002,_0x4a0188=_0x4a0188['y']-this['parentEntity']['_deadLine']['pos']['y'],this['parentEntity']['updateDeadline'](_0x4a0188),this['_tileMapSpeed']=_0x2df0be,Math['abs'](_0x4a0188)<_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['ROWS_TO_DEADLINE_ALERT']?(this['_tileMapSpeed']=_GAME_SETTINGS['TILE_MAP_MIN_MOVE_SPEED'],this['_isDanger']=!0x0,this['_tileMapSpeed']<_0x2df0be?this['_tileMapSpeed']=_0x2df0be:_0x2df0be<_GAME_SETTINGS['TILE_MAP_MIN_MOVE_SPEED']&&(this['_tileMapSpeed']=_0x2df0be)):(this['_tileMapSpeed']=_GAME_SETTINGS['TILE_MAP_MOVE_SPEED'],this['_isDanger']=!0x1,this['_tileMapSpeed']<_0x2df0be&&(this['_tileMapSpeed']=_0x2df0be)));
0x0>=this['_tileMapSpeed']&&0x0<=_0x2c2002&&(this['_tileMapSpeed']=0x0,cdebug['info']('Something\x20wrong\x20here'));

}
},'update':function(){
this['updateTilePosition']();
this['updateAnchorOffset']();
this['updateSpeed']();
this['parent']();

},'_drawDebugMap':function(_0x166132){
var _0x4c50f0=ig['system']['context'];
_0x4c50f0['save']();
_0x4c50f0['fillStyle']='rgb(255,255,255)';
_0x4c50f0['strokeStyle']='rgb(255,0,0)';
_0x4c50f0['font']='12px\x20Arial';
for(var _0x1aea79=0x0;
_0x1aea79<this['_tileMap']['length'];
_0x1aea79++)for(var _0x382963=this['_tileMap'][_0x1aea79],_0x2a7cef=0x0;
_0x2a7cef<_0x382963['length'];
_0x2a7cef++){
var _0x2e3e53=_0x382963[_0x2a7cef];
_0x166132&&_0x4c50f0['strokeRect'](_0x2e3e53['x']-0.5*_GAME_SETTINGS['BUBBLE_SIZE'],_0x2e3e53['y']-0.5*_GAME_SETTINGS['BUBBLE_SIZE'],_GAME_SETTINGS['BUBBLE_SIZE'],_GAME_SETTINGS['BUBBLE_SIZE']);
var _0x1ca029=_0x2e3e53['col']+'|'+_0x2e3e53['row'],_0x69329e=ig['system']['context']['measureText'](_0x1ca029)['width'];
_0x4c50f0['fillText'](_0x1ca029,_0x2e3e53['x']-0.5*_0x69329e,_0x2e3e53['y']);

}_0x4c50f0['restore']();

},'draw':function(){
this['parent']();
_CUSTOM_DEBUG['DrawTileMap']&&this['_drawDebugMap'](_CUSTOM_DEBUG['DrawTileMapBox']);

},'_spawnBubble':function(_0x576ab6,_0x284d79,_0x43f998,_0x5e1de7){
if(!_0x576ab6)throw'no\x20controller';
if(void 0x0===_0x43f998||void 0x0===_0x5e1de7)_0x43f998=_0x5e1de7=0x0;
return _0x576ab6['spawnEntity'](EntityBubble,_0x43f998,_0x5e1de7,{
'zIndex':this['zIndex']-0x1,'bubbleType':_0x284d79
});

},'spawnImmortal':function(_0x3f1c02){
for(var _0x9755ff=0x0;
_0x9755ff<this['_tileMap']['length'];
_0x9755ff++)for(var _0x34d79a=this['_tileMap'][_0x9755ff],_0x509d43=0x0;
_0x509d43<_0x34d79a['length'];
_0x509d43++){
var _0x293d85=_0x34d79a[_0x509d43],_0x548322=this['_spawnBubble'](_0x3f1c02,BUBBLE_TYPE['IMMORTAL']);
_0x293d85['stickedBubble']=_0x548322;
_0x293d85['stickedCeil']=!0x0;
_0x548322['parentTile']=_0x293d85;

}this['updateEmtyLastRow']();

},'spawnBubbles':function(_0x20a5c6,_0x327a6d){
this['spawnImmortal'](_0x20a5c6);
this['baseBubbleTypeArr']=[];
this['levelBubblesArr']=[];
var _0x3cf488=this['parentEntity']['levelData']['bubblesData'];
_0x327a6d&&(_0x3cf488=_0x327a6d);
for(var _0xbd0748=0x0;
_0xbd0748<_0x3cf488['length'];
_0xbd0748++){
for(var _0x519739=this['_tileMap'][this['_tileMap']['length']-0x1],_0x41726f=0x0;
_0x41726f<_0x519739['length'];
_0x41726f++){
var _0x197d6a=_0x519739[_0x41726f],_0x4477e9=_0x3cf488[_0xbd0748][_0x41726f];
if(_0x4477e9!=BUBBLE_TYPE['NONE']){
var _0x4ef964=this['_spawnBubble'](_0x20a5c6,_0x4477e9);
_0x197d6a['stickedBubble']=_0x4ef964;
_0x4ef964['parentTile']=_0x197d6a;
_0x4477e9==BUBBLE_TYPE['NEXT_LEVEL']&&(this['_nextLevelBubble']=_0x4ef964);
this['levelBubblesArr']['push'](_0x4ef964);
this['baseBubbleTypeArr']['push'](_0x4477e9);

}
}this['updateEmtyLastRow'](!0x0);

}this['baseBubbleTypeArr']=this['baseBubbleTypeArr']['filter'](function(_0x389d6b){
return BUBBLE_TYPE['NORMAL_1']<=_0x389d6b&&_0x389d6b<=BUBBLE_TYPE['NORMAL_8'];

});
this['_shiftMap']();

},'checkPercentage':function(){
for(var _0x5ad2d2=0x0,_0x28aa88=0x0;
_0x28aa88<this['levelBubblesArr']['length'];
_0x28aa88++)if(this['levelBubblesArr'][_0x28aa88]['_killed']||this['levelBubblesArr'][_0x28aa88]['_alreadyPoped'])_0x5ad2d2+=0x1;
return Math['floor'](0x64*(_0x5ad2d2/this['levelBubblesArr']['length']));

},'getLowestBubbleTile':function(){
for(var _0x528747=this['_tileMap']['length']-0x1;
0x0<=_0x528747;
_0x528747--)for(var _0x5305f8=this['_tileMap'][_0x528747],_0x3e955b=0x0;
_0x3e955b<_0x5305f8['length'];
_0x3e955b++){
var _0x2653ed=_0x5305f8[_0x3e955b];
if(_0x2653ed['stickedBubble'])return _0x2653ed;

}return null;

},'getClosestBubbleTile':function(_0x2583e9){
for(var _0x478a1=null,_0x810ff0=0x270f,_0x4a86ad=this['_tileMap']['length']-0x1;
0x0<=_0x4a86ad;
_0x4a86ad--)for(var _0xc13700=this['_tileMap'][_0x4a86ad],_0x5ee6d0=0x0;
_0x5ee6d0<_0xc13700['length'];
_0x5ee6d0++){
var _0x16e4d9=_0xc13700[_0x5ee6d0];
if(_0x16e4d9['stickedBubble']){
var _0x12bc7e=ig['common']['distanceTwoPoint'](_0x16e4d9,_0x2583e9);
_0x12bc7e<=_0x810ff0&&(_0x810ff0=_0x12bc7e,_0x478a1=_0x16e4d9);

}
}return{
'tile':_0x478a1,'distance':_0x810ff0
};

},'getClosestEmptyTile':function(_0x46058f){
for(var _0x53c293=null,_0x34d6e7=0x270f,_0x4d3ddf=this['_tileMap']['length']-0x1;
0x0<=_0x4d3ddf;
_0x4d3ddf--)for(var _0x45639c=this['_tileMap'][_0x4d3ddf],_0x508e8c=0x0;
_0x508e8c<_0x45639c['length'];
_0x508e8c++){
var _0x442e0e=_0x45639c[_0x508e8c];
if(!_0x442e0e['stickedBubble']){
var _0x23b417=ig['common']['distanceTwoPoint'](_0x442e0e,_0x46058f);
_0x23b417<=_0x34d6e7&&(_0x34d6e7=_0x23b417,_0x53c293=_0x442e0e);

}
}return{
'tile':_0x53c293,'distance':_0x34d6e7
};

},'stickBubbleToTile':function(_0x540025,_0x147e29){
if(_0x540025['stickedBubble'])throw'Already\x20have\x20bubble';
_0x147e29['vel']={
'x':0x0,'y':0x0
};
_0x147e29['type']=ig['Entity']['TYPE']['BUBBLE'];
_0x147e29['zIndex']=this['zIndex']-0x1;
ig['game']['sortEntitiesDeferred']();
_0x540025['stickedBubble']=_0x147e29;
_0x147e29['parentTile']=_0x540025;
_0x147e29['pos']['x']=_0x540025['x']-0.5*_0x147e29['size']['x'];
_0x147e29['pos']['y']=_0x540025['y']-0.5*_0x147e29['size']['y'];
_0x147e29['anchorType']='none';
_0x147e29['_bubbleOffset']={
'x':0x0,'y':0x0
};
_0x147e29['_canonOffset']={
'x':0x0,'y':0x0
};
this['parentEntity']['switchState'](GAME_AREA_STATE['ON_BUBBLE_STICKED'],function(_0x23186c){
this['onBubbleSticked'](_0x23186c);

}['bind'](this,_0x540025));

},'handlePWRadius':function(_0x359827){
_0x359827=this['_generateAround'](_0x359827);
for(var _0x2c033b=Array['from'](_0x359827['keys']()),_0x4a29e4=0x0;
_0x4a29e4<_0x2c033b['length'];
_0x4a29e4++){
var _0x2d00e2=_0x359827['get'](_0x2c033b[_0x4a29e4]);
if(_0x2d00e2=this['_getTile'](_0x2d00e2['x'],_0x2d00e2['y']))for(var _0x2d00e2=this['_generateAround'](_0x2d00e2),_0x41cbd1=Array['from'](_0x2d00e2['keys']()),_0x66cbf=0x0;
_0x66cbf<_0x41cbd1['length'];
_0x66cbf++){
var _0x4ce38a=_0x2d00e2['get'](_0x41cbd1[_0x66cbf]);
(_0x4ce38a=this['_getTile'](_0x4ce38a['x'],_0x4ce38a['y']))&&_0x4ce38a['stickedBubble']&&_0x4ce38a['stickedBubble']['showed']&&this['_prepareToPop'](_0x4ce38a);

}
}
},'handlePWRow':function(_0x27c012){
for(var _0x13612f=this['_getRowTile'](_0x27c012['row']),_0x3a24c3=0x0;
_0x3a24c3<_0x13612f['length'];
_0x3a24c3++){
var _0x4dcd85=this['_getTile'](_0x3a24c3,_0x27c012['row']);
_0x4dcd85['stickedBubble']&&this['_prepareToPop'](_0x4dcd85);

}
},'handlePWTime':function(){
this['pwTimeTween']&&this['pwTimeTween']['stop']();
this['parentEntity']['spawnText'](_STRINGS['Game']['PW_TIME'],!0x0);
ig['CustomTimer']['timeScale']=_GAME_SETTINGS['PW_FREEZE_PERCENT'];
this['pwTimeTween']=this['tween']({

},_GAME_SETTINGS['PW_FREEZE_TIME'],{
'onComplete':function(){
ig['CustomTimer']['timeScale']=0x1;

}['bind'](this)
});
this['pwTimeTween']['start']();

},'handleRainbow':function(_0x115399){
_0x115399=this['_generateAround'](_0x115399);
for(var _0x17a4ac=Array['from'](_0x115399['keys']()),_0x14d3c2=!0x1,_0x44d28f=0x0;
_0x44d28f<_0x17a4ac['length'];
_0x44d28f++){
var _0x57d3cc=_0x115399['get'](_0x17a4ac[_0x44d28f]);
(_0x57d3cc=this['_getTile'](_0x57d3cc['x'],_0x57d3cc['y']))&&_0x57d3cc['stickedBubble']&&(_0x14d3c2|=this['checkPop'](_0x57d3cc,!0x0));

}return _0x14d3c2;

},'handlePWRainbow':function(){
this['parentEntity']['spawnText'](_STRINGS['Game']['PW_RAINBOW'],!0x0);
this['parentEntity']['_canon']['pwRainbowActive']();

},'handleNextLevel':function(){
this['tileMoving']=!0x1;
var _0x486208=this['parentEntity']['calculateScore'](0x0,this['_nextLevelBubble']['bubbleType']);
this['_nextLevelBubble']['spawnScore'](_0x486208);
this['_nextLevelBubble']['type']=ig['Entity']['TYPE']['NONE'];
this['_nextLevelBubble']['pop'](function(){
this['parentEntity']['switchState'](GAME_AREA_STATE['NEXT_LEVEL']);

}['bind'](this));

},'tileShakeAround':function(_0x147ede){
for(var _0x4bc84f=this['_generateAround'](_0x147ede),_0x10d336=Array['from'](_0x4bc84f['keys']()),_0x45fff9=0x0;
_0x45fff9<_0x10d336['length'];
_0x45fff9++){
var _0x13d623=_0x4bc84f['get'](_0x10d336[_0x45fff9]);
if((_0x13d623=this['_getTile'](_0x13d623['x'],_0x13d623['y']))&&_0x13d623['stickedBubble']&&_0x13d623['stickedBubble']['showed']){
var _0x529f4e=(_0x13d623['row']-_0x147ede['row'])*_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_PERCENT_1'],_0x16d95d=(_0x13d623['col']+(_0x13d623['isOddRow']?0.5:0x0)-(_0x147ede['col']+(_0x147ede['isOddRow']?0.5:0x0)))*_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_PERCENT_1'];
_0x13d623['stickedBubble']['_pushingBack']=!0x0;
_0x13d623['stickedBubble']['tween']({
'offset':{
'x':_0x16d95d,'y':_0x529f4e
}
},_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_TIME'],{
'onComplete':function(){
this['tween']({
'offset':{
'x':0x0,'y':0x0
}
},0.5*_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_TIME'],{
'onComplete':function(){
this['currentAnim']['offset']={
'x':0x0,'y':0x0
};
this['_pushingBack']=!0x1;

}['bind'](this)
})['start']();

}['bind'](_0x13d623['stickedBubble'])
})['start']();
_0x13d623=this['_generateAround'](_0x13d623);
_0x529f4e=Array['from'](_0x13d623['keys']());
for(_0x16d95d=0x0;
_0x16d95d<_0x529f4e['length'];
_0x16d95d++){
var _0x5c4e1e=_0x13d623['get'](_0x529f4e[_0x16d95d]);
if((_0x5c4e1e=this['_getTile'](_0x5c4e1e['x'],_0x5c4e1e['y']))&&_0x5c4e1e['stickedBubble']&&_0x5c4e1e['stickedBubble']['showed']&&!_0x5c4e1e['stickedBubble']['_pushingBack']){
var _0x45cd07=(_0x5c4e1e['row']-_0x147ede['row'])*_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_PERCENT_2'],_0x27e3e4=(_0x5c4e1e['col']+(_0x5c4e1e['isOddRow']?0.5:0x0)-(_0x147ede['col']+(_0x147ede['isOddRow']?0.5:0x0)))*_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_PERCENT_2'];
_0x5c4e1e['stickedBubble']['_pushingBack']=!0x0;
_0x5c4e1e['stickedBubble']['tween']({
'offset':{
'x':_0x27e3e4,'y':_0x45cd07
}
},_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_TIME'],{
'onComplete':function(){
this['tween']({
'offset':{
'x':0x0,'y':0x0
}
},0.5*_GAME_SETTINGS['BUBBLE_PUSH_BACK_SCALE_TIME'],{
'onComplete':function(){
this['currentAnim']['offset']={
'x':0x0,'y':0x0
};
this['_pushingBack']=!0x1;

}['bind'](this)
})['start']();

}['bind'](_0x5c4e1e['stickedBubble'])
})['start']();

}
}
}
}
},'checkAroundBubbles':function(_0x28cbb7){
for(var _0x45469a=!0x1,_0xc10c7a=this['_generateAround'](_0x28cbb7),_0x3222bd=Array['from'](_0xc10c7a['keys']()),_0x3cae01=0x0;
_0x3cae01<_0x3222bd['length'];
_0x3cae01++){
var _0x361f12=_0xc10c7a['get'](_0x3222bd[_0x3cae01]);
if((_0x361f12=this['_getTile'](_0x361f12['x'],_0x361f12['y']))&&_0x361f12['stickedBubble']&&_0x361f12['stickedBubble']['showed'])switch(_0x361f12['stickedBubble']['bubbleType']){
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:case BUBBLE_TYPE['RAINBOW']:_0x45469a|=0x1;
break;
case BUBBLE_TYPE['NEXT_LEVEL']:case BUBBLE_TYPE['PW_TIME']:case BUBBLE_TYPE['PW_ROW']:case BUBBLE_TYPE['PW_RAINBOW']:case BUBBLE_TYPE['PW_RADIUS']:this['_prepareToPop'](_0x361f12);

}
}return!_0x45469a?(_0x28cbb7['stickedBubble']['pop'](),_0x28cbb7['popedBubble']['push'](_0x28cbb7['stickedBubble']),_0x28cbb7['stickedBubble']=null,!0x1):!0x0;

},'getTileRadius':function(_0x1586e7,_0x1b1886){
var _0x58373c=_0x1586e7['col']+(_0x1586e7['isOddRow']?0x0:-0x1),_0x374313=_0x1b1886['col']+(_0x1b1886['isOddRow']?0x0:-0x1),_0x10a0f9=Math['abs'](_0x1586e7['row']-_0x1b1886['row']),_0x3043e6=result=0x0;
_0x1586e7['isOddRow']==_0x1b1886['isOddRow']?_0x3043e6=Math['abs'](_0x58373c-_0x374313)+_0x10a0f9/0x2:(_0x3043e6=_0x58373c-_0x374313,_0x1586e7['isOddRow']||(_0x3043e6+=0x1),0x0<_0x3043e6&&(_0x3043e6-=0x1),_0x3043e6=Math['abs'](_0x3043e6)+0x1+(_0x10a0f9-0x1)/0x2);
return Math['abs'](_0x10a0f9)<=Math['abs'](_0x3043e6)?Math['abs'](_0x3043e6):result=Math['abs'](_0x10a0f9);

},'onBubbleSticked':function(_0xf949dc){
ig['soundHandler']['sfxPlayer']['play']('bubbleStick');
this['_prepareToPopArrSpecial']=[];
this['_prepareToPopArr']=[];
this['_prepareToDropArr']=[];
this['checkAroundBubbles'](_0xf949dc);
if(_0xf949dc['stickedBubble'])switch(_0xf949dc['stickedBubble']['bubbleType']){
case BUBBLE_TYPE['RAINBOW']:this['handleRainbow'](_0xf949dc);
this['_prepareToPop'](_0xf949dc);
break;
default:this['checkPop'](_0xf949dc);

}for(var _0x491da0=!0x1,_0x831457=this['_prepareToPopArrSpecial']['pop']();
_0x831457;
){
var _0x14de9f=_0x831457,_0x235b2f=this['parentEntity']['calculateScore'](0x0,_0x14de9f['bubbleType']);
switch(_0x14de9f['bubbleType']){
case BUBBLE_TYPE['NEXT_LEVEL']:this['handleNextLevel']();
_0x491da0=!0x0;
break;
case BUBBLE_TYPE['PW_RADIUS']:this['_prepareToPop'](_0x831457['tileSticked'],_0x14de9f);
this['handlePWRadius'](_0x14de9f['parentTile']);
break;
case BUBBLE_TYPE['PW_ROW']:this['_prepareToPop'](_0x831457['tileSticked'],_0x14de9f);
this['handlePWRow'](_0x14de9f['parentTile']);
break;
case BUBBLE_TYPE['PW_TIME']:this['_prepareToPop'](_0x831457['tileSticked'],_0x14de9f);
this['handlePWTime']();
break;
case BUBBLE_TYPE['PW_RAINBOW']:this['_prepareToPop'](_0x831457['tileSticked'],_0x14de9f),this['handlePWRainbow']();

}_0x831457=this['_prepareToPopArrSpecial']['pop']();

}if(this['_prepareToPopArr']['length']){
this['_prepareToPopArr']=this['_prepareToPopArr']['sort'](function(_0xecfc5e,_0x3cd125,_0x720f3b){
_0x3cd125=_0x3cd125['parentTile'];
var _0x2a6648=_0x720f3b['parentTile'];
_0x720f3b=_0xecfc5e['col']+(_0xecfc5e['isOddRow']?0x0:-0x1);
var _0xe921dd=_0x3cd125['col']+(_0x3cd125['isOddRow']?0x0:-0x1),_0x1bc6d2=_0x2a6648['col']+(_0x2a6648['isOddRow']?0x0:-0x1);
_0x3cd125=Math['abs'](_0xecfc5e['row']-_0x3cd125['row']);
_0xecfc5e=Math['abs'](_0xecfc5e['row']-_0x2a6648['row']);
_0xe921dd=Math['abs'](_0x720f3b-_0xe921dd);
_0x720f3b=Math['abs'](_0x720f3b-_0x1bc6d2);
_0x1bc6d2=Math['max'](_0x3cd125,_0xe921dd);
_0x2a6648=Math['max'](_0xecfc5e,_0x720f3b);
return _0x1bc6d2==_0x2a6648?(_0x3cd125=Math['min'](_0x3cd125,_0xe921dd),_0xecfc5e=Math['min'](_0xecfc5e,_0x720f3b),_0x3cd125-_0xecfc5e):_0x1bc6d2-_0x2a6648;

}['bind'](this,_0xf949dc));
for(var _0x831457=0x1,_0x3ab7=0x0;
_0x3ab7<this['_prepareToPopArr']['length'];
_0x3ab7++){
_0x14de9f=this['_prepareToPopArr'][_0x3ab7];
_0x14de9f['type']=ig['Entity']['TYPE']['NONE'];
var _0x571d51=this['getTileRadius'](_0xf949dc,_0x14de9f['parentTile']),_0x235b2f=0x0;
switch(_0x14de9f['bubbleType']){
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:case BUBBLE_TYPE['RAINBOW']:_0x235b2f=this['parentEntity']['calculateScore'](_0x831457);
_0x831457+=0x1;
break;
case BUBBLE_TYPE['NEXT_LEVEL']:case BUBBLE_TYPE['PW_ROW']:case BUBBLE_TYPE['PW_RADIUS']:case BUBBLE_TYPE['PW_TIME']:case BUBBLE_TYPE['PW_RAINBOW']:_0x235b2f=this['parentEntity']['calculateScore'](0x0,_0x14de9f['bubbleType']);

}this['tween']({

},_GAME_SETTINGS['POP_DELAY']*_0x571d51,{
'onComplete':function(_0x38879d){
this['spawnScore'](_0x38879d);
this['pop']();

}['bind'](_0x14de9f,_0x235b2f)
})['start']();

}this['checkFloat']();
for(_0x3ab7=0x0;
_0x3ab7<this['_prepareToDropArr']['length'];
_0x3ab7++)_0x14de9f=this['_prepareToDropArr'][_0x3ab7],_0x14de9f['drop']();

}else{
if(_0x491da0){
this['checkFloat']();
for(_0x3ab7=0x0;
_0x3ab7<this['_prepareToDropArr']['length'];
_0x3ab7++)_0x14de9f=this['_prepareToDropArr'][_0x3ab7],_0x14de9f['drop']();

}else this['tileHittedMoveBack']();
this['tileShakeAround'](_0xf949dc);

}_0x491da0||this['parentEntity']['switchState'](GAME_AREA_STATE['WAIT_INPUT']);

},'_generateAround':function(_0x5af48d,_0xf070c3){
var _0x43c60d=_0x5af48d['isOddRow']?0x0:-0x1,_0x71d987=new Map();
_0x71d987['set']('topLeft\x20',{
'x':_0x5af48d['col']+_0x43c60d,'y':_0x5af48d['row']-0x1
});
_0x71d987['set']('topRight',{
'x':_0x5af48d['col']+_0x43c60d+0x1,'y':_0x5af48d['row']-0x1
});
_0x71d987['set']('left\x20\x20\x20\x20',{
'x':_0x5af48d['col']-0x1,'y':_0x5af48d['row']
});
_0xf070c3&&_0x71d987['set']('center\x20\x20',{
'x':_0x5af48d['col'],'y':_0x5af48d['row']
});
_0x71d987['set']('right\x20\x20\x20',{
'x':_0x5af48d['col']+0x1,'y':_0x5af48d['row']
});
_0x71d987['set']('botLeft\x20',{
'x':_0x5af48d['col']+_0x43c60d,'y':_0x5af48d['row']+0x1
});
_0x71d987['set']('botRight',{
'x':_0x5af48d['col']+_0x43c60d+0x1,'y':_0x5af48d['row']+0x1
});
return _0x71d987;

},'_addToPopArr':function(_0xfe0c5c){
return-0x1==this['_popArr']['findIndex'](function(_0x1eb69d,_0x1df49a){
return _0x1df49a['col']==_0x1eb69d['col']&&_0x1df49a['row']==_0x1eb69d['row'];

}['bind'](null,_0xfe0c5c))?(this['_popArr']['push'](_0xfe0c5c),!0x0):!0x1;

},'_prepareToPop':function(_0x556b8e,_0x461add){
if(_0x461add){
var _0x287988=!0x1;
0x0<this['_prepareToPopArr']['filter'](function(_0x444e8d,_0x302539){
return _0x444e8d['id']==_0x302539['id'];

}['bind'](null,_0x461add))['length']&&(_0x287988=!0x0);
_0x287988||this['_prepareToPopArr']['push'](_0x461add);

}else{
var _0x3d590b=_0x556b8e['stickedBubble'];
if(_0x3d590b)switch(_0x3d590b['bubbleType']){
case BUBBLE_TYPE['PW_TIME']:case BUBBLE_TYPE['PW_RAINBOW']:case BUBBLE_TYPE['PW_RADIUS']:case BUBBLE_TYPE['PW_ROW']:case BUBBLE_TYPE['NEXT_LEVEL']:_0x287988=!0x1;
0x0<this['_prepareToPopArrSpecial']['filter'](function(_0x4b7d75,_0x5cc6f2){
return _0x4b7d75['id']==_0x5cc6f2['id'];

}['bind'](null,_0x3d590b))['length']&&(_0x287988=!0x0);
_0x287988||this['_prepareToPopArrSpecial']['push'](_0x3d590b);
_0x556b8e['popedBubble']['push'](_0x556b8e['stickedBubble']);
_0x556b8e['stickedBubble']=null;
break;
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:case BUBBLE_TYPE['RAINBOW']:_0x287988=!0x1,0x0<this['_prepareToPopArr']['filter'](function(_0x3ceefe,_0x164b39){
return _0x3ceefe['id']==_0x164b39['id'];

}['bind'](null,_0x3d590b))['length']&&(_0x287988=!0x0),_0x287988||this['_prepareToPopArr']['push'](_0x3d590b),_0x556b8e['popedBubble']['push'](_0x556b8e['stickedBubble']),_0x556b8e['stickedBubble']=null;

}
}
},'_prepareToDrop':function(_0x2e1ba2){
this['_prepareToDropArr']['push'](_0x2e1ba2['stickedBubble']);
_0x2e1ba2['stickedBubble']=null;

},'checkPopRecursive':function(_0x34a77c,_0x9edc4d){
this['_generateAround'](_0x9edc4d)['forEach'](function(_0x5ec424){
(_0x5ec424=this['_getTile'](_0x5ec424['x'],_0x5ec424['y']))&&_0x5ec424['stickedBubble']&&_0x5ec424['stickedBubble']['showed']&&_0x34a77c==_0x5ec424['stickedBubble']['bubbleType']&&this['_addToPopArr'](_0x5ec424)&&this['checkPopRecursive'](_0x34a77c,_0x5ec424);

}['bind'](this));

},'checkPop':function(_0x1e5e6a,_0x1240f4){
this['_popArr']=[];
this['_popArr']['push'](_0x1e5e6a);
this['checkPopRecursive'](_0x1e5e6a['stickedBubble']['bubbleType'],_0x1e5e6a);
if(this['_popArr']['length']>=_GAME_SETTINGS['NUMBER_BUBBLES_TO_POP']+(_0x1240f4?-0x1:0x0)){
for(var _0x19c12=0x0;
_0x19c12<this['_popArr']['length'];
_0x19c12++)this['_prepareToPop'](this['_popArr'][_0x19c12]);
return!0x0;

}return!0x1;

},'dropAllBubbles':function(){
this['_dropAllBubblesCheckArr']=[];
for(var _0x50e6a2=this['_tileMap']['length']-0x1;
0x0<=_0x50e6a2;
_0x50e6a2--)for(var _0x1c8bed=this['_tileMap'][_0x50e6a2],_0x128179=0x0;
_0x128179<_0x1c8bed['length'];
_0x128179++){
var _0x41d82c=_0x1c8bed[_0x128179];
_0x41d82c['stickedBubble']&&(_0x41d82c['stickedBubble']['showed']?(this['_dropAllBubblesCheckArr']['push'](_0x41d82c['stickedBubble']),_0x41d82c['stickedBubble']['bubbleType']==BUBBLE_TYPE['IMMORTAL']?this['tween']({

},_GAME_SETTINGS['POP_DELAY']*_0x50e6a2,{
'onComplete':function(_0x3b4a96){
_0x3b4a96['stickedBubble']['pop']();
_0x3b4a96['stickedBubble']=null;

}['bind'](this,_0x41d82c)
})['start']():this['tween']({

},_GAME_SETTINGS['POP_DELAY']*_0x50e6a2,{
'onComplete':function(_0x194178){
_0x194178['stickedBubble']['drop']();
_0x194178['stickedBubble']=null;

}['bind'](this,_0x41d82c)
})['start']()):(_0x41d82c['stickedBubble']['kill'](),_0x41d82c['stickedBubble']['invisible']=!0x0,_0x41d82c['popedBubble']['push'](_0x41d82c['stickedBubble']),_0x41d82c['stickedBubble']=null));

}this['_timerDropAllBubbles']=new ig['Timer'](_GAME_SETTINGS['TILE_MAP_DROP_ALL_BUBBLE_TIMEOUT']);

},'disableByZIndex':function(){
this['_timerDropAllBubbles']&&this['_timerDropAllBubbles']['pause']();

},'enableByZIndex':function(){
this['_timerDropAllBubbles']&&this['_timerDropAllBubbles']['unpause']();

},'isDropAllBubblesKilled':function(){
var _0x26ed57=this['_timerDropAllBubbles']&&0x0<=this['_timerDropAllBubbles']['delta']();
this['_dropAllBubblesCheckArr']=this['_dropAllBubblesCheckArr']['filter'](function(_0x1e0368){
return!_0x1e0368['_killed'];

});
for(var _0x316916=!0x0,_0x49d4ad=0x0;
_0x49d4ad<this['_dropAllBubblesCheckArr']['length'];
_0x49d4ad++)if(!this['_dropAllBubblesCheckArr'][_0x49d4ad]['_killed'])if(_0x26ed57)this['_dropAllBubblesCheckArr'][_0x49d4ad]['vel']['y']*=-0.25,this['_dropAllBubblesCheckArr'][_0x49d4ad]['fallingPop'](),_0x316916=!0x1;
else return!0x1;
this['_timerDropAllBubbles']=null;
return _0x316916;

},'checkFloatRecursive':function(_0x95ac3,_0x390150,_0x16c470){
void 0x0===_0x390150&&(_0x390150=[]);
void 0x0===_0x16c470&&(_0x16c470=!0x0);
_0x95ac3=this['_generateAround'](_0x95ac3);
for(var _0x5b8e1b=Array['from'](_0x95ac3['keys']()),_0x4f4d4b=0x0;
_0x4f4d4b<_0x5b8e1b['length'];
_0x4f4d4b++){
var _0x2f95a5=_0x95ac3['get'](_0x5b8e1b[_0x4f4d4b]);
if(_0x16c470){
var _0x1e64d4=this['_getTile'](_0x2f95a5['x'],_0x2f95a5['y']);
if(_0x1e64d4&&_0x1e64d4['stickedBubble']&&(_0x1e64d4['stickedCeil']||-0x1==_0x390150['findIndex'](function(_0x2e9e85){
return _0x2e9e85['x']==_0x2f95a5['x']&&_0x2e9e85['y']==_0x2f95a5['y'];

})&&(_0x390150['push']({
'x':_0x2f95a5['x'],'y':_0x2f95a5['y']
}),_0x16c470=this['checkFloatRecursive'](_0x1e64d4,_0x390150,_0x16c470),!_0x16c470)))return!0x1;

}
}return _0x16c470;

},'checkFloat':function(){
for(var _0x2c3104=_GAME_SETTINGS['TILE_MAP_MAX_ROW_IMMORTAL']-0x1;
_0x2c3104<this['_tileMap']['length'];
_0x2c3104++)for(var _0x44b0ed=this['_getRowTile'](_0x2c3104),_0x4bb2b3=0x0;
_0x4bb2b3<_0x44b0ed['length'];
_0x4bb2b3++){
var _0x3a9696=this['_getTile'](_0x4bb2b3,_0x2c3104);
_0x3a9696['stickedCeil']=!0x1;
_0x3a9696['stickedBubble']&&!_0x3a9696['stickedBubble']['showed']&&(_0x3a9696['stickedCeil']=!0x0);

}for(_0x2c3104=_GAME_SETTINGS['TILE_MAP_MAX_ROW_IMMORTAL']-0x1;
_0x2c3104<this['_tileMap']['length'];
_0x2c3104++){
_0x44b0ed=this['_getRowTile'](_0x2c3104);
for(_0x4bb2b3=0x0;
_0x4bb2b3<_0x44b0ed['length'];
_0x4bb2b3++)if((_0x3a9696=this['_getTile'](_0x4bb2b3,_0x2c3104))&&_0x3a9696['stickedBubble'])this['checkFloatRecursive'](_0x3a9696)?this['_prepareToDrop'](_0x3a9696):_0x3a9696['stickedCeil']=!0x0;

}
},'getVisibleBubbleType':function(_0x1c7b8a){
for(var _0x56ec56=[],_0x131fbb=this['_tileMap']['length']-0x1;
_0x131fbb>=_GAME_SETTINGS['TILE_MAP_MAX_ROW_IMMORTAL'];
_0x131fbb--){
for(var _0x2e835b=this['_getRowTile'](_0x131fbb),_0x1be5bf=0x0;
_0x1be5bf<_0x2e835b['length'];
_0x1be5bf++){
var _0xf9dca5=this['_getTile'](_0x1be5bf,_0x131fbb);
_0xf9dca5&&_0xf9dca5['stickedBubble']&&_0xf9dca5['stickedBubble']['showed']&&_0x56ec56['push'](_0xf9dca5['stickedBubble']['bubbleType']);

}if(_0x1c7b8a&&_0x131fbb<=this['_tileMap']['length']-0x1-0x3&&_0x56ec56['length'])break;

}return _0x56ec56=_0x56ec56['filter'](function(_0x46ed2f){
return BUBBLE_TYPE['NORMAL_1']<=_0x46ed2f&&_0x46ed2f<=BUBBLE_TYPE['NORMAL_8'];

});

},'moveToStartPos':function(_0x351591){
var _0xcef9d6=this['_anchorOffset']['x'],_0x53ea5=this['_anchorOffset']['y'],_0x244bda=-_GAME_SETTINGS['TILE_MAP_START_ROWS']-0x1;
this['_anchorOffset']['y']+=_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['BUBBLE_ROW_DISTANCE_PERCENT']*_0x244bda-this['pos']['y'];
this['updateTilePosition'](!0x0);
this['_moveToStartTime']=_GAME_SETTINGS['INIT_LEVEL_TIME']/_0x244bda;
this['_moveToStart']=!0x0;
this['tween']({
'_anchorOffset':{
'x':_0xcef9d6,'y':_0x53ea5
}
},_GAME_SETTINGS['INIT_LEVEL_TIME'],{
'onComplete':function(_0x3512ff){
this['_moveToStart']=!0x1;
ig['isFunction'](_0x3512ff)&&_0x3512ff();

}['bind'](this,_0x351591)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.canon')['requires']('impact.entity')['defines'](function(){
NEXT_BUBBLE_OFFSET={
'x':0x32,'y':0x28
};
EntityCanon=ig['Entity']['extend']({
'_image':new ig['Image']('media/graphics/game/game/canon.png'),'init':function(_0x5499f9,_0x38be72,_0x5025d1){
this['parent'](_0x5499f9,_0x38be72,_0x5025d1);
this['parentEntity']=_0x5025d1['parentEntity'];
this['setupAnimationSheet'](this['_image']);
this['_gamePointer']=ig['getPointer']();

},'initBubbles':function(){
this['_tileMapEntity']=this['parentEntity']['_tileMapEntity'];
this['generateNextBubble']();
this['loadNextBubble']();

},'updatePositionChange':function(){
this['_centerPoint']=this['getCenterPoint']();
this['nextBubble']&&(this['nextBubble']['pos']={
'x':this['pos']['x']+0.5*(this['size']['x']-this['nextBubble']['size']['y']),'y':this['pos']['y']+0.5*(this['size']['y']-this['nextBubble']['size']['y'])
},this['nextBubble']['_canonOffset']=this['_canonOffset'],ig['anchorTogetherWithCurrentPos'](this['nextBubble'],this));
this['currentBubble']&&(this['currentBubble']['pos']={
'x':this['pos']['x']+0.5*(this['size']['x']-this['currentBubble']['size']['y']),'y':this['pos']['y']+0.5*(this['size']['y']-this['currentBubble']['size']['y'])
},this['currentBubble']['_canonOffset']=this['_canonOffset'],ig['anchorTogetherWithCurrentPos'](this['currentBubble'],this));

},'update':function(){
this['updatePositionChange']();
this['_pointerPos']={
'x':this['_gamePointer']['pos']['x'],'y':this['_gamePointer']['pos']['y']
};
this['handleRoration']();
this['handleShoot']();
this['parent']();

},'handleRoration':function(_0x4dfb29){
if(!this['parentEntity']['paused']&&!ig['game']['systemPause']&&!this['parentEntity']['isEndGame']&&(void 0x0===_0x4dfb29&&(_0x4dfb29=this['_pointerPos']),!(_0x4dfb29['y']>=this['_centerPoint']['y']))){
this['_direction']=new Vector2(_0x4dfb29['x']-this['_centerPoint']['x'],_0x4dfb29['y']-this['_centerPoint']['y']);
_0x4dfb29=this['_direction']['angleTo'](new Vector2(-0x1,0x0))-Math['PI']/0x2;
var _0x1ba577=new Vector2(this['parentEntity']['_deadLine']['pos']['x']-this['_centerPoint']['x'],this['parentEntity']['_deadLine']['pos']['y']-this['_centerPoint']['y']),_0x43d382=new Vector2(this['parentEntity']['_deadLine']['pos']['x']+this['parentEntity']['_deadLine']['size']['x']-this['_centerPoint']['x'],this['parentEntity']['_deadLine']['pos']['y']+this['parentEntity']['_deadLine']['size']['y']-this['_centerPoint']['y']),_0x19acc3=_0x1ba577['angleTo'](new Vector2(-0x1,0x0))-Math['PI']/0x2,_0x242084=_0x43d382['angleTo'](new Vector2(-0x1,0x0))-Math['PI']/0x2;
0x0>_0x4dfb29&&_0x4dfb29<_0x19acc3?(_0x4dfb29=_0x19acc3,this['_direction']=_0x1ba577):0x0<_0x4dfb29&&_0x4dfb29>_0x242084&&(_0x4dfb29=_0x242084,this['_direction']=_0x43d382);
this['currentAnim']['angle']=_0x4dfb29;

}
},'handleShoot':function(){
!this['parentEntity']['paused']&&!ig['game']['systemPause']&&(this['_gamePointer']['hoveringItem']||this['_gamePointer']['isReleased']&&this['shoot']());

},'generateNextBubble':function(){
if(!this['nextBubble']){
if(!this['parentEntity'])throw'parentEntity\x20not\x20defined';
var _0x4b654a=[],_0x4b654a=BUBBLE_TYPE['NONE'];
if(this['_tileMapEntity']){
_0x4b654a=this['_tileMapEntity']['getVisibleBubbleType'](!0x0);
_0x4b654a=_0x4b654a['filter'](function(_0x3026b4,_0x2db710){
return _0x2db710!=_0x3026b4;

}['bind'](this,this['lastBubbleType']));
0x0>=_0x4b654a['length']&&(_0x4b654a=this['_tileMapEntity']['baseBubbleTypeArr']);
var _0x44dd5b=ig['common']['random'](0x0,_0x4b654a['length']-0x1),_0x4b654a=_0x4b654a[_0x44dd5b];

}0x0<this['_rainBowLeft']&&(_0x4b654a=BUBBLE_TYPE['RAINBOW'],this['_rainBowLeft']-=0x1);
this['nextBubble']=this['parentEntity']['spawnEntity'](EntityBubble,-0x3e8,-0x3e8,{
'zIndex':this['zIndex']+0xa,'type':ig['Entity']['TYPE']['NONE'],'bubbleType':_0x4b654a
});
this['lastBubbleType']=_0x4b654a;
this['nextBubble']['_bubbleOffset']={
'x':NEXT_BUBBLE_OFFSET['x'],'y':NEXT_BUBBLE_OFFSET['y']
};
this['nextBubble']['pos']={
'x':this['pos']['x']+0.5*(this['size']['x']-this['nextBubble']['size']['y']),'y':this['pos']['y']+0.5*(this['size']['y']-this['nextBubble']['size']['y'])
};
ig['anchorTogetherWithCurrentPos'](this['nextBubble'],this);
this['nextBubble']['currentAnim']['useAnimationScaling']=!0x0;
this['nextBubble']['currentAnim']['scale']={
'x':0.5,'y':0.5
};

}
},'loadNextBubble':function(){
this['nextBubble']&&this['nextBubble']['tween']({
'currentAnim':{
'scale':{
'x':0x1,'y':0x1
}
},'_bubbleOffset':{
'x':0x0,'y':0x0
}
},_GAME_SETTINGS['BUBBLE_SWAP_TIME'],{
'onComplete':function(){
this['nextBubble']['_bubbleOffset']={
'x':0x0,'y':0x0
};
this['nextBubble']['currentAnim']['scale']={
'x':0x1,'y':0x1
};
this['nextBubble']['currentAnim']['useAnimationScaling']=!0x1;
this['currentBubble']=this['nextBubble'];
this['nextBubble']=null;
this['generateNextBubble']();

}['bind'](this)
})['start']();

},'shoot':function(){
this['canShoot']&&this['currentBubble']&&!this['parentEntity']['isEndGame']&&(this['parentEntity']['switchState'](GAME_AREA_STATE['SHOOT']),this['currentBubble']['_bubbleOffset']={
'x':0x0,'y':0x0
},ig['anchorTogetherWithCurrentPos'](this['currentBubble'],this),this['currentBubble']['_isCanonBubble']=!0x0,this['currentBubble']['showed']=!0x0,this['currentBubble']['vel']=this['_direction']['norm']()['mul'](_GAME_SETTINGS['BUBBLE_SPEED']),this['currentBubble']['type']=ig['Entity']['TYPE']['FLYING_BUBBLE'],ig['game']['debug']=this['currentBubble'],this['currentBubble']=null,this['loadNextBubble']());

},'pwRainbowActive':function(){
this['_rainBowLeft']=_GAME_SETTINGS['PW_RAINBOW_BUBBLES']-0x2;
this['currentBubble']['initBubble']({
'bubbleType':BUBBLE_TYPE['RAINBOW']
});
this['nextBubble']['initBubble']({
'bubbleType':BUBBLE_TYPE['RAINBOW']
});
this['nextBubble']['currentAnim']['useAnimationScaling']=!0x0;
this['nextBubble']['currentAnim']['scale']={
'x':0.5,'y':0.5
};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.thunder')['defines'](function(){
VectorLightning=function(_0x32601a,_0x40b26b,_0x599775,_0x2d73f7){
this['X']=_0x32601a;
this['Y']=_0x40b26b;
this['X1']=_0x599775;
this['Y1']=_0x2d73f7;

};
VectorLightning['prototype']={
'dX':function(){
return this['X1']-this['X'];

},'dY':function(){
return this['Y1']-this['Y'];

},'Normalized':function(){
var _0x467fc4=this['Length']();
return new VectorLightning(this['X'],this['Y'],this['X']+this['dX']()/_0x467fc4,this['Y']+this['dY']()/_0x467fc4);

},'Length':function(){
return Math['sqrt'](Math['pow'](this['dX'](),0x2)+Math['pow'](this['dY'](),0x2));

},'Multiply':function(_0x1c1d10){
return new VectorLightning(this['X'],this['Y'],this['X']+this['dX']()*_0x1c1d10,this['Y']+this['dY']()*_0x1c1d10);

},'Clone':function(){
return new VectorLightning(this['x'],this['y'],this['X1'],this['Y1']);

}
};
Lightning=function(){
this['config']={
'Threshold':0x1,'Segments':0x28,'GlowColor':'yellow','GlowWidth':0x14,'GlowBlur':0x28,'GlowAlpha':0x1e,'Color':'white','Width':0x5,'Blur':0x1e,'BlurColor':'black','Alpha':0x1
};

};
Lightning['prototype']={
'Cast':function(_0x411f51,_0x424c62,_0x2df946){
_0x411f51['save']();
if(_0x424c62&&_0x2df946){
var _0x5bac51=new VectorLightning(_0x424c62['X1'],_0x424c62['Y1'],_0x2df946['X1'],_0x2df946['Y1']);
if(!(this['config']['Threshold']&&_0x5bac51['Length']()>_0x411f51['canvas']['width']*this['config']['Threshold'])){
for(var _0x6ea191=_0x5bac51['Length'](),_0x4ffb23=_0x424c62,_0xf036fa=_0x6ea191/_0x411f51['canvas']['width'],_0x22ee25=Math['floor'](this['config']['Segments']*_0xf036fa),_0x6ea191=_0x6ea191/_0x22ee25,_0x262c9a=0x1;
_0x262c9a<=_0x22ee25;
_0x262c9a++){
var _0x5b6d33=_0x5bac51['Multiply'](0x1/_0x22ee25*_0x262c9a);
_0x262c9a!=_0x22ee25&&(_0x5b6d33['Y1']+=0.5*_0x6ea191*Math['random']()*(0.5>Math['random']()?-0x1:0x1),_0x5b6d33['X1']+=0.5*_0x6ea191*Math['random']()*(0.5>Math['random']()?-0x1:0x1));
_0x4ffb23=new VectorLightning(_0x4ffb23['X1'],_0x4ffb23['Y1'],_0x5b6d33['X1'],_0x5b6d33['Y1']);
this['Line'](_0x411f51,_0x4ffb23,{
'Color':this['config']['GlowColor'],'With':this['config']['GlowWidth']*_0xf036fa,'Blur':this['config']['GlowBlur']*_0xf036fa,'BlurColor':this['config']['GlowColor'],'Alpha':this['Random'](this['config']['GlowAlpha'],0x2*this['config']['GlowAlpha'])/0x64
});
this['Line'](_0x411f51,_0x4ffb23,{
'Color':this['config']['Color'],'With':this['config']['Width'],'Blur':this['config']['Blur'],'BlurColor':this['config']['BlurColor'],'Alpha':this['config']['Alpha']
});

}this['Circle'](_0x411f51,_0x2df946,_0xf036fa);
this['Circle'](_0x411f51,_0x424c62,_0xf036fa);
_0x411f51['restore']();

}
}
},'Circle':function(_0x4adf63,_0x909df6,_0xcb26d3){
_0x4adf63['beginPath']();
_0x4adf63['arc'](_0x909df6['X1']+0xa*Math['random']()*_0xcb26d3,_0x909df6['Y1']+0xa*Math['random']()*_0xcb26d3,0x5,0x0,0x2*Math['PI'],!0x1);
_0x4adf63['fillStyle']='white';
_0x4adf63['shadowBlur']=0x64;
_0x4adf63['shadowColor']='#2319FF';
_0x4adf63['fill']();

},'Line':function(_0x394d71,_0x13a6d7,_0x1e0d42){
_0x394d71['beginPath']();
_0x394d71['strokeStyle']=_0x1e0d42['Color'];
_0x394d71['lineWidth']=_0x1e0d42['With'];
_0x394d71['moveTo'](_0x13a6d7['X'],_0x13a6d7['Y']);
_0x394d71['lineTo'](_0x13a6d7['X1'],_0x13a6d7['Y1']);
_0x394d71['globalAlpha']=_0x1e0d42['Alpha'];
_0x394d71['shadowBlur']=_0x1e0d42['Blur'];
_0x394d71['shadowColor']=_0x1e0d42['BlurColor'];
_0x394d71['stroke']();

},'Random':function(_0x12f2a1,_0x1f0833){
return Math['floor'](Math['random']()*(_0x1f0833-_0x12f2a1))+_0x12f2a1;

}
};

});
ig['baked']=!0x0;
ig['module']('game.entities.game.bubble')['requires']('impact.entity','plugins.thunder')['defines'](function(){
SHEET_SETTINGS={
'row':0x2,'col':0x3
};
SOUND_FRAME=0x3;
BUBBLE_TYPE={
'NONE':-0x1,'IMMORTAL':0x0,'NORMAL_1':0x1,'NORMAL_2':0x2,'NORMAL_3':0x3,'NORMAL_4':0x4,'NORMAL_5':0x5,'NORMAL_6':0x6,'NORMAL_7':0x7,'NORMAL_8':0x8,'RAINBOW':0x9,'NEXT_LEVEL':0x63,'PW_RADIUS':0x64,'PW_ROW':0x65,'PW_TIME':0x66,'PW_RAINBOW':0x67
};
EntityBubble=ig['Entity']['extend']({
'gravityFactor':0x0,'maxVel':{
'x':0x1388,'y':0x1388
},'type':ig['Entity']['TYPE']['BUBBLE'],'checkAgainst':ig['Entity']['TYPE']['FLYING_BUBBLE'],'_imageArr':{
'ID_0':new ig['Image']('media/graphics/game/game/bubble/immortal.png'),'ID_1':new ig['Image']('media/graphics/game/game/bubble/bb1.png'),'ID_2':new ig['Image']('media/graphics/game/game/bubble/bb2.png'),'ID_3':new ig['Image']('media/graphics/game/game/bubble/bb3.png'),'ID_4':new ig['Image']('media/graphics/game/game/bubble/bb4.png'),'ID_5':new ig['Image']('media/graphics/game/game/bubble/bb5.png'),'ID_6':new ig['Image']('media/graphics/game/game/bubble/bb6.png'),'ID_7':new ig['Image']('media/graphics/game/game/bubble/bb7.png'),'ID_8':new ig['Image']('media/graphics/game/game/bubble/bb8.png'),'ID_9':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png'),'ID_99':new ig['Image']('media/graphics/game/game/bubble/next-level.png'),'ID_100':new ig['Image']('media/graphics/game/game/bubble/pw-radius.png'),'ID_101':new ig['Image']('media/graphics/game/game/bubble/pw-row.png'),'ID_102':new ig['Image']('media/graphics/game/game/bubble/pw-time.png'),'ID_103':new ig['Image']('media/graphics/game/game/bubble/pw-rainbow.png')
},'_image':null,'init':function(_0x27b52a,_0x8e3550,_0x20a153){
this['parent'](_0x27b52a,_0x8e3550,_0x20a153);
this['_imageArr']=ig['game']['currentBubbleSet'];
this['initBubble'](_0x20a153);

},'initBubble':function(_0x3fb4b8){
this['bubbleType']=_0x3fb4b8['bubbleType'];
switch(this['bubbleType']){
case BUBBLE_TYPE['NONE']:break;
case BUBBLE_TYPE['NEXT_LEVEL']:case BUBBLE_TYPE['PW_RADIUS']:case BUBBLE_TYPE['PW_ROW']:case BUBBLE_TYPE['PW_TIME']:case BUBBLE_TYPE['PW_RAINBOW']:case BUBBLE_TYPE['IMMORTAL']:break;
case BUBBLE_TYPE['NORMAL_1']:case BUBBLE_TYPE['NORMAL_2']:case BUBBLE_TYPE['NORMAL_3']:case BUBBLE_TYPE['NORMAL_4']:case BUBBLE_TYPE['NORMAL_5']:case BUBBLE_TYPE['NORMAL_6']:case BUBBLE_TYPE['NORMAL_7']:case BUBBLE_TYPE['NORMAL_8']:case BUBBLE_TYPE['RAINBOW']:break;
default:this['bubbleType']=ig['common']['random'](BUBBLE_TYPE['NORMAL_1'],BUBBLE_TYPE['NORMAL_8']);

}this['_image']=this['_imageArr']['ID_'+this['bubbleType']];
this['setupAnimationSheet'](this['_image'],SHEET_SETTINGS['col'],SHEET_SETTINGS['row']);
this['addAnim']('idle',0x1,[0x0],!0x0);
this['addAnim']('pop',0.025,[0x0,0x1,0x2,0x3,0x4],!0x0);
this['currentAnim']=this['anims']['idle'];

},'updateScoreTextPosition':function(){
if(this['_scoreText']){
var _0x44c504=this['getCenterPoint']();
this['_scoreText']['pos']['x']=_0x44c504['x']+this['_scoreText']['flyOffset']['x'];
this['_scoreText']['pos']['y']=_0x44c504['y']+this['_scoreText']['flyOffset']['y'];

}
},'updateParentPosition':function(_0x2f8a6e){
this['pos']['x']=_0x2f8a6e['x']-0.5*this['size']['x'];
this['pos']['y']=_0x2f8a6e['y']-0.5*this['size']['y'];
this['updateScoreTextPosition']();

},'updateBubbleOffset':function(){
!this['parentEntity']['paused']&&!ig['game']['systemPause']&&(this['_bubbleOffset']['x']+=this['vel']['x']*ig['system']['tick'],this['_bubbleOffset']['y']+=this['vel']['y']*ig['system']['tick']);

},'updateAnimation':function(){
this['currentAnim']['loopCount']&&this['_poping']&&(this['_alreadyPoped']=!0x0,'function'==typeof this['_popCallback']&&this['_popCallback'](),!this['drawBlastFlag']&&!this['drawBlastRowFlag']&&this['kill']());

},'update':function(){
this['updateAnimation']();
this['updateBubbleOffset']();
this['parent']();
this['updateScoreTextPosition']();

},'pop':function(_0x5817a6){
this['bubbleType']==BUBBLE_TYPE['PW_RADIUS']&&this['drawBlastRadius']();
this['bubbleType']==BUBBLE_TYPE['PW_ROW']&&this['drawBlastRow']();
this['type']=ig['Entity']['TYPE']['NONE'];
this['currentAnim']=this['anims']['pop']['rewind']();
this['_popCallback']=_0x5817a6;
this['_poping']=!0x0;
switch(this['bubbleType']){
case BUBBLE_TYPE['NEXT_LEVEL']:ig['soundHandler']['sfxPlayer']['play']('nextLevel');
break;
case BUBBLE_TYPE['PW_RADIUS']:ig['soundHandler']['sfxPlayer']['play']('boom');
break;
case BUBBLE_TYPE['PW_ROW']:ig['soundHandler']['sfxPlayer']['play']('pwRow');
break;
case BUBBLE_TYPE['PW_RAINBOW']:case BUBBLE_TYPE['PW_TIME']:ig['soundHandler']['sfxPlayer']['play']('pwRainbow');
break;
default:ig['soundHandler']['sfxPlayer']['play']('bubblePop');

}
},'fallingPop':function(){
this['type']=ig['Entity']['TYPE']['NONE'];
var _0x2d0f27=this['currentAnim']['scale'];
this['currentAnim']=this['anims']['pop']['rewind']();
this['currentAnim']['useAnimationScaling']=!0x0;
this['currentAnim']['scale']=_0x2d0f27;
this['_poping']=!0x0;

},'drop':function(){
this['_bubbleOffset']={
'x':0x0,'y':0x0
};
ig['anchorTogetherWithCurrentPos'](this,this['parentEntity']['_canon']);
this['type']=ig['Entity']['TYPE']['FALLING_BUBBLE'];
this['falling']=this['currentAnim']['useAnimationScaling']=!0x0;
this['tween']({
'currentAnim':{
'scale':{
'x':0.5,'y':0.5
}
}
},_GAME_SETTINGS['BUBBLE_DROP_ANIMATION_TIME'],{
'onComplete':function(){
this['vel']={
'x':ig['common']['random'](-0x32,0x32),'y':0x1f4
};

}['bind'](this)
})['start']();

},'spawnScore':function(_0x2abfd2){
var _0x176853=0x1f4<=_0x2abfd2;
this['_scoreText']=this['parentEntity']['spawnEntity'](EntityBubbleScore,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['COUNT_DOWN'],'text':_0x2abfd2,'fontSize':_0x176853?0x1a:0x16,'fontWeight':_0x176853?'bold':'normal','fontColor':_0x176853?'rgb(255,\x20255,\x200)':'rgb(255,\x20255,\x20255)'
});
this['updateScoreTextPosition']();
ig['anchorTogetherWithCurrentPos'](this['_scoreText'],this['parentEntity']['_canon']);
this['parentEntity']['onGainScore'](_0x2abfd2);
ig['game']['sortEntitiesDeferred']();

},'check':function(_0x23310b){
if(this['type']==ig['Entity']['TYPE']['BUBBLE']&&ig['common']['distanceTwoPoint'](_0x23310b['pos'],this['pos'])<=_GAME_SETTINGS['BUBBLE_SIZE'])this['parentEntity']['onBubbleHitted'](_0x23310b);

},'drawBlastRadius':function(){
this['drawBlastFlag']=!0x0;
this['drawBlastRadiusMultiply']=0x1;
this['zIndex']+=0xa;
this['tween']({
'drawBlastRadiusMultiply':0x2
},0.2,{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'drawBlastRow':function(){
this['drawBlastRowFlag']=!0x0;
this['drawBlastRowMultiply']=0x1;
this['lightning']=new Lightning();
this['zIndex']+=0xa;
this['tween']({
'drawBlastRowMultiply':0x2*_GAME_SETTINGS['TILE_MAP_MAX_COL']
},0.5*_GAME_SETTINGS['POP_DELAY']*_GAME_SETTINGS['TILE_MAP_MAX_COL'],{
'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'invisible':!0x1,'draw':function(){
if(!this['invisible']){
this['parent']();
var _0x26cec9=ig['system']['context'];
_0x26cec9['save']();
this['highlight']&&(_0x26cec9['fillStyle']='rgba(255,255,255,\x200.5)',_0x26cec9['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']));
this['drawBlastFlag']&&(_0x26cec9['fillStyle']='rgba(200,200,0,\x200.5)',_0x26cec9['lineWidth']=0x14,_0x26cec9['strokeStyle']='rgba(255,255,0,\x200.75)',_0x26cec9['beginPath'](),_0x26cec9['ellipse'](this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y'],this['size']['x']*this['drawBlastRadiusMultiply'],this['size']['y']*this['drawBlastRadiusMultiply'],0x0,0x0,0x2*Math['PI']),_0x26cec9['closePath'](),_0x26cec9['fill'](),_0x26cec9['stroke']());
if(this['drawBlastRowFlag']){
_0x26cec9['fillStyle']='rgba(255,255,255,\x200.5)';
_0x26cec9['lineWidth']=0xa;
_0x26cec9['strokeStyle']='rgba(255,255,0,\x200.5)';
var _0x2095b8=this['pos']['x']+0.5*this['size']['x']*(0x1-this['drawBlastRowMultiply']),_0x2abf9c=_0x2095b8+this['size']['x']*this['drawBlastRowMultiply'],_0x3cea7b=ig['game']['gameArea']['_blockLeft']['pos']['x']+ig['game']['gameArea']['_blockLeft']['size']['x'],_0x14fb53=ig['game']['gameArea']['_blockRight']['pos']['x'];
_0x2095b8<=_0x3cea7b&&(_0x2095b8=_0x3cea7b);
_0x2abf9c>=_0x14fb53&&(_0x2abf9c=_0x14fb53);
this['lightning']['Cast'](ig['system']['context'],new VectorLightning(0x0,0x0,_0x2095b8,this['pos']['y']+0.5*this['size']['y']),new VectorLightning(0x0,0x0,_0x2abf9c,this['pos']['y']+0.5*this['size']['y']));

}_0x26cec9['restore']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.custom-timer')['defines'](function(){
ig['CustomTimer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x440afc){
this['last']=this['base']=ig['CustomTimer']['time'];
this['target']=_0x440afc||0x0;

},'set':function(_0x23c928){
this['target']=_0x23c928||0x0;
this['base']=ig['CustomTimer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['CustomTimer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x82b0f3=ig['CustomTimer']['time']-this['last'];
this['last']=ig['CustomTimer']['time'];
return this['pausedAt']?0x0:_0x82b0f3;

},'delta':function(){
return(this['pausedAt']||ig['CustomTimer']['time'])-this['base']-this['target'];

},'pause':function(){
this['pausedAt']||(this['pausedAt']=ig['CustomTimer']['time']);

},'unpause':function(){
this['pausedAt']&&(this['base']+=ig['CustomTimer']['time']-this['pausedAt'],this['pausedAt']=0x0);

}
});
ig['CustomTimer']['_last']=0x0;
ig['CustomTimer']['time']=Number['MIN_VALUE'];
ig['CustomTimer']['timeScale']=0x1;
ig['CustomTimer']['maxStep']=0.05;
ig['CustomTimer']['step']=function(){
var _0x126b7c=Date['now']();
ig['CustomTimer']['time']+=Math['min']((_0x126b7c-ig['CustomTimer']['_last'])/0x3e8,ig['CustomTimer']['maxStep'])*ig['CustomTimer']['timeScale'];
ig['CustomTimer']['_last']=_0x126b7c;

};

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial')['requires']('plugins.custom-plugins.entities.entity-controller','game.entities.buttons.button-simple','game.entities.game.ui','game.entities.game.text')['defines'](function(){
EntityTutorial=EntityController['extend']({
'titleText':'UNDEFINED','onCloseCallback':null,'init':function(_0xdf8986,_0x3fd1b7,_0x200386){
this['parent'](_0xdf8986,_0x3fd1b7,_0x200386);
this['titleText']=_STRINGS['Game']['TUTORIAL'];
this['_background']=this['spawnEntity'](EntityPopupBackground,0x0,0x0,{

});
this['_background']['setAnchoredPosition'](0.5*-this['_background']['size']['x'],0.5*-this['_background']['size']['y'],'middle-center');
this['_textTitle']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':this['titleText'],'fontSize':0x50,'fontStyle':_GAME_FONTS['junegull'],'zIndex':this['zIndex']+0x64
});
this['_textTitle']['setAnchoredPosition'](0x0,0.25*-this['_background']['size']['y']-0x2e,'middle-center');
this['_btnHome']=this['spawnEntity'](EntityButtonNext,0x0,0x0,{
'onClickCallback':function(){
ig['enableItemUnderZIndex'](this['zIndex']);
if(ig['isFunction'](this['onCloseCallback']))this['onCloseCallback']();

}['bind'](this)
});
this['_btnHome']['setAnchoredPosition'](0.5*-this['_btnHome']['size']['x'],0.35*this['_background']['size']['y']-0.5*this['_btnHome']['size']['y'],'middle-center');
this['initTutorial'](this['tutorial']);
ig['game']['sortEntitiesDeferred']();
ig['disableItemUnderZIndex'](this['zIndex']);

},'initTutorial':function(_0x228e37){
var _0x36bec1=BUBBLE_TYPE['NEXT_LEVEL'],_0x5dd0aa=_STRINGS['Game']['TUTORIAL_LINE_1'],_0x259537=_STRINGS['Game']['TUTORIAL_NEXT_LEVEL'];
switch(_0x228e37){
case BUBBLE_TYPE['PW_RADIUS']:_0x36bec1=BUBBLE_TYPE['PW_RADIUS'];
_0x259537=_STRINGS['Game']['TUTORIAL_RADIUS'];
break;
case BUBBLE_TYPE['PW_ROW']:_0x36bec1=BUBBLE_TYPE['PW_ROW'];
_0x259537=_STRINGS['Game']['TUTORIAL_ROW'];
break;
case BUBBLE_TYPE['PW_TIME']:_0x36bec1=BUBBLE_TYPE['PW_TIME'];
_0x259537=_STRINGS['Game']['TUTORIAL_TIME'];
break;
case BUBBLE_TYPE['PW_RAINBOW']:_0x36bec1=BUBBLE_TYPE['PW_RAINBOW'];
_0x259537=_STRINGS['Game']['TUTORIAL_RAINBOW'];
break;
case 0x409:_0x36bec1=BUBBLE_TYPE['PW_RAINBOW'];
_0x5dd0aa=_STRINGS['Game']['TUTORIAL_LINE_1_RAINBOW_2'];
_0x259537=_STRINGS['Game']['TUTORIAL_RAINBOW_2'];
break;
default:_0x36bec1=BUBBLE_TYPE['NEXT_LEVEL'],_0x259537=_STRINGS['Game']['TUTORIAL_NEXT_LEVEL'];

}this['_bubbleTutotial']=this['spawnEntity'](EntityBubble,0x0,0x0,{
'zIndex':this['zIndex']+0x64,'bubbleType':_0x36bec1
});
this['_bubbleTutotial']['setAnchoredPosition'](0x0-0.5*this['_bubbleTutotial']['size']['x'],-0x32-0.5*this['_bubbleTutotial']['size']['y'],'middle-center');
this['_textTutotial']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_0x5dd0aa,'fontSize':0x1d,'fontStyle':_GAME_FONTS['gothamRoundedBold'],'zIndex':this['zIndex']+0x64
});
this['_textTutotial']['setAnchoredPosition'](0x0,0x14,'middle-center');
this['_textTutotialLine2']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_0x259537,'fontSize':0x1d,'fontStyle':_GAME_FONTS['gothamRoundedBold'],'zIndex':this['zIndex']+0x64
});
this['_textTutotialLine2']['setAnchoredPosition'](0x0,0x3c,'middle-center');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.game.game-area')['requires']('impact.entity','game.entities.game.game-area-tile-map','game.entities.game.canon','game.entities.game.bubble','game.entities.game.text','game.entities.game.custom-timer','game.entities.controllers.tutorial')['defines'](function(){
EntityDeadLine=ig['Entity']['extend']({
'size':{
'x':0x2d0,'y':0xa
},'checkAgainst':ig['Entity']['TYPE']['BUBBLE'],'image':new ig['Image']('media/graphics/game/game/warning-line.png'),'init':function(_0x14d10d,_0x2e9764,_0x4b02f9){
this['parent'](_0x14d10d,_0x2e9764,_0x4b02f9);
this['_timer']=new ig['Timer']();
this['size']['y']=this['image']['height'];

},'check':function(_0x5417d7){
_0x5417d7['pos']['y']+0.5*_GAME_SETTINGS['BUBBLE_SIZE']>=this['pos']['y']&&'function'==typeof this['onDeadLineHitted']&&(this['checkAgainst']=ig['Entity']['TYPE']['NONE'],this['onDeadLineHitted']());

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x5ba72e=ig['system']['context'];
_0x5ba72e['save']();
var _0x50f3b8=0.5+0.5*Math['cos'](0x4*this['_timer']['delta']());
this['_flashing']||(_0x50f3b8=0x1);
_0x5ba72e['globalAlpha']=_0x50f3b8;
ig['responsive']['drawScaledImage'](this['image'],this['pos']['x'],this['pos']['y'],this['size']['x']/this['image']['width'],this['size']['y']/this['image']['height']);
_0x5ba72e['restore']();

}
}
});
EntityDeadLineAlert=ig['Entity']['extend']({
'_image_button':new ig['Image']('media/graphics/game/game/alert.png'),'init':function(_0x28b112,_0x115f75,_0x50db76){
this['parent'](_0x28b112,_0x115f75,_0x50db76);
this['setupAnimationSheet'](this['_image_button']);
this['_timer']=new ig['Timer']();

},'draw':function(){
if(this['visible']){
var _0x1e09ca=0.5+0.5*Math['cos'](0x4*this['_timer']['delta']());
this['_flashing']||(_0x1e09ca=0x1);
this['currentAnim']['alpha']=_0x1e09ca;
this['parent']();

}
}
});
EntityFloor=ig['Entity']['extend']({
'size':{
'x':0x2d0,'y':0xa
},'checkAgainst':ig['Entity']['TYPE']['FALLING_BUBBLE'],'visible':!0x1,'init':function(_0x3ded69,_0x6f3cb6,_0x2ae175){
this['parent'](_0x3ded69,_0x6f3cb6,_0x2ae175);

},'check':function(_0x10f70d){
_0x10f70d['vel']['y']*=-0.25;
_0x10f70d['fallingPop']();

},'draw':function(){
if(this['visible']){
this['parent']();
var _0x2442d4=ig['system']['context'];
_0x2442d4['save']();
_0x2442d4['fillStyle']='rgb(0,255,0)';
_0x2442d4['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
_0x2442d4['restore']();

}
}
});
BLOCK_DIRECTION={
'UNDIFINED':-0x1,'LEFT':0x0,'RIGHT':0x1
};
EntityBlock=ig['Entity']['extend']({
'size':{
'x':0x6,'y':0x2d0
},'checkAgainst':ig['Entity']['TYPE']['FLYING_BUBBLE']|ig['Entity']['TYPE']['FALLING_BUBBLE'],'blockVelDirection':{
'x':-0x1,'y':0x1
},'block_direction':BLOCK_DIRECTION['UNDIFINED'],'init':function(_0x2de4c0,_0x14373a,_0x1d7574){
this['parent'](_0x2de4c0,_0x14373a,_0x1d7574);

},'update':function(){
this['size']['y']=ig['responsive']['height'];
this['parent']();

},'check':function(_0x256658){
if(!(0x0==_0x256658['vel']['x']&&0x0==_0x256658['vel']['y']))if(_0x256658['_isCanonBubble']&&_0x256658['lastBounceID']==this['id'])cd('Error\x20bounce\x20of\x20canon\x20Shoot!');
else{
var _0x29f5e6,_0x1ebd07;
switch(this['block_direction']){
case BLOCK_DIRECTION['LEFT']:_0x29f5e6=this['pos']['x']+this['size']['x'];
_0x1ebd07=_0x256658['pos']['x'];
break;
case BLOCK_DIRECTION['RIGHT']:_0x29f5e6=this['pos']['x'];
_0x1ebd07=_0x256658['pos']['x']+_0x256658['size']['x'];
break;
default:throw'Not\x20defined';

}_0x29f5e6=_0x1ebd07-_0x29f5e6;
_0x256658['pos']['x']-=_0x29f5e6;
0x0!=_0x256658['vel']['x']&&!_0x256658['falling']&&(_0x256658['pos']['y']+=_0x29f5e6/_0x256658['vel']['x']*_0x256658['vel']['y']);
_0x256658['vel']={
'x':_0x256658['vel']['x']*this['blockVelDirection']['x'],'y':_0x256658['vel']['y']*this['blockVelDirection']['y']
};
_0x256658['lastBounceID']=this['id'];

}
},'draw':function(){
this['parent']();
var _0x252710=ig['system']['context'];
_0x252710['save']();
_0x252710['fillStyle']='rgb(255,255,255,0.75)';
_0x252710['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
_0x252710['restore']();

}
});
EntityTimer=ig['Entity']['extend']({
'size':{
'x':0x2d0,'y':0xc
},'percent':0x1,'percentLeftStart':0x1,'color':{
'r':0x0,'g':0xff,'b':0x0
},'colorLeft':{
'r':0xff,'g':0x0,'b':0x0
},'preload':{
'foreground':new ig['Image']('media/graphics/game/game/timer-foreground.png'),'background':new ig['Image']('media/graphics/game/game/timer-background.png'),'clear':new ig['Image']('media/graphics/game/game/timer-foreground-clear.png')
},'init':function(_0x4eb8f0,_0x9c5ef9,_0x3e6f2e){
this['parent'](_0x4eb8f0,_0x9c5ef9,_0x3e6f2e);
this['size']['y']=0xc;

},'draw':function(){
this['parent']();
var _0x9998b7=ig['system']['context'];
_0x9998b7['save']();
ig['responsive']['drawScaledImage'](this['preload']['background'],this['pos']['x'],this['pos']['y'],this['size']['x']/this['preload']['background']['width'],this['size']['y']/this['preload']['background']['height']);
ig['responsive']['drawScaledImage'](this['preload']['foreground'],this['pos']['x'],this['pos']['y'],this['size']['x']*(0x1-this['percentLeftStart'])/this['preload']['foreground']['width'],this['size']['y']/this['preload']['foreground']['height']);
this['isSlowdown']&&(_0x9998b7['globalAlpha']=this['alpha'],_0x9998b7['textAlign']='center',_0x9998b7['textBaseline']='middle',_0x9998b7['font']='24px\x20'+_GAME_FONTS['gothamRoundedBold'],_0x9998b7['fillStyle']='rgb(100,100,255)',_0x9998b7['fillText'](_STRINGS['Game']['SLOWING'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']-0x5));
this['_fillTimeLeft']||(this['percentLeftStart']=this['percent']);
_0x9998b7['restore']();

},'fillTimeLeft':function(_0xaef369){
this['_fillTimeLeft']=!0x0;
this['tween']({
'percentLeftStart':0x1
},_GAME_SETTINGS['NEXT_LEVEL_BONUS_TIME_PROCESS_TIME'],{
'onComplete':function(){
ig['isFunction'](_0xaef369)&&_0xaef369();

}['bind'](this)
})['start']();

},'resetBar':function(_0x11f5e9){
this['tween']({
'percent':0x1
},_GAME_SETTINGS['RESET_LEVEL_TIME'],{
'onComplete':function(){
this['percent']=0x1;
ig['isFunction'](_0x11f5e9)&&_0x11f5e9();

}['bind'](this)
})['start']();

},'fillBar':function(_0x205ad2){
this['tween']({
'percent':0x0
},_GAME_SETTINGS['INIT_LEVEL_TIME'],{
'onComplete':function(){
ig['isFunction'](_0x205ad2)&&_0x205ad2();

}['bind'](this)
})['start']();

}
});
GAME_AREA_STATE={
'NOT_READY':-0x1,'SETUP':0x0,'STARTING':0x1,'WAIT_INPUT':0x2,'SHOOT':0x3,'ON_BUBBLE_STICKED':0x4,'NEXT_LEVEL':0x5,'COUND_DOWN':0x6,'GAME_OVER':0x7,'END':0x8,'NEXT_LEVEL_TRANSITION':0x9,'INIT_LEVEL_TRANSITION':0xa,'TUTORIAL':0xb,'LEVEL_INFO':0xc
};
GAME_AREA_ZINDEX={
'TILE_MAP':0x64,'BLOCK':0x64,'CANON':0xc8,'COUNT_DOWN':0x12c
};
EntityGameArea=EntityController['extend']({
'size':{
'x':0x2d0,'y':0x3c0
},'_state':GAME_AREA_STATE['NOT_READY'],'levelData':[],'init':function(_0x161a3a,_0x270b4b,_0x78928b){
this['parent'](_0x161a3a,_0x270b4b,_0x78928b);
if(_0x78928b['levelData'])this['levelData']=_0x78928b['levelData'];
else throw'No\x20Data';
this['_blockLeft']=this['spawnEntity'](EntityBlock,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK'],'block_direction':BLOCK_DIRECTION['LEFT']
});
this['_blockRight']=this['spawnEntity'](EntityBlock,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK'],'block_direction':BLOCK_DIRECTION['RIGHT']
});
this['_deadLine']=this['spawnEntity'](EntityDeadLine,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK'],'onDeadLineHitted':this['onDeadLineHitted']['bind'](this)
});
this['_deadLineAlert']=this['spawnEntity'](EntityDeadLineAlert,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK']+0x1
});
this['_floor']=this['spawnEntity'](EntityFloor,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK'],'onDeadLineHitted':this['onDeadLineHitted']['bind'](this)
});
this['_timerEntity']=this['spawnEntity'](EntityTimer,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK']
});
this['_timerSlowEntity']=this['spawnEntity'](EntityBubble,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['BLOCK'],'bubbleType':BUBBLE_TYPE['PW_TIME'],'invisible':!0x0,'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['NONE']
});
this['_canon']=this['spawnEntity'](EntityCanon,-0x3e7,-0x3e7,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['CANON']
});
this['_tileMapEntity']=this['spawnEntity'](EntityGameAreaTileMap,-0x1388,-0x1388,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['TILE_MAP']
});

},'ready':function(){
this['switchState'](GAME_AREA_STATE['SETUP']);

},'pause':function(){
this['_timer']&&this['_timer']['pause']();
this['paused']=!0x0;
ig['pauseAllTweens']();

},'resume':function(){
this['_timer']&&this['_timer']['unpause']();
this['paused']=!0x1;
ig['resumeAllTweens']();

},'switchState':function(_0x2e1d96,_0x5e8cdc){
if(this['_state']!=_0x2e1d96){
switch(this['_state']){
case GAME_AREA_STATE['NEXT_LEVEL']:if(_0x2e1d96!=GAME_AREA_STATE['NEXT_LEVEL_TRANSITION'])return;
break;
case GAME_AREA_STATE['NEXT_LEVEL_TRANSITION']:case GAME_AREA_STATE['GAME_OVER']:if(_0x2e1d96!=GAME_AREA_STATE['END'])return;

}this['_previousState']=this['_state'];
this['_state']=_0x2e1d96;
switch(_0x2e1d96){
case GAME_AREA_STATE['SETUP']:cdebug['info']('GAME_AREA_STATE.SETUP');
this['_tileMap']=this['_tileMapEntity']['_tileMap'];
this['_tileMapEntity']['spawnBubbles'](this);
this['_canon']['initBubbles']();
this['tutorialArr']=[];
'undefined'!==typeof this['levelData']['tutorial']&&(this['tutorialArr']=this['levelData']['tutorial']);
this['switchState'](GAME_AREA_STATE['INIT_LEVEL_TRANSITION']);
break;
case GAME_AREA_STATE['INIT_LEVEL_TRANSITION']:cdebug['info']('GAME_AREA_STATE.INIT_LEVEL_TRANSITION');
this['updateChildAnchor']();
this['_timerEntity']['fillBar']();
this['_tileMapEntity']['moveToStartPos'](function(){
this['switchState'](GAME_AREA_STATE['TUTORIAL']);

}['bind'](this));
this['_canon']['tween']({
'_canonOffset':{
'x':0x0,'y':0x0
}
},_GAME_SETTINGS['INIT_LEVEL_TIME'],{
'onComplete':function(){
this['_canon']['_canonOffset']={
'x':0x0,'y':0x0
};

}['bind'](this)
})['start']();
break;
case GAME_AREA_STATE['STARTING']:cdebug['info']('GAME_AREA_STATE.STARTING');
this['_tileMapEntity']['tileMoving']=!0x0;
this['_timer']['reset']();
ig['CustomTimer']['timeScale']=0x1;
this['switchState'](GAME_AREA_STATE['WAIT_INPUT']);
break;
case GAME_AREA_STATE['TUTORIAL']:if(this['tutorialArr']['length']){
var _0x1da499=this['tutorialArr']['pop']();
this['_tutorialPopup']=this['spawnEntity'](EntityTutorial,0x0,0x0,{
'zIndex':this['zIndex']+0x3e8,'onCloseCallback':function(){
this['_tutorialPopup']['kill']();
this['_tutorialPopup']=null;
this['switchState'](GAME_AREA_STATE['LEVEL_INFO']);

}['bind'](this),'tutorial':_0x1da499
});
this['_tutorialPopup']['setAnchoredPosition'](0.5*-this['_tutorialPopup']['size']['x'],0.5*-this['_tutorialPopup']['size']['y'],'middle-center');

}else this['switchState'](GAME_AREA_STATE['LEVEL_INFO']);
break;
case GAME_AREA_STATE['LEVEL_INFO']:cdebug['info']('GAME_AREA_STATE.LEVEL_INFO');
if(this['tutorialArr']['length']){
this['switchState'](GAME_AREA_STATE['TUTORIAL']);
break;

}this['spawnText'](_STRINGS['Game']['Level']+'\x20'+this['parentEntity']['currentLevel'],!0x1,function(){
this['switchState'](GAME_AREA_STATE['COUND_DOWN']);

}['bind'](this));
this['tween']({

},0.5*_GAME_SETTINGS['TEXT_HIDE_TIME'],{
'onComplete':function(){
this['_centerText']['doHide'](function(){
this['switchState'](GAME_AREA_STATE['COUND_DOWN']);

}['bind'](this));

}['bind'](this)
})['start']();
break;
case GAME_AREA_STATE['COUND_DOWN']:cdebug['info']('GAME_AREA_STATE.COUND_DOWN');
this['_timer']=new ig['CustomTimer']();
ig['CustomTimer']['timeScale']=1.5;
break;
case GAME_AREA_STATE['WAIT_INPUT']:cdebug['info']('GAME_AREA_STATE.WAIT_INPUT');
this['resetCanon']();
break;
case GAME_AREA_STATE['SHOOT']:cdebug['info']('GAME_AREA_STATE.SHOOT');
this['_canon']['canShoot']=!0x1;
break;
case GAME_AREA_STATE['ON_BUBBLE_STICKED']:cdebug['info']('GAME_AREA_STATE.ON_BUBBLE_STICKED');
ig['isFunction'](_0x5e8cdc)&&_0x5e8cdc();
break;
case GAME_AREA_STATE['NEXT_LEVEL']:cdebug['info']('GAME_AREA_STATE.NEXT_LEVEL');
this['updatePercentage']();
this['updateTimer']();
this['_timer']['pause']();
this['isEndGame']=this['_timerSlowEntity']['invisible']=!0x0;
this['updateDeadline']();
var _0x2b4e44=Math['round'](0xa*Math['round'](_GAME_SETTINGS['NEXT_LEVEL_TIME_BONUS']*(0x1-this['_timerEntity']['percent'])/0xa)),_0x9b26f1=Math['round'](0xa*Math['round'](_GAME_SETTINGS['NEXT_LEVEL_CLEAR_BONUS']*(this['clearPercent']/0x64)/0xa));
this['spawnText'](_STRINGS['Game']['CLEARED'],!0x0,function(){
this['spawnTextCount'](_STRINGS['Game']['TIME_BONUS'],_0x2b4e44);
this['updateTextCount'](0x0,_GAME_SETTINGS['NEXT_LEVEL_BONUS_TIME_PROCESS_TIME']);
this['onGainScore'](_0x2b4e44,_GAME_SETTINGS['NEXT_LEVEL_BONUS_TIME_PROCESS_TIME']);
this['_timerEntity']['fillTimeLeft'](function(){
this['hideTextCount'](function(){
this['spawnTextCount'](_STRINGS['Game']['CLEAR_BONUS'],_0x9b26f1);
this['onGainScore'](_0x9b26f1,_GAME_SETTINGS['NEXT_LEVEL_BONUS_TIME_PROCESS_TIME']);
this['updateTextCount'](0x0,_GAME_SETTINGS['NEXT_LEVEL_BONUS_TIME_PROCESS_TIME']);
this['updatePercentage'](0x0,_GAME_SETTINGS['NEXT_LEVEL_BONUS_TIME_PROCESS_TIME'],function(){
this['hideTextCount'](function(){
this['switchState'](GAME_AREA_STATE['NEXT_LEVEL_TRANSITION']);

}['bind'](this));

}['bind'](this));

}['bind'](this));

}['bind'](this));

}['bind'](this),_GAME_SETTINGS['TEXT_LEVEL_CLEAR_TIME']);
break;
case GAME_AREA_STATE['NEXT_LEVEL_TRANSITION']:cdebug['info']('GAME_AREA_STATE.NEXT_LEVEL_TRANSITION');
this['_tileMapEntity']['dropAllBubbles']();
this['_timerEntity']['resetBar'](function(){

}['bind'](this));
this['hideCanon']();
break;
case GAME_AREA_STATE['GAME_OVER']:cdebug['info']('GAME_AREA_STATE.GAME_OVER');
this['_tileMapEntity']['tileMoving']=!0x1;
this['_timer']['pause']();
this['isEndGame']=this['_timerSlowEntity']['invisible']=!0x0;
this['_tileMapEntity']['dropAllBubbles']();
ig['soundHandler']['sfxPlayer']['play']('gameover');
break;
case GAME_AREA_STATE['END']:cdebug['info']('GAME_AREA_STATE.END');

}
}
},'updateDeadline':function(_0x47d572){
this['isEndGame']?(this['_deadLine']['visible']=!0x1,this['_deadLineAlert']['visible']=!0x1):(_0x47d572=Math['abs'](_0x47d572),_0x47d572<_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['ROWS_TO_DEADLINE_ALERT']?(this['_deadLine']['visible']||this['_deadLine']['_timer']['reset'](),this['_deadLine']['visible']=!0x0,this['_deadLine']['_flashing']=!0x0,_0x47d572<_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['ROWS_TO_DEADLINE_ALERT_STOP_FLASH']&&(this['_deadLine']['_flashing']=!0x1),this['_deadLineAlert']['visible']||this['_deadLineAlert']['_timer']['reset'](),this['_deadLineAlert']['visible']=!0x0,this['_deadLineAlert']['_flashing']=!0x0,_0x47d572<_GAME_SETTINGS['BUBBLE_SIZE']*_GAME_SETTINGS['ROWS_TO_DEADLINE_ALERT_STOP_FLASH']&&(this['_deadLineAlert']['_flashing']=!0x1)):(this['_deadLine']['visible']=!0x1,this['_deadLineAlert']['visible']=!0x1));

},'updateTimer':function(){
this['_timer']&&this['_timerEntity']&&(this['_state']!=GAME_AREA_STATE['TUTORIAL']&&this['_state']!=GAME_AREA_STATE['LEVEL_INFO']&&this['_state']!=GAME_AREA_STATE['COUND_DOWN']&&!this['isEndGame'])&&(this['_timerEntity']['percent']=this['_timer']['delta']()/this['levelData']['time'],this['_timerEntity']['percent']=this['_timerEntity']['percent']['limit'](0x0,0x1),this['timeLeft']=this['levelData']['time']-this['_timer']['delta'](),this['_timerSlowEntity']['invisible']=0x1>ig['CustomTimer']['timeScale']?!0x1:!0x0);

},'updateCountDown':function(_0x171e34,_0x5bfc19){
this['updateCountDownFlag']!=_0x171e34&&(this['updateCountDownFlag']=_0x171e34,ig['soundHandler']['sfxPlayer']['stop']('countEnd'),ig['soundHandler']['sfxPlayer']['stop']('count'),_0x5bfc19?ig['soundHandler']['sfxPlayer']['play']('countEnd'):ig['soundHandler']['sfxPlayer']['play']('count'));
this['_countDownText']?this['_countDownText']['textValue']=_0x171e34:(this['_countDownText']=this['spawnEntity'](EntityTextComplex,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['COUNT_DOWN'],'textValue':_0x171e34,'fontSize':0x64,'fontWeight':'bold'
}),ig['game']['sortEntitiesDeferred']());

},'updateState':function(){
this['_state']!=GAME_AREA_STATE['GAME_OVER']&&this['_state']!=GAME_AREA_STATE['END']&&this['_state']!=GAME_AREA_STATE['NEXT_LEVEL_TRANSITION']&&(this['updatePercentage'](),this['updateTimer']());
switch(this['_state']){
case GAME_AREA_STATE['COUND_DOWN']:Date['now']();
var _0x5b402e=this['_timer']['delta'](),_0x5b402e=Math['floor'](_0x5b402e);
this['updateCountDown'](_GAME_SETTINGS['COUNT_DOWN_TIME']-_0x5b402e);
_0x5b402e>=_GAME_SETTINGS['COUNT_DOWN_TIME']&&(this['switchState'](GAME_AREA_STATE['STARTING']),this['_countDownText']&&(ig['CustomTimer']['timeScale']=0x1,this['updateCountDown'](_STRINGS['Game']['START'],!0x0),this['_countDownText']['doHide'](function(){
this['_countDownText']=null;

}['bind'](this))));
break;
case GAME_AREA_STATE['NEXT_LEVEL_TRANSITION']:this['_tileMapEntity']['isDropAllBubblesKilled']()&&(this['switchState'](GAME_AREA_STATE['END']),this['parentEntity']['loadNextLevel']());
break;
case GAME_AREA_STATE['GAME_OVER']:if(this['_tileMapEntity']['isDropAllBubblesKilled']())this['parentEntity']['onEndGame'](!0x1);

}
},'updateChildAnchor':function(){
var _0x3fbd0f=0.5*this['size']['x'];
this['_blockLeft']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x']-0.5*this['_blockLeft']['size']['x']-_0x3fbd0f-0.5*this['_blockLeft']['size']['x'],this['anchoredPositionY']+0.5*this['size']['y']-0.5*this['_blockLeft']['size']['y'],this['anchorType']);
this['_blockRight']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x']-0.5*this['_blockRight']['size']['x']+_0x3fbd0f+0.5*this['_blockRight']['size']['x'],this['anchoredPositionY']+0.5*this['size']['y']-0.5*this['_blockRight']['size']['y'],this['anchorType']);
this['_floor']['setAnchoredPosition'](0.5*-this['_floor']['size']['x'],0x0*-this['_floor']['size']['y'],'bottom-center');
this['_tileMapEntity']['size']['y']=0x1>ig['responsive']['ratio']?(_GAME_SETTINGS['TILE_MAP_VISIBLE_ROWS']-0x1)*_GAME_SETTINGS['BUBBLE_SIZE']:_GAME_SETTINGS['TILE_MAP_VISIBLE_ROWS']*_GAME_SETTINGS['BUBBLE_SIZE'];
ig['responsive']['ratio']>=IPHONE_X_RATIO?this['_tileMapEntity']['setAnchoredPosition'](0.5*-this['_tileMapEntity']['size']['x'],0x1*-this['_tileMapEntity']['size']['y'],'bottom-center'):this['_tileMapEntity']['setAnchoredPosition'](0.5*-this['_tileMapEntity']['size']['x'],0.5*-this['_tileMapEntity']['size']['y']+0.5*(0x3c0-this['_tileMapEntity']['size']['y']),'middle-center');
this['_deadLine']['setAnchoredPosition'](this['_tileMapEntity']['anchoredPositionX']+0.5*(this['_tileMapEntity']['size']['x']-this['_deadLine']['size']['x']),this['_tileMapEntity']['anchoredPositionY']+0x1*this['_tileMapEntity']['size']['y']+-_GAME_SETTINGS['BUBBLE_SIZE']*(_GAME_SETTINGS['TILE_MAP_VISIBLE_ROWS']-_GAME_SETTINGS['TILE_MAP_DEADLINE_ROWS']),this['_tileMapEntity']['anchorType']);
this['_countDownText']&&this['_countDownText']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x'],this['anchoredPositionY']+0.5*this['size']['y'],this['anchorType']);
this['_timerEntity']['setAnchoredPosition'](0.5*-this['_timerEntity']['size']['x'],0x0,'top-center');
this['_timerSlowEntity']['setAnchoredPosition'](0.5*-this['size']['x']+0xf,0.5*this['size']['y']-0x1*this['_timerSlowEntity']['size']['y']-0xf,'middle-center');
this['_canon']['setAnchoredPosition'](this['_tileMapEntity']['anchoredPositionX']+0.5*this['_tileMapEntity']['size']['x']-0.5*this['_canon']['size']['x'],this['_tileMapEntity']['anchoredPositionY']+0x1*this['_tileMapEntity']['size']['y']-0.75*this['_canon']['size']['y'],this['_tileMapEntity']['anchorType']);
this['_setCanonOffset']||(this['_setCanonOffset']=!0x0,this['_canon']['_canonOffset']={
'x':0x0,'y':this['_canon']['size']['y']+ig['responsive']['height']-(this['_tileMapEntity']['pos']['y']+this['_tileMapEntity']['size']['y'])
});

},'update':function(){
this['updateChildAnchor']();
this['updateState']();
this['parent']();

},'draw':function(){
this['parent']();

},'calculateScore':function(_0x48b61f,_0x5db2e8){
var _0x33b8eb=0x0;
switch(_0x48b61f){
case 0x1:_0x33b8eb=0x5;
break;
case 0x2:_0x33b8eb=0xa;
break;
case 0x3:_0x33b8eb=0x19;
break;
case 0x4:_0x33b8eb=0x32;
break;
case 0x5:_0x33b8eb=0x64;
break;
case 0x6:_0x33b8eb=0xc8;
break;
case 0x7:_0x33b8eb=0x190;
break;
case 0x8:_0x33b8eb=0x320;
break;
default:if(0x9<=_0x48b61f){
_0x33b8eb=0x3e8;
break;

}_0x33b8eb=0x0;

}switch(_0x5db2e8){
case BUBBLE_TYPE['NEXT_LEVEL']:_0x33b8eb=0x1388;
break;
case BUBBLE_TYPE['PW_ROW']:case BUBBLE_TYPE['PW_RADIUS']:case BUBBLE_TYPE['PW_RAINBOW']:case BUBBLE_TYPE['RAINBOW']:_0x33b8eb=0x1f4;
break;
case BUBBLE_TYPE['PW_TIME']:_0x33b8eb=0x1f4;

}return _0x33b8eb;

},'resetCanon':function(){
this['_deadLineHitted']||(this['_canon']['canShoot']=!0x0);

},'onDeadLineHitted':function(){
this['_deadLineHitted']||(this['_deadLineHitted']=!0x0,this['switchState'](GAME_AREA_STATE['GAME_OVER']));

},'onBubbleHitted':function(_0x155652){
var _0x2e10ec={
'x':_0x155652['pos']['x']+0.5*_0x155652['size']['x'],'y':_0x155652['pos']['y']+0.5*_0x155652['size']['y']
};
if(_CUSTOM_DEBUG['DrawHitBubble']){
var _0x116e28=this['_tileMapEntity']['getClosestBubbleTile'](_0x2e10ec);
_0x116e28&&_0x116e28['tile']&&(ig['game']['_debugDrawHitBubble']=_0x116e28['tile']['stickedBubble']);

}_0x116e28=this['_tileMapEntity']['getClosestEmptyTile'](_0x2e10ec);
this['_tileMapEntity']['stickBubbleToTile'](_0x116e28['tile'],_0x155652);
this['_tileMapEntity']['updateEmtyLastRow']();

},'onGainScore':function(_0x493006,_0x4450b2){
this['parentEntity']['updateScore'](_0x493006,_0x4450b2);

},'updatePercentage':function(_0x40b182,_0x1dbfc8,_0x113de6){
this['clearPercent']=this['_tileMapEntity']['checkPercentage']();
void 0x0!==_0x40b182&&(this['clearPercent']=_0x40b182);
this['parentEntity']['updatePercentage'](this['clearPercent'],_0x1dbfc8,_0x113de6);

},'spawnText':function(_0x47da12,_0x2cf762,_0xb23d66,_0x5f39f3){
var _0x164372,_0x50009f;
Array['isArray'](_0x47da12)?(_0x164372=_0x47da12[0x0],_0x50009f=_0x47da12[0x1]):_0x164372=_0x47da12;
this['_centerText']&&this['_centerText']['kill']();
this['_centerText']=this['spawnEntity'](EntityTextComplex,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['COUNT_DOWN'],'textValue':_0x164372,'fontSize':0x64,'fontWeight':'bold'
});
this['_centerText']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x'],this['anchoredPositionY']+0.5*this['size']['y'],this['anchorType']);
_0x2cf762&&this['_centerText']['doHide'](function(){
this['_centerText']=null;
ig['isFunction'](_0xb23d66)&&_0xb23d66();

}['bind'](this),_0x5f39f3);
ig['game']['sortEntitiesDeferred']();
_0x50009f&&this['spawnText2'](_0x50009f,_0x2cf762,_0x5f39f3);

},'spawnText2':function(_0x3ccc64,_0x2813a9,_0x102b56){
this['_centerText2']&&this['_centerText2']['kill']();
this['_centerText2']=this['spawnEntity'](EntityTextComplex,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['COUNT_DOWN'],'textValue':_0x3ccc64,'fontSize':0x64,'fontWeight':'bold'
});
this['_centerText2']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x'],this['anchoredPositionY']+0.5*this['size']['y']+0x64,this['anchorType']);
_0x2813a9&&this['_centerText2']['doHide'](function(){
this['_centerText2']=null;

}['bind'](this),_0x102b56);
ig['game']['sortEntitiesDeferred']();

},'spawnTextCount':function(_0x2086fa,_0x2c85fb){
this['_centerText']&&this['_centerText']['kill']();
this['_centerNumber']&&this['_centerNumber']['kill']();
this['_centerText']=this['spawnEntity'](EntityTextComplex,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['COUNT_DOWN'],'textValue':_0x2086fa,'fontSize':0x46,'fontWeight':'bold'
});
this['_centerText']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x'],this['anchoredPositionY']+0.5*this['size']['y'],this['anchorType']);
this['_centerNumber']=this['spawnEntity'](EntityTextComplexRoundNumber,-0x270f,-0x270f,{
'zIndex':this['zIndex']+GAME_AREA_ZINDEX['COUNT_DOWN'],'textValue':_0x2c85fb,'fontSize':0x46,'fontWeight':'bold','textIsRoundNumber':!0x0
});
this['_centerNumber']['setAnchoredPosition'](this['anchoredPositionX']+0.5*this['size']['x'],this['anchoredPositionY']+0.5*this['size']['y']+0x54,this['anchorType']);
ig['game']['sortEntitiesDeferred']();

},'updateTextCount':function(_0x3c43a9,_0x28b79b,_0x818e46){
this['_centerNumber']&&this['_centerNumber']['textValue']!=_0x3c43a9&&(ig['soundHandler']['sfxPlayer']['stop']('score'),ig['soundHandler']['sfxPlayer']['play']('score'),this['_centerNumber']['stopTweens'](),this['_centerNumber']['tween']({
'textValue':_0x3c43a9
},_0x28b79b,{
'onComplete':function(_0x28d1dc,_0x12406b){
this['_centerNumber']['textValue']=_0x28d1dc;
ig['isFunction'](_0x12406b)&&_0x12406b();

}['bind'](this,_0x3c43a9,_0x818e46)
})['start']());

},'hideTextCount':function(_0xc1aed8){
this['_centerText']&&this['_centerText']['doHide'](function(){
this['_centerText']=null;
ig['isFunction'](_0xc1aed8)&&_0xc1aed8();

}['bind'](this));
this['_centerNumber']&&this['_centerNumber']['doHide'](function(){
this['_centerNumber']=null;

}['bind'](this));

},'hideCanon':function(){
var _0x3ae1a9={
'x':0x0,'y':this['_canon']['size']['y']+ig['responsive']['height']-(this['_tileMapEntity']['pos']['y']+this['_tileMapEntity']['size']['y'])
};
this['_canon']['tween']({
'_canonOffset':{
'x':_0x3ae1a9['x'],'y':_0x3ae1a9['y']
}
},_GAME_SETTINGS['RESET_LEVEL_TIME'],{
'onComplete':function(_0x19dc97){
this['_canon']['_canonOffset']={
'x':_0x19dc97['x'],'y':_0x19dc97['y']
};

}['bind'](this,_0x3ae1a9)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.endgame-controller')['requires']('plugins.custom-plugins.entities.entity-controller','game.entities.buttons.button-simple','game.entities.game.ui','game.entities.game.text')['defines'](function(){
EntityGameoverController=EntityController['extend']({
'score':0x0,'highscore':0x0,'init':function(_0x46756b,_0x44c311,_0x478160){
this['parent'](_0x46756b,_0x44c311,_0x478160);
this['score']=_0x478160['score'];
this['highscore']=_0x478160['highscore'];
this['_background']=this['spawnEntity'](EntityPopupBackground,0x0,0x0,{

});
this['_background']['setAnchoredPosition'](0.5*-this['_background']['size']['x'],0.5*-this['_background']['size']['y'],'middle-center');
this['_textTitle']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_STRINGS['Game']['GAMEOVER'],'fontSize':0x46,'fontStyle':_GAME_FONTS['junegull'],'zIndex':this['zIndex']+0x64
});
this['_textTitle']['setAnchoredPosition'](0x0,0.25*-this['_background']['size']['y']-0x2e,'middle-center');
this['_textTitleScore']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_STRINGS['Game']['SCORE'],'fontSize':0x2d,'fontStyle':_GAME_FONTS['gothamRoundedBold'],'zIndex':this['zIndex']+0x64
});
this['_textTitleScore']['setAnchoredPosition'](0x0,0.15*-this['_background']['size']['y'],'middle-center');
this['_textScore']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':this['score'],'fontSize':0x23,'fontStyle':_GAME_FONTS['gothamRoundedBold'],'zIndex':this['zIndex']+0x64
});
this['_textScore']['setAnchoredPosition'](0x0,0.15*-this['_background']['size']['y']+0x28,'middle-center');
this['_textTitleHighScore']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_STRINGS['Game']['BEST'],'fontSize':0x23,'fontStyle':_GAME_FONTS['gothamRoundedBold'],'fontColor':'yellow','zIndex':this['zIndex']+0x64
});
this['_textTitleHighScore']['setAnchoredPosition'](0x0,0.05*this['_background']['size']['y'],'middle-center');
this['_textHighScore']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':this['highscore'],'fontSize':0x19,'fontStyle':_GAME_FONTS['gothamRoundedBold'],'fontColor':'yellow','zIndex':this['zIndex']+0x64
});
this['_textHighScore']['setAnchoredPosition'](0x0,0.05*this['_background']['size']['y']+0x1e,'middle-center');
this['_btnHome']=this['spawnEntity'](EntityButtonHome,0x0,0x0,{
'onClickCallback':function(){
ig['game']['director']['jumpTo'](LevelHome);

}['bind'](this)
});
this['_btnHome']['setAnchoredPosition'](0.5*-this['_btnHome']['size']['x']-0x3c,0.5*-this['_btnHome']['size']['y']+0x96,'middle-center');
this['_btnReplay']=this['spawnEntity'](EntityButtonReplay,0x0,0x0,{
'onClickCallback':this['onCloseCallback']['bind'](this)
});
this['_btnReplay']['setAnchoredPosition'](0.5*-this['_btnReplay']['size']['x']+0x3c,0.5*-this['_btnReplay']['size']['y']+0x96,'middle-center');
ig['game']['sortEntitiesDeferred']();
ig['disableItemUnderZIndex'](this['zIndex']);

}
});
EntityCompletedController=EntityController['extend']({
'init':function(_0x2971df,_0x252822,_0x1c1676){
this['parent'](_0x2971df,_0x252822,_0x1c1676);
this['_background']=this['spawnEntity'](EntityPopupBackground,0x0,0x0,{

});
this['_background']['setAnchoredPosition'](0.5*-this['_background']['size']['x'],0.5*-this['_background']['size']['y'],'middle-center');
this['_textTitle']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_STRINGS['Game']['COMPLETED'],'zIndex':this['zIndex']+0x64,'fontSize':0x37
});
this['_textTitle']['setAnchoredPosition'](0x0,0.4*-this['_background']['size']['y'],'middle-center');
this['_textTitleTime']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_STRINGS['Game']['CLEAR_TIME'],'fontSize':0x32,'zIndex':this['zIndex']+0x64
});
this['_textTitleTime']['setAnchoredPosition'](0x0,0.2*-this['_background']['size']['y'],'middle-center');
this['_textTime']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':this['clearTime'],'fontSize':0x19,'zIndex':this['zIndex']+0x64
});
this['_textTime']['setAnchoredPosition'](0x0,0.1*-this['_background']['size']['y'],'middle-center');
this['_textTitlePercent']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':_STRINGS['Game']['CLEAR_PERCENT'],'fontSize':0x1e,'zIndex':this['zIndex']+0x64
});
this['_textTitlePercent']['setAnchoredPosition'](0x0,0x0,'middle-center');
this['_textPercent']=this['spawnEntity'](EntityTextSimple,0x0,0x0,{
'text':this['clearPercent'],'fontSize':0x19,'zIndex':this['zIndex']+0x64
});
this['_textPercent']['setAnchoredPosition'](0x0,0.1*this['_background']['size']['y'],'middle-center');
this['_btnContinue']=this['spawnEntity'](EntityButtonContinue,0x0,0x0,{
'onClickCallback':this['onCloseCallback']['bind'](this)
});
this['_btnContinue']['setAnchoredPosition'](0.5*-this['_btnContinue']['size']['x'],0.5*-this['_btnContinue']['size']['y']+0x96,'middle-center');
ig['game']['sortEntitiesDeferred']();
ig['disableItemUnderZIndex'](this['zIndex']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('plugins.custom-plugins.entities.entity-controller','game.entities.buttons.button-simple','game.entities.game.game-area','game.entities.game.text','game.entities.controllers.settings-pause-controller','game.entities.controllers.endgame-controller','game.data')['defines'](function(){
GAME_CONTROLLER_ZINDEX={
'GAME_AREA':0x7d0,'UI':0xbb8,'POPUP':0x1388
};
EntityGameController=EntityController['extend']({
'zIndex':0x3e8,'currentLevel':0x1,'currentScore':0x0,'currentPercent':0x0,'init':function(_0x28961c,_0x31667d,_0x59534d){
this['parent'](_0x28961c,_0x31667d,_0x59534d);
this['_background']=this['spawnEntity'](EntityDrawBackground,0x0,0x0,{
'currentIndex':ig['game']['EntityDrawBackgroundIndex'],'gradientDraw':!0x0,'gradientStartColor':'#00137a','gradientEndColor':'#00014d'
});
this['_background']['setAnchoredPosition'](0.5*-this['_background']['size']['x'],0.5*-this['_background']['size']['y'],'middle-center');
_0x28961c=this['loadLevel']();
this['_gameArea']=this['spawnEntity'](EntityGameArea,0x0,0x0,{
'zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['GAME_AREA'],'levelData':_0x28961c
});
ig['game']['gameArea']=this['_gameArea'];
this['_buttonPause']=this['spawnEntity'](EntityButtonPause,0x0,0x0,{
'zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['UI'],'onClickCallback':this['onButtonPauseClicked']['bind'](this)
});
this['_textLevel']=this['spawnEntity'](EntityTextComplex,0x0,0x0,{
'textPrefix':_STRINGS['Game']['Level']+'\x20','textValue':this['currentLevel'],'fontSize':0x28,'fontColor':'#ffff5c','zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['UI']
});
this['_textScore']=this['spawnEntity'](EntityTextComplexRoundNumber,0x0,0x0,{
'textType':ENTITY_TEXT_TYPE['ROUND_NUMBER'],'textValue':this['currentScore'],'fontSize':0x28,'zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['UI']
});
this['_textPercent']=this['spawnEntity'](EntityTextComplexRoundNumber,0x0,0x0,{
'textPostfix':_STRINGS['Game']['PERCENT'],'textValue':this['currentPercent'],'fontSize':0x28,'zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['UI']
});
this['updatePosition']();
ig['initPointer']();
ig['game']['sortEntitiesDeferred']();

},'updatePosition':function(){
var _0x2b6a5d;
this['_gameArea']['size']['y']=ig['responsive']['height'];
this['_gameArea']['setAnchoredPosition'](0.5*-this['_gameArea']['size']['x'],0.5*-this['_gameArea']['size']['y'],'middle-center');
0x1>ig['responsive']['ratio']?(_0x2b6a5d=0xf,this['_buttonPause']['setAnchoredPosition'](0.5*this['_gameArea']['size']['x']-0x1*this['_buttonPause']['size']['x']-_0x2b6a5d,0.5*this['_gameArea']['size']['y']-0x1*this['_buttonPause']['size']['y']-_0x2b6a5d,'middle-center'),_0x2b6a5d=this['_gameArea']['_timerEntity']['size']['y'],this['_textLevel']['maxWidth']=void 0x0,this['_textLevel']['textAlign']='center',this['_textLevel']['textBaseline']='top',this['_textLevel']['setAnchoredPosition'](0x0,0.5*-this['_gameArea']['size']['y']+_0x2b6a5d,'middle-center'),this['_textScore']['maxWidth']=void 0x0,this['_textScore']['textAlign']='left',this['_textScore']['textBaseline']='top',this['_textScore']['setAnchoredPosition'](0.5*-this['_gameArea']['size']['x'],0.5*-this['_gameArea']['size']['y']+_0x2b6a5d,'middle-center'),this['_textPercent']['textAlign']='right',this['_textPercent']['textBaseline']='top',this['_textPercent']['setAnchoredPosition'](0.5*this['_gameArea']['size']['x'],0.5*-this['_gameArea']['size']['y']+_0x2b6a5d,'middle-center')):(_0x2b6a5d=0xf,this['_buttonPause']['setAnchoredPosition'](0x1*-this['_buttonPause']['size']['x']-_0x2b6a5d,0x1*-this['_buttonPause']['size']['y']-_0x2b6a5d,'bottom-right'),_0x2b6a5d=0x0,this['_textLevel']['fontSize']=0x22,this['_textLevel']['textAlign']='right',this['_textLevel']['textBaseline']='top',this['_textLevel']['setAnchoredPosition'](0.5*-this['_gameArea']['size']['x']-0xf,0.5*-this['_gameArea']['size']['y']+_0x2b6a5d,'middle-center'),this['_textLevel']['maxWidth']=0.95*this['_textLevel']['pos']['x'],this['_textScore']['textAlign']='right',this['_textScore']['textBaseline']='top',this['_textScore']['fontSize']=0x1e,this['_textScore']['setAnchoredPosition'](0.5*-this['_gameArea']['size']['x']-0xf,0.5*-this['_gameArea']['size']['y']+_0x2b6a5d+0x28,'middle-center'),this['_textScore']['maxWidth']=0.95*this['_textScore']['pos']['x'],this['_textPercent']['textAlign']='left',this['_textPercent']['textBaseline']='top',this['_textPercent']['fontSize']=0x22,this['_textPercent']['setAnchoredPosition'](0.5*this['_gameArea']['size']['x']+0xf,0.5*-this['_gameArea']['size']['y']+_0x2b6a5d,'middle-center'));

},'update':function(){
this['updatePosition']();
this['parent']();

},'_generateAround':function(_0x93fc21,_0x3e5de0){
var _0x42026b=ig['common']['isOdd'](_0x93fc21)?0x0:-0x1,_0xdda448=new Map();
_0xdda448['set']('topLeft\x20',{
'x':_0x3e5de0+_0x42026b,'y':_0x93fc21-0x1
});
_0xdda448['set']('topRight',{
'x':_0x3e5de0+_0x42026b+0x1,'y':_0x93fc21-0x1
});
_0xdda448['set']('left\x20\x20\x20\x20',{
'x':_0x3e5de0-0x1,'y':_0x93fc21
});
_0xdda448['set']('right\x20\x20\x20',{
'x':_0x3e5de0+0x1,'y':_0x93fc21
});
_0xdda448['set']('botLeft\x20',{
'x':_0x3e5de0+_0x42026b,'y':_0x93fc21+0x1
});
_0xdda448['set']('botRight',{
'x':_0x3e5de0+_0x42026b+0x1,'y':_0x93fc21+0x1
});
return _0xdda448;

},'generateTileMap':function(_0x2dbd58){
for(var _0x215913=[],_0x1ffe49=_0x2dbd58['ROW']*_GAME_SETTINGS['TILE_MAP_MAX_COL']-Math['floor'](_0x2dbd58['ROW']/0x2),_0x1ffe49=_0x1ffe49-0x1,_0x245872=0x0;
_0x245872<_0x2dbd58['ROW'];
_0x245872++){
for(var _0x4953cd=[],_0xfb7390=ig['common']['isOdd'](_0x245872),_0xe066f9=_GAME_SETTINGS['TILE_MAP_MAX_COL']-(_0xfb7390?0x1:0x0),_0xfb7390=0x0;
_0xfb7390<_0xe066f9;
_0xfb7390++)_0x4953cd['push'](BUBBLE_TYPE['NONE']);
_0x215913['push'](_0x4953cd);

}_0x245872=[0x0,0x2,0x4,0x6,0x8];
_0x215913[0x0][_0x245872[ig['common']['random'](0x0,_0x245872['length']-0x1)]]=BUBBLE_TYPE['NEXT_LEVEL'];
for(var _0x245872=Math['ceil'](_0x1ffe49/_0x2dbd58['TYPES_OF_BUBBLE']),_0xe066f9=[],_0x4dd001=0x0;
_0x4dd001<_0x2dbd58['TYPES_OF_BUBBLE'];
_0x4dd001++)_0x1ffe49>=_0x245872?(_0xe066f9['push'](_0x245872),_0x1ffe49-=_0x245872):_0xe066f9['push'](_0x1ffe49);
this['_lastType']=-0x1;
for(_0x245872=0x0;
_0x245872<_0x2dbd58['ROW'];
_0x245872+=0x2){
_0x4953cd=_0x215913[_0x245872];
for(_0xfb7390=0x1;
_0xfb7390<_0x4953cd['length'];
_0xfb7390+=0x2){
_0x4dd001=[];
for(_0x1ffe49=0x0;
_0x1ffe49<_0xe066f9['length'];
_0x1ffe49++)_0xe066f9[_0x1ffe49]>=_GAME_SETTINGS['NUMBER_BUBBLES_TO_POP']&&_0x4dd001['push'](_0x1ffe49);
this['_lastType']=_0x1ffe49=_0x4dd001[ig['common']['randomExcept'](0x0,_0x4dd001['length']-0x1,0x2<=_0x4dd001['length']?this['_lastType']:-0x1)];
_0x215913[_0x245872][_0xfb7390]=_0x1ffe49+0x1;
_0xe066f9[_0x1ffe49]-=0x1;
for(var _0x501c11=this['_generateAround'](_0x245872,_0xfb7390),_0x3ed2f8=Array['from'](_0x501c11['keys']()),_0x3ed2f8=ig['common']['shuffleArray'](_0x3ed2f8),_0x4862c8=0x1,_0x4dd001=0x0;
_0x4dd001<_0x3ed2f8['length'];
_0x4dd001++){
var _0x30dd7e=_0x501c11['get'](_0x3ed2f8[_0x4dd001]);
if(_0x215913[_0x30dd7e['y']]){
var _0x4ca6a8=_0x215913[_0x30dd7e['y']][_0x30dd7e['x']];
if(void 0x0!==_0x4ca6a8&&_0x4ca6a8==BUBBLE_TYPE['NONE']&&(_0x215913[_0x30dd7e['y']][_0x30dd7e['x']]=_0x1ffe49+0x1,_0xe066f9[_0x1ffe49]-=0x1,_0x4862c8++,_0x4862c8>=_GAME_SETTINGS['NUMBER_BUBBLES_TO_POP']&&_0xe066f9[_0x1ffe49]>=_GAME_SETTINGS['NUMBER_BUBBLES_TO_POP']))break;

}
}
}
}for(_0x245872=0x0;
_0x245872<_0x215913['length'];
_0x245872++){
_0x4953cd=_0x215913[_0x245872];
for(_0xfb7390=0x0;
_0xfb7390<_0x4953cd['length'];
_0xfb7390++)_0x215913[_0x245872][_0xfb7390]==BUBBLE_TYPE['NONE']&&(_0xe066f9=function(_0x2cf83d,_0xee6397,_0x2c43a8){
var _0x5de377=[];
_0x2cf83d=this['_generateAround'](_0x2cf83d,_0xee6397);
_0xee6397=Array['from'](_0x2cf83d['keys']());
_0xee6397=ig['common']['shuffleArray'](_0xee6397);
for(var _0x56bdb4=0x0;
_0x56bdb4<_0xee6397['length'];
_0x56bdb4++){
var _0x381b74=_0x2cf83d['get'](_0xee6397[_0x56bdb4]);
_0x2c43a8[_0x381b74['y']]&&(_0x381b74=_0x2c43a8[_0x381b74['y']][_0x381b74['x']],void 0x0!==_0x381b74&&_0x381b74!=BUBBLE_TYPE['NONE']&&_0x5de377['push'](_0x381b74));

}_0x5de377=_0x5de377['filter'](function(_0x2d9c0d){
return _0x2d9c0d>=BUBBLE_TYPE['NORMAL_1']&&_0x2d9c0d<=BUBBLE_TYPE['NORMAL_8'];

});
return _0x5de377=_0x5de377['filter'](function(_0xd49ebf,_0x2536e4,_0x435b8f){
return _0x435b8f['indexOf'](_0xd49ebf)==_0x2536e4;

});

}['call'](this,_0x245872,_0xfb7390,_0x215913,_0x245872,_0xfb7390,_0x215913),_0x4dd001=_0xe066f9[ig['common']['random'](0x0,_0xe066f9['length']-0x1)],_0x215913[_0x245872][_0xfb7390]=_0x4dd001);

}if(_0x2dbd58['POWER_UP']){
_0x4953cd=_0x2dbd58['POWER_UP'];
if(_0x2dbd58['RANDOM_POWER_UP']){
_0x4953cd=[];
this['_lastPWType']=-0x1;
for(_0x4dd001=0x0;
_0x4dd001<_0x2dbd58['RANDOM_POWER_UP'];
_0x4dd001++)this['_lastPWType']=_0x245872=_0x2dbd58['POWER_UP'][ig['common']['randomExcept'](0x0,_0x2dbd58['POWER_UP']['length']-0x1,this['_lastPWType'])],_0x4953cd['push'](_0x245872);

}for(_0xe066f9=0x0;
_0xe066f9<_0x4953cd['length'];
_0xe066f9++){
_0x4dd001=_0x4953cd[_0xe066f9];
_0x1ffe49=!0x1;
_0x501c11=0x0;
_0x245872=Math['floor']((_0x215913['length']-0x1)/_0x2dbd58['RANDOM_POWER_UP']);
_0x3ed2f8=0x1+_0xe066f9*_0x245872;
_0x4862c8=(_0xe066f9+0x1)*_0x245872;
0x2<=_0x245872&&(_0x4862c8-=0x1);
do if(_0x501c11++,_0x245872=ig['common']['random'](_0x3ed2f8,_0x4862c8),_0x2dbd58['TUTORIAL_ROW'])_0x245872=_0x2dbd58['TUTORIAL_ROW'],_0xfb7390=ig['common']['random'](0x2,_0x215913[_0x245872]['length']-0x3),_0x215913[_0x245872][_0xfb7390]=_0x4dd001,_0x1ffe49=!0x0;
else switch(_0x4953cd[_0xe066f9]){
case BUBBLE_TYPE['PW_ROW']:_0xfb7390=ig['common']['random'](0x0,_0x215913[_0x245872]['length']-0x1);
BUBBLE_TYPE['NORMAL_1']<=_0x215913[_0x245872][_0xfb7390]&&_0x215913[_0x245872][_0xfb7390]<=BUBBLE_TYPE['NORMAL_8']&&(_0x215913[_0x245872][_0xfb7390]=_0x4dd001,_0x1ffe49=!0x0);
break;
case BUBBLE_TYPE['PW_RAINBOW']:case BUBBLE_TYPE['PW_TIME']:_0xfb7390=ig['common']['random'](0x0,_0x215913[_0x245872]['length']-0x1);
BUBBLE_TYPE['NORMAL_1']<=_0x215913[_0x245872][_0xfb7390]&&_0x215913[_0x245872][_0xfb7390]<=BUBBLE_TYPE['NORMAL_8']&&(_0x215913[_0x245872][_0xfb7390]=_0x4dd001,_0x1ffe49=!0x0);
break;
case BUBBLE_TYPE['PW_RADIUS']:_0xfb7390=ig['common']['random'](0x2,_0x215913[_0x245872]['length']-0x3),BUBBLE_TYPE['NORMAL_1']<=_0x215913[_0x245872][_0xfb7390]&&_0x215913[_0x245872][_0xfb7390]<=BUBBLE_TYPE['NORMAL_8']&&(_0x215913[_0x245872][_0xfb7390]=_0x4dd001,_0x1ffe49=!0x0);

}while(!_0x1ffe49&&0xa>_0x501c11);

}
}cdebug['info']('Final\x20map:',_0x215913);
return _0x215913;

},'loadLevel':function(){
ig['game']['currentBubbleSet']=BUBBLE_SET[ig['common']['random'](0x0,BUBBLE_SET['length']-0x1)];
ig['game']['currentLevelData']||(ig['game']['currentLevelData']={
'currentLevel':0x1,'currentScore':0x0
},_CUSTOM_DEBUG['START_LEVEL']&&(ig['game']['currentLevelData']['currentLevel']=_CUSTOM_DEBUG['START_LEVEL']));
this['currentLevel']=ig['game']['currentLevelData']['currentLevel'];
this['currentScore']=ig['game']['currentLevelData']['currentScore'];
var _0x47f022=_LEVEL_DATA[this['currentLevel']-0x1];
_0x47f022||(_0x47f022=_ENDLESS_LEVEL_DATA,cdebug['info']('No\x20level\x20data'));
var _0x70e26c=this['generateTileMap'](_0x47f022),_0x375f7c=_0x47f022['TIME'];
_CUSTOM_DEBUG['USE_TEST_DATA']&&(_0x70e26c=TEST_DATA,_0x375f7c=TEST_TIME);
return{
'time':_0x375f7c,'bubblesData':_0x70e26c,'tutorial':_0x47f022['TUTORIAL']
};

},'onButtonPauseClicked':function(){
this['_pausePopup']||(this['_gameArea']['pause'](),this['_pausePopup']=this['spawnEntity'](EntityPauseController,0x0,0x0,{
'zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['POPUP'],'onCloseCallback':function(){
this['_gameArea']['resume']();
this['_pausePopup']['kill']();
this['_pausePopup']=null;

}['bind'](this)
}),this['_pausePopup']['setAnchoredPosition'](0.5*-this['_pausePopup']['size']['x'],0.5*-this['_pausePopup']['size']['y'],'middle-center'));

},'onEndGame':function(_0x3de307,_0x259768){
this['_gameArea']['switchState'](GAME_AREA_STATE['END']);
var _0x2419a2=ig['game']['sessionData']['highscore'];
_0x2419a2<=this['currentScore']&&(ig['game']['sessionData']['highscore']=this['currentScore'],ig['game']['saveAll'](),_0x2419a2=this['currentScore']);
var _0x12399d='00:00.00',_0x52f9bc='0%';
_0x259768&&(_0x259768['clearTime']=130.0323,_0x12399d=new Date(0x3e8*_0x259768['clearTime'])['toISOString']()['substr'](0xe,0x8),_0x52f9bc=_0x259768['clearPercent']+_STRINGS['Game']['PERCENT']);
this['_endGamePopup']=this['spawnEntity'](_0x3de307?EntityCompletedController:EntityGameoverController,0x0,0x0,{
'zIndex':this['zIndex']+GAME_CONTROLLER_ZINDEX['POPUP'],'score':this['currentScore'],'highscore':_0x2419a2,'clearTime':_0x12399d,'clearPercent':_0x52f9bc,'onCloseCallback':function(){
_0x3de307?(ig['game']['currentLevelData']['currentLevel']=this['currentLevel']+0x1,ig['game']['currentLevelData']['currentScore']=this['currentScore']):(ig['game']['currentLevelData']['currentLevel']=0x1,ig['game']['currentLevelData']['currentScore']=0x0);
ig['game']['director']['reloadLevel']();

}['bind'](this)
});
this['_endGamePopup']['setAnchoredPosition'](0.5*-this['_endGamePopup']['size']['x'],0.5*-this['_endGamePopup']['size']['y'],'middle-center');

},'loadNextLevel':function(){
ig['game']['currentLevelData']['currentLevel']=this['currentLevel']+0x1;
ig['game']['currentLevelData']['currentScore']=this['currentScore'];
ig['game']['EntityDrawBackgroundIndex']=this['_background']['_currentIndex'];
cd('this._background._currentIndex',this['_background']['_currentIndex']);
ig['game']['director']['reloadLevel']();

},'updateScore':function(_0xdf2cea,_0xb6b628){
this['currentScore']!=_0xdf2cea&&(this['currentScore']+=_0xdf2cea,this['_textScore']['updateText'](this['currentScore'],_0xb6b628));

},'changeBackground':function(_0x1d1a60){
this['_background']['changeColor'](_0x1d1a60);

},'updatePercentage':function(_0x409ab7,_0x44e095,_0x117e1c){
this['currentPercent']!=_0x409ab7&&(this['currentPercent']=_0x409ab7,this['_textPercent']['updateText'](this['currentPercent'],_0x44e095,_0x117e1c));

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0,'settings':{

}
}],'layer':[]
};
LevelGameResources=[];

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','impact.game','game.data','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.custom-plugins.all-plugins','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.home','game.levels.game')['defines'](function(){
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['$$_$']+_['_$']+_['$$__']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'.\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['__$']+_['__$']+_['$$$']+_['$$$$']+'(\x5c\x22\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)<'+_['___']+'){
\x5c'+_['__$']+_['$_$']+_['__$']+_['$$$$']+'('+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'!=\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+(![]+'')[_['_$_']]+_['_$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'(\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['$__']+_['___']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['$__']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+'\x5c'+_['__$']+_['$$$']+_['__$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+'...\x5c\x22);
$(\x5c\x22#'+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+'-\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c\x22).\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'();
'+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+(![]+'')[_['_$_']]+_['$_$_']+_['$$__']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+_['$$$$']+'.'+(![]+'')[_['_$_']]+_['_$']+_['$$__']+_['$_$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'.\x5c'+_['__$']+_['$_$']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$$']+');

}
}'+'\x22')())();
MyGame=ig['Game']['extend']({
'name':'MJS-Bubble-Invasion','version':'1.0.0','frameworkVersion':'1.0.14','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['bgmSound']=0x0;
var _0xb67bdb=![];
var _0x5c2ce0=ig['game']['sessionData']['sound'];
ig['soundHandler']['bgmPlayer']['volume'](_0xb67bdb?ig['game']['bgmSound']:0x0);
ig['soundHandler']['sfxPlayer']['volume'](_0x5c2ce0?0x1:0x0);

},'initData':function(){
return this['sessionData']={
'sound':!![],'music':!![],'level':0x1,'highscore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x3a2cbe=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x3a2cbe,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x3a2cbe);

}else{
console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
}
},'finalize':function(){
this['start']();
ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0x442e7a){
console['log'](_0x442e7a);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
this['director']=new ig['Director'](this,[LevelOpening,LevelHome,LevelGame]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0xc6549){
console['log'](_0xc6549);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}
},'fpsCount':function(){
if(!this['fpsTimer']){
this['fpsTimer']=new ig['Timer'](0x1);

}if(this['fpsTimer']&&this['fpsTimer']['delta']()<0x0){
if(this['fpsCounter']!=null){
this['fpsCounter']++;

}else{
this['fpsCounter']=0x0;

}
}else{
ig['game']['fps']=this['fpsCounter'];
this['fpsCounter']=0x0;
this['fpsTimer']['reset']();

}
},'endGame':function(){
console['log']('End\x20game');
ig['soundHandler']['bgmPlayer']['stop']();
ig['apiHandler']['run']('MJSEnd');

},'resetPlayerStats':function(){
ig['log']('resetting\x20player\x20stats\x20...');
this['playerStats']={
'id':this['playerStats']?this['playerStats']['id']:null
};

},'pauseGame':function(){
ig['game']['systemPause']=!![];
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['game']['systemPause']=![];
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0xeff025){
for(i=0x0;
i<_0xeff025['length'];
i++){
if($('#'+_0xeff025[i]))$('#'+_0xeff025[i])['show']();
if(document['getElementById'](_0xeff025[i]))document['getElementById'](_0xeff025[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x46d77f){
for(i=0x0;
i<_0x46d77f['length'];
i++){
if($('#'+_0x46d77f[i]))$('#'+_0x46d77f[i])['hide']();
if(document['getElementById'](_0x46d77f[i]))document['getElementById'](_0x46d77f[i])['style']['visibility']='hidden';

}
},'currentBGMVolume':0x1,'addition':0.1,'update':function(){
if(this['paused']){
this['updateWhilePaused']();
this['checkWhilePaused']();

}else{
this['parent']();
this['tweens']['update'](this['tweens']['now']());
if(ig['ua']['mobile']&&ig['soundHandler']){
ig['soundHandler']['forceLoopBGM']();

}
}
},'updateWhilePaused':function(){
for(var _0x54743e=0x0;
_0x54743e<this['entities']['length'];
_0x54743e++){
if(this['entities'][_0x54743e]['ignorePause']){
this['entities'][_0x54743e]['update']();

}
}
},'checkWhilePaused':function(){
var _0x4a8295={

};
for(var _0x2fa86b=0x0;
_0x2fa86b<this['entities']['length'];
_0x2fa86b++){
var _0x67f2fa=this['entities'][_0x2fa86b];
if(_0x67f2fa['ignorePause']){
if(_0x67f2fa['type']==ig['Entity']['TYPE']['NONE']&&_0x67f2fa['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x67f2fa['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0xded64f={

},_0x460e7d=Math['floor'](_0x67f2fa['pos']['x']/this['cellSize']),_0x4dc397=Math['floor'](_0x67f2fa['pos']['y']/this['cellSize']),_0x334a44=Math['floor']((_0x67f2fa['pos']['x']+_0x67f2fa['size']['x'])/this['cellSize'])+0x1,_0x8b2638=Math['floor']((_0x67f2fa['pos']['y']+_0x67f2fa['size']['y'])/this['cellSize'])+0x1;
for(var _0x3a6755=_0x460e7d;
_0x3a6755<_0x334a44;
_0x3a6755++){
for(var _0x3d514c=_0x4dc397;
_0x3d514c<_0x8b2638;
_0x3d514c++){
if(!_0x4a8295[_0x3a6755]){
_0x4a8295[_0x3a6755]={

};
_0x4a8295[_0x3a6755][_0x3d514c]=[_0x67f2fa];

}else if(!_0x4a8295[_0x3a6755][_0x3d514c]){
_0x4a8295[_0x3a6755][_0x3d514c]=[_0x67f2fa];

}else{
var _0x373862=_0x4a8295[_0x3a6755][_0x3d514c];
for(var _0x1fc834=0x0;
_0x1fc834<_0x373862['length'];
_0x1fc834++){
if(_0x67f2fa['touches'](_0x373862[_0x1fc834])&&!_0xded64f[_0x373862[_0x1fc834]['id']]){
_0xded64f[_0x373862[_0x1fc834]['id']]=!![];
ig['Entity']['checkPair'](_0x67f2fa,_0x373862[_0x1fc834]);

}
}_0x373862['push'](_0x67f2fa);

}
}
}
}
}
},'draw':function(){
this['parent']();
this['dctf']();

},'dctf':function(){
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['__$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x4a0d7c,_0x485fe8,_0x3f9d18){
var _0xcccbf2=_0x4a0d7c['canvas'];
_0x4a0d7c['clearRect'](0x0,0x0,_0x485fe8,_0x3f9d18);
_0xcccbf2['style']['display']='none';
_0xcccbf2['offsetHeight'];
_0xcccbf2['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#000000';
ig['system']['context']['globalAlpha']=0.35;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width']/0x4,ig['system']['height']);
ig['system']['context']['globalAlpha']=0x1;
if(this['debug']&&this['debug']['length']>0x0){
for(i=0x0;
i<this['debug']['length'];
i++){
ig['system']['context']['font']='10px\x20Arial';
ig['system']['context']['fillStyle']='#ffffff';
ig['system']['context']['fillText'](this['debugLine']-this['debug']['length']+i+':\x20'+this['debug'][i],0xa,0x32+0xa*i);

}
}
}
}
},'debugCL':function(_0x3c5e3d){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x3c5e3d);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x3c5e3d);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x3c5e3d);

}this['debugLine']++;

}console['log'](_0x3c5e3d);

},'debugEnable':function(){
if(ig['input']['pressed']('click')){
this['debugEnableTimer']=new ig['Timer'](0x2);

}if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()<0x0){
if(ig['input']['released']('click')){
this['debugEnableTimer']=null;

}
}else if(this['debugEnableTimer']&&this['debugEnableTimer']['delta']()>0x0){
this['debugEnableTimer']=null;
if(this['viewDebug']){
this['viewDebug']=![];

}else{
this['viewDebug']=!![];

}
}
}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5392b9=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x5392b9,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x5392b9,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['visibilityHandler']=new ig['VisibilityHandler']();
ig['soundHandler']=null;
ig['soundHandler']=new ig['SoundHandler']();
ig['sizeHandler']['reorient']();
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'={

},\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+'.'+_['$$_$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$$$$']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$_$_']+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['__$']+_['__']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['__']+_['$$$_']+_['$$_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+_['$$$$']+_['__']+'\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$_$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$_$_']+_['$$__']+'\x5c'+_['__$']+_['$_$']+_['___']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['_$_']+_['___']+(![]+'')[_['_$_']]+_['$$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$_$_']+_['$$__']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['__']+'@\x5c'+_['__$']+_['$_$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['$_$']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22)
},\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'(\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$_$']+_['$_$$']+_['$_$_']+');
'+'\x22')())();

});

