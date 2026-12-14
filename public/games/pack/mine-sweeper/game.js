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
'SelectPlayer':'Select\x20Player','Win':'You\x20win!','Lose':'You\x20lose!','Score':'Score','Time':'Time','mode':'Mode\x20','easy':'Easy','medium':'Medium','hard':'Hard','highScore':'Best\x20Time','result':'GAME\x20OVER','clear':'VICTORY','paused':'PAUSED','sound':'SOUND','music':'MUSIC','tutorial011':'1.\x20Tap\x20a\x20tile\x20to\x20reveal\x20the\x20','tutorial012':'1.\x20Click\x20to\x20reveal\x20a\x20tile.\x20','tutorial013':'controls.','tutorial021':'2.\x20Revealing\x20a\x20tile\x20with\x20a\x20mine','tutorial022':'2.\x20Revealing\x20a\x20tile\x20with','tutorial031':'ends\x20the\x20game.','tutorial032':'a\x20mine,\x20ends\x20the\x20game.','tutorial041':'3.\x20To\x20mark\x20a\x20bomb,\x20place\x20','tutorial042':'3.\x20Click\x20and\x20hold\x20to\x20add\x20or','tutorial051':'a\x20flag\x20over\x20a\x20tile.','tutorial052':'remove\x20a\x20flag\x20over\x20a\x20tile','tutorial061':'4.\x20Tap\x20on\x20smiley\x20face','tutorial062':'4.\x20Click\x20on\x20smiley\x20face','tutorial07':'to\x20reset\x20the\x20game.'
},'Results':{
'Title':'High\x20score'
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
var _0x2d8b47=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3783b7=_0x2d8b47['MobileAdInGamePreroll'],_0x5dd94a=_0x3783b7+_0x2d8b47['MobileAdInGamePreroll2'],_0x2d8b47=_0x5dd94a+_0x2d8b47['MobileAdInGamePreroll3'],_0x30e3d1=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x30e3d1);
_0x30e3d1<=_0x3783b7?this['selectedOverlayName']='MobileAdInGamePreroll':_0x30e3d1<=_0x5dd94a?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x30e3d1<=_0x2d8b47&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x265f52){
var _0x39e5c6=_0x265f52,_0x34d171=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x39e5c6+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x39e5c6--;
0x0>_0x39e5c6&&(clearInterval(_0x34d171),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x2d9103=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x14b676=_0x2d9103['MobileAdInGameHeader'],_0x159f85=_0x14b676+_0x2d9103['MobileAdInGameHeader2'],_0x2d9103=_0x159f85+_0x2d9103['MobileAdInGameHeader3'],_0x488665=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x488665);
_0x488665<=_0x14b676?this['selectedOverlayName']='MobileAdInGameHeader':_0x488665<=_0x159f85?this['selectedOverlayName']='MobileAdInGameHeader2':_0x488665<=_0x2d9103&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x58f427){
var _0x7a1bf0=setInterval(function(){
_0x58f427--;
0x0>_0x58f427&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x7a1bf0));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x429c5c=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5224c6=_0x429c5c['MobileAdInGameFooter'],_0x4d4463=_0x5224c6+_0x429c5c['MobileAdInGameFooter2'],_0x429c5c=_0x4d4463+_0x429c5c['MobileAdInGameFooter3'],_0x2a2434=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2a2434);
_0x2a2434<=_0x5224c6?this['selectedOverlayName']='MobileAdInGameFooter':_0x2a2434<=_0x4d4463?this['selectedOverlayName']='MobileAdInGameFooter2':_0x2a2434<=_0x429c5c&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x947d77){
var _0x251661=setInterval(function(){
_0x947d77--;
0x0>_0x947d77&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x251661));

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
var _0x203bf2=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x227be8=_0x203bf2['MobileAdInGameEnd'],_0xf5a706=_0x227be8+_0x203bf2['MobileAdInGameEnd2'],_0x203bf2=_0xf5a706+_0x203bf2['MobileAdInGameEnd3'],_0x342822=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x342822);
_0x342822<=_0x227be8?this['selectedOverlayName']='MobileAdInGameEnd':_0x342822<=_0xf5a706?this['selectedOverlayName']='MobileAdInGameEnd2':_0x342822<=_0x203bf2&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x4f7a4b){
var _0x5bef20=_0x4f7a4b,_0x31125a=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5bef20+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x5bef20--;
0x0>_0x5bef20&&(clearInterval(_0x31125a),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x3a1499,_0x461267){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x3a1499['document']?_0x461267(_0x3a1499,!0x0):function(_0x3c4325){
if(!_0x3c4325['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x461267(_0x3c4325);

}:_0x461267(_0x3a1499);

}('undefined'!=typeof window?window:this,function(_0x16d07a,_0x272ac9){
function _0x22d8be(_0x9a37cb,_0x1bceb7){
_0x1bceb7=_0x1bceb7||_0x5e4c2e;
var _0x196d36=_0x1bceb7['createElement']('script');
_0x196d36['text']=_0x9a37cb;
_0x1bceb7['head']['appendChild'](_0x196d36)['parentNode']['removeChild'](_0x196d36);

}function _0x5dcd30(_0x3a4bf2){
var _0xdc55ae=!!_0x3a4bf2&&'length'in _0x3a4bf2&&_0x3a4bf2['length'],_0xe33d3d=_0x4dc6e7['type'](_0x3a4bf2);
return'function'!==_0xe33d3d&&!_0x4dc6e7['isWindow'](_0x3a4bf2)&&('array'===_0xe33d3d||0x0===_0xdc55ae||'number'==typeof _0xdc55ae&&0x0<_0xdc55ae&&_0xdc55ae-0x1 in _0x3a4bf2);

}function _0x20e2af(_0x351ae4,_0x111d0a){
return _0x351ae4['nodeName']&&_0x351ae4['nodeName']['toLowerCase']()===_0x111d0a['toLowerCase']();

}function _0x76ad43(_0x3044fb,_0x172ad8,_0x190c59){
return _0x4dc6e7['isFunction'](_0x172ad8)?_0x4dc6e7['grep'](_0x3044fb,function(_0x24851f,_0x5955b7){
return!!_0x172ad8['call'](_0x24851f,_0x5955b7,_0x24851f)!==_0x190c59;

}):_0x172ad8['nodeType']?_0x4dc6e7['grep'](_0x3044fb,function(_0x374113){
return _0x374113===_0x172ad8!==_0x190c59;

}):'string'!=typeof _0x172ad8?_0x4dc6e7['grep'](_0x3044fb,function(_0x11349d){
return-0x1<_0x457e3f['call'](_0x172ad8,_0x11349d)!==_0x190c59;

}):_0x408732['test'](_0x172ad8)?_0x4dc6e7['filter'](_0x172ad8,_0x3044fb,_0x190c59):(_0x172ad8=_0x4dc6e7['filter'](_0x172ad8,_0x3044fb),_0x4dc6e7['grep'](_0x3044fb,function(_0x38fd66){
return-0x1<_0x457e3f['call'](_0x172ad8,_0x38fd66)!==_0x190c59&&0x1===_0x38fd66['nodeType'];

}));

}function _0x550faf(_0x333936,_0x443da1){
for(;
(_0x333936=_0x333936[_0x443da1])&&0x1!==_0x333936['nodeType'];
);
return _0x333936;

}function _0x47097c(_0x2201e0){
return _0x2201e0;

}function _0x276d3c(_0x160848){
throw _0x160848;

}function _0x5681de(_0x1fd91d,_0x3e17e3,_0x3c85aa,_0x4d2402){
var _0x1ddff1;
try{
_0x1fd91d&&_0x4dc6e7['isFunction'](_0x1ddff1=_0x1fd91d['promise'])?_0x1ddff1['call'](_0x1fd91d)['done'](_0x3e17e3)['fail'](_0x3c85aa):_0x1fd91d&&_0x4dc6e7['isFunction'](_0x1ddff1=_0x1fd91d['then'])?_0x1ddff1['call'](_0x1fd91d,_0x3e17e3,_0x3c85aa):_0x3e17e3['apply'](void 0x0,[_0x1fd91d]['slice'](_0x4d2402));

}catch(_0x4f8973){
_0x3c85aa['apply'](void 0x0,[_0x4f8973]);

}
}function _0x38ca3(){
_0x5e4c2e['removeEventListener']('DOMContentLoaded',_0x38ca3);
_0x16d07a['removeEventListener']('load',_0x38ca3);
_0x4dc6e7['ready']();

}function _0x3e1af6(){
this['expando']=_0x4dc6e7['expando']+_0x3e1af6['uid']++;

}function _0x4dfd96(_0x4b70ed,_0x5b068d,_0x380dd9){
var _0x1bfaff;
if(void 0x0===_0x380dd9&&0x1===_0x4b70ed['nodeType'])if(_0x1bfaff='data-'+_0x5b068d['replace'](_0x26f6d3,'-$&')['toLowerCase'](),_0x380dd9=_0x4b70ed['getAttribute'](_0x1bfaff),'string'==typeof _0x380dd9){
try{
_0x380dd9='true'===_0x380dd9||'false'!==_0x380dd9&&('null'===_0x380dd9?null:_0x380dd9===+_0x380dd9+''?+_0x380dd9:_0x1efc7c['test'](_0x380dd9)?JSON['parse'](_0x380dd9):_0x380dd9);

}catch(_0xa67257){

}_0x8a6246['set'](_0x4b70ed,_0x5b068d,_0x380dd9);

}else _0x380dd9=void 0x0;
return _0x380dd9;

}function _0x200f0d(_0x2246a6,_0xfa852d,_0x5f4649,_0x1de51f){
var _0x3e55ca,_0x4c209d=0x1,_0x5816ae=0x14,_0xf65d8b=_0x1de51f?function(){
return _0x1de51f['cur']();

}:function(){
return _0x4dc6e7['css'](_0x2246a6,_0xfa852d,'');

},_0x380351=_0xf65d8b(),_0x7f8b4b=_0x5f4649&&_0x5f4649[0x3]||(_0x4dc6e7['cssNumber'][_0xfa852d]?'':'px'),_0x3497ec=(_0x4dc6e7['cssNumber'][_0xfa852d]||'px'!==_0x7f8b4b&&+_0x380351)&&_0x68aa41['exec'](_0x4dc6e7['css'](_0x2246a6,_0xfa852d));
if(_0x3497ec&&_0x3497ec[0x3]!==_0x7f8b4b){
_0x7f8b4b=_0x7f8b4b||_0x3497ec[0x3];
_0x5f4649=_0x5f4649||[];
_0x3497ec=+_0x380351||0x1;
do _0x4c209d=_0x4c209d||'.5',_0x3497ec/=_0x4c209d,_0x4dc6e7['style'](_0x2246a6,_0xfa852d,_0x3497ec+_0x7f8b4b);
while(_0x4c209d!==(_0x4c209d=_0xf65d8b()/_0x380351)&&0x1!==_0x4c209d&&--_0x5816ae);

}return _0x5f4649&&(_0x3497ec=+_0x3497ec||+_0x380351||0x0,_0x3e55ca=_0x5f4649[0x1]?_0x3497ec+(_0x5f4649[0x1]+0x1)*_0x5f4649[0x2]:+_0x5f4649[0x2],_0x1de51f&&(_0x1de51f['unit']=_0x7f8b4b,_0x1de51f['start']=_0x3497ec,_0x1de51f['end']=_0x3e55ca)),_0x3e55ca;

}function _0x276419(_0x1fc1a4,_0x4859bf){
for(var _0x46b02b,_0x3f7d6a,_0x1190d1=[],_0x37fec7=0x0,_0x17c8a0=_0x1fc1a4['length'];
_0x37fec7<_0x17c8a0;
_0x37fec7++)if(_0x3f7d6a=_0x1fc1a4[_0x37fec7],_0x3f7d6a['style'])if(_0x46b02b=_0x3f7d6a['style']['display'],_0x4859bf){
if('none'===_0x46b02b&&(_0x1190d1[_0x37fec7]=_0x34e0e5['get'](_0x3f7d6a,'display')||null,_0x1190d1[_0x37fec7]||(_0x3f7d6a['style']['display']='')),''===_0x3f7d6a['style']['display']&&_0x1eb1a0(_0x3f7d6a)){
_0x46b02b=_0x1190d1;
var _0x435b6b=_0x37fec7,_0x4cddf9,_0x47dbcb=void 0x0;
_0x4cddf9=_0x3f7d6a['ownerDocument'];
var _0x4551b4=_0x3f7d6a['nodeName'];
_0x4cddf9=(_0x3f7d6a=_0x958586[_0x4551b4])?_0x3f7d6a:(_0x47dbcb=_0x4cddf9['body']['appendChild'](_0x4cddf9['createElement'](_0x4551b4)),_0x3f7d6a=_0x4dc6e7['css'](_0x47dbcb,'display'),_0x47dbcb['parentNode']['removeChild'](_0x47dbcb),'none'===_0x3f7d6a&&(_0x3f7d6a='block'),_0x958586[_0x4551b4]=_0x3f7d6a,_0x3f7d6a);
_0x46b02b[_0x435b6b]=_0x4cddf9;

}
}else'none'!==_0x46b02b&&(_0x1190d1[_0x37fec7]='none',_0x34e0e5['set'](_0x3f7d6a,'display',_0x46b02b));
for(_0x37fec7=0x0;
_0x37fec7<_0x17c8a0;
_0x37fec7++)null!=_0x1190d1[_0x37fec7]&&(_0x1fc1a4[_0x37fec7]['style']['display']=_0x1190d1[_0x37fec7]);
return _0x1fc1a4;

}function _0x5f128c(_0x4a84bd,_0x3d7f36){
var _0x1cf4b4;
return _0x1cf4b4='undefined'!=typeof _0x4a84bd['getElementsByTagName']?_0x4a84bd['getElementsByTagName'](_0x3d7f36||'*'):'undefined'!=typeof _0x4a84bd['querySelectorAll']?_0x4a84bd['querySelectorAll'](_0x3d7f36||'*'):[],void 0x0===_0x3d7f36||_0x3d7f36&&_0x20e2af(_0x4a84bd,_0x3d7f36)?_0x4dc6e7['merge']([_0x4a84bd],_0x1cf4b4):_0x1cf4b4;

}function _0x41f9e3(_0x543d29,_0xbdd328){
for(var _0x2b5ea7=0x0,_0x3a68a1=_0x543d29['length'];
_0x2b5ea7<_0x3a68a1;
_0x2b5ea7++)_0x34e0e5['set'](_0x543d29[_0x2b5ea7],'globalEval',!_0xbdd328||_0x34e0e5['get'](_0xbdd328[_0x2b5ea7],'globalEval'));

}function _0x4fb9c0(_0x20234e,_0x1adb13,_0x4678b6,_0x351c80,_0x5d9123){
for(var _0x1d9b77,_0x207a60,_0x197aaa,_0x3a2ae8,_0x19cfa3=_0x1adb13['createDocumentFragment'](),_0x5f22da=[],_0x420b14=0x0,_0x46dd6c=_0x20234e['length'];
_0x420b14<_0x46dd6c;
_0x420b14++)if(_0x1d9b77=_0x20234e[_0x420b14],_0x1d9b77||0x0===_0x1d9b77)if('object'===_0x4dc6e7['type'](_0x1d9b77))_0x4dc6e7['merge'](_0x5f22da,_0x1d9b77['nodeType']?[_0x1d9b77]:_0x1d9b77);
else if(_0x4246ca['test'](_0x1d9b77)){
_0x207a60=_0x207a60||_0x19cfa3['appendChild'](_0x1adb13['createElement']('div'));
_0x197aaa=(_0x1f0228['exec'](_0x1d9b77)||['',''])[0x1]['toLowerCase']();
_0x197aaa=_0x2a3768[_0x197aaa]||_0x2a3768['_default'];
_0x207a60['innerHTML']=_0x197aaa[0x1]+_0x4dc6e7['htmlPrefilter'](_0x1d9b77)+_0x197aaa[0x2];
for(_0x197aaa=_0x197aaa[0x0];
_0x197aaa--;
)_0x207a60=_0x207a60['lastChild'];
_0x4dc6e7['merge'](_0x5f22da,_0x207a60['childNodes']);
_0x207a60=_0x19cfa3['firstChild'];
_0x207a60['textContent']='';

}else _0x5f22da['push'](_0x1adb13['createTextNode'](_0x1d9b77));
_0x19cfa3['textContent']='';
for(_0x420b14=0x0;
_0x1d9b77=_0x5f22da[_0x420b14++];
)if(_0x351c80&&-0x1<_0x4dc6e7['inArray'](_0x1d9b77,_0x351c80))_0x5d9123&&_0x5d9123['push'](_0x1d9b77);
else if(_0x3a2ae8=_0x4dc6e7['contains'](_0x1d9b77['ownerDocument'],_0x1d9b77),_0x207a60=_0x5f128c(_0x19cfa3['appendChild'](_0x1d9b77),'script'),_0x3a2ae8&&_0x41f9e3(_0x207a60),_0x4678b6)for(_0x197aaa=0x0;
_0x1d9b77=_0x207a60[_0x197aaa++];
)_0x13f3ca['test'](_0x1d9b77['type']||'')&&_0x4678b6['push'](_0x1d9b77);
return _0x19cfa3;

}function _0xc7310c(){
return!0x0;

}function _0x18da60(){
return!0x1;

}function _0x2cb961(){
try{
return _0x5e4c2e['activeElement'];

}catch(_0x5dfb37){

}
}function _0x3964ad(_0x37e023,_0x298ee1,_0x9f0dff,_0x582200,_0x3ba884,_0x7d5b54){
var _0x13dda0,_0x1d06a6;
if('object'==typeof _0x298ee1){
'string'!=typeof _0x9f0dff&&(_0x582200=_0x582200||_0x9f0dff,_0x9f0dff=void 0x0);
for(_0x1d06a6 in _0x298ee1)_0x3964ad(_0x37e023,_0x1d06a6,_0x9f0dff,_0x582200,_0x298ee1[_0x1d06a6],_0x7d5b54);
return _0x37e023;

}if(null==_0x582200&&null==_0x3ba884?(_0x3ba884=_0x9f0dff,_0x582200=_0x9f0dff=void 0x0):null==_0x3ba884&&('string'==typeof _0x9f0dff?(_0x3ba884=_0x582200,_0x582200=void 0x0):(_0x3ba884=_0x582200,_0x582200=_0x9f0dff,_0x9f0dff=void 0x0)),!0x1===_0x3ba884)_0x3ba884=_0x18da60;
else if(!_0x3ba884)return _0x37e023;
return 0x1===_0x7d5b54&&(_0x13dda0=_0x3ba884,_0x3ba884=function(_0x919183){
return _0x4dc6e7()['off'](_0x919183),_0x13dda0['apply'](this,arguments);

},_0x3ba884['guid']=_0x13dda0['guid']||(_0x13dda0['guid']=_0x4dc6e7['guid']++)),_0x37e023['each'](function(){
_0x4dc6e7['event']['add'](this,_0x298ee1,_0x3ba884,_0x582200,_0x9f0dff);

});

}function _0x46dcac(_0x5e4536,_0x5b1111){
return _0x20e2af(_0x5e4536,'table')&&_0x20e2af(0xb!==_0x5b1111['nodeType']?_0x5b1111:_0x5b1111['firstChild'],'tr')?_0x4dc6e7('>tbody',_0x5e4536)[0x0]||_0x5e4536:_0x5e4536;

}function _0x1b5509(_0x1e8c5a){
return _0x1e8c5a['type']=(null!==_0x1e8c5a['getAttribute']('type'))+'/'+_0x1e8c5a['type'],_0x1e8c5a;

}function _0x5b33a6(_0x2153f9){
var _0x95ca11=_0x599fa5['exec'](_0x2153f9['type']);
return _0x95ca11?_0x2153f9['type']=_0x95ca11[0x1]:_0x2153f9['removeAttribute']('type'),_0x2153f9;

}function _0x194d4d(_0xa5aca6,_0xe08045){
var _0x141117,_0x16fc47,_0x11cb4b,_0x489f2a,_0x8a228f,_0x46a624;
if(0x1===_0xe08045['nodeType']){
if(_0x34e0e5['hasData'](_0xa5aca6)&&(_0x141117=_0x34e0e5['access'](_0xa5aca6),_0x16fc47=_0x34e0e5['set'](_0xe08045,_0x141117),_0x46a624=_0x141117['events']))for(_0x11cb4b in(delete _0x16fc47['handle'],_0x16fc47['events']={

},_0x46a624)){
_0x141117=0x0;
for(_0x16fc47=_0x46a624[_0x11cb4b]['length'];
_0x141117<_0x16fc47;
_0x141117++)_0x4dc6e7['event']['add'](_0xe08045,_0x11cb4b,_0x46a624[_0x11cb4b][_0x141117]);

}_0x8a6246['hasData'](_0xa5aca6)&&(_0x489f2a=_0x8a6246['access'](_0xa5aca6),_0x8a228f=_0x4dc6e7['extend']({

},_0x489f2a),_0x8a6246['set'](_0xe08045,_0x8a228f));

}
}function _0x48bbfd(_0x2271ae,_0x480657,_0x2e27dc,_0x2f8e27){
_0x480657=_0x3ce162['apply']([],_0x480657);
var _0x40ae93,_0x3bbcad,_0x57ea2d,_0x1074c4,_0x3c73a3=0x0,_0x5ad72b=_0x2271ae['length'],_0x5c3f5c=_0x5ad72b-0x1,_0x1ce018=_0x480657[0x0],_0x4d730c=_0x4dc6e7['isFunction'](_0x1ce018);
if(_0x4d730c||0x1<_0x5ad72b&&'string'==typeof _0x1ce018&&!_0x2c2624['checkClone']&&_0x81280a['test'](_0x1ce018))return _0x2271ae['each'](function(_0x4da866){
var _0xfcde6f=_0x2271ae['eq'](_0x4da866);
_0x4d730c&&(_0x480657[0x0]=_0x1ce018['call'](this,_0x4da866,_0xfcde6f['html']()));
_0x48bbfd(_0xfcde6f,_0x480657,_0x2e27dc,_0x2f8e27);

});
if(_0x5ad72b&&(_0x40ae93=_0x4fb9c0(_0x480657,_0x2271ae[0x0]['ownerDocument'],!0x1,_0x2271ae,_0x2f8e27),_0x3bbcad=_0x40ae93['firstChild'],0x1===_0x40ae93['childNodes']['length']&&(_0x40ae93=_0x3bbcad),_0x3bbcad||_0x2f8e27)){
_0x3bbcad=_0x4dc6e7['map'](_0x5f128c(_0x40ae93,'script'),_0x1b5509);
for(_0x57ea2d=_0x3bbcad['length'];
_0x3c73a3<_0x5ad72b;
_0x3c73a3++)_0x1074c4=_0x40ae93,_0x3c73a3!==_0x5c3f5c&&(_0x1074c4=_0x4dc6e7['clone'](_0x1074c4,!0x0,!0x0),_0x57ea2d&&_0x4dc6e7['merge'](_0x3bbcad,_0x5f128c(_0x1074c4,'script'))),_0x2e27dc['call'](_0x2271ae[_0x3c73a3],_0x1074c4,_0x3c73a3);
if(_0x57ea2d){
_0x40ae93=_0x3bbcad[_0x3bbcad['length']-0x1]['ownerDocument'];
_0x4dc6e7['map'](_0x3bbcad,_0x5b33a6);
for(_0x3c73a3=0x0;
_0x3c73a3<_0x57ea2d;
_0x3c73a3++)_0x1074c4=_0x3bbcad[_0x3c73a3],_0x13f3ca['test'](_0x1074c4['type']||'')&&!_0x34e0e5['access'](_0x1074c4,'globalEval')&&_0x4dc6e7['contains'](_0x40ae93,_0x1074c4)&&(_0x1074c4['src']?_0x4dc6e7['_evalUrl']&&_0x4dc6e7['_evalUrl'](_0x1074c4['src']):_0x22d8be(_0x1074c4['textContent']['replace'](_0x50d253,''),_0x40ae93));

}
}return _0x2271ae;

}function _0x5e9b36(_0x20cb7a,_0x3a5d13,_0x133b82){
for(var _0x2b5914=_0x3a5d13?_0x4dc6e7['filter'](_0x3a5d13,_0x20cb7a):_0x20cb7a,_0x37396c=0x0;
null!=(_0x3a5d13=_0x2b5914[_0x37396c]);
_0x37396c++)_0x133b82||0x1!==_0x3a5d13['nodeType']||_0x4dc6e7['cleanData'](_0x5f128c(_0x3a5d13)),_0x3a5d13['parentNode']&&(_0x133b82&&_0x4dc6e7['contains'](_0x3a5d13['ownerDocument'],_0x3a5d13)&&_0x41f9e3(_0x5f128c(_0x3a5d13,'script')),_0x3a5d13['parentNode']['removeChild'](_0x3a5d13));
return _0x20cb7a;

}function _0x415064(_0x550664,_0xeb62de,_0x75c814){
var _0x212433,_0x541d00,_0x3970ed,_0x32d7d5,_0x3f1513=_0x550664['style'];
return _0x75c814=_0x75c814||_0x5cb8cb(_0x550664),_0x75c814&&(_0x32d7d5=_0x75c814['getPropertyValue'](_0xeb62de)||_0x75c814[_0xeb62de],''!==_0x32d7d5||_0x4dc6e7['contains'](_0x550664['ownerDocument'],_0x550664)||(_0x32d7d5=_0x4dc6e7['style'](_0x550664,_0xeb62de)),!_0x2c2624['pixelMarginRight']()&&_0xb07ffb['test'](_0x32d7d5)&&_0x19e1e3['test'](_0xeb62de)&&(_0x212433=_0x3f1513['width'],_0x541d00=_0x3f1513['minWidth'],_0x3970ed=_0x3f1513['maxWidth'],_0x3f1513['minWidth']=_0x3f1513['maxWidth']=_0x3f1513['width']=_0x32d7d5,_0x32d7d5=_0x75c814['width'],_0x3f1513['width']=_0x212433,_0x3f1513['minWidth']=_0x541d00,_0x3f1513['maxWidth']=_0x3970ed)),void 0x0!==_0x32d7d5?_0x32d7d5+'':_0x32d7d5;

}function _0x2b0c9c(_0x1d2f39,_0x25d37d){
return{
'get':function(){
return _0x1d2f39()?void delete this['get']:(this['get']=_0x25d37d)['apply'](this,arguments);

}
};

}function _0x18648c(_0x36e6df){
var _0x230a07=_0x4dc6e7['cssProps'][_0x36e6df];
if(!_0x230a07){
var _0x230a07=_0x4dc6e7['cssProps'],_0x3c0007;
_0x2ce29f:if(_0x3c0007=_0x36e6df,!(_0x3c0007 in _0x2b97d2)){
for(var _0x596fc6=_0x3c0007[0x0]['toUpperCase']()+_0x3c0007['slice'](0x1),_0x44bf01=_0xd509c5['length'];
_0x44bf01--;
)if(_0x3c0007=_0xd509c5[_0x44bf01]+_0x596fc6,_0x3c0007 in _0x2b97d2)break _0x2ce29f;
_0x3c0007=void 0x0;

}_0x230a07=_0x230a07[_0x36e6df]=_0x3c0007||_0x36e6df;

}return _0x230a07;

}function _0x4f9df3(_0x331ffc,_0x5560dc,_0x4d3b27){
return(_0x331ffc=_0x68aa41['exec'](_0x5560dc))?Math['max'](0x0,_0x331ffc[0x2]-(_0x4d3b27||0x0))+(_0x331ffc[0x3]||'px'):_0x5560dc;

}function _0x4adcec(_0x3341b0,_0x54c665,_0x1a3f64,_0xd163dc,_0x41011c){
var _0x3409e1=0x0;
for(_0x54c665=_0x1a3f64===(_0xd163dc?'border':'content')?0x4:'width'===_0x54c665?0x1:0x0;
0x4>_0x54c665;
_0x54c665+=0x2)'margin'===_0x1a3f64&&(_0x3409e1+=_0x4dc6e7['css'](_0x3341b0,_0x1a3f64+_0x5a58c2[_0x54c665],!0x0,_0x41011c)),_0xd163dc?('content'===_0x1a3f64&&(_0x3409e1-=_0x4dc6e7['css'](_0x3341b0,'padding'+_0x5a58c2[_0x54c665],!0x0,_0x41011c)),'margin'!==_0x1a3f64&&(_0x3409e1-=_0x4dc6e7['css'](_0x3341b0,'border'+_0x5a58c2[_0x54c665]+'Width',!0x0,_0x41011c))):(_0x3409e1+=_0x4dc6e7['css'](_0x3341b0,'padding'+_0x5a58c2[_0x54c665],!0x0,_0x41011c),'padding'!==_0x1a3f64&&(_0x3409e1+=_0x4dc6e7['css'](_0x3341b0,'border'+_0x5a58c2[_0x54c665]+'Width',!0x0,_0x41011c)));
return _0x3409e1;

}function _0x23cd52(_0x418415,_0x4ae131,_0x5e914b){
var _0x240035,_0x2ba512=_0x5cb8cb(_0x418415),_0x4b6a77=_0x415064(_0x418415,_0x4ae131,_0x2ba512),_0x51ff55='border-box'===_0x4dc6e7['css'](_0x418415,'boxSizing',!0x1,_0x2ba512);
return _0xb07ffb['test'](_0x4b6a77)?_0x4b6a77:(_0x240035=_0x51ff55&&(_0x2c2624['boxSizingReliable']()||_0x4b6a77===_0x418415['style'][_0x4ae131]),'auto'===_0x4b6a77&&(_0x4b6a77=_0x418415['offset'+_0x4ae131[0x0]['toUpperCase']()+_0x4ae131['slice'](0x1)]),_0x4b6a77=parseFloat(_0x4b6a77)||0x0,_0x4b6a77+_0x4adcec(_0x418415,_0x4ae131,_0x5e914b||(_0x51ff55?'border':'content'),_0x240035,_0x2ba512)+'px');

}function _0x30696a(_0x7536ea,_0x41dff1,_0x3743cd,_0x206489,_0x195058){
return new _0x30696a['prototype']['init'](_0x7536ea,_0x41dff1,_0x3743cd,_0x206489,_0x195058);

}function _0x23cbec(){
_0x32f825&&(!0x1===_0x5e4c2e['hidden']&&_0x16d07a['requestAnimationFrame']?_0x16d07a['requestAnimationFrame'](_0x23cbec):_0x16d07a['setTimeout'](_0x23cbec,_0x4dc6e7['fx']['interval']),_0x4dc6e7['fx']['tick']());

}function _0x4a4a01(){
return _0x16d07a['setTimeout'](function(){
_0x42ca7e=void 0x0;

}),_0x42ca7e=_0x4dc6e7['now']();

}function _0x1ecc29(_0x465453,_0x38de6a){
var _0x120de4,_0x106706=0x0,_0x4fa520={
'height':_0x465453
};
for(_0x38de6a=_0x38de6a?0x1:0x0;
0x4>_0x106706;
_0x106706+=0x2-_0x38de6a)_0x120de4=_0x5a58c2[_0x106706],_0x4fa520['margin'+_0x120de4]=_0x4fa520['padding'+_0x120de4]=_0x465453;
return _0x38de6a&&(_0x4fa520['opacity']=_0x4fa520['width']=_0x465453),_0x4fa520;

}function _0x1b1a49(_0x3f8369,_0x4b6fd0,_0x3c98e2){
for(var _0x452740,_0x142a79=(_0xd2fb34['tweeners'][_0x4b6fd0]||[])['concat'](_0xd2fb34['tweeners']['*']),_0x3fc62b=0x0,_0x4217c4=_0x142a79['length'];
_0x3fc62b<_0x4217c4;
_0x3fc62b++)if(_0x452740=_0x142a79[_0x3fc62b]['call'](_0x3c98e2,_0x4b6fd0,_0x3f8369))return _0x452740;

}function _0xd2fb34(_0x1f75b9,_0x27b723,_0x46a3ea){
var _0xeaf1c3,_0x269939,_0x200876=0x0,_0x18d496=_0xd2fb34['prefilters']['length'],_0x147cc7=_0x4dc6e7['Deferred']()['always'](function(){
delete _0x180444['elem'];

}),_0x180444=function(){
if(_0x269939)return!0x1;
for(var _0x1c67f5=_0x42ca7e||_0x4a4a01(),_0x1c67f5=Math['max'](0x0,_0x29d325['startTime']+_0x29d325['duration']-_0x1c67f5),_0x35739d=0x1-(_0x1c67f5/_0x29d325['duration']||0x0),_0x29227a=0x0,_0x4c4177=_0x29d325['tweens']['length'];
_0x29227a<_0x4c4177;
_0x29227a++)_0x29d325['tweens'][_0x29227a]['run'](_0x35739d);
return _0x147cc7['notifyWith'](_0x1f75b9,[_0x29d325,_0x35739d,_0x1c67f5]),0x1>_0x35739d&&_0x4c4177?_0x1c67f5:(_0x4c4177||_0x147cc7['notifyWith'](_0x1f75b9,[_0x29d325,0x1,0x0]),_0x147cc7['resolveWith'](_0x1f75b9,[_0x29d325]),!0x1);

},_0x29d325=_0x147cc7['promise']({
'elem':_0x1f75b9,'props':_0x4dc6e7['extend']({

},_0x27b723),'opts':_0x4dc6e7['extend'](!0x0,{
'specialEasing':{

},'easing':_0x4dc6e7['easing']['_default']
},_0x46a3ea),'originalProperties':_0x27b723,'originalOptions':_0x46a3ea,'startTime':_0x42ca7e||_0x4a4a01(),'duration':_0x46a3ea['duration'],'tweens':[],'createTween':function(_0x482df3,_0xee6c03){
var _0x16a31c=_0x4dc6e7['Tween'](_0x1f75b9,_0x29d325['opts'],_0x482df3,_0xee6c03,_0x29d325['opts']['specialEasing'][_0x482df3]||_0x29d325['opts']['easing']);
return _0x29d325['tweens']['push'](_0x16a31c),_0x16a31c;

},'stop':function(_0x17daf4){
var _0xc9861d=0x0,_0x13b959=_0x17daf4?_0x29d325['tweens']['length']:0x0;
if(_0x269939)return this;
for(_0x269939=!0x0;
_0xc9861d<_0x13b959;
_0xc9861d++)_0x29d325['tweens'][_0xc9861d]['run'](0x1);
return _0x17daf4?(_0x147cc7['notifyWith'](_0x1f75b9,[_0x29d325,0x1,0x0]),_0x147cc7['resolveWith'](_0x1f75b9,[_0x29d325,_0x17daf4])):_0x147cc7['rejectWith'](_0x1f75b9,[_0x29d325,_0x17daf4]),this;

}
});
_0x27b723=_0x29d325['props'];
_0x46a3ea=_0x29d325['opts']['specialEasing'];
var _0x75cfb8,_0x1c5285,_0x1ff469,_0x22ccb7;
for(_0xeaf1c3 in _0x27b723)if(_0x75cfb8=_0x4dc6e7['camelCase'](_0xeaf1c3),_0x1c5285=_0x46a3ea[_0x75cfb8],_0x1ff469=_0x27b723[_0xeaf1c3],Array['isArray'](_0x1ff469)&&(_0x1c5285=_0x1ff469[0x1],_0x1ff469=_0x27b723[_0xeaf1c3]=_0x1ff469[0x0]),_0xeaf1c3!==_0x75cfb8&&(_0x27b723[_0x75cfb8]=_0x1ff469,delete _0x27b723[_0xeaf1c3]),_0x22ccb7=_0x4dc6e7['cssHooks'][_0x75cfb8],_0x22ccb7&&'expand'in _0x22ccb7)for(_0xeaf1c3 in(_0x1ff469=_0x22ccb7['expand'](_0x1ff469),delete _0x27b723[_0x75cfb8],_0x1ff469))_0xeaf1c3 in _0x27b723||(_0x27b723[_0xeaf1c3]=_0x1ff469[_0xeaf1c3],_0x46a3ea[_0xeaf1c3]=_0x1c5285);
else _0x46a3ea[_0x75cfb8]=_0x1c5285;
for(;
_0x200876<_0x18d496;
_0x200876++)if(_0xeaf1c3=_0xd2fb34['prefilters'][_0x200876]['call'](_0x29d325,_0x1f75b9,_0x27b723,_0x29d325['opts']))return _0x4dc6e7['isFunction'](_0xeaf1c3['stop'])&&(_0x4dc6e7['_queueHooks'](_0x29d325['elem'],_0x29d325['opts']['queue'])['stop']=_0x4dc6e7['proxy'](_0xeaf1c3['stop'],_0xeaf1c3)),_0xeaf1c3;
return _0x4dc6e7['map'](_0x27b723,_0x1b1a49,_0x29d325),_0x4dc6e7['isFunction'](_0x29d325['opts']['start'])&&_0x29d325['opts']['start']['call'](_0x1f75b9,_0x29d325),_0x29d325['progress'](_0x29d325['opts']['progress'])['done'](_0x29d325['opts']['done'],_0x29d325['opts']['complete'])['fail'](_0x29d325['opts']['fail'])['always'](_0x29d325['opts']['always']),_0x4dc6e7['fx']['timer'](_0x4dc6e7['extend'](_0x180444,{
'elem':_0x1f75b9,'anim':_0x29d325,'queue':_0x29d325['opts']['queue']
})),_0x29d325;

}function _0x260be1(_0x486a43){
return(_0x486a43['match'](_0xbbe0b1)||[])['join']('\x20');

}function _0x6fc67c(_0x941094){
return _0x941094['getAttribute']&&_0x941094['getAttribute']('class')||'';

}function _0x392a4e(_0x550720,_0x8083d1,_0x51749f,_0x2d0baf){
var _0x586ce2;
if(Array['isArray'](_0x8083d1))_0x4dc6e7['each'](_0x8083d1,function(_0x5ed1c1,_0x1d561a){
_0x51749f||_0x35a817['test'](_0x550720)?_0x2d0baf(_0x550720,_0x1d561a):_0x392a4e(_0x550720+'['+('object'==typeof _0x1d561a&&null!=_0x1d561a?_0x5ed1c1:'')+']',_0x1d561a,_0x51749f,_0x2d0baf);

});
else if(_0x51749f||'object'!==_0x4dc6e7['type'](_0x8083d1))_0x2d0baf(_0x550720,_0x8083d1);
else for(_0x586ce2 in _0x8083d1)_0x392a4e(_0x550720+'['+_0x586ce2+']',_0x8083d1[_0x586ce2],_0x51749f,_0x2d0baf);

}function _0x1beaa3(_0x21f3dd){
return function(_0x42ee52,_0x34b287){
'string'!=typeof _0x42ee52&&(_0x34b287=_0x42ee52,_0x42ee52='*');
var _0x2a5ad3,_0x5150f4=0x0,_0x4e958a=_0x42ee52['toLowerCase']()['match'](_0xbbe0b1)||[];
if(_0x4dc6e7['isFunction'](_0x34b287))for(;
_0x2a5ad3=_0x4e958a[_0x5150f4++];
)'+'===_0x2a5ad3[0x0]?(_0x2a5ad3=_0x2a5ad3['slice'](0x1)||'*',(_0x21f3dd[_0x2a5ad3]=_0x21f3dd[_0x2a5ad3]||[])['unshift'](_0x34b287)):(_0x21f3dd[_0x2a5ad3]=_0x21f3dd[_0x2a5ad3]||[])['push'](_0x34b287);

};

}function _0x372e05(_0x1b47ea,_0x1efb4e,_0x958174,_0x44b127){
function _0x11c8c3(_0x2761a9){
var _0x177046;
return _0x4a7481[_0x2761a9]=!0x0,_0x4dc6e7['each'](_0x1b47ea[_0x2761a9]||[],function(_0x821b92,_0x4f251d){
var _0x3a4b9c=_0x4f251d(_0x1efb4e,_0x958174,_0x44b127);
return'string'!=typeof _0x3a4b9c||_0x26979d||_0x4a7481[_0x3a4b9c]?_0x26979d?!(_0x177046=_0x3a4b9c):void 0x0:(_0x1efb4e['dataTypes']['unshift'](_0x3a4b9c),_0x11c8c3(_0x3a4b9c),!0x1);

}),_0x177046;

}var _0x4a7481={

},_0x26979d=_0x1b47ea===_0x59ab22;
return _0x11c8c3(_0x1efb4e['dataTypes'][0x0])||!_0x4a7481['*']&&_0x11c8c3('*');

}function _0x3d99a1(_0x34fb67,_0x55fe61){
var _0x26ed7b,_0x141f6d,_0x556c10=_0x4dc6e7['ajaxSettings']['flatOptions']||{

};
for(_0x26ed7b in _0x55fe61)void 0x0!==_0x55fe61[_0x26ed7b]&&((_0x556c10[_0x26ed7b]?_0x34fb67:_0x141f6d||(_0x141f6d={

}))[_0x26ed7b]=_0x55fe61[_0x26ed7b]);
return _0x141f6d&&_0x4dc6e7['extend'](!0x0,_0x34fb67,_0x141f6d),_0x34fb67;

}var _0x529fdf=[],_0x5e4c2e=_0x16d07a['document'],_0x3bef03=Object['getPrototypeOf'],_0x3cf4bc=_0x529fdf['slice'],_0x3ce162=_0x529fdf['concat'],_0x32942d=_0x529fdf['push'],_0x457e3f=_0x529fdf['indexOf'],_0xae441f={

},_0x34c103=_0xae441f['toString'],_0x101c54=_0xae441f['hasOwnProperty'],_0x4fb611=_0x101c54['toString'],_0x37d069=_0x4fb611['call'](Object),_0x2c2624={

},_0x4dc6e7=function(_0xd59992,_0x139733){
return new _0x4dc6e7['fn']['init'](_0xd59992,_0x139733);

},_0x18a51e=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x36f198=/^-ms-/,_0x2ae04b=/-([a-z])/g,_0x4b4c73=function(_0xaa2a0b,_0x477cae){
return _0x477cae['toUpperCase']();

};
_0x4dc6e7['fn']=_0x4dc6e7['prototype']={
'jquery':'3.2.1','constructor':_0x4dc6e7,'length':0x0,'toArray':function(){
return _0x3cf4bc['call'](this);

},'get':function(_0x4e1227){
return null==_0x4e1227?_0x3cf4bc['call'](this):0x0>_0x4e1227?this[_0x4e1227+this['length']]:this[_0x4e1227];

},'pushStack':function(_0x4ea457){
_0x4ea457=_0x4dc6e7['merge'](this['constructor'](),_0x4ea457);
return _0x4ea457['prevObject']=this,_0x4ea457;

},'each':function(_0x1745e0){
return _0x4dc6e7['each'](this,_0x1745e0);

},'map':function(_0x17b37b){
return this['pushStack'](_0x4dc6e7['map'](this,function(_0x202f76,_0x482885){
return _0x17b37b['call'](_0x202f76,_0x482885,_0x202f76);

}));

},'slice':function(){
return this['pushStack'](_0x3cf4bc['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x624dd5){
var _0x4252a3=this['length'];
_0x624dd5=+_0x624dd5+(0x0>_0x624dd5?_0x4252a3:0x0);
return this['pushStack'](0x0<=_0x624dd5&&_0x624dd5<_0x4252a3?[this[_0x624dd5]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x32942d,'sort':_0x529fdf['sort'],'splice':_0x529fdf['splice']
};
_0x4dc6e7['extend']=_0x4dc6e7['fn']['extend']=function(){
var _0x4a59c6,_0x432bd2,_0x2565c9,_0x28f296,_0xcc4694,_0xbd8db,_0x1d44d8=arguments[0x0]||{

},_0x130334=0x1,_0x32c976=arguments['length'],_0x33e1cf=!0x1;
'boolean'==typeof _0x1d44d8&&(_0x33e1cf=_0x1d44d8,_0x1d44d8=arguments[_0x130334]||{

},_0x130334++);
'object'==typeof _0x1d44d8||_0x4dc6e7['isFunction'](_0x1d44d8)||(_0x1d44d8={

});
for(_0x130334===_0x32c976&&(_0x1d44d8=this,_0x130334--);
_0x130334<_0x32c976;
_0x130334++)if(null!=(_0x4a59c6=arguments[_0x130334]))for(_0x432bd2 in _0x4a59c6)_0x2565c9=_0x1d44d8[_0x432bd2],_0x28f296=_0x4a59c6[_0x432bd2],_0x1d44d8!==_0x28f296&&(_0x33e1cf&&_0x28f296&&(_0x4dc6e7['isPlainObject'](_0x28f296)||(_0xcc4694=Array['isArray'](_0x28f296)))?(_0xcc4694?(_0xcc4694=!0x1,_0xbd8db=_0x2565c9&&Array['isArray'](_0x2565c9)?_0x2565c9:[]):_0xbd8db=_0x2565c9&&_0x4dc6e7['isPlainObject'](_0x2565c9)?_0x2565c9:{

},_0x1d44d8[_0x432bd2]=_0x4dc6e7['extend'](_0x33e1cf,_0xbd8db,_0x28f296)):void 0x0!==_0x28f296&&(_0x1d44d8[_0x432bd2]=_0x28f296));
return _0x1d44d8;

};
_0x4dc6e7['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x14700d){
throw Error(_0x14700d);

},'noop':function(){

},'isFunction':function(_0x1c126b){
return'function'===_0x4dc6e7['type'](_0x1c126b);

},'isWindow':function(_0x37a8dd){
return null!=_0x37a8dd&&_0x37a8dd===_0x37a8dd['window'];

},'isNumeric':function(_0x1dbc80){
var _0x17c6f5=_0x4dc6e7['type'](_0x1dbc80);
return('number'===_0x17c6f5||'string'===_0x17c6f5)&&!isNaN(_0x1dbc80-parseFloat(_0x1dbc80));

},'isPlainObject':function(_0x12592e){
var _0x329853,_0x59236f;
return!(!_0x12592e||'[object\x20Object]'!==_0x34c103['call'](_0x12592e))&&(!(_0x329853=_0x3bef03(_0x12592e))||(_0x59236f=_0x101c54['call'](_0x329853,'constructor')&&_0x329853['constructor'],'function'==typeof _0x59236f&&_0x4fb611['call'](_0x59236f)===_0x37d069));

},'isEmptyObject':function(_0x2c4f47){
for(var _0x2a7eb7 in _0x2c4f47)return!0x1;
return!0x0;

},'type':function(_0x241b34){
return null==_0x241b34?_0x241b34+'':'object'==typeof _0x241b34||'function'==typeof _0x241b34?_0xae441f[_0x34c103['call'](_0x241b34)]||'object':typeof _0x241b34;

},'globalEval':function(_0x381ca4){
_0x22d8be(_0x381ca4);

},'camelCase':function(_0x157601){
return _0x157601['replace'](_0x36f198,'ms-')['replace'](_0x2ae04b,_0x4b4c73);

},'each':function(_0xa29ea5,_0x560cd2){
var _0x19e2c5,_0xb388d3=0x0;
if(_0x5dcd30(_0xa29ea5))for(_0x19e2c5=_0xa29ea5['length'];
_0xb388d3<_0x19e2c5&&!0x1!==_0x560cd2['call'](_0xa29ea5[_0xb388d3],_0xb388d3,_0xa29ea5[_0xb388d3]);
_0xb388d3++);
else for(_0xb388d3 in _0xa29ea5)if(!0x1===_0x560cd2['call'](_0xa29ea5[_0xb388d3],_0xb388d3,_0xa29ea5[_0xb388d3]))break;
return _0xa29ea5;

},'trim':function(_0x1419ff){
return null==_0x1419ff?'':(_0x1419ff+'')['replace'](_0x18a51e,'');

},'makeArray':function(_0x5aedc9,_0xe967e8){
var _0x7c37fa=_0xe967e8||[];
return null!=_0x5aedc9&&(_0x5dcd30(Object(_0x5aedc9))?_0x4dc6e7['merge'](_0x7c37fa,'string'==typeof _0x5aedc9?[_0x5aedc9]:_0x5aedc9):_0x32942d['call'](_0x7c37fa,_0x5aedc9)),_0x7c37fa;

},'inArray':function(_0x5a511e,_0x25fdac,_0x3f795c){
return null==_0x25fdac?-0x1:_0x457e3f['call'](_0x25fdac,_0x5a511e,_0x3f795c);

},'merge':function(_0x1e2c60,_0x378e31){
for(var _0x5cac22=+_0x378e31['length'],_0x2105aa=0x0,_0x493afa=_0x1e2c60['length'];
_0x2105aa<_0x5cac22;
_0x2105aa++)_0x1e2c60[_0x493afa++]=_0x378e31[_0x2105aa];
return _0x1e2c60['length']=_0x493afa,_0x1e2c60;

},'grep':function(_0x3ce9c6,_0x90417f,_0x396e16){
for(var _0x368a16=[],_0x4fb965=0x0,_0x1f6e96=_0x3ce9c6['length'],_0x2f296e=!_0x396e16;
_0x4fb965<_0x1f6e96;
_0x4fb965++)_0x396e16=!_0x90417f(_0x3ce9c6[_0x4fb965],_0x4fb965),_0x396e16!==_0x2f296e&&_0x368a16['push'](_0x3ce9c6[_0x4fb965]);
return _0x368a16;

},'map':function(_0x3add77,_0x9f3830,_0x9d6734){
var _0x3dc316,_0x582ef0,_0x47c154=0x0,_0x18552e=[];
if(_0x5dcd30(_0x3add77))for(_0x3dc316=_0x3add77['length'];
_0x47c154<_0x3dc316;
_0x47c154++)_0x582ef0=_0x9f3830(_0x3add77[_0x47c154],_0x47c154,_0x9d6734),null!=_0x582ef0&&_0x18552e['push'](_0x582ef0);
else for(_0x47c154 in _0x3add77)_0x582ef0=_0x9f3830(_0x3add77[_0x47c154],_0x47c154,_0x9d6734),null!=_0x582ef0&&_0x18552e['push'](_0x582ef0);
return _0x3ce162['apply']([],_0x18552e);

},'guid':0x1,'proxy':function(_0xf1fb44,_0x2d58ac){
var _0x12f8b2,_0x597e65,_0x5ede91;
if('string'==typeof _0x2d58ac&&(_0x12f8b2=_0xf1fb44[_0x2d58ac],_0x2d58ac=_0xf1fb44,_0xf1fb44=_0x12f8b2),_0x4dc6e7['isFunction'](_0xf1fb44))return _0x597e65=_0x3cf4bc['call'](arguments,0x2),_0x5ede91=function(){
return _0xf1fb44['apply'](_0x2d58ac||this,_0x597e65['concat'](_0x3cf4bc['call'](arguments)));

},_0x5ede91['guid']=_0xf1fb44['guid']=_0xf1fb44['guid']||_0x4dc6e7['guid']++,_0x5ede91;

},'now':Date['now'],'support':_0x2c2624
});
'function'==typeof Symbol&&(_0x4dc6e7['fn'][Symbol['iterator']]=_0x529fdf[Symbol['iterator']]);
_0x4dc6e7['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x42f897,_0x4b7420){
_0xae441f['[object\x20'+_0x4b7420+']']=_0x4b7420['toLowerCase']();

});
var _0x53978e,_0x5ade21=_0x16d07a,_0x1805a5=function(_0x519ad5,_0x2b2982,_0x120fa0,_0xdee09){
var _0x67f26a,_0x4d865d,_0x324736,_0xb46ef7,_0x58c9a0,_0x267a4d=_0x2b2982&&_0x2b2982['ownerDocument'],_0x1ef1c1=_0x2b2982?_0x2b2982['nodeType']:0x9;
if(_0x120fa0=_0x120fa0||[],'string'!=typeof _0x519ad5||!_0x519ad5||0x1!==_0x1ef1c1&&0x9!==_0x1ef1c1&&0xb!==_0x1ef1c1)return _0x120fa0;
if(!_0xdee09&&((_0x2b2982?_0x2b2982['ownerDocument']||_0x2b2982:_0x577bbe)!==_0x4ce4e6&&_0x3bf886(_0x2b2982),_0x2b2982=_0x2b2982||_0x4ce4e6,_0x288870)){
if(0xb!==_0x1ef1c1&&(_0xb46ef7=_0x15b8ae['exec'](_0x519ad5)))if(_0x67f26a=_0xb46ef7[0x1])if(0x9===_0x1ef1c1){
if(!(_0x4d865d=_0x2b2982['getElementById'](_0x67f26a)))return _0x120fa0;
if(_0x4d865d['id']===_0x67f26a)return _0x120fa0['push'](_0x4d865d),_0x120fa0;

}else{
if(_0x267a4d&&(_0x4d865d=_0x267a4d['getElementById'](_0x67f26a))&&_0x3e07ec(_0x2b2982,_0x4d865d)&&_0x4d865d['id']===_0x67f26a)return _0x120fa0['push'](_0x4d865d),_0x120fa0;

}else{
if(_0xb46ef7[0x2])return _0x174fe7['apply'](_0x120fa0,_0x2b2982['getElementsByTagName'](_0x519ad5)),_0x120fa0;
if((_0x67f26a=_0xb46ef7[0x3])&&_0x4f9ae3['getElementsByClassName']&&_0x2b2982['getElementsByClassName'])return _0x174fe7['apply'](_0x120fa0,_0x2b2982['getElementsByClassName'](_0x67f26a)),_0x120fa0;

}if(_0x4f9ae3['qsa']&&!_0x451cf5[_0x519ad5+'\x20']&&(!_0x2a2e86||!_0x2a2e86['test'](_0x519ad5))){
if(0x1!==_0x1ef1c1)_0x267a4d=_0x2b2982,_0x58c9a0=_0x519ad5;
else if('object'!==_0x2b2982['nodeName']['toLowerCase']()){
(_0x324736=_0x2b2982['getAttribute']('id'))?_0x324736=_0x324736['replace'](_0x350817,_0x27b210):_0x2b2982['setAttribute']('id',_0x324736=_0x3d3b04);
_0x4d865d=_0x185de1(_0x519ad5);
for(_0x67f26a=_0x4d865d['length'];
_0x67f26a--;
)_0x4d865d[_0x67f26a]='#'+_0x324736+'\x20'+_0x52d48d(_0x4d865d[_0x67f26a]);
_0x58c9a0=_0x4d865d['join'](',');
_0x267a4d=_0x3be02b['test'](_0x519ad5)&&_0x2cc079(_0x2b2982['parentNode'])||_0x2b2982;

}if(_0x58c9a0)try{
return _0x174fe7['apply'](_0x120fa0,_0x267a4d['querySelectorAll'](_0x58c9a0)),_0x120fa0;

}catch(_0xce0675){

}finally{
_0x324736===_0x3d3b04&&_0x2b2982['removeAttribute']('id');

}
}
}return _0x39c2df(_0x519ad5['replace'](_0x84e356,'$1'),_0x2b2982,_0x120fa0,_0xdee09);

},_0x325a44=function(){
function _0x4df2ab(_0x3a5cbe,_0xd8804f){
return _0x42042e['push'](_0x3a5cbe+'\x20')>_0x19522c['cacheLength']&&delete _0x4df2ab[_0x42042e['shift']()],_0x4df2ab[_0x3a5cbe+'\x20']=_0xd8804f;

}var _0x42042e=[];
return _0x4df2ab;

},_0x2b3b3e=function(_0x182602){
return _0x182602[_0x3d3b04]=!0x0,_0x182602;

},_0x4b8ae6=function(_0x395d5d){
var _0xf33125=_0x4ce4e6['createElement']('fieldset');
try{
return!!_0x395d5d(_0xf33125);

}catch(_0x32520b){
return!0x1;

}finally{
_0xf33125['parentNode']&&_0xf33125['parentNode']['removeChild'](_0xf33125);

}
},_0x593937=function(_0x426e2a,_0xa8913d){
for(var _0x22760f=_0x426e2a['split']('|'),_0x2d19f6=_0x22760f['length'];
_0x2d19f6--;
)_0x19522c['attrHandle'][_0x22760f[_0x2d19f6]]=_0xa8913d;

},_0x283eab=function(_0x451bd6,_0x1b80d0){
var _0x574ab8=_0x1b80d0&&_0x451bd6,_0x53cd19=_0x574ab8&&0x1===_0x451bd6['nodeType']&&0x1===_0x1b80d0['nodeType']&&_0x451bd6['sourceIndex']-_0x1b80d0['sourceIndex'];
if(_0x53cd19)return _0x53cd19;
if(_0x574ab8)for(;
_0x574ab8=_0x574ab8['nextSibling'];
)if(_0x574ab8===_0x1b80d0)return-0x1;
return _0x451bd6?0x1:-0x1;

},_0x38380b=function(_0x2aa116){
return function(_0x58112f){
return'input'===_0x58112f['nodeName']['toLowerCase']()&&_0x58112f['type']===_0x2aa116;

};

},_0x35e05b=function(_0xfe8dab){
return function(_0x55ff45){
var _0x5a5ccc=_0x55ff45['nodeName']['toLowerCase']();
return('input'===_0x5a5ccc||'button'===_0x5a5ccc)&&_0x55ff45['type']===_0xfe8dab;

};

},_0x2fbe23=function(_0x177505){
return function(_0x2f635d){
return'form'in _0x2f635d?_0x2f635d['parentNode']&&!0x1===_0x2f635d['disabled']?'label'in _0x2f635d?'label'in _0x2f635d['parentNode']?_0x2f635d['parentNode']['disabled']===_0x177505:_0x2f635d['disabled']===_0x177505:_0x2f635d['isDisabled']===_0x177505||_0x2f635d['isDisabled']!==!_0x177505&&_0x28dabc(_0x2f635d)===_0x177505:_0x2f635d['disabled']===_0x177505:'label'in _0x2f635d&&_0x2f635d['disabled']===_0x177505;

};

},_0x20a268=function(_0x1c9eca){
return _0x2b3b3e(function(_0x35556a){
return _0x35556a=+_0x35556a,_0x2b3b3e(function(_0x1797d6,_0x11f975){
for(var _0x3a847b,_0x141442=_0x1c9eca([],_0x1797d6['length'],_0x35556a),_0x18ee61=_0x141442['length'];
_0x18ee61--;
)_0x1797d6[_0x3a847b=_0x141442[_0x18ee61]]&&(_0x1797d6[_0x3a847b]=!(_0x11f975[_0x3a847b]=_0x1797d6[_0x3a847b]));

});

});

},_0x2cc079=function(_0x50f629){
return _0x50f629&&'undefined'!=typeof _0x50f629['getElementsByTagName']&&_0x50f629;

},_0xaeae51=function(){

},_0x52d48d=function(_0x559813){
for(var _0x3cb481=0x0,_0x185508=_0x559813['length'],_0x30fc71='';
_0x3cb481<_0x185508;
_0x3cb481++)_0x30fc71+=_0x559813[_0x3cb481]['value'];
return _0x30fc71;

},_0x2508c4=function(_0xc76201,_0x123bc1,_0x295b93){
var _0x5ebec9=_0x123bc1['dir'],_0x5bfcc2=_0x123bc1['next'],_0x7167a4=_0x5bfcc2||_0x5ebec9,_0x1e5e78=_0x295b93&&'parentNode'===_0x7167a4,_0x3fd7a4=_0x1c1087++;
return _0x123bc1['first']?function(_0x51f7fa,_0x403000,_0x1cbef9){
for(;
_0x51f7fa=_0x51f7fa[_0x5ebec9];
)if(0x1===_0x51f7fa['nodeType']||_0x1e5e78)return _0xc76201(_0x51f7fa,_0x403000,_0x1cbef9);
return!0x1;

}:function(_0x59f0db,_0x3e6639,_0x4f3382){
var _0x1701dd,_0x41c2b3,_0x416df3,_0x5672e8=[_0x30fdeb,_0x3fd7a4];
if(_0x4f3382)for(;
_0x59f0db=_0x59f0db[_0x5ebec9];
){
if((0x1===_0x59f0db['nodeType']||_0x1e5e78)&&_0xc76201(_0x59f0db,_0x3e6639,_0x4f3382))return!0x0;

}else for(;
_0x59f0db=_0x59f0db[_0x5ebec9];
)if(0x1===_0x59f0db['nodeType']||_0x1e5e78)if(_0x416df3=_0x59f0db[_0x3d3b04]||(_0x59f0db[_0x3d3b04]={

}),_0x41c2b3=_0x416df3[_0x59f0db['uniqueID']]||(_0x416df3[_0x59f0db['uniqueID']]={

}),_0x5bfcc2&&_0x5bfcc2===_0x59f0db['nodeName']['toLowerCase']())_0x59f0db=_0x59f0db[_0x5ebec9]||_0x59f0db;
else{
if((_0x1701dd=_0x41c2b3[_0x7167a4])&&_0x1701dd[0x0]===_0x30fdeb&&_0x1701dd[0x1]===_0x3fd7a4)return _0x5672e8[0x2]=_0x1701dd[0x2];
if(_0x41c2b3[_0x7167a4]=_0x5672e8,_0x5672e8[0x2]=_0xc76201(_0x59f0db,_0x3e6639,_0x4f3382))return!0x0;

}return!0x1;

};

},_0x102f15=function(_0x449e35){
return 0x1<_0x449e35['length']?function(_0x1d04b2,_0xce9b37,_0x493cde){
for(var _0x2e8ec7=_0x449e35['length'];
_0x2e8ec7--;
)if(!_0x449e35[_0x2e8ec7](_0x1d04b2,_0xce9b37,_0x493cde))return!0x1;
return!0x0;

}:_0x449e35[0x0];

},_0x25fad4=function(_0x2565ef,_0x54a692,_0x11a8c2,_0x322aca,_0x537b99){
for(var _0x286164,_0x72d8b0=[],_0x41c312=0x0,_0x21ec2d=_0x2565ef['length'],_0x413f90=null!=_0x54a692;
_0x41c312<_0x21ec2d;
_0x41c312++)(_0x286164=_0x2565ef[_0x41c312])&&(_0x11a8c2&&!_0x11a8c2(_0x286164,_0x322aca,_0x537b99)||(_0x72d8b0['push'](_0x286164),_0x413f90&&_0x54a692['push'](_0x41c312)));
return _0x72d8b0;

},_0x19a59d=function(_0x51a086,_0x16b4b1,_0x100fb5,_0x39ebf5,_0x4e7c49,_0x5d502b){
return _0x39ebf5&&!_0x39ebf5[_0x3d3b04]&&(_0x39ebf5=_0x19a59d(_0x39ebf5)),_0x4e7c49&&!_0x4e7c49[_0x3d3b04]&&(_0x4e7c49=_0x19a59d(_0x4e7c49,_0x5d502b)),_0x2b3b3e(function(_0x2dc7d7,_0x2d8af8,_0xcbf90d,_0x5184b6){
var _0x20eb13,_0x5666ac,_0x4e7f17=[],_0x5d9dee=[],_0x282b45=_0x2d8af8['length'],_0xcfe48f;
if(!(_0xcfe48f=_0x2dc7d7)){
_0xcfe48f=_0x16b4b1||'*';
for(var _0x5803cf=_0xcbf90d['nodeType']?[_0xcbf90d]:_0xcbf90d,_0x153222=[],_0x591b1e=0x0,_0x31bfd2=_0x5803cf['length'];
_0x591b1e<_0x31bfd2;
_0x591b1e++)_0x1805a5(_0xcfe48f,_0x5803cf[_0x591b1e],_0x153222);
_0xcfe48f=_0x153222;

}_0xcfe48f=!_0x51a086||!_0x2dc7d7&&_0x16b4b1?_0xcfe48f:_0x25fad4(_0xcfe48f,_0x4e7f17,_0x51a086,_0xcbf90d,_0x5184b6);
_0x5803cf=_0x100fb5?_0x4e7c49||(_0x2dc7d7?_0x51a086:_0x282b45||_0x39ebf5)?[]:_0x2d8af8:_0xcfe48f;
if(_0x100fb5&&_0x100fb5(_0xcfe48f,_0x5803cf,_0xcbf90d,_0x5184b6),_0x39ebf5){
_0x20eb13=_0x25fad4(_0x5803cf,_0x5d9dee);
_0x39ebf5(_0x20eb13,[],_0xcbf90d,_0x5184b6);
for(_0xcbf90d=_0x20eb13['length'];
_0xcbf90d--;
)(_0x5666ac=_0x20eb13[_0xcbf90d])&&(_0x5803cf[_0x5d9dee[_0xcbf90d]]=!(_0xcfe48f[_0x5d9dee[_0xcbf90d]]=_0x5666ac));

}if(_0x2dc7d7){
if(_0x4e7c49||_0x51a086){
if(_0x4e7c49){
_0x20eb13=[];
for(_0xcbf90d=_0x5803cf['length'];
_0xcbf90d--;
)(_0x5666ac=_0x5803cf[_0xcbf90d])&&_0x20eb13['push'](_0xcfe48f[_0xcbf90d]=_0x5666ac);
_0x4e7c49(null,_0x5803cf=[],_0x20eb13,_0x5184b6);

}for(_0xcbf90d=_0x5803cf['length'];
_0xcbf90d--;
)(_0x5666ac=_0x5803cf[_0xcbf90d])&&-0x1<(_0x20eb13=_0x4e7c49?_0x3a7a17(_0x2dc7d7,_0x5666ac):_0x4e7f17[_0xcbf90d])&&(_0x2dc7d7[_0x20eb13]=!(_0x2d8af8[_0x20eb13]=_0x5666ac));

}
}else _0x5803cf=_0x25fad4(_0x5803cf===_0x2d8af8?_0x5803cf['splice'](_0x282b45,_0x5803cf['length']):_0x5803cf),_0x4e7c49?_0x4e7c49(null,_0x2d8af8,_0x5803cf,_0x5184b6):_0x174fe7['apply'](_0x2d8af8,_0x5803cf);

});

},_0x20f1f5=function(_0x194a74){
var _0x3ca333,_0x40d999,_0x184308,_0x16db23=_0x194a74['length'],_0x5e2c24=_0x19522c['relative'][_0x194a74[0x0]['type']];
_0x40d999=_0x5e2c24||_0x19522c['relative']['\x20'];
for(var _0x2fef32=_0x5e2c24?0x1:0x0,_0x3b24fc=_0x2508c4(function(_0x4dcee2){
return _0x4dcee2===_0x3ca333;

},_0x40d999,!0x0),_0x51f728=_0x2508c4(function(_0x34c259){
return-0x1<_0x3a7a17(_0x3ca333,_0x34c259);

},_0x40d999,!0x0),_0x716ac=[function(_0x5c3b0e,_0x6fc118,_0x4968ab){
_0x5c3b0e=!_0x5e2c24&&(_0x4968ab||_0x6fc118!==_0x38e6c5)||((_0x3ca333=_0x6fc118)['nodeType']?_0x3b24fc(_0x5c3b0e,_0x6fc118,_0x4968ab):_0x51f728(_0x5c3b0e,_0x6fc118,_0x4968ab));
return _0x3ca333=null,_0x5c3b0e;

}];
_0x2fef32<_0x16db23;
_0x2fef32++)if(_0x40d999=_0x19522c['relative'][_0x194a74[_0x2fef32]['type']])_0x716ac=[_0x2508c4(_0x102f15(_0x716ac),_0x40d999)];
else{
if(_0x40d999=_0x19522c['filter'][_0x194a74[_0x2fef32]['type']]['apply'](null,_0x194a74[_0x2fef32]['matches']),_0x40d999[_0x3d3b04]){
for(_0x184308=++_0x2fef32;
_0x184308<_0x16db23&&!_0x19522c['relative'][_0x194a74[_0x184308]['type']];
_0x184308++);
return _0x19a59d(0x1<_0x2fef32&&_0x102f15(_0x716ac),0x1<_0x2fef32&&_0x52d48d(_0x194a74['slice'](0x0,_0x2fef32-0x1)['concat']({
'value':'\x20'===_0x194a74[_0x2fef32-0x2]['type']?'*':''
}))['replace'](_0x84e356,'$1'),_0x40d999,_0x2fef32<_0x184308&&_0x20f1f5(_0x194a74['slice'](_0x2fef32,_0x184308)),_0x184308<_0x16db23&&_0x20f1f5(_0x194a74=_0x194a74['slice'](_0x184308)),_0x184308<_0x16db23&&_0x52d48d(_0x194a74));

}_0x716ac['push'](_0x40d999);

}return _0x102f15(_0x716ac);

},_0x63bea7,_0x4f9ae3,_0x19522c,_0x54bba8,_0x4b9bca,_0x185de1,_0x2ad6fd,_0x39c2df,_0x38e6c5,_0x3cdab6,_0x1bb314,_0x3bf886,_0x4ce4e6,_0x1f1d59,_0x288870,_0x2a2e86,_0x3bfe1f,_0x2a81dc,_0x3e07ec,_0x3d3b04='sizzle'+0x1*new Date(),_0x577bbe=_0x5ade21['document'],_0x30fdeb=0x0,_0x1c1087=0x0,_0x29a451=_0x325a44(),_0x5db68d=_0x325a44(),_0x451cf5=_0x325a44(),_0x27ad01=function(_0x5db999,_0x337987){
return _0x5db999===_0x337987&&(_0x1bb314=!0x0),0x0;

},_0x4bb30b={

}['hasOwnProperty'],_0x574020=[],_0x466673=_0x574020['pop'],_0x3ce99c=_0x574020['push'],_0x174fe7=_0x574020['push'],_0x2eb887=_0x574020['slice'],_0x3a7a17=function(_0x3693f7,_0x58f64b){
for(var _0x5e513d=0x0,_0x4cf68b=_0x3693f7['length'];
_0x5e513d<_0x4cf68b;
_0x5e513d++)if(_0x3693f7[_0x5e513d]===_0x58f64b)return _0x5e513d;
return-0x1;

},_0x11e0b2=/[\x20\t\r\n\f]+/g,_0x84e356=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x37370a=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x43c449=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x4d9103=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x10af09=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x44ab4e=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x1f8aec={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x144c81=/^(?:input|select|textarea|button)$/i,_0x156f0f=/^h\d$/i,_0x1c50ec=/^[^{
]+\{
\s*\[native \w/,_0x15b8ae=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3be02b=/[+~]/,_0xc34b37=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x3990cc=function(_0x1f78b7,_0x35b807,_0xbf89f9){
_0x1f78b7='0x'+_0x35b807-0x10000;
return _0x1f78b7!==_0x1f78b7||_0xbf89f9?_0x35b807:0x0>_0x1f78b7?String['fromCharCode'](_0x1f78b7+0x10000):String['fromCharCode'](_0x1f78b7>>0xa|0xd800,0x3ff&_0x1f78b7|0xdc00);

},_0x350817=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x27b210=function(_0x147d98,_0x5f37ce){
return _0x5f37ce?' '===_0x147d98?'�':_0x147d98['slice'](0x0,-0x1)+'\x5c'+_0x147d98['charCodeAt'](_0x147d98['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x147d98;

},_0x356fc0=function(){
_0x3bf886();

},_0x28dabc=_0x2508c4(function(_0x2202ec){
return!0x0===_0x2202ec['disabled']&&('form'in _0x2202ec||'label'in _0x2202ec);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x174fe7['apply'](_0x574020=_0x2eb887['call'](_0x577bbe['childNodes']),_0x577bbe['childNodes']),_0x574020[_0x577bbe['childNodes']['length']]['nodeType'];

}catch(_0x34b7be){
_0x174fe7={
'apply':_0x574020['length']?function(_0x4e0a9b,_0x3c3b75){
_0x3ce99c['apply'](_0x4e0a9b,_0x2eb887['call'](_0x3c3b75));

}:function(_0x489bf0,_0x277421){
for(var _0x11cc4b=_0x489bf0['length'],_0x4bc433=0x0;
_0x489bf0[_0x11cc4b++]=_0x277421[_0x4bc433++];
);
_0x489bf0['length']=_0x11cc4b-0x1;

}
};

}_0x4f9ae3=_0x1805a5['support']={

};
_0x4b9bca=_0x1805a5['isXML']=function(_0x3afb36){
_0x3afb36=_0x3afb36&&(_0x3afb36['ownerDocument']||_0x3afb36)['documentElement'];
return!!_0x3afb36&&'HTML'!==_0x3afb36['nodeName'];

};
_0x3bf886=_0x1805a5['setDocument']=function(_0x1c23fb){
var _0x2eb9d1,_0x2afad7;
_0x1c23fb=_0x1c23fb?_0x1c23fb['ownerDocument']||_0x1c23fb:_0x577bbe;
return _0x1c23fb!==_0x4ce4e6&&0x9===_0x1c23fb['nodeType']&&_0x1c23fb['documentElement']?(_0x4ce4e6=_0x1c23fb,_0x1f1d59=_0x4ce4e6['documentElement'],_0x288870=!_0x4b9bca(_0x4ce4e6),_0x577bbe!==_0x4ce4e6&&(_0x2afad7=_0x4ce4e6['defaultView'])&&_0x2afad7['top']!==_0x2afad7&&(_0x2afad7['addEventListener']?_0x2afad7['addEventListener']('unload',_0x356fc0,!0x1):_0x2afad7['attachEvent']&&_0x2afad7['attachEvent']('onunload',_0x356fc0)),_0x4f9ae3['attributes']=_0x4b8ae6(function(_0x16d7d9){
return _0x16d7d9['className']='i',!_0x16d7d9['getAttribute']('className');

}),_0x4f9ae3['getElementsByTagName']=_0x4b8ae6(function(_0x4f4ef6){
return _0x4f4ef6['appendChild'](_0x4ce4e6['createComment']('')),!_0x4f4ef6['getElementsByTagName']('*')['length'];

}),_0x4f9ae3['getElementsByClassName']=_0x1c50ec['test'](_0x4ce4e6['getElementsByClassName']),_0x4f9ae3['getById']=_0x4b8ae6(function(_0x3ed072){
return _0x1f1d59['appendChild'](_0x3ed072)['id']=_0x3d3b04,!_0x4ce4e6['getElementsByName']||!_0x4ce4e6['getElementsByName'](_0x3d3b04)['length'];

}),_0x4f9ae3['getById']?(_0x19522c['filter']['ID']=function(_0xef0a46){
var _0x4c14a3=_0xef0a46['replace'](_0xc34b37,_0x3990cc);
return function(_0x41b0be){
return _0x41b0be['getAttribute']('id')===_0x4c14a3;

};

},_0x19522c['find']['ID']=function(_0x2487c6,_0x2e5725){
if('undefined'!=typeof _0x2e5725['getElementById']&&_0x288870){
var _0x22a0b9=_0x2e5725['getElementById'](_0x2487c6);
return _0x22a0b9?[_0x22a0b9]:[];

}
}):(_0x19522c['filter']['ID']=function(_0xa8f083){
var _0xe3dc75=_0xa8f083['replace'](_0xc34b37,_0x3990cc);
return function(_0x1fe253){
return(_0x1fe253='undefined'!=typeof _0x1fe253['getAttributeNode']&&_0x1fe253['getAttributeNode']('id'))&&_0x1fe253['value']===_0xe3dc75;

};

},_0x19522c['find']['ID']=function(_0x25b86e,_0x4ea6e5){
if('undefined'!=typeof _0x4ea6e5['getElementById']&&_0x288870){
var _0x1aa101,_0x1a5bca,_0x150b22,_0x22d17d=_0x4ea6e5['getElementById'](_0x25b86e);
if(_0x22d17d){
if(_0x1aa101=_0x22d17d['getAttributeNode']('id'),_0x1aa101&&_0x1aa101['value']===_0x25b86e)return[_0x22d17d];
_0x150b22=_0x4ea6e5['getElementsByName'](_0x25b86e);
for(_0x1a5bca=0x0;
_0x22d17d=_0x150b22[_0x1a5bca++];
)if(_0x1aa101=_0x22d17d['getAttributeNode']('id'),_0x1aa101&&_0x1aa101['value']===_0x25b86e)return[_0x22d17d];

}return[];

}
}),_0x19522c['find']['TAG']=_0x4f9ae3['getElementsByTagName']?function(_0x43d15e,_0x39f02c){
return'undefined'!=typeof _0x39f02c['getElementsByTagName']?_0x39f02c['getElementsByTagName'](_0x43d15e):_0x4f9ae3['qsa']?_0x39f02c['querySelectorAll'](_0x43d15e):void 0x0;

}:function(_0x2f6371,_0x5721f1){
var _0x422f78,_0x2b2ee6=[],_0x23fe7e=0x0,_0x2ca105=_0x5721f1['getElementsByTagName'](_0x2f6371);
if('*'===_0x2f6371){
for(;
_0x422f78=_0x2ca105[_0x23fe7e++];
)0x1===_0x422f78['nodeType']&&_0x2b2ee6['push'](_0x422f78);
return _0x2b2ee6;

}return _0x2ca105;

},_0x19522c['find']['CLASS']=_0x4f9ae3['getElementsByClassName']&&function(_0x2afed3,_0x455ca5){
if('undefined'!=typeof _0x455ca5['getElementsByClassName']&&_0x288870)return _0x455ca5['getElementsByClassName'](_0x2afed3);

},_0x3bfe1f=[],_0x2a2e86=[],(_0x4f9ae3['qsa']=_0x1c50ec['test'](_0x4ce4e6['querySelectorAll']))&&(_0x4b8ae6(function(_0x412a74){
_0x1f1d59['appendChild'](_0x412a74)['innerHTML']='<a\x20id=\x27'+_0x3d3b04+'\x27></a><select\x20id=\x27'+_0x3d3b04+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x412a74['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x2a2e86['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x412a74['querySelectorAll']('[selected]')['length']||_0x2a2e86['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x412a74['querySelectorAll']('[id~='+_0x3d3b04+'-]')['length']||_0x2a2e86['push']('~=');
_0x412a74['querySelectorAll'](':checked')['length']||_0x2a2e86['push'](':checked');
_0x412a74['querySelectorAll']('a#'+_0x3d3b04+'+*')['length']||_0x2a2e86['push']('.#.+[+~]');

}),_0x4b8ae6(function(_0x712635){
_0x712635['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x8c5412=_0x4ce4e6['createElement']('input');
_0x8c5412['setAttribute']('type','hidden');
_0x712635['appendChild'](_0x8c5412)['setAttribute']('name','D');
_0x712635['querySelectorAll']('[name=d]')['length']&&_0x2a2e86['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x712635['querySelectorAll'](':enabled')['length']&&_0x2a2e86['push'](':enabled',':disabled');
_0x1f1d59['appendChild'](_0x712635)['disabled']=!0x0;
0x2!==_0x712635['querySelectorAll'](':disabled')['length']&&_0x2a2e86['push'](':enabled',':disabled');
_0x712635['querySelectorAll']('*,:x');
_0x2a2e86['push'](',.*:');

})),(_0x4f9ae3['matchesSelector']=_0x1c50ec['test'](_0x2a81dc=_0x1f1d59['matches']||_0x1f1d59['webkitMatchesSelector']||_0x1f1d59['mozMatchesSelector']||_0x1f1d59['oMatchesSelector']||_0x1f1d59['msMatchesSelector']))&&_0x4b8ae6(function(_0x12700c){
_0x4f9ae3['disconnectedMatch']=_0x2a81dc['call'](_0x12700c,'*');
_0x2a81dc['call'](_0x12700c,'[s!=\x27\x27]:x');
_0x3bfe1f['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x2a2e86=_0x2a2e86['length']&&RegExp(_0x2a2e86['join']('|')),_0x3bfe1f=_0x3bfe1f['length']&&RegExp(_0x3bfe1f['join']('|')),_0x2eb9d1=_0x1c50ec['test'](_0x1f1d59['compareDocumentPosition']),_0x3e07ec=_0x2eb9d1||_0x1c50ec['test'](_0x1f1d59['contains'])?function(_0x42af2c,_0x3cb919){
var _0x2396d9=0x9===_0x42af2c['nodeType']?_0x42af2c['documentElement']:_0x42af2c,_0x5f5102=_0x3cb919&&_0x3cb919['parentNode'];
return _0x42af2c===_0x5f5102||!(!_0x5f5102||0x1!==_0x5f5102['nodeType']||!(_0x2396d9['contains']?_0x2396d9['contains'](_0x5f5102):_0x42af2c['compareDocumentPosition']&&0x10&_0x42af2c['compareDocumentPosition'](_0x5f5102)));

}:function(_0x2f856f,_0x5cc600){
if(_0x5cc600)for(;
_0x5cc600=_0x5cc600['parentNode'];
)if(_0x5cc600===_0x2f856f)return!0x0;
return!0x1;

},_0x27ad01=_0x2eb9d1?function(_0x19652f,_0x26833b){
if(_0x19652f===_0x26833b)return _0x1bb314=!0x0,0x0;
var _0x248133=!_0x19652f['compareDocumentPosition']-!_0x26833b['compareDocumentPosition'];
return _0x248133?_0x248133:(_0x248133=(_0x19652f['ownerDocument']||_0x19652f)===(_0x26833b['ownerDocument']||_0x26833b)?_0x19652f['compareDocumentPosition'](_0x26833b):0x1,0x1&_0x248133||!_0x4f9ae3['sortDetached']&&_0x26833b['compareDocumentPosition'](_0x19652f)===_0x248133?_0x19652f===_0x4ce4e6||_0x19652f['ownerDocument']===_0x577bbe&&_0x3e07ec(_0x577bbe,_0x19652f)?-0x1:_0x26833b===_0x4ce4e6||_0x26833b['ownerDocument']===_0x577bbe&&_0x3e07ec(_0x577bbe,_0x26833b)?0x1:_0x3cdab6?_0x3a7a17(_0x3cdab6,_0x19652f)-_0x3a7a17(_0x3cdab6,_0x26833b):0x0:0x4&_0x248133?-0x1:0x1);

}:function(_0x4de194,_0x4c39cf){
if(_0x4de194===_0x4c39cf)return _0x1bb314=!0x0,0x0;
var _0x3ff752,_0xa84c3f=0x0;
_0x3ff752=_0x4de194['parentNode'];
var _0x507533=_0x4c39cf['parentNode'],_0x3c5ac9=[_0x4de194],_0xb15965=[_0x4c39cf];
if(!_0x3ff752||!_0x507533)return _0x4de194===_0x4ce4e6?-0x1:_0x4c39cf===_0x4ce4e6?0x1:_0x3ff752?-0x1:_0x507533?0x1:_0x3cdab6?_0x3a7a17(_0x3cdab6,_0x4de194)-_0x3a7a17(_0x3cdab6,_0x4c39cf):0x0;
if(_0x3ff752===_0x507533)return _0x283eab(_0x4de194,_0x4c39cf);
for(_0x3ff752=_0x4de194;
_0x3ff752=_0x3ff752['parentNode'];
)_0x3c5ac9['unshift'](_0x3ff752);
for(_0x3ff752=_0x4c39cf;
_0x3ff752=_0x3ff752['parentNode'];
)_0xb15965['unshift'](_0x3ff752);
for(;
_0x3c5ac9[_0xa84c3f]===_0xb15965[_0xa84c3f];
)_0xa84c3f++;
return _0xa84c3f?_0x283eab(_0x3c5ac9[_0xa84c3f],_0xb15965[_0xa84c3f]):_0x3c5ac9[_0xa84c3f]===_0x577bbe?-0x1:_0xb15965[_0xa84c3f]===_0x577bbe?0x1:0x0;

},_0x4ce4e6):_0x4ce4e6;

};
_0x1805a5['matches']=function(_0x36ac80,_0x92b726){
return _0x1805a5(_0x36ac80,null,null,_0x92b726);

};
_0x1805a5['matchesSelector']=function(_0x551408,_0x4ff324){
if((_0x551408['ownerDocument']||_0x551408)!==_0x4ce4e6&&_0x3bf886(_0x551408),_0x4ff324=_0x4ff324['replace'](_0x4d9103,'=\x27$1\x27]'),_0x4f9ae3['matchesSelector']&&_0x288870&&!_0x451cf5[_0x4ff324+'\x20']&&(!_0x3bfe1f||!_0x3bfe1f['test'](_0x4ff324))&&(!_0x2a2e86||!_0x2a2e86['test'](_0x4ff324)))try{
var _0x203289=_0x2a81dc['call'](_0x551408,_0x4ff324);
if(_0x203289||_0x4f9ae3['disconnectedMatch']||_0x551408['document']&&0xb!==_0x551408['document']['nodeType'])return _0x203289;

}catch(_0x2d71d3){

}return 0x0<_0x1805a5(_0x4ff324,_0x4ce4e6,null,[_0x551408])['length'];

};
_0x1805a5['contains']=function(_0xf73fc,_0x588dcf){
return(_0xf73fc['ownerDocument']||_0xf73fc)!==_0x4ce4e6&&_0x3bf886(_0xf73fc),_0x3e07ec(_0xf73fc,_0x588dcf);

};
_0x1805a5['attr']=function(_0x16cda6,_0x50e442){
(_0x16cda6['ownerDocument']||_0x16cda6)!==_0x4ce4e6&&_0x3bf886(_0x16cda6);
var _0x4bf67c=_0x19522c['attrHandle'][_0x50e442['toLowerCase']()],_0x4bf67c=_0x4bf67c&&_0x4bb30b['call'](_0x19522c['attrHandle'],_0x50e442['toLowerCase']())?_0x4bf67c(_0x16cda6,_0x50e442,!_0x288870):void 0x0;
return void 0x0!==_0x4bf67c?_0x4bf67c:_0x4f9ae3['attributes']||!_0x288870?_0x16cda6['getAttribute'](_0x50e442):(_0x4bf67c=_0x16cda6['getAttributeNode'](_0x50e442))&&_0x4bf67c['specified']?_0x4bf67c['value']:null;

};
_0x1805a5['escape']=function(_0x34cc95){
return(_0x34cc95+'')['replace'](_0x350817,_0x27b210);

};
_0x1805a5['error']=function(_0x55fc11){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x55fc11);

};
_0x1805a5['uniqueSort']=function(_0x2fcf31){
var _0x240d0b,_0x7b5bce=[],_0x12b9e7=0x0,_0x2c2277=0x0;
if(_0x1bb314=!_0x4f9ae3['detectDuplicates'],_0x3cdab6=!_0x4f9ae3['sortStable']&&_0x2fcf31['slice'](0x0),_0x2fcf31['sort'](_0x27ad01),_0x1bb314){
for(;
_0x240d0b=_0x2fcf31[_0x2c2277++];
)_0x240d0b===_0x2fcf31[_0x2c2277]&&(_0x12b9e7=_0x7b5bce['push'](_0x2c2277));
for(;
_0x12b9e7--;
)_0x2fcf31['splice'](_0x7b5bce[_0x12b9e7],0x1);

}return _0x3cdab6=null,_0x2fcf31;

};
_0x54bba8=_0x1805a5['getText']=function(_0x5e9889){
var _0x15805a,_0x18f289='',_0x58e469=0x0;
if(_0x15805a=_0x5e9889['nodeType'])if(0x1===_0x15805a||0x9===_0x15805a||0xb===_0x15805a){
if('string'==typeof _0x5e9889['textContent'])return _0x5e9889['textContent'];
for(_0x5e9889=_0x5e9889['firstChild'];
_0x5e9889;
_0x5e9889=_0x5e9889['nextSibling'])_0x18f289+=_0x54bba8(_0x5e9889);

}else{
if(0x3===_0x15805a||0x4===_0x15805a)return _0x5e9889['nodeValue'];

}else for(;
_0x15805a=_0x5e9889[_0x58e469++];
)_0x18f289+=_0x54bba8(_0x15805a);
return _0x18f289;

};
_0x19522c=_0x1805a5['selectors']={
'cacheLength':0x32,'createPseudo':_0x2b3b3e,'match':_0x1f8aec,'attrHandle':{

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
'ATTR':function(_0x4fbcb2){
return _0x4fbcb2[0x1]=_0x4fbcb2[0x1]['replace'](_0xc34b37,_0x3990cc),_0x4fbcb2[0x3]=(_0x4fbcb2[0x3]||_0x4fbcb2[0x4]||_0x4fbcb2[0x5]||'')['replace'](_0xc34b37,_0x3990cc),'~='===_0x4fbcb2[0x2]&&(_0x4fbcb2[0x3]='\x20'+_0x4fbcb2[0x3]+'\x20'),_0x4fbcb2['slice'](0x0,0x4);

},'CHILD':function(_0x286a65){
return _0x286a65[0x1]=_0x286a65[0x1]['toLowerCase'](),'nth'===_0x286a65[0x1]['slice'](0x0,0x3)?(_0x286a65[0x3]||_0x1805a5['error'](_0x286a65[0x0]),_0x286a65[0x4]=+(_0x286a65[0x4]?_0x286a65[0x5]+(_0x286a65[0x6]||0x1):0x2*('even'===_0x286a65[0x3]||'odd'===_0x286a65[0x3])),_0x286a65[0x5]=+(_0x286a65[0x7]+_0x286a65[0x8]||'odd'===_0x286a65[0x3])):_0x286a65[0x3]&&_0x1805a5['error'](_0x286a65[0x0]),_0x286a65;

},'PSEUDO':function(_0x330b3e){
var _0x2072e7,_0x48c511=!_0x330b3e[0x6]&&_0x330b3e[0x2];
return _0x1f8aec['CHILD']['test'](_0x330b3e[0x0])?null:(_0x330b3e[0x3]?_0x330b3e[0x2]=_0x330b3e[0x4]||_0x330b3e[0x5]||'':_0x48c511&&_0x10af09['test'](_0x48c511)&&(_0x2072e7=_0x185de1(_0x48c511,!0x0))&&(_0x2072e7=_0x48c511['indexOf'](')',_0x48c511['length']-_0x2072e7)-_0x48c511['length'])&&(_0x330b3e[0x0]=_0x330b3e[0x0]['slice'](0x0,_0x2072e7),_0x330b3e[0x2]=_0x48c511['slice'](0x0,_0x2072e7)),_0x330b3e['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x4a0aba){
var _0x247688=_0x4a0aba['replace'](_0xc34b37,_0x3990cc)['toLowerCase']();
return'*'===_0x4a0aba?function(){
return!0x0;

}:function(_0x1e5d36){
return _0x1e5d36['nodeName']&&_0x1e5d36['nodeName']['toLowerCase']()===_0x247688;

};

},'CLASS':function(_0x4e4b71){
var _0x3617d1=_0x29a451[_0x4e4b71+'\x20'];
return _0x3617d1||(_0x3617d1=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x4e4b71+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x29a451(_0x4e4b71,function(_0x173896){
return _0x3617d1['test']('string'==typeof _0x173896['className']&&_0x173896['className']||'undefined'!=typeof _0x173896['getAttribute']&&_0x173896['getAttribute']('class')||'');

});

},'ATTR':function(_0x67942b,_0x509ca1,_0xe132c){
return function(_0x289206){
_0x289206=_0x1805a5['attr'](_0x289206,_0x67942b);
return null==_0x289206?'!='===_0x509ca1:!_0x509ca1||(_0x289206+='','='===_0x509ca1?_0x289206===_0xe132c:'!='===_0x509ca1?_0x289206!==_0xe132c:'^='===_0x509ca1?_0xe132c&&0x0===_0x289206['indexOf'](_0xe132c):'*='===_0x509ca1?_0xe132c&&-0x1<_0x289206['indexOf'](_0xe132c):'$='===_0x509ca1?_0xe132c&&_0x289206['slice'](-_0xe132c['length'])===_0xe132c:'~='===_0x509ca1?-0x1<('\x20'+_0x289206['replace'](_0x11e0b2,'\x20')+'\x20')['indexOf'](_0xe132c):'|='===_0x509ca1&&(_0x289206===_0xe132c||_0x289206['slice'](0x0,_0xe132c['length']+0x1)===_0xe132c+'-'));

};

},'CHILD':function(_0x39bb17,_0x30547d,_0x49c0d3,_0x4572f1,_0x2d7e5b){
var _0x3aa7ee='nth'!==_0x39bb17['slice'](0x0,0x3),_0x1cd6f7='last'!==_0x39bb17['slice'](-0x4),_0xb5266='of-type'===_0x30547d;
return 0x1===_0x4572f1&&0x0===_0x2d7e5b?function(_0x3c3a74){
return!!_0x3c3a74['parentNode'];

}:function(_0x25d94d,_0x54ab89,_0x6efd17){
var _0x3e30e6,_0x5b9e65,_0x536a8c,_0x3065f4,_0xbdd6e9,_0x29a420;
_0x54ab89=_0x3aa7ee!==_0x1cd6f7?'nextSibling':'previousSibling';
var _0x4b9ecc=_0x25d94d['parentNode'],_0x2cf4a7=_0xb5266&&_0x25d94d['nodeName']['toLowerCase']();
_0x6efd17=!_0x6efd17&&!_0xb5266;
var _0x3c4378=!0x1;
if(_0x4b9ecc){
if(_0x3aa7ee){
for(;
_0x54ab89;
){
for(_0x3065f4=_0x25d94d;
_0x3065f4=_0x3065f4[_0x54ab89];
)if(_0xb5266?_0x3065f4['nodeName']['toLowerCase']()===_0x2cf4a7:0x1===_0x3065f4['nodeType'])return!0x1;
_0x29a420=_0x54ab89='only'===_0x39bb17&&!_0x29a420&&'nextSibling';

}return!0x0;

}if(_0x29a420=[_0x1cd6f7?_0x4b9ecc['firstChild']:_0x4b9ecc['lastChild']],_0x1cd6f7&&_0x6efd17){
_0x3065f4=_0x4b9ecc;
_0x536a8c=_0x3065f4[_0x3d3b04]||(_0x3065f4[_0x3d3b04]={

});
_0x5b9e65=_0x536a8c[_0x3065f4['uniqueID']]||(_0x536a8c[_0x3065f4['uniqueID']]={

});
_0x3e30e6=_0x5b9e65[_0x39bb17]||[];
_0x3c4378=(_0xbdd6e9=_0x3e30e6[0x0]===_0x30fdeb&&_0x3e30e6[0x1])&&_0x3e30e6[0x2];
for(_0x3065f4=_0xbdd6e9&&_0x4b9ecc['childNodes'][_0xbdd6e9];
_0x3065f4=++_0xbdd6e9&&_0x3065f4&&_0x3065f4[_0x54ab89]||(_0x3c4378=_0xbdd6e9=0x0)||_0x29a420['pop']();
)if(0x1===_0x3065f4['nodeType']&&++_0x3c4378&&_0x3065f4===_0x25d94d){
_0x5b9e65[_0x39bb17]=[_0x30fdeb,_0xbdd6e9,_0x3c4378];
break;

}
}else if(_0x6efd17&&(_0x3065f4=_0x25d94d,_0x536a8c=_0x3065f4[_0x3d3b04]||(_0x3065f4[_0x3d3b04]={

}),_0x5b9e65=_0x536a8c[_0x3065f4['uniqueID']]||(_0x536a8c[_0x3065f4['uniqueID']]={

}),_0x3e30e6=_0x5b9e65[_0x39bb17]||[],_0xbdd6e9=_0x3e30e6[0x0]===_0x30fdeb&&_0x3e30e6[0x1],_0x3c4378=_0xbdd6e9),!0x1===_0x3c4378)for(;
(_0x3065f4=++_0xbdd6e9&&_0x3065f4&&_0x3065f4[_0x54ab89]||(_0x3c4378=_0xbdd6e9=0x0)||_0x29a420['pop']())&&(!(_0xb5266?_0x3065f4['nodeName']['toLowerCase']()===_0x2cf4a7:0x1===_0x3065f4['nodeType'])||!++_0x3c4378||!(_0x6efd17&&(_0x536a8c=_0x3065f4[_0x3d3b04]||(_0x3065f4[_0x3d3b04]={

}),_0x5b9e65=_0x536a8c[_0x3065f4['uniqueID']]||(_0x536a8c[_0x3065f4['uniqueID']]={

}),_0x5b9e65[_0x39bb17]=[_0x30fdeb,_0x3c4378]),_0x3065f4===_0x25d94d));
);
return _0x3c4378-=_0x2d7e5b,_0x3c4378===_0x4572f1||0x0===_0x3c4378%_0x4572f1&&0x0<=_0x3c4378/_0x4572f1;

}
};

},'PSEUDO':function(_0x68b79c,_0x11c2f4){
var _0x90cbeb,_0x2c0128=_0x19522c['pseudos'][_0x68b79c]||_0x19522c['setFilters'][_0x68b79c['toLowerCase']()]||_0x1805a5['error']('unsupported\x20pseudo:\x20'+_0x68b79c);
return _0x2c0128[_0x3d3b04]?_0x2c0128(_0x11c2f4):0x1<_0x2c0128['length']?(_0x90cbeb=[_0x68b79c,_0x68b79c,'',_0x11c2f4],_0x19522c['setFilters']['hasOwnProperty'](_0x68b79c['toLowerCase']())?_0x2b3b3e(function(_0x540316,_0x9d9d3b){
for(var _0x970f0a,_0x36f73b=_0x2c0128(_0x540316,_0x11c2f4),_0xe1b47a=_0x36f73b['length'];
_0xe1b47a--;
)_0x970f0a=_0x3a7a17(_0x540316,_0x36f73b[_0xe1b47a]),_0x540316[_0x970f0a]=!(_0x9d9d3b[_0x970f0a]=_0x36f73b[_0xe1b47a]);

}):function(_0x513fbc){
return _0x2c0128(_0x513fbc,0x0,_0x90cbeb);

}):_0x2c0128;

}
},'pseudos':{
'not':_0x2b3b3e(function(_0x8ad1ef){
var _0x371c28=[],_0x36b41b=[],_0x1d882a=_0x2ad6fd(_0x8ad1ef['replace'](_0x84e356,'$1'));
return _0x1d882a[_0x3d3b04]?_0x2b3b3e(function(_0xb3796a,_0x32e9f5,_0x5564fd,_0x457ec7){
var _0x110fc7;
_0x5564fd=_0x1d882a(_0xb3796a,null,_0x457ec7,[]);
for(_0x457ec7=_0xb3796a['length'];
_0x457ec7--;
)(_0x110fc7=_0x5564fd[_0x457ec7])&&(_0xb3796a[_0x457ec7]=!(_0x32e9f5[_0x457ec7]=_0x110fc7));

}):function(_0xc35d3d,_0x184655,_0x571a6d){
return _0x371c28[0x0]=_0xc35d3d,_0x1d882a(_0x371c28,null,_0x571a6d,_0x36b41b),_0x371c28[0x0]=null,!_0x36b41b['pop']();

};

}),'has':_0x2b3b3e(function(_0x1d9508){
return function(_0x89aff6){
return 0x0<_0x1805a5(_0x1d9508,_0x89aff6)['length'];

};

}),'contains':_0x2b3b3e(function(_0x32f889){
return _0x32f889=_0x32f889['replace'](_0xc34b37,_0x3990cc),function(_0xeec7b){
return-0x1<(_0xeec7b['textContent']||_0xeec7b['innerText']||_0x54bba8(_0xeec7b))['indexOf'](_0x32f889);

};

}),'lang':_0x2b3b3e(function(_0x3a7f9a){
return _0x44ab4e['test'](_0x3a7f9a||'')||_0x1805a5['error']('unsupported\x20lang:\x20'+_0x3a7f9a),_0x3a7f9a=_0x3a7f9a['replace'](_0xc34b37,_0x3990cc)['toLowerCase'](),function(_0x450647){
var _0x38cc73;
do if(_0x38cc73=_0x288870?_0x450647['lang']:_0x450647['getAttribute']('xml:lang')||_0x450647['getAttribute']('lang'))return _0x38cc73=_0x38cc73['toLowerCase'](),_0x38cc73===_0x3a7f9a||0x0===_0x38cc73['indexOf'](_0x3a7f9a+'-');
while((_0x450647=_0x450647['parentNode'])&&0x1===_0x450647['nodeType']);
return!0x1;

};

}),'target':function(_0x2cfe88){
var _0x2a0511=_0x5ade21['location']&&_0x5ade21['location']['hash'];
return _0x2a0511&&_0x2a0511['slice'](0x1)===_0x2cfe88['id'];

},'root':function(_0x288ba7){
return _0x288ba7===_0x1f1d59;

},'focus':function(_0x2758ac){
return _0x2758ac===_0x4ce4e6['activeElement']&&(!_0x4ce4e6['hasFocus']||_0x4ce4e6['hasFocus']())&&!(!_0x2758ac['type']&&!_0x2758ac['href']&&!~_0x2758ac['tabIndex']);

},'enabled':_0x2fbe23(!0x1),'disabled':_0x2fbe23(!0x0),'checked':function(_0x140036){
var _0x5adc4e=_0x140036['nodeName']['toLowerCase']();
return'input'===_0x5adc4e&&!!_0x140036['checked']||'option'===_0x5adc4e&&!!_0x140036['selected'];

},'selected':function(_0x57e9c4){
return _0x57e9c4['parentNode']&&_0x57e9c4['parentNode']['selectedIndex'],!0x0===_0x57e9c4['selected'];

},'empty':function(_0x1ecb4d){
for(_0x1ecb4d=_0x1ecb4d['firstChild'];
_0x1ecb4d;
_0x1ecb4d=_0x1ecb4d['nextSibling'])if(0x6>_0x1ecb4d['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x5bf0ae){
return!_0x19522c['pseudos']['empty'](_0x5bf0ae);

},'header':function(_0x4bb316){
return _0x156f0f['test'](_0x4bb316['nodeName']);

},'input':function(_0x3e017d){
return _0x144c81['test'](_0x3e017d['nodeName']);

},'button':function(_0x59629a){
var _0x141aab=_0x59629a['nodeName']['toLowerCase']();
return'input'===_0x141aab&&'button'===_0x59629a['type']||'button'===_0x141aab;

},'text':function(_0xa8be0){
var _0x30c535;
return'input'===_0xa8be0['nodeName']['toLowerCase']()&&'text'===_0xa8be0['type']&&(null==(_0x30c535=_0xa8be0['getAttribute']('type'))||'text'===_0x30c535['toLowerCase']());

},'first':_0x20a268(function(){
return[0x0];

}),'last':_0x20a268(function(_0x33f348,_0x1afd5a){
return[_0x1afd5a-0x1];

}),'eq':_0x20a268(function(_0x484804,_0x13e0d7,_0x252f84){
return[0x0>_0x252f84?_0x252f84+_0x13e0d7:_0x252f84];

}),'even':_0x20a268(function(_0x1d0303,_0x505dee){
for(var _0x5751d9=0x0;
_0x5751d9<_0x505dee;
_0x5751d9+=0x2)_0x1d0303['push'](_0x5751d9);
return _0x1d0303;

}),'odd':_0x20a268(function(_0x53b705,_0x2a8495){
for(var _0x1cb131=0x1;
_0x1cb131<_0x2a8495;
_0x1cb131+=0x2)_0x53b705['push'](_0x1cb131);
return _0x53b705;

}),'lt':_0x20a268(function(_0x367e82,_0x4f3afa,_0x34cc1a){
for(_0x4f3afa=0x0>_0x34cc1a?_0x34cc1a+_0x4f3afa:_0x34cc1a;
0x0<=--_0x4f3afa;
)_0x367e82['push'](_0x4f3afa);
return _0x367e82;

}),'gt':_0x20a268(function(_0x353452,_0x37e5f4,_0x2a1fb3){
for(_0x2a1fb3=0x0>_0x2a1fb3?_0x2a1fb3+_0x37e5f4:_0x2a1fb3;
++_0x2a1fb3<_0x37e5f4;
)_0x353452['push'](_0x2a1fb3);
return _0x353452;

})
}
};
_0x19522c['pseudos']['nth']=_0x19522c['pseudos']['eq'];
for(_0x63bea7 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x19522c['pseudos'][_0x63bea7]=_0x38380b(_0x63bea7);
for(_0x63bea7 in{
'submit':!0x0,'reset':!0x0
})_0x19522c['pseudos'][_0x63bea7]=_0x35e05b(_0x63bea7);
_0xaeae51['prototype']=_0x19522c['filters']=_0x19522c['pseudos'];
_0x19522c['setFilters']=new _0xaeae51();
_0x185de1=_0x1805a5['tokenize']=function(_0x119a4e,_0x15b22b){
var _0x2ed05a,_0x37176b,_0x475782,_0x4154d2,_0x2f65d8,_0x26ad68,_0x3764b1;
if(_0x2f65d8=_0x5db68d[_0x119a4e+'\x20'])return _0x15b22b?0x0:_0x2f65d8['slice'](0x0);
_0x2f65d8=_0x119a4e;
_0x26ad68=[];
for(_0x3764b1=_0x19522c['preFilter'];
_0x2f65d8;
){
_0x2ed05a&&!(_0x37176b=_0x37370a['exec'](_0x2f65d8))||(_0x37176b&&(_0x2f65d8=_0x2f65d8['slice'](_0x37176b[0x0]['length'])||_0x2f65d8),_0x26ad68['push'](_0x475782=[]));
_0x2ed05a=!0x1;
(_0x37176b=_0x43c449['exec'](_0x2f65d8))&&(_0x2ed05a=_0x37176b['shift'](),_0x475782['push']({
'value':_0x2ed05a,'type':_0x37176b[0x0]['replace'](_0x84e356,'\x20')
}),_0x2f65d8=_0x2f65d8['slice'](_0x2ed05a['length']));
for(_0x4154d2 in _0x19522c['filter'])!(_0x37176b=_0x1f8aec[_0x4154d2]['exec'](_0x2f65d8))||_0x3764b1[_0x4154d2]&&!(_0x37176b=_0x3764b1[_0x4154d2](_0x37176b))||(_0x2ed05a=_0x37176b['shift'](),_0x475782['push']({
'value':_0x2ed05a,'type':_0x4154d2,'matches':_0x37176b
}),_0x2f65d8=_0x2f65d8['slice'](_0x2ed05a['length']));
if(!_0x2ed05a)break;

}return _0x15b22b?_0x2f65d8['length']:_0x2f65d8?_0x1805a5['error'](_0x119a4e):_0x5db68d(_0x119a4e,_0x26ad68)['slice'](0x0);

};
_0x53978e=(_0x2ad6fd=_0x1805a5['compile']=function(_0x3d8278,_0x5916b7){
var _0x527719,_0x5c4589=[],_0x572a28=[],_0x3b85d4=_0x451cf5[_0x3d8278+'\x20'];
if(!_0x3b85d4){
_0x5916b7||(_0x5916b7=_0x185de1(_0x3d8278));
for(_0x527719=_0x5916b7['length'];
_0x527719--;
)_0x3b85d4=_0x20f1f5(_0x5916b7[_0x527719]),_0x3b85d4[_0x3d3b04]?_0x5c4589['push'](_0x3b85d4):_0x572a28['push'](_0x3b85d4);
_0x527719=_0x451cf5;
var _0x53c514=0x0<_0x5c4589['length'],_0x23a747=0x0<_0x572a28['length'],_0x3b85d4=function(_0x2fe3d5,_0x19d796,_0xb16950,_0x27db4c,_0x4f422e){
var _0x145d97,_0x918edf,_0x47470e,_0x461e46=0x0,_0x397df1='0',_0x49b3ff=_0x2fe3d5&&[],_0xf4c51a=[],_0x39154b=_0x38e6c5,_0x41b0a2=_0x2fe3d5||_0x23a747&&_0x19522c['find']['TAG']('*',_0x4f422e),_0x5d8ebf=_0x30fdeb+=null==_0x39154b?0x1:Math['random']()||0.1,_0x2c1fb6=_0x41b0a2['length'];
for(_0x4f422e&&(_0x38e6c5=_0x19d796===_0x4ce4e6||_0x19d796||_0x4f422e);
_0x397df1!==_0x2c1fb6&&null!=(_0x145d97=_0x41b0a2[_0x397df1]);
_0x397df1++){
if(_0x23a747&&_0x145d97){
_0x918edf=0x0;
for(_0x19d796||_0x145d97['ownerDocument']===_0x4ce4e6||(_0x3bf886(_0x145d97),_0xb16950=!_0x288870);
_0x47470e=_0x572a28[_0x918edf++];
)if(_0x47470e(_0x145d97,_0x19d796||_0x4ce4e6,_0xb16950)){
_0x27db4c['push'](_0x145d97);
break;

}_0x4f422e&&(_0x30fdeb=_0x5d8ebf);

}_0x53c514&&((_0x145d97=!_0x47470e&&_0x145d97)&&_0x461e46--,_0x2fe3d5&&_0x49b3ff['push'](_0x145d97));

}if(_0x461e46+=_0x397df1,_0x53c514&&_0x397df1!==_0x461e46){
for(_0x918edf=0x0;
_0x47470e=_0x5c4589[_0x918edf++];
)_0x47470e(_0x49b3ff,_0xf4c51a,_0x19d796,_0xb16950);
if(_0x2fe3d5){
if(0x0<_0x461e46)for(;
_0x397df1--;
)_0x49b3ff[_0x397df1]||_0xf4c51a[_0x397df1]||(_0xf4c51a[_0x397df1]=_0x466673['call'](_0x27db4c));
_0xf4c51a=_0x25fad4(_0xf4c51a);

}_0x174fe7['apply'](_0x27db4c,_0xf4c51a);
_0x4f422e&&!_0x2fe3d5&&0x0<_0xf4c51a['length']&&0x1<_0x461e46+_0x5c4589['length']&&_0x1805a5['uniqueSort'](_0x27db4c);

}return _0x4f422e&&(_0x30fdeb=_0x5d8ebf,_0x38e6c5=_0x39154b),_0x49b3ff;

},_0x3b85d4=_0x53c514?_0x2b3b3e(_0x3b85d4):_0x3b85d4,_0x3b85d4=_0x527719(_0x3d8278,_0x3b85d4);
_0x3b85d4['selector']=_0x3d8278;

}return _0x3b85d4;

},_0x39c2df=_0x1805a5['select']=function(_0x4ed304,_0x107dbb,_0x2fd3c9,_0x50f218){
var _0xbe19e0,_0x2c4168,_0x58adb5,_0x5bff24,_0x161663,_0x57b9a4='function'==typeof _0x4ed304&&_0x4ed304,_0x1a9142=!_0x50f218&&_0x185de1(_0x4ed304=_0x57b9a4['selector']||_0x4ed304);
if(_0x2fd3c9=_0x2fd3c9||[],0x1===_0x1a9142['length']){
if(_0x2c4168=_0x1a9142[0x0]=_0x1a9142[0x0]['slice'](0x0),0x2<_0x2c4168['length']&&'ID'===(_0x58adb5=_0x2c4168[0x0])['type']&&0x9===_0x107dbb['nodeType']&&_0x288870&&_0x19522c['relative'][_0x2c4168[0x1]['type']]){
if(_0x107dbb=(_0x19522c['find']['ID'](_0x58adb5['matches'][0x0]['replace'](_0xc34b37,_0x3990cc),_0x107dbb)||[])[0x0],!_0x107dbb)return _0x2fd3c9;
_0x57b9a4&&(_0x107dbb=_0x107dbb['parentNode']);
_0x4ed304=_0x4ed304['slice'](_0x2c4168['shift']()['value']['length']);

}for(_0xbe19e0=_0x1f8aec['needsContext']['test'](_0x4ed304)?0x0:_0x2c4168['length'];
_0xbe19e0--&&!(_0x58adb5=_0x2c4168[_0xbe19e0],_0x19522c['relative'][_0x5bff24=_0x58adb5['type']]);
)if((_0x161663=_0x19522c['find'][_0x5bff24])&&(_0x50f218=_0x161663(_0x58adb5['matches'][0x0]['replace'](_0xc34b37,_0x3990cc),_0x3be02b['test'](_0x2c4168[0x0]['type'])&&_0x2cc079(_0x107dbb['parentNode'])||_0x107dbb))){
if(_0x2c4168['splice'](_0xbe19e0,0x1),_0x4ed304=_0x50f218['length']&&_0x52d48d(_0x2c4168),!_0x4ed304)return _0x174fe7['apply'](_0x2fd3c9,_0x50f218),_0x2fd3c9;
break;

}
}return(_0x57b9a4||_0x2ad6fd(_0x4ed304,_0x1a9142))(_0x50f218,_0x107dbb,!_0x288870,_0x2fd3c9,!_0x107dbb||_0x3be02b['test'](_0x4ed304)&&_0x2cc079(_0x107dbb['parentNode'])||_0x107dbb),_0x2fd3c9;

},_0x4f9ae3['sortStable']=_0x3d3b04['split']('')['sort'](_0x27ad01)['join']('')===_0x3d3b04,_0x4f9ae3['detectDuplicates']=!!_0x1bb314,_0x3bf886(),_0x4f9ae3['sortDetached']=_0x4b8ae6(function(_0x58682b){
return 0x1&_0x58682b['compareDocumentPosition'](_0x4ce4e6['createElement']('fieldset'));

}),_0x4b8ae6(function(_0x38ebf5){
return _0x38ebf5['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x38ebf5['firstChild']['getAttribute']('href');

})||_0x593937('type|href|height|width',function(_0x11bcc0,_0x5c1a75,_0x2d44fc){
if(!_0x2d44fc)return _0x11bcc0['getAttribute'](_0x5c1a75,'type'===_0x5c1a75['toLowerCase']()?0x1:0x2);

}),_0x4f9ae3['attributes']&&_0x4b8ae6(function(_0xa6d1ee){
return _0xa6d1ee['innerHTML']='<input/>',_0xa6d1ee['firstChild']['setAttribute']('value',''),''===_0xa6d1ee['firstChild']['getAttribute']('value');

})||_0x593937('value',function(_0x54a1cb,_0x46ff42,_0x534f86){
if(!_0x534f86&&'input'===_0x54a1cb['nodeName']['toLowerCase']())return _0x54a1cb['defaultValue'];

}),_0x4b8ae6(function(_0x34aeff){
return null==_0x34aeff['getAttribute']('disabled');

})||_0x593937('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x312a2a,_0x3b51fd,_0x81ae96){
var _0x24a7fd;
if(!_0x81ae96)return!0x0===_0x312a2a[_0x3b51fd]?_0x3b51fd['toLowerCase']():(_0x24a7fd=_0x312a2a['getAttributeNode'](_0x3b51fd))&&_0x24a7fd['specified']?_0x24a7fd['value']:null;

}),_0x1805a5);
_0x4dc6e7['find']=_0x53978e;
_0x4dc6e7['expr']=_0x53978e['selectors'];
_0x4dc6e7['expr'][':']=_0x4dc6e7['expr']['pseudos'];
_0x4dc6e7['uniqueSort']=_0x4dc6e7['unique']=_0x53978e['uniqueSort'];
_0x4dc6e7['text']=_0x53978e['getText'];
_0x4dc6e7['isXMLDoc']=_0x53978e['isXML'];
_0x4dc6e7['contains']=_0x53978e['contains'];
_0x4dc6e7['escapeSelector']=_0x53978e['escape'];
var _0x1ae0d5=function(_0x2d4a1f,_0x27a589,_0x3d17c3){
for(var _0x54278d=[],_0xe4fb38=void 0x0!==_0x3d17c3;
(_0x2d4a1f=_0x2d4a1f[_0x27a589])&&0x9!==_0x2d4a1f['nodeType'];
)if(0x1===_0x2d4a1f['nodeType']){
if(_0xe4fb38&&_0x4dc6e7(_0x2d4a1f)['is'](_0x3d17c3))break;
_0x54278d['push'](_0x2d4a1f);

}return _0x54278d;

},_0x19841e=function(_0x582c2b,_0x48fe14){
for(var _0x14dd09=[];
_0x582c2b;
_0x582c2b=_0x582c2b['nextSibling'])0x1===_0x582c2b['nodeType']&&_0x582c2b!==_0x48fe14&&_0x14dd09['push'](_0x582c2b);
return _0x14dd09;

},_0x5f0991=_0x4dc6e7['expr']['match']['needsContext'],_0x161687=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x408732=/^.[^:#\[\.,]*$/;
_0x4dc6e7['filter']=function(_0x4bf6da,_0x1eb97e,_0x2a4f6f){
var _0x5087b9=_0x1eb97e[0x0];
return _0x2a4f6f&&(_0x4bf6da=':not('+_0x4bf6da+')'),0x1===_0x1eb97e['length']&&0x1===_0x5087b9['nodeType']?_0x4dc6e7['find']['matchesSelector'](_0x5087b9,_0x4bf6da)?[_0x5087b9]:[]:_0x4dc6e7['find']['matches'](_0x4bf6da,_0x4dc6e7['grep'](_0x1eb97e,function(_0x5ec3af){
return 0x1===_0x5ec3af['nodeType'];

}));

};
_0x4dc6e7['fn']['extend']({
'find':function(_0x261548){
var _0x188eb3,_0x2d42f3,_0x15e29c=this['length'],_0x3fe54c=this;
if('string'!=typeof _0x261548)return this['pushStack'](_0x4dc6e7(_0x261548)['filter'](function(){
for(_0x188eb3=0x0;
_0x188eb3<_0x15e29c;
_0x188eb3++)if(_0x4dc6e7['contains'](_0x3fe54c[_0x188eb3],this))return!0x0;

}));
_0x2d42f3=this['pushStack']([]);
for(_0x188eb3=0x0;
_0x188eb3<_0x15e29c;
_0x188eb3++)_0x4dc6e7['find'](_0x261548,_0x3fe54c[_0x188eb3],_0x2d42f3);
return 0x1<_0x15e29c?_0x4dc6e7['uniqueSort'](_0x2d42f3):_0x2d42f3;

},'filter':function(_0x4c98d5){
return this['pushStack'](_0x76ad43(this,_0x4c98d5||[],!0x1));

},'not':function(_0x29466b){
return this['pushStack'](_0x76ad43(this,_0x29466b||[],!0x0));

},'is':function(_0x2e0024){
return!!_0x76ad43(this,'string'==typeof _0x2e0024&&_0x5f0991['test'](_0x2e0024)?_0x4dc6e7(_0x2e0024):_0x2e0024||[],!0x1)['length'];

}
});
var _0x4449e1,_0x22688a=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x4dc6e7['fn']['init']=function(_0x34de12,_0x26325b,_0x3af8c2){
var _0x47bbe7,_0x5d3b1f;
if(!_0x34de12)return this;
if(_0x3af8c2=_0x3af8c2||_0x4449e1,'string'==typeof _0x34de12){
if(_0x47bbe7='<'===_0x34de12[0x0]&&'>'===_0x34de12[_0x34de12['length']-0x1]&&0x3<=_0x34de12['length']?[null,_0x34de12,null]:_0x22688a['exec'](_0x34de12),!_0x47bbe7||!_0x47bbe7[0x1]&&_0x26325b)return!_0x26325b||_0x26325b['jquery']?(_0x26325b||_0x3af8c2)['find'](_0x34de12):this['constructor'](_0x26325b)['find'](_0x34de12);
if(_0x47bbe7[0x1]){
if(_0x26325b=_0x26325b instanceof _0x4dc6e7?_0x26325b[0x0]:_0x26325b,_0x4dc6e7['merge'](this,_0x4dc6e7['parseHTML'](_0x47bbe7[0x1],_0x26325b&&_0x26325b['nodeType']?_0x26325b['ownerDocument']||_0x26325b:_0x5e4c2e,!0x0)),_0x161687['test'](_0x47bbe7[0x1])&&_0x4dc6e7['isPlainObject'](_0x26325b))for(_0x47bbe7 in _0x26325b)_0x4dc6e7['isFunction'](this[_0x47bbe7])?this[_0x47bbe7](_0x26325b[_0x47bbe7]):this['attr'](_0x47bbe7,_0x26325b[_0x47bbe7]);
return this;

}return _0x5d3b1f=_0x5e4c2e['getElementById'](_0x47bbe7[0x2]),_0x5d3b1f&&(this[0x0]=_0x5d3b1f,this['length']=0x1),this;

}return _0x34de12['nodeType']?(this[0x0]=_0x34de12,this['length']=0x1,this):_0x4dc6e7['isFunction'](_0x34de12)?void 0x0!==_0x3af8c2['ready']?_0x3af8c2['ready'](_0x34de12):_0x34de12(_0x4dc6e7):_0x4dc6e7['makeArray'](_0x34de12,this);

})['prototype']=_0x4dc6e7['fn'];
_0x4449e1=_0x4dc6e7(_0x5e4c2e);
var _0x444cdd=/^(?:parents|prev(?:Until|All))/,_0x4063b6={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x4dc6e7['fn']['extend']({
'has':function(_0x167df2){
var _0x220194=_0x4dc6e7(_0x167df2,this),_0x110f5e=_0x220194['length'];
return this['filter'](function(){
for(var _0x39250e=0x0;
_0x39250e<_0x110f5e;
_0x39250e++)if(_0x4dc6e7['contains'](this,_0x220194[_0x39250e]))return!0x0;

});

},'closest':function(_0xb0ae75,_0x5abce0){
var _0x411770,_0x319e79=0x0,_0x1f713c=this['length'],_0x2d90bd=[],_0x47f146='string'!=typeof _0xb0ae75&&_0x4dc6e7(_0xb0ae75);
if(!_0x5f0991['test'](_0xb0ae75))for(;
_0x319e79<_0x1f713c;
_0x319e79++)for(_0x411770=this[_0x319e79];
_0x411770&&_0x411770!==_0x5abce0;
_0x411770=_0x411770['parentNode'])if(0xb>_0x411770['nodeType']&&(_0x47f146?-0x1<_0x47f146['index'](_0x411770):0x1===_0x411770['nodeType']&&_0x4dc6e7['find']['matchesSelector'](_0x411770,_0xb0ae75))){
_0x2d90bd['push'](_0x411770);
break;

}return this['pushStack'](0x1<_0x2d90bd['length']?_0x4dc6e7['uniqueSort'](_0x2d90bd):_0x2d90bd);

},'index':function(_0x5c9abb){
return _0x5c9abb?'string'==typeof _0x5c9abb?_0x457e3f['call'](_0x4dc6e7(_0x5c9abb),this[0x0]):_0x457e3f['call'](this,_0x5c9abb['jquery']?_0x5c9abb[0x0]:_0x5c9abb):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x134eed,_0x220454){
return this['pushStack'](_0x4dc6e7['uniqueSort'](_0x4dc6e7['merge'](this['get'](),_0x4dc6e7(_0x134eed,_0x220454))));

},'addBack':function(_0x2bdcba){
return this['add'](null==_0x2bdcba?this['prevObject']:this['prevObject']['filter'](_0x2bdcba));

}
});
_0x4dc6e7['each']({
'parent':function(_0x593421){
return(_0x593421=_0x593421['parentNode'])&&0xb!==_0x593421['nodeType']?_0x593421:null;

},'parents':function(_0x13d925){
return _0x1ae0d5(_0x13d925,'parentNode');

},'parentsUntil':function(_0xaa60cc,_0x4c6383,_0x396cee){
return _0x1ae0d5(_0xaa60cc,'parentNode',_0x396cee);

},'next':function(_0x19df88){
return _0x550faf(_0x19df88,'nextSibling');

},'prev':function(_0x7d1e7b){
return _0x550faf(_0x7d1e7b,'previousSibling');

},'nextAll':function(_0x14a5cb){
return _0x1ae0d5(_0x14a5cb,'nextSibling');

},'prevAll':function(_0x392745){
return _0x1ae0d5(_0x392745,'previousSibling');

},'nextUntil':function(_0x182c82,_0x11ce7e,_0x443092){
return _0x1ae0d5(_0x182c82,'nextSibling',_0x443092);

},'prevUntil':function(_0x2ae430,_0x1e4866,_0x3b75b6){
return _0x1ae0d5(_0x2ae430,'previousSibling',_0x3b75b6);

},'siblings':function(_0x23e6f5){
return _0x19841e((_0x23e6f5['parentNode']||{

})['firstChild'],_0x23e6f5);

},'children':function(_0x29a5e3){
return _0x19841e(_0x29a5e3['firstChild']);

},'contents':function(_0x379c13){
return _0x20e2af(_0x379c13,'iframe')?_0x379c13['contentDocument']:(_0x20e2af(_0x379c13,'template')&&(_0x379c13=_0x379c13['content']||_0x379c13),_0x4dc6e7['merge']([],_0x379c13['childNodes']));

}
},function(_0x158797,_0x148ffe){
_0x4dc6e7['fn'][_0x158797]=function(_0x2be419,_0x2e5067){
var _0x4d4851=_0x4dc6e7['map'](this,_0x148ffe,_0x2be419);
return'Until'!==_0x158797['slice'](-0x5)&&(_0x2e5067=_0x2be419),_0x2e5067&&'string'==typeof _0x2e5067&&(_0x4d4851=_0x4dc6e7['filter'](_0x2e5067,_0x4d4851)),0x1<this['length']&&(_0x4063b6[_0x158797]||_0x4dc6e7['uniqueSort'](_0x4d4851),_0x444cdd['test'](_0x158797)&&_0x4d4851['reverse']()),this['pushStack'](_0x4d4851);

};

});
var _0xbbe0b1=/[^\x20\t\r\n\f]+/g;
_0x4dc6e7['Callbacks']=function(_0x1e44fb){
var _0x32376f;
if('string'==typeof _0x1e44fb){
var _0x3e7739={

};
_0x32376f=(_0x4dc6e7['each'](_0x1e44fb['match'](_0xbbe0b1)||[],function(_0x13d07a,_0x4654ed){
_0x3e7739[_0x4654ed]=!0x0;

}),_0x3e7739);

}else _0x32376f=_0x4dc6e7['extend']({

},_0x1e44fb);
_0x1e44fb=_0x32376f;
var _0x1c037d,_0x884a9e,_0x1c42f7,_0x1202b4,_0x10d78a=[],_0x4a182d=[],_0xd56b8=-0x1,_0x4dc22e=function(){
_0x1202b4=_0x1202b4||_0x1e44fb['once'];
for(_0x1c42f7=_0x1c037d=!0x0;
_0x4a182d['length'];
_0xd56b8=-0x1)for(_0x884a9e=_0x4a182d['shift']();
++_0xd56b8<_0x10d78a['length'];
)!0x1===_0x10d78a[_0xd56b8]['apply'](_0x884a9e[0x0],_0x884a9e[0x1])&&_0x1e44fb['stopOnFalse']&&(_0xd56b8=_0x10d78a['length'],_0x884a9e=!0x1);
_0x1e44fb['memory']||(_0x884a9e=!0x1);
_0x1c037d=!0x1;
_0x1202b4&&(_0x10d78a=_0x884a9e?[]:'');

},_0x509ee7={
'add':function(){
return _0x10d78a&&(_0x884a9e&&!_0x1c037d&&(_0xd56b8=_0x10d78a['length']-0x1,_0x4a182d['push'](_0x884a9e)),function _0x21f204(_0x29e888){
_0x4dc6e7['each'](_0x29e888,function(_0x28d167,_0x4c0c2d){
_0x4dc6e7['isFunction'](_0x4c0c2d)?_0x1e44fb['unique']&&_0x509ee7['has'](_0x4c0c2d)||_0x10d78a['push'](_0x4c0c2d):_0x4c0c2d&&_0x4c0c2d['length']&&'string'!==_0x4dc6e7['type'](_0x4c0c2d)&&_0x21f204(_0x4c0c2d);

});

}(arguments),_0x884a9e&&!_0x1c037d&&_0x4dc22e()),this;

},'remove':function(){
return _0x4dc6e7['each'](arguments,function(_0x3dfa9a,_0x47ed7f){
for(var _0x2e8c63;
-0x1<(_0x2e8c63=_0x4dc6e7['inArray'](_0x47ed7f,_0x10d78a,_0x2e8c63));
)_0x10d78a['splice'](_0x2e8c63,0x1),_0x2e8c63<=_0xd56b8&&_0xd56b8--;

}),this;

},'has':function(_0x18d6ab){
return _0x18d6ab?-0x1<_0x4dc6e7['inArray'](_0x18d6ab,_0x10d78a):0x0<_0x10d78a['length'];

},'empty':function(){
return _0x10d78a&&(_0x10d78a=[]),this;

},'disable':function(){
return _0x1202b4=_0x4a182d=[],_0x10d78a=_0x884a9e='',this;

},'disabled':function(){
return!_0x10d78a;

},'lock':function(){
return _0x1202b4=_0x4a182d=[],_0x884a9e||_0x1c037d||(_0x10d78a=_0x884a9e=''),this;

},'locked':function(){
return!!_0x1202b4;

},'fireWith':function(_0x48adda,_0x2513bb){
return _0x1202b4||(_0x2513bb=_0x2513bb||[],_0x2513bb=[_0x48adda,_0x2513bb['slice']?_0x2513bb['slice']():_0x2513bb],_0x4a182d['push'](_0x2513bb),_0x1c037d||_0x4dc22e()),this;

},'fire':function(){
return _0x509ee7['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x1c42f7;

}
};
return _0x509ee7;

};
_0x4dc6e7['extend']({
'Deferred':function(_0x137a28){
var _0x2bbbfa=[['notify','progress',_0x4dc6e7['Callbacks']('memory'),_0x4dc6e7['Callbacks']('memory'),0x2],['resolve','done',_0x4dc6e7['Callbacks']('once\x20memory'),_0x4dc6e7['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x4dc6e7['Callbacks']('once\x20memory'),_0x4dc6e7['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2b4eb4='pending',_0x151d61={
'state':function(){
return _0x2b4eb4;

},'always':function(){
return _0x55dfea['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x2d2f07){
return _0x151d61['then'](null,_0x2d2f07);

},'pipe':function(){
var _0x38b989=arguments;
return _0x4dc6e7['Deferred'](function(_0x5e0408){
_0x4dc6e7['each'](_0x2bbbfa,function(_0x49e61c,_0x48ff54){
var _0xfce3ea=_0x4dc6e7['isFunction'](_0x38b989[_0x48ff54[0x4]])&&_0x38b989[_0x48ff54[0x4]];
_0x55dfea[_0x48ff54[0x1]](function(){
var _0x11fdfc=_0xfce3ea&&_0xfce3ea['apply'](this,arguments);
_0x11fdfc&&_0x4dc6e7['isFunction'](_0x11fdfc['promise'])?_0x11fdfc['promise']()['progress'](_0x5e0408['notify'])['done'](_0x5e0408['resolve'])['fail'](_0x5e0408['reject']):_0x5e0408[_0x48ff54[0x0]+'With'](this,_0xfce3ea?[_0x11fdfc]:arguments);

});

});
_0x38b989=null;

})['promise']();

},'then':function(_0x4b883d,_0x4afe3b,_0x2d3854){
function _0x2b4437(_0x1f9543,_0x5a2a19,_0x2acfb4,_0x16116d){
return function(){
var _0x5c97e6=this,_0x5d21b3=arguments,_0x157367=function(){
var _0x500235,_0x2adb9e;
if(!(_0x1f9543<_0x8a4ecf)){
if(_0x500235=_0x2acfb4['apply'](_0x5c97e6,_0x5d21b3),_0x500235===_0x5a2a19['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2adb9e=_0x500235&&('object'==typeof _0x500235||'function'==typeof _0x500235)&&_0x500235['then'];
_0x4dc6e7['isFunction'](_0x2adb9e)?_0x16116d?_0x2adb9e['call'](_0x500235,_0x2b4437(_0x8a4ecf,_0x5a2a19,_0x47097c,_0x16116d),_0x2b4437(_0x8a4ecf,_0x5a2a19,_0x276d3c,_0x16116d)):(_0x8a4ecf++,_0x2adb9e['call'](_0x500235,_0x2b4437(_0x8a4ecf,_0x5a2a19,_0x47097c,_0x16116d),_0x2b4437(_0x8a4ecf,_0x5a2a19,_0x276d3c,_0x16116d),_0x2b4437(_0x8a4ecf,_0x5a2a19,_0x47097c,_0x5a2a19['notifyWith']))):(_0x2acfb4!==_0x47097c&&(_0x5c97e6=void 0x0,_0x5d21b3=[_0x500235]),(_0x16116d||_0x5a2a19['resolveWith'])(_0x5c97e6,_0x5d21b3));

}
},_0xfdb09f=_0x16116d?_0x157367:function(){
try{
_0x157367();

}catch(_0x58e878){
_0x4dc6e7['Deferred']['exceptionHook']&&_0x4dc6e7['Deferred']['exceptionHook'](_0x58e878,_0xfdb09f['stackTrace']),_0x1f9543+0x1>=_0x8a4ecf&&(_0x2acfb4!==_0x276d3c&&(_0x5c97e6=void 0x0,_0x5d21b3=[_0x58e878]),_0x5a2a19['rejectWith'](_0x5c97e6,_0x5d21b3));

}
};
_0x1f9543?_0xfdb09f():(_0x4dc6e7['Deferred']['getStackHook']&&(_0xfdb09f['stackTrace']=_0x4dc6e7['Deferred']['getStackHook']()),_0x16d07a['setTimeout'](_0xfdb09f));

};

}var _0x8a4ecf=0x0;
return _0x4dc6e7['Deferred'](function(_0x21dc63){
_0x2bbbfa[0x0][0x3]['add'](_0x2b4437(0x0,_0x21dc63,_0x4dc6e7['isFunction'](_0x2d3854)?_0x2d3854:_0x47097c,_0x21dc63['notifyWith']));
_0x2bbbfa[0x1][0x3]['add'](_0x2b4437(0x0,_0x21dc63,_0x4dc6e7['isFunction'](_0x4b883d)?_0x4b883d:_0x47097c));
_0x2bbbfa[0x2][0x3]['add'](_0x2b4437(0x0,_0x21dc63,_0x4dc6e7['isFunction'](_0x4afe3b)?_0x4afe3b:_0x276d3c));

})['promise']();

},'promise':function(_0x2ff5cb){
return null!=_0x2ff5cb?_0x4dc6e7['extend'](_0x2ff5cb,_0x151d61):_0x151d61;

}
},_0x55dfea={

};
return _0x4dc6e7['each'](_0x2bbbfa,function(_0x73c584,_0x45873d){
var _0x3cf69a=_0x45873d[0x2],_0x5ea570=_0x45873d[0x5];
_0x151d61[_0x45873d[0x1]]=_0x3cf69a['add'];
_0x5ea570&&_0x3cf69a['add'](function(){
_0x2b4eb4=_0x5ea570;

},_0x2bbbfa[0x3-_0x73c584][0x2]['disable'],_0x2bbbfa[0x0][0x2]['lock']);
_0x3cf69a['add'](_0x45873d[0x3]['fire']);
_0x55dfea[_0x45873d[0x0]]=function(){
return _0x55dfea[_0x45873d[0x0]+'With'](this===_0x55dfea?void 0x0:this,arguments),this;

};
_0x55dfea[_0x45873d[0x0]+'With']=_0x3cf69a['fireWith'];

}),_0x151d61['promise'](_0x55dfea),_0x137a28&&_0x137a28['call'](_0x55dfea,_0x55dfea),_0x55dfea;

},'when':function(_0x2d9b37){
var _0x529eab=arguments['length'],_0x52dbac=_0x529eab,_0x12c982=Array(_0x52dbac),_0xb15734=_0x3cf4bc['call'](arguments),_0x7e123e=_0x4dc6e7['Deferred'](),_0x3b7bdf=function(_0x28b2fd){
return function(_0x125770){
_0x12c982[_0x28b2fd]=this;
_0xb15734[_0x28b2fd]=0x1<arguments['length']?_0x3cf4bc['call'](arguments):_0x125770;
--_0x529eab||_0x7e123e['resolveWith'](_0x12c982,_0xb15734);

};

};
if(0x1>=_0x529eab&&(_0x5681de(_0x2d9b37,_0x7e123e['done'](_0x3b7bdf(_0x52dbac))['resolve'],_0x7e123e['reject'],!_0x529eab),'pending'===_0x7e123e['state']()||_0x4dc6e7['isFunction'](_0xb15734[_0x52dbac]&&_0xb15734[_0x52dbac]['then'])))return _0x7e123e['then']();
for(;
_0x52dbac--;
)_0x5681de(_0xb15734[_0x52dbac],_0x3b7bdf(_0x52dbac),_0x7e123e['reject']);
return _0x7e123e['promise']();

}
});
var _0x119041=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x4dc6e7['Deferred']['exceptionHook']=function(_0x35b5ca,_0x559fe9){
_0x16d07a['console']&&_0x16d07a['console']['warn']&&_0x35b5ca&&_0x119041['test'](_0x35b5ca['name'])&&_0x16d07a['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x35b5ca['message'],_0x35b5ca['stack'],_0x559fe9);

};
_0x4dc6e7['readyException']=function(_0x46ea36){
_0x16d07a['setTimeout'](function(){
throw _0x46ea36;

});

};
var _0xccf096=_0x4dc6e7['Deferred']();
_0x4dc6e7['fn']['ready']=function(_0xae0132){
return _0xccf096['then'](_0xae0132)['catch'](function(_0x5464aa){
_0x4dc6e7['readyException'](_0x5464aa);

}),this;

};
_0x4dc6e7['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x527999){
(!0x0===_0x527999?--_0x4dc6e7['readyWait']:_0x4dc6e7['isReady'])||(_0x4dc6e7['isReady']=!0x0,!0x0!==_0x527999&&0x0<--_0x4dc6e7['readyWait']||_0xccf096['resolveWith'](_0x5e4c2e,[_0x4dc6e7]));

}
});
_0x4dc6e7['ready']['then']=_0xccf096['then'];
'complete'===_0x5e4c2e['readyState']||'loading'!==_0x5e4c2e['readyState']&&!_0x5e4c2e['documentElement']['doScroll']?_0x16d07a['setTimeout'](_0x4dc6e7['ready']):(_0x5e4c2e['addEventListener']('DOMContentLoaded',_0x38ca3),_0x16d07a['addEventListener']('load',_0x38ca3));
var _0x2de0a4=function(_0x2c495c,_0x24e1bf,_0x32f616,_0x34c66c,_0x15bd4c,_0x1a91fd,_0x143597){
var _0x2c724a=0x0,_0x3c0a0c=_0x2c495c['length'],_0x5b3050=null==_0x32f616;
if('object'===_0x4dc6e7['type'](_0x32f616))for(_0x2c724a in(_0x15bd4c=!0x0,_0x32f616))_0x2de0a4(_0x2c495c,_0x24e1bf,_0x2c724a,_0x32f616[_0x2c724a],!0x0,_0x1a91fd,_0x143597);
else if(void 0x0!==_0x34c66c&&(_0x15bd4c=!0x0,_0x4dc6e7['isFunction'](_0x34c66c)||(_0x143597=!0x0),_0x5b3050&&(_0x143597?(_0x24e1bf['call'](_0x2c495c,_0x34c66c),_0x24e1bf=null):(_0x5b3050=_0x24e1bf,_0x24e1bf=function(_0x19b76f,_0x242851,_0xefe64b){
return _0x5b3050['call'](_0x4dc6e7(_0x19b76f),_0xefe64b);

})),_0x24e1bf))for(;
_0x2c724a<_0x3c0a0c;
_0x2c724a++)_0x24e1bf(_0x2c495c[_0x2c724a],_0x32f616,_0x143597?_0x34c66c:_0x34c66c['call'](_0x2c495c[_0x2c724a],_0x2c724a,_0x24e1bf(_0x2c495c[_0x2c724a],_0x32f616)));
return _0x15bd4c?_0x2c495c:_0x5b3050?_0x24e1bf['call'](_0x2c495c):_0x3c0a0c?_0x24e1bf(_0x2c495c[0x0],_0x32f616):_0x1a91fd;

},_0x53aff7=function(_0x132f98){
return 0x1===_0x132f98['nodeType']||0x9===_0x132f98['nodeType']||!+_0x132f98['nodeType'];

};
_0x3e1af6['uid']=0x1;
_0x3e1af6['prototype']={
'cache':function(_0x24243b){
var _0x485a05=_0x24243b[this['expando']];
return _0x485a05||(_0x485a05={

},_0x53aff7(_0x24243b)&&(_0x24243b['nodeType']?_0x24243b[this['expando']]=_0x485a05:Object['defineProperty'](_0x24243b,this['expando'],{
'value':_0x485a05,'configurable':!0x0
}))),_0x485a05;

},'set':function(_0x57e662,_0x5e5977,_0x4ae91b){
var _0x4de986;
_0x57e662=this['cache'](_0x57e662);
if('string'==typeof _0x5e5977)_0x57e662[_0x4dc6e7['camelCase'](_0x5e5977)]=_0x4ae91b;
else for(_0x4de986 in _0x5e5977)_0x57e662[_0x4dc6e7['camelCase'](_0x4de986)]=_0x5e5977[_0x4de986];
return _0x57e662;

},'get':function(_0x142f34,_0x5d5a2e){
return void 0x0===_0x5d5a2e?this['cache'](_0x142f34):_0x142f34[this['expando']]&&_0x142f34[this['expando']][_0x4dc6e7['camelCase'](_0x5d5a2e)];

},'access':function(_0x164108,_0x59ab16,_0x422217){
return void 0x0===_0x59ab16||_0x59ab16&&'string'==typeof _0x59ab16&&void 0x0===_0x422217?this['get'](_0x164108,_0x59ab16):(this['set'](_0x164108,_0x59ab16,_0x422217),void 0x0!==_0x422217?_0x422217:_0x59ab16);

},'remove':function(_0x1de337,_0x41f1e2){
var _0x336b1d,_0x105dec=_0x1de337[this['expando']];
if(void 0x0!==_0x105dec){
if(void 0x0!==_0x41f1e2){
Array['isArray'](_0x41f1e2)?_0x41f1e2=_0x41f1e2['map'](_0x4dc6e7['camelCase']):(_0x41f1e2=_0x4dc6e7['camelCase'](_0x41f1e2),_0x41f1e2=_0x41f1e2 in _0x105dec?[_0x41f1e2]:_0x41f1e2['match'](_0xbbe0b1)||[]);
for(_0x336b1d=_0x41f1e2['length'];
_0x336b1d--;
)delete _0x105dec[_0x41f1e2[_0x336b1d]];

}(void 0x0===_0x41f1e2||_0x4dc6e7['isEmptyObject'](_0x105dec))&&(_0x1de337['nodeType']?_0x1de337[this['expando']]=void 0x0:delete _0x1de337[this['expando']]);

}
},'hasData':function(_0x3a66fa){
_0x3a66fa=_0x3a66fa[this['expando']];
return void 0x0!==_0x3a66fa&&!_0x4dc6e7['isEmptyObject'](_0x3a66fa);

}
};
var _0x34e0e5=new _0x3e1af6(),_0x8a6246=new _0x3e1af6(),_0x1efc7c=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x26f6d3=/[A-Z]/g;
_0x4dc6e7['extend']({
'hasData':function(_0x5f4a86){
return _0x8a6246['hasData'](_0x5f4a86)||_0x34e0e5['hasData'](_0x5f4a86);

},'data':function(_0x21e158,_0x3064c6,_0x272e7a){
return _0x8a6246['access'](_0x21e158,_0x3064c6,_0x272e7a);

},'removeData':function(_0xf8e839,_0x5f0d62){
_0x8a6246['remove'](_0xf8e839,_0x5f0d62);

},'_data':function(_0x446bbb,_0x3e7e6c,_0x5ef88e){
return _0x34e0e5['access'](_0x446bbb,_0x3e7e6c,_0x5ef88e);

},'_removeData':function(_0x17c857,_0x314ee4){
_0x34e0e5['remove'](_0x17c857,_0x314ee4);

}
});
_0x4dc6e7['fn']['extend']({
'data':function(_0x3e890c,_0x23dd54){
var _0x49375c,_0x172a0c,_0xa91dde,_0x3610a2=this[0x0],_0x172ac1=_0x3610a2&&_0x3610a2['attributes'];
if(void 0x0===_0x3e890c){
if(this['length']&&(_0xa91dde=_0x8a6246['get'](_0x3610a2),0x1===_0x3610a2['nodeType']&&!_0x34e0e5['get'](_0x3610a2,'hasDataAttrs'))){
for(_0x49375c=_0x172ac1['length'];
_0x49375c--;
)_0x172ac1[_0x49375c]&&(_0x172a0c=_0x172ac1[_0x49375c]['name'],0x0===_0x172a0c['indexOf']('data-')&&(_0x172a0c=_0x4dc6e7['camelCase'](_0x172a0c['slice'](0x5)),_0x4dfd96(_0x3610a2,_0x172a0c,_0xa91dde[_0x172a0c])));
_0x34e0e5['set'](_0x3610a2,'hasDataAttrs',!0x0);

}return _0xa91dde;

}return'object'==typeof _0x3e890c?this['each'](function(){
_0x8a6246['set'](this,_0x3e890c);

}):_0x2de0a4(this,function(_0x43c549){
var _0x141231;
if(_0x3610a2&&void 0x0===_0x43c549){
if((_0x141231=_0x8a6246['get'](_0x3610a2,_0x3e890c),void 0x0!==_0x141231)||(_0x141231=_0x4dfd96(_0x3610a2,_0x3e890c),void 0x0!==_0x141231))return _0x141231;

}else this['each'](function(){
_0x8a6246['set'](this,_0x3e890c,_0x43c549);

});

},null,_0x23dd54,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x3cd44e){
return this['each'](function(){
_0x8a6246['remove'](this,_0x3cd44e);

});

}
});
_0x4dc6e7['extend']({
'queue':function(_0x43be5b,_0x14696e,_0x375e54){
var _0x2e0d9f;
if(_0x43be5b)return _0x14696e=(_0x14696e||'fx')+'queue',_0x2e0d9f=_0x34e0e5['get'](_0x43be5b,_0x14696e),_0x375e54&&(!_0x2e0d9f||Array['isArray'](_0x375e54)?_0x2e0d9f=_0x34e0e5['access'](_0x43be5b,_0x14696e,_0x4dc6e7['makeArray'](_0x375e54)):_0x2e0d9f['push'](_0x375e54)),_0x2e0d9f||[];

},'dequeue':function(_0x3a6e3b,_0x342b84){
_0x342b84=_0x342b84||'fx';
var _0x12e94f=_0x4dc6e7['queue'](_0x3a6e3b,_0x342b84),_0x151afc=_0x12e94f['length'],_0x24305d=_0x12e94f['shift'](),_0x564939=_0x4dc6e7['_queueHooks'](_0x3a6e3b,_0x342b84),_0x34d702=function(){
_0x4dc6e7['dequeue'](_0x3a6e3b,_0x342b84);

};
'inprogress'===_0x24305d&&(_0x24305d=_0x12e94f['shift'](),_0x151afc--);
_0x24305d&&('fx'===_0x342b84&&_0x12e94f['unshift']('inprogress'),delete _0x564939['stop'],_0x24305d['call'](_0x3a6e3b,_0x34d702,_0x564939));
!_0x151afc&&_0x564939&&_0x564939['empty']['fire']();

},'_queueHooks':function(_0xe7fed9,_0x1ad278){
var _0x303a54=_0x1ad278+'queueHooks';
return _0x34e0e5['get'](_0xe7fed9,_0x303a54)||_0x34e0e5['access'](_0xe7fed9,_0x303a54,{
'empty':_0x4dc6e7['Callbacks']('once\x20memory')['add'](function(){
_0x34e0e5['remove'](_0xe7fed9,[_0x1ad278+'queue',_0x303a54]);

})
});

}
});
_0x4dc6e7['fn']['extend']({
'queue':function(_0x42b5eb,_0x67f59){
var _0x3db885=0x2;
return'string'!=typeof _0x42b5eb&&(_0x67f59=_0x42b5eb,_0x42b5eb='fx',_0x3db885--),arguments['length']<_0x3db885?_0x4dc6e7['queue'](this[0x0],_0x42b5eb):void 0x0===_0x67f59?this:this['each'](function(){
var _0x4a7c5a=_0x4dc6e7['queue'](this,_0x42b5eb,_0x67f59);
_0x4dc6e7['_queueHooks'](this,_0x42b5eb);
'fx'===_0x42b5eb&&'inprogress'!==_0x4a7c5a[0x0]&&_0x4dc6e7['dequeue'](this,_0x42b5eb);

});

},'dequeue':function(_0x215fb6){
return this['each'](function(){
_0x4dc6e7['dequeue'](this,_0x215fb6);

});

},'clearQueue':function(_0x5ed38f){
return this['queue'](_0x5ed38f||'fx',[]);

},'promise':function(_0x383f82,_0x2d10c4){
var _0xd0a5ff,_0x456210=0x1,_0xfdd629=_0x4dc6e7['Deferred'](),_0x4c04ce=this,_0x44025a=this['length'],_0x50bd4c=function(){
--_0x456210||_0xfdd629['resolveWith'](_0x4c04ce,[_0x4c04ce]);

};
'string'!=typeof _0x383f82&&(_0x2d10c4=_0x383f82,_0x383f82=void 0x0);
for(_0x383f82=_0x383f82||'fx';
_0x44025a--;
)(_0xd0a5ff=_0x34e0e5['get'](_0x4c04ce[_0x44025a],_0x383f82+'queueHooks'))&&_0xd0a5ff['empty']&&(_0x456210++,_0xd0a5ff['empty']['add'](_0x50bd4c));
return _0x50bd4c(),_0xfdd629['promise'](_0x2d10c4);

}
});
var _0x48d539=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x68aa41=RegExp('^(?:([+-])=|)('+_0x48d539+')([a-z%]*)$','i'),_0x5a58c2=['Top','Right','Bottom','Left'],_0x1eb1a0=function(_0x4ec5a3,_0x2e5094){
return _0x4ec5a3=_0x2e5094||_0x4ec5a3,'none'===_0x4ec5a3['style']['display']||''===_0x4ec5a3['style']['display']&&_0x4dc6e7['contains'](_0x4ec5a3['ownerDocument'],_0x4ec5a3)&&'none'===_0x4dc6e7['css'](_0x4ec5a3,'display');

},_0x37d164=function(_0x259a75,_0x5b7498,_0x4ba0d2,_0x270d29){
var _0x59212d,_0x2a012e={

};
for(_0x59212d in _0x5b7498)_0x2a012e[_0x59212d]=_0x259a75['style'][_0x59212d],_0x259a75['style'][_0x59212d]=_0x5b7498[_0x59212d];
_0x4ba0d2=_0x4ba0d2['apply'](_0x259a75,_0x270d29||[]);
for(_0x59212d in _0x5b7498)_0x259a75['style'][_0x59212d]=_0x2a012e[_0x59212d];
return _0x4ba0d2;

},_0x958586={

};
_0x4dc6e7['fn']['extend']({
'show':function(){
return _0x276419(this,!0x0);

},'hide':function(){
return _0x276419(this);

},'toggle':function(_0x317d34){
return'boolean'==typeof _0x317d34?_0x317d34?this['show']():this['hide']():this['each'](function(){
_0x1eb1a0(this)?_0x4dc6e7(this)['show']():_0x4dc6e7(this)['hide']();

});

}
});
var _0x534b95=/^(?:checkbox|radio)$/i,_0x1f0228=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x13f3ca=/^$|\/(?:java|ecma)script/i,_0x2a3768={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x2a3768['optgroup']=_0x2a3768['option'];
_0x2a3768['tbody']=_0x2a3768['tfoot']=_0x2a3768['colgroup']=_0x2a3768['caption']=_0x2a3768['thead'];
_0x2a3768['th']=_0x2a3768['td'];
var _0x4246ca=/<|&#?\w+;
/,_0x13f406=_0x5e4c2e['createDocumentFragment']()['appendChild'](_0x5e4c2e['createElement']('div')),_0x127f87=_0x5e4c2e['createElement']('input');
_0x127f87['setAttribute']('type','radio');
_0x127f87['setAttribute']('checked','checked');
_0x127f87['setAttribute']('name','t');
_0x13f406['appendChild'](_0x127f87);
_0x2c2624['checkClone']=_0x13f406['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x13f406['innerHTML']='<textarea>x</textarea>';
_0x2c2624['noCloneChecked']=!!_0x13f406['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x4c7126=_0x5e4c2e['documentElement'],_0x577cea=/^key/,_0x122beb=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x156f84=/^([^.]*)(?:\.(.+)|)/;
_0x4dc6e7['event']={
'global':{

},'add':function(_0x323888,_0x270ddb,_0x1400ba,_0x3968d2,_0xee50c){
var _0x5f50cd,_0x42c64b,_0x225240,_0x253453,_0x5759bc,_0x3419d6,_0x195f7f,_0x11bd17,_0x3f400c,_0x3193c2;
if(_0x5759bc=_0x34e0e5['get'](_0x323888)){
_0x1400ba['handler']&&(_0x5f50cd=_0x1400ba,_0x1400ba=_0x5f50cd['handler'],_0xee50c=_0x5f50cd['selector']);
_0xee50c&&_0x4dc6e7['find']['matchesSelector'](_0x4c7126,_0xee50c);
_0x1400ba['guid']||(_0x1400ba['guid']=_0x4dc6e7['guid']++);
(_0x253453=_0x5759bc['events'])||(_0x253453=_0x5759bc['events']={

});
(_0x42c64b=_0x5759bc['handle'])||(_0x42c64b=_0x5759bc['handle']=function(_0x381fcd){
return'undefined'!=typeof _0x4dc6e7&&_0x4dc6e7['event']['triggered']!==_0x381fcd['type']?_0x4dc6e7['event']['dispatch']['apply'](_0x323888,arguments):void 0x0;

});
_0x270ddb=(_0x270ddb||'')['match'](_0xbbe0b1)||[''];
for(_0x5759bc=_0x270ddb['length'];
_0x5759bc--;
)_0x225240=_0x156f84['exec'](_0x270ddb[_0x5759bc])||[],_0x3f400c=_0x3193c2=_0x225240[0x1],_0x225240=(_0x225240[0x2]||'')['split']('.')['sort'](),_0x3f400c&&(_0x195f7f=_0x4dc6e7['event']['special'][_0x3f400c]||{

},_0x3f400c=(_0xee50c?_0x195f7f['delegateType']:_0x195f7f['bindType'])||_0x3f400c,_0x195f7f=_0x4dc6e7['event']['special'][_0x3f400c]||{

},_0x3419d6=_0x4dc6e7['extend']({
'type':_0x3f400c,'origType':_0x3193c2,'data':_0x3968d2,'handler':_0x1400ba,'guid':_0x1400ba['guid'],'selector':_0xee50c,'needsContext':_0xee50c&&_0x4dc6e7['expr']['match']['needsContext']['test'](_0xee50c),'namespace':_0x225240['join']('.')
},_0x5f50cd),(_0x11bd17=_0x253453[_0x3f400c])||(_0x11bd17=_0x253453[_0x3f400c]=[],_0x11bd17['delegateCount']=0x0,_0x195f7f['setup']&&!0x1!==_0x195f7f['setup']['call'](_0x323888,_0x3968d2,_0x225240,_0x42c64b)||_0x323888['addEventListener']&&_0x323888['addEventListener'](_0x3f400c,_0x42c64b)),_0x195f7f['add']&&(_0x195f7f['add']['call'](_0x323888,_0x3419d6),_0x3419d6['handler']['guid']||(_0x3419d6['handler']['guid']=_0x1400ba['guid'])),_0xee50c?_0x11bd17['splice'](_0x11bd17['delegateCount']++,0x0,_0x3419d6):_0x11bd17['push'](_0x3419d6),_0x4dc6e7['event']['global'][_0x3f400c]=!0x0);

}
},'remove':function(_0x22ab5b,_0x2b3c0f,_0x38d47f,_0x380469,_0x38855d){
var _0x555457,_0xcd9835,_0x549720,_0x53613d,_0x117c5d,_0x2ec185,_0x4f7722,_0x5aaafc,_0x38be3e,_0x2eef67,_0x5a0015,_0x556966=_0x34e0e5['hasData'](_0x22ab5b)&&_0x34e0e5['get'](_0x22ab5b);
if(_0x556966&&(_0x53613d=_0x556966['events'])){
_0x2b3c0f=(_0x2b3c0f||'')['match'](_0xbbe0b1)||[''];
for(_0x117c5d=_0x2b3c0f['length'];
_0x117c5d--;
)if(_0x549720=_0x156f84['exec'](_0x2b3c0f[_0x117c5d])||[],_0x38be3e=_0x5a0015=_0x549720[0x1],_0x2eef67=(_0x549720[0x2]||'')['split']('.')['sort'](),_0x38be3e){
_0x4f7722=_0x4dc6e7['event']['special'][_0x38be3e]||{

};
_0x38be3e=(_0x380469?_0x4f7722['delegateType']:_0x4f7722['bindType'])||_0x38be3e;
_0x5aaafc=_0x53613d[_0x38be3e]||[];
_0x549720=_0x549720[0x2]&&RegExp('(^|\x5c.)'+_0x2eef67['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0xcd9835=_0x555457=_0x5aaafc['length'];
_0x555457--;
)_0x2ec185=_0x5aaafc[_0x555457],!_0x38855d&&_0x5a0015!==_0x2ec185['origType']||_0x38d47f&&_0x38d47f['guid']!==_0x2ec185['guid']||_0x549720&&!_0x549720['test'](_0x2ec185['namespace'])||_0x380469&&_0x380469!==_0x2ec185['selector']&&('**'!==_0x380469||!_0x2ec185['selector'])||(_0x5aaafc['splice'](_0x555457,0x1),_0x2ec185['selector']&&_0x5aaafc['delegateCount']--,_0x4f7722['remove']&&_0x4f7722['remove']['call'](_0x22ab5b,_0x2ec185));
_0xcd9835&&!_0x5aaafc['length']&&(_0x4f7722['teardown']&&!0x1!==_0x4f7722['teardown']['call'](_0x22ab5b,_0x2eef67,_0x556966['handle'])||_0x4dc6e7['removeEvent'](_0x22ab5b,_0x38be3e,_0x556966['handle']),delete _0x53613d[_0x38be3e]);

}else for(_0x38be3e in _0x53613d)_0x4dc6e7['event']['remove'](_0x22ab5b,_0x38be3e+_0x2b3c0f[_0x117c5d],_0x38d47f,_0x380469,!0x0);
_0x4dc6e7['isEmptyObject'](_0x53613d)&&_0x34e0e5['remove'](_0x22ab5b,'handle\x20events');

}
},'dispatch':function(_0x164ebd){
var _0x297200=_0x4dc6e7['event']['fix'](_0x164ebd),_0x45995d,_0x1fbc38,_0x45608f,_0x22ac28,_0x11ac54,_0x529a1e,_0x4d76d9=Array(arguments['length']);
_0x1fbc38=(_0x34e0e5['get'](this,'events')||{

})[_0x297200['type']]||[];
var _0x5c176b=_0x4dc6e7['event']['special'][_0x297200['type']]||{

};
_0x4d76d9[0x0]=_0x297200;
for(_0x45995d=0x1;
_0x45995d<arguments['length'];
_0x45995d++)_0x4d76d9[_0x45995d]=arguments[_0x45995d];
if(_0x297200['delegateTarget']=this,!_0x5c176b['preDispatch']||!0x1!==_0x5c176b['preDispatch']['call'](this,_0x297200)){
_0x529a1e=_0x4dc6e7['event']['handlers']['call'](this,_0x297200,_0x1fbc38);
for(_0x45995d=0x0;
(_0x22ac28=_0x529a1e[_0x45995d++])&&!_0x297200['isPropagationStopped']();
){
_0x297200['currentTarget']=_0x22ac28['elem'];
for(_0x1fbc38=0x0;
(_0x11ac54=_0x22ac28['handlers'][_0x1fbc38++])&&!_0x297200['isImmediatePropagationStopped']();
)_0x297200['rnamespace']&&!_0x297200['rnamespace']['test'](_0x11ac54['namespace'])||(_0x297200['handleObj']=_0x11ac54,_0x297200['data']=_0x11ac54['data'],_0x45608f=((_0x4dc6e7['event']['special'][_0x11ac54['origType']]||{

})['handle']||_0x11ac54['handler'])['apply'](_0x22ac28['elem'],_0x4d76d9),void 0x0!==_0x45608f&&!0x1===(_0x297200['result']=_0x45608f)&&(_0x297200['preventDefault'](),_0x297200['stopPropagation']()));

}return _0x5c176b['postDispatch']&&_0x5c176b['postDispatch']['call'](this,_0x297200),_0x297200['result'];

}
},'handlers':function(_0x5c91e5,_0x43c1f0){
var _0x53797c,_0x35245a,_0x577d5d,_0x1b5e9c,_0x2ccf39,_0x4e5aed=[],_0x2682a3=_0x43c1f0['delegateCount'],_0x2169d6=_0x5c91e5['target'];
if(_0x2682a3&&_0x2169d6['nodeType']&&!('click'===_0x5c91e5['type']&&0x1<=_0x5c91e5['button']))for(;
_0x2169d6!==this;
_0x2169d6=_0x2169d6['parentNode']||this)if(0x1===_0x2169d6['nodeType']&&('click'!==_0x5c91e5['type']||!0x0!==_0x2169d6['disabled'])){
_0x1b5e9c=[];
_0x2ccf39={

};
for(_0x53797c=0x0;
_0x53797c<_0x2682a3;
_0x53797c++)_0x35245a=_0x43c1f0[_0x53797c],_0x577d5d=_0x35245a['selector']+'\x20',void 0x0===_0x2ccf39[_0x577d5d]&&(_0x2ccf39[_0x577d5d]=_0x35245a['needsContext']?-0x1<_0x4dc6e7(_0x577d5d,this)['index'](_0x2169d6):_0x4dc6e7['find'](_0x577d5d,this,null,[_0x2169d6])['length']),_0x2ccf39[_0x577d5d]&&_0x1b5e9c['push'](_0x35245a);
_0x1b5e9c['length']&&_0x4e5aed['push']({
'elem':_0x2169d6,'handlers':_0x1b5e9c
});

}return _0x2169d6=this,_0x2682a3<_0x43c1f0['length']&&_0x4e5aed['push']({
'elem':_0x2169d6,'handlers':_0x43c1f0['slice'](_0x2682a3)
}),_0x4e5aed;

},'addProp':function(_0xc8c49d,_0x3c0641){
Object['defineProperty'](_0x4dc6e7['Event']['prototype'],_0xc8c49d,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x4dc6e7['isFunction'](_0x3c0641)?function(){
if(this['originalEvent'])return _0x3c0641(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0xc8c49d];

},'set':function(_0x458df9){
Object['defineProperty'](this,_0xc8c49d,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x458df9
});

}
});

},'fix':function(_0x2c24a6){
return _0x2c24a6[_0x4dc6e7['expando']]?_0x2c24a6:new _0x4dc6e7['Event'](_0x2c24a6);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x2cb961()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x2cb961()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x20e2af(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x45cd0c){
return _0x20e2af(_0x45cd0c['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x426baa){
void 0x0!==_0x426baa['result']&&_0x426baa['originalEvent']&&(_0x426baa['originalEvent']['returnValue']=_0x426baa['result']);

}
}
}
};
_0x4dc6e7['removeEvent']=function(_0x43e44d,_0x504add,_0x1a483a){
_0x43e44d['removeEventListener']&&_0x43e44d['removeEventListener'](_0x504add,_0x1a483a);

};
_0x4dc6e7['Event']=function(_0x30696e,_0x5690dd){
return this instanceof _0x4dc6e7['Event']?(_0x30696e&&_0x30696e['type']?(this['originalEvent']=_0x30696e,this['type']=_0x30696e['type'],this['isDefaultPrevented']=_0x30696e['defaultPrevented']||void 0x0===_0x30696e['defaultPrevented']&&!0x1===_0x30696e['returnValue']?_0xc7310c:_0x18da60,this['target']=_0x30696e['target']&&0x3===_0x30696e['target']['nodeType']?_0x30696e['target']['parentNode']:_0x30696e['target'],this['currentTarget']=_0x30696e['currentTarget'],this['relatedTarget']=_0x30696e['relatedTarget']):this['type']=_0x30696e,_0x5690dd&&_0x4dc6e7['extend'](this,_0x5690dd),this['timeStamp']=_0x30696e&&_0x30696e['timeStamp']||_0x4dc6e7['now'](),void(this[_0x4dc6e7['expando']]=!0x0)):new _0x4dc6e7['Event'](_0x30696e,_0x5690dd);

};
_0x4dc6e7['Event']['prototype']={
'constructor':_0x4dc6e7['Event'],'isDefaultPrevented':_0x18da60,'isPropagationStopped':_0x18da60,'isImmediatePropagationStopped':_0x18da60,'isSimulated':!0x1,'preventDefault':function(){
var _0x364514=this['originalEvent'];
this['isDefaultPrevented']=_0xc7310c;
_0x364514&&!this['isSimulated']&&_0x364514['preventDefault']();

},'stopPropagation':function(){
var _0x29d18f=this['originalEvent'];
this['isPropagationStopped']=_0xc7310c;
_0x29d18f&&!this['isSimulated']&&_0x29d18f['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x4e22bc=this['originalEvent'];
this['isImmediatePropagationStopped']=_0xc7310c;
_0x4e22bc&&!this['isSimulated']&&_0x4e22bc['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x4dc6e7['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x3c9b7){
var _0x137e4b=_0x3c9b7['button'];
return null==_0x3c9b7['which']&&_0x577cea['test'](_0x3c9b7['type'])?null!=_0x3c9b7['charCode']?_0x3c9b7['charCode']:_0x3c9b7['keyCode']:!_0x3c9b7['which']&&void 0x0!==_0x137e4b&&_0x122beb['test'](_0x3c9b7['type'])?0x1&_0x137e4b?0x1:0x2&_0x137e4b?0x3:0x4&_0x137e4b?0x2:0x0:_0x3c9b7['which'];

}
},_0x4dc6e7['event']['addProp']);
_0x4dc6e7['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x1a19aa,_0x3011f){
_0x4dc6e7['event']['special'][_0x1a19aa]={
'delegateType':_0x3011f,'bindType':_0x3011f,'handle':function(_0x490d1c){
var _0x4d6f7b,_0x1b3a2f=_0x490d1c['relatedTarget'],_0x51f0b1=_0x490d1c['handleObj'];
return _0x1b3a2f&&(_0x1b3a2f===this||_0x4dc6e7['contains'](this,_0x1b3a2f))||(_0x490d1c['type']=_0x51f0b1['origType'],_0x4d6f7b=_0x51f0b1['handler']['apply'](this,arguments),_0x490d1c['type']=_0x3011f),_0x4d6f7b;

}
};

});
_0x4dc6e7['fn']['extend']({
'on':function(_0x1d9b7a,_0xa4d160,_0x41d4ed,_0x5a3176){
return _0x3964ad(this,_0x1d9b7a,_0xa4d160,_0x41d4ed,_0x5a3176);

},'one':function(_0x4ebb49,_0x22f9a4,_0x107125,_0x12cad9){
return _0x3964ad(this,_0x4ebb49,_0x22f9a4,_0x107125,_0x12cad9,0x1);

},'off':function(_0x4f965b,_0x336430,_0x4da686){
var _0x363c07,_0x287b34;
if(_0x4f965b&&_0x4f965b['preventDefault']&&_0x4f965b['handleObj'])return _0x363c07=_0x4f965b['handleObj'],_0x4dc6e7(_0x4f965b['delegateTarget'])['off'](_0x363c07['namespace']?_0x363c07['origType']+'.'+_0x363c07['namespace']:_0x363c07['origType'],_0x363c07['selector'],_0x363c07['handler']),this;
if('object'==typeof _0x4f965b){
for(_0x287b34 in _0x4f965b)this['off'](_0x287b34,_0x336430,_0x4f965b[_0x287b34]);
return this;

}return!0x1!==_0x336430&&'function'!=typeof _0x336430||(_0x4da686=_0x336430,_0x336430=void 0x0),!0x1===_0x4da686&&(_0x4da686=_0x18da60),this['each'](function(){
_0x4dc6e7['event']['remove'](this,_0x4f965b,_0x4da686,_0x336430);

});

}
});
var _0x5bac24=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x229af4=/<script|<style|<link/i,_0x81280a=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x599fa5=/^true\/(.*)/,_0x50d253=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x4dc6e7['extend']({
'htmlPrefilter':function(_0x452ede){
return _0x452ede['replace'](_0x5bac24,'<$1></$2>');

},'clone':function(_0x4041c5,_0x5717a4,_0x4072f3){
var _0x4bdfbf,_0x3596f5,_0x52c62a,_0x69cca,_0x3791ab=_0x4041c5['cloneNode'](!0x0),_0x244266=_0x4dc6e7['contains'](_0x4041c5['ownerDocument'],_0x4041c5);
if(!_0x2c2624['noCloneChecked']&&!(0x1!==_0x4041c5['nodeType']&&0xb!==_0x4041c5['nodeType']||_0x4dc6e7['isXMLDoc'](_0x4041c5))){
_0x69cca=_0x5f128c(_0x3791ab);
_0x52c62a=_0x5f128c(_0x4041c5);
_0x4bdfbf=0x0;
for(_0x3596f5=_0x52c62a['length'];
_0x4bdfbf<_0x3596f5;
_0x4bdfbf++){
var _0x47cddb=_0x52c62a[_0x4bdfbf],_0x4a913d=_0x69cca[_0x4bdfbf],_0x43b225=_0x4a913d['nodeName']['toLowerCase']();
'input'===_0x43b225&&_0x534b95['test'](_0x47cddb['type'])?_0x4a913d['checked']=_0x47cddb['checked']:'input'!==_0x43b225&&'textarea'!==_0x43b225||(_0x4a913d['defaultValue']=_0x47cddb['defaultValue']);

}
}if(_0x5717a4)if(_0x4072f3){
_0x52c62a=_0x52c62a||_0x5f128c(_0x4041c5);
_0x69cca=_0x69cca||_0x5f128c(_0x3791ab);
_0x4bdfbf=0x0;
for(_0x3596f5=_0x52c62a['length'];
_0x4bdfbf<_0x3596f5;
_0x4bdfbf++)_0x194d4d(_0x52c62a[_0x4bdfbf],_0x69cca[_0x4bdfbf]);

}else _0x194d4d(_0x4041c5,_0x3791ab);
return _0x69cca=_0x5f128c(_0x3791ab,'script'),0x0<_0x69cca['length']&&_0x41f9e3(_0x69cca,!_0x244266&&_0x5f128c(_0x4041c5,'script')),_0x3791ab;

},'cleanData':function(_0x32ba79){
for(var _0x44d1c7,_0x22e823,_0x5a42a0,_0x261d8b=_0x4dc6e7['event']['special'],_0x914497=0x0;
void 0x0!==(_0x22e823=_0x32ba79[_0x914497]);
_0x914497++)if(_0x53aff7(_0x22e823)){
if(_0x44d1c7=_0x22e823[_0x34e0e5['expando']]){
if(_0x44d1c7['events'])for(_0x5a42a0 in _0x44d1c7['events'])_0x261d8b[_0x5a42a0]?_0x4dc6e7['event']['remove'](_0x22e823,_0x5a42a0):_0x4dc6e7['removeEvent'](_0x22e823,_0x5a42a0,_0x44d1c7['handle']);
_0x22e823[_0x34e0e5['expando']]=void 0x0;

}_0x22e823[_0x8a6246['expando']]&&(_0x22e823[_0x8a6246['expando']]=void 0x0);

}
}
});
_0x4dc6e7['fn']['extend']({
'detach':function(_0x178e69){
return _0x5e9b36(this,_0x178e69,!0x0);

},'remove':function(_0x4c9755){
return _0x5e9b36(this,_0x4c9755);

},'text':function(_0x46bac8){
return _0x2de0a4(this,function(_0x1eb882){
return void 0x0===_0x1eb882?_0x4dc6e7['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x1eb882);

});

},null,_0x46bac8,arguments['length']);

},'append':function(){
return _0x48bbfd(this,arguments,function(_0xb94710){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x46dcac(this,_0xb94710)['appendChild'](_0xb94710);

});

},'prepend':function(){
return _0x48bbfd(this,arguments,function(_0x317cd1){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0xda98bf=_0x46dcac(this,_0x317cd1);
_0xda98bf['insertBefore'](_0x317cd1,_0xda98bf['firstChild']);

}
});

},'before':function(){
return _0x48bbfd(this,arguments,function(_0x130022){
this['parentNode']&&this['parentNode']['insertBefore'](_0x130022,this);

});

},'after':function(){
return _0x48bbfd(this,arguments,function(_0x28f84c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x28f84c,this['nextSibling']);

});

},'empty':function(){
for(var _0xdcd21c,_0x5f5252=0x0;
null!=(_0xdcd21c=this[_0x5f5252]);
_0x5f5252++)0x1===_0xdcd21c['nodeType']&&(_0x4dc6e7['cleanData'](_0x5f128c(_0xdcd21c,!0x1)),_0xdcd21c['textContent']='');
return this;

},'clone':function(_0x44b413,_0x40b30e){
return _0x44b413=null!=_0x44b413&&_0x44b413,_0x40b30e=null==_0x40b30e?_0x44b413:_0x40b30e,this['map'](function(){
return _0x4dc6e7['clone'](this,_0x44b413,_0x40b30e);

});

},'html':function(_0xc5cb24){
return _0x2de0a4(this,function(_0x5d956d){
var _0x2119ff=this[0x0]||{

},_0x113280=0x0,_0x8b2cfc=this['length'];
if(void 0x0===_0x5d956d&&0x1===_0x2119ff['nodeType'])return _0x2119ff['innerHTML'];
if('string'==typeof _0x5d956d&&!_0x229af4['test'](_0x5d956d)&&!_0x2a3768[(_0x1f0228['exec'](_0x5d956d)||['',''])[0x1]['toLowerCase']()]){
_0x5d956d=_0x4dc6e7['htmlPrefilter'](_0x5d956d);
try{
for(;
_0x113280<_0x8b2cfc;
_0x113280++)_0x2119ff=this[_0x113280]||{

},0x1===_0x2119ff['nodeType']&&(_0x4dc6e7['cleanData'](_0x5f128c(_0x2119ff,!0x1)),_0x2119ff['innerHTML']=_0x5d956d);
_0x2119ff=0x0;

}catch(_0x47ed6c){

}
}_0x2119ff&&this['empty']()['append'](_0x5d956d);

},null,_0xc5cb24,arguments['length']);

},'replaceWith':function(){
var _0x5366d6=[];
return _0x48bbfd(this,arguments,function(_0xb20aad){
var _0x24b0dc=this['parentNode'];
0x0>_0x4dc6e7['inArray'](this,_0x5366d6)&&(_0x4dc6e7['cleanData'](_0x5f128c(this)),_0x24b0dc&&_0x24b0dc['replaceChild'](_0xb20aad,this));

},_0x5366d6);

}
});
_0x4dc6e7['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1ed665,_0x37ae0f){
_0x4dc6e7['fn'][_0x1ed665]=function(_0x464e86){
for(var _0x340ab1=[],_0x37627f=_0x4dc6e7(_0x464e86),_0x2454c8=_0x37627f['length']-0x1,_0x1301d1=0x0;
_0x1301d1<=_0x2454c8;
_0x1301d1++)_0x464e86=_0x1301d1===_0x2454c8?this:this['clone'](!0x0),_0x4dc6e7(_0x37627f[_0x1301d1])[_0x37ae0f](_0x464e86),_0x32942d['apply'](_0x340ab1,_0x464e86['get']());
return this['pushStack'](_0x340ab1);

};

});
var _0x19e1e3=/^margin/,_0xb07ffb=RegExp('^('+_0x48d539+')(?!px)[a-z%]+$','i'),_0x5cb8cb=function(_0x2d1360){
var _0x562c47=_0x2d1360['ownerDocument']['defaultView'];
return _0x562c47&&_0x562c47['opener']||(_0x562c47=_0x16d07a),_0x562c47['getComputedStyle'](_0x2d1360);

},_0x4fab58=function(){
if(_0x33e2f2){
_0x33e2f2['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x33e2f2['innerHTML']='';
_0x4c7126['appendChild'](_0x2c8f1e);
var _0xdf484d=_0x16d07a['getComputedStyle'](_0x33e2f2);
_0xcc888='1%'!==_0xdf484d['top'];
_0x5cbd06='2px'===_0xdf484d['marginLeft'];
_0x378127='4px'===_0xdf484d['width'];
_0x33e2f2['style']['marginRight']='50%';
_0x9c2c11='4px'===_0xdf484d['marginRight'];
_0x4c7126['removeChild'](_0x2c8f1e);
_0x33e2f2=null;

}
},_0xcc888,_0x378127,_0x9c2c11,_0x5cbd06,_0x2c8f1e=_0x5e4c2e['createElement']('div'),_0x33e2f2=_0x5e4c2e['createElement']('div');
_0x33e2f2['style']&&(_0x33e2f2['style']['backgroundClip']='content-box',_0x33e2f2['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2c2624['clearCloneStyle']='content-box'===_0x33e2f2['style']['backgroundClip'],_0x2c8f1e['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x2c8f1e['appendChild'](_0x33e2f2),_0x4dc6e7['extend'](_0x2c2624,{
'pixelPosition':function(){
return _0x4fab58(),_0xcc888;

},'boxSizingReliable':function(){
return _0x4fab58(),_0x378127;

},'pixelMarginRight':function(){
return _0x4fab58(),_0x9c2c11;

},'reliableMarginLeft':function(){
return _0x4fab58(),_0x5cbd06;

}
}));
!0x0;
var _0x5e3443=/^(none|table(?!-c[ea]).+)/,_0x259fc4=/^--/,_0x3ae705={
'position':'absolute','visibility':'hidden','display':'block'
},_0x48fe48={
'letterSpacing':'0','fontWeight':'400'
},_0xd509c5=['Webkit','Moz','ms'],_0x2b97d2=_0x5e4c2e['createElement']('div')['style'];
_0x4dc6e7['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x1541f1,_0x3c66b4){
if(_0x3c66b4){
var _0x4de451=_0x415064(_0x1541f1,'opacity');
return''===_0x4de451?'1':_0x4de451;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x48ba00,_0x1de66d,_0xc2720d,_0x4f2325){
if(_0x48ba00&&0x3!==_0x48ba00['nodeType']&&0x8!==_0x48ba00['nodeType']&&_0x48ba00['style']){
var _0x4e7369,_0x43c708,_0x657899,_0xc8efe=_0x4dc6e7['camelCase'](_0x1de66d),_0x4f3dc7=_0x259fc4['test'](_0x1de66d),_0x3a6891=_0x48ba00['style'];
return _0x4f3dc7||(_0x1de66d=_0x18648c(_0xc8efe)),_0x657899=_0x4dc6e7['cssHooks'][_0x1de66d]||_0x4dc6e7['cssHooks'][_0xc8efe],void 0x0===_0xc2720d?_0x657899&&'get'in _0x657899&&void 0x0!==(_0x4e7369=_0x657899['get'](_0x48ba00,!0x1,_0x4f2325))?_0x4e7369:_0x3a6891[_0x1de66d]:(_0x43c708=typeof _0xc2720d,'string'===_0x43c708&&(_0x4e7369=_0x68aa41['exec'](_0xc2720d))&&_0x4e7369[0x1]&&(_0xc2720d=_0x200f0d(_0x48ba00,_0x1de66d,_0x4e7369),_0x43c708='number'),null!=_0xc2720d&&_0xc2720d===_0xc2720d&&('number'===_0x43c708&&(_0xc2720d+=_0x4e7369&&_0x4e7369[0x3]||(_0x4dc6e7['cssNumber'][_0xc8efe]?'':'px')),_0x2c2624['clearCloneStyle']||''!==_0xc2720d||0x0!==_0x1de66d['indexOf']('background')||(_0x3a6891[_0x1de66d]='inherit'),_0x657899&&'set'in _0x657899&&void 0x0===(_0xc2720d=_0x657899['set'](_0x48ba00,_0xc2720d,_0x4f2325))||(_0x4f3dc7?_0x3a6891['setProperty'](_0x1de66d,_0xc2720d):_0x3a6891[_0x1de66d]=_0xc2720d)),void 0x0);

}
},'css':function(_0x3ebbcb,_0x1e4e0b,_0x24ef98,_0x39f7e1){
var _0x373b4f,_0x331e2b,_0x28cb4a,_0x3d408b=_0x4dc6e7['camelCase'](_0x1e4e0b);
return _0x259fc4['test'](_0x1e4e0b)||(_0x1e4e0b=_0x18648c(_0x3d408b)),_0x28cb4a=_0x4dc6e7['cssHooks'][_0x1e4e0b]||_0x4dc6e7['cssHooks'][_0x3d408b],_0x28cb4a&&'get'in _0x28cb4a&&(_0x373b4f=_0x28cb4a['get'](_0x3ebbcb,!0x0,_0x24ef98)),void 0x0===_0x373b4f&&(_0x373b4f=_0x415064(_0x3ebbcb,_0x1e4e0b,_0x39f7e1)),'normal'===_0x373b4f&&_0x1e4e0b in _0x48fe48&&(_0x373b4f=_0x48fe48[_0x1e4e0b]),''===_0x24ef98||_0x24ef98?(_0x331e2b=parseFloat(_0x373b4f),!0x0===_0x24ef98||isFinite(_0x331e2b)?_0x331e2b||0x0:_0x373b4f):_0x373b4f;

}
});
_0x4dc6e7['each'](['height','width'],function(_0xf306b2,_0x8ef1c1){
_0x4dc6e7['cssHooks'][_0x8ef1c1]={
'get':function(_0x22a6b2,_0x5910a0,_0x2b5d7b){
if(_0x5910a0)return!_0x5e3443['test'](_0x4dc6e7['css'](_0x22a6b2,'display'))||_0x22a6b2['getClientRects']()['length']&&_0x22a6b2['getBoundingClientRect']()['width']?_0x23cd52(_0x22a6b2,_0x8ef1c1,_0x2b5d7b):_0x37d164(_0x22a6b2,_0x3ae705,function(){
return _0x23cd52(_0x22a6b2,_0x8ef1c1,_0x2b5d7b);

});

},'set':function(_0x3b2001,_0x34fa19,_0x224e26){
var _0x426875,_0x170c7f=_0x224e26&&_0x5cb8cb(_0x3b2001);
_0x224e26=_0x224e26&&_0x4adcec(_0x3b2001,_0x8ef1c1,_0x224e26,'border-box'===_0x4dc6e7['css'](_0x3b2001,'boxSizing',!0x1,_0x170c7f),_0x170c7f);
return _0x224e26&&(_0x426875=_0x68aa41['exec'](_0x34fa19))&&'px'!==(_0x426875[0x3]||'px')&&(_0x3b2001['style'][_0x8ef1c1]=_0x34fa19,_0x34fa19=_0x4dc6e7['css'](_0x3b2001,_0x8ef1c1)),_0x4f9df3(_0x3b2001,_0x34fa19,_0x224e26);

}
};

});
_0x4dc6e7['cssHooks']['marginLeft']=_0x2b0c9c(_0x2c2624['reliableMarginLeft'],function(_0x587261,_0x27066f){
if(_0x27066f)return(parseFloat(_0x415064(_0x587261,'marginLeft'))||_0x587261['getBoundingClientRect']()['left']-_0x37d164(_0x587261,{
'marginLeft':0x0
},function(){
return _0x587261['getBoundingClientRect']()['left'];

}))+'px';

});
_0x4dc6e7['each']({
'margin':'','padding':'','border':'Width'
},function(_0x6c46e3,_0x1157fd){
_0x4dc6e7['cssHooks'][_0x6c46e3+_0x1157fd]={
'expand':function(_0x106487){
var _0x1ddf3d=0x0,_0x394577={

};
for(_0x106487='string'==typeof _0x106487?_0x106487['split']('\x20'):[_0x106487];
0x4>_0x1ddf3d;
_0x1ddf3d++)_0x394577[_0x6c46e3+_0x5a58c2[_0x1ddf3d]+_0x1157fd]=_0x106487[_0x1ddf3d]||_0x106487[_0x1ddf3d-0x2]||_0x106487[0x0];
return _0x394577;

}
};
_0x19e1e3['test'](_0x6c46e3)||(_0x4dc6e7['cssHooks'][_0x6c46e3+_0x1157fd]['set']=_0x4f9df3);

});
_0x4dc6e7['fn']['extend']({
'css':function(_0x38e276,_0x91910){
return _0x2de0a4(this,function(_0x4c68c9,_0x716a32,_0x2766ba){
var _0x7e8716,_0x1fad17={

},_0x37417f=0x0;
if(Array['isArray'](_0x716a32)){
_0x2766ba=_0x5cb8cb(_0x4c68c9);
for(_0x7e8716=_0x716a32['length'];
_0x37417f<_0x7e8716;
_0x37417f++)_0x1fad17[_0x716a32[_0x37417f]]=_0x4dc6e7['css'](_0x4c68c9,_0x716a32[_0x37417f],!0x1,_0x2766ba);
return _0x1fad17;

}return void 0x0!==_0x2766ba?_0x4dc6e7['style'](_0x4c68c9,_0x716a32,_0x2766ba):_0x4dc6e7['css'](_0x4c68c9,_0x716a32);

},_0x38e276,_0x91910,0x1<arguments['length']);

}
});
_0x4dc6e7['Tween']=_0x30696a;
_0x30696a['prototype']={
'constructor':_0x30696a,'init':function(_0xe7ef43,_0x910644,_0x8e4ce6,_0xb2ac7f,_0x763eb1,_0x2b6719){
this['elem']=_0xe7ef43;
this['prop']=_0x8e4ce6;
this['easing']=_0x763eb1||_0x4dc6e7['easing']['_default'];
this['options']=_0x910644;
this['start']=this['now']=this['cur']();
this['end']=_0xb2ac7f;
this['unit']=_0x2b6719||(_0x4dc6e7['cssNumber'][_0x8e4ce6]?'':'px');

},'cur':function(){
var _0x2656c5=_0x30696a['propHooks'][this['prop']];
return _0x2656c5&&_0x2656c5['get']?_0x2656c5['get'](this):_0x30696a['propHooks']['_default']['get'](this);

},'run':function(_0x2b15fc){
var _0x4504bc,_0x21446c=_0x30696a['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x4504bc=_0x4dc6e7['easing'][this['easing']](_0x2b15fc,this['options']['duration']*_0x2b15fc,0x0,0x1,this['options']['duration']):this['pos']=_0x4504bc=_0x2b15fc,this['now']=(this['end']-this['start'])*_0x4504bc+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x21446c&&_0x21446c['set']?_0x21446c['set'](this):_0x30696a['propHooks']['_default']['set'](this),this;

}
};
_0x30696a['prototype']['init']['prototype']=_0x30696a['prototype'];
_0x30696a['propHooks']={
'_default':{
'get':function(_0x3f5dec){
var _0x33dda2;
return 0x1!==_0x3f5dec['elem']['nodeType']||null!=_0x3f5dec['elem'][_0x3f5dec['prop']]&&null==_0x3f5dec['elem']['style'][_0x3f5dec['prop']]?_0x3f5dec['elem'][_0x3f5dec['prop']]:(_0x33dda2=_0x4dc6e7['css'](_0x3f5dec['elem'],_0x3f5dec['prop'],''),_0x33dda2&&'auto'!==_0x33dda2?_0x33dda2:0x0);

},'set':function(_0x5e2053){
_0x4dc6e7['fx']['step'][_0x5e2053['prop']]?_0x4dc6e7['fx']['step'][_0x5e2053['prop']](_0x5e2053):0x1!==_0x5e2053['elem']['nodeType']||null==_0x5e2053['elem']['style'][_0x4dc6e7['cssProps'][_0x5e2053['prop']]]&&!_0x4dc6e7['cssHooks'][_0x5e2053['prop']]?_0x5e2053['elem'][_0x5e2053['prop']]=_0x5e2053['now']:_0x4dc6e7['style'](_0x5e2053['elem'],_0x5e2053['prop'],_0x5e2053['now']+_0x5e2053['unit']);

}
}
};
_0x30696a['propHooks']['scrollTop']=_0x30696a['propHooks']['scrollLeft']={
'set':function(_0x421f97){
_0x421f97['elem']['nodeType']&&_0x421f97['elem']['parentNode']&&(_0x421f97['elem'][_0x421f97['prop']]=_0x421f97['now']);

}
};
_0x4dc6e7['easing']={
'linear':function(_0x565877){
return _0x565877;

},'swing':function(_0x7a0be5){
return 0.5-Math['cos'](_0x7a0be5*Math['PI'])/0x2;

},'_default':'swing'
};
_0x4dc6e7['fx']=_0x30696a['prototype']['init'];
_0x4dc6e7['fx']['step']={

};
var _0x42ca7e,_0x32f825,_0x3b8cc0=/^(?:toggle|show|hide)$/,_0x3331e1=/queueHooks$/;
_0x4dc6e7['Animation']=_0x4dc6e7['extend'](_0xd2fb34,{
'tweeners':{
'*':[function(_0x99129f,_0x43ccc7){
var _0x1684cc=this['createTween'](_0x99129f,_0x43ccc7);
return _0x200f0d(_0x1684cc['elem'],_0x99129f,_0x68aa41['exec'](_0x43ccc7),_0x1684cc),_0x1684cc;

}]
},'tweener':function(_0xb4b023,_0x80333){
_0x4dc6e7['isFunction'](_0xb4b023)?(_0x80333=_0xb4b023,_0xb4b023=['*']):_0xb4b023=_0xb4b023['match'](_0xbbe0b1);
for(var _0x49a239,_0x2c263c=0x0,_0x491d35=_0xb4b023['length'];
_0x2c263c<_0x491d35;
_0x2c263c++)_0x49a239=_0xb4b023[_0x2c263c],_0xd2fb34['tweeners'][_0x49a239]=_0xd2fb34['tweeners'][_0x49a239]||[],_0xd2fb34['tweeners'][_0x49a239]['unshift'](_0x80333);

},'prefilters':[function(_0x30ac79,_0xc9cd8e,_0x567b3c){
var _0x2f8135,_0xe98765,_0x118767,_0x366be0,_0x14197b,_0x262a51,_0x4a67a8,_0x12f457,_0x9f70d5='width'in _0xc9cd8e||'height'in _0xc9cd8e,_0x1cabc4=this,_0x427bf8={

},_0x20e51a=_0x30ac79['style'],_0x3b6f20=_0x30ac79['nodeType']&&_0x1eb1a0(_0x30ac79),_0xe2d37c=_0x34e0e5['get'](_0x30ac79,'fxshow');
_0x567b3c['queue']||(_0x366be0=_0x4dc6e7['_queueHooks'](_0x30ac79,'fx'),null==_0x366be0['unqueued']&&(_0x366be0['unqueued']=0x0,_0x14197b=_0x366be0['empty']['fire'],_0x366be0['empty']['fire']=function(){
_0x366be0['unqueued']||_0x14197b();

}),_0x366be0['unqueued']++,_0x1cabc4['always'](function(){
_0x1cabc4['always'](function(){
_0x366be0['unqueued']--;
_0x4dc6e7['queue'](_0x30ac79,'fx')['length']||_0x366be0['empty']['fire']();

});

}));
for(_0x2f8135 in _0xc9cd8e)if(_0xe98765=_0xc9cd8e[_0x2f8135],_0x3b8cc0['test'](_0xe98765)){
if(delete _0xc9cd8e[_0x2f8135],_0x118767=_0x118767||'toggle'===_0xe98765,_0xe98765===(_0x3b6f20?'hide':'show')){
if('show'!==_0xe98765||!_0xe2d37c||void 0x0===_0xe2d37c[_0x2f8135])continue;
_0x3b6f20=!0x0;

}_0x427bf8[_0x2f8135]=_0xe2d37c&&_0xe2d37c[_0x2f8135]||_0x4dc6e7['style'](_0x30ac79,_0x2f8135);

}if(_0x262a51=!_0x4dc6e7['isEmptyObject'](_0xc9cd8e),_0x262a51||!_0x4dc6e7['isEmptyObject'](_0x427bf8))for(_0x2f8135 in(_0x9f70d5&&0x1===_0x30ac79['nodeType']&&(_0x567b3c['overflow']=[_0x20e51a['overflow'],_0x20e51a['overflowX'],_0x20e51a['overflowY']],_0x4a67a8=_0xe2d37c&&_0xe2d37c['display'],null==_0x4a67a8&&(_0x4a67a8=_0x34e0e5['get'](_0x30ac79,'display')),_0x12f457=_0x4dc6e7['css'](_0x30ac79,'display'),'none'===_0x12f457&&(_0x4a67a8?_0x12f457=_0x4a67a8:(_0x276419([_0x30ac79],!0x0),_0x4a67a8=_0x30ac79['style']['display']||_0x4a67a8,_0x12f457=_0x4dc6e7['css'](_0x30ac79,'display'),_0x276419([_0x30ac79]))),('inline'===_0x12f457||'inline-block'===_0x12f457&&null!=_0x4a67a8)&&'none'===_0x4dc6e7['css'](_0x30ac79,'float')&&(_0x262a51||(_0x1cabc4['done'](function(){
_0x20e51a['display']=_0x4a67a8;

}),null==_0x4a67a8&&(_0x12f457=_0x20e51a['display'],_0x4a67a8='none'===_0x12f457?'':_0x12f457)),_0x20e51a['display']='inline-block')),_0x567b3c['overflow']&&(_0x20e51a['overflow']='hidden',_0x1cabc4['always'](function(){
_0x20e51a['overflow']=_0x567b3c['overflow'][0x0];
_0x20e51a['overflowX']=_0x567b3c['overflow'][0x1];
_0x20e51a['overflowY']=_0x567b3c['overflow'][0x2];

})),_0x262a51=!0x1,_0x427bf8))_0x262a51||(_0xe2d37c?'hidden'in _0xe2d37c&&(_0x3b6f20=_0xe2d37c['hidden']):_0xe2d37c=_0x34e0e5['access'](_0x30ac79,'fxshow',{
'display':_0x4a67a8
}),_0x118767&&(_0xe2d37c['hidden']=!_0x3b6f20),_0x3b6f20&&_0x276419([_0x30ac79],!0x0),_0x1cabc4['done'](function(){
_0x3b6f20||_0x276419([_0x30ac79]);
_0x34e0e5['remove'](_0x30ac79,'fxshow');
for(_0x2f8135 in _0x427bf8)_0x4dc6e7['style'](_0x30ac79,_0x2f8135,_0x427bf8[_0x2f8135]);

})),_0x262a51=_0x1b1a49(_0x3b6f20?_0xe2d37c[_0x2f8135]:0x0,_0x2f8135,_0x1cabc4),_0x2f8135 in _0xe2d37c||(_0xe2d37c[_0x2f8135]=_0x262a51['start'],_0x3b6f20&&(_0x262a51['end']=_0x262a51['start'],_0x262a51['start']=0x0));

}],'prefilter':function(_0xe06982,_0x1d7ce7){
_0x1d7ce7?_0xd2fb34['prefilters']['unshift'](_0xe06982):_0xd2fb34['prefilters']['push'](_0xe06982);

}
});
_0x4dc6e7['speed']=function(_0x5399ec,_0x365805,_0x108724){
var _0x50366f=_0x5399ec&&'object'==typeof _0x5399ec?_0x4dc6e7['extend']({

},_0x5399ec):{
'complete':_0x108724||!_0x108724&&_0x365805||_0x4dc6e7['isFunction'](_0x5399ec)&&_0x5399ec,'duration':_0x5399ec,'easing':_0x108724&&_0x365805||_0x365805&&!_0x4dc6e7['isFunction'](_0x365805)&&_0x365805
};
return _0x4dc6e7['fx']['off']?_0x50366f['duration']=0x0:'number'!=typeof _0x50366f['duration']&&(_0x50366f['duration']in _0x4dc6e7['fx']['speeds']?_0x50366f['duration']=_0x4dc6e7['fx']['speeds'][_0x50366f['duration']]:_0x50366f['duration']=_0x4dc6e7['fx']['speeds']['_default']),null!=_0x50366f['queue']&&!0x0!==_0x50366f['queue']||(_0x50366f['queue']='fx'),_0x50366f['old']=_0x50366f['complete'],_0x50366f['complete']=function(){
_0x4dc6e7['isFunction'](_0x50366f['old'])&&_0x50366f['old']['call'](this);
_0x50366f['queue']&&_0x4dc6e7['dequeue'](this,_0x50366f['queue']);

},_0x50366f;

};
_0x4dc6e7['fn']['extend']({
'fadeTo':function(_0x3329ce,_0x1d7eb6,_0x364d1f,_0x150399){
return this['filter'](_0x1eb1a0)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x1d7eb6
},_0x3329ce,_0x364d1f,_0x150399);

},'animate':function(_0x5a7eef,_0x43417c,_0x386647,_0xd8ecbc){
var _0x31fe66=_0x4dc6e7['isEmptyObject'](_0x5a7eef),_0x40466c=_0x4dc6e7['speed'](_0x43417c,_0x386647,_0xd8ecbc);
_0x43417c=function(){
var _0x3d94ca=_0xd2fb34(this,_0x4dc6e7['extend']({

},_0x5a7eef),_0x40466c);
(_0x31fe66||_0x34e0e5['get'](this,'finish'))&&_0x3d94ca['stop'](!0x0);

};
return _0x43417c['finish']=_0x43417c,_0x31fe66||!0x1===_0x40466c['queue']?this['each'](_0x43417c):this['queue'](_0x40466c['queue'],_0x43417c);

},'stop':function(_0x4425eb,_0x229de7,_0x1bd15b){
var _0x4e5090=function(_0x1a9f3b){
var _0x386ade=_0x1a9f3b['stop'];
delete _0x1a9f3b['stop'];
_0x386ade(_0x1bd15b);

};
return'string'!=typeof _0x4425eb&&(_0x1bd15b=_0x229de7,_0x229de7=_0x4425eb,_0x4425eb=void 0x0),_0x229de7&&!0x1!==_0x4425eb&&this['queue'](_0x4425eb||'fx',[]),this['each'](function(){
var _0x21ca95=!0x0,_0x461c1a=null!=_0x4425eb&&_0x4425eb+'queueHooks',_0x562d1a=_0x4dc6e7['timers'],_0x2e67e9=_0x34e0e5['get'](this);
if(_0x461c1a)_0x2e67e9[_0x461c1a]&&_0x2e67e9[_0x461c1a]['stop']&&_0x4e5090(_0x2e67e9[_0x461c1a]);
else for(_0x461c1a in _0x2e67e9)_0x2e67e9[_0x461c1a]&&_0x2e67e9[_0x461c1a]['stop']&&_0x3331e1['test'](_0x461c1a)&&_0x4e5090(_0x2e67e9[_0x461c1a]);
for(_0x461c1a=_0x562d1a['length'];
_0x461c1a--;
)_0x562d1a[_0x461c1a]['elem']!==this||null!=_0x4425eb&&_0x562d1a[_0x461c1a]['queue']!==_0x4425eb||(_0x562d1a[_0x461c1a]['anim']['stop'](_0x1bd15b),_0x21ca95=!0x1,_0x562d1a['splice'](_0x461c1a,0x1));
!_0x21ca95&&_0x1bd15b||_0x4dc6e7['dequeue'](this,_0x4425eb);

});

},'finish':function(_0x1320b2){
return!0x1!==_0x1320b2&&(_0x1320b2=_0x1320b2||'fx'),this['each'](function(){
var _0x56085a,_0x20022a=_0x34e0e5['get'](this),_0x352a97=_0x20022a[_0x1320b2+'queue'];
_0x56085a=_0x20022a[_0x1320b2+'queueHooks'];
var _0x45b860=_0x4dc6e7['timers'],_0x420bfe=_0x352a97?_0x352a97['length']:0x0;
_0x20022a['finish']=!0x0;
_0x4dc6e7['queue'](this,_0x1320b2,[]);
_0x56085a&&_0x56085a['stop']&&_0x56085a['stop']['call'](this,!0x0);
for(_0x56085a=_0x45b860['length'];
_0x56085a--;
)_0x45b860[_0x56085a]['elem']===this&&_0x45b860[_0x56085a]['queue']===_0x1320b2&&(_0x45b860[_0x56085a]['anim']['stop'](!0x0),_0x45b860['splice'](_0x56085a,0x1));
for(_0x56085a=0x0;
_0x56085a<_0x420bfe;
_0x56085a++)_0x352a97[_0x56085a]&&_0x352a97[_0x56085a]['finish']&&_0x352a97[_0x56085a]['finish']['call'](this);
delete _0x20022a['finish'];

});

}
});
_0x4dc6e7['each'](['toggle','show','hide'],function(_0x1fccc0,_0x34a13f){
var _0x428afb=_0x4dc6e7['fn'][_0x34a13f];
_0x4dc6e7['fn'][_0x34a13f]=function(_0x206ac4,_0x5c364e,_0x530d5b){
return null==_0x206ac4||'boolean'==typeof _0x206ac4?_0x428afb['apply'](this,arguments):this['animate'](_0x1ecc29(_0x34a13f,!0x0),_0x206ac4,_0x5c364e,_0x530d5b);

};

});
_0x4dc6e7['each']({
'slideDown':_0x1ecc29('show'),'slideUp':_0x1ecc29('hide'),'slideToggle':_0x1ecc29('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x10d472,_0x4462f2){
_0x4dc6e7['fn'][_0x10d472]=function(_0x3a97,_0x2c6ad4,_0x221318){
return this['animate'](_0x4462f2,_0x3a97,_0x2c6ad4,_0x221318);

};

});
_0x4dc6e7['timers']=[];
_0x4dc6e7['fx']['tick']=function(){
var _0x2fa3e8,_0x30975a=0x0,_0x3048b5=_0x4dc6e7['timers'];
for(_0x42ca7e=_0x4dc6e7['now']();
_0x30975a<_0x3048b5['length'];
_0x30975a++)_0x2fa3e8=_0x3048b5[_0x30975a],_0x2fa3e8()||_0x3048b5[_0x30975a]!==_0x2fa3e8||_0x3048b5['splice'](_0x30975a--,0x1);
_0x3048b5['length']||_0x4dc6e7['fx']['stop']();
_0x42ca7e=void 0x0;

};
_0x4dc6e7['fx']['timer']=function(_0x411369){
_0x4dc6e7['timers']['push'](_0x411369);
_0x4dc6e7['fx']['start']();

};
_0x4dc6e7['fx']['interval']=0xd;
_0x4dc6e7['fx']['start']=function(){
_0x32f825||(_0x32f825=!0x0,_0x23cbec());

};
_0x4dc6e7['fx']['stop']=function(){
_0x32f825=null;

};
_0x4dc6e7['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x4dc6e7['fn']['delay']=function(_0xc59c45,_0x23e84e){
return _0xc59c45=_0x4dc6e7['fx']?_0x4dc6e7['fx']['speeds'][_0xc59c45]||_0xc59c45:_0xc59c45,_0x23e84e=_0x23e84e||'fx',this['queue'](_0x23e84e,function(_0x8e0419,_0x35e13c){
var _0x4c03b8=_0x16d07a['setTimeout'](_0x8e0419,_0xc59c45);
_0x35e13c['stop']=function(){
_0x16d07a['clearTimeout'](_0x4c03b8);

};

});

};
var _0x32ba7c=_0x5e4c2e['createElement']('input'),_0x38e884=_0x5e4c2e['createElement']('select')['appendChild'](_0x5e4c2e['createElement']('option'));
_0x32ba7c['type']='checkbox';
_0x2c2624['checkOn']=''!==_0x32ba7c['value'];
_0x2c2624['optSelected']=_0x38e884['selected'];
_0x32ba7c=_0x5e4c2e['createElement']('input');
_0x32ba7c['value']='t';
_0x32ba7c['type']='radio';
_0x2c2624['radioValue']='t'===_0x32ba7c['value'];
var _0xf58cd6,_0x3d0814=_0x4dc6e7['expr']['attrHandle'];
_0x4dc6e7['fn']['extend']({
'attr':function(_0x11e2be,_0x31020a){
return _0x2de0a4(this,_0x4dc6e7['attr'],_0x11e2be,_0x31020a,0x1<arguments['length']);

},'removeAttr':function(_0x4b8457){
return this['each'](function(){
_0x4dc6e7['removeAttr'](this,_0x4b8457);

});

}
});
_0x4dc6e7['extend']({
'attr':function(_0x42f805,_0x21c8cd,_0x584f30){
var _0x353766,_0x1d73fc,_0x438a17=_0x42f805['nodeType'];
if(0x3!==_0x438a17&&0x8!==_0x438a17&&0x2!==_0x438a17)return'undefined'==typeof _0x42f805['getAttribute']?_0x4dc6e7['prop'](_0x42f805,_0x21c8cd,_0x584f30):(0x1===_0x438a17&&_0x4dc6e7['isXMLDoc'](_0x42f805)||(_0x1d73fc=_0x4dc6e7['attrHooks'][_0x21c8cd['toLowerCase']()]||(_0x4dc6e7['expr']['match']['bool']['test'](_0x21c8cd)?_0xf58cd6:void 0x0)),void 0x0!==_0x584f30?null===_0x584f30?void _0x4dc6e7['removeAttr'](_0x42f805,_0x21c8cd):_0x1d73fc&&'set'in _0x1d73fc&&void 0x0!==(_0x353766=_0x1d73fc['set'](_0x42f805,_0x584f30,_0x21c8cd))?_0x353766:(_0x42f805['setAttribute'](_0x21c8cd,_0x584f30+''),_0x584f30):_0x1d73fc&&'get'in _0x1d73fc&&null!==(_0x353766=_0x1d73fc['get'](_0x42f805,_0x21c8cd))?_0x353766:(_0x353766=_0x4dc6e7['find']['attr'](_0x42f805,_0x21c8cd),null==_0x353766?void 0x0:_0x353766));

},'attrHooks':{
'type':{
'set':function(_0x545c14,_0x484e82){
if(!_0x2c2624['radioValue']&&'radio'===_0x484e82&&_0x20e2af(_0x545c14,'input')){
var _0x5a352e=_0x545c14['value'];
return _0x545c14['setAttribute']('type',_0x484e82),_0x5a352e&&(_0x545c14['value']=_0x5a352e),_0x484e82;

}
}
}
},'removeAttr':function(_0x43ccc5,_0x21adbc){
var _0x3769af,_0x443b54=0x0,_0x287798=_0x21adbc&&_0x21adbc['match'](_0xbbe0b1);
if(_0x287798&&0x1===_0x43ccc5['nodeType'])for(;
_0x3769af=_0x287798[_0x443b54++];
)_0x43ccc5['removeAttribute'](_0x3769af);

}
});
_0xf58cd6={
'set':function(_0x248b92,_0x5bac83,_0x26cde6){
return!0x1===_0x5bac83?_0x4dc6e7['removeAttr'](_0x248b92,_0x26cde6):_0x248b92['setAttribute'](_0x26cde6,_0x26cde6),_0x26cde6;

}
};
_0x4dc6e7['each'](_0x4dc6e7['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x5178f8,_0x1dbb93){
var _0x354af9=_0x3d0814[_0x1dbb93]||_0x4dc6e7['find']['attr'];
_0x3d0814[_0x1dbb93]=function(_0x5991aa,_0x5ab350,_0x5accaf){
var _0x3c6e1a,_0x4568eb,_0x300ca2=_0x5ab350['toLowerCase']();
return _0x5accaf||(_0x4568eb=_0x3d0814[_0x300ca2],_0x3d0814[_0x300ca2]=_0x3c6e1a,_0x3c6e1a=null!=_0x354af9(_0x5991aa,_0x5ab350,_0x5accaf)?_0x300ca2:null,_0x3d0814[_0x300ca2]=_0x4568eb),_0x3c6e1a;

};

});
var _0x5a7cca=/^(?:input|select|textarea|button)$/i,_0xdd4a35=/^(?:a|area)$/i;
_0x4dc6e7['fn']['extend']({
'prop':function(_0x4f3050,_0x59d132){
return _0x2de0a4(this,_0x4dc6e7['prop'],_0x4f3050,_0x59d132,0x1<arguments['length']);

},'removeProp':function(_0x2e15cc){
return this['each'](function(){
delete this[_0x4dc6e7['propFix'][_0x2e15cc]||_0x2e15cc];

});

}
});
_0x4dc6e7['extend']({
'prop':function(_0x5a69f5,_0x474ddf,_0x591170){
var _0x11060e,_0x5e21b5,_0x14fdb8=_0x5a69f5['nodeType'];
if(0x3!==_0x14fdb8&&0x8!==_0x14fdb8&&0x2!==_0x14fdb8)return 0x1===_0x14fdb8&&_0x4dc6e7['isXMLDoc'](_0x5a69f5)||(_0x474ddf=_0x4dc6e7['propFix'][_0x474ddf]||_0x474ddf,_0x5e21b5=_0x4dc6e7['propHooks'][_0x474ddf]),void 0x0!==_0x591170?_0x5e21b5&&'set'in _0x5e21b5&&void 0x0!==(_0x11060e=_0x5e21b5['set'](_0x5a69f5,_0x591170,_0x474ddf))?_0x11060e:_0x5a69f5[_0x474ddf]=_0x591170:_0x5e21b5&&'get'in _0x5e21b5&&null!==(_0x11060e=_0x5e21b5['get'](_0x5a69f5,_0x474ddf))?_0x11060e:_0x5a69f5[_0x474ddf];

},'propHooks':{
'tabIndex':{
'get':function(_0x46722d){
var _0x30e6b7=_0x4dc6e7['find']['attr'](_0x46722d,'tabindex');
return _0x30e6b7?parseInt(_0x30e6b7,0xa):_0x5a7cca['test'](_0x46722d['nodeName'])||_0xdd4a35['test'](_0x46722d['nodeName'])&&_0x46722d['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x2c2624['optSelected']||(_0x4dc6e7['propHooks']['selected']={
'get':function(_0x506dda){
_0x506dda=_0x506dda['parentNode'];
return _0x506dda&&_0x506dda['parentNode']&&_0x506dda['parentNode']['selectedIndex'],null;

},'set':function(_0x318208){
_0x318208=_0x318208['parentNode'];
_0x318208&&(_0x318208['selectedIndex'],_0x318208['parentNode']&&_0x318208['parentNode']['selectedIndex']);

}
});
_0x4dc6e7['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x4dc6e7['propFix'][this['toLowerCase']()]=this;

});
_0x4dc6e7['fn']['extend']({
'addClass':function(_0x3b461e){
var _0x10e855,_0x131d66,_0x2bcb41,_0x5510a1,_0x36adac,_0x1f729d,_0x2da5ab=0x0;
if(_0x4dc6e7['isFunction'](_0x3b461e))return this['each'](function(_0x40fb9){
_0x4dc6e7(this)['addClass'](_0x3b461e['call'](this,_0x40fb9,_0x6fc67c(this)));

});
if('string'==typeof _0x3b461e&&_0x3b461e)for(_0x10e855=_0x3b461e['match'](_0xbbe0b1)||[];
_0x131d66=this[_0x2da5ab++];
)if(_0x5510a1=_0x6fc67c(_0x131d66),_0x2bcb41=0x1===_0x131d66['nodeType']&&'\x20'+_0x260be1(_0x5510a1)+'\x20'){
for(_0x1f729d=0x0;
_0x36adac=_0x10e855[_0x1f729d++];
)0x0>_0x2bcb41['indexOf']('\x20'+_0x36adac+'\x20')&&(_0x2bcb41+=_0x36adac+'\x20');
_0x2bcb41=_0x260be1(_0x2bcb41);
_0x5510a1!==_0x2bcb41&&_0x131d66['setAttribute']('class',_0x2bcb41);

}return this;

},'removeClass':function(_0x404ffc){
var _0x10c32e,_0x2c702e,_0x99882f,_0x290d7c,_0x5a5124,_0x27203f,_0x199197=0x0;
if(_0x4dc6e7['isFunction'](_0x404ffc))return this['each'](function(_0x2b759c){
_0x4dc6e7(this)['removeClass'](_0x404ffc['call'](this,_0x2b759c,_0x6fc67c(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x404ffc&&_0x404ffc)for(_0x10c32e=_0x404ffc['match'](_0xbbe0b1)||[];
_0x2c702e=this[_0x199197++];
)if(_0x290d7c=_0x6fc67c(_0x2c702e),_0x99882f=0x1===_0x2c702e['nodeType']&&'\x20'+_0x260be1(_0x290d7c)+'\x20'){
for(_0x27203f=0x0;
_0x5a5124=_0x10c32e[_0x27203f++];
)for(;
-0x1<_0x99882f['indexOf']('\x20'+_0x5a5124+'\x20');
)_0x99882f=_0x99882f['replace']('\x20'+_0x5a5124+'\x20','\x20');
_0x99882f=_0x260be1(_0x99882f);
_0x290d7c!==_0x99882f&&_0x2c702e['setAttribute']('class',_0x99882f);

}return this;

},'toggleClass':function(_0x832c15,_0x42cd4f){
var _0x2e552f=typeof _0x832c15;
return'boolean'==typeof _0x42cd4f&&'string'===_0x2e552f?_0x42cd4f?this['addClass'](_0x832c15):this['removeClass'](_0x832c15):_0x4dc6e7['isFunction'](_0x832c15)?this['each'](function(_0x2e3e62){
_0x4dc6e7(this)['toggleClass'](_0x832c15['call'](this,_0x2e3e62,_0x6fc67c(this),_0x42cd4f),_0x42cd4f);

}):this['each'](function(){
var _0x4ee54b,_0x456b8c,_0x569f24,_0x471940;
if('string'===_0x2e552f){
_0x456b8c=0x0;
_0x569f24=_0x4dc6e7(this);
for(_0x471940=_0x832c15['match'](_0xbbe0b1)||[];
_0x4ee54b=_0x471940[_0x456b8c++];
)_0x569f24['hasClass'](_0x4ee54b)?_0x569f24['removeClass'](_0x4ee54b):_0x569f24['addClass'](_0x4ee54b);

}else void 0x0!==_0x832c15&&'boolean'!==_0x2e552f||(_0x4ee54b=_0x6fc67c(this),_0x4ee54b&&_0x34e0e5['set'](this,'__className__',_0x4ee54b),this['setAttribute']&&this['setAttribute']('class',_0x4ee54b||!0x1===_0x832c15?'':_0x34e0e5['get'](this,'__className__')||''));

});

},'hasClass':function(_0x261d06){
var _0x35a4da,_0x27c872=0x0;
for(_0x261d06='\x20'+_0x261d06+'\x20';
_0x35a4da=this[_0x27c872++];
)if(0x1===_0x35a4da['nodeType']&&-0x1<('\x20'+_0x260be1(_0x6fc67c(_0x35a4da))+'\x20')['indexOf'](_0x261d06))return!0x0;
return!0x1;

}
});
var _0x28850c=/\r/g;
_0x4dc6e7['fn']['extend']({
'val':function(_0x268e2b){
var _0x495992,_0x386439,_0x33fc58,_0x41df63=this[0x0];
if(arguments['length'])return _0x33fc58=_0x4dc6e7['isFunction'](_0x268e2b),this['each'](function(_0x409928){
var _0x27de4e;
0x1===this['nodeType']&&(_0x27de4e=_0x33fc58?_0x268e2b['call'](this,_0x409928,_0x4dc6e7(this)['val']()):_0x268e2b,null==_0x27de4e?_0x27de4e='':'number'==typeof _0x27de4e?_0x27de4e+='':Array['isArray'](_0x27de4e)&&(_0x27de4e=_0x4dc6e7['map'](_0x27de4e,function(_0x17f882){
return null==_0x17f882?'':_0x17f882+'';

})),_0x495992=_0x4dc6e7['valHooks'][this['type']]||_0x4dc6e7['valHooks'][this['nodeName']['toLowerCase']()],_0x495992&&'set'in _0x495992&&void 0x0!==_0x495992['set'](this,_0x27de4e,'value')||(this['value']=_0x27de4e));

});
if(_0x41df63)return _0x495992=_0x4dc6e7['valHooks'][_0x41df63['type']]||_0x4dc6e7['valHooks'][_0x41df63['nodeName']['toLowerCase']()],_0x495992&&'get'in _0x495992&&void 0x0!==(_0x386439=_0x495992['get'](_0x41df63,'value'))?_0x386439:(_0x386439=_0x41df63['value'],'string'==typeof _0x386439?_0x386439['replace'](_0x28850c,''):null==_0x386439?'':_0x386439);

}
});
_0x4dc6e7['extend']({
'valHooks':{
'option':{
'get':function(_0x3a47c1){
var _0x572a5a=_0x4dc6e7['find']['attr'](_0x3a47c1,'value');
return null!=_0x572a5a?_0x572a5a:_0x260be1(_0x4dc6e7['text'](_0x3a47c1));

}
},'select':{
'get':function(_0x192868){
var _0x11771b,_0x36f440,_0xaf7789=_0x192868['options'],_0x16c1a0=_0x192868['selectedIndex'],_0x1c167e='select-one'===_0x192868['type'],_0x3be1e3=_0x1c167e?null:[],_0x25360b=_0x1c167e?_0x16c1a0+0x1:_0xaf7789['length'];
for(_0x36f440=0x0>_0x16c1a0?_0x25360b:_0x1c167e?_0x16c1a0:0x0;
_0x36f440<_0x25360b;
_0x36f440++)if(_0x11771b=_0xaf7789[_0x36f440],(_0x11771b['selected']||_0x36f440===_0x16c1a0)&&!_0x11771b['disabled']&&(!_0x11771b['parentNode']['disabled']||!_0x20e2af(_0x11771b['parentNode'],'optgroup'))){
if(_0x192868=_0x4dc6e7(_0x11771b)['val'](),_0x1c167e)return _0x192868;
_0x3be1e3['push'](_0x192868);

}return _0x3be1e3;

},'set':function(_0x14dea4,_0x33d9a8){
for(var _0x10bc9d,_0x1077a9,_0x4556f3=_0x14dea4['options'],_0x5a0c0e=_0x4dc6e7['makeArray'](_0x33d9a8),_0x4290bf=_0x4556f3['length'];
_0x4290bf--;
)_0x1077a9=_0x4556f3[_0x4290bf],(_0x1077a9['selected']=-0x1<_0x4dc6e7['inArray'](_0x4dc6e7['valHooks']['option']['get'](_0x1077a9),_0x5a0c0e))&&(_0x10bc9d=!0x0);
return _0x10bc9d||(_0x14dea4['selectedIndex']=-0x1),_0x5a0c0e;

}
}
}
});
_0x4dc6e7['each'](['radio','checkbox'],function(){
_0x4dc6e7['valHooks'][this]={
'set':function(_0x5c1806,_0x538368){
if(Array['isArray'](_0x538368))return _0x5c1806['checked']=-0x1<_0x4dc6e7['inArray'](_0x4dc6e7(_0x5c1806)['val'](),_0x538368);

}
};
_0x2c2624['checkOn']||(_0x4dc6e7['valHooks'][this]['get']=function(_0x54c6fe){
return null===_0x54c6fe['getAttribute']('value')?'on':_0x54c6fe['value'];

});

});
var _0x586765=/^(?:focusinfocus|focusoutblur)$/;
_0x4dc6e7['extend'](_0x4dc6e7['event'],{
'trigger':function(_0x176523,_0x545b37,_0x6eed6b,_0x2e1b3b){
var _0x51f26e,_0x2d0561,_0x5cf021,_0xd5248f,_0x572beb,_0x2ca553,_0x438bf5,_0x12e866=[_0x6eed6b||_0x5e4c2e],_0x398994=_0x101c54['call'](_0x176523,'type')?_0x176523['type']:_0x176523;
_0x51f26e=_0x101c54['call'](_0x176523,'namespace')?_0x176523['namespace']['split']('.'):[];
if(_0x2d0561=_0x5cf021=_0x6eed6b=_0x6eed6b||_0x5e4c2e,0x3!==_0x6eed6b['nodeType']&&0x8!==_0x6eed6b['nodeType']&&!_0x586765['test'](_0x398994+_0x4dc6e7['event']['triggered'])&&(-0x1<_0x398994['indexOf']('.')&&(_0x51f26e=_0x398994['split']('.'),_0x398994=_0x51f26e['shift'](),_0x51f26e['sort']()),_0x572beb=0x0>_0x398994['indexOf'](':')&&'on'+_0x398994,_0x176523=_0x176523[_0x4dc6e7['expando']]?_0x176523:new _0x4dc6e7['Event'](_0x398994,'object'==typeof _0x176523&&_0x176523),_0x176523['isTrigger']=_0x2e1b3b?0x2:0x3,_0x176523['namespace']=_0x51f26e['join']('.'),_0x176523['rnamespace']=_0x176523['namespace']?RegExp('(^|\x5c.)'+_0x51f26e['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x176523['result']=void 0x0,_0x176523['target']||(_0x176523['target']=_0x6eed6b),_0x545b37=null==_0x545b37?[_0x176523]:_0x4dc6e7['makeArray'](_0x545b37,[_0x176523]),_0x438bf5=_0x4dc6e7['event']['special'][_0x398994]||{

},_0x2e1b3b||!_0x438bf5['trigger']||!0x1!==_0x438bf5['trigger']['apply'](_0x6eed6b,_0x545b37))){
if(!_0x2e1b3b&&!_0x438bf5['noBubble']&&!_0x4dc6e7['isWindow'](_0x6eed6b)){
_0xd5248f=_0x438bf5['delegateType']||_0x398994;
for(_0x586765['test'](_0xd5248f+_0x398994)||(_0x2d0561=_0x2d0561['parentNode']);
_0x2d0561;
_0x2d0561=_0x2d0561['parentNode'])_0x12e866['push'](_0x2d0561),_0x5cf021=_0x2d0561;
_0x5cf021===(_0x6eed6b['ownerDocument']||_0x5e4c2e)&&_0x12e866['push'](_0x5cf021['defaultView']||_0x5cf021['parentWindow']||_0x16d07a);

}for(_0x51f26e=0x0;
(_0x2d0561=_0x12e866[_0x51f26e++])&&!_0x176523['isPropagationStopped']();
)_0x176523['type']=0x1<_0x51f26e?_0xd5248f:_0x438bf5['bindType']||_0x398994,(_0x2ca553=(_0x34e0e5['get'](_0x2d0561,'events')||{

})[_0x176523['type']]&&_0x34e0e5['get'](_0x2d0561,'handle'))&&_0x2ca553['apply'](_0x2d0561,_0x545b37),(_0x2ca553=_0x572beb&&_0x2d0561[_0x572beb])&&_0x2ca553['apply']&&_0x53aff7(_0x2d0561)&&(_0x176523['result']=_0x2ca553['apply'](_0x2d0561,_0x545b37),!0x1===_0x176523['result']&&_0x176523['preventDefault']());
return _0x176523['type']=_0x398994,_0x2e1b3b||_0x176523['isDefaultPrevented']()||_0x438bf5['_default']&&!0x1!==_0x438bf5['_default']['apply'](_0x12e866['pop'](),_0x545b37)||!_0x53aff7(_0x6eed6b)||_0x572beb&&_0x4dc6e7['isFunction'](_0x6eed6b[_0x398994])&&!_0x4dc6e7['isWindow'](_0x6eed6b)&&(_0x5cf021=_0x6eed6b[_0x572beb],_0x5cf021&&(_0x6eed6b[_0x572beb]=null),_0x4dc6e7['event']['triggered']=_0x398994,_0x6eed6b[_0x398994](),_0x4dc6e7['event']['triggered']=void 0x0,_0x5cf021&&(_0x6eed6b[_0x572beb]=_0x5cf021)),_0x176523['result'];

}
},'simulate':function(_0x8fff9c,_0x3e1a08,_0x300fc2){
_0x8fff9c=_0x4dc6e7['extend'](new _0x4dc6e7['Event'](),_0x300fc2,{
'type':_0x8fff9c,'isSimulated':!0x0
});
_0x4dc6e7['event']['trigger'](_0x8fff9c,null,_0x3e1a08);

}
});
_0x4dc6e7['fn']['extend']({
'trigger':function(_0x4d5e51,_0x14df53){
return this['each'](function(){
_0x4dc6e7['event']['trigger'](_0x4d5e51,_0x14df53,this);

});

},'triggerHandler':function(_0x28d9d7,_0x3c6491){
var _0x34eb0c=this[0x0];
if(_0x34eb0c)return _0x4dc6e7['event']['trigger'](_0x28d9d7,_0x3c6491,_0x34eb0c,!0x0);

}
});
_0x4dc6e7['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x3f8017,_0x1a552a){
_0x4dc6e7['fn'][_0x1a552a]=function(_0x53dd28,_0x634b25){
return 0x0<arguments['length']?this['on'](_0x1a552a,null,_0x53dd28,_0x634b25):this['trigger'](_0x1a552a);

};

});
_0x4dc6e7['fn']['extend']({
'hover':function(_0x58be96,_0x1a17f9){
return this['mouseenter'](_0x58be96)['mouseleave'](_0x1a17f9||_0x58be96);

}
});
_0x2c2624['focusin']='onfocusin'in _0x16d07a;
_0x2c2624['focusin']||_0x4dc6e7['each']({
'focus':'focusin','blur':'focusout'
},function(_0x244c24,_0x4858fd){
var _0x50ea71=function(_0xb9b88f){
_0x4dc6e7['event']['simulate'](_0x4858fd,_0xb9b88f['target'],_0x4dc6e7['event']['fix'](_0xb9b88f));

};
_0x4dc6e7['event']['special'][_0x4858fd]={
'setup':function(){
var _0x4b785c=this['ownerDocument']||this,_0xc7cf18=_0x34e0e5['access'](_0x4b785c,_0x4858fd);
_0xc7cf18||_0x4b785c['addEventListener'](_0x244c24,_0x50ea71,!0x0);
_0x34e0e5['access'](_0x4b785c,_0x4858fd,(_0xc7cf18||0x0)+0x1);

},'teardown':function(){
var _0x26d780=this['ownerDocument']||this,_0x41f334=_0x34e0e5['access'](_0x26d780,_0x4858fd)-0x1;
_0x41f334?_0x34e0e5['access'](_0x26d780,_0x4858fd,_0x41f334):(_0x26d780['removeEventListener'](_0x244c24,_0x50ea71,!0x0),_0x34e0e5['remove'](_0x26d780,_0x4858fd));

}
};

});
var _0x33e917=_0x16d07a['location'],_0x17887a=_0x4dc6e7['now'](),_0x683e91=/\?/;
_0x4dc6e7['parseXML']=function(_0x38e706){
var _0x509fb0;
if(!_0x38e706||'string'!=typeof _0x38e706)return null;
try{
_0x509fb0=new _0x16d07a['DOMParser']()['parseFromString'](_0x38e706,'text/xml');

}catch(_0x49cf88){
_0x509fb0=void 0x0;

}return _0x509fb0&&!_0x509fb0['getElementsByTagName']('parsererror')['length']||_0x4dc6e7['error']('Invalid\x20XML:\x20'+_0x38e706),_0x509fb0;

};
var _0x35a817=/\[\]$/,_0x10a804=/\r?\n/g,_0x3fb4d8=/^(?:submit|button|image|reset|file)$/i,_0x5dcbea=/^(?:input|select|textarea|keygen)/i;
_0x4dc6e7['param']=function(_0x126b1f,_0x3e567a){
var _0x4bac66,_0x3774b3=[],_0x2064e1=function(_0x4e401b,_0x29d659){
var _0x4573e1=_0x4dc6e7['isFunction'](_0x29d659)?_0x29d659():_0x29d659;
_0x3774b3[_0x3774b3['length']]=encodeURIComponent(_0x4e401b)+'='+encodeURIComponent(null==_0x4573e1?'':_0x4573e1);

};
if(Array['isArray'](_0x126b1f)||_0x126b1f['jquery']&&!_0x4dc6e7['isPlainObject'](_0x126b1f))_0x4dc6e7['each'](_0x126b1f,function(){
_0x2064e1(this['name'],this['value']);

});
else for(_0x4bac66 in _0x126b1f)_0x392a4e(_0x4bac66,_0x126b1f[_0x4bac66],_0x3e567a,_0x2064e1);
return _0x3774b3['join']('&');

};
_0x4dc6e7['fn']['extend']({
'serialize':function(){
return _0x4dc6e7['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x1f138e=_0x4dc6e7['prop'](this,'elements');
return _0x1f138e?_0x4dc6e7['makeArray'](_0x1f138e):this;

})['filter'](function(){
var _0x6c4c9e=this['type'];
return this['name']&&!_0x4dc6e7(this)['is'](':disabled')&&_0x5dcbea['test'](this['nodeName'])&&!_0x3fb4d8['test'](_0x6c4c9e)&&(this['checked']||!_0x534b95['test'](_0x6c4c9e));

})['map'](function(_0x2e40aa,_0x5a5a33){
var _0x48ff4e=_0x4dc6e7(this)['val']();
return null==_0x48ff4e?null:Array['isArray'](_0x48ff4e)?_0x4dc6e7['map'](_0x48ff4e,function(_0x181b46){
return{
'name':_0x5a5a33['name'],'value':_0x181b46['replace'](_0x10a804,'\x0d\x0a')
};

}):{
'name':_0x5a5a33['name'],'value':_0x48ff4e['replace'](_0x10a804,'\x0d\x0a')
};

})['get']();

}
});
var _0x32b705=/%20/g,_0x241ea9=/#.*$/,_0x583bfe=/([?&])_=[^&]*/,_0x3e468b=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x52d946=/^(?:GET|HEAD)$/,_0x21bb12=/^\/\//,_0x309ea9={

},_0x59ab22={

},_0x5a56fe='*/'['concat']('*'),_0x44b116=_0x5e4c2e['createElement']('a');
_0x44b116['href']=_0x33e917['href'];
_0x4dc6e7['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x33e917['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x33e917['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5a56fe,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x4dc6e7['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1e544b,_0x3b93ac){
return _0x3b93ac?_0x3d99a1(_0x3d99a1(_0x1e544b,_0x4dc6e7['ajaxSettings']),_0x3b93ac):_0x3d99a1(_0x4dc6e7['ajaxSettings'],_0x1e544b);

},'ajaxPrefilter':_0x1beaa3(_0x309ea9),'ajaxTransport':_0x1beaa3(_0x59ab22),'ajax':function(_0x5d530b,_0x2cc023){
function _0x4c46c8(_0x377fee,_0x306912,_0x4e2e1c,_0x3a3367){
var _0x161d66,_0x232ec3,_0x2c9070,_0x4b1e6f,_0x1fd03b=_0x306912;
if(!_0x5c65dd){
_0x5c65dd=!0x0;
_0x5f01e8&&_0x16d07a['clearTimeout'](_0x5f01e8);
_0x5684d7=void 0x0;
_0x75f57a=_0x3a3367||'';
_0x264149['readyState']=0x0<_0x377fee?0x4:0x0;
_0x3a3367=0xc8<=_0x377fee&&0x12c>_0x377fee||0x130===_0x377fee;
if(_0x4e2e1c){
_0x2c9070=_0xd22936;
for(var _0x20cf14=_0x264149,_0x2de729,_0x10dfca,_0x50d265,_0x580a86,_0x1bdbd6=_0x2c9070['contents'],_0x336dde=_0x2c9070['dataTypes'];
'*'===_0x336dde[0x0];
)_0x336dde['shift'](),void 0x0===_0x2de729&&(_0x2de729=_0x2c9070['mimeType']||_0x20cf14['getResponseHeader']('Content-Type'));
if(_0x2de729)for(_0x10dfca in _0x1bdbd6)if(_0x1bdbd6[_0x10dfca]&&_0x1bdbd6[_0x10dfca]['test'](_0x2de729)){
_0x336dde['unshift'](_0x10dfca);
break;

}if(_0x336dde[0x0]in _0x4e2e1c)_0x50d265=_0x336dde[0x0];
else{
for(_0x10dfca in _0x4e2e1c){
if(!_0x336dde[0x0]||_0x2c9070['converters'][_0x10dfca+'\x20'+_0x336dde[0x0]]){
_0x50d265=_0x10dfca;
break;

}_0x580a86||(_0x580a86=_0x10dfca);

}_0x50d265=_0x50d265||_0x580a86;

}_0x2c9070=_0x4e2e1c=_0x50d265?(_0x50d265!==_0x336dde[0x0]&&_0x336dde['unshift'](_0x50d265),_0x4e2e1c[_0x50d265]):void 0x0;

}var _0x26d0de;
_0xed367f:{
_0x4e2e1c=_0xd22936;
_0x2de729=_0x2c9070;
_0x10dfca=_0x264149;
_0x50d265=_0x3a3367;
var _0x49e93f,_0x1895e6,_0x6869e3;
_0x2c9070={

};
_0x20cf14=_0x4e2e1c['dataTypes']['slice']();
if(_0x20cf14[0x1])for(_0x49e93f in _0x4e2e1c['converters'])_0x2c9070[_0x49e93f['toLowerCase']()]=_0x4e2e1c['converters'][_0x49e93f];
for(_0x580a86=_0x20cf14['shift']();
_0x580a86;
)if(_0x4e2e1c['responseFields'][_0x580a86]&&(_0x10dfca[_0x4e2e1c['responseFields'][_0x580a86]]=_0x2de729),!_0x6869e3&&_0x50d265&&_0x4e2e1c['dataFilter']&&(_0x2de729=_0x4e2e1c['dataFilter'](_0x2de729,_0x4e2e1c['dataType'])),_0x6869e3=_0x580a86,_0x580a86=_0x20cf14['shift']())if('*'===_0x580a86)_0x580a86=_0x6869e3;
else if('*'!==_0x6869e3&&_0x6869e3!==_0x580a86){
if(_0x49e93f=_0x2c9070[_0x6869e3+'\x20'+_0x580a86]||_0x2c9070['*\x20'+_0x580a86],!_0x49e93f)for(_0x26d0de in _0x2c9070)if(_0x1895e6=_0x26d0de['split']('\x20'),_0x1895e6[0x1]===_0x580a86&&(_0x49e93f=_0x2c9070[_0x6869e3+'\x20'+_0x1895e6[0x0]]||_0x2c9070['*\x20'+_0x1895e6[0x0]])){
!0x0===_0x49e93f?_0x49e93f=_0x2c9070[_0x26d0de]:!0x0!==_0x2c9070[_0x26d0de]&&(_0x580a86=_0x1895e6[0x0],_0x20cf14['unshift'](_0x1895e6[0x1]));
break;

}if(!0x0!==_0x49e93f)if(_0x49e93f&&_0x4e2e1c['throws'])_0x2de729=_0x49e93f(_0x2de729);
else try{
_0x2de729=_0x49e93f(_0x2de729);

}catch(_0x2e3bf6){
_0x26d0de={
'state':'parsererror','error':_0x49e93f?_0x2e3bf6:'No\x20conversion\x20from\x20'+_0x6869e3+'\x20to\x20'+_0x580a86
};
break _0xed367f;

}
}_0x26d0de={
'state':'success','data':_0x2de729
};

}_0x2c9070=_0x26d0de;
_0x3a3367?(_0xd22936['ifModified']&&(_0x4b1e6f=_0x264149['getResponseHeader']('Last-Modified'),_0x4b1e6f&&(_0x4dc6e7['lastModified'][_0x2fa206]=_0x4b1e6f),_0x4b1e6f=_0x264149['getResponseHeader']('etag'),_0x4b1e6f&&(_0x4dc6e7['etag'][_0x2fa206]=_0x4b1e6f)),0xcc===_0x377fee||'HEAD'===_0xd22936['type']?_0x1fd03b='nocontent':0x130===_0x377fee?_0x1fd03b='notmodified':(_0x1fd03b=_0x2c9070['state'],_0x161d66=_0x2c9070['data'],_0x232ec3=_0x2c9070['error'],_0x3a3367=!_0x232ec3)):(_0x232ec3=_0x1fd03b,!_0x377fee&&_0x1fd03b||(_0x1fd03b='error',0x0>_0x377fee&&(_0x377fee=0x0)));
_0x264149['status']=_0x377fee;
_0x264149['statusText']=(_0x306912||_0x1fd03b)+'';
_0x3a3367?_0x322e3b['resolveWith'](_0xed265a,[_0x161d66,_0x1fd03b,_0x264149]):_0x322e3b['rejectWith'](_0xed265a,[_0x264149,_0x1fd03b,_0x232ec3]);
_0x264149['statusCode'](_0x3fc43d);
_0x3fc43d=void 0x0;
_0x103aa6&&_0x4fa35f['trigger'](_0x3a3367?'ajaxSuccess':'ajaxError',[_0x264149,_0xd22936,_0x3a3367?_0x161d66:_0x232ec3]);
_0x27ffa4['fireWith'](_0xed265a,[_0x264149,_0x1fd03b]);
_0x103aa6&&(_0x4fa35f['trigger']('ajaxComplete',[_0x264149,_0xd22936]),--_0x4dc6e7['active']||_0x4dc6e7['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x5d530b&&(_0x2cc023=_0x5d530b,_0x5d530b=void 0x0);
_0x2cc023=_0x2cc023||{

};
var _0x5684d7,_0x2fa206,_0x75f57a,_0x3591dd,_0x5f01e8,_0x49108c,_0x5c65dd,_0x103aa6,_0x469940,_0x5307f2,_0xd22936=_0x4dc6e7['ajaxSetup']({

},_0x2cc023),_0xed265a=_0xd22936['context']||_0xd22936,_0x4fa35f=_0xd22936['context']&&(_0xed265a['nodeType']||_0xed265a['jquery'])?_0x4dc6e7(_0xed265a):_0x4dc6e7['event'],_0x322e3b=_0x4dc6e7['Deferred'](),_0x27ffa4=_0x4dc6e7['Callbacks']('once\x20memory'),_0x3fc43d=_0xd22936['statusCode']||{

},_0x345132={

},_0xa5a959={

},_0x119d03='canceled',_0x264149={
'readyState':0x0,'getResponseHeader':function(_0x5e82d4){
var _0x115786;
if(_0x5c65dd){
if(!_0x3591dd)for(_0x3591dd={

};
_0x115786=_0x3e468b['exec'](_0x75f57a);
)_0x3591dd[_0x115786[0x1]['toLowerCase']()]=_0x115786[0x2];
_0x115786=_0x3591dd[_0x5e82d4['toLowerCase']()];

}return null==_0x115786?null:_0x115786;

},'getAllResponseHeaders':function(){
return _0x5c65dd?_0x75f57a:null;

},'setRequestHeader':function(_0x521664,_0x1298c1){
return null==_0x5c65dd&&(_0x521664=_0xa5a959[_0x521664['toLowerCase']()]=_0xa5a959[_0x521664['toLowerCase']()]||_0x521664,_0x345132[_0x521664]=_0x1298c1),this;

},'overrideMimeType':function(_0x337d7d){
return null==_0x5c65dd&&(_0xd22936['mimeType']=_0x337d7d),this;

},'statusCode':function(_0x268421){
var _0x3b6e0a;
if(_0x268421)if(_0x5c65dd)_0x264149['always'](_0x268421[_0x264149['status']]);
else for(_0x3b6e0a in _0x268421)_0x3fc43d[_0x3b6e0a]=[_0x3fc43d[_0x3b6e0a],_0x268421[_0x3b6e0a]];
return this;

},'abort':function(_0xdce8ad){
_0xdce8ad=_0xdce8ad||_0x119d03;
return _0x5684d7&&_0x5684d7['abort'](_0xdce8ad),_0x4c46c8(0x0,_0xdce8ad),this;

}
};
if(_0x322e3b['promise'](_0x264149),_0xd22936['url']=((_0x5d530b||_0xd22936['url']||_0x33e917['href'])+'')['replace'](_0x21bb12,_0x33e917['protocol']+'//'),_0xd22936['type']=_0x2cc023['method']||_0x2cc023['type']||_0xd22936['method']||_0xd22936['type'],_0xd22936['dataTypes']=(_0xd22936['dataType']||'*')['toLowerCase']()['match'](_0xbbe0b1)||[''],null==_0xd22936['crossDomain']){
_0x49108c=_0x5e4c2e['createElement']('a');
try{
_0x49108c['href']=_0xd22936['url'],_0x49108c['href']=_0x49108c['href'],_0xd22936['crossDomain']=_0x44b116['protocol']+'//'+_0x44b116['host']!=_0x49108c['protocol']+'//'+_0x49108c['host'];

}catch(_0x598d57){
_0xd22936['crossDomain']=!0x0;

}
}if(_0xd22936['data']&&_0xd22936['processData']&&'string'!=typeof _0xd22936['data']&&(_0xd22936['data']=_0x4dc6e7['param'](_0xd22936['data'],_0xd22936['traditional'])),_0x372e05(_0x309ea9,_0xd22936,_0x2cc023,_0x264149),_0x5c65dd)return _0x264149;
(_0x103aa6=_0x4dc6e7['event']&&_0xd22936['global'])&&0x0===_0x4dc6e7['active']++&&_0x4dc6e7['event']['trigger']('ajaxStart');
_0xd22936['type']=_0xd22936['type']['toUpperCase']();
_0xd22936['hasContent']=!_0x52d946['test'](_0xd22936['type']);
_0x2fa206=_0xd22936['url']['replace'](_0x241ea9,'');
_0xd22936['hasContent']?_0xd22936['data']&&_0xd22936['processData']&&0x0===(_0xd22936['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0xd22936['data']=_0xd22936['data']['replace'](_0x32b705,'+')):(_0x5307f2=_0xd22936['url']['slice'](_0x2fa206['length']),_0xd22936['data']&&(_0x2fa206+=(_0x683e91['test'](_0x2fa206)?'&':'?')+_0xd22936['data'],delete _0xd22936['data']),!0x1===_0xd22936['cache']&&(_0x2fa206=_0x2fa206['replace'](_0x583bfe,'$1'),_0x5307f2=(_0x683e91['test'](_0x2fa206)?'&':'?')+'_='+_0x17887a++ +_0x5307f2),_0xd22936['url']=_0x2fa206+_0x5307f2);
_0xd22936['ifModified']&&(_0x4dc6e7['lastModified'][_0x2fa206]&&_0x264149['setRequestHeader']('If-Modified-Since',_0x4dc6e7['lastModified'][_0x2fa206]),_0x4dc6e7['etag'][_0x2fa206]&&_0x264149['setRequestHeader']('If-None-Match',_0x4dc6e7['etag'][_0x2fa206]));
(_0xd22936['data']&&_0xd22936['hasContent']&&!0x1!==_0xd22936['contentType']||_0x2cc023['contentType'])&&_0x264149['setRequestHeader']('Content-Type',_0xd22936['contentType']);
_0x264149['setRequestHeader']('Accept',_0xd22936['dataTypes'][0x0]&&_0xd22936['accepts'][_0xd22936['dataTypes'][0x0]]?_0xd22936['accepts'][_0xd22936['dataTypes'][0x0]]+('*'!==_0xd22936['dataTypes'][0x0]?',\x20'+_0x5a56fe+';
\x20q=0.01':''):_0xd22936['accepts']['*']);
for(_0x469940 in _0xd22936['headers'])_0x264149['setRequestHeader'](_0x469940,_0xd22936['headers'][_0x469940]);
if(_0xd22936['beforeSend']&&(!0x1===_0xd22936['beforeSend']['call'](_0xed265a,_0x264149,_0xd22936)||_0x5c65dd))return _0x264149['abort']();
if(_0x119d03='abort',_0x27ffa4['add'](_0xd22936['complete']),_0x264149['done'](_0xd22936['success']),_0x264149['fail'](_0xd22936['error']),_0x5684d7=_0x372e05(_0x59ab22,_0xd22936,_0x2cc023,_0x264149)){
if(_0x264149['readyState']=0x1,_0x103aa6&&_0x4fa35f['trigger']('ajaxSend',[_0x264149,_0xd22936]),_0x5c65dd)return _0x264149;
_0xd22936['async']&&0x0<_0xd22936['timeout']&&(_0x5f01e8=_0x16d07a['setTimeout'](function(){
_0x264149['abort']('timeout');

},_0xd22936['timeout']));
try{
_0x5c65dd=!0x1,_0x5684d7['send'](_0x345132,_0x4c46c8);

}catch(_0x287ce7){
if(_0x5c65dd)throw _0x287ce7;
_0x4c46c8(-0x1,_0x287ce7);

}
}else _0x4c46c8(-0x1,'No\x20Transport');
return _0x264149;

},'getJSON':function(_0x4715c7,_0x3f9955,_0x524ead){
return _0x4dc6e7['get'](_0x4715c7,_0x3f9955,_0x524ead,'json');

},'getScript':function(_0xf3e796,_0x58ecd0){
return _0x4dc6e7['get'](_0xf3e796,void 0x0,_0x58ecd0,'script');

}
});
_0x4dc6e7['each'](['get','post'],function(_0x36c1f3,_0xc61319){
_0x4dc6e7[_0xc61319]=function(_0x41119e,_0x2dc872,_0x304374,_0x17e766){
return _0x4dc6e7['isFunction'](_0x2dc872)&&(_0x17e766=_0x17e766||_0x304374,_0x304374=_0x2dc872,_0x2dc872=void 0x0),_0x4dc6e7['ajax'](_0x4dc6e7['extend']({
'url':_0x41119e,'type':_0xc61319,'dataType':_0x17e766,'data':_0x2dc872,'success':_0x304374
},_0x4dc6e7['isPlainObject'](_0x41119e)&&_0x41119e));

};

});
_0x4dc6e7['_evalUrl']=function(_0x14c9a0){
return _0x4dc6e7['ajax']({
'url':_0x14c9a0,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x4dc6e7['fn']['extend']({
'wrapAll':function(_0x281d2f){
var _0x1bc0fb;
return this[0x0]&&(_0x4dc6e7['isFunction'](_0x281d2f)&&(_0x281d2f=_0x281d2f['call'](this[0x0])),_0x1bc0fb=_0x4dc6e7(_0x281d2f,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x1bc0fb['insertBefore'](this[0x0]),_0x1bc0fb['map'](function(){
for(var _0x4631d0=this;
_0x4631d0['firstElementChild'];
)_0x4631d0=_0x4631d0['firstElementChild'];
return _0x4631d0;

})['append'](this)),this;

},'wrapInner':function(_0x33044f){
return _0x4dc6e7['isFunction'](_0x33044f)?this['each'](function(_0x511caa){
_0x4dc6e7(this)['wrapInner'](_0x33044f['call'](this,_0x511caa));

}):this['each'](function(){
var _0x5607a3=_0x4dc6e7(this),_0x46d321=_0x5607a3['contents']();
_0x46d321['length']?_0x46d321['wrapAll'](_0x33044f):_0x5607a3['append'](_0x33044f);

});

},'wrap':function(_0x58dc9b){
var _0x15d54a=_0x4dc6e7['isFunction'](_0x58dc9b);
return this['each'](function(_0x468e19){
_0x4dc6e7(this)['wrapAll'](_0x15d54a?_0x58dc9b['call'](this,_0x468e19):_0x58dc9b);

});

},'unwrap':function(_0x6d0d91){
return this['parent'](_0x6d0d91)['not']('body')['each'](function(){
_0x4dc6e7(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x4dc6e7['expr']['pseudos']['hidden']=function(_0xb3d14){
return!_0x4dc6e7['expr']['pseudos']['visible'](_0xb3d14);

};
_0x4dc6e7['expr']['pseudos']['visible']=function(_0x273e71){
return!(!_0x273e71['offsetWidth']&&!_0x273e71['offsetHeight']&&!_0x273e71['getClientRects']()['length']);

};
_0x4dc6e7['ajaxSettings']['xhr']=function(){
try{
return new _0x16d07a['XMLHttpRequest']();

}catch(_0xcebcff){

}
};
var _0xb8be7f={
'0':0xc8,1223:0xcc
},_0x406337=_0x4dc6e7['ajaxSettings']['xhr']();
_0x2c2624['cors']=!!_0x406337&&'withCredentials'in _0x406337;
_0x2c2624['ajax']=_0x406337=!!_0x406337;
_0x4dc6e7['ajaxTransport'](function(_0x3ec2f8){
var _0x597e55,_0x44f0db;
if(_0x2c2624['cors']||_0x406337&&!_0x3ec2f8['crossDomain'])return{
'send':function(_0x436fcc,_0x439035){
var _0x269f18,_0x36a950=_0x3ec2f8['xhr']();
if(_0x36a950['open'](_0x3ec2f8['type'],_0x3ec2f8['url'],_0x3ec2f8['async'],_0x3ec2f8['username'],_0x3ec2f8['password']),_0x3ec2f8['xhrFields'])for(_0x269f18 in _0x3ec2f8['xhrFields'])_0x36a950[_0x269f18]=_0x3ec2f8['xhrFields'][_0x269f18];
_0x3ec2f8['mimeType']&&_0x36a950['overrideMimeType']&&_0x36a950['overrideMimeType'](_0x3ec2f8['mimeType']);
_0x3ec2f8['crossDomain']||_0x436fcc['X-Requested-With']||(_0x436fcc['X-Requested-With']='XMLHttpRequest');
for(_0x269f18 in _0x436fcc)_0x36a950['setRequestHeader'](_0x269f18,_0x436fcc[_0x269f18]);
_0x597e55=function(_0x12f155){
return function(){
_0x597e55&&(_0x597e55=_0x44f0db=_0x36a950['onload']=_0x36a950['onerror']=_0x36a950['onabort']=_0x36a950['onreadystatechange']=null,'abort'===_0x12f155?_0x36a950['abort']():'error'===_0x12f155?'number'!=typeof _0x36a950['status']?_0x439035(0x0,'error'):_0x439035(_0x36a950['status'],_0x36a950['statusText']):_0x439035(_0xb8be7f[_0x36a950['status']]||_0x36a950['status'],_0x36a950['statusText'],'text'!==(_0x36a950['responseType']||'text')||'string'!=typeof _0x36a950['responseText']?{
'binary':_0x36a950['response']
}:{
'text':_0x36a950['responseText']
},_0x36a950['getAllResponseHeaders']()));

};

};
_0x36a950['onload']=_0x597e55();
_0x44f0db=_0x36a950['onerror']=_0x597e55('error');
void 0x0!==_0x36a950['onabort']?_0x36a950['onabort']=_0x44f0db:_0x36a950['onreadystatechange']=function(){
0x4===_0x36a950['readyState']&&_0x16d07a['setTimeout'](function(){
_0x597e55&&_0x44f0db();

});

};
_0x597e55=_0x597e55('abort');
try{
_0x36a950['send'](_0x3ec2f8['hasContent']&&_0x3ec2f8['data']||null);

}catch(_0x516b85){
if(_0x597e55)throw _0x516b85;

}
},'abort':function(){
_0x597e55&&_0x597e55();

}
};

});
_0x4dc6e7['ajaxPrefilter'](function(_0x1c6fe4){
_0x1c6fe4['crossDomain']&&(_0x1c6fe4['contents']['script']=!0x1);

});
_0x4dc6e7['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x97edeb){
return _0x4dc6e7['globalEval'](_0x97edeb),_0x97edeb;

}
}
});
_0x4dc6e7['ajaxPrefilter']('script',function(_0x25cbb5){
void 0x0===_0x25cbb5['cache']&&(_0x25cbb5['cache']=!0x1);
_0x25cbb5['crossDomain']&&(_0x25cbb5['type']='GET');

});
_0x4dc6e7['ajaxTransport']('script',function(_0x1ae299){
if(_0x1ae299['crossDomain']){
var _0x212420,_0x1f5f47;
return{
'send':function(_0x3a4f77,_0x5edc1d){
_0x212420=_0x4dc6e7('<script>')['prop']({
'charset':_0x1ae299['scriptCharset'],'src':_0x1ae299['url']
})['on']('load\x20error',_0x1f5f47=function(_0x226e23){
_0x212420['remove']();
_0x1f5f47=null;
_0x226e23&&_0x5edc1d('error'===_0x226e23['type']?0x194:0xc8,_0x226e23['type']);

});
_0x5e4c2e['head']['appendChild'](_0x212420[0x0]);

},'abort':function(){
_0x1f5f47&&_0x1f5f47();

}
};

}
});
var _0x24b075=[],_0x1b7405=/(=)\?(?=&|$)|\?\?/;
_0x4dc6e7['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x32489f=_0x24b075['pop']()||_0x4dc6e7['expando']+'_'+_0x17887a++;
return this[_0x32489f]=!0x0,_0x32489f;

}
});
_0x4dc6e7['ajaxPrefilter']('json\x20jsonp',function(_0x41ba04,_0x58627f,_0x5f1484){
var _0x11eef8,_0x56a8c7,_0x236274,_0x250299=!0x1!==_0x41ba04['jsonp']&&(_0x1b7405['test'](_0x41ba04['url'])?'url':'string'==typeof _0x41ba04['data']&&0x0===(_0x41ba04['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x1b7405['test'](_0x41ba04['data'])&&'data');
if(_0x250299||'jsonp'===_0x41ba04['dataTypes'][0x0])return _0x11eef8=_0x41ba04['jsonpCallback']=_0x4dc6e7['isFunction'](_0x41ba04['jsonpCallback'])?_0x41ba04['jsonpCallback']():_0x41ba04['jsonpCallback'],_0x250299?_0x41ba04[_0x250299]=_0x41ba04[_0x250299]['replace'](_0x1b7405,'$1'+_0x11eef8):!0x1!==_0x41ba04['jsonp']&&(_0x41ba04['url']+=(_0x683e91['test'](_0x41ba04['url'])?'&':'?')+_0x41ba04['jsonp']+'='+_0x11eef8),_0x41ba04['converters']['script\x20json']=function(){
return _0x236274||_0x4dc6e7['error'](_0x11eef8+'\x20was\x20not\x20called'),_0x236274[0x0];

},_0x41ba04['dataTypes'][0x0]='json',_0x56a8c7=_0x16d07a[_0x11eef8],_0x16d07a[_0x11eef8]=function(){
_0x236274=arguments;

},_0x5f1484['always'](function(){
void 0x0===_0x56a8c7?_0x4dc6e7(_0x16d07a)['removeProp'](_0x11eef8):_0x16d07a[_0x11eef8]=_0x56a8c7;
_0x41ba04[_0x11eef8]&&(_0x41ba04['jsonpCallback']=_0x58627f['jsonpCallback'],_0x24b075['push'](_0x11eef8));
_0x236274&&_0x4dc6e7['isFunction'](_0x56a8c7)&&_0x56a8c7(_0x236274[0x0]);
_0x236274=_0x56a8c7=void 0x0;

}),'script';

});
var _0x58f80f=_0x2c2624,_0x493877,_0x3854b7=_0x5e4c2e['implementation']['createHTMLDocument']('')['body'];
_0x493877=(_0x3854b7['innerHTML']='<form></form><form></form>',0x2===_0x3854b7['childNodes']['length']);
_0x58f80f['createHTMLDocument']=_0x493877;
_0x4dc6e7['parseHTML']=function(_0x4497c6,_0x1e6439,_0xd2f4dd){
if('string'!=typeof _0x4497c6)return[];
'boolean'==typeof _0x1e6439&&(_0xd2f4dd=_0x1e6439,_0x1e6439=!0x1);
var _0x339e92,_0x54a91e,_0x18ed38;
return _0x1e6439||(_0x2c2624['createHTMLDocument']?(_0x1e6439=_0x5e4c2e['implementation']['createHTMLDocument'](''),_0x339e92=_0x1e6439['createElement']('base'),_0x339e92['href']=_0x5e4c2e['location']['href'],_0x1e6439['head']['appendChild'](_0x339e92)):_0x1e6439=_0x5e4c2e),_0x54a91e=_0x161687['exec'](_0x4497c6),_0x18ed38=!_0xd2f4dd&&[],_0x54a91e?[_0x1e6439['createElement'](_0x54a91e[0x1])]:(_0x54a91e=_0x4fb9c0([_0x4497c6],_0x1e6439,_0x18ed38),_0x18ed38&&_0x18ed38['length']&&_0x4dc6e7(_0x18ed38)['remove'](),_0x4dc6e7['merge']([],_0x54a91e['childNodes']));

};
_0x4dc6e7['fn']['load']=function(_0x7424f9,_0x563de7,_0x4f2232){
var _0x20b61e,_0x3fdf73,_0x4dadd4,_0x4a21aa=this,_0x199244=_0x7424f9['indexOf']('\x20');
return-0x1<_0x199244&&(_0x20b61e=_0x260be1(_0x7424f9['slice'](_0x199244)),_0x7424f9=_0x7424f9['slice'](0x0,_0x199244)),_0x4dc6e7['isFunction'](_0x563de7)?(_0x4f2232=_0x563de7,_0x563de7=void 0x0):_0x563de7&&'object'==typeof _0x563de7&&(_0x3fdf73='POST'),0x0<_0x4a21aa['length']&&_0x4dc6e7['ajax']({
'url':_0x7424f9,'type':_0x3fdf73||'GET','dataType':'html','data':_0x563de7
})['done'](function(_0x1f2125){
_0x4dadd4=arguments;
_0x4a21aa['html'](_0x20b61e?_0x4dc6e7('<div>')['append'](_0x4dc6e7['parseHTML'](_0x1f2125))['find'](_0x20b61e):_0x1f2125);

})['always'](_0x4f2232&&function(_0x5d4046,_0x55187c){
_0x4a21aa['each'](function(){
_0x4f2232['apply'](this,_0x4dadd4||[_0x5d4046['responseText'],_0x55187c,_0x5d4046]);

});

}),this;

};
_0x4dc6e7['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x823ded,_0x56677a){
_0x4dc6e7['fn'][_0x56677a]=function(_0x4fb643){
return this['on'](_0x56677a,_0x4fb643);

};

});
_0x4dc6e7['expr']['pseudos']['animated']=function(_0x28bb17){
return _0x4dc6e7['grep'](_0x4dc6e7['timers'],function(_0x2f6e5e){
return _0x28bb17===_0x2f6e5e['elem'];

})['length'];

};
_0x4dc6e7['offset']={
'setOffset':function(_0x458be0,_0x42121b,_0x783f1e){
var _0x1db5ab,_0xe465d1,_0x25598c,_0x37a78c,_0x2770b4,_0x54f808,_0x416b32=_0x4dc6e7['css'](_0x458be0,'position'),_0x5c4ec7=_0x4dc6e7(_0x458be0),_0x375daf={

};
'static'===_0x416b32&&(_0x458be0['style']['position']='relative');
_0x2770b4=_0x5c4ec7['offset']();
_0x25598c=_0x4dc6e7['css'](_0x458be0,'top');
_0x54f808=_0x4dc6e7['css'](_0x458be0,'left');
('absolute'===_0x416b32||'fixed'===_0x416b32)&&-0x1<(_0x25598c+_0x54f808)['indexOf']('auto')?(_0x1db5ab=_0x5c4ec7['position'](),_0x37a78c=_0x1db5ab['top'],_0xe465d1=_0x1db5ab['left']):(_0x37a78c=parseFloat(_0x25598c)||0x0,_0xe465d1=parseFloat(_0x54f808)||0x0);
_0x4dc6e7['isFunction'](_0x42121b)&&(_0x42121b=_0x42121b['call'](_0x458be0,_0x783f1e,_0x4dc6e7['extend']({

},_0x2770b4)));
null!=_0x42121b['top']&&(_0x375daf['top']=_0x42121b['top']-_0x2770b4['top']+_0x37a78c);
null!=_0x42121b['left']&&(_0x375daf['left']=_0x42121b['left']-_0x2770b4['left']+_0xe465d1);
'using'in _0x42121b?_0x42121b['using']['call'](_0x458be0,_0x375daf):_0x5c4ec7['css'](_0x375daf);

}
};
_0x4dc6e7['fn']['extend']({
'offset':function(_0x50a1ea){
if(arguments['length'])return void 0x0===_0x50a1ea?this:this['each'](function(_0x3ea64d){
_0x4dc6e7['offset']['setOffset'](this,_0x50a1ea,_0x3ea64d);

});
var _0x325a77,_0x122bcd,_0x4cb438,_0x223f7d,_0x586b29=this[0x0];
if(_0x586b29)return _0x586b29['getClientRects']()['length']?(_0x4cb438=_0x586b29['getBoundingClientRect'](),_0x325a77=_0x586b29['ownerDocument'],_0x122bcd=_0x325a77['documentElement'],_0x223f7d=_0x325a77['defaultView'],{
'top':_0x4cb438['top']+_0x223f7d['pageYOffset']-_0x122bcd['clientTop'],'left':_0x4cb438['left']+_0x223f7d['pageXOffset']-_0x122bcd['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x21de17,_0x45af4c,_0x487b31=this[0x0],_0xcc9cc8={
'top':0x0,'left':0x0
};
return'fixed'===_0x4dc6e7['css'](_0x487b31,'position')?_0x45af4c=_0x487b31['getBoundingClientRect']():(_0x21de17=this['offsetParent'](),_0x45af4c=this['offset'](),_0x20e2af(_0x21de17[0x0],'html')||(_0xcc9cc8=_0x21de17['offset']()),_0xcc9cc8={
'top':_0xcc9cc8['top']+_0x4dc6e7['css'](_0x21de17[0x0],'borderTopWidth',!0x0),'left':_0xcc9cc8['left']+_0x4dc6e7['css'](_0x21de17[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x45af4c['top']-_0xcc9cc8['top']-_0x4dc6e7['css'](_0x487b31,'marginTop',!0x0),'left':_0x45af4c['left']-_0xcc9cc8['left']-_0x4dc6e7['css'](_0x487b31,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x2f8e89=this['offsetParent'];
_0x2f8e89&&'static'===_0x4dc6e7['css'](_0x2f8e89,'position');
)_0x2f8e89=_0x2f8e89['offsetParent'];
return _0x2f8e89||_0x4c7126;

});

}
});
_0x4dc6e7['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x47fe89,_0x5ae511){
var _0x510226='pageYOffset'===_0x5ae511;
_0x4dc6e7['fn'][_0x47fe89]=function(_0x1a5859){
return _0x2de0a4(this,function(_0xe071e2,_0x5437c4,_0x241c7a){
var _0x44e08b;
return _0x4dc6e7['isWindow'](_0xe071e2)?_0x44e08b=_0xe071e2:0x9===_0xe071e2['nodeType']&&(_0x44e08b=_0xe071e2['defaultView']),void 0x0===_0x241c7a?_0x44e08b?_0x44e08b[_0x5ae511]:_0xe071e2[_0x5437c4]:void(_0x44e08b?_0x44e08b['scrollTo'](_0x510226?_0x44e08b['pageXOffset']:_0x241c7a,_0x510226?_0x241c7a:_0x44e08b['pageYOffset']):_0xe071e2[_0x5437c4]=_0x241c7a);

},_0x47fe89,_0x1a5859,arguments['length']);

};

});
_0x4dc6e7['each'](['top','left'],function(_0x5c784c,_0x39518f){
_0x4dc6e7['cssHooks'][_0x39518f]=_0x2b0c9c(_0x2c2624['pixelPosition'],function(_0x5a1f87,_0x92ed4f){
if(_0x92ed4f)return _0x92ed4f=_0x415064(_0x5a1f87,_0x39518f),_0xb07ffb['test'](_0x92ed4f)?_0x4dc6e7(_0x5a1f87)['position']()[_0x39518f]+'px':_0x92ed4f;

});

});
_0x4dc6e7['each']({
'Height':'height','Width':'width'
},function(_0x4d8736,_0x5072aa){
_0x4dc6e7['each']({
'padding':'inner'+_0x4d8736,'content':_0x5072aa,'':'outer'+_0x4d8736
},function(_0x1399e6,_0x129e30){
_0x4dc6e7['fn'][_0x129e30]=function(_0x5660b4,_0x5ae071){
var _0x18431d=arguments['length']&&(_0x1399e6||'boolean'!=typeof _0x5660b4),_0x5c0274=_0x1399e6||(!0x0===_0x5660b4||!0x0===_0x5ae071?'margin':'border');
return _0x2de0a4(this,function(_0x3c2a6d,_0xc7e26b,_0x551f3a){
var _0x6f0e70;
return _0x4dc6e7['isWindow'](_0x3c2a6d)?0x0===_0x129e30['indexOf']('outer')?_0x3c2a6d['inner'+_0x4d8736]:_0x3c2a6d['document']['documentElement']['client'+_0x4d8736]:0x9===_0x3c2a6d['nodeType']?(_0x6f0e70=_0x3c2a6d['documentElement'],Math['max'](_0x3c2a6d['body']['scroll'+_0x4d8736],_0x6f0e70['scroll'+_0x4d8736],_0x3c2a6d['body']['offset'+_0x4d8736],_0x6f0e70['offset'+_0x4d8736],_0x6f0e70['client'+_0x4d8736])):void 0x0===_0x551f3a?_0x4dc6e7['css'](_0x3c2a6d,_0xc7e26b,_0x5c0274):_0x4dc6e7['style'](_0x3c2a6d,_0xc7e26b,_0x551f3a,_0x5c0274);

},_0x5072aa,_0x18431d?_0x5660b4:void 0x0,_0x18431d);

};

});

});
_0x4dc6e7['fn']['extend']({
'bind':function(_0x4c6c44,_0x492e05,_0x13a1f6){
return this['on'](_0x4c6c44,null,_0x492e05,_0x13a1f6);

},'unbind':function(_0x13abf4,_0xc3511a){
return this['off'](_0x13abf4,null,_0xc3511a);

},'delegate':function(_0x3d3898,_0x53e934,_0x589110,_0x287cd1){
return this['on'](_0x53e934,_0x3d3898,_0x589110,_0x287cd1);

},'undelegate':function(_0x35b9cf,_0x3d44f9,_0x2b528a){
return 0x1===arguments['length']?this['off'](_0x35b9cf,'**'):this['off'](_0x3d44f9,_0x35b9cf||'**',_0x2b528a);

}
});
_0x4dc6e7['holdReady']=function(_0x368ebe){
_0x368ebe?_0x4dc6e7['readyWait']++:_0x4dc6e7['ready'](!0x0);

};
_0x4dc6e7['isArray']=Array['isArray'];
_0x4dc6e7['parseJSON']=JSON['parse'];
_0x4dc6e7['nodeName']=_0x20e2af;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x4dc6e7;

});
var _0x1e74c4=_0x16d07a['jQuery'],_0x50be35=_0x16d07a['$'];
return _0x4dc6e7['noConflict']=function(_0x4c4244){
return _0x16d07a['$']===_0x4dc6e7&&(_0x16d07a['$']=_0x50be35),_0x4c4244&&_0x16d07a['jQuery']===_0x4dc6e7&&(_0x16d07a['jQuery']=_0x1e74c4),_0x4dc6e7;

},_0x272ac9||(_0x16d07a['jQuery']=_0x16d07a['$']=_0x4dc6e7),_0x4dc6e7;

});
function getInternetExplorerVersion(){
var _0x12a3a7=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x12a3a7=parseFloat(RegExp['$1']));
return _0x12a3a7;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x125af9){
for(var _0x2bb967=window['location']['search']['substring'](0x1)['split']('&'),_0x4bb481=0x0;
_0x4bb481<_0x2bb967['length'];
_0x4bb481++){
var _0x46865d=_0x2bb967[_0x4bb481]['split']('=');
if(decodeURIComponent(_0x46865d[0x0])==_0x125af9)return decodeURIComponent(_0x46865d[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x169378,_0x3761ae){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x3761ae||null;
this['settings']={

};
for(var _0x2637bf in this['defaults'])this['settings'][_0x2637bf]=this['defaults'][_0x2637bf];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x169378))for(var _0x2a144e in _0x169378)this['settings'][_0x2a144e]=_0x169378[_0x2a144e];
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
var _0x4ed0fa=this,_0x133647=this['settings'],_0xe16674={

},_0x502c57;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0xe16674=jukebox['Manager']['features']);
if(!0x0===_0xe16674['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1b79b5=function(_0x496a24){
_0x4ed0fa['__addToManager'](_0x496a24);

};
this['context']['addEventListener']('canplaythrough',_0x1b79b5,!0x0);
window['setTimeout'](function(){
_0x4ed0fa['context']['removeEventListener']('canplaythrough',_0x1b79b5,!0x0);
_0x1b79b5('timeout');

},_0x133647['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x502c57 in this['HTML5API'])this[_0x502c57]=this['HTML5API'][_0x502c57];
0x1<_0xe16674['channels']?!0x0===_0x133647['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x133647['spritemap'][_0x133647['autoplay']]&&this['play'](_0x133647['autoplay']):0x1===_0xe16674['channels']&&void 0x0!==_0x133647['spritemap'][_0x133647['autoplay']]&&(this['backgroundMusic']=_0x133647['spritemap'][_0x133647['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x133647['autoplay']));
0x1==_0xe16674['channels']&&!0x0!==_0x133647['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x4ed0fa['isPlaying']&&(_0x4ed0fa['pause'](),_0x4ed0fa['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x4ed0fa['__wasAutoPaused']&&(_0x4ed0fa['resume'](),delete _0x4ed0fa['_wasAutoPaused']);

}));

}else if(!0x0===_0xe16674['flashaudio']){
for(_0x502c57 in this['FLASHAPI'])this[_0x502c57]=this['FLASHAPI'][_0x502c57];
_0xe16674=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x133647['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0xe16674);
!0x0===_0x133647['autoplay']?this['play'](0x0):_0x133647['spritemap'][_0x133647['autoplay']]&&this['play'](_0x133647['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x4a5b0a){
var _0x59d037,_0x417ff2=this['settings']['flashMediaElement'],_0x41fa89,_0x48ea44={
'flashvars':_0x4a5b0a['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x59d037=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x59d037);
var _0x5981dc=document['createElement']('object');
_0x5981dc['id']='jukebox-flashstream-'+this['id'];
_0x5981dc['setAttribute']('type','application/x-shockwave-flash');
_0x5981dc['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x5981dc['setAttribute']('width','0');
_0x5981dc['setAttribute']('height','0');
_0x48ea44['movie']=_0x417ff2+'?x='+(Date['now']?Date['now']():+new Date());
_0x48ea44['flashvars']=_0x4a5b0a['join']('&amp;
');
for(_0x41fa89 in _0x48ea44)_0x4a5b0a=document['createElement']('param'),_0x4a5b0a['setAttribute']('name',_0x41fa89),_0x4a5b0a['setAttribute']('value',_0x48ea44[_0x41fa89]),_0x5981dc['appendChild'](_0x4a5b0a);
_0x59d037['outerHTML']=_0x5981dc['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x59d037=document['createElement']('embed');
_0x59d037['id']='jukebox-flashstream-'+this['id'];
_0x59d037['setAttribute']('type','application/x-shockwave-flash');
_0x59d037['setAttribute']('width','100');
_0x59d037['setAttribute']('height','100');
_0x48ea44['play']=!0x1;
_0x48ea44['loop']=!0x1;
_0x48ea44['src']=_0x417ff2+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x41fa89 in _0x48ea44)_0x59d037['setAttribute'](_0x41fa89,_0x48ea44[_0x41fa89]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x59d037);
this['context']=_0x59d037;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x2c8750=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x2c8750,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x2c8750-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x24ba49,_0x3605d9){
if(null!==this['isPlaying']&&!0x0!==_0x3605d9)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x24ba49,this['id']);
else{
var _0x1f526c=this['settings']['spritemap'],_0x199f00;
if(void 0x0!==_0x1f526c[_0x24ba49])_0x199f00=_0x1f526c[_0x24ba49]['start'];
else if('number'===typeof _0x24ba49){
_0x199f00=_0x24ba49;
for(var _0x21e70b in _0x1f526c)if(_0x199f00>=_0x1f526c[_0x21e70b]['start']&&_0x199f00<=_0x1f526c[_0x21e70b]['end']){
_0x24ba49=_0x21e70b;
break;

}
}void 0x0!==_0x199f00&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x1f526c[_0x24ba49])&&(this['isPlaying']=this['settings']['spritemap'][_0x24ba49],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x199f00));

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

},'resume':function(_0x92a32f){
_0x92a32f='number'===typeof _0x92a32f?_0x92a32f:this['__lastPosition'];
if(null!==_0x92a32f)return this['play'](_0x92a32f),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x11ddf5){
this['context']['volume']=_0x11ddf5;
return 0.0001>Math['abs'](this['context']['volume']-_0x11ddf5)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x1776de){
try{
return this['context']['currentTime']=_0x1776de,!0x0;

}catch(_0x56e441){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x28f517){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x28f517),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0xe2cb19){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0xe2cb19):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x533dd3){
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
for(var _0x51fbbc in this['defaults'])this['settings'][_0x51fbbc]=this['defaults'][_0x51fbbc];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x533dd3))for(var _0x3080fb in _0x533dd3)this['settings'][_0x3080fb]=_0x533dd3[_0x3080fb];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0xf2972d=window['Audio']&&new Audio();
if(_0xf2972d&&_0xf2972d['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4b9bb7=[{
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
}],_0x5230bc,_0xa5b83d,_0x55dfd7=0x0,_0x55c9ac=_0x4b9bb7['length'];
_0x55dfd7<_0x55c9ac;
_0x55dfd7++)if(_0xa5b83d=_0x4b9bb7[_0x55dfd7]['e'],_0x4b9bb7[_0x55dfd7]['m']['length']&&'object'===typeof _0x4b9bb7[_0x55dfd7]['m'])for(var _0x38d59e=0x0,_0x4c7db9=_0x4b9bb7[_0x55dfd7]['m']['length'];
_0x38d59e<_0x4c7db9;
_0x38d59e++)if(_0x5230bc=_0x4b9bb7[_0x55dfd7]['m'][_0x38d59e],''!==_0xf2972d['canPlayType'](_0x5230bc)){
this['codecs'][_0xa5b83d]=_0x5230bc;
break;

}else this['codecs'][_0xa5b83d]||(this['codecs'][_0xa5b83d]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0xf2972d['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0xf2972d['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x1da76c){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x3b34ae){
return this['__players']&&void 0x0!==this['__players'][_0x3b34ae]?this['__players'][_0x3b34ae]:null;

},'__getClone':function(_0x1b5ce1,_0x154947){
for(var _0x1f89d8 in this['__clones']){
var _0x48ec17=this['__clones'][_0x1f89d8];
if(null===_0x48ec17['isPlaying']&&_0x48ec17['origin']===_0x1b5ce1)return _0x48ec17;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x154947)){
_0x1f89d8={

};
for(var _0x372d7a in _0x154947)_0x1f89d8[_0x372d7a]=_0x154947[_0x372d7a];
_0x1f89d8['autoplay']=!0x1;
_0x372d7a=new jukebox['Player'](_0x1f89d8,_0x1b5ce1);
_0x372d7a['isClone']=!0x0;
_0x372d7a['wasReady']=!0x1;
return this['__clones'][_0x372d7a['id']]=_0x372d7a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x24b791=this['__queue'][0x0],_0x402230=this['__getPlayerById'](_0x24b791['origin']);
if(null!==_0x402230){
var _0x4259da=this['__getClone'](_0x24b791['origin'],_0x402230['settings']);
null!==_0x4259da&&(!0x0===this['features']['volume']&&(_0x402230=this['__players'][_0x24b791['origin']])&&_0x4259da['setVolume'](_0x402230['getVolume']()),this['add'](_0x4259da),_0x4259da['play'](_0x24b791['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x4259da in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x24b791=this['__queue'][0x0],_0x402230=this['__getPlayerById'](_0x24b791['origin']),null!==_0x402230&&_0x402230['play'](_0x24b791['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x24b791=this['__players'][_0x4259da],_0x402230=_0x24b791['getCurrentTime']()||0x0,_0x24b791['isPlaying']&&!0x1===_0x24b791['wasReady']?_0x24b791['wasReady']=_0x24b791['setCurrentTime'](_0x24b791['isPlaying']['start']):_0x24b791['isPlaying']&&!0x0===_0x24b791['wasReady']?_0x402230>_0x24b791['isPlaying']['end']&&(!0x0===_0x24b791['isPlaying']['loop']?_0x24b791['play'](_0x24b791['isPlaying']['start'],!0x0):_0x24b791['stop']()):_0x24b791['isClone']&&null===_0x24b791['isPlaying']?this['remove'](_0x24b791):void 0x0!==_0x24b791['backgroundMusic']&&null===_0x24b791['isPlaying']&&_0x402230>_0x24b791['backgroundMusic']['end']&&_0x24b791['backgroundHackForiOS']();

},'getPlayableResource':function(_0x20905e){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x20905e)&&(_0x20905e=[_0x20905e]);
for(var _0x32c44f=0x0,_0x41095e=_0x20905e['length'];
_0x32c44f<_0x41095e;
_0x32c44f++){
var _0x2850c2=_0x20905e[_0x32c44f],_0x5d7141=_0x2850c2['match'](/\.([^\.]*)$/)[0x1];
if(_0x5d7141&&this['codecs'][_0x5d7141])return _0x2850c2;

}return null;

},'add':function(_0xedc3b0){
return _0xedc3b0 instanceof jukebox['Player']&&void 0x0===this['__players'][_0xedc3b0['id']]?(this['__playersLength']++,this['__players'][_0xedc3b0['id']]=_0xedc3b0,!0x0):!0x1;

},'remove':function(_0x2ec872){
return _0x2ec872 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x2ec872['id']]?(this['__playersLength']--,delete this['__players'][_0x2ec872['id']],!0x0):!0x1;

},'addToQueue':function(_0x447293,_0x5c163e){
return('string'===typeof _0x447293||'number'===typeof _0x447293)&&void 0x0!==this['__players'][_0x5c163e]?(this['__queue']['push']({
'pointer':_0x447293,'origin':_0x5c163e
}),!0x0):!0x1;

}
};
(function(){
var _0x15fb9a=function(){
this['init']();

};
_0x15fb9a['prototype']={
'init':function(){
var _0x160b73=this||_0x3dee02;
_0x160b73['_counter']=0x3e8;
_0x160b73['_codecs']={

};
_0x160b73['_howls']=[];
_0x160b73['_muted']=!0x1;
_0x160b73['_volume']=0x1;
_0x160b73['_canPlayEvent']='canplaythrough';
_0x160b73['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x160b73['masterGain']=null;
_0x160b73['noAudio']=!0x1;
_0x160b73['usingWebAudio']=!0x0;
_0x160b73['autoSuspend']=!0x0;
_0x160b73['ctx']=null;
_0x160b73['mobileAutoEnable']=!0x0;
_0x160b73['_setup']();
return _0x160b73;

},'volume':function(_0x344563){
var _0x122510=this||_0x3dee02;
_0x344563=parseFloat(_0x344563);
_0x122510['ctx']||_0x3da7ab();
if('undefined'!==typeof _0x344563&&0x0<=_0x344563&&0x1>=_0x344563){
_0x122510['_volume']=_0x344563;
if(_0x122510['_muted'])return _0x122510;
_0x122510['usingWebAudio']&&_0x122510['masterGain']['gain']['setValueAtTime'](_0x344563,_0x3dee02['ctx']['currentTime']);
for(var _0x3bdf6f=0x0;
_0x3bdf6f<_0x122510['_howls']['length'];
_0x3bdf6f++)if(!_0x122510['_howls'][_0x3bdf6f]['_webAudio'])for(var _0x334e39=_0x122510['_howls'][_0x3bdf6f]['_getSoundIds'](),_0x129779=0x0;
_0x129779<_0x334e39['length'];
_0x129779++){
var _0x5a7605=_0x122510['_howls'][_0x3bdf6f]['_soundById'](_0x334e39[_0x129779]);
_0x5a7605&&_0x5a7605['_node']&&(_0x5a7605['_node']['volume']=_0x5a7605['_volume']*_0x344563);

}return _0x122510;

}return _0x122510['_volume'];

},'mute':function(_0x8b1ed8){
var _0x567917=this||_0x3dee02;
_0x567917['ctx']||_0x3da7ab();
_0x567917['_muted']=_0x8b1ed8;
_0x567917['usingWebAudio']&&_0x567917['masterGain']['gain']['setValueAtTime'](_0x8b1ed8?0x0:_0x567917['_volume'],_0x3dee02['ctx']['currentTime']);
for(var _0x410391=0x0;
_0x410391<_0x567917['_howls']['length'];
_0x410391++)if(!_0x567917['_howls'][_0x410391]['_webAudio'])for(var _0x176dd5=_0x567917['_howls'][_0x410391]['_getSoundIds'](),_0x33bbd3=0x0;
_0x33bbd3<_0x176dd5['length'];
_0x33bbd3++){
var _0x2d890c=_0x567917['_howls'][_0x410391]['_soundById'](_0x176dd5[_0x33bbd3]);
_0x2d890c&&_0x2d890c['_node']&&(_0x2d890c['_node']['muted']=_0x8b1ed8?!0x0:_0x2d890c['_muted']);

}return _0x567917;

},'unload':function(){
for(var _0x56dfc3=this||_0x3dee02,_0x51c40a=_0x56dfc3['_howls']['length']-0x1;
0x0<=_0x51c40a;
_0x51c40a--)_0x56dfc3['_howls'][_0x51c40a]['unload']();
_0x56dfc3['usingWebAudio']&&_0x56dfc3['ctx']&&'undefined'!==typeof _0x56dfc3['ctx']['close']&&(_0x56dfc3['ctx']['close'](),_0x56dfc3['ctx']=null,_0x3da7ab());
return _0x56dfc3;

},'codecs':function(_0x306fcf){
return(this||_0x3dee02)['_codecs'][_0x306fcf['replace'](/^x-/,'')];

},'_setup':function(){
var _0x4e09f5=this||_0x3dee02;
_0x4e09f5['state']=_0x4e09f5['ctx']?_0x4e09f5['ctx']['state']||'running':'running';
_0x4e09f5['_autoSuspend']();
if(!_0x4e09f5['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x1b82f1=new Audio();
'undefined'===typeof _0x1b82f1['oncanplaythrough']&&(_0x4e09f5['_canPlayEvent']='canplay');

}catch(_0x1e390f){
_0x4e09f5['noAudio']=!0x0;

}else _0x4e09f5['noAudio']=!0x0;
try{
_0x1b82f1=new Audio(),_0x1b82f1['muted']&&(_0x4e09f5['noAudio']=!0x0);

}catch(_0x2718e4){

}_0x4e09f5['noAudio']||_0x4e09f5['_setupCodecs']();
return _0x4e09f5;

},'_setupCodecs':function(){
var _0x34ed29=this||_0x3dee02,_0xe7ebd6=null;
try{
_0xe7ebd6='undefined'!==typeof Audio?new Audio():null;

}catch(_0x421c71){
return _0x34ed29;

}if(!_0xe7ebd6||'function'!==typeof _0xe7ebd6['canPlayType'])return _0x34ed29;
var _0x3deb0a=_0xe7ebd6['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x4175e5=_0x34ed29['_navigator']&&_0x34ed29['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x4175e5=_0x4175e5&&0x21>parseInt(_0x4175e5[0x0]['split']('/')[0x1],0xa);
_0x34ed29['_codecs']={
'mp3':!(_0x4175e5||!_0x3deb0a&&!_0xe7ebd6['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x3deb0a,'opus':!!_0xe7ebd6['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xe7ebd6['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0xe7ebd6['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xe7ebd6['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xe7ebd6['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0xe7ebd6['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0xe7ebd6['canPlayType']('audio/x-m4a;
')||_0xe7ebd6['canPlayType']('audio/m4a;
')||_0xe7ebd6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xe7ebd6['canPlayType']('audio/x-mp4;
')||_0xe7ebd6['canPlayType']('audio/mp4;
')||_0xe7ebd6['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xe7ebd6['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0xe7ebd6['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0xe7ebd6['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0xe7ebd6['canPlayType']('audio/x-flac;
')||_0xe7ebd6['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x34ed29;

},'_enableMobileAudio':function(){
var _0x53828e=this||_0x3dee02,_0x67c33e=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi|Chrome/i['test'](_0x53828e['_navigator']&&_0x53828e['_navigator']['userAgent']);
if(!_0x53828e['_mobileEnabled']&&_0x53828e['ctx']&&_0x67c33e){
_0x53828e['_mobileEnabled']=!0x1;
_0x53828e['mobileAutoEnable']=!0x1;
!_0x53828e['_mobileUnloaded']&&0xac44!==_0x53828e['ctx']['sampleRate']&&(_0x53828e['_mobileUnloaded']=!0x0,_0x53828e['unload']());
_0x53828e['_scratchBuffer']=_0x53828e['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x484b39=function(){
_0x3dee02['_autoResume']();
var _0x40c705=_0x53828e['ctx']['createBufferSource']();
_0x40c705['buffer']=_0x53828e['_scratchBuffer'];
_0x40c705['connect'](_0x53828e['ctx']['destination']);
'undefined'===typeof _0x40c705['start']?_0x40c705['noteOn'](0x0):_0x40c705['start'](0x0);
'function'===typeof _0x53828e['ctx']['resume']&&_0x53828e['ctx']['resume']();
_0x40c705['onended']=function(){
_0x40c705['disconnect'](0x0);
_0x53828e['_mobileEnabled']=!0x0;
document['removeEventListener']('touchstart',_0x484b39,!0x0);
document['removeEventListener']('touchend',_0x484b39,!0x0);
document['removeEventListener']('click',_0x484b39,!0x0);
for(var _0x3981a9=0x0;
_0x3981a9<_0x53828e['_howls']['length'];
_0x3981a9++)_0x53828e['_howls'][_0x3981a9]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x484b39,!0x0);
document['addEventListener']('touchend',_0x484b39,!0x0);
document['addEventListener']('click',_0x484b39,!0x0);
return _0x53828e;

}
},'_autoSuspend':function(){
var _0x3f0fbe=this;
if(_0x3f0fbe['autoSuspend']&&_0x3f0fbe['ctx']&&'undefined'!==typeof _0x3f0fbe['ctx']['suspend']&&_0x3dee02['usingWebAudio']){
for(var _0x566403=0x0;
_0x566403<_0x3f0fbe['_howls']['length'];
_0x566403++)if(_0x3f0fbe['_howls'][_0x566403]['_webAudio'])for(var _0x5ddc5c=0x0;
_0x5ddc5c<_0x3f0fbe['_howls'][_0x566403]['_sounds']['length'];
_0x5ddc5c++)if(!_0x3f0fbe['_howls'][_0x566403]['_sounds'][_0x5ddc5c]['_paused'])return _0x3f0fbe;
_0x3f0fbe['_suspendTimer']&&clearTimeout(_0x3f0fbe['_suspendTimer']);
_0x3f0fbe['_suspendTimer']=setTimeout(function(){
_0x3f0fbe['autoSuspend']&&(_0x3f0fbe['_suspendTimer']=null,_0x3f0fbe['state']='suspending',_0x3f0fbe['ctx']['suspend']()['then'](function(){
_0x3f0fbe['state']='suspended';
_0x3f0fbe['_resumeAfterSuspend']&&(delete _0x3f0fbe['_resumeAfterSuspend'],_0x3f0fbe['_autoResume']());

}));

},0x7530);
return _0x3f0fbe;

}
},'_autoResume':function(){
var _0x2409ae=this;
if(_0x2409ae['ctx']&&'undefined'!==typeof _0x2409ae['ctx']['resume']&&_0x3dee02['usingWebAudio'])return'running'===_0x2409ae['state']&&_0x2409ae['_suspendTimer']?(clearTimeout(_0x2409ae['_suspendTimer']),_0x2409ae['_suspendTimer']=null):'suspended'===_0x2409ae['state']?(_0x2409ae['ctx']['resume']()['then'](function(){
_0x2409ae['state']='running';
for(var _0x5d4c1f=0x0;
_0x5d4c1f<_0x2409ae['_howls']['length'];
_0x5d4c1f++)_0x2409ae['_howls'][_0x5d4c1f]['_emit']('resume');

}),_0x2409ae['_suspendTimer']&&(clearTimeout(_0x2409ae['_suspendTimer']),_0x2409ae['_suspendTimer']=null)):'suspending'===_0x2409ae['state']&&(_0x2409ae['_resumeAfterSuspend']=!0x0),_0x2409ae;

}
};
var _0x3dee02=new _0x15fb9a(),_0xba0b18=function(_0x41d894){
!_0x41d894['src']||0x0===_0x41d894['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x41d894);

};
_0xba0b18['prototype']={
'init':function(_0x21b5f6){
var _0x3e85c2=this;
_0x3dee02['ctx']||_0x3da7ab();
_0x3e85c2['_autoplay']=_0x21b5f6['autoplay']||!0x1;
_0x3e85c2['_format']='string'!==typeof _0x21b5f6['format']?_0x21b5f6['format']:[_0x21b5f6['format']];
_0x3e85c2['_html5']=_0x21b5f6['html5']||!0x1;
_0x3e85c2['_muted']=_0x21b5f6['mute']||!0x1;
_0x3e85c2['_loop']=_0x21b5f6['loop']||!0x1;
_0x3e85c2['_pool']=_0x21b5f6['pool']||0x5;
_0x3e85c2['_preload']='boolean'===typeof _0x21b5f6['preload']?_0x21b5f6['preload']:!0x0;
_0x3e85c2['_rate']=_0x21b5f6['rate']||0x1;
_0x3e85c2['_sprite']=_0x21b5f6['sprite']||{

};
_0x3e85c2['_src']='string'!==typeof _0x21b5f6['src']?_0x21b5f6['src']:[_0x21b5f6['src']];
_0x3e85c2['_volume']=void 0x0!==_0x21b5f6['volume']?_0x21b5f6['volume']:0x1;
_0x3e85c2['_xhrWithCredentials']=_0x21b5f6['xhrWithCredentials']||!0x1;
_0x3e85c2['_duration']=0x0;
_0x3e85c2['_state']='unloaded';
_0x3e85c2['_sounds']=[];
_0x3e85c2['_endTimers']={

};
_0x3e85c2['_queue']=[];
_0x3e85c2['_playLock']=!0x1;
_0x3e85c2['_onend']=_0x21b5f6['onend']?[{
'fn':_0x21b5f6['onend']
}]:[];
_0x3e85c2['_onfade']=_0x21b5f6['onfade']?[{
'fn':_0x21b5f6['onfade']
}]:[];
_0x3e85c2['_onload']=_0x21b5f6['onload']?[{
'fn':_0x21b5f6['onload']
}]:[];
_0x3e85c2['_onloaderror']=_0x21b5f6['onloaderror']?[{
'fn':_0x21b5f6['onloaderror']
}]:[];
_0x3e85c2['_onplayerror']=_0x21b5f6['onplayerror']?[{
'fn':_0x21b5f6['onplayerror']
}]:[];
_0x3e85c2['_onpause']=_0x21b5f6['onpause']?[{
'fn':_0x21b5f6['onpause']
}]:[];
_0x3e85c2['_onplay']=_0x21b5f6['onplay']?[{
'fn':_0x21b5f6['onplay']
}]:[];
_0x3e85c2['_onstop']=_0x21b5f6['onstop']?[{
'fn':_0x21b5f6['onstop']
}]:[];
_0x3e85c2['_onmute']=_0x21b5f6['onmute']?[{
'fn':_0x21b5f6['onmute']
}]:[];
_0x3e85c2['_onvolume']=_0x21b5f6['onvolume']?[{
'fn':_0x21b5f6['onvolume']
}]:[];
_0x3e85c2['_onrate']=_0x21b5f6['onrate']?[{
'fn':_0x21b5f6['onrate']
}]:[];
_0x3e85c2['_onseek']=_0x21b5f6['onseek']?[{
'fn':_0x21b5f6['onseek']
}]:[];
_0x3e85c2['_onunlock']=_0x21b5f6['onunlock']?[{
'fn':_0x21b5f6['onunlock']
}]:[];
_0x3e85c2['_onresume']=[];
_0x3e85c2['_webAudio']=_0x3dee02['usingWebAudio']&&!_0x3e85c2['_html5'];
'undefined'!==typeof _0x3dee02['ctx']&&_0x3dee02['ctx']&&_0x3dee02['mobileAutoEnable']&&_0x3dee02['_enableMobileAudio']();
_0x3dee02['_howls']['push'](_0x3e85c2);
_0x3e85c2['_autoplay']&&_0x3e85c2['_queue']['push']({
'event':'play','action':function(){
_0x3e85c2['play']();

}
});
_0x3e85c2['_preload']&&_0x3e85c2['load']();
return _0x3e85c2;

},'load':function(){
var _0x4c55d6=null;
if(_0x3dee02['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x35738e=0x0;
_0x35738e<this['_src']['length'];
_0x35738e++){
var _0x12339a,_0x466538;
if(this['_format']&&this['_format'][_0x35738e])_0x12339a=this['_format'][_0x35738e];
else{
_0x466538=this['_src'][_0x35738e];
if('string'!==typeof _0x466538){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x12339a=/^data:audio\/([^;
,]+);
/i['exec'](_0x466538))||(_0x12339a=/\.([^.]+)$/['exec'](_0x466538['split']('?',0x1)[0x0]));
_0x12339a&&(_0x12339a=_0x12339a[0x1]['toLowerCase']());

}_0x12339a||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x12339a&&_0x3dee02['codecs'](_0x12339a)){
_0x4c55d6=this['_src'][_0x35738e];
break;

}
}if(_0x4c55d6){
this['_src']=_0x4c55d6;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x4c55d6['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x1f345e(this);
if(this['_webAudio']){
var _0x3b4f2d=this,_0x49f36b=_0x3b4f2d['_src'];
if(_0x142f38[_0x49f36b])_0x3b4f2d['_duration']=_0x142f38[_0x49f36b]['duration'],_0x521d12(_0x3b4f2d);
else if(/^data:[^;
]+;
base64,/['test'](_0x49f36b)){
_0x4c55d6=atob(_0x49f36b['split'](',')[0x1]);
_0x35738e=new Uint8Array(_0x4c55d6['length']);
for(_0x12339a=0x0;
_0x12339a<_0x4c55d6['length'];
++_0x12339a)_0x35738e[_0x12339a]=_0x4c55d6['charCodeAt'](_0x12339a);
_0x1cee22(_0x35738e['buffer'],_0x3b4f2d);

}else{
var _0x3a0ce7=new XMLHttpRequest();
_0x3a0ce7['open']('GET',_0x49f36b,!0x0);
_0x3a0ce7['withCredentials']=_0x3b4f2d['_xhrWithCredentials'];
_0x3a0ce7['responseType']='arraybuffer';
_0x3a0ce7['onload']=function(){
var _0x301674=(_0x3a0ce7['status']+'')[0x0];
'0'!==_0x301674&&'2'!==_0x301674&&'3'!==_0x301674?_0x3b4f2d['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x3a0ce7['status']+'.'):_0x1cee22(_0x3a0ce7['response'],_0x3b4f2d);

};
_0x3a0ce7['onerror']=function(){
_0x3b4f2d['_webAudio']&&(_0x3b4f2d['_html5']=!0x0,_0x3b4f2d['_webAudio']=!0x1,_0x3b4f2d['_sounds']=[],delete _0x142f38[_0x49f36b],_0x3b4f2d['load']());

};
try{
_0x3a0ce7['send']();

}catch(_0x460006){
_0x3a0ce7['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x25c729,_0x44ce75){
var _0x46b3a4=this,_0x198da1=null;
if('number'===typeof _0x25c729)_0x198da1=_0x25c729,_0x25c729=null;
else{
if('string'===typeof _0x25c729&&'loaded'===_0x46b3a4['_state']&&!_0x46b3a4['_sprite'][_0x25c729])return null;
if('undefined'===typeof _0x25c729){
_0x25c729='__default';
for(var _0x3da6ce=0x0,_0x239fca=0x0;
_0x239fca<_0x46b3a4['_sounds']['length'];
_0x239fca++)_0x46b3a4['_sounds'][_0x239fca]['_paused']&&!_0x46b3a4['_sounds'][_0x239fca]['_ended']&&(_0x3da6ce++,_0x198da1=_0x46b3a4['_sounds'][_0x239fca]['_id']);
0x1===_0x3da6ce?_0x25c729=null:_0x198da1=null;

}
}var _0x342595=_0x198da1?_0x46b3a4['_soundById'](_0x198da1):_0x46b3a4['_inactiveSound']();
if(!_0x342595)return null;
_0x198da1&&!_0x25c729&&(_0x25c729=_0x342595['_sprite']||'__default');
if('loaded'!==_0x46b3a4['_state']){
_0x342595['_sprite']=_0x25c729;
_0x342595['_ended']=!0x1;
var _0x26f000=_0x342595['_id'];
_0x46b3a4['_queue']['push']({
'event':'play','action':function(){
_0x46b3a4['play'](_0x26f000);

}
});
return _0x26f000;

}if(_0x198da1&&!_0x342595['_paused'])return _0x44ce75||_0x46b3a4['_loadQueue']('play'),_0x342595['_id'];
_0x46b3a4['_webAudio']&&_0x3dee02['_autoResume']();
var _0x1a0261=Math['max'](0x0,0x0<_0x342595['_seek']?_0x342595['_seek']:_0x46b3a4['_sprite'][_0x25c729][0x0]/0x3e8),_0x33042c=Math['max'](0x0,(_0x46b3a4['_sprite'][_0x25c729][0x0]+_0x46b3a4['_sprite'][_0x25c729][0x1])/0x3e8-_0x1a0261),_0x3079e4=0x3e8*_0x33042c/Math['abs'](_0x342595['_rate']);
_0x342595['_paused']=!0x1;
_0x342595['_ended']=!0x1;
_0x342595['_sprite']=_0x25c729;
_0x342595['_seek']=_0x1a0261;
_0x342595['_start']=_0x46b3a4['_sprite'][_0x25c729][0x0]/0x3e8;
_0x342595['_stop']=(_0x46b3a4['_sprite'][_0x25c729][0x0]+_0x46b3a4['_sprite'][_0x25c729][0x1])/0x3e8;
_0x342595['_loop']=!(!_0x342595['_loop']&&!_0x46b3a4['_sprite'][_0x25c729][0x2]);
if(_0x342595['_seek']>=_0x342595['_stop'])_0x46b3a4['_ended'](_0x342595);
else{
var _0x5b4ae3=_0x342595['_node'];
if(_0x46b3a4['_webAudio'])_0x198da1=function(){
_0x46b3a4['_refreshBuffer'](_0x342595);
_0x5b4ae3['gain']['setValueAtTime'](_0x342595['_muted']||_0x46b3a4['_muted']?0x0:_0x342595['_volume'],_0x3dee02['ctx']['currentTime']);
_0x342595['_playStart']=_0x3dee02['ctx']['currentTime'];
'undefined'===typeof _0x5b4ae3['bufferSource']['start']?_0x342595['_loop']?_0x5b4ae3['bufferSource']['noteGrainOn'](0x0,_0x1a0261,0x15180):_0x5b4ae3['bufferSource']['noteGrainOn'](0x0,_0x1a0261,_0x33042c):_0x342595['_loop']?_0x5b4ae3['bufferSource']['start'](0x0,_0x1a0261,0x15180):_0x5b4ae3['bufferSource']['start'](0x0,_0x1a0261,_0x33042c);
Infinity!==_0x3079e4&&(_0x46b3a4['_endTimers'][_0x342595['_id']]=setTimeout(_0x46b3a4['_ended']['bind'](_0x46b3a4,_0x342595),_0x3079e4));
_0x44ce75||setTimeout(function(){
_0x46b3a4['_emit']('play',_0x342595['_id']);

},0x0);

},'running'===_0x3dee02['state']?_0x198da1():(_0x46b3a4['once']('resume',_0x198da1),_0x46b3a4['_clearTimer'](_0x342595['_id']));
else{
var _0x3caf47=function(){
_0x5b4ae3['currentTime']=_0x1a0261;
_0x5b4ae3['muted']=_0x342595['_muted']||_0x46b3a4['_muted']||_0x3dee02['_muted']||_0x5b4ae3['muted'];
_0x5b4ae3['volume']=_0x342595['_volume']*_0x3dee02['volume']();
_0x5b4ae3['playbackRate']=_0x342595['_rate'];
try{
var _0x32a4f3=_0x5b4ae3['play']();
_0x32a4f3&&'undefined'!==typeof Promise&&(_0x32a4f3 instanceof Promise||'function'===typeof _0x32a4f3['then'])?(_0x46b3a4['_playLock']=!0x0,_0x32a4f3['then'](function(){
_0x46b3a4['_playLock']=!0x1;
_0x44ce75||_0x46b3a4['_emit']('play',_0x342595['_id']);

})['catch'](function(){
_0x46b3a4['_playLock']=!0x1;
_0x46b3a4['_emit']('playerror',_0x342595['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');

})):_0x44ce75||_0x46b3a4['_emit']('play',_0x342595['_id']);
_0x5b4ae3['playbackRate']=_0x342595['_rate'];
_0x5b4ae3['paused']?_0x46b3a4['_emit']('playerror',_0x342595['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x25c729||_0x342595['_loop']?_0x46b3a4['_endTimers'][_0x342595['_id']]=setTimeout(_0x46b3a4['_ended']['bind'](_0x46b3a4,_0x342595),_0x3079e4):(_0x46b3a4['_endTimers'][_0x342595['_id']]=function(){
_0x46b3a4['_ended'](_0x342595);
_0x5b4ae3['removeEventListener']('ended',_0x46b3a4['_endTimers'][_0x342595['_id']],!0x1);

},_0x5b4ae3['addEventListener']('ended',_0x46b3a4['_endTimers'][_0x342595['_id']],!0x1));

}catch(_0x190cbd){
_0x46b3a4['_emit']('playerror',_0x342595['_id'],_0x190cbd);

}
},_0x198da1=window&&window['ejecta']||!_0x5b4ae3['readyState']&&_0x3dee02['_navigator']['isCocoonJS'];
if(0x3<=_0x5b4ae3['readyState']||_0x198da1)_0x3caf47();
else{
var _0x3b1977=function(){
_0x3caf47();
_0x5b4ae3['removeEventListener'](_0x3dee02['_canPlayEvent'],_0x3b1977,!0x1);

};
_0x5b4ae3['addEventListener'](_0x3dee02['_canPlayEvent'],_0x3b1977,!0x1);
_0x46b3a4['_clearTimer'](_0x342595['_id']);

}
}return _0x342595['_id'];

}
},'pause':function(_0x49b4d1,_0x212959){
var _0x1e7bca=this;
if('loaded'!==_0x1e7bca['_state']||_0x1e7bca['_playLock'])return _0x1e7bca['_queue']['push']({
'event':'pause','action':function(){
_0x1e7bca['pause'](_0x49b4d1);

}
}),_0x1e7bca;
for(var _0x18b8f8=_0x1e7bca['_getSoundIds'](_0x49b4d1),_0x4d389d=0x0;
_0x4d389d<_0x18b8f8['length'];
_0x4d389d++){
_0x1e7bca['_clearTimer'](_0x18b8f8[_0x4d389d]);
var _0x182f04=_0x1e7bca['_soundById'](_0x18b8f8[_0x4d389d]);
if(_0x182f04&&!_0x182f04['_paused']&&(_0x182f04['_seek']=_0x1e7bca['seek'](_0x18b8f8[_0x4d389d]),_0x182f04['_rateSeek']=0x0,_0x182f04['_paused']=!0x0,_0x1e7bca['_stopFade'](_0x18b8f8[_0x4d389d]),_0x182f04['_node']))if(_0x1e7bca['_webAudio']){
if(!_0x182f04['_node']['bufferSource'])continue;
'undefined'===typeof _0x182f04['_node']['bufferSource']['stop']?_0x182f04['_node']['bufferSource']['noteOff'](0x0):_0x182f04['_node']['bufferSource']['stop'](0x0);
_0x1e7bca['_cleanBuffer'](_0x182f04['_node']);

}else(!isNaN(_0x182f04['_node']['duration'])||Infinity===_0x182f04['_node']['duration'])&&_0x182f04['_node']['pause']();
_0x212959||_0x1e7bca['_emit']('pause',_0x182f04?_0x182f04['_id']:null);

}return _0x1e7bca;

},'stop':function(_0x4fbedd,_0x5495f1){
var _0x43b42c=this;
if('loaded'!==_0x43b42c['_state']||_0x43b42c['_playLock'])return _0x43b42c['_queue']['push']({
'event':'stop','action':function(){
_0x43b42c['stop'](_0x4fbedd);

}
}),_0x43b42c;
for(var _0x1765ba=_0x43b42c['_getSoundIds'](_0x4fbedd),_0xd10e6e=0x0;
_0xd10e6e<_0x1765ba['length'];
_0xd10e6e++){
_0x43b42c['_clearTimer'](_0x1765ba[_0xd10e6e]);
var _0x826f9b=_0x43b42c['_soundById'](_0x1765ba[_0xd10e6e]);
if(_0x826f9b){
_0x826f9b['_seek']=_0x826f9b['_start']||0x0;
_0x826f9b['_rateSeek']=0x0;
_0x826f9b['_paused']=!0x0;
_0x826f9b['_ended']=!0x0;
_0x43b42c['_stopFade'](_0x1765ba[_0xd10e6e]);
if(_0x826f9b['_node'])if(_0x43b42c['_webAudio'])_0x826f9b['_node']['bufferSource']&&('undefined'===typeof _0x826f9b['_node']['bufferSource']['stop']?_0x826f9b['_node']['bufferSource']['noteOff'](0x0):_0x826f9b['_node']['bufferSource']['stop'](0x0),_0x43b42c['_cleanBuffer'](_0x826f9b['_node']));
else if(!isNaN(_0x826f9b['_node']['duration'])||Infinity===_0x826f9b['_node']['duration'])_0x826f9b['_node']['currentTime']=_0x826f9b['_start']||0x0,_0x826f9b['_node']['pause']();
_0x5495f1||_0x43b42c['_emit']('stop',_0x826f9b['_id']);

}
}return _0x43b42c;

},'mute':function(_0x25fe93,_0x2746ff){
var _0x870753=this;
if('loaded'!==_0x870753['_state']||_0x870753['_playLock'])return _0x870753['_queue']['push']({
'event':'mute','action':function(){
_0x870753['mute'](_0x25fe93,_0x2746ff);

}
}),_0x870753;
if('undefined'===typeof _0x2746ff)if('boolean'===typeof _0x25fe93)_0x870753['_muted']=_0x25fe93;
else return _0x870753['_muted'];
for(var _0x35149f=_0x870753['_getSoundIds'](_0x2746ff),_0x508822=0x0;
_0x508822<_0x35149f['length'];
_0x508822++){
var _0x490640=_0x870753['_soundById'](_0x35149f[_0x508822]);
_0x490640&&(_0x490640['_muted']=_0x25fe93,_0x490640['_interval']&&_0x870753['_stopFade'](_0x490640['_id']),_0x870753['_webAudio']&&_0x490640['_node']?_0x490640['_node']['gain']['setValueAtTime'](_0x25fe93?0x0:_0x490640['_volume'],_0x3dee02['ctx']['currentTime']):_0x490640['_node']&&(_0x490640['_node']['muted']=_0x3dee02['_muted']?!0x0:_0x25fe93),_0x870753['_emit']('mute',_0x490640['_id']));

}return _0x870753;

},'volume':function(){
var _0x58b209=this,_0x2ffe70=arguments,_0xf18fd3,_0x32cc90;
if(0x0===_0x2ffe70['length'])return _0x58b209['_volume'];
0x1===_0x2ffe70['length']||0x2===_0x2ffe70['length']&&'undefined'===typeof _0x2ffe70[0x1]?0x0<=_0x58b209['_getSoundIds']()['indexOf'](_0x2ffe70[0x0])?_0x32cc90=parseInt(_0x2ffe70[0x0],0xa):_0xf18fd3=parseFloat(_0x2ffe70[0x0]):0x2<=_0x2ffe70['length']&&(_0xf18fd3=parseFloat(_0x2ffe70[0x0]),_0x32cc90=parseInt(_0x2ffe70[0x1],0xa));
var _0x15c355;
if('undefined'!==typeof _0xf18fd3&&0x0<=_0xf18fd3&&0x1>=_0xf18fd3){
if('loaded'!==_0x58b209['_state']||_0x58b209['_playLock'])return _0x58b209['_queue']['push']({
'event':'volume','action':function(){
_0x58b209['volume']['apply'](_0x58b209,_0x2ffe70);

}
}),_0x58b209;
'undefined'===typeof _0x32cc90&&(_0x58b209['_volume']=_0xf18fd3);
_0x32cc90=_0x58b209['_getSoundIds'](_0x32cc90);
for(var _0x3a719c=0x0;
_0x3a719c<_0x32cc90['length'];
_0x3a719c++)if(_0x15c355=_0x58b209['_soundById'](_0x32cc90[_0x3a719c]))_0x15c355['_volume']=_0xf18fd3,_0x2ffe70[0x2]||_0x58b209['_stopFade'](_0x32cc90[_0x3a719c]),_0x58b209['_webAudio']&&_0x15c355['_node']&&!_0x15c355['_muted']?_0x15c355['_node']['gain']['setValueAtTime'](_0xf18fd3,_0x3dee02['ctx']['currentTime']):_0x15c355['_node']&&!_0x15c355['_muted']&&(_0x15c355['_node']['volume']=_0xf18fd3*_0x3dee02['volume']()),_0x58b209['_emit']('volume',_0x15c355['_id']);

}else return(_0x15c355=_0x32cc90?_0x58b209['_soundById'](_0x32cc90):_0x58b209['_sounds'][0x0])?_0x15c355['_volume']:0x0;
return _0x58b209;

},'fade':function(_0x3eaeff,_0x4ceafe,_0x2b118f,_0x424e39){
var _0x517a77=this;
if('loaded'!==_0x517a77['_state']||_0x517a77['_playLock'])return _0x517a77['_queue']['push']({
'event':'fade','action':function(){
_0x517a77['fade'](_0x3eaeff,_0x4ceafe,_0x2b118f,_0x424e39);

}
}),_0x517a77;
_0x517a77['volume'](_0x3eaeff,_0x424e39);
for(var _0x579332=_0x517a77['_getSoundIds'](_0x424e39),_0x521dd1=0x0;
_0x521dd1<_0x579332['length'];
_0x521dd1++){
var _0x31849a=_0x517a77['_soundById'](_0x579332[_0x521dd1]);
if(_0x31849a){
_0x424e39||_0x517a77['_stopFade'](_0x579332[_0x521dd1]);
if(_0x517a77['_webAudio']&&!_0x31849a['_muted']){
var _0x4b9fae=_0x3dee02['ctx']['currentTime'],_0x1baa9d=_0x4b9fae+_0x2b118f/0x3e8;
_0x31849a['_volume']=_0x3eaeff;
_0x31849a['_node']['gain']['setValueAtTime'](_0x3eaeff,_0x4b9fae);
_0x31849a['_node']['gain']['linearRampToValueAtTime'](_0x4ceafe,_0x1baa9d);

}_0x517a77['_startFadeInterval'](_0x31849a,_0x3eaeff,_0x4ceafe,_0x2b118f,_0x579332[_0x521dd1],'undefined'===typeof _0x424e39);

}
}return _0x517a77;

},'_startFadeInterval':function(_0x123183,_0x128c03,_0x4e6a36,_0x55e629,_0x518c5b,_0x1b3698){
var _0x2f384f=this,_0x4ead0c=_0x128c03,_0x451633=_0x4e6a36-_0x128c03;
_0x518c5b=Math['abs'](_0x451633/0.01);
_0x518c5b=Math['max'](0x4,0x0<_0x518c5b?_0x55e629/_0x518c5b:_0x55e629);
var _0x5a8672=Date['now']();
_0x123183['_fadeTo']=_0x4e6a36;
_0x123183['_interval']=setInterval(function(){
var _0xcda660=(Date['now']()-_0x5a8672)/_0x55e629;
_0x5a8672=Date['now']();
_0x4ead0c+=_0x451633*_0xcda660;
_0x4ead0c=Math['max'](0x0,_0x4ead0c);
_0x4ead0c=Math['min'](0x1,_0x4ead0c);
_0x4ead0c=Math['round'](0x64*_0x4ead0c)/0x64;
_0x2f384f['_webAudio']?_0x123183['_volume']=_0x4ead0c:_0x2f384f['volume'](_0x4ead0c,_0x123183['_id'],!0x0);
_0x1b3698&&(_0x2f384f['_volume']=_0x4ead0c);
if(_0x4e6a36<_0x128c03&&_0x4ead0c<=_0x4e6a36||_0x4e6a36>_0x128c03&&_0x4ead0c>=_0x4e6a36)clearInterval(_0x123183['_interval']),_0x123183['_interval']=null,_0x123183['_fadeTo']=null,_0x2f384f['volume'](_0x4e6a36,_0x123183['_id']),_0x2f384f['_emit']('fade',_0x123183['_id']);

},_0x518c5b);

},'_stopFade':function(_0x49a540){
var _0x41d986=this['_soundById'](_0x49a540);
_0x41d986&&_0x41d986['_interval']&&(this['_webAudio']&&_0x41d986['_node']['gain']['cancelScheduledValues'](_0x3dee02['ctx']['currentTime']),clearInterval(_0x41d986['_interval']),_0x41d986['_interval']=null,this['volume'](_0x41d986['_fadeTo'],_0x49a540),_0x41d986['_fadeTo']=null,this['_emit']('fade',_0x49a540));
return this;

},'loop':function(){
var _0x313fd7=arguments,_0x2590d4,_0x4a17c1;
if(0x0===_0x313fd7['length'])return this['_loop'];
if(0x1===_0x313fd7['length'])if('boolean'===typeof _0x313fd7[0x0])this['_loop']=_0x2590d4=_0x313fd7[0x0];
else return(_0x313fd7=this['_soundById'](parseInt(_0x313fd7[0x0],0xa)))?_0x313fd7['_loop']:!0x1;
else 0x2===_0x313fd7['length']&&(_0x2590d4=_0x313fd7[0x0],_0x4a17c1=parseInt(_0x313fd7[0x1],0xa));
_0x4a17c1=this['_getSoundIds'](_0x4a17c1);
for(var _0x5c972a=0x0;
_0x5c972a<_0x4a17c1['length'];
_0x5c972a++)if(_0x313fd7=this['_soundById'](_0x4a17c1[_0x5c972a]))if(_0x313fd7['_loop']=_0x2590d4,this['_webAudio']&&_0x313fd7['_node']&&_0x313fd7['_node']['bufferSource']&&(_0x313fd7['_node']['bufferSource']['loop']=_0x2590d4))_0x313fd7['_node']['bufferSource']['loopStart']=_0x313fd7['_start']||0x0,_0x313fd7['_node']['bufferSource']['loopEnd']=_0x313fd7['_stop'];
return this;

},'rate':function(){
var _0x191e7e=this,_0x45a302=arguments,_0x344230,_0x157bba;
0x0===_0x45a302['length']?_0x157bba=_0x191e7e['_sounds'][0x0]['_id']:0x1===_0x45a302['length']?0x0<=_0x191e7e['_getSoundIds']()['indexOf'](_0x45a302[0x0])?_0x157bba=parseInt(_0x45a302[0x0],0xa):_0x344230=parseFloat(_0x45a302[0x0]):0x2===_0x45a302['length']&&(_0x344230=parseFloat(_0x45a302[0x0]),_0x157bba=parseInt(_0x45a302[0x1],0xa));
var _0x216daf;
if('number'===typeof _0x344230){
if('loaded'!==_0x191e7e['_state']||_0x191e7e['_playLock'])return _0x191e7e['_queue']['push']({
'event':'rate','action':function(){
_0x191e7e['rate']['apply'](_0x191e7e,_0x45a302);

}
}),_0x191e7e;
'undefined'===typeof _0x157bba&&(_0x191e7e['_rate']=_0x344230);
_0x157bba=_0x191e7e['_getSoundIds'](_0x157bba);
for(var _0x4bb49b=0x0;
_0x4bb49b<_0x157bba['length'];
_0x4bb49b++)if(_0x216daf=_0x191e7e['_soundById'](_0x157bba[_0x4bb49b])){
_0x216daf['_rateSeek']=_0x191e7e['seek'](_0x157bba[_0x4bb49b]);
_0x216daf['_playStart']=_0x191e7e['_webAudio']?_0x3dee02['ctx']['currentTime']:_0x216daf['_playStart'];
_0x216daf['_rate']=_0x344230;
_0x191e7e['_webAudio']&&_0x216daf['_node']&&_0x216daf['_node']['bufferSource']?_0x216daf['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x344230,_0x3dee02['ctx']['currentTime']):_0x216daf['_node']&&(_0x216daf['_node']['playbackRate']=_0x344230);
var _0x11111a=_0x191e7e['seek'](_0x157bba[_0x4bb49b]),_0x11111a=0x3e8*((_0x191e7e['_sprite'][_0x216daf['_sprite']][0x0]+_0x191e7e['_sprite'][_0x216daf['_sprite']][0x1])/0x3e8-_0x11111a)/Math['abs'](_0x216daf['_rate']);
if(_0x191e7e['_endTimers'][_0x157bba[_0x4bb49b]]||!_0x216daf['_paused'])_0x191e7e['_clearTimer'](_0x157bba[_0x4bb49b]),_0x191e7e['_endTimers'][_0x157bba[_0x4bb49b]]=setTimeout(_0x191e7e['_ended']['bind'](_0x191e7e,_0x216daf),_0x11111a);
_0x191e7e['_emit']('rate',_0x216daf['_id']);

}
}else return(_0x216daf=_0x191e7e['_soundById'](_0x157bba))?_0x216daf['_rate']:_0x191e7e['_rate'];
return _0x191e7e;

},'seek':function(){
var _0x4f2b6a=this,_0x455eaf=arguments,_0xe373d9,_0x458e80;
0x0===_0x455eaf['length']?_0x458e80=_0x4f2b6a['_sounds'][0x0]['_id']:0x1===_0x455eaf['length']?0x0<=_0x4f2b6a['_getSoundIds']()['indexOf'](_0x455eaf[0x0])?_0x458e80=parseInt(_0x455eaf[0x0],0xa):_0x4f2b6a['_sounds']['length']&&(_0x458e80=_0x4f2b6a['_sounds'][0x0]['_id'],_0xe373d9=parseFloat(_0x455eaf[0x0])):0x2===_0x455eaf['length']&&(_0xe373d9=parseFloat(_0x455eaf[0x0]),_0x458e80=parseInt(_0x455eaf[0x1],0xa));
if('undefined'===typeof _0x458e80)return _0x4f2b6a;
if('loaded'!==_0x4f2b6a['_state']||_0x4f2b6a['_playLock'])return _0x4f2b6a['_queue']['push']({
'event':'seek','action':function(){
_0x4f2b6a['seek']['apply'](_0x4f2b6a,_0x455eaf);

}
}),_0x4f2b6a;
var _0x4be4af=_0x4f2b6a['_soundById'](_0x458e80);
if(_0x4be4af)if('number'===typeof _0xe373d9&&0x0<=_0xe373d9){
var _0x349abd=_0x4f2b6a['playing'](_0x458e80);
_0x349abd&&_0x4f2b6a['pause'](_0x458e80,!0x0);
_0x4be4af['_seek']=_0xe373d9;
_0x4be4af['_ended']=!0x1;
_0x4f2b6a['_clearTimer'](_0x458e80);
!_0x4f2b6a['_webAudio']&&_0x4be4af['_node']&&(_0x4be4af['_node']['currentTime']=_0xe373d9);
var _0x578631=function(){
_0x4f2b6a['_emit']('seek',_0x458e80);
_0x349abd&&_0x4f2b6a['play'](_0x458e80,!0x0);

};
if(_0x349abd&&!_0x4f2b6a['_webAudio']){
var _0x173974=function(){
_0x4f2b6a['_playLock']?setTimeout(_0x173974,0x0):_0x578631();

};
setTimeout(_0x173974,0x0);

}else _0x578631();

}else return _0x4f2b6a['_webAudio']?(_0xe373d9=_0x4f2b6a['playing'](_0x458e80)?_0x3dee02['ctx']['currentTime']-_0x4be4af['_playStart']:0x0,_0x4be4af['_seek']+((_0x4be4af['_rateSeek']?_0x4be4af['_rateSeek']-_0x4be4af['_seek']:0x0)+_0xe373d9*Math['abs'](_0x4be4af['_rate']))):_0x4be4af['_node']['currentTime'];
return _0x4f2b6a;

},'playing':function(_0x1f38de){
if('number'===typeof _0x1f38de)return(_0x1f38de=this['_soundById'](_0x1f38de))?!_0x1f38de['_paused']:!0x1;
for(_0x1f38de=0x0;
_0x1f38de<this['_sounds']['length'];
_0x1f38de++)if(!this['_sounds'][_0x1f38de]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x4f7412){
var _0x4dddd1=this['_duration'];
(_0x4f7412=this['_soundById'](_0x4f7412))&&(_0x4dddd1=this['_sprite'][_0x4f7412['_sprite']][0x1]/0x3e8);
return _0x4dddd1;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x35dd38=this['_sounds'],_0x263355=0x0;
_0x263355<_0x35dd38['length'];
_0x263355++)_0x35dd38[_0x263355]['_paused']||this['stop'](_0x35dd38[_0x263355]['_id']),this['_webAudio']||(/MSIE |Trident\//['test'](_0x3dee02['_navigator']&&_0x3dee02['_navigator']['userAgent'])||(_0x35dd38[_0x263355]['_node']['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'),_0x35dd38[_0x263355]['_node']['removeEventListener']('error',_0x35dd38[_0x263355]['_errorFn'],!0x1),_0x35dd38[_0x263355]['_node']['removeEventListener'](_0x3dee02['_canPlayEvent'],_0x35dd38[_0x263355]['_loadFn'],!0x1)),delete _0x35dd38[_0x263355]['_node'],this['_clearTimer'](_0x35dd38[_0x263355]['_id']);
_0x263355=_0x3dee02['_howls']['indexOf'](this);
0x0<=_0x263355&&_0x3dee02['_howls']['splice'](_0x263355,0x1);
_0x35dd38=!0x0;
for(_0x263355=0x0;
_0x263355<_0x3dee02['_howls']['length'];
_0x263355++)if(_0x3dee02['_howls'][_0x263355]['_src']===this['_src']){
_0x35dd38=!0x1;
break;

}_0x142f38&&_0x35dd38&&delete _0x142f38[this['_src']];
_0x3dee02['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x48d43d,_0x1e571b,_0x42f96b,_0x158b75){
_0x48d43d=this['_on'+_0x48d43d];
'function'===typeof _0x1e571b&&_0x48d43d['push'](_0x158b75?{
'id':_0x42f96b,'fn':_0x1e571b,'once':_0x158b75
}:{
'id':_0x42f96b,'fn':_0x1e571b
});
return this;

},'off':function(_0x84f835,_0x17f698,_0x16468a){
var _0x118a50=this['_on'+_0x84f835],_0x55a208=0x0;
'number'===typeof _0x17f698&&(_0x16468a=_0x17f698,_0x17f698=null);
if(_0x17f698||_0x16468a)for(_0x55a208=0x0;
_0x55a208<_0x118a50['length'];
_0x55a208++){
if(_0x84f835=_0x16468a===_0x118a50[_0x55a208]['id'],_0x17f698===_0x118a50[_0x55a208]['fn']&&_0x84f835||!_0x17f698&&_0x84f835){
_0x118a50['splice'](_0x55a208,0x1);
break;

}
}else if(_0x84f835)this['_on'+_0x84f835]=[];
else{
_0x17f698=Object['keys'](this);
for(_0x55a208=0x0;
_0x55a208<_0x17f698['length'];
_0x55a208++)0x0===_0x17f698[_0x55a208]['indexOf']('_on')&&Array['isArray'](this[_0x17f698[_0x55a208]])&&(this[_0x17f698[_0x55a208]]=[]);

}return this;

},'once':function(_0x1b2f49,_0x4f08d3,_0x8e822e){
this['on'](_0x1b2f49,_0x4f08d3,_0x8e822e,0x1);
return this;

},'_emit':function(_0x3fb067,_0x1330a8,_0x7d9643){
for(var _0x40c0bb=this['_on'+_0x3fb067],_0x42d3ff=_0x40c0bb['length']-0x1;
0x0<=_0x42d3ff;
_0x42d3ff--)if(!_0x40c0bb[_0x42d3ff]['id']||_0x40c0bb[_0x42d3ff]['id']===_0x1330a8||'load'===_0x3fb067)setTimeout(function(_0xa15f9c){
_0xa15f9c['call'](this,_0x1330a8,_0x7d9643);

}['bind'](this,_0x40c0bb[_0x42d3ff]['fn']),0x0),_0x40c0bb[_0x42d3ff]['once']&&this['off'](_0x3fb067,_0x40c0bb[_0x42d3ff]['fn'],_0x40c0bb[_0x42d3ff]['id']);
this['_loadQueue'](_0x3fb067);
return this;

},'_loadQueue':function(_0x4ec692){
if(0x0<this['_queue']['length']){
var _0x207bd0=this['_queue'][0x0];
_0x207bd0['event']===_0x4ec692&&(this['_queue']['shift'](),this['_loadQueue']());
_0x4ec692||_0x207bd0['action']();

}return this;

},'_ended':function(_0x4d1678){
var _0x181588=_0x4d1678['_sprite'];
if(!this['_webAudio']&&_0x4d1678['_node']&&!_0x4d1678['_node']['paused']&&!_0x4d1678['_node']['ended']&&_0x4d1678['_node']['currentTime']<_0x4d1678['_stop'])return setTimeout(this['_ended']['bind'](this,_0x4d1678),0x64),this;
_0x181588=!(!_0x4d1678['_loop']&&!this['_sprite'][_0x181588][0x2]);
this['_emit']('end',_0x4d1678['_id']);
!this['_webAudio']&&_0x181588&&this['stop'](_0x4d1678['_id'],!0x0)['play'](_0x4d1678['_id']);
if(this['_webAudio']&&_0x181588){
this['_emit']('play',_0x4d1678['_id']);
_0x4d1678['_seek']=_0x4d1678['_start']||0x0;
_0x4d1678['_rateSeek']=0x0;
_0x4d1678['_playStart']=_0x3dee02['ctx']['currentTime'];
var _0x11b06c=0x3e8*(_0x4d1678['_stop']-_0x4d1678['_start'])/Math['abs'](_0x4d1678['_rate']);
this['_endTimers'][_0x4d1678['_id']]=setTimeout(this['_ended']['bind'](this,_0x4d1678),_0x11b06c);

}this['_webAudio']&&!_0x181588&&(_0x4d1678['_paused']=!0x0,_0x4d1678['_ended']=!0x0,_0x4d1678['_seek']=_0x4d1678['_start']||0x0,_0x4d1678['_rateSeek']=0x0,this['_clearTimer'](_0x4d1678['_id']),this['_cleanBuffer'](_0x4d1678['_node']),_0x3dee02['_autoSuspend']());
!this['_webAudio']&&!_0x181588&&this['stop'](_0x4d1678['_id'],!0x0);
return this;

},'_clearTimer':function(_0x1fe020){
if(this['_endTimers'][_0x1fe020]){
if('function'!==typeof this['_endTimers'][_0x1fe020])clearTimeout(this['_endTimers'][_0x1fe020]);
else{
var _0x13f276=this['_soundById'](_0x1fe020);
_0x13f276&&_0x13f276['_node']&&_0x13f276['_node']['removeEventListener']('ended',this['_endTimers'][_0x1fe020],!0x1);

}delete this['_endTimers'][_0x1fe020];

}return this;

},'_soundById':function(_0x2e3a75){
for(var _0x2dabcc=0x0;
_0x2dabcc<this['_sounds']['length'];
_0x2dabcc++)if(_0x2e3a75===this['_sounds'][_0x2dabcc]['_id'])return this['_sounds'][_0x2dabcc];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0xbd82cc=0x0;
_0xbd82cc<this['_sounds']['length'];
_0xbd82cc++)if(this['_sounds'][_0xbd82cc]['_ended'])return this['_sounds'][_0xbd82cc]['reset']();
return new _0x1f345e(this);

},'_drain':function(){
var _0x2bf282=this['_pool'],_0x4cae5b=0x0,_0xa06cf7=0x0;
if(!(this['_sounds']['length']<_0x2bf282)){
for(_0xa06cf7=0x0;
_0xa06cf7<this['_sounds']['length'];
_0xa06cf7++)this['_sounds'][_0xa06cf7]['_ended']&&_0x4cae5b++;
for(_0xa06cf7=this['_sounds']['length']-0x1;
0x0<=_0xa06cf7&&!(_0x4cae5b<=_0x2bf282);
_0xa06cf7--)this['_sounds'][_0xa06cf7]['_ended']&&(this['_webAudio']&&this['_sounds'][_0xa06cf7]['_node']&&this['_sounds'][_0xa06cf7]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0xa06cf7,0x1),_0x4cae5b--);

}
},'_getSoundIds':function(_0x45e5a8){
if('undefined'===typeof _0x45e5a8){
_0x45e5a8=[];
for(var _0x26eb21=0x0;
_0x26eb21<this['_sounds']['length'];
_0x26eb21++)_0x45e5a8['push'](this['_sounds'][_0x26eb21]['_id']);
return _0x45e5a8;

}return[_0x45e5a8];

},'_refreshBuffer':function(_0x3aa1b1){
_0x3aa1b1['_node']['bufferSource']=_0x3dee02['ctx']['createBufferSource']();
_0x3aa1b1['_node']['bufferSource']['buffer']=_0x142f38[this['_src']];
_0x3aa1b1['_panner']?_0x3aa1b1['_node']['bufferSource']['connect'](_0x3aa1b1['_panner']):_0x3aa1b1['_node']['bufferSource']['connect'](_0x3aa1b1['_node']);
if(_0x3aa1b1['_node']['bufferSource']['loop']=_0x3aa1b1['_loop'])_0x3aa1b1['_node']['bufferSource']['loopStart']=_0x3aa1b1['_start']||0x0,_0x3aa1b1['_node']['bufferSource']['loopEnd']=_0x3aa1b1['_stop']||0x0;
_0x3aa1b1['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3aa1b1['_rate'],_0x3dee02['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x3e0ae1){
if(_0x3dee02['_scratchBuffer']&&_0x3e0ae1['bufferSource']){
_0x3e0ae1['bufferSource']['onended']=null;
_0x3e0ae1['bufferSource']['disconnect'](0x0);
try{
_0x3e0ae1['bufferSource']['buffer']=_0x3dee02['_scratchBuffer'];

}catch(_0x566153){

}
}_0x3e0ae1['bufferSource']=null;
return this;

}
};
var _0x1f345e=function(_0x259859){
this['_parent']=_0x259859;
this['init']();

};
_0x1f345e['prototype']={
'init':function(){
var _0x55679c=this['_parent'];
this['_muted']=_0x55679c['_muted'];
this['_loop']=_0x55679c['_loop'];
this['_volume']=_0x55679c['_volume'];
this['_rate']=_0x55679c['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3dee02['_counter'];
_0x55679c['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x2214e0=this['_parent'],_0x13e509=_0x3dee02['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x2214e0['_webAudio']?(this['_node']='undefined'===typeof _0x3dee02['ctx']['createGain']?_0x3dee02['ctx']['createGainNode']():_0x3dee02['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x13e509,_0x3dee02['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3dee02['masterGain'])):(this['_node']=new Audio(),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3dee02['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x2214e0['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x13e509*_0x3dee02['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x5ab0c7=this['_parent'];
this['_muted']=_0x5ab0c7['_muted'];
this['_loop']=_0x5ab0c7['_loop'];
this['_volume']=_0x5ab0c7['_volume'];
this['_rate']=_0x5ab0c7['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3dee02['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x26deed=this['_parent'];
_0x26deed['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x26deed['_sprite'])['length']&&(_0x26deed['_sprite']={
'__default':[0x0,0x3e8*_0x26deed['_duration']]
});
'loaded'!==_0x26deed['_state']&&(_0x26deed['_state']='loaded',_0x26deed['_emit']('load'),_0x26deed['_loadQueue']());
this['_node']['removeEventListener'](_0x3dee02['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x142f38={

},_0x1cee22=function(_0x404168,_0x5d9d99){
var _0x17618f=function(){
_0x5d9d99['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x36cb9b=function(_0x45d052){
_0x45d052&&0x0<_0x5d9d99['_sounds']['length']?(_0x142f38[_0x5d9d99['_src']]=_0x45d052,_0x521d12(_0x5d9d99,_0x45d052)):_0x17618f();

};
'undefined'!==typeof Promise&&0x1===_0x3dee02['ctx']['decodeAudioData']['length']?_0x3dee02['ctx']['decodeAudioData'](_0x404168)['then'](_0x36cb9b)['catch'](_0x17618f):_0x3dee02['ctx']['decodeAudioData'](_0x404168,_0x36cb9b,_0x17618f);

},_0x521d12=function(_0x11df58,_0x171086){
_0x171086&&!_0x11df58['_duration']&&(_0x11df58['_duration']=_0x171086['duration']);
0x0===Object['keys'](_0x11df58['_sprite'])['length']&&(_0x11df58['_sprite']={
'__default':[0x0,0x3e8*_0x11df58['_duration']]
});
'loaded'!==_0x11df58['_state']&&(_0x11df58['_state']='loaded',_0x11df58['_emit']('load'),_0x11df58['_loadQueue']());

},_0x3da7ab=function(){
try{
'undefined'!==typeof AudioContext?_0x3dee02['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3dee02['ctx']=new webkitAudioContext():_0x3dee02['usingWebAudio']=!0x1;

}catch(_0x152252){
_0x3dee02['usingWebAudio']=!0x1;

}_0x3dee02['ctx']||(_0x3dee02['usingWebAudio']=!0x1);
var _0x5006b6=/iP(hone|od|ad)/['test'](_0x3dee02['_navigator']&&_0x3dee02['_navigator']['platform']),_0x2542d5=_0x3dee02['_navigator']&&_0x3dee02['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x2542d5=_0x2542d5?parseInt(_0x2542d5[0x1],0xa):null;
if(_0x5006b6&&_0x2542d5&&0x9>_0x2542d5&&(_0x5006b6=/safari/['test'](_0x3dee02['_navigator']&&_0x3dee02['_navigator']['userAgent']['toLowerCase']()),_0x3dee02['_navigator']&&_0x3dee02['_navigator']['standalone']&&!_0x5006b6||_0x3dee02['_navigator']&&!_0x3dee02['_navigator']['standalone']&&!_0x5006b6))_0x3dee02['usingWebAudio']=!0x1;
_0x3dee02['usingWebAudio']&&(_0x3dee02['masterGain']='undefined'===typeof _0x3dee02['ctx']['createGain']?_0x3dee02['ctx']['createGainNode']():_0x3dee02['ctx']['createGain'](),_0x3dee02['masterGain']['gain']['setValueAtTime'](_0x3dee02['_muted']?0x0:0x1,_0x3dee02['ctx']['currentTime']),_0x3dee02['masterGain']['connect'](_0x3dee02['ctx']['destination']));
_0x3dee02['_setup']();

};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3dee02,'Howl':_0xba0b18
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3dee02,exports['Howl']=_0xba0b18);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x15fb9a,window['Howler']=_0x3dee02,window['Howl']=_0xba0b18,window['Sound']=_0x1f345e):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x15fb9a,global['Howler']=_0x3dee02,global['Howl']=_0xba0b18,global['Sound']=_0x1f345e);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x203890){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0xc065ca=this['_howls']['length']-0x1;
0x0<=_0xc065ca;
_0xc065ca--)this['_howls'][_0xc065ca]['stereo'](_0x203890);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x5183da,_0x384e2f,_0x17272d){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x384e2f='number'!==typeof _0x384e2f?this['_pos'][0x1]:_0x384e2f;
_0x17272d='number'!==typeof _0x17272d?this['_pos'][0x2]:_0x17272d;
if('number'===typeof _0x5183da)this['_pos']=[_0x5183da,_0x384e2f,_0x17272d],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x8b2fa6,_0x1df997,_0x5970d8,_0x5ce71f,_0x33e701,_0x242209){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x509286=this['_orientation'];
_0x1df997='number'!==typeof _0x1df997?_0x509286[0x1]:_0x1df997;
_0x5970d8='number'!==typeof _0x5970d8?_0x509286[0x2]:_0x5970d8;
_0x5ce71f='number'!==typeof _0x5ce71f?_0x509286[0x3]:_0x5ce71f;
_0x33e701='number'!==typeof _0x33e701?_0x509286[0x4]:_0x33e701;
_0x242209='number'!==typeof _0x242209?_0x509286[0x5]:_0x242209;
if('number'===typeof _0x8b2fa6)this['_orientation']=[_0x8b2fa6,_0x1df997,_0x5970d8,_0x5ce71f,_0x33e701,_0x242209],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x8b2fa6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x1df997,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x5970d8,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x8b2fa6,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x1df997,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x5970d8,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x8b2fa6,_0x1df997,_0x5970d8,_0x5ce71f,_0x33e701,_0x242209);
else return _0x509286;
return this;

};
var _0x569cca=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0xf5433d){
this['_orientation']=_0xf5433d['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0xf5433d['stereo']||null;
this['_pos']=_0xf5433d['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xf5433d['coneInnerAngle']?_0xf5433d['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0xf5433d['coneOuterAngle']?_0xf5433d['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0xf5433d['coneOuterGain']?_0xf5433d['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0xf5433d['distanceModel']?_0xf5433d['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0xf5433d['maxDistance']?_0xf5433d['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0xf5433d['panningModel']?_0xf5433d['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0xf5433d['refDistance']?_0xf5433d['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0xf5433d['rolloffFactor']?_0xf5433d['rolloffFactor']:0x1
};
this['_onstereo']=_0xf5433d['onstereo']?[{
'fn':_0xf5433d['onstereo']
}]:[];
this['_onpos']=_0xf5433d['onpos']?[{
'fn':_0xf5433d['onpos']
}]:[];
this['_onorientation']=_0xf5433d['onorientation']?[{
'fn':_0xf5433d['onorientation']
}]:[];
return _0x569cca['call'](this,_0xf5433d);

};
Howl['prototype']['stereo']=function(_0x5007f8,_0xbffa64){
var _0x1dd6a2=this;
if(!_0x1dd6a2['_webAudio'])return _0x1dd6a2;
if('loaded'!==_0x1dd6a2['_state'])return _0x1dd6a2['_queue']['push']({
'event':'stereo','action':function(){
_0x1dd6a2['stereo'](_0x5007f8,_0xbffa64);

}
}),_0x1dd6a2;
var _0x27bccd='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0xbffa64)if('number'===typeof _0x5007f8)_0x1dd6a2['_stereo']=_0x5007f8,_0x1dd6a2['_pos']=[_0x5007f8,0x0,0x0];
else return _0x1dd6a2['_stereo'];
for(var _0x5caff1=_0x1dd6a2['_getSoundIds'](_0xbffa64),_0x2142ff=0x0;
_0x2142ff<_0x5caff1['length'];
_0x2142ff++){
var _0x562d94=_0x1dd6a2['_soundById'](_0x5caff1[_0x2142ff]);
if(_0x562d94)if('number'===typeof _0x5007f8)_0x562d94['_stereo']=_0x5007f8,_0x562d94['_pos']=[_0x5007f8,0x0,0x0],_0x562d94['_node']&&(_0x562d94['_pannerAttr']['panningModel']='equalpower',(!_0x562d94['_panner']||!_0x562d94['_panner']['pan'])&&_0xd07dd7(_0x562d94,_0x27bccd),'spatial'===_0x27bccd?'undefined'!==typeof _0x562d94['_panner']['positionX']?(_0x562d94['_panner']['positionX']['setValueAtTime'](_0x5007f8,Howler['ctx']['currentTime']),_0x562d94['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x562d94['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x562d94['_panner']['setPosition'](_0x5007f8,0x0,0x0):_0x562d94['_panner']['pan']['setValueAtTime'](_0x5007f8,Howler['ctx']['currentTime'])),_0x1dd6a2['_emit']('stereo',_0x562d94['_id']);
else return _0x562d94['_stereo'];

}return _0x1dd6a2;

};
Howl['prototype']['pos']=function(_0x303a9c,_0x2b380f,_0x23243b,_0x31941e){
var _0x24ffe4=this;
if(!_0x24ffe4['_webAudio'])return _0x24ffe4;
if('loaded'!==_0x24ffe4['_state'])return _0x24ffe4['_queue']['push']({
'event':'pos','action':function(){
_0x24ffe4['pos'](_0x303a9c,_0x2b380f,_0x23243b,_0x31941e);

}
}),_0x24ffe4;
_0x2b380f='number'!==typeof _0x2b380f?0x0:_0x2b380f;
_0x23243b='number'!==typeof _0x23243b?-0.5:_0x23243b;
if('undefined'===typeof _0x31941e)if('number'===typeof _0x303a9c)_0x24ffe4['_pos']=[_0x303a9c,_0x2b380f,_0x23243b];
else return _0x24ffe4['_pos'];
for(var _0x1c833a=_0x24ffe4['_getSoundIds'](_0x31941e),_0x4da4ec=0x0;
_0x4da4ec<_0x1c833a['length'];
_0x4da4ec++){
var _0x39ab98=_0x24ffe4['_soundById'](_0x1c833a[_0x4da4ec]);
if(_0x39ab98)if('number'===typeof _0x303a9c)_0x39ab98['_pos']=[_0x303a9c,_0x2b380f,_0x23243b],_0x39ab98['_node']&&((!_0x39ab98['_panner']||_0x39ab98['_panner']['pan'])&&_0xd07dd7(_0x39ab98,'spatial'),'undefined'!==typeof _0x39ab98['_panner']['positionX']?(_0x39ab98['_panner']['positionX']['setValueAtTime'](_0x303a9c,Howler['ctx']['currentTime']),_0x39ab98['_panner']['positionY']['setValueAtTime'](_0x2b380f,Howler['ctx']['currentTime']),_0x39ab98['_panner']['positionZ']['setValueAtTime'](_0x23243b,Howler['ctx']['currentTime'])):_0x39ab98['_panner']['setOrientation'](_0x303a9c,_0x2b380f,_0x23243b)),_0x24ffe4['_emit']('pos',_0x39ab98['_id']);
else return _0x39ab98['_pos'];

}return _0x24ffe4;

};
Howl['prototype']['orientation']=function(_0x5b09c8,_0x3f97c3,_0x54afcc,_0x1b5a91){
var _0x4721b3=this;
if(!_0x4721b3['_webAudio'])return _0x4721b3;
if('loaded'!==_0x4721b3['_state'])return _0x4721b3['_queue']['push']({
'event':'orientation','action':function(){
_0x4721b3['orientation'](_0x5b09c8,_0x3f97c3,_0x54afcc,_0x1b5a91);

}
}),_0x4721b3;
_0x3f97c3='number'!==typeof _0x3f97c3?_0x4721b3['_orientation'][0x1]:_0x3f97c3;
_0x54afcc='number'!==typeof _0x54afcc?_0x4721b3['_orientation'][0x2]:_0x54afcc;
if('undefined'===typeof _0x1b5a91)if('number'===typeof _0x5b09c8)_0x4721b3['_orientation']=[_0x5b09c8,_0x3f97c3,_0x54afcc];
else return _0x4721b3['_orientation'];
for(var _0x6dd8c5=_0x4721b3['_getSoundIds'](_0x1b5a91),_0x35aac3=0x0;
_0x35aac3<_0x6dd8c5['length'];
_0x35aac3++){
var _0x22e29b=_0x4721b3['_soundById'](_0x6dd8c5[_0x35aac3]);
if(_0x22e29b)if('number'===typeof _0x5b09c8)_0x22e29b['_orientation']=[_0x5b09c8,_0x3f97c3,_0x54afcc],_0x22e29b['_node']&&(_0x22e29b['_panner']||(_0x22e29b['_pos']||(_0x22e29b['_pos']=_0x4721b3['_pos']||[0x0,0x0,-0.5]),_0xd07dd7(_0x22e29b,'spatial')),'undefined'!==typeof _0x22e29b['_panner']['orientationX']?(_0x22e29b['_panner']['orientationX']['setValueAtTime'](_0x5b09c8,Howler['ctx']['currentTime']),_0x22e29b['_panner']['orientationY']['setValueAtTime'](_0x3f97c3,Howler['ctx']['currentTime']),_0x22e29b['_panner']['orientationZ']['setValueAtTime'](_0x54afcc,Howler['ctx']['currentTime'])):_0x22e29b['_panner']['setOrientation'](_0x5b09c8,_0x3f97c3,_0x54afcc)),_0x4721b3['_emit']('orientation',_0x22e29b['_id']);
else return _0x22e29b['_orientation'];

}return _0x4721b3;

};
Howl['prototype']['pannerAttr']=function(){
var _0x5b6c55=arguments,_0xe48316,_0x59dfce;
if(!this['_webAudio'])return this;
if(0x0===_0x5b6c55['length'])return this['_pannerAttr'];
if(0x1===_0x5b6c55['length'])if('object'===typeof _0x5b6c55[0x0])_0xe48316=_0x5b6c55[0x0],'undefined'===typeof _0x59dfce&&(_0xe48316['pannerAttr']||(_0xe48316['pannerAttr']={
'coneInnerAngle':_0xe48316['coneInnerAngle'],'coneOuterAngle':_0xe48316['coneOuterAngle'],'coneOuterGain':_0xe48316['coneOuterGain'],'distanceModel':_0xe48316['distanceModel'],'maxDistance':_0xe48316['maxDistance'],'refDistance':_0xe48316['refDistance'],'rolloffFactor':_0xe48316['rolloffFactor'],'panningModel':_0xe48316['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0xe48316['pannerAttr']['coneInnerAngle']?_0xe48316['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xe48316['pannerAttr']['coneOuterAngle']?_0xe48316['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xe48316['pannerAttr']['coneOuterGain']?_0xe48316['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0xe48316['pannerAttr']['distanceModel']?_0xe48316['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0xe48316['pannerAttr']['maxDistance']?_0xe48316['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0xe48316['pannerAttr']['refDistance']?_0xe48316['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0xe48316['pannerAttr']['rolloffFactor']?_0xe48316['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0xe48316['pannerAttr']['panningModel']?_0xe48316['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x5b6c55=this['_soundById'](parseInt(_0x5b6c55[0x0],0xa)))?_0x5b6c55['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x5b6c55['length']&&(_0xe48316=_0x5b6c55[0x0],_0x59dfce=parseInt(_0x5b6c55[0x1],0xa));
_0x59dfce=this['_getSoundIds'](_0x59dfce);
for(var _0x4c3a54=0x0;
_0x4c3a54<_0x59dfce['length'];
_0x4c3a54++)if(_0x5b6c55=this['_soundById'](_0x59dfce[_0x4c3a54])){
var _0x223c46=_0x5b6c55['_pannerAttr'],_0x223c46={
'coneInnerAngle':'undefined'!==typeof _0xe48316['coneInnerAngle']?_0xe48316['coneInnerAngle']:_0x223c46['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0xe48316['coneOuterAngle']?_0xe48316['coneOuterAngle']:_0x223c46['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0xe48316['coneOuterGain']?_0xe48316['coneOuterGain']:_0x223c46['coneOuterGain'],'distanceModel':'undefined'!==typeof _0xe48316['distanceModel']?_0xe48316['distanceModel']:_0x223c46['distanceModel'],'maxDistance':'undefined'!==typeof _0xe48316['maxDistance']?_0xe48316['maxDistance']:_0x223c46['maxDistance'],'refDistance':'undefined'!==typeof _0xe48316['refDistance']?_0xe48316['refDistance']:_0x223c46['refDistance'],'rolloffFactor':'undefined'!==typeof _0xe48316['rolloffFactor']?_0xe48316['rolloffFactor']:_0x223c46['rolloffFactor'],'panningModel':'undefined'!==typeof _0xe48316['panningModel']?_0xe48316['panningModel']:_0x223c46['panningModel']
},_0x5e8095=_0x5b6c55['_panner'];
_0x5e8095?(_0x5e8095['coneInnerAngle']=_0x223c46['coneInnerAngle'],_0x5e8095['coneOuterAngle']=_0x223c46['coneOuterAngle'],_0x5e8095['coneOuterGain']=_0x223c46['coneOuterGain'],_0x5e8095['distanceModel']=_0x223c46['distanceModel'],_0x5e8095['maxDistance']=_0x223c46['maxDistance'],_0x5e8095['refDistance']=_0x223c46['refDistance'],_0x5e8095['rolloffFactor']=_0x223c46['rolloffFactor'],_0x5e8095['panningModel']=_0x223c46['panningModel']):(_0x5b6c55['_pos']||(_0x5b6c55['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0xd07dd7(_0x5b6c55,'spatial'));

}return this;

};
var _0x33d428=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x390831=this['_parent'];
this['_orientation']=_0x390831['_orientation'];
this['_stereo']=_0x390831['_stereo'];
this['_pos']=_0x390831['_pos'];
this['_pannerAttr']=_0x390831['_pannerAttr'];
_0x33d428['call'](this);
this['_stereo']?_0x390831['stereo'](this['_stereo']):this['_pos']&&_0x390831['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x4cb254=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x56a9ec=this['_parent'];
this['_orientation']=_0x56a9ec['_orientation'];
this['_stereo']=_0x56a9ec['_stereo'];
this['_pos']=_0x56a9ec['_pos'];
this['_pannerAttr']=_0x56a9ec['_pannerAttr'];
this['_stereo']?_0x56a9ec['stereo'](this['_stereo']):this['_pos']?_0x56a9ec['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x56a9ec['_refreshBuffer'](this));
return _0x4cb254['call'](this);

};
var _0xd07dd7=function(_0x358eb6,_0x211fa6){
'spatial'===(_0x211fa6||'spatial')?(_0x358eb6['_panner']=Howler['ctx']['createPanner'](),_0x358eb6['_panner']['coneInnerAngle']=_0x358eb6['_pannerAttr']['coneInnerAngle'],_0x358eb6['_panner']['coneOuterAngle']=_0x358eb6['_pannerAttr']['coneOuterAngle'],_0x358eb6['_panner']['coneOuterGain']=_0x358eb6['_pannerAttr']['coneOuterGain'],_0x358eb6['_panner']['distanceModel']=_0x358eb6['_pannerAttr']['distanceModel'],_0x358eb6['_panner']['maxDistance']=_0x358eb6['_pannerAttr']['maxDistance'],_0x358eb6['_panner']['refDistance']=_0x358eb6['_pannerAttr']['refDistance'],_0x358eb6['_panner']['rolloffFactor']=_0x358eb6['_pannerAttr']['rolloffFactor'],_0x358eb6['_panner']['panningModel']=_0x358eb6['_pannerAttr']['panningModel'],'undefined'!==typeof _0x358eb6['_panner']['positionX']?(_0x358eb6['_panner']['positionX']['setValueAtTime'](_0x358eb6['_pos'][0x0],Howler['ctx']['currentTime']),_0x358eb6['_panner']['positionY']['setValueAtTime'](_0x358eb6['_pos'][0x1],Howler['ctx']['currentTime']),_0x358eb6['_panner']['positionZ']['setValueAtTime'](_0x358eb6['_pos'][0x2],Howler['ctx']['currentTime'])):_0x358eb6['_panner']['setPosition'](_0x358eb6['_pos'][0x0],_0x358eb6['_pos'][0x1],_0x358eb6['_pos'][0x2]),'undefined'!==typeof _0x358eb6['_panner']['orientationX']?(_0x358eb6['_panner']['orientationX']['setValueAtTime'](_0x358eb6['_orientation'][0x0],Howler['ctx']['currentTime']),_0x358eb6['_panner']['orientationY']['setValueAtTime'](_0x358eb6['_orientation'][0x1],Howler['ctx']['currentTime']),_0x358eb6['_panner']['orientationZ']['setValueAtTime'](_0x358eb6['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x358eb6['_panner']['setOrientation'](_0x358eb6['_orientation'][0x0],_0x358eb6['_orientation'][0x1],_0x358eb6['_orientation'][0x2])):(_0x358eb6['_panner']=Howler['ctx']['createStereoPanner'](),_0x358eb6['_panner']['pan']['setValueAtTime'](_0x358eb6['_stereo'],Howler['ctx']['currentTime']));
_0x358eb6['_panner']['connect'](_0x358eb6['_node']);
_0x358eb6['_paused']||_0x358eb6['_parent']['pause'](_0x358eb6['_id'],!0x0)['play'](_0x358eb6['_id'],!0x0);

};

}());
!function(_0x2903ef,_0x415c7b){
var _0x4c3039=function(){
var _0x472d92=!![];
return function(_0x2bb8e7,_0x353dc4){
var _0x3ebc3f=_0x472d92?function(){
if(_0x353dc4){
var _0x21d7de=_0x353dc4['apply'](_0x2bb8e7,arguments);
_0x353dc4=null;
return _0x21d7de;

}
}:function(){

};
_0x472d92=![];
return _0x3ebc3f;

};

}();
var _0x37721c=_0x4c3039(this,function(){
var _0x318454=function(){

};
var _0x146426;
try{
var _0xd67c1f=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x146426=_0xd67c1f();

}catch(_0xf1205f){
_0x146426=window;

}if(!_0x146426['console']){
_0x146426['console']=function(_0x36ae08){
var _0x363a2f={

};
_0x363a2f['log']=_0x36ae08;
_0x363a2f['warn']=_0x36ae08;
_0x363a2f['debug']=_0x36ae08;
_0x363a2f['info']=_0x36ae08;
_0x363a2f['error']=_0x36ae08;
_0x363a2f['exception']=_0x36ae08;
_0x363a2f['table']=_0x36ae08;
_0x363a2f['trace']=_0x36ae08;
return _0x363a2f;

}(_0x318454);

}else{
_0x146426['console']['log']=_0x318454;
_0x146426['console']['warn']=_0x318454;
_0x146426['console']['debug']=_0x318454;
_0x146426['console']['info']=_0x318454;
_0x146426['console']['error']=_0x318454;
_0x146426['console']['exception']=_0x318454;
_0x146426['console']['table']=_0x318454;
_0x146426['console']['trace']=_0x318454;

}
});
_0x37721c();
'object'==typeof exports&&'undefined'!=typeof module?_0x415c7b():'function'==typeof define&&define['amd']?define(_0x415c7b):_0x415c7b();

}(0x0,function(){
function _0x1e7503(_0x586d43){
var _0x5910ec=this['constructor'];
return this['then'](function(_0x2427f6){
return _0x5910ec['resolve'](_0x586d43())['then'](function(){
return _0x2427f6;

});

},function(_0x5f1c87){
return _0x5910ec['resolve'](_0x586d43())['then'](function(){
return _0x5910ec['reject'](_0x5f1c87);

});

});

}function _0x8bef9c(){

}function _0x1cb5be(_0x11d190){
if(!(this instanceof _0x1cb5be))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x11d190)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x375b1c(_0x11d190,this);

}function _0x3450b6(_0xd872a5,_0x28c77b){
for(;
0x3===_0xd872a5['_state'];
)_0xd872a5=_0xd872a5['_value'];
0x0!==_0xd872a5['_state']?(_0xd872a5['_handled']=!0x0,_0x1cb5be['_immediateFn'](function(){
var _0x58c303=0x1===_0xd872a5['_state']?_0x28c77b['onFulfilled']:_0x28c77b['onRejected'];
if(null!==_0x58c303){
var _0x1fa094;
try{
_0x1fa094=_0x58c303(_0xd872a5['_value']);

}catch(_0x51094b){
return void _0x2e976e(_0x28c77b['promise'],_0x51094b);

}_0x3ed713(_0x28c77b['promise'],_0x1fa094);

}else(0x1===_0xd872a5['_state']?_0x3ed713:_0x2e976e)(_0x28c77b['promise'],_0xd872a5['_value']);

})):_0xd872a5['_deferreds']['push'](_0x28c77b);

}function _0x3ed713(_0x48ea02,_0x2d661e){
try{
if(_0x2d661e===_0x48ea02)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2d661e&&('object'==typeof _0x2d661e||'function'==typeof _0x2d661e)){
var _0x49c55f=_0x2d661e['then'];
if(_0x2d661e instanceof _0x1cb5be)return _0x48ea02['_state']=0x3,_0x48ea02['_value']=_0x2d661e,void _0x2fbd8e(_0x48ea02);
if('function'==typeof _0x49c55f)return void _0x375b1c(function(){
_0x49c55f['apply'](_0x2d661e,arguments);

},_0x48ea02);

}_0x48ea02['_state']=0x1;
_0x48ea02['_value']=_0x2d661e;
_0x2fbd8e(_0x48ea02);

}catch(_0x3c6b89){
_0x2e976e(_0x48ea02,_0x3c6b89);

}
}function _0x2e976e(_0x19cd12,_0x525bc1){
_0x19cd12['_state']=0x2;
_0x19cd12['_value']=_0x525bc1;
_0x2fbd8e(_0x19cd12);

}function _0x2fbd8e(_0x989fc0){
0x2===_0x989fc0['_state']&&0x0===_0x989fc0['_deferreds']['length']&&_0x1cb5be['_immediateFn'](function(){
_0x989fc0['_handled']||_0x1cb5be['_unhandledRejectionFn'](_0x989fc0['_value']);

});
for(var _0x1bb68c=0x0,_0x4dd633=_0x989fc0['_deferreds']['length'];
_0x4dd633>_0x1bb68c;
_0x1bb68c++)_0x3450b6(_0x989fc0,_0x989fc0['_deferreds'][_0x1bb68c]);
_0x989fc0['_deferreds']=null;

}function _0x375b1c(_0x32b770,_0x3a3861){
var _0x35d28c=!0x1;
try{
_0x32b770(function(_0x5bdaf2){
_0x35d28c||(_0x35d28c=!0x0,_0x3ed713(_0x3a3861,_0x5bdaf2));

},function(_0x1addf1){
_0x35d28c||(_0x35d28c=!0x0,_0x2e976e(_0x3a3861,_0x1addf1));

});

}catch(_0x3c4767){
_0x35d28c||(_0x35d28c=!0x0,_0x2e976e(_0x3a3861,_0x3c4767));

}
}var _0x46472c=setTimeout;
_0x1cb5be['prototype']['catch']=function(_0x22011f){
return this['then'](null,_0x22011f);

};
_0x1cb5be['prototype']['then']=function(_0x3f337a,_0x1dc826){
var _0x40950b=new this['constructor'](_0x8bef9c);
return _0x3450b6(this,new function(_0x2b638e,_0x4de473,_0x3682eb){
this['onFulfilled']='function'==typeof _0x2b638e?_0x2b638e:null;
this['onRejected']='function'==typeof _0x4de473?_0x4de473:null;
this['promise']=_0x3682eb;

}(_0x3f337a,_0x1dc826,_0x40950b)),_0x40950b;

};
_0x1cb5be['prototype']['finally']=_0x1e7503;
_0x1cb5be['all']=function(_0x62f9a0){
return new _0x1cb5be(function(_0x3d0152,_0x1325e0){
function _0x135685(_0x259862,_0x252af0){
try{
if(_0x252af0&&('object'==typeof _0x252af0||'function'==typeof _0x252af0)){
var _0x57d1a0=_0x252af0['then'];
if('function'==typeof _0x57d1a0)return void _0x57d1a0['call'](_0x252af0,function(_0x28d3d0){
_0x135685(_0x259862,_0x28d3d0);

},_0x1325e0);

}_0x5e90ad[_0x259862]=_0x252af0;
0x0==--_0x5b761a&&_0x3d0152(_0x5e90ad);

}catch(_0x5ac153){
_0x1325e0(_0x5ac153);

}
}if(!_0x62f9a0||'undefined'==typeof _0x62f9a0['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x5e90ad=Array['prototype']['slice']['call'](_0x62f9a0);
if(0x0===_0x5e90ad['length'])return _0x3d0152([]);
for(var _0x5b761a=_0x5e90ad['length'],_0x56a775=0x0;
_0x5e90ad['length']>_0x56a775;
_0x56a775++)_0x135685(_0x56a775,_0x5e90ad[_0x56a775]);

});

};
_0x1cb5be['resolve']=function(_0x5a7f43){
return _0x5a7f43&&'object'==typeof _0x5a7f43&&_0x5a7f43['constructor']===_0x1cb5be?_0x5a7f43:new _0x1cb5be(function(_0x5cfdd2){
_0x5cfdd2(_0x5a7f43);

});

};
_0x1cb5be['reject']=function(_0x2cf43d){
return new _0x1cb5be(function(_0x441d6b,_0x3ff2ea){
_0x3ff2ea(_0x2cf43d);

});

};
_0x1cb5be['race']=function(_0x3b1868){
return new _0x1cb5be(function(_0x3ab36b,_0x1c6838){
for(var _0xeeaad3=0x0,_0x53264c=_0x3b1868['length'];
_0x53264c>_0xeeaad3;
_0xeeaad3++)_0x3b1868[_0xeeaad3]['then'](_0x3ab36b,_0x1c6838);

});

};
_0x1cb5be['_immediateFn']='function'==typeof setImmediate&&function(_0x171889){
setImmediate(_0x171889);

}||function(_0x313790){
_0x46472c(_0x313790,0x0);

};
_0x1cb5be['_unhandledRejectionFn']=function(_0x3c4577){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3c4577);

};
var _0x203b5d=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x203b5d?_0x203b5d['Promise']['prototype']['finally']||(_0x203b5d['Promise']['prototype']['finally']=_0x1e7503):_0x203b5d['Promise']=_0x1cb5be;

});
(function(){
function _0x5c2b7e(_0x73be64,_0x4ffada){
document['addEventListener']?_0x73be64['addEventListener']('scroll',_0x4ffada,!0x1):_0x73be64['attachEvent']('scroll',_0x4ffada);

}function _0x564c1a(_0x28cba0){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x28cba0));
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

}function _0x5a8bd9(_0x583308,_0x46f04a){
_0x583308['a']['style']['cssText']='max-width:none;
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
font:'+_0x46f04a+';
';

}function _0xbf7293(_0x1271bf){
var _0x53ac6f=_0x1271bf['a']['offsetWidth'],_0x1647c5=_0x53ac6f+0x64;
_0x1271bf['f']['style']['width']=_0x1647c5+'px';
_0x1271bf['c']['scrollLeft']=_0x1647c5;
_0x1271bf['b']['scrollLeft']=_0x1271bf['b']['scrollWidth']+0x64;
return _0x1271bf['g']!==_0x53ac6f?(_0x1271bf['g']=_0x53ac6f,!0x0):!0x1;

}function _0x1eb2a9(_0x5c369f,_0x3c6a97){
function _0x5e5f23(){
var _0xc7bc3c=_0x444efd;
_0xbf7293(_0xc7bc3c)&&_0xc7bc3c['a']['parentNode']&&_0x3c6a97(_0xc7bc3c['g']);

}var _0x444efd=_0x5c369f;
_0x5c2b7e(_0x5c369f['b'],_0x5e5f23);
_0x5c2b7e(_0x5c369f['c'],_0x5e5f23);
_0xbf7293(_0x5c369f);

}function _0x22818f(_0x4887a0,_0x2b0526){
var _0x293d13=_0x2b0526||{

};
this['family']=_0x4887a0;
this['style']=_0x293d13['style']||'normal';
this['weight']=_0x293d13['weight']||'normal';
this['stretch']=_0x293d13['stretch']||'normal';

}function _0x5e03b3(){
null===_0x235f78&&(_0x235f78=!!document['fonts']);
return _0x235f78;

}function _0xaf6548(){
if(null===_0x275051){
var _0x3876b7=document['createElement']('div');
try{
_0x3876b7['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x125b13){

}_0x275051=''!==_0x3876b7['style']['font'];

}return _0x275051;

}function _0x5047b3(_0x5c4373,_0x3572bb){
return[_0x5c4373['style'],_0x5c4373['weight'],_0xaf6548()?_0x5c4373['stretch']:'','100px',_0x3572bb]['join']('\x20');

}var _0x2f850c=null,_0x3b202f=null,_0x275051=null,_0x235f78=null;
_0x22818f['prototype']['load']=function(_0x35e063,_0x59bb3c){
var _0x4d0ae1=this,_0x4bb6cd=_0x35e063||'BESbswy',_0x42be76=0x0,_0x150389=_0x59bb3c||0xbb8,_0x2e233d=new Date()['getTime']();
return new Promise(function(_0x51aabb,_0x392df8){
var _0x25653a;
if(_0x25653a=_0x5e03b3())null===_0x3b202f&&(_0x5e03b3()&&/Apple/['test'](window['navigator']['vendor'])?(_0x25653a=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x3b202f=!!_0x25653a&&0x25b>parseInt(_0x25653a[0x1],0xa)):_0x3b202f=!0x1),_0x25653a=!_0x3b202f;
if(_0x25653a){
_0x25653a=new Promise(function(_0x1dad78,_0x3bc531){
function _0x2e2735(){
new Date()['getTime']()-_0x2e233d>=_0x150389?_0x3bc531(Error(''+_0x150389+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x5047b3(_0x4d0ae1,'\x22'+_0x4d0ae1['family']+'\x22'),_0x4bb6cd)['then'](function(_0x2ee9fe){
0x1<=_0x2ee9fe['length']?_0x1dad78():setTimeout(_0x2e2735,0x19);

},_0x3bc531);

}_0x2e2735();

});
var _0x551c79=new Promise(function(_0x1daac5,_0x1c65fe){
_0x42be76=setTimeout(function(){
_0x1c65fe(Error(''+_0x150389+'ms\x20timeout\x20exceeded'));

},_0x150389);

});
Promise['race']([_0x551c79,_0x25653a])['then'](function(){
clearTimeout(_0x42be76);
_0x51aabb(_0x4d0ae1);

},_0x392df8);

}else{
var _0x398121=function(){
function _0x26685c(){
var _0x242836;
if(_0x242836=-0x1!=_0x230e5b&&-0x1!=_0x9824bb||-0x1!=_0x230e5b&&-0x1!=_0x2b4aa6||-0x1!=_0x9824bb&&-0x1!=_0x2b4aa6)(_0x242836=_0x230e5b!=_0x9824bb&&_0x230e5b!=_0x2b4aa6&&_0x9824bb!=_0x2b4aa6)||(null===_0x2f850c&&(_0x242836=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x2f850c=!!_0x242836&&(0x218>parseInt(_0x242836[0x1],0xa)||0x218===parseInt(_0x242836[0x1],0xa)&&0xb>=parseInt(_0x242836[0x2],0xa))),_0x242836=_0x2f850c&&(_0x230e5b==_0x5717c9&&_0x9824bb==_0x5717c9&&_0x2b4aa6==_0x5717c9||_0x230e5b==_0x1e9e21&&_0x9824bb==_0x1e9e21&&_0x2b4aa6==_0x1e9e21||_0x230e5b==_0x4c4d11&&_0x9824bb==_0x4c4d11&&_0x2b4aa6==_0x4c4d11)),_0x242836=!_0x242836;
_0x242836&&(_0x3bf34f['parentNode']&&_0x3bf34f['parentNode']['removeChild'](_0x3bf34f),clearTimeout(_0x42be76),_0x51aabb(_0x4d0ae1));

}function _0x37ab7c(){
if(new Date()['getTime']()-_0x2e233d>=_0x150389)_0x3bf34f['parentNode']&&_0x3bf34f['parentNode']['removeChild'](_0x3bf34f),_0x392df8(Error(''+_0x150389+'ms\x20timeout\x20exceeded'));
else{
var _0x4f8890=document['hidden'];
if(!0x0===_0x4f8890||void 0x0===_0x4f8890)_0x230e5b=_0x3451b['a']['offsetWidth'],_0x9824bb=_0x325471['a']['offsetWidth'],_0x2b4aa6=_0x374429['a']['offsetWidth'],_0x26685c();
_0x42be76=setTimeout(_0x37ab7c,0x32);

}
}var _0x3451b=new _0x564c1a(_0x4bb6cd),_0x325471=new _0x564c1a(_0x4bb6cd),_0x374429=new _0x564c1a(_0x4bb6cd),_0x230e5b=-0x1,_0x9824bb=-0x1,_0x2b4aa6=-0x1,_0x5717c9=-0x1,_0x1e9e21=-0x1,_0x4c4d11=-0x1,_0x3bf34f=document['createElement']('div');
_0x3bf34f['dir']='ltr';
_0x5a8bd9(_0x3451b,_0x5047b3(_0x4d0ae1,'sans-serif'));
_0x5a8bd9(_0x325471,_0x5047b3(_0x4d0ae1,'serif'));
_0x5a8bd9(_0x374429,_0x5047b3(_0x4d0ae1,'monospace'));
_0x3bf34f['appendChild'](_0x3451b['a']);
_0x3bf34f['appendChild'](_0x325471['a']);
_0x3bf34f['appendChild'](_0x374429['a']);
document['body']['appendChild'](_0x3bf34f);
_0x5717c9=_0x3451b['a']['offsetWidth'];
_0x1e9e21=_0x325471['a']['offsetWidth'];
_0x4c4d11=_0x374429['a']['offsetWidth'];
_0x37ab7c();
_0x1eb2a9(_0x3451b,function(_0x4c9fc7){
_0x230e5b=_0x4c9fc7;
_0x26685c();

});
_0x5a8bd9(_0x3451b,_0x5047b3(_0x4d0ae1,'\x22'+_0x4d0ae1['family']+'\x22,sans-serif'));
_0x1eb2a9(_0x325471,function(_0x5f0a11){
_0x9824bb=_0x5f0a11;
_0x26685c();

});
_0x5a8bd9(_0x325471,_0x5047b3(_0x4d0ae1,'\x22'+_0x4d0ae1['family']+'\x22,serif'));
_0x1eb2a9(_0x374429,function(_0xb96001){
_0x2b4aa6=_0xb96001;
_0x26685c();

});
_0x5a8bd9(_0x374429,_0x5047b3(_0x4d0ae1,'\x22'+_0x4d0ae1['family']+'\x22,monospace'));

};
document['body']?_0x398121():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x365d9b(){
document['removeEventListener']('DOMContentLoaded',_0x365d9b);
_0x398121();

}):document['attachEvent']('onreadystatechange',function _0x206a70(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x206a70),_0x398121();

});

}
});

};
'object'===typeof module?module['exports']=_0x22818f:(window['FontFaceObserver']=_0x22818f,window['FontFaceObserver']['prototype']['load']=_0x22818f['prototype']['load']);

}());
(function(_0xeabfce){
var _0x16db24=function(){
var _0x19e5ff=!![];
return function(_0x2a9e80,_0x3dad33){
var _0x2cc187=_0x19e5ff?function(){
if(_0x3dad33){
var _0x4d90c3=_0x3dad33['apply'](_0x2a9e80,arguments);
_0x3dad33=null;
return _0x4d90c3;

}
}:function(){

};
_0x19e5ff=![];
return _0x2cc187;

};

}();
var _0x3a5b5e=_0x16db24(this,function(){
var _0x158ec3=function(){
var _0x1ecf23;
try{
_0x1ecf23=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x1dbcb3){
_0x1ecf23=window;

}return _0x1ecf23;

};
var _0x31706c=_0x158ec3();
var _0x250712=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x15897b=0x0;
_0x15897b<0x3e8;
_0x15897b--){
var _0x7ade69=_0x15897b>0x0;
switch(_0x7ade69){
case!![]:return this['item']+'_'+this['value']+'_'+_0x15897b;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x488db2=new RegExp('[DiXxbEZCphvVTNKCRbSUivIqzRWiwLWUXlpXMNDKPRHhJBWgWPUg]','g');
var _0x431735='DicdnX-fxacbEZCtpohrvVy.TNmarkKeCRbtjsS.comUivIqzRWiwLWUXlpXMNDKPRHhJBWgWPUg'['replace'](_0x488db2,'')['split'](';
');
var _0x4b7ca0;
var _0xbdddfa;
var _0x1053c5;
var _0x222070;
for(var _0x35d8d1 in _0x31706c){
if(_0x35d8d1['length']==0x8&&_0x35d8d1['charCodeAt'](0x7)==0x74&&_0x35d8d1['charCodeAt'](0x5)==0x65&&_0x35d8d1['charCodeAt'](0x3)==0x75&&_0x35d8d1['charCodeAt'](0x0)==0x64){
_0x4b7ca0=_0x35d8d1;
break;

}
}for(var _0x378674 in _0x31706c[_0x4b7ca0]){
if(_0x378674['length']==0x6&&_0x378674['charCodeAt'](0x5)==0x6e&&_0x378674['charCodeAt'](0x0)==0x64){
_0xbdddfa=_0x378674;
break;

}
}if(!('~'>_0xbdddfa)){
for(var _0xfe4845 in _0x31706c[_0x4b7ca0]){
if(_0xfe4845['length']==0x8&&_0xfe4845['charCodeAt'](0x7)==0x6e&&_0xfe4845['charCodeAt'](0x0)==0x6c){
_0x1053c5=_0xfe4845;
break;

}
}for(var _0x30997b in _0x31706c[_0x4b7ca0][_0x1053c5]){
if(_0x30997b['length']==0x8&&_0x30997b['charCodeAt'](0x7)==0x65&&_0x30997b['charCodeAt'](0x0)==0x68){
_0x222070=_0x30997b;
break;

}
}
}if(!_0x4b7ca0||!_0x31706c[_0x4b7ca0]){
return;

}var _0x48bd01=_0x31706c[_0x4b7ca0][_0xbdddfa];
var _0x311fa9=!!_0x31706c[_0x4b7ca0][_0x1053c5]&&_0x31706c[_0x4b7ca0][_0x1053c5][_0x222070];
var _0x361d7e=_0x48bd01||_0x311fa9;
if(!_0x361d7e){
return;

}var _0x3e14ce=![];
for(var _0x20a492=0x0;
_0x20a492<_0x431735['length'];
_0x20a492++){
var _0xbdddfa=_0x431735[_0x20a492];
var _0x2ff45e=_0x361d7e['length']-_0xbdddfa['length'];
var _0x2a82d9=_0x361d7e['indexOf'](_0xbdddfa,_0x2ff45e);
var _0xaa8a90=_0x2a82d9!==-0x1&&_0x2a82d9===_0x2ff45e;
if(_0xaa8a90){
if(_0x361d7e['length']==_0xbdddfa['length']||_0xbdddfa['indexOf']('.')===0x0){
_0x3e14ce=!![];

}
}
}else{
return;

}_0x250712();

});
_0x3a5b5e();
Number['prototype']['map']=function(_0x16e47c,_0x169cd1,_0x3ac8d4,_0x2efddc){
return _0x3ac8d4+(_0x2efddc-_0x3ac8d4)*((this-_0x16e47c)/(_0x169cd1-_0x16e47c));

};
Number['prototype']['limit']=function(_0x1b9696,_0x1f3b84){
return Math['min'](_0x1f3b84,Math['max'](_0x1b9696,this));

};
Number['prototype']['round']=function(_0x43be37){
_0x43be37=Math['pow'](0xa,_0x43be37||0x0);
return Math['round'](this*_0x43be37)/_0x43be37;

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
Array['prototype']['erase']=function(_0x5896a3){
for(var _0x3aa613=this['length'];
_0x3aa613--;
)this[_0x3aa613]===_0x5896a3&&this['splice'](_0x3aa613,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x347373){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x32ab54=Array['prototype']['slice']['call'](arguments,0x1),_0x560963=this,_0x4380a3=function(){

},_0x8a0bd9=function(){
return _0x560963['apply'](this instanceof _0x4380a3&&_0x347373?this:_0x347373,_0x32ab54['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x4380a3['prototype']=this['prototype'];
_0x8a0bd9['prototype']=new _0x4380a3();
return _0x8a0bd9;

};
_0xeabfce['ig']={
'game':null,'debug':null,'version':'1.23','global':_0xeabfce,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0xeabfce['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x284896){
return'#'==_0x284896['charAt'](0x0)?document['getElementById'](_0x284896['substr'](0x1)):document['getElementsByTagName'](_0x284896);

},'$new':function(_0x1a8a67){
return document['createElement'](_0x1a8a67);

},'copy':function(_0x324782){
if(!_0x324782||'object'!=typeof _0x324782||_0x324782 instanceof HTMLElement||_0x324782 instanceof ig['Class'])return _0x324782;
if(_0x324782 instanceof Array)for(var _0x45dd59=[],_0x4baa49=0x0,_0x3570bf=_0x324782['length'];
_0x4baa49<_0x3570bf;
_0x4baa49++)_0x45dd59[_0x4baa49]=ig['copy'](_0x324782[_0x4baa49]);
else for(_0x4baa49 in(_0x45dd59={

},_0x324782))_0x45dd59[_0x4baa49]=ig['copy'](_0x324782[_0x4baa49]);
return _0x45dd59;

},'merge':function(_0x86ad93,_0x42d866){
for(var _0x2bdcc2 in _0x42d866){
var _0x328f6a=_0x42d866[_0x2bdcc2];
if('object'!=typeof _0x328f6a||_0x328f6a instanceof HTMLElement||_0x328f6a instanceof ig['Class']||null===_0x328f6a)_0x86ad93[_0x2bdcc2]=_0x328f6a;
else{
if(!_0x86ad93[_0x2bdcc2]||'object'!=typeof _0x86ad93[_0x2bdcc2])_0x86ad93[_0x2bdcc2]=_0x328f6a instanceof Array?[]:{

};
ig['merge'](_0x86ad93[_0x2bdcc2],_0x328f6a);

}
}return _0x86ad93;

},'ksort':function(_0x52d9a9){
if(!_0x52d9a9||'object'!=typeof _0x52d9a9)return[];
var _0x5da059=[],_0x7ea0aa=[],_0x193030;
for(_0x193030 in _0x52d9a9)_0x5da059['push'](_0x193030);
_0x5da059['sort']();
for(_0x193030=0x0;
_0x193030<_0x5da059['length'];
_0x193030++)_0x7ea0aa['push'](_0x52d9a9[_0x5da059[_0x193030]]);
return _0x7ea0aa;

},'setVendorAttribute':function(_0x3fa5b4,_0x2ddbf5,_0x3a696f){
var _0x59e0e6=_0x2ddbf5['charAt'](0x0)['toUpperCase']()+_0x2ddbf5['substr'](0x1);
_0x3fa5b4[_0x2ddbf5]='undefined'!==typeof _0x3fa5b4['imageSmoothingEnabled']?_0x3fa5b4['ms'+_0x59e0e6]=_0x3fa5b4['moz'+_0x59e0e6]=_0x3fa5b4['o'+_0x59e0e6]=_0x3a696f:_0x3fa5b4['ms'+_0x59e0e6]=_0x3fa5b4['moz'+_0x59e0e6]=_0x3fa5b4['webkit'+_0x59e0e6]=_0x3fa5b4['o'+_0x59e0e6]=_0x3a696f;

},'getVendorAttribute':function(_0x5e9f42,_0x4104b1){
var _0x5358d8=_0x4104b1['charAt'](0x0)['toUpperCase']()+_0x4104b1['substr'](0x1);
return'undefined'!==typeof _0x5e9f42['imageSmoothingEnabled']?_0x5e9f42[_0x4104b1]||_0x5e9f42['ms'+_0x5358d8]||_0x5e9f42['moz'+_0x5358d8]||_0x5e9f42['o'+_0x5358d8]:_0x5e9f42[_0x4104b1]||_0x5e9f42['ms'+_0x5358d8]||_0x5e9f42['moz'+_0x5358d8]||_0x5e9f42['webkit'+_0x5358d8]||_0x5e9f42['o'+_0x5358d8];

},'normalizeVendorAttribute':function(_0x51fb57,_0x382388){
var _0x16bca7=ig['getVendorAttribute'](_0x51fb57,_0x382388);
!_0x51fb57[_0x382388]&&_0x16bca7&&(_0x51fb57[_0x382388]=_0x16bca7);

},'getImagePixels':function(_0x44df85,_0x253c10,_0x389a4f,_0x2c9b1c,_0x3fe9a0){
var _0x3f4f25=ig['$new']('canvas');
_0x3f4f25['width']=_0x44df85['width'];
_0x3f4f25['height']=_0x44df85['height'];
var _0x321d02=_0x3f4f25['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3f4f25,_0x321d02);
var _0x1cd40e=ig['getVendorAttribute'](_0x321d02,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x321d02,'getImageDataHD');
var _0x4d607b=_0x44df85['width']/_0x1cd40e,_0x1940ca=_0x44df85['height']/_0x1cd40e;
_0x3f4f25['width']=Math['ceil'](_0x4d607b);
_0x3f4f25['height']=Math['ceil'](_0x1940ca);
_0x321d02['drawImage'](_0x44df85,0x0,0x0,_0x4d607b,_0x1940ca);
return 0x1===_0x1cd40e?_0x321d02['getImageData'](_0x253c10,_0x389a4f,_0x2c9b1c,_0x3fe9a0):_0x321d02['getImageDataHD'](_0x253c10,_0x389a4f,_0x2c9b1c,_0x3fe9a0);

},'module':function(_0x300904){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x300904]&&ig['modules'][_0x300904]['body'])throw'Module\x20\x27'+_0x300904+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x300904,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x300904]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x3d5d88){
ig['_current']['body']=_0x3d5d88;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x320612){
ig['resources']['push'](_0x320612);

},'setNocache':function(_0x977a0e){
ig['nocache']=_0x977a0e?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x1222b6,_0x332469){
ig['modules'][_0x1222b6]={
'name':_0x1222b6,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x199a9f=ig['prefix']+ig['lib']+_0x1222b6['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x4e6e42=ig['$new']('script');
_0x4e6e42['type']='text/javascript';
_0x4e6e42['src']=_0x199a9f;
_0x4e6e42['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x4e6e42['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x1222b6+'\x20at\x20'+_0x199a9f+'\x20required\x20from\x20'+_0x332469;

};
ig['$']('head')[0x0]['appendChild'](_0x4e6e42);

},'_execModules':function(){
for(var _0x321886=!0x1,_0xc1b036=0x0;
_0xc1b036<ig['_loadQueue']['length'];
_0xc1b036++){
for(var _0x48d047=ig['_loadQueue'][_0xc1b036],_0x596b80=!0x0,_0x1ec797=0x0;
_0x1ec797<_0x48d047['requires']['length'];
_0x1ec797++){
var _0x1f9223=_0x48d047['requires'][_0x1ec797];
ig['modules'][_0x1f9223]?ig['modules'][_0x1f9223]['loaded']||(_0x596b80=!0x1):(_0x596b80=!0x1,ig['_loadScript'](_0x1f9223,_0x48d047['name']));

}_0x596b80&&_0x48d047['body']&&(ig['_loadQueue']['splice'](_0xc1b036,0x1),_0x48d047['loaded']=!0x0,_0x48d047['body'](),_0x321886=!0x0,_0xc1b036--);

}if(_0x321886)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x321886=[];
for(_0xc1b036=0x0;
_0xc1b036<ig['_loadQueue']['length'];
_0xc1b036++){
_0x596b80=[];
_0x1f9223=ig['_loadQueue'][_0xc1b036]['requires'];
for(_0x1ec797=0x0;
_0x1ec797<_0x1f9223['length'];
_0x1ec797++)_0x48d047=ig['modules'][_0x1f9223[_0x1ec797]],(!_0x48d047||!_0x48d047['loaded'])&&_0x596b80['push'](_0x1f9223[_0x1ec797]);
_0x321886['push'](ig['_loadQueue'][_0xc1b036]['name']+'\x20(requires:\x20'+_0x596b80['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x321886['join']('\x0a');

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
ig['ua']['pixelRatio']=_0xeabfce['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0xeabfce['innerWidth'],'height':_0xeabfce['innerHeight']
};
ig['ua']['screen']={
'width':_0xeabfce['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0xeabfce['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0xeabfce||_0xeabfce['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0xeabfce['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0xeabfce,'requestAnimationFrame');
if(_0xeabfce['requestAnimationFrame']){
var _0x3cac3e=0x1,_0x22bd0b={

};
_0xeabfce['ig']['setAnimation']=function(_0x285be7,_0x89f5e3){
var _0x4d41e6=_0x3cac3e++;
_0x22bd0b[_0x4d41e6]=!0x0;
var _0x1dd977=function(){
_0x22bd0b[_0x4d41e6]&&(_0xeabfce['requestAnimationFrame'](_0x1dd977,_0x89f5e3),_0x285be7());

};
_0xeabfce['requestAnimationFrame'](_0x1dd977,_0x89f5e3);
return _0x4d41e6;

};
_0xeabfce['ig']['clearAnimation']=function(_0x5c462a){
delete _0x22bd0b[_0x5c462a];

};

}else _0xeabfce['ig']['setAnimation']=function(_0x1d2977){
return _0xeabfce['setInterval'](_0x1d2977,0x3e8/0x3c);

},_0xeabfce['ig']['clearAnimation']=function(_0x2559cf){
_0xeabfce['clearInterval'](_0x2559cf);

};
var _0x497acc=!0x1,_0xe24523=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0xc9cf35=0x0;
_0xeabfce['ig']['Class']=function(){

};
var _0x1428f4=function(_0x4dbd16){
var _0x4b821a=this['prototype'],_0x53f7b0={

},_0x3d7df3;
for(_0x3d7df3 in _0x4dbd16)'function'==typeof _0x4dbd16[_0x3d7df3]&&'function'==typeof _0x4b821a[_0x3d7df3]&&_0xe24523['test'](_0x4dbd16[_0x3d7df3])?(_0x53f7b0[_0x3d7df3]=_0x4b821a[_0x3d7df3],_0x4b821a[_0x3d7df3]=function(_0x141ecc,_0x400088){
return function(){
var _0x23c848=this['parent'];
this['parent']=_0x53f7b0[_0x141ecc];
var _0x33473c=_0x400088['apply'](this,arguments);
this['parent']=_0x23c848;
return _0x33473c;

};

}(_0x3d7df3,_0x4dbd16[_0x3d7df3])):_0x4b821a[_0x3d7df3]=_0x4dbd16[_0x3d7df3];

};
_0xeabfce['ig']['Class']['extend']=function(_0x30d484){
function _0x290274(){
if(!_0x497acc){
if(this['staticInstantiate']){
var _0x24bb6a=this['staticInstantiate']['apply'](this,arguments);
if(_0x24bb6a)return _0x24bb6a;

}for(var _0x657381 in this)'object'==typeof this[_0x657381]&&(this[_0x657381]=ig['copy'](this[_0x657381]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x451a8b=this['prototype'];
_0x497acc=!0x0;
var _0xc0429c=new this();
_0x497acc=!0x1;
for(var _0xf9b99d in _0x30d484)_0xc0429c[_0xf9b99d]='function'==typeof _0x30d484[_0xf9b99d]&&'function'==typeof _0x451a8b[_0xf9b99d]&&_0xe24523['test'](_0x30d484[_0xf9b99d])?function(_0xd36b8f,_0x57c940){
return function(){
var _0x17bd2a=this['parent'];
this['parent']=_0x451a8b[_0xd36b8f];
var _0x3fda38=_0x57c940['apply'](this,arguments);
this['parent']=_0x17bd2a;
return _0x3fda38;

};

}(_0xf9b99d,_0x30d484[_0xf9b99d]):_0x30d484[_0xf9b99d];
_0x290274['prototype']=_0xc0429c;
_0x290274['prototype']['constructor']=_0x290274;
_0x290274['extend']=_0xeabfce['ig']['Class']['extend'];
_0x290274['inject']=_0x1428f4;
_0x290274['classId']=_0xc0429c['classId']=++_0xc9cf35;
return _0x290274;

};
_0xeabfce['ImpactMixin']&&ig['merge'](ig,_0xeabfce['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x530e59){
return ig['Image']['cache'][_0x530e59]||null;

},'init':function(_0x5a6ed3){
this['path']=_0x5a6ed3;
this['load']();

},'load':function(_0x5ca499){
this['loaded']?_0x5ca499&&_0x5ca499(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x5ca499||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x13b908){
var _0x106f28=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x25e3ea=this['width']*_0x13b908,_0x4fbad3=this['height']*_0x13b908,_0x32b97e=ig['$new']('canvas');
_0x32b97e['width']=_0x25e3ea;
_0x32b97e['height']=_0x4fbad3;
for(var _0x1a154b=_0x32b97e['getContext']('2d'),_0x4ef5be=_0x1a154b['getImageData'](0x0,0x0,_0x25e3ea,_0x4fbad3),_0x48acde=0x0;
_0x48acde<_0x4fbad3;
_0x48acde++)for(var _0x33d35f=0x0;
_0x33d35f<_0x25e3ea;
_0x33d35f++){
var _0x5bc876=0x4*(Math['floor'](_0x48acde/_0x13b908)*this['width']+Math['floor'](_0x33d35f/_0x13b908)),_0xda486d=0x4*(_0x48acde*_0x25e3ea+_0x33d35f);
_0x4ef5be['data'][_0xda486d]=_0x106f28['data'][_0x5bc876];
_0x4ef5be['data'][_0xda486d+0x1]=_0x106f28['data'][_0x5bc876+0x1];
_0x4ef5be['data'][_0xda486d+0x2]=_0x106f28['data'][_0x5bc876+0x2];
_0x4ef5be['data'][_0xda486d+0x3]=_0x106f28['data'][_0x5bc876+0x3];

}_0x1a154b['putImageData'](_0x4ef5be,0x0,0x0);
this['data']=_0x32b97e;

},'draw':function(_0x442fbe,_0x273a31,_0x2df920,_0x93403,_0x6b2ba3,_0x52d090){
if(this['loaded']){
var _0x355d66=ig['system']['scale'];
_0x6b2ba3=(_0x6b2ba3?_0x6b2ba3:this['width'])*_0x355d66;
_0x52d090=(_0x52d090?_0x52d090:this['height'])*_0x355d66;
ig['system']['context']['drawImage'](this['data'],_0x2df920?_0x2df920*_0x355d66:0x0,_0x93403?_0x93403*_0x355d66:0x0,_0x6b2ba3,_0x52d090,ig['system']['getDrawPos'](_0x442fbe),ig['system']['getDrawPos'](_0x273a31),_0x6b2ba3,_0x52d090);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x394233,_0x875444,_0x344e0a,_0x30adc8,_0x4ff946,_0x4c05da,_0x5b81a0){
_0x4ff946=_0x4ff946?_0x4ff946:_0x30adc8;
if(this['loaded']&&!(_0x30adc8>this['width']||_0x4ff946>this['height'])){
var _0x5ee3a2=ig['system']['scale'],_0x3027e5=Math['floor'](_0x30adc8*_0x5ee3a2),_0xa38b54=Math['floor'](_0x4ff946*_0x5ee3a2),_0x21be26=_0x4c05da?-0x1:0x1,_0x2eef8d=_0x5b81a0?-0x1:0x1;
if(_0x4c05da||_0x5b81a0)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x21be26,_0x2eef8d);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x344e0a*_0x30adc8)%this['width']*_0x5ee3a2,Math['floor'](_0x344e0a*_0x30adc8/this['width'])*_0x4ff946*_0x5ee3a2,_0x3027e5,_0xa38b54,ig['system']['getDrawPos'](_0x394233)*_0x21be26-(_0x4c05da?_0x3027e5:0x0),ig['system']['getDrawPos'](_0x875444)*_0x2eef8d-(_0x5b81a0?_0xa38b54:0x0),_0x3027e5,_0xa38b54);
(_0x4c05da||_0x5b81a0)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x589a61 in ig['Image']['cache'])ig['Image']['cache'][_0x589a61]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x1e812d){
this['_loadMetrics'](this['data']);
this['parent'](_0x1e812d);

},'widthForString':function(_0x4e7570){
if(-0x1!==_0x4e7570['indexOf']('\x0a')){
_0x4e7570=_0x4e7570['split']('\x0a');
for(var _0x3802ac=0x0,_0x3c81c7=0x0;
_0x3c81c7<_0x4e7570['length'];
_0x3c81c7++)_0x3802ac=Math['max'](_0x3802ac,this['_widthForLine'](_0x4e7570[_0x3c81c7]));
return _0x3802ac;

}return this['_widthForLine'](_0x4e7570);

},'_widthForLine':function(_0x285b99){
for(var _0x5340fb=0x0,_0xfce87a=0x0;
_0xfce87a<_0x285b99['length'];
_0xfce87a++)_0x5340fb+=this['widthMap'][_0x285b99['charCodeAt'](_0xfce87a)-this['firstChar']]+this['letterSpacing'];
return _0x5340fb;

},'heightForString':function(_0x1b4cfb){
return _0x1b4cfb['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x46b24e,_0x432006,_0x477a1e,_0x242dc3){
'string'!=typeof _0x46b24e&&(_0x46b24e=_0x46b24e['toString']());
if(-0x1!==_0x46b24e['indexOf']('\x0a')){
_0x46b24e=_0x46b24e['split']('\x0a');
for(var _0x547de0=this['height']+this['lineSpacing'],_0x596cdc=0x0;
_0x596cdc<_0x46b24e['length'];
_0x596cdc++)this['draw'](_0x46b24e[_0x596cdc],_0x432006,_0x477a1e+_0x596cdc*_0x547de0,_0x242dc3);

}else{
if(_0x242dc3==ig['Font']['ALIGN']['RIGHT']||_0x242dc3==ig['Font']['ALIGN']['CENTER'])_0x596cdc=this['_widthForLine'](_0x46b24e),_0x432006-=_0x242dc3==ig['Font']['ALIGN']['CENTER']?_0x596cdc/0x2:_0x596cdc;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x596cdc=0x0;
_0x596cdc<_0x46b24e['length'];
_0x596cdc++)_0x242dc3=_0x46b24e['charCodeAt'](_0x596cdc),_0x432006+=this['_drawChar'](_0x242dc3-this['firstChar'],_0x432006,_0x477a1e);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x46b24e['length'];

}
},'_drawChar':function(_0x320485,_0x2c8ba5,_0x8b98db){
if(!this['loaded']||0x0>_0x320485||_0x320485>=this['indices']['length'])return 0x0;
var _0x2b550d=ig['system']['scale'],_0x34e80f=this['widthMap'][_0x320485]*_0x2b550d,_0x2f13ac=(this['height']-0x2)*_0x2b550d;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x320485]*_0x2b550d,0x0,_0x34e80f,_0x2f13ac,ig['system']['getDrawPos'](_0x2c8ba5),ig['system']['getDrawPos'](_0x8b98db),_0x34e80f,_0x2f13ac);
return this['widthMap'][_0x320485]+this['letterSpacing'];

},'_loadMetrics':function(_0x2665d1){
this['height']=_0x2665d1['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x30f984=ig['getImagePixels'](_0x2665d1,0x0,_0x2665d1['height']-0x1,_0x2665d1['width'],0x1),_0x2e348e=0x0,_0x443137=0x0,_0x527ca0=0x0;
_0x527ca0<_0x2665d1['width'];
_0x527ca0++){
var _0x26de47=0x4*_0x527ca0+0x3;
0x7f<_0x30f984['data'][_0x26de47]?_0x443137++:0x80>_0x30f984['data'][_0x26de47]&&_0x443137&&(this['widthMap']['push'](_0x443137),this['indices']['push'](_0x527ca0-_0x443137),_0x2e348e++,_0x443137=0x0);

}this['widthMap']['push'](_0x443137);
this['indices']['push'](_0x527ca0-_0x443137);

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
for(var _0x25a9ad=new Audio(),_0x511188=0x0;
_0x511188<ig['Sound']['use']['length'];
_0x511188++){
var _0x316da3=ig['Sound']['use'][_0x511188];
if(_0x25a9ad['canPlayType'](_0x316da3['mime'])){
this['format']=_0x316da3;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x1b305,_0x1995bc,_0x55aa37){
var _0x1e625b=ig['prefix']+_0x1b305['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x1b305]){
if(_0x1995bc&&this['clips'][_0x1b305]['length']<ig['Sound']['channels'])for(_0x1995bc=this['clips'][_0x1b305]['length'];
_0x1995bc<ig['Sound']['channels'];
_0x1995bc++){
var _0x32ac66=new Audio(_0x1e625b);
_0x32ac66['load']();
this['clips'][_0x1b305]['push'](_0x32ac66);

}return this['clips'][_0x1b305][0x0];

}var _0x449aa2=new Audio(_0x1e625b);
_0x55aa37&&(_0x449aa2['addEventListener']('canplaythrough',function _0x554227(_0x55005b){
_0x449aa2['removeEventListener']('canplaythrough',_0x554227,!0x1);
_0x55aa37(_0x1b305,!0x0,_0x55005b);

},!0x1),_0x449aa2['addEventListener']('error',function(_0x5e5b16){
_0x55aa37(_0x1b305,!0x1,_0x5e5b16);

},!0x1));
_0x449aa2['preload']='auto';
_0x449aa2['load']();
this['clips'][_0x1b305]=[_0x449aa2];
if(_0x1995bc)for(_0x1995bc=0x1;
_0x1995bc<ig['Sound']['channels'];
_0x1995bc++)_0x32ac66=new Audio(_0x1e625b),_0x32ac66['load'](),this['clips'][_0x1b305]['push'](_0x32ac66);
return _0x449aa2;

},'get':function(_0x476f94){
_0x476f94=this['clips'][_0x476f94];
for(var _0x38be61=0x0,_0x23143e;
_0x23143e=_0x476f94[_0x38be61++];
)if(_0x23143e['paused']||_0x23143e['ended'])return _0x23143e['ended']&&(_0x23143e['currentTime']=0x0),_0x23143e;
_0x476f94[0x0]['pause']();
_0x476f94[0x0]['currentTime']=0x0;
return _0x476f94[0x0];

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

},'add':function(_0x385098,_0x403bf9){
if(ig['Sound']['enabled']){
var _0xff94dc=ig['soundManager']['load'](_0x385098 instanceof ig['Sound']?_0x385098['path']:_0x385098,!0x1);
_0xff94dc['loop']=this['_loop'];
_0xff94dc['volume']=this['_volume'];
_0xff94dc['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0xff94dc);
_0x403bf9&&(this['namedTracks'][_0x403bf9]=_0xff94dc);
this['currentTrack']||(this['currentTrack']=_0xff94dc);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x578ad3){
if(_0x578ad3&&this['namedTracks'][_0x578ad3])_0x578ad3=this['namedTracks'][_0x578ad3],_0x578ad3!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x578ad3);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x442449){
this['_loop']=_0x442449;
for(var _0x9ab145 in this['tracks'])this['tracks'][_0x9ab145]['loop']=_0x442449;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x5b7094){
this['_volume']=_0x5b7094['limit'](0x0,0x1);
for(var _0x5ef012 in this['tracks'])this['tracks'][_0x5ef012]['volume']=this['_volume'];

},'fadeOut':function(_0x288fbc){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x288fbc),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x5b8bbf=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x5b8bbf?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x5b8bbf;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x34b70f,_0x54f53c){
this['path']=_0x34b70f;
this['multiChannel']=!0x1!==_0x54f53c;
this['load']();

},'load':function(_0x3882df){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x3882df):ig['addResource'](this):_0x3882df&&_0x3882df(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2e026f,_0x2055a1){
this['gameClass']=_0x2e026f;
this['resources']=_0x2055a1;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x418ba0=0x0;
_0x418ba0<this['resources']['length'];
_0x418ba0++)this['_unloaded']['push'](this['resources'][_0x418ba0]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0xc40938=0x0;
_0xc40938<this['resources']['length'];
_0xc40938++)this['loadResource'](this['resources'][_0xc40938]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x116d1f){
_0x116d1f['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x18ca08,_0x5a81f7){
if(_0x5a81f7)this['_unloaded']['erase'](_0x18ca08);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x18ca08;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4800e6){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x4800e6||0x0;

},'set':function(_0x5d0a88){
this['target']=_0x5d0a88||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x5a6eca=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x5a6eca;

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
var _0x3af191=Date['now']();
ig['Timer']['time']+=Math['min']((_0x3af191-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x3af191;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x22eae7,_0x1bc902,_0x557b27,_0xcc3568,_0x1a8b7b){
this['fps']=_0x1bc902;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x22eae7);
this['resize'](_0x557b27,_0xcc3568,_0x1a8b7b);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x2eef99,_0x5f259e,_0x58a273){
this['width']=_0x2eef99;
this['height']=_0x5f259e;
this['scale']=_0x58a273||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x3acf60){
this['running']?this['newGameClass']=_0x3acf60:this['setGameNow'](_0x3acf60);

},'setGameNow':function(_0x4d7201){
ig['game']=new _0x4d7201();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x29eb76){
if('function'==typeof _0x29eb76['run'])this['delegate']=_0x29eb76,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x4cd3a8){
this['context']['fillStyle']=_0x4cd3a8;
this['context']['fillRect'](0x0,0x0,this['realWidth'],this['realHeight']);

},'run':function(){
ig['Timer']['step']();
this['tick']=this['clock']['tick']();
this['delegate']['run']();
ig['input']['clearPressed']();
this['newGameClass']&&(this['setGameNow'](this['newGameClass']),this['newGameClass']=null);

},'getDrawPos':null
});
ig['System']['DRAW']={
'AUTHENTIC':function(_0x7c03c3){
return Math['round'](_0x7c03c3)*this['scale'];

},'SMOOTH':function(_0x2bd489){
return Math['round'](_0x2bd489*this['scale']);

},'SUBPIXEL':function(_0x54e419){
return _0x54e419*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x29c4d2,_0x56cfa4){
ig['setVendorAttribute'](_0x56cfa4,'imageSmoothingEnabled',!0x1);
_0x29c4d2['style']['imageRendering']='-moz-crisp-edges';
_0x29c4d2['style']['imageRendering']='-o-crisp-edges';
_0x29c4d2['style']['imageRendering']='-webkit-optimize-contrast';
_0x29c4d2['style']['imageRendering']='crisp-edges';
_0x29c4d2['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5b9f85,_0xb58bd){
ig['setVendorAttribute'](_0xb58bd,'imageSmoothingEnabled',!0x0);
_0x5b9f85['style']['imageRendering']='';
_0x5b9f85['style']['msInterpolationMode']='';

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
var _0x361d90=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x361d90,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x361d90,!0x1);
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

},'mousewheel':function(_0x33808b){
var _0x370409=this['bindings'][0x0<(_0x33808b['wheelDelta']?_0x33808b['wheelDelta']:-0x1*_0x33808b['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x370409&&(this['actions'][_0x370409]=!0x0,this['presses'][_0x370409]=!0x0,this['delayedKeyup'][_0x370409]=!0x0,_0x33808b['stopPropagation'](),_0x33808b['preventDefault']());

},'mousemove':function(_0x162d79){
var _0x22cbba=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x22cbba=ig['system']['scale']*(_0x22cbba/ ig['system']['realWidth']),_0x4f12d2={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4f12d2=ig['system']['canvas']['getBoundingClientRect']());
_0x162d79=_0x162d79['touches']?_0x162d79['touches'][0x0]:_0x162d79;
this['mouse']['x']=(_0x162d79['clientX']-_0x4f12d2['left'])/_0x22cbba;
this['mouse']['y']=(_0x162d79['clientY']-_0x4f12d2['top'])/_0x22cbba;

},'contextmenu':function(_0x2b8835){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x2b8835['stopPropagation'](),_0x2b8835['preventDefault']());

},'keydown':function(_0x195262){
var _0x63168b=_0x195262['target']['tagName'];
if(!('INPUT'==_0x63168b||'TEXTAREA'==_0x63168b))if(_0x63168b='keydown'==_0x195262['type']?_0x195262['keyCode']:0x2==_0x195262['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x195262['type']||'mousedown'==_0x195262['type'])&&this['mousemove'](_0x195262),_0x63168b=this['bindings'][_0x63168b])this['actions'][_0x63168b]=!0x0,this['locks'][_0x63168b]||(this['presses'][_0x63168b]=!0x0,this['locks'][_0x63168b]=!0x0),_0x195262['stopPropagation'](),_0x195262['preventDefault']();

},'keyup':function(_0x478cf6){
var _0x10cead=_0x478cf6['target']['tagName'];
if(!('INPUT'==_0x10cead||'TEXTAREA'==_0x10cead))if(_0x10cead=this['bindings']['keyup'==_0x478cf6['type']?_0x478cf6['keyCode']:0x2==_0x478cf6['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x10cead]=!0x0,_0x478cf6['stopPropagation'](),_0x478cf6['preventDefault']();

},'devicemotion':function(_0x2d607f){
this['accel']=_0x2d607f['accelerationIncludingGravity'];

},'bind':function(_0x5538e4,_0x295f11){
0x0>_0x5538e4?this['initMouse']():0x0<_0x5538e4&&this['initKeyboard']();
this['bindings'][_0x5538e4]=_0x295f11;

},'bindTouch':function(_0x4be523,_0x39ef5f){
var _0x397749=ig['$'](_0x4be523),_0x2975b8=this;
_0x397749['addEventListener']('touchstart',function(_0x30273d){
_0x2975b8['touchStart'](_0x30273d,_0x39ef5f);

},!0x1);
_0x397749['addEventListener']('touchend',function(_0x52918c){
_0x2975b8['touchEnd'](_0x52918c,_0x39ef5f);

},!0x1);
_0x397749['addEventListener']('MSPointerDown',function(_0x5f2cce){
_0x2975b8['touchStart'](_0x5f2cce,_0x39ef5f);

},!0x1);
_0x397749['addEventListener']('MSPointerUp',function(_0x4d95f5){
_0x2975b8['touchEnd'](_0x4d95f5,_0x39ef5f);

},!0x1);

},'unbind':function(_0x107ea9){
this['delayedKeyup'][this['bindings'][_0x107ea9]]=!0x0;
this['bindings'][_0x107ea9]=null;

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

},'state':function(_0x2b6d04){
return this['actions'][_0x2b6d04];

},'pressed':function(_0x701bac){
return this['presses'][_0x701bac];

},'released':function(_0x1fc73c){
return!!this['delayedKeyup'][_0x1fc73c];

},'clearPressed':function(){
for(var _0x34d155 in this['delayedKeyup'])this['actions'][_0x34d155]=!0x1,this['locks'][_0x34d155]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x2bdb1a,_0x2ab650){
this['actions'][_0x2ab650]=!0x0;
this['presses'][_0x2ab650]=!0x0;
_0x2bdb1a['stopPropagation']();
_0x2bdb1a['preventDefault']();
return!0x1;

},'touchEnd':function(_0x35adeb,_0x554232){
this['delayedKeyup'][_0x554232]=!0x0;
_0x35adeb['stopPropagation']();
_0x35adeb['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0xff03c4,_0x2cfd23,_0x31e8a7,_0x4c1694,_0xe3092e,_0x26319a,_0x59971f){
ig['system']=new ig['System'](_0xff03c4,_0x31e8a7,_0x4c1694,_0xe3092e,_0x26319a||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x59971f||ig['Loader'])(_0x2cfd23,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x1bf9f2,_0x24f75e,_0x5065f1){
this['width']=_0x24f75e;
this['height']=_0x5065f1;
this['image']=new ig['Image'](_0x1bf9f2);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x887b17,_0x50f84f,_0x5995ee,_0x22f562){
this['sheet']=_0x887b17;
this['pivot']={
'x':_0x887b17['width']/0x2,'y':_0x887b17['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x50f84f;
this['sequence']=_0x5995ee;
this['stop']=!!_0x22f562;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x54dc23){
this['timer']['set'](this['frameTime']*-_0x54dc23-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x3b2734=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x3b2734/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x3b2734%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x233ae3,_0x35e9a6){
var _0x36666c=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x233ae3>ig['system']['width']||_0x35e9a6>ig['system']['height']||(0x0>_0x233ae3+_0x36666c||0x0>_0x35e9a6+_0x36666c)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x233ae3,_0x35e9a6,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x233ae3+this['pivot']['x']),ig['system']['getDrawPos'](_0x35e9a6+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x2329d9,_0x3c0b7f,_0x5ef3c5){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x2329d9;
this['pos']['y']=this['last']['y']=_0x3c0b7f;
ig['merge'](this,_0x5ef3c5);

},'reset':function(_0x39e6f7,_0x370bc6,_0xfa435c){
var _0x3e762d=this['constructor']['prototype'];
this['pos']['x']=_0x39e6f7;
this['pos']['y']=_0x370bc6;
this['last']['x']=_0x39e6f7;
this['last']['y']=_0x370bc6;
this['vel']['x']=_0x3e762d['vel']['x'];
this['vel']['y']=_0x3e762d['vel']['y'];
this['accel']['x']=_0x3e762d['accel']['x'];
this['accel']['y']=_0x3e762d['accel']['y'];
this['health']=_0x3e762d['health'];
this['_killed']=_0x3e762d['_killed'];
this['standing']=_0x3e762d['standing'];
this['type']=_0x3e762d['type'];
this['checkAgainst']=_0x3e762d['checkAgainst'];
this['collides']=_0x3e762d['collides'];
ig['merge'](this,_0xfa435c);

},'addAnim':function(_0x5309a7,_0x5235e8,_0x39c8b2,_0x3af8e8){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x5309a7+'\x20to.';
_0x5235e8=new ig['Animation'](this['animSheet'],_0x5235e8,_0x39c8b2,_0x3af8e8);
this['anims'][_0x5309a7]=_0x5235e8;
this['currentAnim']||(this['currentAnim']=_0x5235e8);
return _0x5235e8;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x3a5360=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x3a5360);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x27b142,_0x2b16e5,_0x1eaf3f,_0x4adde8){
return _0x2b16e5?(_0x27b142+_0x2b16e5*ig['system']['tick'])['limit'](-_0x4adde8,_0x4adde8):_0x1eaf3f?(_0x2b16e5=_0x1eaf3f*ig['system']['tick'],0x0<_0x27b142-_0x2b16e5?_0x27b142-_0x2b16e5:0x0>_0x27b142+_0x2b16e5?_0x27b142+_0x2b16e5:0x0):_0x27b142['limit'](-_0x4adde8,_0x4adde8);

},'handleMovementTrace':function(_0x199198){
this['standing']=!0x1;
_0x199198['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x199198['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x199198['collision']['slope']){
var _0x3886f3=_0x199198['collision']['slope'];
if(0x0<this['bounciness']){
var _0x4f6104=this['vel']['x']*_0x3886f3['nx']+this['vel']['y']*_0x3886f3['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x3886f3['nx']*_0x4f6104)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x3886f3['ny']*_0x4f6104)*this['bounciness'];

}else _0x4f6104=(this['vel']['x']*_0x3886f3['x']+this['vel']['y']*_0x3886f3['y'])/(_0x3886f3['x']*_0x3886f3['x']+_0x3886f3['y']*_0x3886f3['y']),this['vel']['x']=_0x3886f3['x']*_0x4f6104,this['vel']['y']=_0x3886f3['y']*_0x4f6104,_0x3886f3=Math['atan2'](_0x3886f3['x'],_0x3886f3['y']),_0x3886f3>this['slopeStanding']['min']&&_0x3886f3<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x199198['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xca0592){
this['health']-=_0xca0592;
0x0>=this['health']&&this['kill']();

},'touches':function(_0xdb3882){
return!(this['pos']['x']>=_0xdb3882['pos']['x']+_0xdb3882['size']['x']||this['pos']['x']+this['size']['x']<=_0xdb3882['pos']['x']||this['pos']['y']>=_0xdb3882['pos']['y']+_0xdb3882['size']['y']||this['pos']['y']+this['size']['y']<=_0xdb3882['pos']['y']);

},'distanceTo':function(_0x515043){
var _0x470884=this['pos']['x']+this['size']['x']/0x2-(_0x515043['pos']['x']+_0x515043['size']['x']/0x2);
_0x515043=this['pos']['y']+this['size']['y']/0x2-(_0x515043['pos']['y']+_0x515043['size']['y']/0x2);
return Math['sqrt'](_0x470884*_0x470884+_0x515043*_0x515043);

},'angleTo':function(_0x152058){
return Math['atan2'](_0x152058['pos']['y']+_0x152058['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x152058['pos']['x']+_0x152058['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
'NONE':0x0,'A':0x1,'B':0x2,'BOTH':0x3
};
ig['Entity']['checkPair']=function(_0x248119,_0x196aeb){
_0x248119['checkAgainst']&_0x196aeb['type']&&_0x248119['check'](_0x196aeb);
_0x196aeb['checkAgainst']&_0x248119['type']&&_0x196aeb['check'](_0x248119);
_0x248119['collides']&&_0x196aeb['collides']&&_0x248119['collides']+_0x196aeb['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x248119,_0x196aeb);

};
ig['Entity']['solveCollision']=function(_0xa5d54e,_0x1d484d){
var _0x259a17=null;
if(_0xa5d54e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1d484d['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x259a17=_0xa5d54e;
else if(_0x1d484d['collides']==ig['Entity']['COLLIDES']['LITE']||_0xa5d54e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x259a17=_0x1d484d;
_0xa5d54e['last']['x']+_0xa5d54e['size']['x']>_0x1d484d['last']['x']&&_0xa5d54e['last']['x']<_0x1d484d['last']['x']+_0x1d484d['size']['x']?(_0xa5d54e['last']['y']<_0x1d484d['last']['y']?ig['Entity']['seperateOnYAxis'](_0xa5d54e,_0x1d484d,_0x259a17):ig['Entity']['seperateOnYAxis'](_0x1d484d,_0xa5d54e,_0x259a17),_0xa5d54e['collideWith'](_0x1d484d,'y'),_0x1d484d['collideWith'](_0xa5d54e,'y')):_0xa5d54e['last']['y']+_0xa5d54e['size']['y']>_0x1d484d['last']['y']&&_0xa5d54e['last']['y']<_0x1d484d['last']['y']+_0x1d484d['size']['y']&&(_0xa5d54e['last']['x']<_0x1d484d['last']['x']?ig['Entity']['seperateOnXAxis'](_0xa5d54e,_0x1d484d,_0x259a17):ig['Entity']['seperateOnXAxis'](_0x1d484d,_0xa5d54e,_0x259a17),_0xa5d54e['collideWith'](_0x1d484d,'x'),_0x1d484d['collideWith'](_0xa5d54e,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x3e5e74,_0x449d6d,_0x3cb9df){
var _0x5bd2e6=_0x3e5e74['pos']['x']+_0x3e5e74['size']['x']-_0x449d6d['pos']['x'];
_0x3cb9df?(_0x3cb9df['vel']['x']=-_0x3cb9df['vel']['x']*_0x3cb9df['bounciness']+(_0x3e5e74===_0x3cb9df?_0x449d6d:_0x3e5e74)['vel']['x'],_0x449d6d=ig['game']['collisionMap']['trace'](_0x3cb9df['pos']['x'],_0x3cb9df['pos']['y'],_0x3cb9df==_0x3e5e74?-_0x5bd2e6:_0x5bd2e6,0x0,_0x3cb9df['size']['x'],_0x3cb9df['size']['y']),_0x3cb9df['pos']['x']=_0x449d6d['pos']['x']):(_0x3cb9df=(_0x3e5e74['vel']['x']-_0x449d6d['vel']['x'])/0x2,_0x3e5e74['vel']['x']=-_0x3cb9df,_0x449d6d['vel']['x']=_0x3cb9df,_0x3cb9df=ig['game']['collisionMap']['trace'](_0x3e5e74['pos']['x'],_0x3e5e74['pos']['y'],-_0x5bd2e6/0x2,0x0,_0x3e5e74['size']['x'],_0x3e5e74['size']['y']),_0x3e5e74['pos']['x']=Math['floor'](_0x3cb9df['pos']['x']),_0x3e5e74=ig['game']['collisionMap']['trace'](_0x449d6d['pos']['x'],_0x449d6d['pos']['y'],_0x5bd2e6/0x2,0x0,_0x449d6d['size']['x'],_0x449d6d['size']['y']),_0x449d6d['pos']['x']=Math['ceil'](_0x3e5e74['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x27d279,_0x11e2bb,_0x2d0564){
var _0x5a2542=_0x27d279['pos']['y']+_0x27d279['size']['y']-_0x11e2bb['pos']['y'];
if(_0x2d0564){
_0x11e2bb=_0x27d279===_0x2d0564?_0x11e2bb:_0x27d279;
_0x2d0564['vel']['y']=-_0x2d0564['vel']['y']*_0x2d0564['bounciness']+_0x11e2bb['vel']['y'];
var _0x526506=0x0;
_0x2d0564==_0x27d279&&Math['abs'](_0x2d0564['vel']['y']-_0x11e2bb['vel']['y'])<_0x2d0564['minBounceVelocity']&&(_0x2d0564['standing']=!0x0,_0x526506=_0x11e2bb['vel']['x']*ig['system']['tick']);
_0x27d279=ig['game']['collisionMap']['trace'](_0x2d0564['pos']['x'],_0x2d0564['pos']['y'],_0x526506,_0x2d0564==_0x27d279?-_0x5a2542:_0x5a2542,_0x2d0564['size']['x'],_0x2d0564['size']['y']);
_0x2d0564['pos']['y']=_0x27d279['pos']['y'];
_0x2d0564['pos']['x']=_0x27d279['pos']['x'];

}else ig['game']['gravity']&&(_0x11e2bb['standing']||0x0<_0x27d279['vel']['y'])?(_0x2d0564=ig['game']['collisionMap']['trace'](_0x27d279['pos']['x'],_0x27d279['pos']['y'],0x0,-(_0x27d279['pos']['y']+_0x27d279['size']['y']-_0x11e2bb['pos']['y']),_0x27d279['size']['x'],_0x27d279['size']['y']),_0x27d279['pos']['y']=_0x2d0564['pos']['y'],0x0<_0x27d279['bounciness']&&_0x27d279['vel']['y']>_0x27d279['minBounceVelocity']?_0x27d279['vel']['y']*=-_0x27d279['bounciness']:(_0x27d279['standing']=!0x0,_0x27d279['vel']['y']=0x0)):(_0x2d0564=(_0x27d279['vel']['y']-_0x11e2bb['vel']['y'])/0x2,_0x27d279['vel']['y']=-_0x2d0564,_0x11e2bb['vel']['y']=_0x2d0564,_0x526506=_0x11e2bb['vel']['x']*ig['system']['tick'],_0x2d0564=ig['game']['collisionMap']['trace'](_0x27d279['pos']['x'],_0x27d279['pos']['y'],_0x526506,-_0x5a2542/0x2,_0x27d279['size']['x'],_0x27d279['size']['y']),_0x27d279['pos']['y']=_0x2d0564['pos']['y'],_0x27d279=ig['game']['collisionMap']['trace'](_0x11e2bb['pos']['x'],_0x11e2bb['pos']['y'],0x0,_0x5a2542/0x2,_0x11e2bb['size']['x'],_0x11e2bb['size']['y']),_0x11e2bb['pos']['y']=_0x27d279['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x4076f6,_0x2d34a9){
this['tilesize']=_0x4076f6;
this['data']=_0x2d34a9;
this['height']=_0x2d34a9['length'];
this['width']=_0x2d34a9[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x169bae,_0x11d90a){
var _0x32668e=Math['floor'](_0x169bae/this['tilesize']),_0x3dbe4c=Math['floor'](_0x11d90a/this['tilesize']);
return 0x0<=_0x32668e&&_0x32668e<this['width']&&0x0<=_0x3dbe4c&&_0x3dbe4c<this['height']?this['data'][_0x3dbe4c][_0x32668e]:0x0;

},'setTile':function(_0x5fb975,_0x1ab2c6,_0x351359){
_0x5fb975=Math['floor'](_0x5fb975/this['tilesize']);
_0x1ab2c6=Math['floor'](_0x1ab2c6/this['tilesize']);
0x0<=_0x5fb975&&_0x5fb975<this['width']&&0x0<=_0x1ab2c6&&_0x1ab2c6<this['height']&&(this['data'][_0x1ab2c6][_0x5fb975]=_0x351359);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x259920,_0x53a84b,_0xd1f37b){
this['parent'](_0x259920,_0x53a84b);
this['tiledef']=_0xd1f37b||ig['CollisionMap']['defaultTileDef'];
for(var _0xe4a88c in this['tiledef'])_0xe4a88c|0x0>this['lastSlope']&&(this['lastSlope']=_0xe4a88c|0x0);

},'trace':function(_0x4dacf8,_0x1972ca,_0x5f39bc,_0x5c2ab4,_0x5ac101,_0x1549ee){
var _0x5a4355={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4dacf8,'y':_0x1972ca
},'tile':{
'x':0x0,'y':0x0
}
},_0x2499fc=Math['ceil'](Math['max'](Math['abs'](_0x5f39bc),Math['abs'](_0x5c2ab4))/this['tilesize']);
if(0x1<_0x2499fc)for(var _0x5242f4=_0x5f39bc/_0x2499fc,_0x3edb9d=_0x5c2ab4/_0x2499fc,_0x2b1beb=0x0;
_0x2b1beb<_0x2499fc&&(_0x5242f4||_0x3edb9d)&&!(this['_traceStep'](_0x5a4355,_0x4dacf8,_0x1972ca,_0x5242f4,_0x3edb9d,_0x5ac101,_0x1549ee,_0x5f39bc,_0x5c2ab4,_0x2b1beb),_0x4dacf8=_0x5a4355['pos']['x'],_0x1972ca=_0x5a4355['pos']['y'],_0x5a4355['collision']['x']&&(_0x5f39bc=_0x5242f4=0x0),_0x5a4355['collision']['y']&&(_0x5c2ab4=_0x3edb9d=0x0),_0x5a4355['collision']['slope']);
_0x2b1beb++);
else this['_traceStep'](_0x5a4355,_0x4dacf8,_0x1972ca,_0x5f39bc,_0x5c2ab4,_0x5ac101,_0x1549ee,_0x5f39bc,_0x5c2ab4,0x0);
return _0x5a4355;

},'_traceStep':function(_0x8e949b,_0x5f135a,_0x4a0688,_0x1b983e,_0x3bc489,_0x7b4e12,_0x47c4ea,_0x12d983,_0x7675a0,_0x482641){
_0x8e949b['pos']['x']+=_0x1b983e;
_0x8e949b['pos']['y']+=_0x3bc489;
var _0xf65be6=0x0;
if(_0x1b983e){
var _0x1c178b=0x0<_0x1b983e?_0x7b4e12:0x0,_0x2d0ba9=0x0>_0x1b983e?this['tilesize']:0x0,_0xf65be6=Math['max'](Math['floor'](_0x4a0688/this['tilesize']),0x0),_0x5f49e3=Math['min'](Math['ceil']((_0x4a0688+_0x47c4ea)/this['tilesize']),this['height']);
_0x1b983e=Math['floor']((_0x8e949b['pos']['x']+_0x1c178b)/this['tilesize']);
var _0x12a85c=Math['floor']((_0x5f135a+_0x1c178b)/this['tilesize']);
if(0x0<_0x482641||_0x1b983e==_0x12a85c||0x0>_0x12a85c||_0x12a85c>=this['width'])_0x12a85c=-0x1;
if(0x0<=_0x1b983e&&_0x1b983e<this['width'])for(var _0x3c69ae=_0xf65be6;
_0x3c69ae<_0x5f49e3&&!(-0x1!=_0x12a85c&&(_0xf65be6=this['data'][_0x3c69ae][_0x12a85c],0x1<_0xf65be6&&_0xf65be6<=this['lastSlope']&&this['_checkTileDef'](_0x8e949b,_0xf65be6,_0x5f135a,_0x4a0688,_0x12d983,_0x7675a0,_0x7b4e12,_0x47c4ea,_0x12a85c,_0x3c69ae)));
_0x3c69ae++)if(_0xf65be6=this['data'][_0x3c69ae][_0x1b983e],0x1==_0xf65be6||_0xf65be6>this['lastSlope']||0x1<_0xf65be6&&this['_checkTileDef'](_0x8e949b,_0xf65be6,_0x5f135a,_0x4a0688,_0x12d983,_0x7675a0,_0x7b4e12,_0x47c4ea,_0x1b983e,_0x3c69ae)){
if(0x1<_0xf65be6&&_0xf65be6<=this['lastSlope']&&_0x8e949b['collision']['slope'])break;
_0x8e949b['collision']['x']=!0x0;
_0x8e949b['tile']['x']=_0xf65be6;
_0x5f135a=_0x8e949b['pos']['x']=_0x1b983e*this['tilesize']-_0x1c178b+_0x2d0ba9;
_0x12d983=0x0;
break;

}
}if(_0x3bc489){
_0x1c178b=0x0<_0x3bc489?_0x47c4ea:0x0;
_0x3bc489=0x0>_0x3bc489?this['tilesize']:0x0;
_0xf65be6=Math['max'](Math['floor'](_0x8e949b['pos']['x']/this['tilesize']),0x0);
_0x2d0ba9=Math['min'](Math['ceil']((_0x8e949b['pos']['x']+_0x7b4e12)/this['tilesize']),this['width']);
_0x3c69ae=Math['floor']((_0x8e949b['pos']['y']+_0x1c178b)/this['tilesize']);
_0x5f49e3=Math['floor']((_0x4a0688+_0x1c178b)/this['tilesize']);
if(0x0<_0x482641||_0x3c69ae==_0x5f49e3||0x0>_0x5f49e3||_0x5f49e3>=this['height'])_0x5f49e3=-0x1;
if(0x0<=_0x3c69ae&&_0x3c69ae<this['height'])for(_0x1b983e=_0xf65be6;
_0x1b983e<_0x2d0ba9&&!(-0x1!=_0x5f49e3&&(_0xf65be6=this['data'][_0x5f49e3][_0x1b983e],0x1<_0xf65be6&&_0xf65be6<=this['lastSlope']&&this['_checkTileDef'](_0x8e949b,_0xf65be6,_0x5f135a,_0x4a0688,_0x12d983,_0x7675a0,_0x7b4e12,_0x47c4ea,_0x1b983e,_0x5f49e3)));
_0x1b983e++)if(_0xf65be6=this['data'][_0x3c69ae][_0x1b983e],0x1==_0xf65be6||_0xf65be6>this['lastSlope']||0x1<_0xf65be6&&this['_checkTileDef'](_0x8e949b,_0xf65be6,_0x5f135a,_0x4a0688,_0x12d983,_0x7675a0,_0x7b4e12,_0x47c4ea,_0x1b983e,_0x3c69ae)){
if(0x1<_0xf65be6&&_0xf65be6<=this['lastSlope']&&_0x8e949b['collision']['slope'])break;
_0x8e949b['collision']['y']=!0x0;
_0x8e949b['tile']['y']=_0xf65be6;
_0x8e949b['pos']['y']=_0x3c69ae*this['tilesize']-_0x1c178b+_0x3bc489;
break;

}
}
},'_checkTileDef':function(_0x9ca403,_0x574896,_0x28e403,_0x20e22a,_0x273b0b,_0x567263,_0x16b612,_0x24b133,_0x4466bc,_0x477b0b){
var _0x178d0b=this['tiledef'][_0x574896];
if(!_0x178d0b)return!0x1;
_0x574896=(_0x178d0b[0x2]-_0x178d0b[0x0])*this['tilesize'];
var _0xd132d5=(_0x178d0b[0x3]-_0x178d0b[0x1])*this['tilesize'],_0xcac80=_0x178d0b[0x4];
_0x16b612=_0x28e403+_0x273b0b+(0x0>_0xd132d5?_0x16b612:0x0)-(_0x4466bc+_0x178d0b[0x0])*this['tilesize'];
_0x24b133=_0x20e22a+_0x567263+(0x0<_0x574896?_0x24b133:0x0)-(_0x477b0b+_0x178d0b[0x1])*this['tilesize'];
if(0x0<_0x574896*_0x24b133-_0xd132d5*_0x16b612){
if(0x0>_0x273b0b*-_0xd132d5+_0x567263*_0x574896)return _0xcac80;
_0x4466bc=Math['sqrt'](_0x574896*_0x574896+_0xd132d5*_0xd132d5);
_0x477b0b=_0xd132d5/_0x4466bc;
_0x4466bc=-_0x574896/_0x4466bc;
var _0x11bc35=_0x16b612*_0x477b0b+_0x24b133*_0x4466bc,_0x178d0b=_0x477b0b*_0x11bc35,_0x11bc35=_0x4466bc*_0x11bc35;
if(_0x178d0b*_0x178d0b+_0x11bc35*_0x11bc35>=_0x273b0b*_0x273b0b+_0x567263*_0x567263)return _0xcac80||0.5>_0x574896*(_0x24b133-_0x567263)-_0xd132d5*(_0x16b612-_0x273b0b);
_0x9ca403['pos']['x']=_0x28e403+_0x273b0b-_0x178d0b;
_0x9ca403['pos']['y']=_0x20e22a+_0x567263-_0x11bc35;
_0x9ca403['collision']['slope']={
'x':_0x574896,'y':_0xd132d5,'nx':_0x477b0b,'ny':_0x4466bc
};
return!0x0;

}return!0x1;

}
});
var _0x237832=0x1/0x3,_0x5ddc5f=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5ddc5f,!0x0],6:[0x0,_0x5ddc5f,0x1,_0x237832,!0x0],7:[0x0,_0x237832,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5ddc5f,0x1,0x1,0x0,!0x0],43:[_0x237832,0x1,_0x5ddc5f,0x0,!0x0],54:[0x0,0x1,_0x237832,0x0,!0x0],27:[0x0,0x0,0x1,_0x237832,!0x0],28:[0x0,_0x237832,0x1,_0x5ddc5f,!0x0],29:[0x0,_0x5ddc5f,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x237832,0x1,!0x0],44:[_0x237832,0x0,_0x5ddc5f,0x1,!0x0],55:[_0x5ddc5f,0x0,0x1,0x1,!0x0],16:[0x1,_0x237832,0x0,0x0,!0x0],17:[0x1,_0x5ddc5f,0x0,_0x237832,!0x0],18:[0x1,0x1,0x0,_0x5ddc5f,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x237832,0x1,0x0,0x0,!0x0],41:[_0x5ddc5f,0x1,_0x237832,0x0,!0x0],52:[0x1,0x1,_0x5ddc5f,0x0,!0x0],38:[0x1,_0x5ddc5f,0x0,0x1,!0x0],39:[0x1,_0x237832,0x0,_0x5ddc5f,!0x0],40:[0x1,0x0,0x0,_0x237832,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5ddc5f,0x1,!0x0],42:[_0x5ddc5f,0x0,_0x237832,0x1,!0x0],53:[_0x237832,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x3ef7f0,_0x40c95a,_0x441c02,_0x2bcd92){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x3ef7f0+_0x441c02,'y':_0x40c95a+_0x2bcd92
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

},'init':function(_0x347e54,_0x12e521,_0x5042c1){
this['parent'](_0x347e54,_0x12e521);
this['setTileset'](_0x5042c1);

},'setTileset':function(_0x282472){
this['tilesetName']=_0x282472 instanceof ig['Image']?_0x282472['path']:_0x282472;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x4e8466,_0x386e7f){
this['scroll']['x']=_0x4e8466/this['distance'];
this['scroll']['y']=_0x386e7f/this['distance'];

},'preRenderMapToChunks':function(){
var _0x24bd01=this['width']*this['tilesize']*ig['system']['scale'],_0x48f988=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x24bd01,_0x48f988),this['chunkSize']);
var _0x37efe9=Math['ceil'](_0x24bd01/this['chunkSize']),_0x56f0ba=Math['ceil'](_0x48f988/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x418508=0x0;
_0x418508<_0x56f0ba;
_0x418508++){
this['preRenderedChunks'][_0x418508]=[];
for(var _0x4a6839=0x0;
_0x4a6839<_0x37efe9;
_0x4a6839++)this['preRenderedChunks'][_0x418508][_0x4a6839]=this['preRenderChunk'](_0x4a6839,_0x418508,_0x4a6839==_0x37efe9-0x1?_0x24bd01-_0x4a6839*this['chunkSize']:this['chunkSize'],_0x418508==_0x56f0ba-0x1?_0x48f988-_0x418508*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x1934ee,_0x56cd9c,_0xf57808,_0x5f0015){
var _0x49bfb2=_0xf57808/this['tilesize']/ ig['system']['scale']+0x1,_0x294839=_0x5f0015/this['tilesize']/ ig['system']['scale']+0x1,_0x5f2727=_0x1934ee*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x53d914=_0x56cd9c*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x1934ee=Math['floor'](_0x1934ee*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x56cd9c=Math['floor'](_0x56cd9c*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x58be3a=ig['$new']('canvas');
_0x58be3a['width']=_0xf57808;
_0x58be3a['height']=_0x5f0015;
_0x58be3a['retinaResolutionEnabled']=!0x1;
_0x5f0015=_0x58be3a['getContext']('2d');
ig['System']['scaleMode'](_0x58be3a,_0x5f0015);
_0xf57808=ig['system']['context'];
ig['system']['context']=_0x5f0015;
for(_0x5f0015=0x0;
_0x5f0015<_0x49bfb2;
_0x5f0015++)for(var _0x461609=0x0;
_0x461609<_0x294839;
_0x461609++)if(_0x5f0015+_0x1934ee<this['width']&&_0x461609+_0x56cd9c<this['height']){
var _0x5a8eae=this['data'][_0x461609+_0x56cd9c][_0x5f0015+_0x1934ee];
_0x5a8eae&&this['tiles']['drawTile'](_0x5f0015*this['tilesize']-_0x5f2727,_0x461609*this['tilesize']-_0x53d914,_0x5a8eae-0x1,this['tilesize']);

}ig['system']['context']=_0xf57808;
return _0x58be3a;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5a9200=ig['system']['getDrawPos'](this['scroll']['x']),_0x49db5d=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x1297a3=this['width']*this['tilesize']*ig['system']['scale'],_0x5a9200=(_0x5a9200%_0x1297a3+_0x1297a3)%_0x1297a3,_0x1297a3=this['height']*this['tilesize']*ig['system']['scale'],_0x49db5d=(_0x49db5d%_0x1297a3+_0x1297a3)%_0x1297a3;
var _0x1297a3=Math['max'](Math['floor'](_0x5a9200/this['chunkSize']),0x0),_0x452ad=Math['max'](Math['floor'](_0x49db5d/this['chunkSize']),0x0),_0x57f3db=Math['ceil']((_0x5a9200+ig['system']['realWidth'])/this['chunkSize']),_0x498640=Math['ceil']((_0x49db5d+ig['system']['realHeight'])/this['chunkSize']),_0x1db182=this['preRenderedChunks'][0x0]['length'],_0x1ab59f=this['preRenderedChunks']['length'];
this['repeat']||(_0x57f3db=Math['min'](_0x57f3db,_0x1db182),_0x498640=Math['min'](_0x498640,_0x1ab59f));
for(var _0x51cfbb=0x0;
_0x452ad<_0x498640;
_0x452ad++){
for(var _0x2ff692=0x0,_0x29d1ec=_0x1297a3;
_0x29d1ec<_0x57f3db;
_0x29d1ec++){
var _0x128c39=this['preRenderedChunks'][_0x452ad%_0x1ab59f][_0x29d1ec%_0x1db182],_0x5bd71b=-_0x5a9200+_0x29d1ec*this['chunkSize']-_0x2ff692,_0x152e69=-_0x49db5d+_0x452ad*this['chunkSize']-_0x51cfbb;
ig['system']['context']['drawImage'](_0x128c39,_0x5bd71b,_0x152e69);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x5bd71b,_0x152e69,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x128c39['width']<this['chunkSize']&&_0x5bd71b+_0x128c39['width']<ig['system']['realWidth']&&(_0x2ff692+=this['chunkSize']-_0x128c39['width'],_0x57f3db++);

}this['repeat']&&_0x128c39['height']<this['chunkSize']&&_0x152e69+_0x128c39['height']<ig['system']['realHeight']&&(_0x51cfbb+=this['chunkSize']-_0x128c39['height'],_0x498640++);

}
},'drawTiled':function(){
for(var _0x57493c=0x0,_0x2b03c0=null,_0x6453c2=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x546581=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2ea2ac=this['scroll']['x']%this['tilesize'],_0x4c83ba=this['scroll']['y']%this['tilesize'],_0x5d7edd=-_0x2ea2ac-this['tilesize'],_0x2ea2ac=ig['system']['width']+this['tilesize']-_0x2ea2ac,_0x4d1e89=ig['system']['height']+this['tilesize']-_0x4c83ba,_0x35b7ab=-0x1,_0x4c83ba=-_0x4c83ba-this['tilesize'];
_0x4c83ba<_0x4d1e89;
_0x35b7ab++,_0x4c83ba+=this['tilesize']){
var _0x2ba909=_0x35b7ab+_0x546581;
if(_0x2ba909>=this['height']||0x0>_0x2ba909){
if(!this['repeat'])continue;
_0x2ba909=(_0x2ba909%this['height']+this['height'])%this['height'];

}for(var _0x50934c=-0x1,_0x3606c2=_0x5d7edd;
_0x3606c2<_0x2ea2ac;
_0x50934c++,_0x3606c2+=this['tilesize']){
_0x57493c=_0x50934c+_0x6453c2;
if(_0x57493c>=this['width']||0x0>_0x57493c){
if(!this['repeat'])continue;
_0x57493c=(_0x57493c%this['width']+this['width'])%this['width'];

}if(_0x57493c=this['data'][_0x2ba909][_0x57493c])(_0x2b03c0=this['anims'][_0x57493c-0x1])?_0x2b03c0['draw'](_0x3606c2,_0x4c83ba):this['tiles']['drawTile'](_0x3606c2,_0x4c83ba,_0x57493c-0x1,this['tilesize']);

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

},'loadLevel':function(_0x19617b){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x4495be=0x0;
_0x4495be<_0x19617b['entities']['length'];
_0x4495be++){
var _0x46ab39=_0x19617b['entities'][_0x4495be];
this['spawnEntity'](_0x46ab39['type'],_0x46ab39['x'],_0x46ab39['y'],_0x46ab39['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x4495be=0x0;
_0x4495be<_0x19617b['layer']['length'];
_0x4495be++)if(_0x46ab39=_0x19617b['layer'][_0x4495be],'collision'==_0x46ab39['name'])this['collisionMap']=new ig['CollisionMap'](_0x46ab39['tilesize'],_0x46ab39['data']);
else{
var _0x27d55a=new ig['BackgroundMap'](_0x46ab39['tilesize'],_0x46ab39['data'],_0x46ab39['tilesetName']);
_0x27d55a['anims']=this['backgroundAnims'][_0x46ab39['tilesetName']]||{

};
_0x27d55a['repeat']=_0x46ab39['repeat'];
_0x27d55a['distance']=_0x46ab39['distance'];
_0x27d55a['foreground']=!!_0x46ab39['foreground'];
_0x27d55a['preRender']=!!_0x46ab39['preRender'];
_0x27d55a['name']=_0x46ab39['name'];
this['backgroundMaps']['push'](_0x27d55a);

}for(_0x4495be=0x0;
_0x4495be<this['entities']['length'];
_0x4495be++)this['entities'][_0x4495be]['ready']();

},'loadLevelDeferred':function(_0x575fcd){
this['_levelToLoad']=_0x575fcd;

},'getMapByName':function(_0x2a5adf){
if('collision'==_0x2a5adf)return this['collisionMap'];
for(var _0x13bfd0=0x0;
_0x13bfd0<this['backgroundMaps']['length'];
_0x13bfd0++)if(this['backgroundMaps'][_0x13bfd0]['name']==_0x2a5adf)return this['backgroundMaps'][_0x13bfd0];
return null;

},'getEntityByName':function(_0x48a4aa){
return this['namedEntities'][_0x48a4aa];

},'getEntitiesByType':function(_0x4ae01b){
_0x4ae01b='string'===typeof _0x4ae01b?ig['global'][_0x4ae01b]:_0x4ae01b;
for(var _0x4d5958=[],_0x15ac42=0x0;
_0x15ac42<this['entities']['length'];
_0x15ac42++){
var _0x579be3=this['entities'][_0x15ac42];
_0x579be3 instanceof _0x4ae01b&&!_0x579be3['_killed']&&_0x4d5958['push'](_0x579be3);

}return _0x4d5958;

},'spawnEntity':function(_0x3ab497,_0x1cd55d,_0x3e624c,_0x195383){
var _0x107ddd='string'===typeof _0x3ab497?ig['global'][_0x3ab497]:_0x3ab497;
if(!_0x107ddd)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3ab497;
_0x3ab497=new _0x107ddd(_0x1cd55d,_0x3e624c,_0x195383||{

});
this['entities']['push'](_0x3ab497);
_0x3ab497['name']&&(this['namedEntities'][_0x3ab497['name']]=_0x3ab497);
return _0x3ab497;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x59b12e){
_0x59b12e['name']&&delete this['namedEntities'][_0x59b12e['name']];
_0x59b12e['_killed']=!0x0;
_0x59b12e['type']=ig['Entity']['TYPE']['NONE'];
_0x59b12e['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x59b12e['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x59b12e);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x6d070e=0x0;
_0x6d070e<this['_deferredKill']['length'];
_0x6d070e++)this['_deferredKill'][_0x6d070e]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x6d070e]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x3afbd3 in this['backgroundAnims']){
var _0x6d070e=this['backgroundAnims'][_0x3afbd3],_0x50f782;
for(_0x50f782 in _0x6d070e)_0x6d070e[_0x50f782]['update']();

}
},'updateEntities':function(){
for(var _0x3afbfa=0x0;
_0x3afbfa<this['entities']['length'];
_0x3afbfa++){
var _0x21b407=this['entities'][_0x3afbfa];
_0x21b407['_killed']||_0x21b407['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x231b2e;
for(_0x231b2e=0x0;
_0x231b2e<this['backgroundMaps']['length'];
_0x231b2e++){
var _0x544e96=this['backgroundMaps'][_0x231b2e];
if(_0x544e96['foreground'])break;
_0x544e96['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x544e96['draw']();

}this['drawEntities']();
for(_0x231b2e;
_0x231b2e<this['backgroundMaps']['length'];
_0x231b2e++)_0x544e96=this['backgroundMaps'][_0x231b2e],_0x544e96['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x544e96['draw']();

},'drawEntities':function(){
for(var _0x5056da=0x0;
_0x5056da<this['entities']['length'];
_0x5056da++)this['entities'][_0x5056da]['draw']();

},'checkEntities':function(){
for(var _0x1a7034={

},_0x36f6ba=0x0;
_0x36f6ba<this['entities']['length'];
_0x36f6ba++){
var _0x5041a0=this['entities'][_0x36f6ba];
if(!(_0x5041a0['type']==ig['Entity']['TYPE']['NONE']&&_0x5041a0['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5041a0['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x1659bd={

},_0x383ecb=Math['floor'](_0x5041a0['pos']['y']/this['cellSize']),_0x51e6ba=Math['floor']((_0x5041a0['pos']['x']+_0x5041a0['size']['x'])/this['cellSize'])+0x1,_0x37e032=Math['floor']((_0x5041a0['pos']['y']+_0x5041a0['size']['y'])/this['cellSize'])+0x1,_0x51cf08=Math['floor'](_0x5041a0['pos']['x']/this['cellSize']);
_0x51cf08<_0x51e6ba;
_0x51cf08++)for(var _0x2ed5f=_0x383ecb;
_0x2ed5f<_0x37e032;
_0x2ed5f++)if(_0x1a7034[_0x51cf08])if(_0x1a7034[_0x51cf08][_0x2ed5f]){
for(var _0x593228=_0x1a7034[_0x51cf08][_0x2ed5f],_0xb63bb5=0x0;
_0xb63bb5<_0x593228['length'];
_0xb63bb5++)_0x5041a0['touches'](_0x593228[_0xb63bb5])&&!_0x1659bd[_0x593228[_0xb63bb5]['id']]&&(_0x1659bd[_0x593228[_0xb63bb5]['id']]=!0x0,ig['Entity']['checkPair'](_0x5041a0,_0x593228[_0xb63bb5]));
_0x593228['push'](_0x5041a0);

}else _0x1a7034[_0x51cf08][_0x2ed5f]=[_0x5041a0];
else _0x1a7034[_0x51cf08]={

},_0x1a7034[_0x51cf08][_0x2ed5f]=[_0x5041a0];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x1ae88c,_0x50556b){
return _0x1ae88c['zIndex']-_0x50556b['zIndex'];

},'POS_X':function(_0x7304ca,_0x406bed){
return _0x7304ca['pos']['x']+_0x7304ca['size']['x']-(_0x406bed['pos']['x']+_0x406bed['size']['x']);

},'POS_Y':function(_0x1dcc13,_0x1ed6ad){
return _0x1dcc13['pos']['y']+_0x1dcc13['size']['y']-(_0x1ed6ad['pos']['y']+_0x1ed6ad['size']['y']);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.webkit-image-smoothing-patch')['defines'](function(){
ig['System']&&(ig['System']['SCALE']={
'CRISP':function(_0x48111d,_0x5f167b){
_0x5f167b['imageSmoothingEnabled']=_0x5f167b['msImageSmoothingEnabled']=_0x5f167b['mozImageSmoothingEnabled']=_0x5f167b['oImageSmoothingEnabled']=!0x1;
_0x48111d['style']['imageRendering']='-moz-crisp-edges';
_0x48111d['style']['imageRendering']='-o-crisp-edges';
_0x48111d['style']['imageRendering']='-webkit-optimize-contrast';
_0x48111d['style']['imageRendering']='crisp-edges';
_0x48111d['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3b2b76,_0x515a45){
_0x515a45['imageSmoothingEnabled']=_0x515a45['msImageSmoothingEnabled']=_0x515a45['mozImageSmoothingEnabled']=_0x515a45['oImageSmoothingEnabled']=!0x0;
_0x3b2b76['style']['imageRendering']='';
_0x3b2b76['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x357bd5=!0x1;
try{
_0x357bd5=window['self']!==window['top'],!0x1===_0x357bd5&&(_0x357bd5=0x0<window['frames']['length']);

}catch(_0xb5517b){
_0x357bd5=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x3442af){
var _0x140a97=_0x3442af['target']['tagName'];
if(!('INPUT'==_0x140a97||'TEXTAREA'==_0x140a97))if(_0x140a97='keydown'==_0x3442af['type']?_0x3442af['keyCode']:0x2==_0x3442af['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x357bd5&&0x0>_0x140a97&&window['focus'](),('touchstart'==_0x3442af['type']||'mousedown'==_0x3442af['type'])&&this['mousemove'](_0x3442af),_0x140a97=this['bindings'][_0x140a97])this['actions'][_0x140a97]=!0x0,this['locks'][_0x140a97]||(this['presses'][_0x140a97]=!0x0,this['locks'][_0x140a97]=!0x0),_0x3442af['stopPropagation'](),_0x3442af['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x19032c){
var _0xc20cb2=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x59331c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x59331c=ig['system']['canvas']['getBoundingClientRect']());
_0x19032c=_0x19032c['touches']?_0x19032c['touches'][0x0]:_0x19032c;
this['mouse']['x']=(_0x19032c['clientX']-_0x59331c['left'])/_0xc20cb2;
this['mouse']['y']=(_0x19032c['clientY']-_0x59331c['top'])/_0xc20cb2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'montserrat','source':'media/fonts/montserrat'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5b9042=document['createElement']('style');
_0x5b9042['type']='text/css';
for(var _0x4c1c90='',_0xf71fa9=0x0;
_0xf71fa9<this['fonts']['length'];
_0xf71fa9++)var _0x27b8e6=this['fonts'][_0xf71fa9],_0x4c1c90=_0x4c1c90+('@font-face\x20{
font-family:\x20\x27'+_0x27b8e6['name']+'\x27;
src:\x20url(\x27'+_0x27b8e6['source']+'.eot\x27);
src:\x20url(\x27'+_0x27b8e6['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x27b8e6['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x27b8e6['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x27b8e6['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x27b8e6['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5b9042['appendChild'](document['createTextNode'](_0x4c1c90));
document['head']['appendChild'](_0x5b9042);

}
},'isValid':function(){
for(var _0x7ca50d=0x0;
_0x7ca50d<this['fonts']['length'];
_0x7ca50d++)if(!this['_isValidName'](this['fonts'][_0x7ca50d]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x38e868){
return-0x1==_0x38e868['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0xcd390d,_0x5af905){
this['onload']=_0xcd390d;
this['onerror']=_0x5af905;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x41d1e2=[],_0x4f5df4=0x0;
_0x4f5df4<this['fontInfo']['fonts']['length'];
_0x4f5df4++){
var _0x4c6c7a=new FontFaceObserver(this['fontInfo']['fonts'][_0x4f5df4]['name']);
_0x41d1e2['push'](_0x4c6c7a['load']());

}Promise['all'](_0x41d1e2)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2aea10,_0x5cf15b,_0x36e060,_0x12ec34){
if(this['JQUERYAVAILABLE'])_0x2aea10['on'](_0x5cf15b,_0x36e060);
else _0x2aea10['addEventListener'](_0x5cf15b,_0x36e060,_0x12ec34);

},'create':function(_0x584d28){
return this['JQUERYAVAILABLE']?$('<'+_0x584d28+'>'):ig['$new'](_0x584d28);

},'getElementByClass':function(_0x55a35a){
return this['JQUERYAVAILABLE']?$('.'+_0x55a35a):document['getElementsByClassName'](_0x55a35a);

},'getElementById':function(_0x2b806d){
return this['JQUERYAVAILABLE']?0x0<$(_0x2b806d)['length']?$(_0x2b806d):null:ig['$'](_0x2b806d);

},'appendChild':function(_0x5e0660,_0x5f31da){
this['JQUERYAVAILABLE']?_0x5e0660['append'](_0x5f31da):_0x5e0660['appendChild'](_0x5f31da);

},'appendToBody':function(_0x3b573a){
this['JQUERYAVAILABLE']?$('body')['append'](_0x3b573a):document['body']['appendChild'](_0x3b573a);

},'resize':function(_0x4aeee1,_0x3bde47,_0x25b12e){
if(this['JQUERYAVAILABLE'])_0x4aeee1['width'](_0x3bde47['toFixed'](0x2)),_0x4aeee1['height'](_0x25b12e['toFixed'](0x2));
else{
var _0x2bd888=_0x4aeee1['style']['visibility'];
_0x3bde47='width:'+_0x3bde47['toFixed'](0x2)+'px;
\x20height:'+_0x25b12e['toFixed'](0x2)+'px;
';
this['attr'](_0x4aeee1,'style',_0x3bde47);
_0x4aeee1['style']['visibility']=_0x2bd888;

}
},'resizeOffsetLeft':function(_0x2e2306,_0x16f3d6,_0x3d845e,_0x5e932d){
if(this['JQUERYAVAILABLE'])_0x2e2306['width'](_0x16f3d6['toFixed'](0x2)),_0x2e2306['height'](_0x3d845e['toFixed'](0x2)),_0x2e2306['css']('left',_0x5e932d);
else{
var _0x2debae=_0x2e2306['style']['visibility'];
_0x16f3d6='width:'+_0x16f3d6['toFixed'](0x2)+'px;
\x20height:'+_0x3d845e['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5e932d['toFixed'](0x2)+'px;
';
this['attr'](_0x2e2306,'style',_0x16f3d6);
_0x2e2306['style']['visibility']=_0x2debae;

}
},'resizeOffset':function(_0x365806,_0x5bcb9d,_0x433bde,_0xc3682e,_0x2134a2){
if(this['JQUERYAVAILABLE'])_0x365806['width'](_0x5bcb9d['toFixed'](0x2)),_0x365806['height'](_0x433bde['toFixed'](0x2)),_0x365806['css']('left',_0xc3682e),_0x365806['css']('top',_0x2134a2);
else{
var _0x52764e=_0x365806['style']['visibility'];
_0x5bcb9d='width:'+_0x5bcb9d['toFixed'](0x2)+'px;
\x20height:'+_0x433bde['toFixed'](0x2)+'px;
\x20left:\x20'+_0xc3682e['toFixed'](0x2)+'px;
\x20top:\x20'+_0x2134a2['toFixed'](0x2)+'px;
';
this['attr'](_0x365806,'style',_0x5bcb9d);
_0x365806['style']['visibility']=_0x52764e;

}
},'css':function(_0x24de46,_0x270678){
if(this['JQUERYAVAILABLE'])_0x24de46['css'](_0x270678);
else{
var _0x209fd1='',_0x579347;
for(_0x579347 in _0x270678)_0x209fd1+=_0x579347+':'+_0x270678[_0x579347]+';
';
this['attr'](_0x24de46,'style',_0x209fd1);

}
},'getOffsets':function(_0x401ce1){
return this['JQUERYAVAILABLE']?(_0x401ce1=_0x401ce1['offset'](),{
'left':_0x401ce1['left'],'top':_0x401ce1['top']
}):{
'left':_0x401ce1['offsetLeft'],'top':_0x401ce1['offsetTop']
};

},'attr':function(_0x25e7a6,_0x4cbe58,_0x231dcb){
if('undefined'===typeof _0x231dcb)return this['JQUERYAVAILABLE']?_0x25e7a6['attr'](_0x4cbe58):_0x25e7a6['getAttribute'](_0x4cbe58);
this['JQUERYAVAILABLE']?_0x25e7a6['attr'](_0x4cbe58,_0x231dcb):_0x25e7a6['setAttribute'](_0x4cbe58,_0x231dcb);

},'show':function(_0x1984de){
_0x1984de&&'undefined'!==typeof _0x1984de&&(this['JQUERYAVAILABLE']?(_0x1984de['show'](),_0x1984de['css']('visibility','visible')):_0x1984de&&(_0x1984de['style']?_0x1984de['style']['visibility']='visible':_0x1984de[0x0]&&(_0x1984de[0x0]['style']['visibility']='visible')));

},'hide':function(_0x541740){
_0x541740&&'undefined'!==typeof _0x541740&&(this['JQUERYAVAILABLE']?(_0x541740['hide'](),_0x541740['css']('visibility','hidden')):_0x541740&&(_0x541740['style']?_0x541740['style']['visibility']='hidden':_0x541740[0x0]&&(_0x541740[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x585e79){
for(var _0x20ef7f=window['location']['search']['substring'](0x1)['split']('&'),_0x262f7d=0x0;
_0x262f7d<_0x20ef7f['length'];
_0x262f7d++){
var _0x20899c=_0x20ef7f[_0x262f7d]['split']('=');
if(decodeURIComponent(_0x20899c[0x0])==_0x585e79)return decodeURIComponent(_0x20899c[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x394a23=this['getQueryVariable']('device');
if(_0x394a23)switch(_0x394a23){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x25c0b0=this['getQueryVariable']('force-rotate');
if(_0x25c0b0)switch(_0x25c0b0){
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
Vector2=function(_0xe1d207,_0x14bd33){
this['x']=_0xe1d207||0x0;
this['y']=_0x14bd33||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0xec9d15){
typeof _0xec9d15===this['valType']&&(this['y']=_0xec9d15);
return this['y'];

},'col':function(_0x5fc940){
typeof _0x5fc940===this['valType']&&(this['x']=_0x5fc940);
return this['x'];

},'add':function(_0x2e6c5e){
_0x2e6c5e instanceof Vector2?(this['x']+=_0x2e6c5e['x'],this['y']+=_0x2e6c5e['y']):(this['x']+=_0x2e6c5e,this['y']+=_0x2e6c5e);
return this;

},'sub':function(_0x12d2a9){
_0x12d2a9 instanceof Vector2?(this['x']-=_0x12d2a9['x'],this['y']-=_0x12d2a9['y']):(this['x']-=_0x12d2a9,this['y']-=_0x12d2a9);
return this;

},'mul':function(_0x11fb03){
_0x11fb03 instanceof Vector2?(this['x']*=_0x11fb03['x'],this['y']*=_0x11fb03['y']):(this['x']*=_0x11fb03,this['y']*=_0x11fb03);
return this;

},'div':function(_0xc2aed4){
_0xc2aed4 instanceof Vector2?(0x0!=_0xc2aed4['x']&&(this['x']/=_0xc2aed4['x']),0x0!=_0xc2aed4['y']&&(this['y']/=_0xc2aed4['y'])):0x0!=_0xc2aed4&&(this['x']/=_0xc2aed4,this['y']/=_0xc2aed4);
return this;

},'equals':function(_0x176218){
return this['x']==_0x176218['x']&&this['y']==_0x176218['y'];

},'dot':function(_0x35e9da){
return this['x']*_0x35e9da['x']+this['y']*_0x35e9da['y'];

},'cross':function(_0x284b2d){
return this['x']*_0x284b2d['y']-this['y']*_0x284b2d['x'];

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

},'angleTo':function(_0x1a6ad9){
return Math['acos'](this['dot'](_0x1a6ad9)/(this['length']()*_0x1a6ad9['length']()));

},'toArray':function(_0x4bcf2e){
return[this['x'],this['y']]['slice'](0x0,_0x4bcf2e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x236f2b,_0x50b985){
this['x']=_0x236f2b;
this['y']=_0x50b985;
return this;

},'unit':function(){
var _0x1e0dfc=this['length']();
if(0x0<_0x1e0dfc)return new Vector2(this['x']/_0x1e0dfc,this['y']/_0x1e0dfc);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x5c5845=this['x'];
this['x']=-this['y'];
this['y']=_0x5c5845;
return this;

},'turnLeft':function(){
var _0x1fa8e2=this['x'];
this['x']=this['y'];
this['y']=-_0x1fa8e2;
return this;

},'rotate':function(_0x5b1d33){
var _0x1c1f94=this['clone']();
this['x']=_0x1c1f94['x']*Math['cos'](_0x5b1d33)-_0x1c1f94['y']*Math['sin'](_0x5b1d33);
this['y']=_0x1c1f94['x']*Math['sin'](_0x5b1d33)+_0x1c1f94['y']*Math['cos'](_0x5b1d33);
return this;

}
};
Vector2['negative']=function(_0x15b30f){
return new Vector2(-_0x15b30f['x'],-_0x15b30f['y']);

};
Vector2['add']=function(_0x166dfd,_0x2921c6){
return _0x2921c6 instanceof Vector2?new Vector2(_0x166dfd['x']+_0x2921c6['x'],_0x166dfd['y']+_0x2921c6['y']):new Vector2(_0x166dfd['x']+v,_0x166dfd['y']+v);

};
Vector2['subtract']=function(_0x1c44dd,_0x4125df){
return _0x4125df instanceof Vector2?new Vector2(_0x1c44dd['x']-_0x4125df['x'],_0x1c44dd['y']-_0x4125df['y']):new Vector2(_0x1c44dd['x']-v,_0x1c44dd['y']-v);

};
Vector2['multiply']=function(_0x596f00,_0x158112){
return _0x158112 instanceof Vector2?new Vector2(_0x596f00['x']*_0x158112['x'],_0x596f00['y']*_0x158112['y']):new Vector2(_0x596f00['x']*v,_0x596f00['y']*v);

};
Vector2['divide']=function(_0x434f63,_0x2fc8b0){
return _0x2fc8b0 instanceof Vector2?new Vector2(_0x434f63['x']/_0x2fc8b0['x'],_0x434f63['y']/_0x2fc8b0['y']):new Vector2(_0x434f63['x']/v,_0x434f63['y']/v);

};
Vector2['equals']=function(_0x16fd5e,_0x490e41){
return _0x16fd5e['x']==_0x490e41['x']&&_0x16fd5e['y']==_0x490e41['y'];

};
Vector2['dot']=function(_0x906bbc,_0x1bd0a4){
return _0x906bbc['x']*_0x1bd0a4['x']+_0x906bbc['y']*_0x1bd0a4['y'];

};
Vector2['cross']=function(_0x3f06ee,_0x591b4f){
return _0x3f06ee['x']*_0x591b4f['y']-_0x3f06ee['y']*_0x591b4f['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x3c0,0x21c)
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
},'init':function(_0x3d4448){
this['domHandler']=_0x3d4448;
if('undefined'===typeof _0x3d4448)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x11a2da=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x11a2da['x'],this['mobile']['actualSize']['y']/_0x11a2da['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x5e32d4=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x5e32d4=_0x5e32d4['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x11a2da['x']*_0x5e32d4;
this['mobile']['actualSize']['y']=_0x11a2da['y']*_0x5e32d4;
this['scaleRatioMultiplier']['x']=_0x5e32d4;
this['scaleRatioMultiplier']['y']=_0x5e32d4;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x11a2da=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x11a2da['x'],this['desktop']['actualSize']['y']/_0x11a2da['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x5e32d4=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x5e32d4=_0x5e32d4['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x11a2da['x']*_0x5e32d4,this['desktop']['actualSize']['y']=_0x11a2da['y']*_0x5e32d4,this['scaleRatioMultiplier']['x']=_0x5e32d4,this['scaleRatioMultiplier']['y']=_0x5e32d4);

},'resizeLayers':function(){
for(var _0x545771=0x0;
_0x545771<this['coreDivsToResize']['length'];
_0x545771++){
var _0x165cf6=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x545771]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x5b5a66=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x39a021=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x5b5a66&&(_0x5b5a66=0x0);
0x0>_0x39a021&&(_0x39a021=0x0);
ig['domHandler']['resizeOffset'](_0x165cf6,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x5b5a66,_0x39a021);
var _0x575718=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x165cf6,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x575718=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x5b5a66=Math['min'](_0x575718['x'],_0x575718['y']),_0x575718=this['mobile']['actualResolution']['y']*_0x5b5a66,_0x480d8a=this['mobile']['actualResolution']['x']*_0x5b5a66,_0x5b5a66=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x575718/0x2),_0x39a021=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x480d8a/0x2);
0x0>_0x5b5a66&&(_0x5b5a66=0x0);
0x0>_0x39a021&&(_0x39a021=0x0);
ig['domHandler']['resizeOffset'](_0x165cf6,Math['floor'](_0x575718),Math['floor'](_0x480d8a),_0x5b5a66,_0x39a021);

}
}else ig['domHandler']['resize'](_0x165cf6,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x165cf6,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x5b5a66=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x39a021=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x5b5a66&&(_0x5b5a66=0x0),0x0>_0x39a021&&(_0x39a021=0x0),ig['domHandler']['resizeOffset'](_0x165cf6,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x5b5a66,_0x39a021));

}for(var _0x11d625 in this['adsToResize'])_0x545771=ig['domHandler']['getElementById']('#'+_0x11d625),_0x165cf6=ig['domHandler']['getElementById']('#'+_0x11d625+'-Box'),_0x575718=(window['innerWidth']-this['adsToResize'][_0x11d625]['box-width'])/0x2+'px',_0x5b5a66=(window['innerHeight']-this['adsToResize'][_0x11d625]['box-height'])/0x2+'px',_0x545771&&ig['domHandler']['css'](_0x545771,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x165cf6&&ig['domHandler']['css'](_0x165cf6,{
'left':_0x575718,'top':_0x5b5a66
});
_0x545771=ig['domHandler']['getElementById']('#canvas');
_0x165cf6=ig['domHandler']['getOffsets'](_0x545771);
_0x545771=_0x165cf6['left'];
_0x165cf6=_0x165cf6['top'];
_0x575718=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x11d625 in this['dynamicClickableEntityDivs']){
_0x5b5a66=ig['domHandler']['getElementById']('#'+_0x11d625);
if(ig['ua']['mobile']){
var _0x480d8a=this['dynamicClickableEntityDivs'][_0x11d625]['entity_pos_x'],_0x59c155=this['dynamicClickableEntityDivs'][_0x11d625]['entity_pos_y'],_0x57a4a1=this['dynamicClickableEntityDivs'][_0x11d625]['width'],_0x39a021=this['dynamicClickableEntityDivs'][_0x11d625]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x480d8a=Math['floor'](_0x545771+_0x480d8a*this['scaleRatioMultiplier']['x'])+'px',_0x59c155=Math['floor'](_0x165cf6+_0x59c155*this['scaleRatioMultiplier']['y'])+'px',_0x57a4a1=Math['floor'](_0x57a4a1*this['scaleRatioMultiplier']['x'])+'px',_0x39a021=Math['floor'](_0x39a021*this['scaleRatioMultiplier']['y'])+'px'):(_0x480d8a=Math['floor'](_0x480d8a*this['sizeRatio']['x'])+'px',_0x59c155=Math['floor'](_0x59c155*this['sizeRatio']['y'])+'px',_0x57a4a1=Math['floor'](_0x57a4a1*this['sizeRatio']['x'])+'px',_0x39a021=Math['floor'](_0x39a021*this['sizeRatio']['y'])+'px');

}else _0x480d8a=this['dynamicClickableEntityDivs'][_0x11d625]['entity_pos_x'],_0x59c155=this['dynamicClickableEntityDivs'][_0x11d625]['entity_pos_y'],_0x57a4a1=this['dynamicClickableEntityDivs'][_0x11d625]['width'],_0x39a021=this['dynamicClickableEntityDivs'][_0x11d625]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x480d8a=Math['floor'](_0x480d8a*this['sizeRatio']['x'])+'px',_0x59c155=Math['floor'](_0x59c155*this['sizeRatio']['y'])+'px',_0x57a4a1=Math['floor'](_0x57a4a1*this['sizeRatio']['x'])+'px',_0x39a021=Math['floor'](_0x39a021*this['sizeRatio']['y'])+'px'):(_0x480d8a=Math['floor'](_0x545771+_0x480d8a*this['scaleRatioMultiplier']['x'])+'px',_0x59c155=Math['floor'](_0x165cf6+_0x59c155*this['scaleRatioMultiplier']['y'])+'px',_0x57a4a1=Math['floor'](_0x57a4a1*this['scaleRatioMultiplier']['x'])+'px',_0x39a021=Math['floor'](_0x39a021*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x5b5a66,{
'float':'left','position':'absolute','left':_0x480d8a,'top':_0x59c155,'width':_0x57a4a1,'height':_0x39a021,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x11d625]['font-size']&&ig['domHandler']['css'](_0x5b5a66,{
'font-size':this['dynamicClickableEntityDivs'][_0x11d625]['font-size']*_0x575718+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x1d9c7a=!0x1,_0x1d9c7a=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x13c0bb=this['domHandler']['getElementById']('#orientate'),_0x46a22e=this['domHandler']['getElementById']('#game');
_0x1d9c7a?(this['domHandler']['show'](_0x13c0bb),this['domHandler']['hide'](_0x46a22e),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x46a22e),this['domHandler']['hide'](_0x13c0bb),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x406df8 in this['adsToResize']){
var _0x4b1bf4=ig['domHandler']['getElementById']('#'+_0x406df8),_0x521821=ig['domHandler']['getElementById']('#'+_0x406df8+'-Box'),_0x4a0403=(window['innerWidth']-this['adsToResize'][_0x406df8]['box-width'])/0x2+'px',_0x1ccf2a=(window['innerHeight']-this['adsToResize'][_0x406df8]['box-height'])/0x2+'px';
_0x4b1bf4&&ig['domHandler']['css'](_0x4b1bf4,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x521821&&ig['domHandler']['css'](_0x521821,{
'left':_0x4a0403,'top':_0x1ccf2a
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x386d02){
_0x386d02['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x5279c6){
_0x5279c6['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x715b64){
_0x715b64['preventDefault']();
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
document['ontouchmove']=function(_0x7ea093){
window['scrollTo'](0x0,0x1);
_0x7ea093['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x3167f5=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x6e01a8='ontouchstart'in document['documentElement'];
if(_0x3167f5&&_0x6e01a8){
var _0x2207db=_0x3167f5=!0x1,_0xfbf770=0x0,_0x3b8605=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x3167f5=!0x0);

}catch(_0x275d88){

}try{
if(_0x3167f5)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x54c119){

}_0x3167f5=document['head']||document['body'];
_0x6e01a8=document['createElement']('style');
_0x6e01a8['type']='text/css';
_0x6e01a8['styleSheet']?_0x6e01a8['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x6e01a8['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x3167f5['appendChild'](_0x6e01a8);
try{
addEventListener('test',null,{
get 'passive'(){
_0x2207db=!0x0;

}
});

}catch(_0x14dced){

}document['addEventListener']('touchstart',function(_0x90fb33){
0x1===_0x90fb33['touches']['length']&&(_0xfbf770=_0x90fb33['touches'][0x0]['clientY'],_0x3b8605=0x0===window['pageYOffset']);

},!!_0x2207db&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x5cfeda){
var _0x293281;
if(_0x293281=_0x3b8605){
_0x3b8605=!0x1;
_0x293281=_0x5cfeda['touches'][0x0]['clientY'];
var _0x393e41=_0x293281-_0xfbf770;
_0x293281=(_0xfbf770=_0x293281,0x0<_0x393e41);

}if(_0x293281)return _0x5cfeda['preventDefault']();

},!!_0x2207db&&{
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
},'run':function(_0x19d70f,_0x4531e7){
if(this['apiAvailable'][_0x19d70f])this['apiAvailable'][_0x19d70f](_0x4531e7);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x502ffb){
this['debug']&&console['log']('play\x20sound\x20',_0x502ffb);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x504439){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x504439?this['stayMuteFlag']=!0x0:_0x504439&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x9de081){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x9de081?this['stayMuteFlag']=!0x1:_0x9de081&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x1d3a5a,_0x222fff){
this['parent'](_0x1d3a5a,_0x222fff);
for(var _0x32af25 in _0x1d3a5a)this['soundList'][_0x32af25]=_0x32af25,ig['music']['add'](_0x1d3a5a[_0x32af25]['path']+'.*',_0x32af25);
_0x222fff&&_0x222fff['loop']&&(ig['music']['loop']=_0x222fff['loop']);

},'play':function(_0xa8330a){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0xa8330a?ig['music']['play'](_0xa8330a):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0xbc901f){
console['log']('impactmusic:',_0xbc901f);
ig['music']['volume']=0x0>_0xbc901f?0x0:isNaN(_0xbc901f)?0x1:0x1<_0xbc901f?0x1:_0xbc901f;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x3de2eb){
this['parent'](_0x3de2eb);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x1541c0){
this['parent'](_0x1541c0);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x151a10,_0x370b54){
this['parent'](_0x151a10,_0x370b54);
for(var _0x2511fc in _0x151a10){
var _0x225ac3=new ig['Sound'](_0x151a10[_0x2511fc]['path']+'.*');
this['soundList'][_0x2511fc]=_0x225ac3;

}
},'play':function(_0x2cc3dc){
this['stayMuteFlag']||('object'===typeof _0x2cc3dc?(console['log'](_0x2cc3dc+'\x20exists'),_0x2cc3dc['play']()):'string'===typeof _0x2cc3dc&&this['soundList'][_0x2cc3dc]['play']());

},'stop':function(_0x1c3caf){
this['parent'](_0x1c3caf);
_0x1c3caf['stop']();

},'volume':function(_0xe1dd56){
ig['soundManager']['volume']=0x0>_0xe1dd56?0x0:isNaN(_0xe1dd56)?0x1:0x1<_0xe1dd56?0x1:_0xe1dd56;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x1e27d3){
this['parent'](_0x1e27d3);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x15d563){
this['parent'](_0x15d563);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x425a65,_0xab346f){
this['parent'](_0x425a65,_0xab346f);
for(var _0x2ad0ae in _0x425a65){
var _0x1450b3=_0x425a65[_0x2ad0ae]['path'],_0x1450b3=new Howl({
'src':[_0x1450b3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1450b3+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x2ad0ae]=_0x1450b3;

}
},'play':function(_0x574f72){
this['stayMuteFlag']||('object'===typeof _0x574f72?_0x574f72['play']():'string'===typeof _0x574f72&&this['soundList'][_0x574f72]['play']());

},'stop':function(_0x9253b8){
this['parent'](_0x9253b8);
'object'===typeof _0x9253b8?_0x9253b8['stop']():'string'===typeof _0x9253b8&&this['soundList'][_0x9253b8]['stop']();

},'volume':function(_0x4a13c7){
for(var _0x4ccf56 in this['soundList']){
if(0x0>_0x4a13c7){
this['soundList'][_0x4ccf56]['volume'](0x0);
break;

}isNaN(_0x4a13c7)?this['soundList'][_0x4ccf56]['volume'](0x1):0x1<_0x4a13c7?this['soundList'][_0x4ccf56]['volume'](0x1):this['soundList'][_0x4ccf56]['volume'](_0x4a13c7);

}
},'getVolume':function(){
for(var _0x4965fd in this['soundList'])return this['soundList'][_0x4965fd]['volume']();

},'mute':function(_0x5da3df){
this['parent'](_0x5da3df);
Howler['mute'](!0x0);

},'unmute':function(_0x54913e){
this['parent'](_0x54913e);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x28aad1,_0xb3499e){
this['parent'](_0x28aad1,_0xb3499e);
for(var _0x507dbb in _0x28aad1){
var _0x2ff846=_0x28aad1[_0x507dbb]['path'],_0x2ff846=new Howl({
'src':[_0x2ff846+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2ff846+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x507dbb]=_0x2ff846;

}
},'play':function(_0x25949d){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x25949d)this['bgmPlaying']=!0x0,_0x25949d['play']();
else if('string'===typeof _0x25949d)this['bgmPlaying']=!0x0,this['soundList'][_0x25949d]['play']();
else for(var _0x16d529 in this['soundList']){
this['soundList'][_0x16d529]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x2ffb76){
this['parent'](_0x2ffb76);
if(this['bgmPlaying']){
for(var _0x37bb86 in this['soundList'])this['soundList'][_0x37bb86]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x31c11b){
console['log']('howler',_0x31c11b);
for(var _0x3c17d6 in this['soundList']){
if(0x0>_0x31c11b){
this['soundList'][_0x3c17d6]['volume'](0x0);
break;

}isNaN(_0x31c11b)?this['soundList'][_0x3c17d6]['volume'](0x1):0x1<_0x31c11b?this['soundList'][_0x3c17d6]['volume'](0x1):this['soundList'][_0x3c17d6]['volume'](_0x31c11b);

}
},'getVolume':function(){
for(var _0x258dc2 in this['soundList'])return this['soundList'][_0x258dc2]['volume']();

},'mute':function(_0x5f43d9){
this['parent'](_0x5f43d9);
Howler['mute'](!0x0);

},'unmute':function(_0x734d5){
this['parent'](_0x734d5);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x20cbc4,_0x2ef240){
this['parent'](_0x20cbc4,_0x2ef240);
for(var _0x3937b3 in _0x20cbc4){
this['soundList'][_0x3937b3]=_0x3937b3;
var _0x4759d8=_0x20cbc4[_0x3937b3]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x4759d8+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x4759d8+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x20cbc4[_0x3937b3]['startMp3'],'end':_0x20cbc4[_0x3937b3]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x43cc59){
console['log']('jukebox:',_0x43cc59);
0x0>=_0x43cc59?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x43cc59)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x43cc59?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x43cc59);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x963235){
this['parent'](_0x963235);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4123fc){
this['parent'](_0x4123fc);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1238f7){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x40e416){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1e5957){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1238f7));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1238f7,this['initWebAudio'](_0x1238f7));

},'initWebAudio':function(_0x307528){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x3d8615='start',_0x44fc12='stop',_0x246dd3=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x246dd3['start']&&(_0x3d8615='noteOn');
this['webaudio']['compatibility']['start']=_0x3d8615;
'function'!==typeof _0x246dd3['stop']&&(_0x44fc12='noteOff');
this['webaudio']['compatibility']['stop']=_0x44fc12;
for(var _0x1aa799 in _0x307528){
this['soundList'][_0x1aa799]=_0x1aa799;
var _0x44fc12=_0x307528[_0x1aa799]['path'],_0x3d8615=_0x44fc12+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x704d51=_0x44fc12+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x704d51=_0x3d8615):(_0x44fc12=navigator['userAgent']['toLowerCase'](),-0x1!=_0x44fc12['indexOf']('safari')&&-0x1>=_0x44fc12['indexOf']('chrome')&&(_0x704d51=_0x3d8615),_0x44fc12['indexOf']('win64')&&(_0x704d51=_0x3d8615));
var _0x1c31ea=new XMLHttpRequest();
_0x1c31ea['open']('GET',_0x704d51,!0x0);
_0x1c31ea['responseType']='arraybuffer';
_0x1c31ea['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x1c31ea['response'],function(_0x15deae){
this['webaudio']['buffer']=_0x15deae;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x704d51+'\x22.');

});

}['bind'](this);
_0x1c31ea['send']();
if(0x4==_0x1c31ea['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x12e732){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x307528));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x5c5948=function(){
var _0xc0ea5=webaudio['context'],_0x4e6086=_0xc0ea5['createBuffer'](0x1,0x1,0x5622),_0x4ebcba=_0xc0ea5['createBufferSource']();
_0x4ebcba['buffer']=_0x4e6086;
_0x4ebcba['connect'](_0xc0ea5['destination']);
'undefined'===typeof _0x4ebcba['start']?_0x4ebcba['noteOn'](0x0):_0x4ebcba['start'](0x0);
setTimeout(function(){
(_0x4ebcba['playbackState']===_0x4ebcba['PLAYING_STATE']||_0x4ebcba['playbackState']===_0x4ebcba['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x5c5948,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x5c5948,!0x1);

}
},'initHTML5Audio':function(_0x182259){
if(this['useHTML5Audio']&&this['audio']){
var _0x466f75=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x466f75['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x466f75['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x466f75['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x466f75['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x466f75['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x466f75['canPlayType']('audio/x-m4a;
')||_0x466f75['canPlayType']('audio/m4a;
')||_0x466f75['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x466f75['canPlayType']('audio/x-mp4;
')||_0x466f75['canPlayType']('audio/mp4;
')||_0x466f75['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x466f75['canPlayType']('audio/webm;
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
for(var _0x5a8cde in _0x182259){
this['soundList'][_0x5a8cde]=_0x5a8cde;
var _0x205fc2=_0x182259[_0x5a8cde]['path'],_0x466f75=_0x205fc2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x205fc2=_0x205fc2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x30df9a=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x30df9a=_0x466f75:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x30df9a=_0x205fc2);
if(_0x30df9a){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x30df9a=_0x205fc2):(_0x182259=navigator['userAgent']['toLowerCase'](),-0x1!=_0x182259['indexOf']('safari')&&-0x1>=_0x182259['indexOf']('chrome')&&(_0x30df9a=_0x205fc2));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x30df9a;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x30df9a;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x50157b=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x50157b,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x50157b,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x34ee84,_0x5902c4){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x5902c4&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x1c59b0='start',_0x4789f4='stop',_0x38a87a=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x38a87a['start']&&(_0x1c59b0='noteOn');
this['webaudio']['compatibility']['start']=_0x1c59b0;
'function'!==typeof _0x38a87a['stop']&&(_0x4789f4='noteOff');
this['webaudio']['compatibility']['stop']=_0x4789f4;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x4ecea6){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x34ee84||isNaN(_0x34ee84))_0x34ee84=0x0,this['pausedTime']&&(_0x34ee84=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x34ee84,this['webaudio']['buffer']['duration']-_0x34ee84),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x34ee84));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x34ee84);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0xf35fc9=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x34ee84)&&(_0x34ee84=0x0,this['pausedTime']&&(_0x34ee84=this['pausedTime'])),_0x1c59b0=this['_duration']-_0x34ee84,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x1ded1b=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x1ded1b;

}this['play']();

}['bind'](this),0x3e8*_0x1c59b0+this['playDelay']),0x4===_0xf35fc9['readyState']||!_0xf35fc9['readyState']&&navigator['isCocoonJS'])_0xf35fc9['readyState']=0x4,_0xf35fc9['currentTime']=_0x34ee84,_0xf35fc9['muted']=this['muteFlag']||_0xf35fc9['muted'],_0xf35fc9['volume']=this['_volume'],setTimeout(function(){
_0xf35fc9['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1d34bf=function(){
typeof('function'==this['play'])&&(this['play'](),_0xf35fc9['removeEventListener']('canplaythrough',_0x1d34bf,!0x1));

}['bind'](this);
_0xf35fc9['addEventListener']('canplaythrough',_0x1d34bf,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x147923=this['audio'];
0x4==_0x147923['readyState']&&(this['pausedTime']=_0x147923['currentTime'],_0x147923['currentTime']=0x0,_0x147923['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x50fd43){
if(isNaN(_0x50fd43)||null==_0x50fd43)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x50fd43,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x51227e){
this['parent'](_0x51227e);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x30b2b7){
this['parent'](_0x30b2b7);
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
},'testSound':{
'path':'media/audio/game/test'
},'winSound':{
'path':'media/audio/game/win'
},'moveSound':{
'path':'media/audio/game/move'
},'move2Sound':{
'path':'media/audio/game/move2'
},'resetSound':{
'path':'media/audio/game/reset'
},'flagSound':{
'path':'media/audio/game/flag'
},'unflagSound':{
'path':'media/audio/game/unflag'
},'openSound':{
'path':'media/audio/game/open'
},'open2Sound':{
'path':'media/audio/game/open2'
},'open3Sound':{
'path':'media/audio/game/open3'
},'buttonSound':{
'path':'media/audio/game/button'
},'bombSound':{
'path':'media/audio/game/bomb'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':21.463,'startMp3':0x0,'endMp3':21.463
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
this['initWindowHandler']();
ig['ua']['mobile']?(this['initPowerButtonFix'](),this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));
this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x9377b9){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x9377b9);

},'muteBGM':function(_0x275321){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x275321);

},'unmuteSFX':function(_0x430743){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x430743);

},'unmuteBGM':function(_0x55dd5d){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x55dd5d);

},'muteAll':function(_0x2b063b){
this['muteSFX'](_0x2b063b);
this['muteBGM'](_0x2b063b);

},'unmuteAll':function(_0x1d6a71){
this['unmuteSFX'](_0x1d6a71);
this['unmuteBGM'](_0x1d6a71);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'initWindowHandler':function(){
'true'===ig['domHandler']['getQueryVariable']('webview')?($(window)['focus'](function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

}),$(window)['blur'](function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

})):(window['onfocus']=function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},window['onblur']=function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

});

},'initPowerButtonFix':function(){
var _0x417a45=this['getHiddenProp']();
_0x417a45&&(_0x417a45=_0x417a45['replace'](/[H|h]idden/,'')+'visibilitychange',document['addEventListener'](_0x417a45,this['visChange']));
window['addEventListener']('pagehide',function(){
ig['soundHandler']&&ig['soundHandler']['forceMuteAll']();

},!0x1);
window['addEventListener']('pageshow',function(){
ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},!0x1);

},'getHiddenProp':function(){
var _0x2e6b50=['webkit','moz','ms','o'];
if('hidden'in document)return'hidden';
for(var _0x32c449=0x0;
_0x32c449<_0x2e6b50['length'];
_0x32c449++)if(_0x2e6b50[_0x32c449]+'Hidden'in document)return _0x2e6b50[_0x32c449]+'Hidden';
return null;

},'isHidden':function(){
var _0x2f4061=this['getHiddenProp']();
return!_0x2f4061?!0x1:document[_0x2f4061];

},'visChange':function(){
ig['soundHandler']['isHidden']()?ig['soundHandler']&&ig['soundHandler']['forceMuteAll']():ig['soundHandler']&&ig['soundHandler']['forceUnMuteAll']();

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x4df331;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x5c09a6=this['bgmPlayer']['jukeboxPlayer'];
if(_0x5c09a6){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x4df331=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x5ddba7=0.1;
ig['ua']['mobile']&&(_0x5ddba7=0.115,ig['ua']['android']&&(_0x5ddba7=0.45,_0x4df331&&(_0x5ddba7=0.3)));
_0x5c09a6['settings']['spritemap']['music']&&(_0x4df331=_0x5c09a6['settings']['spritemap']['music']['end']-_0x5ddba7,_0x5c09a6['getCurrentTime']()>=_0x4df331&&(_0x4df331=_0x5c09a6['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x5c09a6['play'](_0x4df331,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5ddba7)):_0x5c09a6['setCurrentTime'](_0x4df331)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4df331=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x5ddba7=0.1,ig['ua']['mobile']&&(_0x5ddba7=0.115,ig['ua']['android']&&(_0x5ddba7=0.45,_0x4df331&&(_0x5ddba7=0.3))),_0x5c09a6=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x5c09a6=0.05),ig['music']['currentTrack']&&(_0x4df331=ig['music']['currentTrack']['duration']-_0x5ddba7,ig['music']['currentTrack']['currentTime']>=_0x4df331&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x5c09a6,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x5ddba7)):ig['music']['currentTrack']['currentTime']=_0x5c09a6)));

}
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

},'isSet':function(_0x3ae6d9){
return null!==this['get'](_0x3ae6d9);

},'initUnset':function(_0x388828,_0x1f2ee5){
null===this['get'](_0x388828)&&this['set'](_0x388828,_0x1f2ee5);

},'get':function(_0x5e66d4){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x5e66d4));

}catch(_0x356da7){
return window['localStorage']['getItem'](_0x5e66d4);

}
},'getInt':function(_0x41e85e){
return~~this['get'](_0x41e85e);

},'getFloat':function(_0x1ca87d){
return parseFloat(this['get'](_0x1ca87d));

},'getBool':function(_0x4952f6){
return!!this['get'](_0x4952f6);

},'key':function(_0x3b6723){
return this['isCapable']()?window['localStorage']['key'](_0x3b6723):null;

},'set':function(_0x396b6d,_0x456d9c){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x396b6d,JSON['stringify'](_0x456d9c));

}catch(_0x49b2f5){
console['log'](_0x49b2f5);

}
},'setHighest':function(_0x52deff,_0x38e544){
_0x38e544>this['getFloat'](_0x52deff)&&this['set'](_0x52deff,_0x38e544);

},'remove':function(_0x2399c4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2399c4);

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
for(var _0x45d692 in this['bindings']){
this[_0x45d692]=_0x45d692;
for(var _0x20d0f7=0x0;
_0x20d0f7<this['bindings'][_0x45d692]['length'];
_0x20d0f7++)ig['input']['bind'](this['bindings'][_0x45d692][_0x20d0f7],_0x45d692);

}
},'getPos':function(){
this['pos']['set'](ig['input']['mouse']['x']/ ig['sizeHandler']['sizeRatio']['x']/ ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['input']['mouse']['y']/ ig['sizeHandler']['sizeRatio']['y']/ ig['sizeHandler']['scaleRatioMultiplier']['y']);
return this['pos'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.keyboard')['defines'](function(){
Keyboard=ig['Class']['extend']({
'bindings':{
'jump':[ig['KEY']['W'],ig['KEY']['UP_ARROW']],'moveright':[ig['KEY']['D'],ig['KEY']['RIGHT_ARROW']],'moveleft':[ig['KEY']['A'],ig['KEY']['LEFT_ARROW']],'shoot':[ig['KEY']['S'],ig['KEY']['DOWN_ARROW'],ig['KEY']['SPACE']]
},'init':function(){
for(var _0x507723 in this['bindings']){
this[_0x507723]=_0x507723;
for(var _0x4b0135=0x0;
_0x4b0135<this['bindings'][_0x507723]['length'];
_0x4b0135++)ig['input']['bind'](this['bindings'][_0x507723][_0x4b0135],_0x507723);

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
var _0x2f6529=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x2f6529&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x2f6529;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x25fb2d){
return'object'==typeof _0x25fb2d?_0x25fb2d['pressed']:0x1==_0x25fb2d;

},'buttonDown':function(_0xef728e){
if(_0xef728e=this['bindings'][_0xef728e])this['states'][_0xef728e]=!0x0,this['downLocks'][_0xef728e]||(this['presses'][_0xef728e]=!0x0,this['downLocks'][_0xef728e]=!0x0);

},'buttonUp':function(_0x45dda7){
if((_0x45dda7=this['bindings'][_0x45dda7])&&this['downLocks'][_0x45dda7]&&!this['upLocks'][_0x45dda7])this['states'][_0x45dda7]=!0x1,this['releases'][_0x45dda7]=!0x0,this['upLocks'][_0x45dda7]=!0x0;

},'clearPressed':function(){
for(var _0xde43b6 in this['releases'])this['states'][_0xde43b6]=!0x1,this['downLocks'][_0xde43b6]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x2cd3ee,_0x46ea93){
this['bindings'][_0x2cd3ee]=_0x46ea93;

},'unbind':function(_0x51f90d){
this['releases'][this['bindings'][_0x51f90d]]=!0x0;
this['bindings'][_0x51f90d]=null;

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

},'state':function(_0x25df15){
return this['states'][_0x25df15];

},'pressed':function(_0x14af2e){
return this['presses'][_0x14af2e];

},'released':function(_0x357f67){
return this['releases'][_0x357f67];

},'clamp':function(_0x4bfcfe,_0x384aeb,_0x55ce06){
return _0x4bfcfe<_0x384aeb?_0x384aeb:_0x4bfcfe>_0x55ce06?_0x55ce06:_0x4bfcfe;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x865d59 in this['bindings']){
for(var _0x415b12=!0x1,_0x63a15e=0x0;
_0x63a15e<this['list']['length'];
_0x63a15e++){
var _0x2b7e69=this['list'][_0x63a15e];
if(_0x2b7e69&&_0x2b7e69['buttons']&&this['buttonPressed'](_0x2b7e69['buttons'][_0x865d59])){
_0x415b12=!0x0;
break;

}
}_0x415b12?this['buttonDown'](_0x865d59):this['buttonUp'](_0x865d59);

}for(_0x63a15e=0x0;
_0x63a15e<this['list']['length'];
_0x63a15e++)if((_0x2b7e69=this['list'][_0x63a15e])&&_0x2b7e69['axes']){
_0x865d59=_0x2b7e69['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x415b12=_0x2b7e69['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x5657c3=_0x2b7e69['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x2b7e69=_0x2b7e69['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x865d59)?0x0:_0x865d59;
this['leftStick']['y']+=isNaN(_0x415b12)?0x0:_0x415b12;
this['rightStick']['x']+=isNaN(_0x5657c3)?0x0:_0x5657c3;
this['rightStick']['y']+=isNaN(_0x2b7e69)?0x0:_0x2b7e69;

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
for(var _0x245c23 in this['bindings'])for(var _0x101eb2=0x0;
_0x101eb2<this['bindings'][_0x245c23]['length'];
_0x101eb2++)ig['gamepadInput']['bind'](this['bindings'][_0x245c23][_0x101eb2],_0x245c23);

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
for(var _0x569d2b=[],_0x5a554c=0x0;
_0x5a554c<ig['multitouchInput']['touches']['length'];
_0x5a554c++){
var _0x1cfb5e=ig['multitouchInput']['touches'][_0x5a554c];
_0x569d2b['push']({
'x':_0x1cfb5e['x'],'y':_0x1cfb5e['y']
});

}return _0x569d2b;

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

},'touchmove':function(_0x5d69fa){
if(ig['ua']['touchDevice']){
var _0x3bdd14=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x49e5f7=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x3bdd14=ig['system']['scale']*(_0x3bdd14/ ig['system']['realWidth']),_0x49e5f7=ig['system']['scale']*(_0x49e5f7/ ig['system']['realHeight']);
if(_0x5d69fa['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x5d69fa['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x57f122={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x57f122=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x597fff=0x0;
_0x597fff<_0x5d69fa['touches']['length'];
_0x597fff++){
var _0x585db4=_0x5d69fa['touches'][_0x597fff];
_0x585db4&&this['touches']['push']({
'x':(_0x585db4['clientX']-_0x57f122['left'])/_0x3bdd14,'y':(_0x585db4['clientY']-_0x57f122['top'])/_0x49e5f7
});

}
}else this['windowMove'](_0x5d69fa);

}
},'touchdown':function(_0x4e54e5){
var _0x140305=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4efb63=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x140305=ig['system']['scale']*(_0x140305/ ig['system']['realWidth']),_0x4efb63=ig['system']['scale']*(_0x4efb63/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x4e54e5);
else if(ig['ua']['touchDevice']&&_0x4e54e5['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x4e54e5['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2e1b88={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2e1b88=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e6811=0x0;
_0x3e6811<_0x4e54e5['touches']['length'];
_0x3e6811++){
var _0x108dfb=_0x4e54e5['touches'][_0x3e6811];
_0x108dfb&&this['touches']['push']({
'x':(_0x108dfb['clientX']-_0x2e1b88['left'])/_0x140305,'y':(_0x108dfb['clientY']-_0x2e1b88['top'])/_0x4efb63
});

}
}
},'touchup':function(_0x32809c){
var _0x361548=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x361548=ig['system']['scale']*(_0x361548/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x32809c);
else{
this['lastEventUp']=_0x32809c;
var _0x2c5d77={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2c5d77=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x32809c=(_0x32809c['changedTouches'][0x0]['clientX']-_0x2c5d77['left'])/_0x361548;
for(_0x361548=0x0;
_0x361548<this['touches']['length'];
_0x361548++)this['touches'][_0x361548]['x']>=_0x32809c-0x28&&this['touches'][_0x361548]['x']<=_0x32809c+0x28&&this['touches']['splice'](_0x361548,0x1);

}
}
},'windowKeyDown':function(_0x341ed7){
var _0x4f78e4=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4832e4=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4f78e4=ig['system']['scale']*(_0x4f78e4/ ig['system']['realWidth']),_0x4832e4=ig['system']['scale']*(_0x4832e4/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x3cefa0={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x3cefa0=ig['system']['canvas']['getBoundingClientRect']());
_0x341ed7=_0x341ed7['changedTouches']?_0x341ed7['changedTouches']:[_0x341ed7];
for(var _0x12b84f=0x0;
_0x12b84f<_0x341ed7['length'];
++_0x12b84f){
for(var _0x44a368=_0x341ed7[_0x12b84f],_0xecbb95='undefined'!=typeof _0x44a368['identifier']?_0x44a368['identifier']:'undefined'!=typeof _0x44a368['pointerId']?_0x44a368['pointerId']:0x1,_0x4e104e=(_0x44a368['clientX']-_0x3cefa0['left'])/_0x4f78e4,_0x44a368=(_0x44a368['clientY']-_0x3cefa0['top'])/_0x4832e4,_0x65e8bd=0x0;
_0x65e8bd<this['touches']['length'];
++_0x65e8bd)this['touches'][_0x65e8bd]['identifier']==_0xecbb95&&this['touches']['splice'](_0x65e8bd,0x1);
this['touches']['push']({
'x':_0x4e104e,'y':_0x44a368,'identifier':_0xecbb95
});

}for(_0x4f78e4=0x0;
_0x4f78e4<this['touches']['length'];
_0x4f78e4++);

}
},'windowKeyUp':function(_0x1b9447){
_0x1b9447='undefined'!=typeof _0x1b9447['identifier']?_0x1b9447['identifier']:'undefined'!=typeof _0x1b9447['pointerId']?_0x1b9447['pointerId']:0x1;
for(var _0x2dd098=0x0;
_0x2dd098<this['touches']['length'];
++_0x2dd098)this['touches'][_0x2dd098]['identifier']==_0x1b9447&&this['touches']['splice'](_0x2dd098,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();

},'windowMove':function(_0x1c92da){
var _0x381936=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x50b093=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x381936=ig['system']['scale']*(_0x381936/ ig['system']['realWidth']),_0x50b093=ig['system']['scale']*(_0x50b093/ ig['system']['realHeight']),_0x1c0e6f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1c0e6f=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x24a455='undefined'!=typeof _0x1c92da['identifier']?_0x1c92da['identifier']:'undefined'!=typeof _0x1c92da['pointerId']?_0x1c92da['pointerId']:0x1,_0x4e2adb=0x0;
_0x4e2adb<this['touches']['length'];
++_0x4e2adb)if(this['touches'][_0x4e2adb]['identifier']==_0x24a455){
var _0x1981e3=(_0x1c92da['clientY']-_0x1c0e6f['top'])/_0x50b093;
this['touches'][_0x4e2adb]['x']=(_0x1c92da['clientX']-_0x1c0e6f['left'])/_0x381936;
this['touches'][_0x4e2adb]['y']=_0x1981e3;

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

},'initUnset':function(_0x17050c,_0x42ddc3){
null===this['get'](_0x17050c)&&this['set'](_0x17050c,_0x42ddc3);

},'set':function(_0xec3642,_0x1d3f6c){
this['tempData'][_0xec3642]=JSON['stringify'](_0x1d3f6c);

},'setHighest':function(_0x29f5bc,_0x3c2567){
_0x3c2567>this['getFloat'](_0x29f5bc)&&this['set'](_0x29f5bc,_0x3c2567);

},'get':function(_0x5edd07){
return'undefined'==typeof this['tempData'][_0x5edd07]?null:JSON['parse'](this['tempData'][_0x5edd07]);

},'getInt':function(_0x3e3aa2){
return~~this['get'](_0x3e3aa2);

},'getFloat':function(_0x570059){
return parseFloat(this['get'](_0x570059));

},'getBool':function(_0x287b28){
return!!this['get'](_0x287b28);

},'isSet':function(_0xb7b8f){
return null!==this['get'](_0xb7b8f);

},'remove':function(_0x17b006){
delete this['tempData'][_0x17b006];

},'clear':function(){
this['tempData']={

};

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.io-manager')['requires']('plugins.io.storage','plugins.io.mouse','plugins.io.keyboard','plugins.io.gamepad','plugins.io.multitouch','plugins.io.multitouch-input','plugins.io.gamepad-input','plugins.io.fake-storage')['defines'](function(){
IoManager=ig['Class']['extend']({
'storage':null,'localStorageSupport':!0x1,'mouse':null,'keyboard':null,'multitouch':null,'gamepad':null,'init':function(){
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
window['localStorage']['setItem']('test','test'),this['storage']=new ig['Storage']();

}catch(_0x4693ad){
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

},'press':function(_0x191615){
return ig['input']['pressed'](_0x191615)||this['gamepad']&&this['gamepad']['press'](_0x191615)?!0x0:!0x1;

},'held':function(_0x5075f2){
return ig['input']['state'](_0x5075f2)||this['gamepad']&&this['gamepad']['state'](_0x5075f2)?!0x0:!0x1;

},'release':function(_0x807489){
return ig['input']['released'](_0x807489)||this['gamepad']&&this['gamepad']['released'](_0x807489)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x55f910,_0x11572b,_0x367cc5,_0x2b1c43,_0x33a176){
return _0x55f910['x']>_0x11572b+_0x2b1c43||_0x55f910['x']<_0x11572b||_0x55f910['y']>_0x367cc5+_0x33a176||_0x55f910['y']<_0x367cc5?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x14f5bd){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3e3417){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x3e3417);

},'storageGet':function(_0x202961){
return!this['localStorageSupport']?null:this['storage']['get'](_0x202961);

},'storageSet':function(_0x2df210,_0x51eb60){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x2df210,_0x51eb60);

},'assert':function(_0x4ef58e,_0x8bf92a,_0x19e3cb){
if(_0x8bf92a!==_0x19e3cb)throw'actualValue:'+_0x8bf92a+'\x20not\x20equal\x20to\x20testValue:'+_0x19e3cb+'\x20at\x20'+_0x4ef58e;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-Game';
ig['Game']['prototype']['version']='1.0';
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
var _0x52ce74=this['storage']['get'](this['storageName']);
if(null===_0x52ce74||'undefined'===typeof _0x52ce74)_0x52ce74=this['initData']();
for(var _0x16e25d in _0x52ce74)this['sessionData'][_0x16e25d]=_0x52ce74[_0x16e25d];
this['storage']['set'](this['storageName'],_0x52ce74);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x303356=this['storage']['get'](this['storageName']),_0x6e0209;
for(_0x6e0209 in _0x303356)_0x303356[_0x6e0209]=this['sessionData'][_0x6e0209];
this['storage']['set'](this['storageName'],_0x303356);

};
ig['Game']['prototype']['load']=function(_0x1caf46){
return this['storage']['get'](this['storageName'])[_0x1caf46];

};
ig['Game']['prototype']['save']=function(_0x2579e6,_0x467a12){
var _0x22ac6d=this['storage']['get'](this['storageName']);
_0x22ac6d[_0x2579e6]=_0x467a12;
this['storage']['set'](this['storageName'],_0x22ac6d);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.jpg'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.jpg'),'loadingBar':new ig['Image']('media/graphics/splash/loading/fill-bar.png'),'loadingBack':new ig['Image']('media/graphics/splash/loading/bar.png'),'init':function(_0x577699,_0x48dc14){
this['parent'](_0x577699,_0x48dc14);
this['setupCustomAnimation']();
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
if(ig['ua']['mobile']){
var _0x275c2a=ig['domHandler']['getElementById']('#play');
ig['domHandler']['show'](_0x275c2a);
ig['system']['setGame'](MyGame);

}else this['tapToStartDiv']();

},'tapToStartDiv':function(_0x5e99d4){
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

}catch(_0x2a4733){
console['log'](_0x2a4733);

}this['desktopCoverDIV']['addEventListener']('click',function(){
try{
'undefined'!==typeof ig['soundHandler']?('undefined'!==typeof ig['soundHandler']['bgmPlayer']?'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']&&'undefined'!==typeof ig['soundHandler']['bgmPlayer']['webaudio']['context']&&ig['soundHandler']['bgmPlayer']['webaudio']['context']['resume']():(ig['soundHandler']=null,ig['soundHandler']='undefined'!==typeof ig['soundList']?new ig['SoundHandler'](ig['soundList']):new ig['SoundHandler']()),'undefined'!==typeof ig['soundHandler']['sfxPlayer']?'function'===typeof ig['soundHandler']['sfxPlayer']['play']&&ig['soundHandler']['sfxPlayer']['play']('staticSound'):'undefined'!==typeof ig['soundHandler']['staticSound']?'function'===typeof ig['soundHandler']['staticSound']['play']&&ig['soundHandler']['staticSound']['play']():'function'===typeof ig['soundHandler']['playSound']&&ig['soundHandler']['playSound']('staticSound')):'undefined'!==typeof Howl?(ig['global']['staticSound']=new Howl({
'src':['media/audio/play/static.ogg','media/audio/play/static.mp3']
}),ig['global']['staticSound']['play']()):'undefined'!==typeof createjs&&'undefined'!==typeof createjs['Sound']&&'function'===typeof createjs['Sound']['play']&&createjs['Sound']['play']('opening');

}catch(_0x43c567){
console['log'](_0x43c567);

}this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x5e99d4&&_0x5e99d4();
ig['system']['setGame'](MyGame);

});

}
},'setupCustomAnimation':function(){

},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x129a6d=ig['system']['scale'],_0x5b9b1f,_0x1ea340,_0x260d9f,_0x5a3e52;
ig['ua']['mobile']?(_0x5b9b1f=0xc9,_0x1ea340=0x13,_0x260d9f=0.5*ig['system']['width']-_0x5b9b1f/0x2,_0x5a3e52=0.7*ig['system']['height'],this['splashMobile']['draw'](0x0,0x0)):(_0x5b9b1f=0xc9,_0x1ea340=0x13,_0x260d9f=0.5*ig['system']['width']-_0x5b9b1f/0x2,_0x5a3e52=0.7*ig['system']['height'],this['splashDesktop']['draw'](0x0,0x0));
this['loadingBack']['draw'](_0x260d9f*_0x129a6d,_0x5a3e52*_0x129a6d,[0x0],[0x0],_0x5b9b1f*_0x129a6d,[_0x1ea340*_0x129a6d]);
this['loadingBar']['draw'](_0x260d9f*_0x129a6d,_0x5a3e52*_0x129a6d,[0x0],[0x0],[_0x5b9b1f*_0x129a6d*this['_drawStatus']],[_0x1ea340*_0x129a6d]);
ig['system']['context']['font']='20px\x20font';
ig['system']['context']['fillText']('.',-0x2710,-0x2710);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1231be){
for(var _0x2b0c38=0x0;
_0x2b0c38<this['length'];
++_0x2b0c38)if(this[_0x2b0c38]===_0x1231be)return _0x2b0c38;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x29faf1=[],_0x5dfc85=0x0;
_0x5dfc85<this['tweens']['length'];
_0x5dfc85++)this['tweens'][_0x5dfc85]['update'](),this['tweens'][_0x5dfc85]['complete']||_0x29faf1['push'](this['tweens'][_0x5dfc85]);
this['tweens']=_0x29faf1;

}
};
ig['Entity']['prototype']['tween']=function(_0x33de91,_0x1580b6,_0x295b00){
_0x33de91=new ig['Tween'](this,_0x33de91,_0x1580b6,_0x295b00);
this['tweens']['push'](_0x33de91);
return _0x33de91;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x22d61d=0x0;
_0x22d61d<this['tweens']['length'];
_0x22d61d++)this['tweens'][_0x22d61d]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x34935d=0x0;
_0x34935d<this['tweens']['length'];
_0x34935d++)this['tweens'][_0x34935d]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x235eb5){
for(var _0x4a6f63=0x0;
_0x4a6f63<this['tweens']['length'];
_0x4a6f63++)this['tweens'][_0x4a6f63]['stop'](_0x235eb5);

};
ig['Tween']=function(_0x258b81,_0x2bb278,_0xb43642,_0x401567){
var _0x13194d={

},_0x5f4ef4={

},_0x1d3b2f={

},_0x171b8b=0x0,_0x3bd06b=!0x1,_0x7612f7=!0x1,_0x3348cc=!0x1;
this['duration']=_0xb43642;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x401567);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x12601f){
_0x3348cc=_0x12601f;

};
this['initEnd']=function(_0x15ebc0,_0x3384bd,_0x1a72c4){
if('object'!==typeof _0x3384bd[_0x15ebc0])_0x1a72c4[_0x15ebc0]=_0x3384bd[_0x15ebc0];
else for(subprop in _0x3384bd[_0x15ebc0])_0x1a72c4[_0x15ebc0]||(_0x1a72c4[_0x15ebc0]={

}),this['initEnd'](subprop,_0x3384bd[_0x15ebc0],_0x1a72c4[_0x15ebc0]);

};
this['initStart']=function(_0x28fb2d,_0x1ddb1f,_0x1b338b,_0xe53afd){
if('object'!==typeof _0x1b338b[_0x28fb2d])'undefined'!==typeof _0x1ddb1f[_0x28fb2d]&&(_0xe53afd[_0x28fb2d]=_0x1b338b[_0x28fb2d]);
else for(subprop in _0x1b338b[_0x28fb2d])_0xe53afd[_0x28fb2d]||(_0xe53afd[_0x28fb2d]={

}),'undefined'!==typeof _0x1ddb1f[_0x28fb2d]&&this['initStart'](subprop,_0x1ddb1f[_0x28fb2d],_0x1b338b[_0x28fb2d],_0xe53afd[_0x28fb2d]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x171b8b=0x0;
-0x1==_0x258b81['tweens']['indexOf'](this)&&_0x258b81['tweens']['push'](this);
_0x7612f7=!0x0;
_0x3bd06b=new ig['Timer']();
for(var _0x49cf30 in _0x2bb278)this['initEnd'](_0x49cf30,_0x2bb278,_0x5f4ef4);
for(_0x49cf30 in _0x5f4ef4)this['initStart'](_0x49cf30,_0x5f4ef4,_0x258b81,_0x13194d),this['initDelta'](_0x49cf30,_0x1d3b2f,_0x258b81,_0x5f4ef4);

};
this['initDelta']=function(_0x3328c3,_0xa2d9fd,_0x471095,_0x53d532){
if('object'!==typeof _0x53d532[_0x3328c3])_0xa2d9fd[_0x3328c3]=_0x53d532[_0x3328c3]-_0x471095[_0x3328c3];
else for(subprop in _0x53d532[_0x3328c3])_0xa2d9fd[_0x3328c3]||(_0xa2d9fd[_0x3328c3]={

}),this['initDelta'](subprop,_0xa2d9fd[_0x3328c3],_0x471095[_0x3328c3],_0x53d532[_0x3328c3]);

};
this['propUpdate']=function(_0x6cc835,_0x56348f,_0x164b8f,_0x1266b7,_0x4c2728){
if('object'!==typeof _0x164b8f[_0x6cc835])_0x56348f[_0x6cc835]='undefined'!=typeof _0x164b8f[_0x6cc835]?_0x164b8f[_0x6cc835]+_0x1266b7[_0x6cc835]*_0x4c2728:_0x56348f[_0x6cc835];
else for(subprop in _0x164b8f[_0x6cc835])this['propUpdate'](subprop,_0x56348f[_0x6cc835],_0x164b8f[_0x6cc835],_0x1266b7[_0x6cc835],_0x4c2728);

};
this['propSet']=function(_0x486a5e,_0x54a4f0,_0x6c6fbb){
if('object'!==typeof _0x54a4f0[_0x486a5e])_0x6c6fbb[_0x486a5e]=_0x54a4f0[_0x486a5e];
else for(subprop in _0x54a4f0[_0x486a5e])_0x6c6fbb[_0x486a5e]||(_0x6c6fbb[_0x486a5e]={

}),this['propSet'](subprop,_0x54a4f0[_0x486a5e],_0x6c6fbb[_0x486a5e]);

};
this['update']=function(){
if(!_0x7612f7)return!0x1;
if(this['delay']){
if(_0x3bd06b['delta']()<this['delay'])return;
this['delay']=0x0;
_0x3bd06b['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x482724=(_0x3bd06b['delta']()+_0x171b8b)/this['duration'],_0x482724=0x1<_0x482724?0x1:_0x482724,_0x22e0fe=this['easing'](_0x482724);
for(property in _0x1d3b2f)this['propUpdate'](property,_0x258b81,_0x13194d,_0x1d3b2f,_0x22e0fe);
if(0x1<=_0x482724){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x3348cc&&_0x3348cc['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x13194d)this['propSet'](property,_0x13194d,_0x258b81);
_0x171b8b=0x0;
_0x3bd06b['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x482724={

};
_0x22e0fe={

};
ig['merge'](_0x482724,_0x5f4ef4);
ig['merge'](_0x22e0fe,_0x13194d);
ig['merge'](_0x13194d,_0x482724);
ig['merge'](_0x5f4ef4,_0x22e0fe);
for(property in _0x5f4ef4)this['initDelta'](property,_0x1d3b2f,_0x258b81,_0x5f4ef4);
_0x171b8b=0x0;
_0x3bd06b['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x3bd06b&&_0x3bd06b['delta']&&(_0x171b8b+=_0x3bd06b['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x3bd06b&&_0x3bd06b['reset']&&_0x3bd06b['reset']();

};
this['stop']=function(_0x37cf26){
_0x37cf26&&(this['loop']=this['complete']=this['paused']=!0x1,_0x171b8b+=_0xb43642,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0xb4d5d6){
return _0xb4d5d6;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x47087b){
return _0x47087b*_0x47087b;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x5a4d30){
return-_0x5a4d30*(_0x5a4d30-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x5aa594){
return 0x1>(_0x5aa594*=0x2)?0.5*_0x5aa594*_0x5aa594:-0.5*(--_0x5aa594*(_0x5aa594-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x367162){
return _0x367162*_0x367162*_0x367162;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x13a39){
return--_0x13a39*_0x13a39*_0x13a39+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3d451a){
return 0x1>(_0x3d451a*=0x2)?0.5*_0x3d451a*_0x3d451a*_0x3d451a:0.5*((_0x3d451a-=0x2)*_0x3d451a*_0x3d451a+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x84c06){
return _0x84c06*_0x84c06*_0x84c06*_0x84c06;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x20f008){
return-(--_0x20f008*_0x20f008*_0x20f008*_0x20f008-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x1f0cb7){
return 0x1>(_0x1f0cb7*=0x2)?0.5*_0x1f0cb7*_0x1f0cb7*_0x1f0cb7*_0x1f0cb7:-0.5*((_0x1f0cb7-=0x2)*_0x1f0cb7*_0x1f0cb7*_0x1f0cb7-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x5c5157){
return _0x5c5157*_0x5c5157*_0x5c5157*_0x5c5157*_0x5c5157;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x58a100){
return(_0x58a100-=0x1)*_0x58a100*_0x58a100*_0x58a100*_0x58a100+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x309316){
return 0x1>(_0x309316*=0x2)?0.5*_0x309316*_0x309316*_0x309316*_0x309316*_0x309316:0.5*((_0x309316-=0x2)*_0x309316*_0x309316*_0x309316*_0x309316+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x36ee76){
return-Math['cos'](_0x36ee76*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x13e601){
return Math['sin'](_0x13e601*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x45d174){
return-0.5*(Math['cos'](Math['PI']*_0x45d174)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x105872){
return 0x0==_0x105872?0x0:Math['pow'](0x2,0xa*(_0x105872-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x418c12){
return 0x1==_0x418c12?0x1:-Math['pow'](0x2,-0xa*_0x418c12)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x3abd59){
return 0x0==_0x3abd59?0x0:0x1==_0x3abd59?0x1:0x1>(_0x3abd59*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x3abd59-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x3abd59-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x242c9f){
return-(Math['sqrt'](0x1-_0x242c9f*_0x242c9f)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x7a0884){
return Math['sqrt'](0x1- --_0x7a0884*_0x7a0884);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0xa5aff){
return 0x1>(_0xa5aff/=0.5)?-0.5*(Math['sqrt'](0x1-_0xa5aff*_0xa5aff)-0x1):0.5*(Math['sqrt'](0x1-(_0xa5aff-=0x2)*_0xa5aff)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x379ec2){
var _0x111a2f,_0x2db815=0.1,_0x435880=0.4;
if(0x0==_0x379ec2)return 0x0;
if(0x1==_0x379ec2)return 0x1;
_0x435880||(_0x435880=0.3);
!_0x2db815||0x1>_0x2db815?(_0x2db815=0x1,_0x111a2f=_0x435880/0x4):_0x111a2f=_0x435880/(0x2*Math['PI'])*Math['asin'](0x1/_0x2db815);
return-(_0x2db815*Math['pow'](0x2,0xa*(_0x379ec2-=0x1))*Math['sin'](0x2*(_0x379ec2-_0x111a2f)*Math['PI']/_0x435880));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x44a57c){
var _0x49e1d2,_0x12624b=0.1,_0x2adc7a=0.4;
if(0x0==_0x44a57c)return 0x0;
if(0x1==_0x44a57c)return 0x1;
_0x2adc7a||(_0x2adc7a=0.3);
!_0x12624b||0x1>_0x12624b?(_0x12624b=0x1,_0x49e1d2=_0x2adc7a/0x4):_0x49e1d2=_0x2adc7a/(0x2*Math['PI'])*Math['asin'](0x1/_0x12624b);
return _0x12624b*Math['pow'](0x2,-0xa*_0x44a57c)*Math['sin'](0x2*(_0x44a57c-_0x49e1d2)*Math['PI']/_0x2adc7a)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0xedebfb){
var _0x4cc1ee,_0x338db6=0.1,_0x305597=0.4;
if(0x0==_0xedebfb)return 0x0;
if(0x1==_0xedebfb)return 0x1;
_0x305597||(_0x305597=0.3);
!_0x338db6||0x1>_0x338db6?(_0x338db6=0x1,_0x4cc1ee=_0x305597/0x4):_0x4cc1ee=_0x305597/(0x2*Math['PI'])*Math['asin'](0x1/_0x338db6);
return 0x1>(_0xedebfb*=0x2)?-0.5*_0x338db6*Math['pow'](0x2,0xa*(_0xedebfb-=0x1))*Math['sin'](0x2*(_0xedebfb-_0x4cc1ee)*Math['PI']/_0x305597):0.5*_0x338db6*Math['pow'](0x2,-0xa*(_0xedebfb-=0x1))*Math['sin'](0x2*(_0xedebfb-_0x4cc1ee)*Math['PI']/_0x305597)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x2a1bdc){
return _0x2a1bdc*_0x2a1bdc*(2.70158*_0x2a1bdc-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x249373){
return(_0x249373-=0x1)*_0x249373*(2.70158*_0x249373+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x57ac06){
return 0x1>(_0x57ac06*=0x2)?0.5*_0x57ac06*_0x57ac06*(3.5949095*_0x57ac06-2.5949095):0.5*((_0x57ac06-=0x2)*_0x57ac06*(3.5949095*_0x57ac06+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0xf71956){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0xf71956);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0xa78755){
return(_0xa78755/=0x1)<0x1/2.75?7.5625*_0xa78755*_0xa78755:_0xa78755<0x2/2.75?7.5625*(_0xa78755-=1.5/2.75)*_0xa78755+0.75:_0xa78755<2.5/2.75?7.5625*(_0xa78755-=2.25/2.75)*_0xa78755+0.9375:7.5625*(_0xa78755-=2.625/2.75)*_0xa78755+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x418eac){
return 0.5>_0x418eac?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x418eac):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x418eac-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x4bed61,_0x11f04f){
var _0x9d4d1a=_0x4bed61['length']-0x1,_0x2a68da=_0x9d4d1a*_0x11f04f,_0x3a750b=Math['floor'](_0x2a68da),_0x27103b=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x11f04f?_0x27103b(_0x4bed61[0x0],_0x4bed61[0x1],_0x2a68da):0x1<_0x11f04f?_0x27103b(_0x4bed61[_0x9d4d1a],_0x4bed61[_0x9d4d1a-0x1],_0x9d4d1a-_0x2a68da):_0x27103b(_0x4bed61[_0x3a750b],_0x4bed61[_0x3a750b+0x1>_0x9d4d1a?_0x9d4d1a:_0x3a750b+0x1],_0x2a68da-_0x3a750b);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x2ced21){
this['standing']=!0x1;
_0x2ced21['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x2ced21['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x2ced21['collision']['slope']){
var _0x183ef9=_0x2ced21['collision']['slope'];
if(0x0<this['bounciness']){
var _0x225013=this['vel']['x']*_0x183ef9['nx']+this['vel']['y']*_0x183ef9['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x183ef9['nx']*_0x225013)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x183ef9['ny']*_0x225013)*this['bounciness'];

}else _0x225013=(this['vel']['x']*_0x183ef9['x']+this['vel']['y']*_0x183ef9['y'])/(_0x183ef9['x']*_0x183ef9['x']+_0x183ef9['y']*_0x183ef9['y']),this['vel']['x']=_0x183ef9['x']*_0x225013,this['vel']['y']=_0x183ef9['y']*_0x225013,_0x183ef9=Math['atan2'](_0x183ef9['x'],_0x183ef9['y']),_0x183ef9>this['slopeStanding']['min']&&_0x183ef9<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x2ced21['pos']['x'];
this['pos']['y']=_0x2ced21['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x312f8a){
for(var _0x2419db=0x0;
_0x2419db<this['length'];
++_0x2419db)if(this[_0x2419db]===_0x312f8a)return _0x2419db;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x316738){
this['_tweens']['push'](_0x316738);

},'remove':function(_0x4ce266){
_0x4ce266=this['_tweens']['indexOf'](_0x4ce266);
-0x1!==_0x4ce266&&this['_tweens']['splice'](_0x4ce266,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x481c16=0x0,_0x18ab1c=null;
_0x481c16<this['_tweens']['length'];
)_0x18ab1c=this['_tweens'][_0x481c16],_0x18ab1c['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x18ab1c),_0x18ab1c['pause']()),_0x481c16++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x153c97=0x0;
_0x153c97<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x153c97]['resume'](),_0x153c97++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x498835,_0x3183f3){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x1242b7=0x0;
for(_0x498835=void 0x0!==_0x498835?_0x498835:ig['game']['tweens']['now']();
_0x1242b7<this['_tweens']['length'];
)this['_tweens'][_0x1242b7]['update'](_0x498835)||_0x3183f3?_0x1242b7++:this['_tweens']['splice'](_0x1242b7,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x384694){
this['_object']=_0x384694;

},'to':function(_0x351a6b,_0x26bfc3){
this['_valuesEnd']=_0x351a6b;
void 0x0!==_0x26bfc3&&(this['_duration']=_0x26bfc3);
return this;

},'start':function(_0x18e49b){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x18e49b?_0x18e49b:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x5311ad in this['_valuesEnd']){
if(this['_valuesEnd'][_0x5311ad]instanceof Array){
if(0x0===this['_valuesEnd'][_0x5311ad]['length'])continue;
this['_valuesEnd'][_0x5311ad]=[this['_object'][_0x5311ad]]['concat'](this['_valuesEnd'][_0x5311ad]);

}void 0x0!==this['_object'][_0x5311ad]&&(this['_valuesStart'][_0x5311ad]=this['_object'][_0x5311ad],!0x1===this['_valuesStart'][_0x5311ad]instanceof Array&&(this['_valuesStart'][_0x5311ad]*=0x1),this['_valuesStartRepeat'][_0x5311ad]=this['_valuesStart'][_0x5311ad]||0x0);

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
var _0x57ddd3=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x57ddd3;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x5d1dcc=0x0,_0x316fc9=this['_chainedTweens']['length'];
_0x5d1dcc<_0x316fc9;
_0x5d1dcc++)this['_chainedTweens'][_0x5d1dcc]['stop']();

},'delay':function(_0xb9bc78){
this['_delayTime']=_0xb9bc78;
return this;

},'repeat':function(_0x5454b6){
this['_repeat']=_0x5454b6;
return this;

},'repeatDelay':function(_0x52f64f){
this['_repeatDelayTime']=_0x52f64f;
return this;

},'yoyo':function(_0x5c8a1f){
this['_yoyo']=_0x5c8a1f;
return this;

},'easing':function(_0x5a95c0){
this['_easingFunction']=_0x5a95c0;
return this;

},'interpolation':function(_0x2db648){
this['_interpolationFunction']=_0x2db648;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0xf3bf2a){
this['_onStartCallback']=_0xf3bf2a;
return this;

},'onUpdate':function(_0x8f7ca8){
this['_onUpdateCallback']=_0x8f7ca8;
return this;

},'onComplete':function(_0x553d64){
this['_onCompleteCallback']=_0x553d64;
return this;

},'onStop':function(_0x31fd82){
this['_onStopCallback']=_0x31fd82;
return this;

},'onPause':function(_0x182046){
this['_onPauseCallback']=_0x182046;
return this;

},'onResume':function(_0x23d9ca){
this['_onResumeCallback']=_0x23d9ca;
return this;

},'update':function(_0x293ff9){
var _0xa15d2f,_0x1627bc,_0x13b2f4;
if(_0x293ff9<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x1627bc=(_0x293ff9-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x1627bc=0x1<_0x1627bc?0x1:_0x1627bc;
_0x13b2f4=this['_easingFunction'](_0x1627bc);
for(_0xa15d2f in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0xa15d2f]){
var _0x24eaf9=this['_valuesStart'][_0xa15d2f]||0x0,_0x3c200e=this['_valuesEnd'][_0xa15d2f];
_0x3c200e instanceof Array?this['_object'][_0xa15d2f]=this['_interpolationFunction'](_0x3c200e,_0x13b2f4):('string'===typeof _0x3c200e&&(_0x3c200e='+'===_0x3c200e['charAt'](0x0)||'-'===_0x3c200e['charAt'](0x0)?_0x24eaf9+parseFloat(_0x3c200e):parseFloat(_0x3c200e)),'number'===typeof _0x3c200e&&(this['_object'][_0xa15d2f]=_0x24eaf9+(_0x3c200e-_0x24eaf9)*_0x13b2f4));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x13b2f4);
if(0x1===_0x1627bc)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0xa15d2f in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0xa15d2f]&&(this['_valuesStartRepeat'][_0xa15d2f]=_valuesStartRepeat[_0xa15d2f]+parseFloat(_valuesEnd[_0xa15d2f])),this['_yoyo']&&(_0x1627bc=this['_valuesStartRepeat'][_0xa15d2f],this['_valuesStartRepeat'][_0xa15d2f]=this['_valuesEnd'][_0xa15d2f],this['_valuesEnd'][_0xa15d2f]=_0x1627bc),this['_valuesStart'][_0xa15d2f]=this['_valuesStartRepeat'][_0xa15d2f];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x293ff9+this['_repeatDelayTime']:_0x293ff9+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x293ff9=0x0;
for(_0xa15d2f=this['_chainedTweens']['length'];
_0x293ff9<_0xa15d2f;
_0x293ff9++)this['_chainedTweens'][_0x293ff9]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x57071e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x589e3f,_0x35fe8f){
var _0x1a41f3=_0x589e3f['length']-0x1,_0x2e4011=_0x1a41f3*_0x35fe8f,_0x301908=Math['floor'](_0x2e4011),_0xd9f8a4=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x35fe8f?_0xd9f8a4(_0x589e3f[0x0],_0x589e3f[0x1],_0x2e4011):0x1<_0x35fe8f?_0xd9f8a4(_0x589e3f[_0x1a41f3],_0x589e3f[_0x1a41f3-0x1],_0x1a41f3-_0x2e4011):_0xd9f8a4(_0x589e3f[_0x301908],_0x589e3f[_0x301908+0x1>_0x1a41f3?_0x1a41f3:_0x301908+0x1],_0x2e4011-_0x301908);

},'Bezier':function(_0x108087,_0x2d4ba6){
for(var _0x218872=0x0,_0x122f47=_0x108087['length']-0x1,_0x47393f=Math['pow'],_0x30bad6=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x2dad93=0x0;
_0x2dad93<=_0x122f47;
_0x2dad93++)_0x218872+=_0x47393f(0x1-_0x2d4ba6,_0x122f47-_0x2dad93)*_0x47393f(_0x2d4ba6,_0x2dad93)*_0x108087[_0x2dad93]*_0x30bad6(_0x122f47,_0x2dad93);
return _0x218872;

},'CatmullRom':function(_0x430571,_0x1be4ec){
var _0x431491=_0x430571['length']-0x1,_0x39d65a=_0x431491*_0x1be4ec,_0x4bb611=Math['floor'](_0x39d65a),_0xb96c8d=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x430571[0x0]===_0x430571[_0x431491]?(0x0>_0x1be4ec&&(_0x4bb611=Math['floor'](_0x39d65a=_0x431491*(0x1+_0x1be4ec))),_0xb96c8d(_0x430571[(_0x4bb611-0x1+_0x431491)%_0x431491],_0x430571[_0x4bb611],_0x430571[(_0x4bb611+0x1)%_0x431491],_0x430571[(_0x4bb611+0x2)%_0x431491],_0x39d65a-_0x4bb611)):0x0>_0x1be4ec?_0x430571[0x0]-(_0xb96c8d(_0x430571[0x0],_0x430571[0x0],_0x430571[0x1],_0x430571[0x1],-_0x39d65a)-_0x430571[0x0]):0x1<_0x1be4ec?_0x430571[_0x431491]-(_0xb96c8d(_0x430571[_0x431491],_0x430571[_0x431491],_0x430571[_0x431491-0x1],_0x430571[_0x431491-0x1],_0x39d65a-_0x431491)-_0x430571[_0x431491]):_0xb96c8d(_0x430571[_0x4bb611?_0x4bb611-0x1:0x0],_0x430571[_0x4bb611],_0x430571[_0x431491<_0x4bb611+0x1?_0x431491:_0x4bb611+0x1],_0x430571[_0x431491<_0x4bb611+0x2?_0x431491:_0x4bb611+0x2],_0x39d65a-_0x4bb611);

},'Utils':{
'Linear':function(_0xd8c801,_0x762bc0,_0xa85c99){
return(_0x762bc0-_0xd8c801)*_0xa85c99+_0xd8c801;

},'Bernstein':function(_0x52c129,_0x169462){
var _0x5df6f0=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5df6f0(_0x52c129)/_0x5df6f0(_0x169462)/_0x5df6f0(_0x52c129-_0x169462);

},'Factorial':function(_0x1947db){
var _0x4bd3f5=0x1;
if(_0x57071e[_0x1947db])return _0x57071e[_0x1947db];
for(var _0x3db166=_0x1947db;
0x1<_0x3db166;
_0x3db166--)_0x4bd3f5*=_0x3db166;
return _0x57071e[_0x1947db]=_0x4bd3f5;

},'CatmullRom':function(_0x5b6e2c,_0x215a37,_0x23145e,_0x3bb64e,_0x24f84a){
_0x5b6e2c=0.5*(_0x23145e-_0x5b6e2c);
_0x3bb64e=0.5*(_0x3bb64e-_0x215a37);
var _0x51346a=_0x24f84a*_0x24f84a;
return(0x2*_0x215a37-0x2*_0x23145e+_0x5b6e2c+_0x3bb64e)*_0x24f84a*_0x51346a+(-0x3*_0x215a37+0x3*_0x23145e-0x2*_0x5b6e2c-_0x3bb64e)*_0x51346a+_0x5b6e2c*_0x24f84a+_0x215a37;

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

}var _0x14a3da=getQueryVariable('webview');
if(_0x14a3da)switch(_0x14a3da){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x14a3da=getQueryVariable('debug'))switch(_0x14a3da){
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
'init':function(_0x4f1e89,_0x4f3fef){
this['game']=_0x4f1e89;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x4f3fef);

},'loadLevel':function(_0x246858){
for(var _0x4532df in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x304c4e=ig['domHandler']['getElementById']('#'+_0x4532df);
ig['domHandler']['hide'](_0x304c4e);

}this['currentLevel']=_0x246858;
this['game']['loadLevel'](this['levels'][_0x246858]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x1e48bc){
this['currentLevel']=_0x1e48bc;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x1e48bc]);
return!0x0;

},'append':function(_0x404be5){
newLevels=[];
return'object'===typeof _0x404be5?(_0x404be5['constructor']===[]['constructor']?newLevels=_0x404be5:newLevels[0x0]=_0x404be5,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x4179f2){
var _0xbf7ecb=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x4179f2&&(_0xbf7ecb=i);
return 0x0<=_0xbf7ecb?this['loadLevel'](_0xbf7ecb):!0x1;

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

},'isSet':function(_0x8b68e8){
return null!==this['get'](_0x8b68e8);

},'initUnset':function(_0x1d5384,_0xbbdfcf){
null===this['get'](_0x1d5384)&&this['set'](_0x1d5384,_0xbbdfcf);

},'get':function(_0x10b2e8){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x10b2e8));

}catch(_0xa7376a){
return window['localStorage']['getItem'](_0x10b2e8);

}
},'getInt':function(_0x2b9b9c){
return~~this['get'](_0x2b9b9c);

},'getFloat':function(_0x488540){
return parseFloat(this['get'](_0x488540));

},'getBool':function(_0x33a74a){
return!!this['get'](_0x33a74a);

},'key':function(_0xa53e5b){
return this['isCapable']()?window['localStorage']['key'](_0xa53e5b):null;

},'set':function(_0x1ae2e7,_0x526cd4){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1ae2e7,JSON['stringify'](_0x526cd4));

}catch(_0x310a4f){
console['log'](_0x310a4f);

}
},'setHighest':function(_0x48e23f,_0x334542){
_0x334542>this['getFloat'](_0x48e23f)&&this['set'](_0x48e23f,_0x334542);

},'remove':function(_0x12fde2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x12fde2);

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

},'requestFullscreen':function(){
var _0xd5cee7=document['documentElement'];
_0xd5cee7['requestFullscreen']?_0xd5cee7['requestFullscreen']():_0xd5cee7['webkitRequestFullscreen']?_0xd5cee7['webkitRequestFullscreen']():_0xd5cee7['mozRequestFullScreen']?_0xd5cee7['mozRequestFullScreen']():_0xd5cee7['msRequestFullscreen']?_0xd5cee7['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x4f5190){
var _0x548b11=ig['Fullscreen']['divs'],_0x184b0b;
for(_0x184b0b in _0x548b11)_0x548b11=ig['domHandler']['getElementById']('#'+_0x184b0b),ig['domHandler']['hide'](_0x548b11);
return this['parent'](_0x4f5190);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x4e8b69=ig['Fullscreen']['divs'],_0xb17dfc;
for(_0xb17dfc in _0x4e8b69){
var _0x13f8c1=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x54a740=ig['domHandler']['getElementById']('#'+_0xb17dfc),_0x2b6ce5=_0x4e8b69[_0xb17dfc]['entity_pos_x'],_0x3ec2e7=_0x4e8b69[_0xb17dfc]['entity_pos_y'],_0x56ac35=_0x4e8b69[_0xb17dfc]['width'],_0x289cb4=_0x4e8b69[_0xb17dfc]['height'],_0x33c513=ig['domHandler']['getElementById']('#canvas'),_0x4573d6=ig['domHandler']['getOffsets'](_0x33c513);
ig['ua']['mobile']?(_0x33c513=_0x4573d6['left'],_0x4573d6=_0x4573d6['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x2b6ce5=Math['floor'](_0x33c513+_0x2b6ce5*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3ec2e7=Math['floor'](_0x4573d6+_0x3ec2e7*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x56ac35=Math['floor'](_0x56ac35*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x289cb4=Math['floor'](_0x289cb4*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x2b6ce5=Math['floor'](_0x2b6ce5*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3ec2e7=Math['floor'](_0x3ec2e7*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x56ac35=Math['floor'](_0x56ac35*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x289cb4=Math['floor'](_0x289cb4*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x33c513=_0x4573d6['left'],_0x4573d6=_0x4573d6['top'],_0x2b6ce5=Math['floor'](_0x33c513+_0x2b6ce5*_0x13f8c1)+'px',_0x3ec2e7=Math['floor'](_0x4573d6+_0x3ec2e7*_0x13f8c1)+'px',_0x56ac35=Math['floor'](_0x56ac35*_0x13f8c1)+'px',_0x289cb4=Math['floor'](_0x289cb4*_0x13f8c1)+'px');
ig['domHandler']['css'](_0x54a740,{
'float':'left','position':'absolute','left':_0x2b6ce5,'top':_0x3ec2e7,'width':_0x56ac35,'height':_0x289cb4,'z-index':0x3
});
_0x4e8b69[_0xb17dfc]['font-size']&&ig['domHandler']['css'](_0x54a740,{
'font-size':_0x4e8b69[_0xb17dfc]['font-size']*_0x13f8c1+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x18c4b3,_0x5cab55,_0x3f7613){
this['parent'](_0x18c4b3,_0x5cab55,_0x3f7613);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'kill':function(){
this['parent']();
var _0x2b74ec=ig['Fullscreen']['divs'],_0x344f10;
for(_0x344f10 in _0x2b74ec)_0x2b74ec=ig['domHandler']['getElementById']('#'+_0x344f10),ig['domHandler']['hide'](_0x2b74ec);

},'destroy':function(){
this['parent']();
console['log']('destroy');

},'initSize':function(){
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['createClickableLayer']();
this['isReady']=!0x0;

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x589a2b=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x589a2b?(ig['domHandler']['show'](_0x589a2b),ig['domHandler']['attr'](_0x589a2b,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x5818d0,_0xcc3826){
_0x5818d0=this['pos']['x'];
_0xcc3826=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x5818d0&&this['prevPos']['y']===_0xcc3826)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x5818d0,this['prevPos']['y']=_0xcc3826);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x4dafb5=this['identifier'],_0x31060b=this['invisImagePath'],_0x5ccdb2=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5ccdb2,'id',_0x4dafb5);
ig['domHandler']['attr'](_0x5ccdb2,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x290992=ig['domHandler']['create']('a'),_0x112f0f=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x112f0f,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x112f0f,'src',_0x31060b);
_0x31060b=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x496d8a=ig['domHandler']['getElementById']('#canvas'),_0x496d8a=ig['domHandler']['getOffsets'](_0x496d8a),_0x1a8974=_0x496d8a['left'],_0xf0b7ab=_0x496d8a['top'];
console['log'](_0x496d8a['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x496d8a=Math['floor'](_0x1a8974+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0xf0b7ab=Math['floor'](_0xf0b7ab+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x1a8974=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x31060b=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x496d8a=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xf0b7ab=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a8974=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31060b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x496d8a=ig['domHandler']['getElementById']('#canvas'),_0x496d8a=ig['domHandler']['getOffsets'](_0x496d8a),_0x1a8974=_0x496d8a['left'],_0xf0b7ab=_0x496d8a['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x496d8a=Math['floor'](_0x1a8974+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0xf0b7ab=Math['floor'](_0xf0b7ab+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x1a8974=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x31060b=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x496d8a=Math['floor'](_0x1a8974+this['pos']['x']*_0x31060b)+'px',_0xf0b7ab=Math['floor'](_0xf0b7ab+this['pos']['y']*_0x31060b)+'px',_0x1a8974=Math['floor'](this['size']['x']*_0x31060b)+'px',_0x31060b=Math['floor'](this['size']['y']*_0x31060b)+'px');
ig['domHandler']['css'](_0x5ccdb2,{
'float':'left','position':'absolute','left':_0x496d8a,'top':_0xf0b7ab,'width':_0x1a8974,'height':_0x31060b,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5ccdb2,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x290992,_0x112f0f);
ig['domHandler']['appendChild'](_0x5ccdb2,_0x290992);
ig['domHandler']['appendToBody'](_0x5ccdb2);
ig['Fullscreen']['divs'][_0x4dafb5]={

};
ig['Fullscreen']['divs'][_0x4dafb5]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x4dafb5]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x4dafb5]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x4dafb5]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.scale')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'scale':{
'x':0x1,'y':0x1
},'_offset':{
'x':0x0,'y':0x0
},'_scale':{
'x':0x1,'y':0x1
},'_size':{
'x':0x0,'y':0x0
},'init':function(_0x476de8,_0x10c28c,_0x4955da){
this['parent'](_0x476de8,_0x10c28c,_0x4955da);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x92f1ce=ig['system']['context'];
_0x92f1ce['save']();
_0x92f1ce['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x92f1ce['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x92f1ce['restore']();

},'setScale':function(_0x2cea38,_0x4325ba){
var _0x20d7ec=this['size']['x'],_0x1fc4cb=this['size']['y'];
this['scale']['x']=_0x2cea38||this['scale']['x'];
this['scale']['y']=_0x4325ba||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x20d7ec-this['size']['x'])/0x2;
this['pos']['y']+=(_0x1fc4cb-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0xd8f49c,_0x58e28f,_0x1bc9db,_0x2007d9){
this['r']=_0xd8f49c||0x0;
this['g']=_0x58e28f||0x0;
this['b']=_0x1bc9db||0x0;
this['a']=_0x2007d9||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x1718da=this['r']['toString'](0x10),_0x32f384=this['g']['toString'](0x10),_0x4ed5f4=this['b']['toString'](0x10);
0x2>_0x1718da['length'];
)_0x1718da='0'+_0x1718da;
for(;
0x2>_0x32f384['length'];
)_0x32f384='0'+_0x32f384;
for(;
0x2>_0x4ed5f4['length'];
)_0x4ed5f4='0'+_0x4ed5f4;
return'#'+_0x1718da+_0x32f384+_0x4ed5f4;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x33da89,_0x3539ac,_0x244b9e){
this['parent'](_0x33da89,_0x3539ac,_0x244b9e);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x33da89=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x3539ac=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x33da89['chain'](_0x3539ac);
_0x33da89['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x1970b5){
for(k in dynamicClickableEntityDivs)if(k==_0x1970b5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x5ba34e,_0x5eede4,_0x1c69cb){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x5ba34e)?(ig['game']['showOverlay']([_0x5ba34e]),$('#'+_0x5ba34e)['find']('[href]')['attr']('href',_0x5eede4)):this['createClickableOutboundLayer'](_0x5ba34e,_0x5eede4,'media/graphics/misc/invisible.png',_0x1c69cb));

},'createClickableOutboundLayer':function(_0x4b096c,_0x3201f0,_0x4c5af9,_0x338a96){
var _0x4a5abf=ig['$new']('div');
_0x4a5abf['id']=_0x4b096c;
document['body']['appendChild'](_0x4a5abf);
_0x4a5abf=$('#'+_0x4a5abf['id']);
_0x4a5abf['css']('float','left');
_0x4a5abf['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x5664f0=window['innerHeight']/mobileHeight,_0x55d345=window['innerWidth']/mobileWidth;
_0x4a5abf['css']('left',this['pos']['x']*_0x55d345);
_0x4a5abf['css']('top',this['pos']['y']*_0x5664f0);
_0x4a5abf['css']('width',this['size']['x']*_0x55d345);
_0x4a5abf['css']('height',this['size']['y']*_0x5664f0);

}else _0x5664f0=w/0x2-destW/0x2,_0x55d345=h/0x2-destH/0x2,console['log'](_0x5664f0,_0x55d345),_0x4a5abf['css']('left',_0x5664f0+this['pos']['x']*multiplier),_0x4a5abf['css']('top',_0x55d345+this['pos']['y']*multiplier),_0x4a5abf['css']('width',this['size']['x']*multiplier),_0x4a5abf['css']('height',this['size']['y']*multiplier);
_0x338a96?_0x4a5abf['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x3201f0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4c5af9+'\x27></a>'):_0x4a5abf['html']('<a\x20href=\x27'+_0x3201f0+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x4c5af9+'\x27></a>');
dynamicClickableEntityDivs[_0x4b096c]={

};
dynamicClickableEntityDivs[_0x4b096c]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x4b096c]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x4b096c]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x4b096c]['entity_pos_y']=this['pos']['y'];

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
EntityButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'init':function(_0x46adfb,_0x42ef2f,_0x53dc58){
this['parent'](_0x46adfb,_0x42ef2f,_0x53dc58);
!ig['global']['wm']&&!isNaN(_0x53dc58['zIndex'])&&(this['zIndex']=_0x53dc58['zIndex']);
_0x46adfb=Math['floor'](0x100*Math['random']());
_0x42ef2f=Math['floor'](0x100*Math['random']());
_0x53dc58=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x46adfb+','+_0x53dc58+','+_0x42ef2f+',1)';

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
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x88cbac){
this['pos']=new Vector2(_0x88cbac['pos']['x'],_0x88cbac['pos']['y']);
this['size']=new Vector2(_0x88cbac['size']['x'],_0x88cbac['size']['y']);
var _0x1d9264='more-games',_0x41c7af='www.google.com',_0x28f82d=!0x1;
_0x88cbac['div_layer_name']&&(_0x1d9264=_0x88cbac['div_layer_name']);
_0x88cbac['link']&&(_0x41c7af=_0x88cbac['link']);
_0x88cbac['newWindow']&&(_0x28f82d=_0x88cbac['newWindow']);
this['createClickableLayer'](_0x1d9264,_0x41c7af,_0x28f82d);

},'createClickableLayer':function(_0x3d212d,_0x43e367,_0x3cea1e){
this['identifier']=_0x3d212d;
var _0x39edc9=ig['domHandler']['getElementById']('#'+_0x3d212d);
_0x39edc9?(ig['domHandler']['show'](_0x39edc9),ig['domHandler']['attr'](_0x39edc9,'href',_0x43e367)):this['createClickableOutboundLayer'](_0x3d212d,_0x43e367,this['invisImagePath'],_0x3cea1e);

},'update':function(_0x3f8aba,_0x1173c7){
this['pos']['x']===_0x3f8aba&&this['pos']['y']===_0x1173c7||(ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y']);

},'createClickableOutboundLayer':function(_0x470f41,_0x4e47d4,_0x3b5366,_0x29f1f6){
var _0x3f8908=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x3f8908,'id',_0x470f41);
var _0x3fe09f=ig['domHandler']['create']('a');
_0x29f1f6?(ig['domHandler']['attr'](_0x3fe09f,'href',_0x4e47d4),ig['domHandler']['attr'](_0x3fe09f,'target','_blank')):ig['domHandler']['attr'](_0x3fe09f,'href',_0x4e47d4);
_0x4e47d4=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x4e47d4,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x4e47d4,'src',_0x3b5366);
_0x3b5366=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x29f1f6=ig['domHandler']['getElementById']('#canvas');
_0x29f1f6=ig['domHandler']['getOffsets'](_0x29f1f6);
var _0x45f282=_0x29f1f6['left'],_0x21bb92=_0x29f1f6['top'];
console['log'](_0x29f1f6['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x29f1f6=Math['floor'](_0x45f282+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x21bb92=Math['floor'](_0x21bb92+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x45f282=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x3b5366=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x29f1f6=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x21bb92=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x45f282=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3b5366=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x29f1f6=ig['domHandler']['getElementById']('#canvas'),_0x29f1f6=ig['domHandler']['getOffsets'](_0x29f1f6),_0x45f282=_0x29f1f6['left'],_0x21bb92=_0x29f1f6['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x29f1f6=Math['floor'](_0x45f282+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x21bb92=Math['floor'](_0x21bb92+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x45f282=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x3b5366=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x29f1f6=Math['floor'](_0x45f282+this['pos']['x']*_0x3b5366)+'px',_0x21bb92=Math['floor'](_0x21bb92+this['pos']['y']*_0x3b5366)+'px',_0x45f282=Math['floor'](this['size']['x']*_0x3b5366)+'px',_0x3b5366=Math['floor'](this['size']['y']*_0x3b5366)+'px');
ig['domHandler']['css'](_0x3f8908,{
'float':'left','position':'absolute','left':_0x29f1f6,'top':_0x21bb92,'width':_0x45f282,'height':_0x3b5366,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x3f8908,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3fe09f,_0x4e47d4);
ig['domHandler']['appendChild'](_0x3f8908,_0x3fe09f);
ig['domHandler']['appendToBody'](_0x3f8908);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x470f41]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x470f41]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x470f41]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x470f41]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x470f41]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x5c03ba,_0x6ae388,_0x5b5452){
this['parent'](_0x5c03ba,_0x6ae388,_0x5b5452);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x5b5452&&_0x5b5452['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x5b5452['div_layer_name']?_0x5b5452['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x3344dc=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x3344dc);

},'hide':function(){
var _0x1be8f4=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x1be8f4);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1bd7f2,_0x5f01f1,_0x38b292){
this['parent'](_0x1bd7f2,_0x5f01f1,_0x38b292);
if(_0x38b292)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1bd7f2=_0x38b292['div_layer_name'],console['log']('settings.centralize:',_0x38b292['centralize']),_0x38b292['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1bd7f2='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1bd7f2,'centralize':centralize
});

}catch(_0x5d5ce8){
console['log'](_0x5d5ce8);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/game/button/moregames.png',0x38,0x38),'size':{
'x':0x38,'y':0x38
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','mainPage':null,'init':function(_0x1d8fa9,_0x1e9793,_0x93328b){
this['parent'](_0x1d8fa9,_0x1e9793,_0x93328b);
this['enable']=!0x1;
ig['global']['wm']||(this['div_layer_name']=_0x93328b['div_layer_name']?_0x93328b['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'show':function(){
var _0x213048=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x213048&&ig['domHandler']['show'](_0x213048);

},'hide':function(){
var _0x4f61c3=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x4f61c3&&ig['domHandler']['hide'](_0x4f61c3);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
if(!0x0===this['mainPage']['enable']&&!0x1===this['enable']&&!0x1===this['mainPage']['select'])this['enable']=!0x0,this['show']();
else if((!0x1===this['mainPage']['enable']||!0x0===this['mainPage']['select'])&&!0x0===this['enable'])this['enable']=!0x1,this['hide']();
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&(this['pos']['x']=this['mainPage']['pos']['x']+0x1c4-0x64,this['pos']['y']=this['mainPage']['pos']['y']+0x140);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x57a5c6,_0x1d46b3,_0x349bd5){
this['parent'](_0x57a5c6,_0x1d46b3,_0x349bd5);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x5d8a1f){
console['log'](_0x5d8a1f);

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
var _0x3f37ac=ig['system']['context'];
_0x3f37ac['save']();
var _0x933fd3=ig['system']['width']/0x2,_0x1505b3=ig['system']['height']/0x2;
_0x3f37ac['translate'](_0x933fd3,_0x1505b3);
_0x3f37ac['rotate'](this['move']*Math['PI']/0xb4);
_0x3f37ac['beginPath']();
_0x3f37ac['moveTo'](0x0,0x0);
for(var _0x2639af=0x0,_0x3f9d90=0x1;
0x30>=_0x3f9d90;
_0x3f9d90+=0x1)_0x3f37ac['lineTo'](0x0+0x320*Math['cos'](0x2*_0x3f9d90*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x3f9d90*Math['PI']/0x30)),_0x2639af++,0x2==_0x2639af&&(_0x2639af=0x0,_0x3f37ac['lineTo'](0x0,0x0));
_0x3f37ac['translate'](-_0x933fd3,-_0x1505b3);
_0x933fd3=_0x3f37ac['createRadialGradient'](_0x933fd3,_0x1505b3,0x64,_0x933fd3,_0x1505b3,0xfa);
_0x933fd3['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x933fd3['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x3f37ac['fillStyle']=_0x933fd3;
_0x3f37ac['fill']();
_0x3f37ac['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1d0ce9,_0x39f3c7,_0x1febdb){
this['parent'](_0x1d0ce9,_0x39f3c7,_0x1febdb);

},'ready':function(){
if(!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x4f4994){
console['log'](_0x4f4994);

}
}
},'update':function(){
this['parent']();
this['updateKittyOpening']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?(this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['kittyTimer']=new ig['Timer'](0.15)),this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1)):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'drawKittyOpening':function(){
var _0x4411df=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x4411df['addColorStop'](0x0,'#ffed94');
_0x4411df['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x4411df;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x4998f4){
this['objectArray']['push'](_0x4998f4);

},'clickObject':function(_0x10b637){
this['isFirstPressed']&&'function'==typeof _0x10b637['clicked']&&(_0x10b637['clicked'](),this['addToClickedObjectList'](_0x10b637));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x10b637['clicking']&&_0x10b637['clicking']();
this['isReleased']&&'function'==typeof _0x10b637['released']&&(_0x10b637['released'](),this['removeFromClickedObjectList'](_0x10b637));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x3537ee=null,_0x189790=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x189790&&(_0x189790=this['objectArray'][a]['zIndex'],_0x3537ee=this['objectArray'][a]);
if(null!=_0x3537ee)null!=this['hoveringItem']?this['hoveringItem']!=_0x3537ee&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x3537ee['over']&&_0x3537ee['over']()):'function'==typeof _0x3537ee['over']&&_0x3537ee['over'](),this['hoveringItem']=_0x3537ee,this['clickObject'](_0x3537ee),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x3537ee=0x0;
_0x3537ee<this['clickedObjectList']['length'];
_0x3537ee++)_0x189790=this['clickedObjectList'][_0x3537ee],'function'==typeof _0x189790['releasedOutside']&&_0x189790['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x677c12){
this['clickedObjectList']['push'](_0x677c12);

},'removeFromClickedObjectList':function(_0x39fedb){
for(var _0x2e7fab=[],_0x2a55c7=0x0;
_0x2a55c7<this['clickedObjectList']['length'];
_0x2a55c7++){
var _0x2c6237=this['clickedObjectList'][_0x2a55c7];
_0x2c6237!=_0x39fedb&&_0x2e7fab['push'](_0x2c6237);

}this['clickedObjectList']=_0x2e7fab;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0xd0544a,_0xe8bf29,_0x4b5f09){
this['parent'](_0xd0544a,_0xe8bf29,_0x4b5f09);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x5ad47f,_0x2060d8,_0x585b88){
this['parent'](_0x5ad47f,_0x2060d8,_0x585b88);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x2f21a4){
for(k in dynamicClickableEntityDivs)if(k==_0x2f21a4)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x580021,_0x188da3,_0x1614de){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x580021)?(ig['game']['showOverlay']([_0x580021]),$('#'+_0x580021)['find']('[href]')['attr']('href',_0x188da3)):this['createClickableOutboundLayer'](_0x580021,_0x188da3,'media/graphics/misc/invisible.png',_0x1614de));

},'createClickableOutboundLayer':function(_0x1ff387,_0x2eb9be,_0xd333d6,_0x467275){
var _0x4b50b3=ig['$new']('div');
_0x4b50b3['id']=_0x1ff387;
document['body']['appendChild'](_0x4b50b3);
$('#'+_0x4b50b3['id'])['css']('float','left');
$('#'+_0x4b50b3['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x4b50b3['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x4b50b3['id'])['css']('position','absolute');
var _0xf2f3d3=w/0x2-destW/0x2,_0x229cbc=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x4b50b3['id'])['css']('left',this['pos']['x']),$('#'+_0x4b50b3['id'])['css']('top',this['pos']['y'])):($('#'+_0x4b50b3['id'])['css']('left',_0xf2f3d3+this['pos']['x']*multiplier),$('#'+_0x4b50b3['id'])['css']('top',_0x229cbc+this['pos']['y']*multiplier));
_0x467275?$('#'+_0x4b50b3['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2eb9be+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xd333d6+'\x27></a>'):$('#'+_0x4b50b3['id'])['html']('<a\x20href=\x27'+_0x2eb9be+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xd333d6+'\x27></a>');
dynamicClickableEntityDivs[_0x1ff387]={

};
dynamicClickableEntityDivs[_0x1ff387]['width']=$('#'+_0x4b50b3['id'])['width']();
dynamicClickableEntityDivs[_0x1ff387]['height']=$('#'+_0x4b50b3['id'])['height']();
dynamicClickableEntityDivs[_0x1ff387]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1ff387]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x3a2e60=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x3a2e60['length'];
i++)_0x3a2e60[i]!=this&&(_0x3a2e60[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x524418=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x524418['length'];
i++)_0x524418[i]!=this&&(_0x524418[i]['isSelected']=!0x1);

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
ig['module']('game.entities.buttons.button-sound')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSound=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x32,'y':0x32
},'mutetest':!0x1,'name':'soundtest','init':function(_0x3e35d4,_0x3325ab,_0x583a37){
this['parent'](_0x3e35d4,_0x3325ab,_0x583a37);

},'draw':function(){
this['parent']();
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x32,0x32);

},'clicked':function(){
console['log']('pressed');
this['mutetest']?(console['log']('unmute'),ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(console['log']('mute'),ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x1a898e,_0x304a63,_0x4da5f9){
this['parent'](_0x1a898e,_0x304a63,_0x4da5f9);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x1a0391=ig['system']['context'];
_0x1a0391['fillStyle']=this['color']['getHex']();
_0x1a0391['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x5a67c5,_0x534690,_0xdf455d){
this['parent'](_0x5a67c5,_0x534690,_0xdf455d);
ig['global']['wm']||(ig['game']['testControl']=this,this['initTestCase3'](),ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
}));

},'ready':function(){
this['parent']();
console['log']('ready');

},'initTestCase1':function(){
this['initTestCase1Initialized']=!0x0;
this['testEnt']=ig['game']['spawnEntity'](EntityTest,0xc8,0xc8);
this['tweenSlow']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x64,'y':0x64
},0x7d0)['easing'](ig['Tween']['Easing']['Bounce']['EaseOut'])['interpolation'](ig['Tween']['Interpolation']['Bezier'])['repeat'](0x2)['yoyo'](!0x0);
this['tweenFast']=new ig['TweenDef'](this['testEnt']['pos'])['to']({
'x':0x12c,'y':0x12c
},0x1f4)['repeat'](0x4)['yoyo'](!0x0);
this['tweenSlow']['chain'](this['tweenFast']);
this['tweenFast']['chain'](this['tweenSlow']);
this['tweenFast']['start']();

},'initTestCase2':function(){
this['initTestCase2Initialized']=!0x0;
this['coordsTween']=new ig['TweenDef']({
'x':0x0,'y':0x0
})['to']({
'x':0x64,'y':0x64
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x3f7228){
console['log']('Start',_0x3f7228);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x2da296){
console['log']('Stop',_0x2da296);

}['bind'](this))['onComplete'](function(_0x36c075){
console['log']('Complete',_0x36c075);

}['bind'](this))['onPause'](function(_0x173b56){
console['log']('Pause',_0x173b56);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x380f7c){
console['log']('Resume',_0x380f7c);

}['bind'](this))['start']();

},'initTestCase3':function(){
this['initTestCase3Initialized']=!0x0;
this['spawnTweenEntity']();
this['spawnTweenControlButtons']();

},'initTestCase4':function(){
this['initTestCase4Initialized']=!0x0;
this['testEntityA']=ig['game']['spawnEntity'](EntityTest,0x1c2,0xc8,{
'control':this,'size':new Vector2(0x14,0x28)
});
this['testEntityB']=ig['game']['spawnEntity'](EntityTest,0x1db,0xc8,{
'control':this,'size':new Vector2(0x28,0x14)
});
this['testEntityB']['color']['r']=0xff;
this['testEntityB']['color']['g']=0x0;
this['testEntityB']['color']['b']=0x0;

},'spawnTweenEntity':function(){
this['tweenEntity']=ig['game']['spawnEntity'](EntityTest,0x37f,0x31,{
'control':this,'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
});
this['tweenControl']=new ig['TweenDef'](this['tweenEntity']['pos'])['to']({
'y':0x14a
},0x1388);

},'spawnTweenControlButtons':function(){
this['tweenControlButtons']={
'start':ig['game']['spawnEntity'](EntityButton,0x320,0x32,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'stop':ig['game']['spawnEntity'](EntityButton,0x320,0x64,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pause':ig['game']['spawnEntity'](EntityButton,0x320,0x96,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'resume':ig['game']['spawnEntity'](EntityButton,0x320,0xc8,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'end':ig['game']['spawnEntity'](EntityButton,0x320,0xfa,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
}),'pGame':ig['game']['spawnEntity'](EntityButton,0x320,0x12c,{
'control':this,'size':new Vector2(0x44,0x30),'color':new ColorRGB(0xff,0x7d,0x7d,0x1)
})
};
this['setupTweenControlButtons']();

},'setupTweenControlButtons':function(){
var _0x2f0a6e=null;
for(buttonKey in this['tweenControlButtons'])_0x2f0a6e=this['tweenControlButtons'][buttonKey],_0x2f0a6e['name']=buttonKey,_0x2f0a6e['backgroundColor']=_0x2f0a6e['color']['getStyle'](),_0x2f0a6e['foregroundColor']=_0x2f0a6e['color']['getInvertedColor']()['getStyle'](),_0x2f0a6e['draw']=function(){
ig['system']['context']['fillStyle']=this['backgroundColor'];
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);
ig['system']['context']['fillStyle']=this['foregroundColor'];
ig['system']['context']['font']='18px\x20Arial';
ig['system']['context']['textBaseline']='middle';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](this['name'],this['pos']['x']+0.5*this['size']['x'],this['pos']['y']+0.5*this['size']['y']);

};
this['tweenControlButtons']['start']['clicked']=function(){
console['log']('start');
this['control']['tweenControl']['start']();

};
this['tweenControlButtons']['start']['clicking']=function(){

};
this['tweenControlButtons']['start']['released']=function(){

};
this['tweenControlButtons']['stop']['clicked']=function(){
console['log']('stop');
this['control']['tweenControl']['stop']();

};
this['tweenControlButtons']['stop']['clicking']=function(){

};
this['tweenControlButtons']['stop']['released']=function(){

};
this['tweenControlButtons']['pause']['clicked']=function(){
console['log']('pause');
this['control']['tweenControl']['pause']();

};
this['tweenControlButtons']['pause']['clicking']=function(){

};
this['tweenControlButtons']['pause']['released']=function(){

};
this['tweenControlButtons']['resume']['clicked']=function(){
console['log']('resume');
this['control']['tweenControl']['resume']();

};
this['tweenControlButtons']['resume']['clicking']=function(){

};
this['tweenControlButtons']['resume']['released']=function(){

};
this['tweenControlButtons']['end']['clicked']=function(){
console['log']('end');
this['control']['tweenControl']['end']();

};
this['tweenControlButtons']['end']['clicking']=function(){

};
this['tweenControlButtons']['end']['released']=function(){

};
this['tweenControlButtons']['pGame']['clicked']=function(){
ig['game']['pauseGame']();

};
this['tweenControlButtons']['pGame']['clicking']=function(){

};
this['tweenControlButtons']['pGame']['released']=function(){

};

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
!0x0===this['testCase3Initialized']&&this['drawTestCase3Info']();

},'drawTestCase3Info':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.test-desktop')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestDesktop={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0x128,'y':0x18c,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0x244,'y':0x11c,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x260,'y':0x78
},{
'type':'EntityButtonSound','x':0x14c,'y':0x11c
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x10,'height':0x9,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/desktop/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9,0xa,0xb,0xc,0xd,0xe,0xf,0x10],[0x11,0x12,0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b,0x1c,0x1d,0x1e,0x1f,0x20],[0x21,0x22,0x23,0x24,0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d,0x2e,0x2f,0x30],[0x31,0x32,0x33,0x34,0x35,0x36,0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f,0x40],[0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48,0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50],[0x51,0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a,0x5b,0x5c,0x5d,0x5e,0x5f,0x60],[0x61,0x62,0x63,0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c,0x6d,0x6e,0x6f,0x70],[0x71,0x72,0x73,0x74,0x75,0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e,0x7f,0x80],[0x81,0x82,0x83,0x84,0x85,0x86,0x87,0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestDesktopResources=[new ig['Image']('media/graphics/backgrounds/desktop/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.levels.test-mobile')['requires']('impact.image','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.pointer','game.entities.buttons.button-sound','game.entities.test-control')['defines'](function(){
LevelTestMobile={
'entities':[{
'type':'EntityBrandingLogoPlaceholder','x':0xd8,'y':0x224,'settings':{
'div_layer_name':'layer_mainmenu','centralize':'true'
}
},{
'type':'EntityButtonMoreGames','x':0xee,'y':0x271,'settings':{
'div_layer_name':'layer_moregames_mainmenu'
}
},{
'type':'EntityPointer','x':0x1bc,'y':0xc0
},{
'type':'EntityButtonSound','x':0xf5,'y':0x1ea
},{
'type':'EntityTestControl','x':0x0,'y':0x0
}],'layer':[{
'name':'background','width':0x9,'height':0x10,'linkWithCollision':!0x1,'visible':0x1,'tilesetName':'media/graphics/backgrounds/mobile/background.jpg','repeat':!0x1,'preRender':!0x0,'distance':'1','tilesize':0x3c,'foreground':!0x1,'data':[[0x1,0x2,0x3,0x4,0x5,0x6,0x7,0x8,0x9],[0xa,0xb,0xc,0xd,0xe,0xf,0x10,0x11,0x12],[0x13,0x14,0x15,0x16,0x17,0x18,0x19,0x1a,0x1b],[0x1c,0x1d,0x1e,0x1f,0x20,0x21,0x22,0x23,0x24],[0x25,0x26,0x27,0x28,0x29,0x2a,0x2b,0x2c,0x2d],[0x2e,0x2f,0x30,0x31,0x32,0x33,0x34,0x35,0x36],[0x37,0x38,0x39,0x3a,0x3b,0x3c,0x3d,0x3e,0x3f],[0x40,0x41,0x42,0x43,0x44,0x45,0x46,0x47,0x48],[0x49,0x4a,0x4b,0x4c,0x4d,0x4e,0x4f,0x50,0x51],[0x52,0x53,0x54,0x55,0x56,0x57,0x58,0x59,0x5a],[0x5b,0x5c,0x5d,0x5e,0x5f,0x60,0x61,0x62,0x63],[0x64,0x65,0x66,0x67,0x68,0x69,0x6a,0x6b,0x6c],[0x6d,0x6e,0x6f,0x70,0x71,0x72,0x73,0x74,0x75],[0x76,0x77,0x78,0x79,0x7a,0x7b,0x7c,0x7d,0x7e],[0x7f,0x80,0x81,0x82,0x83,0x84,0x85,0x86,0x87],[0x88,0x89,0x8a,0x8b,0x8c,0x8d,0x8e,0x8f,0x90]]
}]
};
LevelTestMobileResources=[new ig['Image']('media/graphics/backgrounds/mobile/background.jpg')];

});
ig['baked']=!0x0;
ig['module']('game.entities.block-white')['requires']('impact.entity')['defines'](function(){
EntityBlockWhite=ig['Entity']['extend']({
'zIndex':0x69,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['NONE'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1b,0x1b),'fillColor':null,'animSheet':new ig['AnimationSheet']('media/graphics/game/block/white.png',0x1b,0x1b),'board':null,'init':function(_0x15985f,_0x4d3858,_0x2a2954){
this['parent'](_0x15985f,_0x4d3858,_0x2a2954);
this['addAnim']('normal',0.1,[0x0]);
this['currentAnim']=this['anims']['normal'];
this['currentAnim']['alpha']=0x1;
this['rotateAngle']=Math['random']();
0x32<0x64*Math['random']()&&(this['rotateAngle']*=-0x1);
this['maxVel']['y']=0x2710;
this['maxVel']['x']=0x2710;
this['accel']['y']=0x1f4;
_0x15985f=Math['floor'](-0xc8*Math['random']()-0xc8);
this['vel']['y']=_0x15985f;
_0x15985f=Math['floor'](0x64*Math['random']()+0x32);
this['vel']['x']=_0x15985f;
0x32<0x64*Math['random']()&&(this['vel']['x']*=-0x1);
'easy'===this['board']['mode']?(this['thisScale']=0x2,this['scaling']=0.02):(this['thisScale']=0x1,this['scaling']=0.01);

},'update':function(){
!0x1===this['board']['stageControl']['home']&&!0x1===this['board']['stageControl']['pause']&&!0x1===this['board']['stageControl']['setting']&&(this['parent'](),this['currentAnim']['angle']+=this['rotateAngle'],this['thisScale']-=this['scaling'],0.05>this['thisScale']&&this['kill'](),this['setScale'](this['thisScale'],this['thisScale']));

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.block-black')['requires']('impact.entity')['defines'](function(){
EntityBlockBlack=ig['Entity']['extend']({
'zIndex':0x69,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['NONE'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1b,0x1b),'fillColor':null,'animSheet':new ig['AnimationSheet']('media/graphics/game/block/black.png',0x1b,0x1b),'board':null,'init':function(_0x4aea21,_0xf54599,_0x2bce93){
this['parent'](_0x4aea21,_0xf54599,_0x2bce93);
this['addAnim']('normal',0.1,[0x0]);
this['currentAnim']=this['anims']['normal'];
this['currentAnim']['alpha']=0x1;
this['rotateAngle']=Math['random']();
0x32<0x64*Math['random']()&&(this['rotateAngle']*=-0x1);
this['maxVel']['y']=0x2710;
this['maxVel']['x']=0x2710;
this['accel']['y']=0x1f4;
_0x4aea21=Math['floor'](-0xc8*Math['random']()-0xc8);
this['vel']['y']=_0x4aea21;
_0x4aea21=Math['floor'](0x64*Math['random']()+0x32);
this['vel']['x']=_0x4aea21;
0x32<0x64*Math['random']()&&(this['vel']['x']*=-0x1);
'easy'===this['board']['mode']?(this['thisScale']=0x2,this['scaling']=0.02):(this['thisScale']=0x1,this['scaling']=0.01);

},'update':function(){
!0x1===this['board']['stageControl']['home']&&!0x1===this['board']['stageControl']['pause']&&!0x1===this['board']['stageControl']['setting']&&(this['parent'](),this['currentAnim']['angle']+=this['rotateAngle'],this['thisScale']-=this['scaling'],0.05>this['thisScale']&&this['kill'](),this['setScale'](this['thisScale'],this['thisScale']));

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.block')['requires']('impact.entity','plugins.data.vector','game.entities.block-white','game.entities.block-black')['defines'](function(){
EntityBlock=ig['Entity']['extend']({
'zIndex':0x64,'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1b,0x1b),'fillColor':null,'whiteImage':new ig['Image']('media/graphics/game/block/white.png'),'blackImage':new ig['Image']('media/graphics/game/block/black.png'),'redImage':new ig['Image']('media/graphics/game/block/red.png'),'yellowImage':new ig['Image']('media/graphics/game/block/yellow.png'),'flagImage':new ig['Image']('media/graphics/game/block/icons/flag.png'),'boomImage':new ig['Image']('media/graphics/game/block/icons/boom.png'),'unseeImage':new ig['Image']('media/graphics/game/block/icons/unsee-bomb.png'),'wrongImage':new ig['Image']('media/graphics/game/block/icons/wrong-flag.png'),'board':null,'colorWhite':null,'number':0x0,'isBomb':!0x1,'nearBlock':null,'bombNumber':0x0,'isFlag':!0x1,'flagSound':'flagSound','unflagSound':'unflagSound','openSound':'openSound','open2Sound':'open2Sound','open3Sound':'open3Sound','init':function(_0x32bb34,_0x1cf7be,_0x2fb395){
this['parent'](_0x32bb34,_0x1cf7be,_0x2fb395);
this['lock']=!0x0;
this['press']=!0x1;
this['nearBlock']=[null,null,null,null,null,null,null,null];
this['flagTimer']=0x0;
this['flagingTime']=0x14;
this['timer']=new ig['Timer']();
this['timeNeed']=0.5;
'easy'===this['board']['mode']&&(this['size']['x']*=1.5,this['size']['y']*=1.5);

},'clicked':function(){
!0x1===this['board']['stageControl']['end']&&!0x0===this['lock']&&(!0x1===this['board']['stageControl']['pause']&&!0x1===this['board']['stageControl']['home']&&!0x1===this['board']['stageControl']['setting'])&&(ig['ua']['mobile']?!0x0===this['board']['stageControl']['popup']?null!==this['board']['stageControl']['selectedBlock']&&(this['board']['stageControl']['selectedBlock']=null,this['board']['stageControl']['popup']=!0x1,this['board']['stageControl']['pointPopUp']['x']=-0x3e8,this['board']['stageControl']['pointPopUp']['y']=-0x3e8,this['board']['stageControl']['cancleClick']=!0x0):!0x0===this['board']['stageControl']['cancleClick']&&(this['board']['stageControl']['cancleClick']=!0x1):(this['press']=!0x0,this['timer']['reset'](),!0x1===this['board']['stageControl']['restartBotton']['shock']&&(this['board']['stageControl']['restartBotton']['shock']=!0x0,this['board']['stageControl']['restartBotton']['timer']['reset']())));

},'clicking':function(){
!0x1===this['board']['stageControl']['end']&&!0x1===this['board']['stageControl']['pause']&&(!0x1===this['board']['stageControl']['home']&&!0x1===this['board']['stageControl']['setting'])&&(ig['ua']['mobile']&&!0x0===this['lock']&&!0x1===this['board']['stageControl']['cancleClick']?(this['board']['stageControl']['selectedBlock']=this,this['board']['stageControl']['popup']=!0x0,!0x1===this['board']['stageControl']['restartBotton']['shock']&&(this['board']['stageControl']['restartBotton']['shock']=!0x0)):this['timer']['delta']()>=this['timeNeed']&&!0x0===this['press']&&!0x0===this['lock']&&(this['isFlag']=!this['isFlag'],!0x0===this['isFlag']?(this['board']['minusFlagCount'](),ig['soundHandler']['sfxPlayer']['play'](this['unflagSound']),ig['soundHandler']['sfxPlayer']['play'](this['flagSound'])):(this['board']['plusFlagCount'](),ig['soundHandler']['sfxPlayer']['play'](this['unflagSound'])),this['timer']['reset'](),this['press']=!0x1,this['released'](),this['board']['stageControl']['restartBotton']['shock']=!0x1));

},'released':function(){
!0x1===this['board']['stageControl']['end']&&!0x1===this['board']['stageControl']['pause']&&(!0x1===this['board']['stageControl']['home']&&!0x1===this['board']['stageControl']['setting'])&&(!0x0===this['press']&&(!0x0===this['lock']&&!0x1===this['isFlag']&&this['playOpenSound'](),this['openBlock']()),this['board']['stageControl']['restartBotton']['shock']=!0x1);

},'update':function(){
this['parent']();

},'draw':function(){
if(!0x1===this['board']['stageControl']['home'])if(this['parent'](),!0x1===this['board']['stageControl']['pause']&&!0x1===this['board']['stageControl']['setting']){
if(!0x0===this['lock']&&!0x1===this['colorWhite']&&!0x1===this['isFlag']&&!0x1===this['board']['stageControl']['end'])if('easy'===this['board']['mode']){
var _0x59f0d9=ig['system']['context'];
_0x59f0d9['drawImage'](this['blackImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['blackImage']['width'],1.5*this['blackImage']['height']);

}else this['blackImage']['draw'](this['pos']['x'],this['pos']['y']);
else!0x0===this['lock']&&!0x0===this['colorWhite']&&!0x1===this['isFlag']&&!0x1===this['board']['stageControl']['end']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['whiteImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['whiteImage']['width'],1.5*this['whiteImage']['height'])):this['whiteImage']['draw'](this['pos']['x'],this['pos']['y']):!0x1===this['lock']&&!0x0===this['isBomb']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['redImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['redImage']['width'],1.5*this['redImage']['height']),_0x59f0d9['drawImage'](this['boomImage']['data'],this['pos']['x']+5.25,this['pos']['y']+0x6,1.5*this['boomImage']['width'],1.5*this['boomImage']['height'])):(this['redImage']['draw'](this['pos']['x'],this['pos']['y']),this['boomImage']['draw'](this['pos']['x']+3.5,this['pos']['y']+0x4)):!0x0===this['lock']&&!0x0===this['isFlag']&&!0x1===this['board']['stageControl']['end']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['yellowImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['yellowImage']['width'],1.5*this['yellowImage']['height']),_0x59f0d9['drawImage'](this['flagImage']['data'],this['pos']['x']+5.25,this['pos']['y']+0x6,1.5*this['flagImage']['width'],1.5*this['flagImage']['height'])):(this['yellowImage']['draw'](this['pos']['x'],this['pos']['y']),this['flagImage']['draw'](this['pos']['x']+3.5,this['pos']['y']+0x4)):!0x0===this['lock']&&!0x1===this['colorWhite']&&!0x1===this['isFlag']&&!0x0===this['board']['stageControl']['end']&&!0x0===this['isBomb']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['blackImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['blackImage']['width'],1.5*this['blackImage']['height']),_0x59f0d9['drawImage'](this['unseeImage']['data'],this['pos']['x']+5.25,this['pos']['y']+0x6,1.5*this['unseeImage']['width'],1.5*this['unseeImage']['height'])):(this['blackImage']['draw'](this['pos']['x'],this['pos']['y']),this['unseeImage']['draw'](this['pos']['x']+3.5,this['pos']['y']+0x4)):!0x0===this['lock']&&!0x0===this['colorWhite']&&!0x1===this['isFlag']&&!0x0===this['board']['stageControl']['end']&&!0x0===this['isBomb']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['whiteImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['whiteImage']['width'],1.5*this['whiteImage']['height']),_0x59f0d9['drawImage'](this['unseeImage']['data'],this['pos']['x']+5.25,this['pos']['y']+0x6,1.5*this['unseeImage']['width'],1.5*this['unseeImage']['height'])):(this['whiteImage']['draw'](this['pos']['x'],this['pos']['y']),this['unseeImage']['draw'](this['pos']['x']+3.5,this['pos']['y']+0x4)):!0x0===this['lock']&&!0x0===this['isFlag']&&!0x0===this['board']['stageControl']['end']&&!0x1===this['isBomb']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['yellowImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['yellowImage']['width'],1.5*this['yellowImage']['height']),_0x59f0d9['drawImage'](this['wrongImage']['data'],this['pos']['x']+5.25,this['pos']['y']+0x6,1.5*this['wrongImage']['width'],1.5*this['wrongImage']['height'])):(this['yellowImage']['draw'](this['pos']['x'],this['pos']['y']),this['wrongImage']['draw'](this['pos']['x']+3.5,this['pos']['y']+0x4)):!0x0===this['lock']&&!0x0===this['isFlag']&&!0x0===this['board']['stageControl']['end']&&!0x0===this['isBomb']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['yellowImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['yellowImage']['width'],1.5*this['yellowImage']['height']),_0x59f0d9['drawImage'](this['unseeImage']['data'],this['pos']['x']+5.25,this['pos']['y']+0x6,1.5*this['unseeImage']['width'],1.5*this['unseeImage']['height'])):(this['yellowImage']['draw'](this['pos']['x'],this['pos']['y']),this['unseeImage']['draw'](this['pos']['x']+3.5,this['pos']['y']+0x4)):!0x0===this['lock']&&!0x1===this['colorWhite']&&!0x1===this['isFlag']&&!0x0===this['board']['stageControl']['end']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['blackImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['blackImage']['width'],1.5*this['blackImage']['height'])):this['blackImage']['draw'](this['pos']['x'],this['pos']['y']):!0x0===this['lock']&&!0x0===this['colorWhite']&&(!0x1===this['isFlag']&&!0x0===this['board']['stageControl']['end'])&&('easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['whiteImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['whiteImage']['width'],1.5*this['whiteImage']['height'])):this['whiteImage']['draw'](this['pos']['x'],this['pos']['y']));
!0x1===this['lock']&&!0x1===this['isBomb']&&0x0<this['bombNumber']&&('easy'===this['board']['mode']?(ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='34px\x20font',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['bombNumber'],this['pos']['x']+this['size']['x']/0x2+0x1,this['pos']['y']+this['size']['y']/0x2+0x7*1.65)):(ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='20px\x20font',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](this['bombNumber'],this['pos']['x']+this['size']['x']/0x2+1.5,this['pos']['y']+this['size']['y']/0x2+0x7)));
ig['ua']['mobile']&&this['board']['stageControl']['selectedBlock']===this&&(_0x59f0d9=ig['system']['context'],_0x59f0d9['save'](),_0x59f0d9['fillStyle']='rgba(255,255,255,1)',_0x59f0d9['strokeStyle']='rgba(255,255,255,1)',_0x59f0d9['beginPath'](),_0x59f0d9['rect'](this['pos']['x'],this['pos']['y'],this['size']['x'],0x3),_0x59f0d9['stroke'](),_0x59f0d9['fill'](),_0x59f0d9['beginPath'](),_0x59f0d9['rect'](this['pos']['x']+this['size']['x']-0x3,this['pos']['y'],0x3,this['size']['y']),_0x59f0d9['stroke'](),_0x59f0d9['fill'](),_0x59f0d9['beginPath'](),_0x59f0d9['rect'](this['pos']['x'],this['pos']['y']+this['size']['y']-0x3,this['size']['x'],0x3),_0x59f0d9['stroke'](),_0x59f0d9['fill'](),_0x59f0d9['beginPath'](),_0x59f0d9['rect'](this['pos']['x'],this['pos']['y'],0x3,this['size']['y']),_0x59f0d9['stroke'](),_0x59f0d9['fill'](),_0x59f0d9['restore']());

}else!0x0===this['board']['stageControl']['pause']&&(!0x1===this['colorWhite']?'easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['blackImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['blackImage']['width'],1.5*this['blackImage']['height'])):this['blackImage']['draw'](this['pos']['x'],this['pos']['y']):!0x0===this['colorWhite']&&('easy'===this['board']['mode']?(_0x59f0d9=ig['system']['context'],_0x59f0d9['drawImage'](this['whiteImage']['data'],this['pos']['x'],this['pos']['y'],1.5*this['whiteImage']['width'],1.5*this['whiteImage']['height'])):this['whiteImage']['draw'](this['pos']['x'],this['pos']['y'])));

},'openBlock':function(){
!0x0===this['lock']&&!0x1===this['isFlag']&&(this['lock']=!0x1,this['checkAround'](),ig['ua']['mobile']?0x0<this['bombNumber']&&(!0x0===this['colorWhite']?ig['game']['spawnEntity'](EntityBlockWhite,this['pos']['x'],this['pos']['y'],{
'board':this['board']
}):ig['game']['spawnEntity'](EntityBlockBlack,this['pos']['x'],this['pos']['y'],{
'board':this['board']
})):!0x0===this['colorWhite']?ig['game']['spawnEntity'](EntityBlockWhite,this['pos']['x'],this['pos']['y'],{
'board':this['board']
}):ig['game']['spawnEntity'](EntityBlockBlack,this['pos']['x'],this['pos']['y'],{
'board':this['board']
}),ig['game']['sortEntitiesDeferred'](),!0x1===this['board']['firstOpen']?(this['board']['centerPure']=this['number'],this['board']['firstOpen']=!0x0,this['board']['pureSet'](),this['board']['timer']['reset']()):(0x0===this['bombNumber']&&!0x1===this['isBomb']&&this['openAround'](),this['board']['checkGameEnd'](this['isBomb'])));

},'parLink':function(){
this['allBlockOnBoard']=ig['game']['getEntitiesByType'](EntityBlock);
if(0x0===this['number']%this['board']['law'])if(this['number']<this['board']['law']){
for(var _0x1ba0ac=this['number']+this['board']['law'],_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x4]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x6]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x7]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else if(this['number']>=(this['board']['colamn']-0x1)*this['board']['law']&&this['number']<this['board']['law']*this['board']['colamn']){
_0x1ba0ac=this['number']-this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x3]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x5]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x6]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else{
_0x1ba0ac=this['number']-this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x3]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x4]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x5]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x6]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x7]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else if(this['number']%this['board']['law']===this['board']['law']-0x1)if(this['number']<this['board']['law']){
_0x1ba0ac=this['number']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x1]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x2]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x4]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else if(this['number']>=(this['board']['colamn']-0x1)*this['board']['law']&&this['number']<this['board']['law']*this['board']['colamn']){
_0x1ba0ac=this['number']-this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x0]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x1]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x3]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else{
_0x1ba0ac=this['number']-this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x0]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x1]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x2]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x3]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x4]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else if(this['number']<this['board']['law']){
_0x1ba0ac=this['number']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x1]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x2]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x4]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x6]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x7]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else if(this['number']>=(this['board']['colamn']-0x1)*this['board']['law']&&this['number']<this['board']['law']*this['board']['colamn']){
_0x1ba0ac=this['number']-this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x0]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x1]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x3]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x5]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x6]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}else{
_0x1ba0ac=this['number']-this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x0]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x1]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']-0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x2]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x3]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law'];
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x4]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']-this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x5]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x6]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}_0x1ba0ac=this['number']+this['board']['law']+0x1;
for(_0x4c1aa8=0x0;
_0x4c1aa8<this['allBlockOnBoard']['length'];
_0x4c1aa8++)if(_0x4c1aa8===_0x1ba0ac){
this['nearBlock'][0x7]=this['allBlockOnBoard'][_0x4c1aa8];
break;

}
}
},'checkAround':function(){
null!==this['nearBlock'][0x0]&&!0x0===this['nearBlock'][0x0]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x1]&&!0x0===this['nearBlock'][0x1]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x2]&&!0x0===this['nearBlock'][0x2]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x3]&&!0x0===this['nearBlock'][0x3]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x4]&&!0x0===this['nearBlock'][0x4]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x5]&&!0x0===this['nearBlock'][0x5]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x6]&&!0x0===this['nearBlock'][0x6]['isBomb']&&(this['bombNumber']+=0x1);
null!==this['nearBlock'][0x7]&&!0x0===this['nearBlock'][0x7]['isBomb']&&(this['bombNumber']+=0x1);

},'openAround':function(){
null!==this['nearBlock'][0x0]&&!0x0===this['nearBlock'][0x0]['lock']&&this['nearBlock'][0x0]['openBlock']();
null!==this['nearBlock'][0x1]&&!0x0===this['nearBlock'][0x1]['lock']&&this['nearBlock'][0x1]['openBlock']();
null!==this['nearBlock'][0x2]&&!0x0===this['nearBlock'][0x2]['lock']&&this['nearBlock'][0x2]['openBlock']();
null!==this['nearBlock'][0x3]&&!0x0===this['nearBlock'][0x3]['lock']&&this['nearBlock'][0x3]['openBlock']();
null!==this['nearBlock'][0x4]&&!0x0===this['nearBlock'][0x4]['lock']&&this['nearBlock'][0x4]['openBlock']();
null!==this['nearBlock'][0x5]&&!0x0===this['nearBlock'][0x5]['lock']&&this['nearBlock'][0x5]['openBlock']();
null!==this['nearBlock'][0x6]&&!0x0===this['nearBlock'][0x6]['lock']&&this['nearBlock'][0x6]['openBlock']();
null!==this['nearBlock'][0x7]&&!0x0===this['nearBlock'][0x7]['lock']&&this['nearBlock'][0x7]['openBlock']();

},'playOpenSound':function(){
var _0x35302d=Math['floor'](0x4*Math['random']()+0x1);
0x1===_0x35302d||0x4===_0x35302d?ig['soundHandler']['sfxPlayer']['play'](this['openSound']):0x2===_0x35302d?ig['soundHandler']['sfxPlayer']['play'](this['open2Sound']):0x3===_0x35302d&&ig['soundHandler']['sfxPlayer']['play'](this['open3Sound']);

},'mobileOpen':function(){
!0x0===this['lock']&&!0x1===this['isFlag']&&this['playOpenSound']();
this['openBlock']();
this['board']['stageControl']['restartBotton']['shock']=!0x1;
this['board']['stageControl']['selectedBlock']=null;
this['board']['stageControl']['popup']=!0x1;
this['board']['stageControl']['pointPopUp']['x']=-0x3e8;
this['board']['stageControl']['pointPopUp']['y']=-0x3e8;

},'mobileFlag':function(){
!0x0===this['lock']&&(this['isFlag']=!this['isFlag'],!0x0===this['isFlag']?(this['board']['minusFlagCount'](),ig['soundHandler']['sfxPlayer']['play'](this['unflagSound']),ig['soundHandler']['sfxPlayer']['play'](this['flagSound'])):(this['board']['plusFlagCount'](),ig['soundHandler']['sfxPlayer']['play'](this['unflagSound'])),this['board']['stageControl']['restartBotton']['shock']=!0x1,this['board']['stageControl']['selectedBlock']=null,this['board']['stageControl']['popup']=!0x1,this['board']['stageControl']['pointPopUp']['x']=-0x3e8,this['board']['stageControl']['pointPopUp']['y']=-0x3e8);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.board')['requires']('impact.entity','game.entities.block')['defines'](function(){
EntityBoard=ig['Entity']['extend']({
'zIndex':0xa,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'imageE':new ig['Image']('media/graphics/game/board/9x9.png'),'imageN':new ig['Image']('media/graphics/game/board/16x16.png'),'imageH':new ig['Image']('media/graphics/game/board/30x16.png'),'stageControl':null,'mode':null,'init':function(_0x277108,_0x1d3eb9,_0x36aac1){
this['parent'](_0x277108,_0x1d3eb9,_0x36aac1);
this['bombNumber']=this['law']=this['colamn']=0x0;
this['centerPure']=-0x1;
this['isWin']=this['firstOpen']=!0x1;
this['counterEnd']=0x3e8;
this['timer']=new ig['Timer']();
this['timeCount']=this['countFlag']=0x0;
this['farY']=this['farX']=0x1b;
this['startX']=0x11;
this['startY']=0x14;

},'update':function(){
this['parent']();

},'draw':function(){
!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&(this['parent'](),'easy'===this['mode']?ig['system']['context']['drawImage'](this['imageE']['data'],this['pos']['x']-this['imageE']['width']/0x4,this['pos']['y'],1.5*this['imageE']['width'],1.5*this['imageE']['height']):'normal'===this['mode']?this['imageN']['draw'](this['pos']['x'],this['pos']['y']):'hard'===this['mode']&&this['imageH']['draw'](this['pos']['x'],this['pos']['y']));
!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&(ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='40px\x20font',ig['system']['context']['textAlign']='right',-0x63>this['countFlag']?ig['system']['context']['fillText']('-99',0x1ae,0x2d):ig['system']['context']['fillText'](this['countFlag'],0x1ae,0x2d),!0x0===this['firstOpen']&&!0x1===this['stageControl']['end']&&(this['timeCount']=this['timer']['delta'](),0x270f<this['timeCount']&&(this['timeCount']=0x270f)),0x3e7<this['timeCount']?(ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='30px\x20font',ig['system']['context']['textAlign']='right',ig['system']['context']['fillText'](Math['floor'](this['timeCount']),0x262,0x28)):(ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='40px\x20font',ig['system']['context']['textAlign']='right',ig['system']['context']['fillText'](Math['floor'](this['timeCount']),0x262,0x2d)));

},'startSet':function(){
this['settingBoard'](this['mode']);
console['log']('MODE\x20:\x20'+this['mode']);
this['swicthColor']=!0x0;
for(var _0x5488e6=this['runNumber']=0x0,_0x1a4f92=[],_0x3f9b43=[],_0x29b397=this['colamn']*this['law'],_0xc32593=0x1;
_0xc32593<=_0x29b397;
_0xc32593++)_0x3f9b43['push'](_0xc32593);
for(_0x29b397=0x0;
_0x29b397<this['bombNumber'];
_0x29b397++)_0xc32593=Math['floor'](Math['random']()*_0x3f9b43['length'])+0x1,_0x1a4f92['push'](_0x3f9b43[_0xc32593-0x1]),_0x3f9b43['splice'](_0xc32593-0x1,0x1);
for(_0x3f9b43=0x0;
_0x3f9b43<this['colamn'];
_0x3f9b43++){
for(_0x29b397=0x0;
_0x29b397<this['law'];
_0x29b397++){
for(var _0xc32593=!0x1,_0x3bf705=0x0;
_0x3bf705<=_0x1a4f92['length'];
_0x3bf705++)_0x5488e6===_0x1a4f92[_0x3bf705]&&(_0xc32593=!0x0);
!0x1===_0xc32593?(ig['game']['spawnEntity'](EntityBlock,this['pos']['x']+this['startX']+this['farX']*_0x3f9b43,this['pos']['y']+this['startY']+this['farY']*_0x29b397,{
'board':this,'colorWhite':this['swicthColor'],'number':this['runNumber']
}),this['runNumber']+=0x1):!0x0===_0xc32593&&(ig['game']['spawnEntity'](EntityBlock,this['pos']['x']+this['startX']+this['farX']*_0x3f9b43,this['pos']['y']+this['startY']+this['farY']*_0x29b397,{
'board':this,'colorWhite':this['swicthColor'],'isBomb':!0x0,'number':this['runNumber']
}),this['runNumber']+=0x1);
_0x5488e6+=0x1;
this['swicthColor']=!this['swicthColor'];

}0x10===this['law']&&(this['swicthColor']=!this['swicthColor']);

}this['blockList']=ig['game']['getEntitiesByType'](EntityBlock);
for(_0x3f9b43=0x0;
_0x3f9b43<this['blockList']['length'];
_0x3f9b43++)this['blockList'][_0x3f9b43]['parLink']();
this['counterEnd']=this['law']*this['colamn']-this['bombNumber'];
ig['game']['sortEntitiesDeferred']();

},'pureSet':function(){
this['clear']();
this['settingBoard'](this['mode']);
this['swicthColor']=!0x0;
for(var _0x4a8041=this['runNumber']=0x0,_0x53ff7d=[],_0x290d6e=[],_0x35f673=[this['centerPure']-this['law']-0x1,this['centerPure']-0x1,this['centerPure']+this['law']-0x1,this['centerPure']-this['law'],this['centerPure'],this['centerPure']+this['law'],this['centerPure']-this['law']+0x1,this['centerPure']+0x1,this['centerPure']+this['law']+0x1],_0x539eaa=this['colamn']*this['law'],_0x1f69bd=0x0;
_0x1f69bd<=_0x539eaa-0x1;
_0x1f69bd++)_0x290d6e['push'](_0x1f69bd);
for(_0x539eaa=0x0;
_0x539eaa<this['bombNumber'];
_0x539eaa++){
do _0x1f69bd=Math['floor'](Math['random']()*_0x290d6e['length'])+0x1;
while(_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x0]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x1]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x2]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x3]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x4]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x5]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x6]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x7]||_0x290d6e[_0x1f69bd-0x1]===_0x35f673[0x8]);
_0x53ff7d['push'](_0x290d6e[_0x1f69bd-0x1]);
_0x290d6e['splice'](_0x1f69bd-0x1,0x1);

}for(_0x290d6e=0x0;
_0x290d6e<this['colamn'];
_0x290d6e++){
for(_0x35f673=0x0;
_0x35f673<this['law'];
_0x35f673++){
_0x539eaa=!0x1;
for(_0x1f69bd=0x0;
_0x1f69bd<=_0x53ff7d['length'];
_0x1f69bd++)_0x4a8041===_0x53ff7d[_0x1f69bd]&&(_0x539eaa=!0x0);
!0x1===_0x539eaa?(ig['game']['spawnEntity'](EntityBlock,this['pos']['x']+this['startX']+this['farX']*_0x290d6e,this['pos']['y']+this['startY']+this['farY']*_0x35f673,{
'board':this,'colorWhite':this['swicthColor'],'number':this['runNumber']
}),this['runNumber']+=0x1):!0x0===_0x539eaa&&(ig['game']['spawnEntity'](EntityBlock,this['pos']['x']+this['startX']+this['farX']*_0x290d6e,this['pos']['y']+this['startY']+this['farY']*_0x35f673,{
'board':this,'colorWhite':this['swicthColor'],'isBomb':!0x0,'number':this['runNumber']
}),this['runNumber']+=0x1);
_0x4a8041+=0x1;
this['swicthColor']=!this['swicthColor'];

}0x10===this['law']&&(this['swicthColor']=!this['swicthColor']);

}this['blockList']=ig['game']['getEntitiesByType'](EntityBlock);
for(_0x290d6e=0x0;
_0x290d6e<this['blockList']['length'];
_0x290d6e++)this['blockList'][_0x290d6e]['parLink']();
this['counterEnd']=this['law']*this['colamn']-this['bombNumber'];
this['blockList'][this['centerPure']]['openBlock']();
ig['game']['sortEntitiesDeferred']();

},'clear':function(){
this['blockList']=ig['game']['getEntitiesByType'](EntityBlock);
for(var _0x4eff0f=0x0;
_0x4eff0f<this['blockList']['length'];
_0x4eff0f++)this['blockList'][_0x4eff0f]['kill']();
this['blackList']=ig['game']['getEntitiesByType'](EntityBlockBlack);
for(_0x4eff0f=0x0;
_0x4eff0f<this['blackList']['length'];
_0x4eff0f++)this['blackList'][_0x4eff0f]['kill']();
this['whiteList']=ig['game']['getEntitiesByType'](EntityBlockWhite);
for(_0x4eff0f=0x0;
_0x4eff0f<this['whiteList']['length'];
_0x4eff0f++)this['whiteList'][_0x4eff0f]['kill']();

},'allOpen':function(){
this['blockList']=ig['game']['getEntitiesByType'](EntityBlock);
for(var _0x51a915=0x0;
_0x51a915<this['blockList']['length'];
_0x51a915++)!0x1===this['blockList'][_0x51a915]['isBomb']&&this['blockList'][_0x51a915]['openBlock']();

},'settingBoard':function(_0x9912a4){
this['clear']();
'easy'===_0x9912a4?(this['law']=this['colamn']=0x9,this['bombNumber']=0xa,this['pos']['x']=339.5,this['pos']['y']=0x55,this['farX']=40.365,this['farY']=40.5,this['startX']=-0x2a,this['startY']=31.5):'normal'===_0x9912a4?(this['law']=this['colamn']=0x10,this['bombNumber']=0x28,this['pos']['x']=0xf7,this['pos']['y']=0x3c,this['farY']=this['farX']=0x1b,this['startX']=0x11,this['startY']=0x15):'hard'===_0x9912a4?(this['colamn']=0x1e,this['law']=0x10,this['bombNumber']=0x63,this['pos']['x']=0x3a,this['pos']['y']=0x3c,this['farY']=this['farX']=0x1b,this['startX']=0x11,this['startY']=0x15):console['log']('Nope\x20wrong\x20word\x20mode');
this['countFlag']=this['bombNumber'];

},'checkGameEnd':function(_0xed5cd9){
!0x1===_0xed5cd9?(this['counterEnd']-=0x1,0x0>=this['counterEnd']&&(this['isWin']=!0x0,this['stageControl']['gameEnd'](this['isWin'],this['timeCount']))):!0x0===_0xed5cd9&&(this['isWin']=!0x1,this['stageControl']['gameEnd'](this['isWin'],this['timeCount']));

},'reset':function(){
this['clear']();
this['bombNumber']=this['law']=this['colamn']=0x0;
this['startSet']();
this['centerPure']=-0x1;
this['isWin']=this['firstOpen']=!0x1;
this['counterEnd']=0x3e8;
this['stageControl']['end']=!0x1;
this['timer']['reset']();
this['timeCount']=0x0;
this['farY']=this['farX']=0x1b;
this['startX']=0x11;
this['startY']=0x14;

},'plusFlagCount':function(){
this['countFlag']+=0x1;

},'minusFlagCount':function(){
this['countFlag']-=0x1;

},'pauseTime':function(){
this['timer']['pause']();

},'unpauseTime':function(){
this['timer']['unpause']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.restart-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityRestartButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x28,0x27),'fillColor':null,'smileImage':new ig['Image']('media/graphics/game/face/smiling.png'),'coolImage':new ig['Image']('media/graphics/game/face/cool.png'),'deadImage':new ig['Image']('media/graphics/game/face/dead.png'),'shockImage':new ig['Image']('media/graphics/game/face/shock.png'),'zIndex':0xc8,'stageControl':null,'resetSound':'resetSound','init':function(_0x493603,_0x2059ef,_0x568568){
this['parent'](_0x493603,_0x2059ef,_0x568568);
this['pos']['x']=(0x3c0-this['size']['x'])/0x2;
this['pos']['y']=0xa;
this['shock']=!0x1;
this['timer']=new ig['Timer']();
this['shockTime']=0.5;

},'clicked':function(){
if(!0x1===this['stageControl']['pause']&&!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x1===this['stageControl']['end']){
var _0xf6b1ea=this['pos']['y'];
this['tween']({
'pos':{
'y':this['pos']['y']+0x5
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0xf6b1ea
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['board']['reset']();
ig['soundHandler']['sfxPlayer']['play'](this['resetSound']);

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['shock']&&this['timer']['delta']()>=this['shockTime']&&(this['timer']['reset'](),this['shock']=!0x1);

},'draw':function(){
this['parent']();
!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&(!0x0===this['stageControl']['end']?!0x0===this['stageControl']['board']['isWin']?this['coolImage']['draw'](this['pos']['x'],this['pos']['y']):!0x1===this['stageControl']['board']['isWin']&&this['deadImage']['draw'](this['pos']['x'],this['pos']['y']):!0x1===this['stageControl']['end']&&!0x0===this['shock']?this['shockImage']['draw'](this['pos']['x'],this['pos']['y']):!0x1===this['stageControl']['end']&&!0x1===this['shock']&&this['smileImage']['draw'](this['pos']['x'],this['pos']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.pause-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityPauseButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x27,0x27),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/pause.png'),'zIndex':0xc8,'stageControl':null,'init':function(_0x564fd5,_0x1adb8d,_0x50203b){
this['parent'](_0x564fd5,_0x1adb8d,_0x50203b);
this['pos']['x']=0x38f;
this['pos']['y']=0xa;

},'clicked':function(){
!0x1===this['stageControl']['pause']&&!0x1===this['stageControl']['home']&&(!0x1===this['stageControl']['setting']&&!0x1===this['stageControl']['end'])&&this['work']();

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();

},'draw':function(){
!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&(this['parent'](),this['image']['draw'](this['pos']['x'],this['pos']['y']));

},'work':function(){
var _0xf9367a=this['pos']['y'];
this['tween']({
'pos':{
'y':this['pos']['y']+0x5
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0xf9367a
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['gamePause']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.unpause-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityUnpauseButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/resume.png'),'zIndex':0x136,'pausedPage':null,'init':function(_0x1c8b5a,_0x22c5a3,_0x41cf7f){
this['parent'](_0x1c8b5a,_0x22c5a3,_0x41cf7f);
this['pos']['x']=this['pausedPage']['pos']['x']+455.5;
this['pos']['y']=this['pausedPage']['pos']['y']+0x13b;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['pausedPage']['stageControl']['pause']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['pausedPage']['enable']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['pausedPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['pausedPage']['pos']['x']+455.5);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&!0x1===this['pausedPage']['stageControl']['firstPlay']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x559ab4=this['pos']['y']+0x5,_0x5fea81=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x559ab4
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x5fea81
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
this['pausedPage']['outPlay']();
!0x0===this['pausedPage']['stageControl']['tutorialPage']['enable']&&this['pausedPage']['stageControl']['tutorialPage']['outOk']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.fakeground')['requires']('impact.entity')['defines'](function(){
EntityFakeground=ig['Entity']['extend']({
'zIndex':0xfa,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/background.png'),'gameControl':null,'moveSound':'move2Sound','init':function(_0x189733,_0x19b30a,_0x2a41dc){
this['parent'](_0x189733,_0x19b30a,_0x2a41dc);
ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'out':function(){
this['pos']['y']=0x0;
this['tween']({
'pos':{
'y':0x3c0
}
},0x1,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

},'in':function(){
this['pos']['y']=0x3c0;
this['tween']({
'pos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['kill']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.home-button')['requires']('impact.entity','plugins.data.vector','game.entities.fakeground')['defines'](function(){
EntityHomeButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/home.png'),'zIndex':0x136,'pausedPage':null,'resultPage':null,'init':function(_0x4febb7,_0x7010fb,_0x5d936c){
this['parent'](_0x4febb7,_0x7010fb,_0x5d936c);
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['pausedPage']['stageControl']['pause']&&!0x1===this['pausedPage']['tutorial']&&!0x0===this['enable']&&!0x1===this['working']?(this['work'](),this['working']=!0x0):!0x0===this['pausedPage']['stageControl']['end']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
(!0x0===this['pausedPage']['enable']||!0x0===this['resultPage']['enable'])&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['pausedPage']['enable']&&!0x1===this['resultPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(!0x0===this['pausedPage']['enable']?(this['pos']['x']=this['pausedPage']['pos']['x']+455.5+0x45,this['pos']['y']=this['pausedPage']['pos']['y']+0x13b):!0x0===this['resultPage']['enable']&&(this['pos']['x']=this['resultPage']['pos']['x']+455.5,this['pos']['y']=this['resultPage']['pos']['y']+0x13b));

},'draw':function(){
this['parent']();
!0x0===this['enable']&&!0x1===this['pausedPage']['stageControl']['firstPlay']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x1d1d62=this['pos']['y']+0x5,_0x251a25=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x1d1d62
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x251a25
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
!0x0===this['pausedPage']['enable']?this['pausedPage']['outHome']():!0x0===this['resultPage']['enable']&&this['resultPage']['outHome']();
this['fakeground']=ig['game']['spawnEntity'](EntityFakeground,0x0,0x0);
this['fakeground']['in']();
ig['game']['sortEntitiesDeferred']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.tutorial-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityTutorialButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/tutorial.png'),'zIndex':0x136,'pausedPage':null,'buttonSound':'buttonSound','init':function(_0x16e65f,_0x208a01,_0x37862a){
this['parent'](_0x16e65f,_0x208a01,_0x37862a);
this['pos']['x']=this['pausedPage']['pos']['x']+455.5;
this['pos']['y']=this['pausedPage']['pos']['y']+0x13b;
this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['pausedPage']['stageControl']['pause']&&!0x0===this['enable']&&this['work']();

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['pausedPage']['enable']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['pausedPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['pausedPage']['pos']['x']+455.5-0x45);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&!0x1===this['pausedPage']['stageControl']['firstPlay']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x3ce1ee=this['pos']['y']+0x5,_0x381db3=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x3ce1ee
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x381db3
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
!0x1===this['pausedPage']['tutorial']&&(ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']),this['pausedPage']['tutorial']=!0x0);

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.page.pause-page')['requires']('impact.entity','game.entities.buttons.unpause-button','game.entities.buttons.home-button','game.entities.buttons.tutorial-button')['defines'](function(){
EntityPausePage=ig['Entity']['extend']({
'zIndex':0x12c,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/page/gameover.png'),'stageControl':null,'moveSound':'move2Sound','init':function(_0x3bb8a7,_0x353b73,_0x2b80d6){
this['parent'](_0x3bb8a7,_0x353b73,_0x2b80d6);
this['enable']=!0x1;
this['unpauseBotton']=ig['game']['spawnEntity'](EntityUnpauseButton,0x0,0x0,{
'pausedPage':this
});
this['homeBotton']=ig['game']['spawnEntity'](EntityHomeButton,0x0,0x0,{
'pausedPage':this,'resultPage':this['stageControl']['resultPage']
});
this['tutorialBotton']=ig['game']['spawnEntity'](EntityTutorialButton,0x0,0x0,{
'pausedPage':this
});
ig['game']['sortEntitiesDeferred']();
this['tutorial']=!0x1;

},'update':function(){
this['parent']();
!0x0===this['stageControl']['pause']&&!0x1===this['enable']?(this['enable']=!0x0,this['pos']['x']=-0x15e,!0x1===this['stageControl']['firstPlay']&&ig['soundHandler']['sfxPlayer']['play'](this['moveSound']),this['tween']({
'pos':{
'x':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']()):!0x1===this['stageControl']['pause']&&!0x0===this['enable']&&(this['enable']=!0x1);

},'draw':function(){
this['parent']();
if(!0x0===this['enable']&&!0x1===this['stageControl']['firstPlay']){
var _0x2acd72=ig['system']['context'];
_0x2acd72['save']();
_0x2acd72['fillStyle']='rgba(0,0,0,0.6)';
_0x2acd72['beginPath']();
_0x2acd72['rect'](0x0,0x0,0x3c0,0x21c);
_0x2acd72['stroke']();
_0x2acd72['fill']();
_0x2acd72['restore']();
this['image']['draw'](this['pos']['x']+0x13d,this['pos']['y']+0x5e);
_0x2acd72['save']();
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['font']='25px\x20font';
ig['system']['context']['textAlign']='center';
ig['system']['context']['fillText'](_STRINGS['Game']['paused'],this['pos']['x']+0x1e0,this['pos']['y']+0xb4);
_0x2acd72['restore']();

}
},'outPlay':function(){
!0x1===this['stageControl']['firstPlay']&&ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);
this['tween']({
'pos':{
'x':0x294
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['gameUnpause']();
this['unpauseBotton']['working']=!0x1;
!0x0===this['stageControl']['firstPlay']&&(this['stageControl']['firstPlay']=!0x1);

}['bind'](this)
})['start']();

},'outHome':function(){
ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);
this['tween']({
'pos':{
'x':0x294
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['toHome']();
this['homeBotton']['working']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.play-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityPlayButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x4d,0x4d),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/play.png'),'zIndex':0x136,'mainPage':null,'buttonSound':'buttonSound','init':function(_0x1e69ed,_0x4b9d9b,_0x163854){
this['parent'](_0x1e69ed,_0x4b9d9b,_0x163854);
this['pos']['x']=this['mainPage']['pos']['x']+441.5;
this['pos']['y']=this['mainPage']['pos']['y']+0x140;
this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['enable']&&this['work']();

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
if(!0x0===this['mainPage']['enable']&&!0x1===this['enable']&&!0x1===this['mainPage']['select'])this['enable']=!0x0;
else if((!0x1===this['mainPage']['enable']||!0x0===this['mainPage']['select'])&&!0x0===this['enable'])this['enable']=!0x1;
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['mainPage']['pos']['x']+441.5,this['pos']['y']=this['mainPage']['pos']['y']+0x140);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x348aed=this['pos']['y']+0x5,_0x35f603=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x348aed
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x35f603
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']);
this['mainPage']['stageControl']['toSelect']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.level-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityLevelButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x83,0x33),'fillColor':null,'easyImage':new ig['Image']('media/graphics/game/button/level/easy.png'),'normalImage':new ig['Image']('media/graphics/game/button/level/medium.png'),'hardImage':new ig['Image']('media/graphics/game/button/level/hard.png'),'zIndex':0x13b,'mainPage':null,'name':null,'buttonSound':'buttonSound','init':function(_0x28bce5,_0x27b60b,_0x1609bf){
this['parent'](_0x28bce5,_0x27b60b,_0x1609bf);
this['pos']['y']=this['mainPage']['pos']['y']+0x136;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
if(!0x0===this['mainPage']['enable']&&!0x1===this['enable']&&!0x0===this['mainPage']['select'])this['enable']=!0x0;
else if((!0x1===this['mainPage']['enable']||!0x1===this['mainPage']['select'])&&!0x0===this['enable'])this['enable']=!0x1;
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&('easy'===this['name']?this['pos']['x']=this['mainPage']['pos']['x']+414.5-0x83-0x1e:'normal'===this['name']?this['pos']['x']=this['mainPage']['pos']['x']+414.5:'hard'===this['name']&&(this['pos']['x']=this['mainPage']['pos']['x']+414.5+0x83+0x1e),this['pos']['y']=this['mainPage']['pos']['y']+0x145);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&('easy'===this['name']?this['easyImage']['draw'](this['pos']['x'],this['pos']['y']):'normal'===this['name']?this['normalImage']['draw'](this['pos']['x'],this['pos']['y']):'hard'===this['name']&&this['hardImage']['draw'](this['pos']['x'],this['pos']['y']));

},'work':function(){
var _0x49d911=this['pos']['y']+0x5,_0x294308=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x49d911
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x294308
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
this['mainPage']['stageControl']['board']['mode']=this['name'];
this['mainPage']['stageControl']['board']['startSet']();
this['mainPage']['outPlay']();
ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']);

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.setting-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntitySettingButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x38,0x38),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/setting.png'),'zIndex':0xc8,'mainPage':null,'init':function(_0x24626f,_0x11c5e7,_0x568722){
this['parent'](_0x24626f,_0x11c5e7,_0x568722);
this['pos']['y']=this['mainPage']['pos']['y']+0x140;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
if(!0x0===this['mainPage']['enable']&&!0x1===this['enable']&&!0x1===this['mainPage']['select'])this['enable']=!0x0;
else if((!0x1===this['mainPage']['enable']||!0x0===this['mainPage']['select'])&&!0x0===this['enable'])this['enable']=!0x1;
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['mainPage']['pos']['x']+0x1c4+0x64,this['pos']['y']=this['mainPage']['pos']['y']+0x140);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x3d6258=this['pos']['y']+0x5,_0x598454=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x3d6258
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x598454
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
this['mainPage']['outSetting']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.page.main-page')['requires']('impact.entity','game.entities.buttons.play-button','game.entities.buttons.level-button','game.entities.buttons.setting-button','game.entities.buttons.button-more-games')['defines'](function(){
EntityMainPage=ig['Entity']['extend']({
'zIndex':0x12c,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/title.png'),'stageControl':null,'moveSound':'moveSound','init':function(_0x21a63c,_0x290b34,_0x41849f){
this['parent'](_0x21a63c,_0x290b34,_0x41849f);
this['enable']=!0x1;
this['playBotton']=ig['game']['spawnEntity'](EntityPlayButton,0x0,0x0,{
'mainPage':this
});
this['easyBotton']=ig['game']['spawnEntity'](EntityLevelButton,0x0,0x0,{
'mainPage':this,'name':'easy'
});
this['normalBotton']=ig['game']['spawnEntity'](EntityLevelButton,0x0,0x0,{
'mainPage':this,'name':'normal'
});
this['hardBotton']=ig['game']['spawnEntity'](EntityLevelButton,0x0,0x0,{
'mainPage':this,'name':'hard'
});
this['settingBotton']=ig['game']['spawnEntity'](EntitySettingButton,0x0,0x0,{
'mainPage':this
});
!0x0===_SETTINGS['MoreGames']['Enabled']&&(this['moreGameBotton']=ig['game']['spawnEntity'](EntityButtonMoreGames,0x160,0x140,{
'mainPage':this
}));
this['select']=!0x1;
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
!0x0===this['stageControl']['home']&&!0x1===this['enable']?(this['enable']=!0x0,this['pos']['y']=0x3c0,ig['soundHandler']['sfxPlayer']['play'](this['moveSound']),this['tween']({
'pos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['fullScreenButton']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xa,0xa,{
'enterImage':new ig['Image']('media/graphics/game/button/expand.png'),'exitImage':new ig['Image']('media/graphics/game/button/shrink.png')
});

}['bind'](this)
})['start']()):!0x1===this['stageControl']['home']&&!0x0===this['enable']&&(this['enable']=!0x1);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x']+0xf9,this['pos']['y']+0xba-0x32);

},'outPlay':function(){
ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);
this['tween']({
'pos':{
'y':-0x21c
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['toGamePlay']();
this['fullScreenButton']['kill']();
this['easyBotton']['working']=!0x1;
this['normalBotton']['working']=!0x1;
this['hardBotton']['working']=!0x1;
!0x0===this['stageControl']['firstPlay']&&(this['stageControl']['pause']=!0x0,this['stageControl']['pausePage']['tutorialBotton']['work']());

}['bind'](this)
})['start']();

},'outSetting':function(){
ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);
this['tween']({
'pos':{
'y':-0x21c
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['toSetting']();
this['fullScreenButton']['kill']();
this['settingBotton']['working']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-bar-music')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonBarMusic=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x90,0x9),'barImage':new ig['Image']('media/graphics/game/button/bar.png'),'backImage':new ig['Image']('media/graphics/game/button/bar-back.png'),'pointImage':new ig['Image']('media/graphics/game/button/point.png'),'fillColor':null,'zIndex':0x145,'stageControl':null,'settingPage':null,'pausePage':null,'init':function(_0x24b1ee,_0xc243e9,_0x15a9a6){
this['parent'](_0x24b1ee,_0xc243e9,_0x15a9a6);
this['enable']=!0x1;
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['value']=ig['game']['sessionData']['music'];
ig['soundHandler']['bgmPlayer']['volume'](this['value']);
this['level']=0x90*this['value'];
this['controlAble']=!0x1;

},'clicked':function(){
!0x0===this['enable']&&(this['controlAble']=!0x0);

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();
!0x0===this['enable']&&!0x1===this['stageControl']['firstPlay']&&(this['backImage']['draw'](this['pos']['x'],this['pos']['y'],[0x0],[0x0],[0x90],[0x9]),0x1>this['levle']?this['barImage']['draw'](this['pos']['x'],this['pos']['y'],[0x0],[0x0],0x1,0x9):this['barImage']['draw'](this['pos']['x'],this['pos']['y'],[0x0],[0x0],[this['level']],[0x9]),this['pointImage']['draw'](this['pos']['x']+this['level']-0x9,this['pos']['y']-4.5),ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='20px\x20font',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['music'],this['pos']['x']-0x3c,this['pos']['y']+0xa));

},'update':function(){
this['parent']();
(!0x0===this['pausePage']['enable']||!0x0===this['settingPage']['enable'])&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['settingPage']['enable']&&!0x1===this['pausePage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x0===this['enable']?(!0x0===this['pausePage']['enable']?(this['pos']['x']=this['pausePage']['pos']['x']+0x198+0x32,this['pos']['y']=this['pausePage']['pos']['y']+0xc8+0x1e):!0x0===this['settingPage']['enable']&&(this['pos']['x']=this['settingPage']['pos']['x']+0x198+0x32,this['pos']['y']=this['settingPage']['pos']['y']+0xc8+0x1e),!0x0===this['controlAble']&&(this['pointer']['pos']['x']>this['pos']['x']&&this['pointer']['pos']['x']<this['pos']['x']+this['size']['x']?this['level']=this['pointer']['pos']['x']-this['pos']['x']:this['pointer']['pos']['x']<this['pos']['x']?this['level']=0x0:this['pointer']['pos']['x']>this['pos']['x']+this['size']['x']&&(this['level']=this['size']['x']),this['value']=this['level']/0x90,ig['soundHandler']['bgmPlayer']['volume'](this['value']),ig['game']['sessionData']['music']=this['value'],ig['game']['saveAll']())):(this['pos']['x']=-0x3e8,this['pos']['y']=-0x3e8);
ig['input']['released']('click')&&!0x0===this['controlAble']&&(this['controlAble']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-bar-sound')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityButtonBarSound=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x90,0x9),'barImage':new ig['Image']('media/graphics/game/button/bar.png'),'backImage':new ig['Image']('media/graphics/game/button/bar-back.png'),'pointImage':new ig['Image']('media/graphics/game/button/point.png'),'fillColor':null,'zIndex':0x145,'stageControl':null,'settingPage':null,'pausePage':null,'testSound':'testSound','init':function(_0x208fba,_0x112323,_0x1a54fb){
this['parent'](_0x208fba,_0x112323,_0x1a54fb);
this['enable']=!0x1;
this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0];
this['value']=ig['game']['sessionData']['sound'];
ig['soundHandler']['bgmPlayer']['volume'](this['value']);
this['level']=0x90*this['value'];
this['controlAble']=!0x1;

},'clicked':function(){
!0x0===this['enable']&&(this['controlAble']=!0x0);

},'clicking':function(){

},'released':function(){

},'draw':function(){
this['parent']();
!0x0===this['enable']&&!0x1===this['stageControl']['firstPlay']&&(this['backImage']['draw'](this['pos']['x'],this['pos']['y'],[0x0],[0x0],[0x90],[0x9]),0x1>this['levle']?this['barImage']['draw'](this['pos']['x'],this['pos']['y'],[0x0],[0x0],0x1,0x9):this['barImage']['draw'](this['pos']['x'],this['pos']['y'],[0x0],[0x0],[this['level']],[0x9]),this['pointImage']['draw'](this['pos']['x']+this['level']-0x9,this['pos']['y']-4.5),ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='20px\x20font',ig['system']['context']['textAlign']='center',ig['system']['context']['fillText'](_STRINGS['Game']['sound'],this['pos']['x']-0x3c,this['pos']['y']+0xa));

},'update':function(){
this['parent']();
(!0x0===this['pausePage']['enable']||!0x0===this['settingPage']['enable'])&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['settingPage']['enable']&&!0x1===this['pausePage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x0===this['enable']?(!0x0===this['pausePage']['enable']?(this['pos']['x']=this['pausePage']['pos']['x']+0x198+0x32,this['pos']['y']=this['pausePage']['pos']['y']+0xf0+0x1e):!0x0===this['settingPage']['enable']&&(this['pos']['x']=this['settingPage']['pos']['x']+0x198+0x32,this['pos']['y']=this['settingPage']['pos']['y']+0xf0+0x1e),!0x0===this['controlAble']&&(this['pointer']['pos']['x']>this['pos']['x']&&this['pointer']['pos']['x']<this['pos']['x']+this['size']['x']?this['level']=this['pointer']['pos']['x']-this['pos']['x']:this['pointer']['pos']['x']<this['pos']['x']?this['level']=0x0:this['pointer']['pos']['x']>this['pos']['x']+this['size']['x']&&(this['level']=this['size']['x']),this['value']=this['level']/0x90,ig['soundHandler']['sfxPlayer']['volume'](this['value']),ig['game']['sessionData']['sound']=this['value'],ig['game']['saveAll']())):(this['pos']['x']=-0x3e8,this['pos']['y']=-0x3e8);
ig['input']['released']('click')&&!0x0===this['controlAble']&&(this['controlAble']=!0x1,this['testSound']['volume']=ig['soundHandler']['sfxPlayer']['getVolume'](),ig['soundHandler']['sfxPlayer']['play'](this['testSound']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.back-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityBackButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/ok.png'),'zIndex':0x136,'settingPage':null,'init':function(_0x5c5f7b,_0x3704d4,_0x17a0f4){
this['parent'](_0x5c5f7b,_0x3704d4,_0x17a0f4);
this['pos']['x']=this['settingPage']['pos']['x']+455.5;
this['pos']['y']=this['settingPage']['pos']['y']+0x13b;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['settingPage']['stageControl']['setting']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['settingPage']['enable']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['settingPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['settingPage']['pos']['x']+455.5);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x216a5e=this['pos']['y']+0x5,_0x388e67=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x216a5e
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x388e67
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
this['settingPage']['outHome']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.page.setting-page')['requires']('impact.entity','game.entities.buttons.back-button')['defines'](function(){
EntitySettingPage=ig['Entity']['extend']({
'zIndex':0x12c,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/page/option.png'),'stageControl':null,'moveSound':'move2Sound','init':function(_0x21dc45,_0x242147,_0x53af53){
this['parent'](_0x21dc45,_0x242147,_0x53af53);
this['enable']=!0x1;
this['backBotton']=ig['game']['spawnEntity'](EntityBackButton,0x0,0x0,{
'settingPage':this
});
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
!0x0===this['stageControl']['setting']&&!0x1===this['enable']?(this['enable']=!0x0,this['pos']['x']=0x3c0,ig['soundHandler']['sfxPlayer']['play'](this['moveSound']),this['tween']({
'pos':{
'x':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']()):!0x1===this['stageControl']['setting']&&!0x0===this['enable']&&(this['enable']=!0x1);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x']+0x13d,this['pos']['y']+0x5e);

},'outHome':function(){
ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);
this['tween']({
'pos':{
'x':-0x28a
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['toHome']();
this['backBotton']['working']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.ok-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityOkButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/ok.png'),'zIndex':0x163,'tutorialPage':null,'buttonSound':'buttonSound','init':function(_0x2143fc,_0x5dc4d2,_0x3ce2a4){
this['parent'](_0x2143fc,_0x5dc4d2,_0x3ce2a4);
this['pos']['x']=this['tutorialPage']['pos']['x']+455.5;
this['pos']['y']=this['tutorialPage']['pos']['y']+0x181;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['tutorialPage']['stageControl']['pause']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
if(!0x0===this['tutorialPage']['enable']&&!0x1===this['enable']&&!0x0===this['tutorialPage']['stageControl']['pausePage']['tutorial'])this['enable']=!0x0;
else if((!0x1===this['tutorialPage']['enable']||!0x1===this['tutorialPage']['stageControl']['pausePage']['tutorial'])&&!0x0===this['enable'])this['enable']=!0x1;
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['tutorialPage']['pos']['x']+455.5,this['pos']['y']=this['tutorialPage']['pos']['y']+0x181);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x3fbd70=this['pos']['y']+0x5,_0x16f763=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x3fbd70
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x16f763
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
!0x0===this['tutorialPage']['stageControl']['pausePage']['tutorial']&&(ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']),this['tutorialPage']['outOk'](),!0x0===this['tutorialPage']['stageControl']['firstPlay']&&this['tutorialPage']['stageControl']['pausePage']['unpauseBotton']['work']());

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.page.tutorial-page')['requires']('impact.entity','game.entities.buttons.ok-button')['defines'](function(){
EntityTutorialPage=ig['Entity']['extend']({
'zIndex':0x15e,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/page/tutorial.png'),'stageControl':null,'init':function(_0x1dc9f1,_0xa17c3d,_0x28f631){
this['parent'](_0x1dc9f1,_0xa17c3d,_0x28f631);
this['enable']=!0x1;
this['okBotton']=ig['game']['spawnEntity'](EntityOkButton,0x0,0x0,{
'tutorialPage':this
});
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();
if(!0x0===this['stageControl']['pause']&&!0x1===this['enable']&&!0x0===this['stageControl']['pausePage']['tutorial'])this['enable']=!0x0,this['pos']['y']=-0x15f,this['tween']({
'pos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();
else if((!0x1===this['stageControl']['pause']||!0x1===this['stageControl']['pausePage']['tutorial'])&&!0x0===this['enable'])this['enable']=!0x1;

},'draw':function(){
this['parent']();
!0x0===this['enable']&&(this['image']['draw'](this['pos']['x']+0x13d,this['pos']['y']+0x5e),ig['system']['context']['fillStyle']='#FFFFFF',ig['system']['context']['font']='16px\x20font',ig['system']['context']['textAlign']='left',ig['ua']['mobile']?(ig['system']['context']['fillText'](_STRINGS['Game']['tutorial011'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0xaa),ig['system']['context']['fillText'](_STRINGS['Game']['tutorial013'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0xbe)):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial012'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0xb4),ig['ua']['mobile']?ig['system']['context']['fillText'](_STRINGS['Game']['tutorial021'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0xe6):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial022'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0xdc),ig['ua']['mobile']?ig['system']['context']['fillText'](_STRINGS['Game']['tutorial031'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0xfa):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial032'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0xf0),ig['ua']['mobile']?ig['system']['context']['fillText'](_STRINGS['Game']['tutorial041'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0x122):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial042'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0x118),ig['ua']['mobile']?ig['system']['context']['fillText'](_STRINGS['Game']['tutorial051'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0x136):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial052'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0x12c),ig['ua']['mobile']?ig['system']['context']['fillText'](_STRINGS['Game']['tutorial061'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0x15e):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial062'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0x154),ig['ua']['mobile']?ig['system']['context']['fillText'](_STRINGS['Game']['tutorial07'],this['pos']['x']+0x1e0-0x8c,this['pos']['y']+0x172):ig['system']['context']['fillText'](_STRINGS['Game']['tutorial07'],this['pos']['x']+0x1e0-0x78,this['pos']['y']+0x168));

},'outOk':function(){
this['tween']({
'pos':{
'y':0x21c
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['pausePage']['tutorial']=!0x1;
this['okBotton']['working']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.replay-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityReplayButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/replay.png'),'zIndex':0x163,'resultPage':null,'buttonSound':'buttonSound','init':function(_0x558009,_0x5418b2,_0x15281b){
this['parent'](_0x558009,_0x5418b2,_0x15281b);
this['pos']['x']=this['resultPage']['pos']['x']+455.5-0x3b;
this['pos']['y']=this['resultPage']['pos']['y']+0x13b;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['resultPage']['stageControl']['end']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['resultPage']['enable']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['resultPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['resultPage']['pos']['x']+455.5-0x64,this['pos']['y']=this['resultPage']['pos']['y']+0x13b);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x21f454=this['pos']['y']+0x5,_0x4ea143=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x21f454
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x4ea143
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']);
this['resultPage']['outReplay']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.see-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntitySeeButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/see.png'),'zIndex':0x163,'resultPage':null,'buttonSound':'buttonSound','init':function(_0x141604,_0x160bdf,_0x1b671b){
this['parent'](_0x141604,_0x160bdf,_0x1b671b);
this['pos']['x']=this['resultPage']['pos']['x']-455.5-0x3b;
this['pos']['y']=this['resultPage']['pos']['y']+0x13b;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['resultPage']['stageControl']['end']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['resultPage']['enable']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['resultPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['resultPage']['pos']['x']+455.5+0x64,this['pos']['y']=this['resultPage']['pos']['y']+0x13b);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x415f33=this['pos']['y']+0x5,_0x7f7309=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x415f33
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x7f7309
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']);
this['resultPage']['outSee']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.unsee-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityUnseeButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x31,0x31),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/unsee.png'),'zIndex':0x163,'resultPage':null,'buttonSound':'buttonSound','init':function(_0x4a18f1,_0x1b9fb8,_0x15134e){
this['parent'](_0x4a18f1,_0x1b9fb8,_0x15134e);
this['pos']['x']=this['resultPage']['pos']['x']-0x3c0+0xa;
this['pos']['y']=this['resultPage']['pos']['y']+0x5;
this['working']=this['slinking']=this['enable']=!0x1;

},'clicked':function(){
!0x0===this['resultPage']['stageControl']['end']&&!0x0===this['enable']&&!0x1===this['working']&&(this['work'](),this['working']=!0x0);

},'clicking':function(){

},'released':function(){

},'update':function(){
this['parent']();
!0x0===this['resultPage']['enable']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['resultPage']['enable']&&!0x0===this['enable']&&(this['enable']=!0x1);
!0x1===this['enable']?this['pos']['x']=-0x2710:!0x0===this['enable']&&!0x1===this['slinking']&&(this['pos']['x']=this['resultPage']['pos']['x']-0x3c0+0xa,this['pos']['y']=this['resultPage']['pos']['y']+0x5);

},'draw':function(){
this['parent']();
!0x0===this['enable']&&this['image']['draw'](this['pos']['x'],this['pos']['y']);

},'work':function(){
var _0x35214a=this['pos']['y']+0x5,_0xe6f6ad=this['pos']['y'];
this['slinking']=!0x0;
this['tween']({
'pos':{
'y':_0x35214a
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0xe6f6ad
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['slinking']=!0x1;
ig['soundHandler']['sfxPlayer']['play'](this['buttonSound']);
this['resultPage']['inSee']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.page.result-page')['requires']('impact.entity','game.entities.buttons.replay-button','game.entities.buttons.see-button','game.entities.buttons.unsee-button')['defines'](function(){
EntityResultPage=ig['Entity']['extend']({
'zIndex':0x12d,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/page/gameover.png'),'stageControl':null,'resetSound':'resetSound','moveSound':'move2Sound','fadeAlpha':0x0,'init':function(_0x46e915,_0x13ffe7,_0x40a556){
this['parent'](_0x46e915,_0x13ffe7,_0x40a556);
this['enable']=!0x1;
this['replayBotton']=ig['game']['spawnEntity'](EntityReplayButton,0x0,0x0,{
'resultPage':this
});
this['seeBotton']=ig['game']['spawnEntity'](EntitySeeButton,0x0,0x0,{
'resultPage':this
});
this['unseeBotton']=ig['game']['spawnEntity'](EntityUnseeButton,0x0,0x0,{
'resultPage':this
});
ig['game']['sortEntitiesDeferred']();
this['isSee']=!0x1;

},'update':function(){
this['parent']();
!0x0===this['stageControl']['end']&&!0x1===this['enable']?(this['tweet']=this['enable']=!0x0,this['pos']['y']=0x21c,this['fadeAlpha']=0x0,this['tween']({
'pos':{
'y':0x21c
}
},0x1,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
ig['soundHandler']['sfxPlayer']['play'](this['moveSound']);
this['pos']['y']=0x21c;
this['tween']({
'fadeAlpha':0.6
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();
this['tween']({
'pos':{
'y':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){

}['bind'](this)
})['start']();

}['bind'](this)
})['start']()):!0x1===this['stageControl']['end']&&!0x0===this['enable']&&(this['enable']=!0x1);

},'draw':function(){
this['parent']();
if(!0x0===this['enable']){
var _0x62a933=ig['system']['context'];
_0x62a933['save']();
_0x62a933['fillStyle']='black';
_0x62a933['globalAlpha']=this['fadeAlpha'];
_0x62a933['beginPath']();
!0x0===this['isSee']?_0x62a933['rect'](0x0,0x0,0x3c0,0x3c):_0x62a933['rect'](0x0,0x0,0x3c0,0x21c);
_0x62a933['stroke']();
_0x62a933['fill']();
_0x62a933['restore']();
this['image']['draw'](this['pos']['x']+0x13d,this['pos']['y']+0x5e);
_0x62a933['save']();
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['font']='25px\x20font';
ig['system']['context']['textAlign']='center';
!0x0===this['stageControl']['isWin']?ig['system']['context']['fillText'](_STRINGS['Game']['clear'],this['pos']['x']+0x1e0,this['pos']['y']+0xb2):ig['system']['context']['fillText'](_STRINGS['Game']['result'],this['pos']['x']+0x1e0,this['pos']['y']+0xb2);
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['font']='20px\x20font';
ig['system']['context']['textAlign']='left';
ig['system']['context']['fillText'](_STRINGS['Game']['mode'],this['pos']['x']+0x1e0-0x82,this['pos']['y']+0xc8+0x32);
ig['system']['context']['fillText'](_STRINGS['Game']['highScore'],this['pos']['x']+0x1e0-0x82,this['pos']['y']+0xf0+0x32);
ig['system']['context']['fillStyle']='#FFFFFF';
ig['system']['context']['font']='20px\x20font';
ig['system']['context']['textAlign']='right';
'easy'===this['stageControl']['board']['mode']?(ig['system']['context']['fillText'](_STRINGS['Game']['easy'],this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xc8+0x32),0x2710===this['stageControl']['highScore'][0x0]?ig['system']['context']['fillText']('-\x20\x20\x20',this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xf0+0x32):ig['system']['context']['fillText'](this['stageControl']['highScore'][0x0],this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xf0+0x32)):'normal'===this['stageControl']['board']['mode']?(ig['system']['context']['fillText'](_STRINGS['Game']['medium'],this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xc8+0x32),0x2710===this['stageControl']['highScore'][0x1]?ig['system']['context']['fillText']('-\x20\x20\x20\x20\x20',this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xf0+0x32):ig['system']['context']['fillText'](this['stageControl']['highScore'][0x1],this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xf0+0x32)):'hard'===this['stageControl']['board']['mode']?(ig['system']['context']['fillText'](_STRINGS['Game']['hard'],this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xc8+0x32),0x2710===this['stageControl']['highScore'][0x2]?ig['system']['context']['fillText']('-\x20\x20\x20',this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xf0+0x32):ig['system']['context']['fillText'](this['stageControl']['highScore'][0x2],this['pos']['x']+0x1e0+0x82,this['pos']['y']+0xf0+0x32)):console['log']('mode\x20not\x20found!\x20what\x20happen?');
_0x62a933['restore']();

}
},'outHome':function(){
this['tween']({
'pos':{
'y':-0x21c
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['toHome']();
this['stageControl']['pausePage']['homeBotton']['working']=!0x1;

}['bind'](this)
})['start']();

},'outReplay':function(){
this['tween']({
'pos':{
'y':-0x21c
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['board']['reset']();
ig['soundHandler']['sfxPlayer']['play'](this['resetSound']);
this['replayBotton']['working']=!0x1;

}['bind'](this)
})['start']();

},'outSee':function(){
this['tween']({
'pos':{
'x':0x3c0
}
},0.5,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['seeBotton']['working']=!0x1;
this['isSee']=!0x0;

}['bind'](this)
})['start']();

},'inSee':function(){
this['tween']({
'pos':{
'x':0x0
}
},0.5,{
'easing':ig['Tween']['Easing']['Linear']['EaseNone'],'onComplete':function(){
this['isSee']=this['unseeBotton']['working']=!0x1;

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.open-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityOpenButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x27,0x27),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/open.png'),'zIndex':0xc8,'stageControl':null,'init':function(_0x12738c,_0x35da4b,_0x12de7a){
this['parent'](_0x12738c,_0x35da4b,_0x12de7a);
this['pos']['x']=-0x2710;
this['pos']['y']=-0x2710;
this['enable']=!0x1;

},'clicked':function(){

},'clicking':function(){

},'released':function(){
!0x1===this['stageControl']['pause']&&!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x1===this['stageControl']['end']&&!0x0===this['enable']&&null!==this['stageControl']['selectedBlock']&&this['work']();

},'update':function(){
this['parent']();
!0x0===this['stageControl']['popup']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['stageControl']['popup']&&!0x0===this['enable']&&(this['enable']=!0x1);
this['enable']?(this['pos']['x']=this['stageControl']['pointPopUp']['x']-0x4b,this['pos']['y']=this['stageControl']['pointPopUp']['y']-0x4b):(this['pos']['x']=-0x2710,this['pos']['y']=-0x2710);

},'draw':function(){
if(!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x0===this['enable']){
this['parent']();
var _0x5cd434=ig['system']['context'];
_0x5cd434['save']();
_0x5cd434['globalAlpha']=0.5;
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x5cd434['restore']();

}
},'work':function(){
var _0x1aced8=this['pos']['y'];
this['tween']({
'pos':{
'y':this['pos']['y']+0x5
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x1aced8
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['selectedBlock']['mobileOpen']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.flag-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityFlagButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x27,0x27),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/flag.png'),'zIndex':0xc8,'stageControl':null,'init':function(_0x27ebd8,_0x4ed603,_0x62e5b9){
this['parent'](_0x27ebd8,_0x4ed603,_0x62e5b9);
this['pos']['x']=-0x2710;
this['pos']['y']=-0x2710;
this['enable']=!0x1;

},'clicked':function(){

},'clicking':function(){

},'released':function(){
!0x1===this['stageControl']['pause']&&!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x1===this['stageControl']['end']&&!0x0===this['enable']&&null!==this['stageControl']['selectedBlock']&&this['work']();

},'update':function(){
this['parent']();
!0x0===this['stageControl']['popup']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['stageControl']['popup']&&!0x0===this['enable']&&(this['enable']=!0x1);
this['enable']?(this['pos']['x']=this['stageControl']['pointPopUp']['x']-0x14,this['pos']['y']=this['stageControl']['pointPopUp']['y']-0x4b):(this['pos']['x']=-0x2710,this['pos']['y']=-0x2710);

},'draw':function(){
if(!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x0===this['enable']){
this['parent']();
var _0x265a9b=ig['system']['context'];
_0x265a9b['save']();
_0x265a9b['globalAlpha']=0.5;
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x265a9b['restore']();

}
},'work':function(){
var _0xc8f301=this['pos']['y'];
this['tween']({
'pos':{
'y':this['pos']['y']+0x5
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0xc8f301
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['stageControl']['selectedBlock']['mobileFlag']();

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.unselect-button')['requires']('impact.entity','plugins.data.vector')['defines'](function(){
EntityUnselectButton=ig['Entity']['extend']({
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x27,0x27),'fillColor':null,'image':new ig['Image']('media/graphics/game/button/unselect.png'),'zIndex':0xc8,'stageControl':null,'init':function(_0x30d6ad,_0xa17fa9,_0x26e045){
this['parent'](_0x30d6ad,_0xa17fa9,_0x26e045);
this['pos']['x']=-0x2710;
this['pos']['y']=-0x2710;
this['enable']=!0x1;

},'clicked':function(){

},'clicking':function(){

},'released':function(){
!0x1===this['stageControl']['pause']&&!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x1===this['stageControl']['end']&&!0x0===this['enable']&&null!==this['stageControl']['selectedBlock']&&this['work']();

},'update':function(){
this['parent']();
!0x0===this['stageControl']['popup']&&!0x1===this['enable']?this['enable']=!0x0:!0x1===this['stageControl']['popup']&&!0x0===this['enable']&&(this['enable']=!0x1);
this['enable']?(this['pos']['x']=this['stageControl']['pointPopUp']['x']+0x23,this['pos']['y']=this['stageControl']['pointPopUp']['y']-0x4b):(this['pos']['x']=-0x2710,this['pos']['y']=-0x2710);

},'draw':function(){
if(!0x1===this['stageControl']['home']&&!0x1===this['stageControl']['setting']&&!0x0===this['enable']){
this['parent']();
var _0x5966be=ig['system']['context'];
_0x5966be['save']();
_0x5966be['globalAlpha']=0.5;
this['image']['draw'](this['pos']['x'],this['pos']['y']);
_0x5966be['restore']();

}
},'work':function(){
var _0x1e783c=this['pos']['y'];
this['tween']({
'pos':{
'y':this['pos']['y']+0x5
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
this['tween']({
'pos':{
'y':_0x1e783c
}
},0.05,{
'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'onComplete':function(){
null!==this['stageControl']['selectedBlock']&&(this['stageControl']['selectedBlock']=null,this['stageControl']['popup']=!0x1,this['stageControl']['pointPopUp']['x']=-0x3e8,this['stageControl']['pointPopUp']['y']=-0x3e8);

}['bind'](this)
})['start']();

}['bind'](this)
})['start']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.control.stage-control')['requires']('impact.entity','game.entities.board','game.entities.buttons.restart-button','game.entities.buttons.pause-button','game.entities.page.pause-page','game.entities.page.main-page','game.entities.buttons.button-bar-music','game.entities.buttons.button-bar-sound','game.entities.page.setting-page','game.entities.page.tutorial-page','game.entities.fakeground','game.entities.page.result-page','game.entities.buttons.open-button','game.entities.buttons.flag-button','game.entities.buttons.unselect-button')['defines'](function(){
EntityStageControl=ig['Entity']['extend']({
'zIndex':0x65,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'gameControl':null,'winSound':'winSound','bombSound':'bombSound','init':function(_0x474685,_0xb2ae08,_0x105260){
this['parent'](_0x474685,_0xb2ae08,_0x105260);
this['board']=null;
this['createBoard']();
this['pause']=this['end']=!0x1;
this['home']=!0x0;
this['setting']=!0x1;
this['firstPlay']=!0x0;
this['restartBotton']=ig['game']['spawnEntity'](EntityRestartButton,0x0,0x0,{
'stageControl':this
});
this['pauseBotton']=ig['game']['spawnEntity'](EntityPauseButton,0x0,0x0,{
'stageControl':this
});
ig['ua']['mobile']&&(this['openBotton']=ig['game']['spawnEntity'](EntityOpenButton,0x0,0x0,{
'stageControl':this
}),this['flagBotton']=ig['game']['spawnEntity'](EntityFlagButton,0x0,0x0,{
'stageControl':this
}),this['unselectBotton']=ig['game']['spawnEntity'](EntityUnselectButton,0x0,0x0,{
'stageControl':this
}));
this['resultPage']=ig['game']['spawnEntity'](EntityResultPage,0x0,0x0,{
'stageControl':this
});
this['pausePage']=ig['game']['spawnEntity'](EntityPausePage,0x0,0x0,{
'stageControl':this
});
this['mainPage']=ig['game']['spawnEntity'](EntityMainPage,0x0,0x0,{
'stageControl':this
});
this['settingPage']=ig['game']['spawnEntity'](EntitySettingPage,0x0,0x0,{
'stageControl':this
});
this['tutorialPage']=ig['game']['spawnEntity'](EntityTutorialPage,0x0,0x0,{
'stageControl':this
});
this['bgmBotton']=ig['game']['spawnEntity'](EntityButtonBarMusic,0x0,0x0,{
'stageControl':this,'pausePage':this['pausePage'],'settingPage':this['settingPage']
});
this['sfxBotton']=ig['game']['spawnEntity'](EntityButtonBarSound,0x0,0x0,{
'stageControl':this,'pausePage':this['pausePage'],'settingPage':this['settingPage']
});
ig['game']['sortEntitiesDeferred']();
this['isWin']=!0x1;
ig['ua']['mobile']&&(this['selectedBlock']=null,this['popup']=!0x1,this['pointPopUp']=new Vector2(0x0,0x0),this['cancleClick']=!0x1);
this['highScore']=ig['game']['sessionData']['highScore'];

},'update':function(){
this['parent']();
ig['ua']['mobile']&&!0x0===this['popup']&&(this['pointPopUp']['x']=this['selectedBlock']['pos']['x']+this['selectedBlock']['size']['x']/0x2,this['pointPopUp']['y']=0x10e<this['selectedBlock']['pos']['y']?this['selectedBlock']['pos']['y']+this['selectedBlock']['size']['y']/0x2:this['selectedBlock']['pos']['y']+this['selectedBlock']['size']['y']/0x2+0x78);

},'draw':function(){
this['parent']();
if(ig['ua']['mobile']&&!0x0===this['popup']){
var _0xc8c92f=ig['system']['context'];
_0xc8c92f['save']();
_0xc8c92f['fillStyle']='rgba(0,0,0,0.5)';
_0xc8c92f['strokeStyle']='rgba(0,0,0,0.5)';
_0xc8c92f['beginPath']();
_0xc8c92f['rect'](this['pointPopUp']['x']-0x50,this['pointPopUp']['y']-0x50,0xa0,0x32);
_0xc8c92f['stroke']();
_0xc8c92f['fill']();
_0xc8c92f['restore']();

}
},'createBoard':function(){
this['board']=ig['game']['spawnEntity'](EntityBoard,0x0,0x0,{
'stageControl':this
});

},'gameEnd':function(_0x4c4724,_0x4d0dee){
this['end']=!0x0;
this['isWin']=_0x4c4724;
_0x4d0dee=Math['floor'](_0x4d0dee);
console['log']('this.highScore\x20'+this['highScore']);
console['log']('board\x20mode\x20\x20'+this['board']['mode']);
!0x0===_0x4c4724?(console['log']('WIN'),ig['soundHandler']['sfxPlayer']['play'](this['winSound']),'easy'===this['board']['mode']?_0x4d0dee<this['highScore'][0x0]&&(this['highScore'][0x0]=_0x4d0dee,ig['game']['sessionData']['highScore'][0x0]=this['highScore'][0x0],ig['game']['saveAll']()):'normal'===this['board']['mode']?_0x4d0dee<this['highScore'][0x1]&&(this['highScore'][0x1]=_0x4d0dee,ig['game']['sessionData']['highScore'][0x1]=this['highScore'][0x1],ig['game']['saveAll']()):'hard'===this['board']['mode']?_0x4d0dee<this['highScore'][0x2]&&(this['highScore'][0x2]=_0x4d0dee,ig['game']['sessionData']['highScore'][0x2]=this['highScore'][0x2],ig['game']['saveAll']()):console['log']('mode\x20not\x20found!\x20what\x20happen?'),console['log']('data\x20highScore\x20'+ig['game']['sessionData']['highScore'])):!0x1===_0x4c4724&&(console['log']('LOSE'),ig['soundHandler']['sfxPlayer']['play'](this['bombSound']));

},'gamePause':function(){
this['pause']=!0x0;
!0x0===this['board']['firstOpen']&&this['board']['pauseTime']();
console['log']('pause');

},'gameUnpause':function(){
this['pause']=!0x1;
!0x0===this['board']['firstOpen']&&this['board']['unpauseTime']();
console['log']('unpause');

},'toGamePlay':function(){
this['setting']=this['home']=!0x1;
this['pause']=this['setting']=this['mainPage']['select']=!0x1;
this['fakeground']=ig['game']['spawnEntity'](EntityFakeground,0x0,0x0);
this['fakeground']['out']();
ig['game']['sortEntitiesDeferred']();
console['log']('game\x20start');

},'toSelect':function(){
!0x1===this['home']&&(this['home']=!0x0);
this['mainPage']['select']=!0x0;

},'toSetting':function(){
this['home']=!0x1;
this['setting']=!0x0;
console['log']('setting');

},'toHome':function(){
this['home']=!0x0;
this['pause']=this['setting']=this['mainPage']['select']=!0x1;
this['board']['reset']();
ig['ua']['mobile']&&(this['popup']=!0x1);
console['log']('home');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'zIndex':-0x3e8,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/background.png'),'gameControl':null,'init':function(_0x54394a,_0x33db5f,_0xe61bf0){
this['parent'](_0x54394a,_0x33db5f,_0xe61bf0);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
this['image']['draw'](0x0,0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.background-head')['requires']('impact.entity')['defines'](function(){
EntityBackgroundHead=ig['Entity']['extend']({
'zIndex':-0x384,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'image':new ig['Image']('media/graphics/game/head.png'),'gameControl':null,'init':function(_0x25ea19,_0x396da1,_0xd1db4e){
this['parent'](_0x25ea19,_0x396da1,_0xd1db4e);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
!0x1===this['gameControl']['stageControl']['home']&&!0x1===this['gameControl']['stageControl']['setting']&&this['image']['draw'](0x0,0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.control.game-control')['requires']('impact.entity','game.entities.control.stage-control','game.entities.background','game.entities.background-head')['defines'](function(){
EntityGameControl=ig['Entity']['extend']({
'zIndex':0x37,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x1,0x1),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x5e74b4,_0x46d7af,_0x2b421d){
this['parent'](_0x5e74b4,_0x46d7af,_0x2b421d);
this['pointer']=ig['game']['spawnEntity'](EntityPointer,0x0,0x0);
this['BG']=ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{
'gameControl':this
});
this['stageControl']=ig['game']['spawnEntity'](EntityStageControl,0x0,0x0,{
'gameControl':this
});
this['headBG']=ig['game']['spawnEntity'](EntityBackgroundHead,0x0,0x0,{
'gameControl':this
});
ig['game']['sortEntitiesDeferred']();

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.level-main')['requires']('impact.image','game.entities.control.game-control')['defines'](function(){
LevelLevelMain={
'entities':[{
'type':'EntityGameControl','x':0x1,'y':0x1
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.scale','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.level-main')['defines'](function(){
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
'name':'minesweeper','version':'1.0','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();

},'initData':function(){
return this['sessionData']={
'sound':0.5,'music':0.5,'highScore':[0x2710,0x2710,0x2710]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0xa20885=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0xa20885,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0xa20885);

}else{
console['log']('MarketJSGameCenter\x20settings\x20not\x20defined\x20in\x20game\x20settings');

}
}
},'finalize':function(){
if(ig['ua']['mobile']){
var _0x73a24a=ig['domHandler']['getElementById']('#play');
ig['domHandler']['attr'](_0x73a24a,'onclick','ig.soundHandler.sfxPlayer.play(\x22staticSound\x22);
ig.game.splashClick();
');
ig['domHandler']['show'](_0x73a24a);

}else{
this['start']();

}ig['sizeHandler']['reorient']();

},'removeLoadingWheel':function(){
try{
$('#ajaxbar')['css']('background','none');

}catch(_0xa28d63){
console['log'](_0xa28d63);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelLevelMain]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelLevelMain]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x1f3801){
console['log'](_0x1f3801);
console['log']('Loading\x20original\x20levels\x20...');
this['director']['loadLevel'](this['director']['currentLevel']);

}
}else{
this['director']['loadLevel'](this['director']['currentLevel']);

}if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['spawnEntity'](EntityPointerSelector,0x32,0x32);

}ig['soundHandler']['bgmPlayer']['play'](ig['soundHandler']['bgmPlayer']['soundList']['background']);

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

},'splashClick':function(){
var _0x5d82ae=ig['domHandler']['getElementById']('#play');
ig['domHandler']['hide'](_0x5d82ae);
ig['apiHandler']['run']('MJSFooter');
ig['apiHandler']['run']('MJSHeader');
ig['game']['start']();

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x30717e){
for(i=0x0;
i<_0x30717e['length'];
i++){
if($('#'+_0x30717e[i]))$('#'+_0x30717e[i])['show']();
if(document['getElementById'](_0x30717e[i]))document['getElementById'](_0x30717e[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3643b1){
for(i=0x0;
i<_0x3643b1['length'];
i++){
if($('#'+_0x3643b1[i]))$('#'+_0x3643b1[i])['hide']();
if(document['getElementById'](_0x3643b1[i]))document['getElementById'](_0x3643b1[i])['style']['visibility']='hidden';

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
for(var _0x124344=0x0;
_0x124344<this['entities']['length'];
_0x124344++){
if(this['entities'][_0x124344]['ignorePause']){
this['entities'][_0x124344]['update']();

}
}
},'checkWhilePaused':function(){
var _0x4976fa={

};
for(var _0x5ef305=0x0;
_0x5ef305<this['entities']['length'];
_0x5ef305++){
var _0x24c436=this['entities'][_0x5ef305];
if(_0x24c436['ignorePause']){
if(_0x24c436['type']==ig['Entity']['TYPE']['NONE']&&_0x24c436['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x24c436['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x39a82e={

},_0x46fa74=Math['floor'](_0x24c436['pos']['x']/this['cellSize']),_0x58199e=Math['floor'](_0x24c436['pos']['y']/this['cellSize']),_0x5c563e=Math['floor']((_0x24c436['pos']['x']+_0x24c436['size']['x'])/this['cellSize'])+0x1,_0x3aeee5=Math['floor']((_0x24c436['pos']['y']+_0x24c436['size']['y'])/this['cellSize'])+0x1;
for(var _0x3d0762=_0x46fa74;
_0x3d0762<_0x5c563e;
_0x3d0762++){
for(var _0x2e8086=_0x58199e;
_0x2e8086<_0x3aeee5;
_0x2e8086++){
if(!_0x4976fa[_0x3d0762]){
_0x4976fa[_0x3d0762]={

};
_0x4976fa[_0x3d0762][_0x2e8086]=[_0x24c436];

}else if(!_0x4976fa[_0x3d0762][_0x2e8086]){
_0x4976fa[_0x3d0762][_0x2e8086]=[_0x24c436];

}else{
var _0x38532e=_0x4976fa[_0x3d0762][_0x2e8086];
for(var _0xddeff3=0x0;
_0xddeff3<_0x38532e['length'];
_0xddeff3++){
if(_0x24c436['touches'](_0x38532e[_0xddeff3])&&!_0x39a82e[_0x38532e[_0xddeff3]['id']]){
_0x39a82e[_0x38532e[_0xddeff3]['id']]=!![];
ig['Entity']['checkPair'](_0x24c436,_0x38532e[_0xddeff3]);

}
}_0x38532e['push'](_0x24c436);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c'+_['__$']+_['___']+_['$$_']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x26dfd3,_0x4f02eb,_0x224a9f){
var _0x526449=_0x26dfd3['canvas'];
_0x26dfd3['clearRect'](0x0,0x0,_0x4f02eb,_0x224a9f);
_0x526449['style']['display']='none';
_0x526449['offsetHeight'];
_0x526449['style']['display']='inherit';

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
},'debugCL':function(_0x413301){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x413301);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x413301);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x413301);

}this['debugLine']++;

}console['log'](_0x413301);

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
var _0x699c6b=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x699c6b,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x699c6b,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

}ig['soundHandler']=null;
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
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'!'+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){
'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['$$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+',\x5c\x22'+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$_$']+_['$$$_']+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+_['$$_$']+'\x5c\x22!='+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['___']+_['$$$_']+_['_$']+_['$$$$']+'\x5c'+_['$__']+_['___']+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'&&('+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+_['__']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$_$_']+_['$$__']+_['$$$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

},'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.'+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

},'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'='+_['$$$$']+_['_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$__']+_['__']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'(){

}),\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'('+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['_$']+(![]+'')[_['_$_']]+_['$$$_']+');
'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'(\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$$_']+','+_['_$']+'=\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.$(\x5c\x22'+_['$$__']+_['$_$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c\x22),\x5c'+_['__$']+_['$_$']+_['$$_']+'='+_['___']+';
\x5c'+_['__$']+_['$_$']+_['$$_']+'<'+_['_$']+'.'+(![]+'')[_['_$_']]+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'\x5c'+_['__$']+_['$__']+_['$$$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+';
\x5c'+_['__$']+_['$_$']+_['$$_']+'++)'+_['$$$_']+'='+_['_$']+'[\x5c'+_['__$']+_['$_$']+_['$$_']+'].\x5c'+_['__$']+_['$__']+_['$$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22'+_['_$_']+_['$$_$']+'\x5c\x22),\x5c'+_['__$']+_['__$']+_['$$$']+_['$_$$']+'\x5c'+_['__$']+_['$_$']+_['_$_']+_['$$$_']+_['$$__']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['_$_']+_['$$$_']+'('+_['$$$_']+')
}();
'+'\x22')())();

});

