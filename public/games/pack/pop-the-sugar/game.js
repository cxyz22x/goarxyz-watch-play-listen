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
'TutorialDesktop':'Click\x20on\x20the\x20sugar','TutorialMobile':'Tap\x20on\x20the\x20sugar','TutorialToPopIt':'to\x20pop\x20it!','TutorialEnd':'Good\x20job!','Seconds':'Seconds','Settings':'SETTINGS','Paused':'PAUSED','TimesUp':'TIME\x20IS\x20UP!','Score':'Score','Best':'Best'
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
var _0x2000ce=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3441b7=_0x2000ce['MobileAdInGamePreroll'],_0x67a397=_0x3441b7+_0x2000ce['MobileAdInGamePreroll2'],_0x2000ce=_0x67a397+_0x2000ce['MobileAdInGamePreroll3'],_0x216688=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x216688);
_0x216688<=_0x3441b7?this['selectedOverlayName']='MobileAdInGamePreroll':_0x216688<=_0x67a397?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x216688<=_0x2000ce&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x1c300e){
var _0x28ad23=_0x1c300e,_0x15dc42=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x28ad23+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x28ad23--;
0x0>_0x28ad23&&(clearInterval(_0x15dc42),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x5b958e=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x483dd3=_0x5b958e['MobileAdInGameHeader'],_0x210452=_0x483dd3+_0x5b958e['MobileAdInGameHeader2'],_0x5b958e=_0x210452+_0x5b958e['MobileAdInGameHeader3'],_0x2d914d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2d914d);
_0x2d914d<=_0x483dd3?this['selectedOverlayName']='MobileAdInGameHeader':_0x2d914d<=_0x210452?this['selectedOverlayName']='MobileAdInGameHeader2':_0x2d914d<=_0x5b958e&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x120d52){
var _0x2b9f0f=setInterval(function(){
_0x120d52--;
0x0>_0x120d52&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x2b9f0f));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x2d4e43=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x5738e6=_0x2d4e43['MobileAdInGameFooter'],_0x1b8d6c=_0x5738e6+_0x2d4e43['MobileAdInGameFooter2'],_0x2d4e43=_0x1b8d6c+_0x2d4e43['MobileAdInGameFooter3'],_0x34ee54=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x34ee54);
_0x34ee54<=_0x5738e6?this['selectedOverlayName']='MobileAdInGameFooter':_0x34ee54<=_0x1b8d6c?this['selectedOverlayName']='MobileAdInGameFooter2':_0x34ee54<=_0x2d4e43&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x3e3469){
var _0x58a8f0=setInterval(function(){
_0x3e3469--;
0x0>_0x3e3469&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x58a8f0));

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
var _0x3cbffe=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x5cdff9=_0x3cbffe['MobileAdInGameEnd'],_0x4591d0=_0x5cdff9+_0x3cbffe['MobileAdInGameEnd2'],_0x3cbffe=_0x4591d0+_0x3cbffe['MobileAdInGameEnd3'],_0x2328d0=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x2328d0);
_0x2328d0<=_0x5cdff9?this['selectedOverlayName']='MobileAdInGameEnd':_0x2328d0<=_0x4591d0?this['selectedOverlayName']='MobileAdInGameEnd2':_0x2328d0<=_0x3cbffe&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x4a55ea){
var _0x59b634=_0x4a55ea,_0x19e4d2=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x59b634+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x59b634--;
0x0>_0x59b634&&(clearInterval(_0x19e4d2),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x5101cd,_0x4969d8){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x5101cd['document']?_0x4969d8(_0x5101cd,!0x0):function(_0x4d0324){
if(!_0x4d0324['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x4969d8(_0x4d0324);

}:_0x4969d8(_0x5101cd);

}('undefined'!=typeof window?window:this,function(_0x5148b6,_0x203410){
function _0x3483f6(_0x465e1f,_0x695187){
_0x695187=_0x695187||_0x54030b;
var _0x4924ca=_0x695187['createElement']('script');
_0x4924ca['text']=_0x465e1f;
_0x695187['head']['appendChild'](_0x4924ca)['parentNode']['removeChild'](_0x4924ca);

}function _0x565b22(_0x25675a){
var _0x104c92=!!_0x25675a&&'length'in _0x25675a&&_0x25675a['length'],_0x5d5d38=_0x448dda['type'](_0x25675a);
return'function'!==_0x5d5d38&&!_0x448dda['isWindow'](_0x25675a)&&('array'===_0x5d5d38||0x0===_0x104c92||'number'==typeof _0x104c92&&0x0<_0x104c92&&_0x104c92-0x1 in _0x25675a);

}function _0x4387c6(_0x31bf9b,_0x4ef6a4){
return _0x31bf9b['nodeName']&&_0x31bf9b['nodeName']['toLowerCase']()===_0x4ef6a4['toLowerCase']();

}function _0x2136ce(_0x14da32,_0x54e8d6,_0x320e67){
return _0x448dda['isFunction'](_0x54e8d6)?_0x448dda['grep'](_0x14da32,function(_0x47b318,_0x3cc5ee){
return!!_0x54e8d6['call'](_0x47b318,_0x3cc5ee,_0x47b318)!==_0x320e67;

}):_0x54e8d6['nodeType']?_0x448dda['grep'](_0x14da32,function(_0x1e0a80){
return _0x1e0a80===_0x54e8d6!==_0x320e67;

}):'string'!=typeof _0x54e8d6?_0x448dda['grep'](_0x14da32,function(_0x5a0c4c){
return-0x1<_0x5a0bce['call'](_0x54e8d6,_0x5a0c4c)!==_0x320e67;

}):_0x37bcce['test'](_0x54e8d6)?_0x448dda['filter'](_0x54e8d6,_0x14da32,_0x320e67):(_0x54e8d6=_0x448dda['filter'](_0x54e8d6,_0x14da32),_0x448dda['grep'](_0x14da32,function(_0x26741d){
return-0x1<_0x5a0bce['call'](_0x54e8d6,_0x26741d)!==_0x320e67&&0x1===_0x26741d['nodeType'];

}));

}function _0x6b412b(_0x208043,_0x180c3a){
for(;
(_0x208043=_0x208043[_0x180c3a])&&0x1!==_0x208043['nodeType'];
);
return _0x208043;

}function _0x34af21(_0x4a7bc5){
return _0x4a7bc5;

}function _0x2fa41d(_0x4bd068){
throw _0x4bd068;

}function _0x247496(_0xdd039f,_0x51bb2b,_0x24dc0a,_0x30563c){
var _0x95e5d5;
try{
_0xdd039f&&_0x448dda['isFunction'](_0x95e5d5=_0xdd039f['promise'])?_0x95e5d5['call'](_0xdd039f)['done'](_0x51bb2b)['fail'](_0x24dc0a):_0xdd039f&&_0x448dda['isFunction'](_0x95e5d5=_0xdd039f['then'])?_0x95e5d5['call'](_0xdd039f,_0x51bb2b,_0x24dc0a):_0x51bb2b['apply'](void 0x0,[_0xdd039f]['slice'](_0x30563c));

}catch(_0x3ecb3b){
_0x24dc0a['apply'](void 0x0,[_0x3ecb3b]);

}
}function _0x4b946e(){
_0x54030b['removeEventListener']('DOMContentLoaded',_0x4b946e);
_0x5148b6['removeEventListener']('load',_0x4b946e);
_0x448dda['ready']();

}function _0x44686d(){
this['expando']=_0x448dda['expando']+_0x44686d['uid']++;

}function _0x4872d8(_0xfede27,_0x43d69a,_0x20dd09){
var _0x42963c;
if(void 0x0===_0x20dd09&&0x1===_0xfede27['nodeType'])if(_0x42963c='data-'+_0x43d69a['replace'](_0x54721e,'-$&')['toLowerCase'](),_0x20dd09=_0xfede27['getAttribute'](_0x42963c),'string'==typeof _0x20dd09){
try{
_0x20dd09='true'===_0x20dd09||'false'!==_0x20dd09&&('null'===_0x20dd09?null:_0x20dd09===+_0x20dd09+''?+_0x20dd09:_0x273829['test'](_0x20dd09)?JSON['parse'](_0x20dd09):_0x20dd09);

}catch(_0x1db479){

}_0x2ba35e['set'](_0xfede27,_0x43d69a,_0x20dd09);

}else _0x20dd09=void 0x0;
return _0x20dd09;

}function _0x1e2969(_0x44e500,_0x376e0e,_0x5de486,_0x44b751){
var _0x2e3e53,_0x501b28=0x1,_0x27693c=0x14,_0x38ce46=_0x44b751?function(){
return _0x44b751['cur']();

}:function(){
return _0x448dda['css'](_0x44e500,_0x376e0e,'');

},_0x30c839=_0x38ce46(),_0x30d4c4=_0x5de486&&_0x5de486[0x3]||(_0x448dda['cssNumber'][_0x376e0e]?'':'px'),_0x47ee4a=(_0x448dda['cssNumber'][_0x376e0e]||'px'!==_0x30d4c4&&+_0x30c839)&&_0x46a897['exec'](_0x448dda['css'](_0x44e500,_0x376e0e));
if(_0x47ee4a&&_0x47ee4a[0x3]!==_0x30d4c4){
_0x30d4c4=_0x30d4c4||_0x47ee4a[0x3];
_0x5de486=_0x5de486||[];
_0x47ee4a=+_0x30c839||0x1;
do _0x501b28=_0x501b28||'.5',_0x47ee4a/=_0x501b28,_0x448dda['style'](_0x44e500,_0x376e0e,_0x47ee4a+_0x30d4c4);
while(_0x501b28!==(_0x501b28=_0x38ce46()/_0x30c839)&&0x1!==_0x501b28&&--_0x27693c);

}return _0x5de486&&(_0x47ee4a=+_0x47ee4a||+_0x30c839||0x0,_0x2e3e53=_0x5de486[0x1]?_0x47ee4a+(_0x5de486[0x1]+0x1)*_0x5de486[0x2]:+_0x5de486[0x2],_0x44b751&&(_0x44b751['unit']=_0x30d4c4,_0x44b751['start']=_0x47ee4a,_0x44b751['end']=_0x2e3e53)),_0x2e3e53;

}function _0xa98783(_0x39f958,_0x40ccdb){
for(var _0x21eaa3,_0x5dfedc,_0x3bf4cc=[],_0x48bace=0x0,_0x23e9d2=_0x39f958['length'];
_0x48bace<_0x23e9d2;
_0x48bace++)if(_0x5dfedc=_0x39f958[_0x48bace],_0x5dfedc['style'])if(_0x21eaa3=_0x5dfedc['style']['display'],_0x40ccdb){
if('none'===_0x21eaa3&&(_0x3bf4cc[_0x48bace]=_0x4e661d['get'](_0x5dfedc,'display')||null,_0x3bf4cc[_0x48bace]||(_0x5dfedc['style']['display']='')),''===_0x5dfedc['style']['display']&&_0x1651ae(_0x5dfedc)){
_0x21eaa3=_0x3bf4cc;
var _0x42bc3c=_0x48bace,_0x3336e7,_0x201bd3=void 0x0;
_0x3336e7=_0x5dfedc['ownerDocument'];
var _0x5704f2=_0x5dfedc['nodeName'];
_0x3336e7=(_0x5dfedc=_0x4dfd57[_0x5704f2])?_0x5dfedc:(_0x201bd3=_0x3336e7['body']['appendChild'](_0x3336e7['createElement'](_0x5704f2)),_0x5dfedc=_0x448dda['css'](_0x201bd3,'display'),_0x201bd3['parentNode']['removeChild'](_0x201bd3),'none'===_0x5dfedc&&(_0x5dfedc='block'),_0x4dfd57[_0x5704f2]=_0x5dfedc,_0x5dfedc);
_0x21eaa3[_0x42bc3c]=_0x3336e7;

}
}else'none'!==_0x21eaa3&&(_0x3bf4cc[_0x48bace]='none',_0x4e661d['set'](_0x5dfedc,'display',_0x21eaa3));
for(_0x48bace=0x0;
_0x48bace<_0x23e9d2;
_0x48bace++)null!=_0x3bf4cc[_0x48bace]&&(_0x39f958[_0x48bace]['style']['display']=_0x3bf4cc[_0x48bace]);
return _0x39f958;

}function _0x1c197a(_0x43c8c9,_0x5b2f33){
var _0x208b42;
return _0x208b42='undefined'!=typeof _0x43c8c9['getElementsByTagName']?_0x43c8c9['getElementsByTagName'](_0x5b2f33||'*'):'undefined'!=typeof _0x43c8c9['querySelectorAll']?_0x43c8c9['querySelectorAll'](_0x5b2f33||'*'):[],void 0x0===_0x5b2f33||_0x5b2f33&&_0x4387c6(_0x43c8c9,_0x5b2f33)?_0x448dda['merge']([_0x43c8c9],_0x208b42):_0x208b42;

}function _0x4940bc(_0x40b7dc,_0x3ac0de){
for(var _0x35e226=0x0,_0x464f8c=_0x40b7dc['length'];
_0x35e226<_0x464f8c;
_0x35e226++)_0x4e661d['set'](_0x40b7dc[_0x35e226],'globalEval',!_0x3ac0de||_0x4e661d['get'](_0x3ac0de[_0x35e226],'globalEval'));

}function _0x35d028(_0x42b216,_0x4f08d2,_0x5825c5,_0x2126ab,_0x23a02f){
for(var _0x4b1cf8,_0x5a49e1,_0x440bf4,_0x188589,_0xa29374=_0x4f08d2['createDocumentFragment'](),_0x2e95d1=[],_0x16169d=0x0,_0x2407e8=_0x42b216['length'];
_0x16169d<_0x2407e8;
_0x16169d++)if(_0x4b1cf8=_0x42b216[_0x16169d],_0x4b1cf8||0x0===_0x4b1cf8)if('object'===_0x448dda['type'](_0x4b1cf8))_0x448dda['merge'](_0x2e95d1,_0x4b1cf8['nodeType']?[_0x4b1cf8]:_0x4b1cf8);
else if(_0x452a4d['test'](_0x4b1cf8)){
_0x5a49e1=_0x5a49e1||_0xa29374['appendChild'](_0x4f08d2['createElement']('div'));
_0x440bf4=(_0x446ee9['exec'](_0x4b1cf8)||['',''])[0x1]['toLowerCase']();
_0x440bf4=_0x3ded0f[_0x440bf4]||_0x3ded0f['_default'];
_0x5a49e1['innerHTML']=_0x440bf4[0x1]+_0x448dda['htmlPrefilter'](_0x4b1cf8)+_0x440bf4[0x2];
for(_0x440bf4=_0x440bf4[0x0];
_0x440bf4--;
)_0x5a49e1=_0x5a49e1['lastChild'];
_0x448dda['merge'](_0x2e95d1,_0x5a49e1['childNodes']);
_0x5a49e1=_0xa29374['firstChild'];
_0x5a49e1['textContent']='';

}else _0x2e95d1['push'](_0x4f08d2['createTextNode'](_0x4b1cf8));
_0xa29374['textContent']='';
for(_0x16169d=0x0;
_0x4b1cf8=_0x2e95d1[_0x16169d++];
)if(_0x2126ab&&-0x1<_0x448dda['inArray'](_0x4b1cf8,_0x2126ab))_0x23a02f&&_0x23a02f['push'](_0x4b1cf8);
else if(_0x188589=_0x448dda['contains'](_0x4b1cf8['ownerDocument'],_0x4b1cf8),_0x5a49e1=_0x1c197a(_0xa29374['appendChild'](_0x4b1cf8),'script'),_0x188589&&_0x4940bc(_0x5a49e1),_0x5825c5)for(_0x440bf4=0x0;
_0x4b1cf8=_0x5a49e1[_0x440bf4++];
)_0x44cb78['test'](_0x4b1cf8['type']||'')&&_0x5825c5['push'](_0x4b1cf8);
return _0xa29374;

}function _0x2d8b00(){
return!0x0;

}function _0x3a397a(){
return!0x1;

}function _0x5a9599(){
try{
return _0x54030b['activeElement'];

}catch(_0x6735ae){

}
}function _0x357d02(_0x5bdf29,_0xcc07ea,_0x841c56,_0x4d312f,_0x294d94,_0x52d204){
var _0x3dd441,_0x287b26;
if('object'==typeof _0xcc07ea){
'string'!=typeof _0x841c56&&(_0x4d312f=_0x4d312f||_0x841c56,_0x841c56=void 0x0);
for(_0x287b26 in _0xcc07ea)_0x357d02(_0x5bdf29,_0x287b26,_0x841c56,_0x4d312f,_0xcc07ea[_0x287b26],_0x52d204);
return _0x5bdf29;

}if(null==_0x4d312f&&null==_0x294d94?(_0x294d94=_0x841c56,_0x4d312f=_0x841c56=void 0x0):null==_0x294d94&&('string'==typeof _0x841c56?(_0x294d94=_0x4d312f,_0x4d312f=void 0x0):(_0x294d94=_0x4d312f,_0x4d312f=_0x841c56,_0x841c56=void 0x0)),!0x1===_0x294d94)_0x294d94=_0x3a397a;
else if(!_0x294d94)return _0x5bdf29;
return 0x1===_0x52d204&&(_0x3dd441=_0x294d94,_0x294d94=function(_0x1e465a){
return _0x448dda()['off'](_0x1e465a),_0x3dd441['apply'](this,arguments);

},_0x294d94['guid']=_0x3dd441['guid']||(_0x3dd441['guid']=_0x448dda['guid']++)),_0x5bdf29['each'](function(){
_0x448dda['event']['add'](this,_0xcc07ea,_0x294d94,_0x4d312f,_0x841c56);

});

}function _0x465911(_0x5d5c29,_0x11094f){
return _0x4387c6(_0x5d5c29,'table')&&_0x4387c6(0xb!==_0x11094f['nodeType']?_0x11094f:_0x11094f['firstChild'],'tr')?_0x448dda('>tbody',_0x5d5c29)[0x0]||_0x5d5c29:_0x5d5c29;

}function _0x5bc66b(_0x3487ee){
return _0x3487ee['type']=(null!==_0x3487ee['getAttribute']('type'))+'/'+_0x3487ee['type'],_0x3487ee;

}function _0x35442a(_0x351443){
var _0x1293e8=_0x3f9e3c['exec'](_0x351443['type']);
return _0x1293e8?_0x351443['type']=_0x1293e8[0x1]:_0x351443['removeAttribute']('type'),_0x351443;

}function _0x3e0f43(_0x185358,_0x142e8f){
var _0x22b3ed,_0x29f2a8,_0x283bf5,_0x12e2e1,_0x54d07b,_0x2665fc;
if(0x1===_0x142e8f['nodeType']){
if(_0x4e661d['hasData'](_0x185358)&&(_0x22b3ed=_0x4e661d['access'](_0x185358),_0x29f2a8=_0x4e661d['set'](_0x142e8f,_0x22b3ed),_0x2665fc=_0x22b3ed['events']))for(_0x283bf5 in(delete _0x29f2a8['handle'],_0x29f2a8['events']={

},_0x2665fc)){
_0x22b3ed=0x0;
for(_0x29f2a8=_0x2665fc[_0x283bf5]['length'];
_0x22b3ed<_0x29f2a8;
_0x22b3ed++)_0x448dda['event']['add'](_0x142e8f,_0x283bf5,_0x2665fc[_0x283bf5][_0x22b3ed]);

}_0x2ba35e['hasData'](_0x185358)&&(_0x12e2e1=_0x2ba35e['access'](_0x185358),_0x54d07b=_0x448dda['extend']({

},_0x12e2e1),_0x2ba35e['set'](_0x142e8f,_0x54d07b));

}
}function _0x1d5fd7(_0x253abe,_0x1ef59d,_0x4d2551,_0xc68a32){
_0x1ef59d=_0x206a5d['apply']([],_0x1ef59d);
var _0x1a8036,_0x370878,_0x2a7240,_0x2f687f,_0x3a3037=0x0,_0x58fb5d=_0x253abe['length'],_0x5141e2=_0x58fb5d-0x1,_0x16b941=_0x1ef59d[0x0],_0x23c6a4=_0x448dda['isFunction'](_0x16b941);
if(_0x23c6a4||0x1<_0x58fb5d&&'string'==typeof _0x16b941&&!_0x2aae6f['checkClone']&&_0x3b9d26['test'](_0x16b941))return _0x253abe['each'](function(_0x24bd6b){
var _0x5ae096=_0x253abe['eq'](_0x24bd6b);
_0x23c6a4&&(_0x1ef59d[0x0]=_0x16b941['call'](this,_0x24bd6b,_0x5ae096['html']()));
_0x1d5fd7(_0x5ae096,_0x1ef59d,_0x4d2551,_0xc68a32);

});
if(_0x58fb5d&&(_0x1a8036=_0x35d028(_0x1ef59d,_0x253abe[0x0]['ownerDocument'],!0x1,_0x253abe,_0xc68a32),_0x370878=_0x1a8036['firstChild'],0x1===_0x1a8036['childNodes']['length']&&(_0x1a8036=_0x370878),_0x370878||_0xc68a32)){
_0x370878=_0x448dda['map'](_0x1c197a(_0x1a8036,'script'),_0x5bc66b);
for(_0x2a7240=_0x370878['length'];
_0x3a3037<_0x58fb5d;
_0x3a3037++)_0x2f687f=_0x1a8036,_0x3a3037!==_0x5141e2&&(_0x2f687f=_0x448dda['clone'](_0x2f687f,!0x0,!0x0),_0x2a7240&&_0x448dda['merge'](_0x370878,_0x1c197a(_0x2f687f,'script'))),_0x4d2551['call'](_0x253abe[_0x3a3037],_0x2f687f,_0x3a3037);
if(_0x2a7240){
_0x1a8036=_0x370878[_0x370878['length']-0x1]['ownerDocument'];
_0x448dda['map'](_0x370878,_0x35442a);
for(_0x3a3037=0x0;
_0x3a3037<_0x2a7240;
_0x3a3037++)_0x2f687f=_0x370878[_0x3a3037],_0x44cb78['test'](_0x2f687f['type']||'')&&!_0x4e661d['access'](_0x2f687f,'globalEval')&&_0x448dda['contains'](_0x1a8036,_0x2f687f)&&(_0x2f687f['src']?_0x448dda['_evalUrl']&&_0x448dda['_evalUrl'](_0x2f687f['src']):_0x3483f6(_0x2f687f['textContent']['replace'](_0x51a18e,''),_0x1a8036));

}
}return _0x253abe;

}function _0x22f47d(_0x515053,_0x20679c,_0x2463fc){
for(var _0xee47d9=_0x20679c?_0x448dda['filter'](_0x20679c,_0x515053):_0x515053,_0x1ef809=0x0;
null!=(_0x20679c=_0xee47d9[_0x1ef809]);
_0x1ef809++)_0x2463fc||0x1!==_0x20679c['nodeType']||_0x448dda['cleanData'](_0x1c197a(_0x20679c)),_0x20679c['parentNode']&&(_0x2463fc&&_0x448dda['contains'](_0x20679c['ownerDocument'],_0x20679c)&&_0x4940bc(_0x1c197a(_0x20679c,'script')),_0x20679c['parentNode']['removeChild'](_0x20679c));
return _0x515053;

}function _0x12daa6(_0x226cfd,_0x2f44ab,_0x256ae4){
var _0x18159d,_0x5ebeaa,_0xca317a,_0x2e3d6e,_0x466457=_0x226cfd['style'];
return _0x256ae4=_0x256ae4||_0x570920(_0x226cfd),_0x256ae4&&(_0x2e3d6e=_0x256ae4['getPropertyValue'](_0x2f44ab)||_0x256ae4[_0x2f44ab],''!==_0x2e3d6e||_0x448dda['contains'](_0x226cfd['ownerDocument'],_0x226cfd)||(_0x2e3d6e=_0x448dda['style'](_0x226cfd,_0x2f44ab)),!_0x2aae6f['pixelMarginRight']()&&_0x522f4c['test'](_0x2e3d6e)&&_0x5b5db3['test'](_0x2f44ab)&&(_0x18159d=_0x466457['width'],_0x5ebeaa=_0x466457['minWidth'],_0xca317a=_0x466457['maxWidth'],_0x466457['minWidth']=_0x466457['maxWidth']=_0x466457['width']=_0x2e3d6e,_0x2e3d6e=_0x256ae4['width'],_0x466457['width']=_0x18159d,_0x466457['minWidth']=_0x5ebeaa,_0x466457['maxWidth']=_0xca317a)),void 0x0!==_0x2e3d6e?_0x2e3d6e+'':_0x2e3d6e;

}function _0x18aa22(_0x18040d,_0x2b0a21){
return{
'get':function(){
return _0x18040d()?void delete this['get']:(this['get']=_0x2b0a21)['apply'](this,arguments);

}
};

}function _0x1d69bb(_0x2c7afa){
var _0x4c57f0=_0x448dda['cssProps'][_0x2c7afa];
if(!_0x4c57f0){
var _0x4c57f0=_0x448dda['cssProps'],_0x4b5f52;
_0x32f8e8:if(_0x4b5f52=_0x2c7afa,!(_0x4b5f52 in _0x46cde9)){
for(var _0x472679=_0x4b5f52[0x0]['toUpperCase']()+_0x4b5f52['slice'](0x1),_0x337a41=_0x3296a6['length'];
_0x337a41--;
)if(_0x4b5f52=_0x3296a6[_0x337a41]+_0x472679,_0x4b5f52 in _0x46cde9)break _0x32f8e8;
_0x4b5f52=void 0x0;

}_0x4c57f0=_0x4c57f0[_0x2c7afa]=_0x4b5f52||_0x2c7afa;

}return _0x4c57f0;

}function _0x2dcb46(_0xa0cd13,_0x2de09e,_0x200b81){
return(_0xa0cd13=_0x46a897['exec'](_0x2de09e))?Math['max'](0x0,_0xa0cd13[0x2]-(_0x200b81||0x0))+(_0xa0cd13[0x3]||'px'):_0x2de09e;

}function _0x14de75(_0x3f0319,_0x30c8bf,_0x2955fe,_0x506351,_0x4d56a9){
var _0x3ccba8=0x0;
for(_0x30c8bf=_0x2955fe===(_0x506351?'border':'content')?0x4:'width'===_0x30c8bf?0x1:0x0;
0x4>_0x30c8bf;
_0x30c8bf+=0x2)'margin'===_0x2955fe&&(_0x3ccba8+=_0x448dda['css'](_0x3f0319,_0x2955fe+_0x244881[_0x30c8bf],!0x0,_0x4d56a9)),_0x506351?('content'===_0x2955fe&&(_0x3ccba8-=_0x448dda['css'](_0x3f0319,'padding'+_0x244881[_0x30c8bf],!0x0,_0x4d56a9)),'margin'!==_0x2955fe&&(_0x3ccba8-=_0x448dda['css'](_0x3f0319,'border'+_0x244881[_0x30c8bf]+'Width',!0x0,_0x4d56a9))):(_0x3ccba8+=_0x448dda['css'](_0x3f0319,'padding'+_0x244881[_0x30c8bf],!0x0,_0x4d56a9),'padding'!==_0x2955fe&&(_0x3ccba8+=_0x448dda['css'](_0x3f0319,'border'+_0x244881[_0x30c8bf]+'Width',!0x0,_0x4d56a9)));
return _0x3ccba8;

}function _0x4723f3(_0x421f42,_0x2ab649,_0x5be3be){
var _0x3140a3,_0x557f59=_0x570920(_0x421f42),_0x2a6c8d=_0x12daa6(_0x421f42,_0x2ab649,_0x557f59),_0x572b92='border-box'===_0x448dda['css'](_0x421f42,'boxSizing',!0x1,_0x557f59);
return _0x522f4c['test'](_0x2a6c8d)?_0x2a6c8d:(_0x3140a3=_0x572b92&&(_0x2aae6f['boxSizingReliable']()||_0x2a6c8d===_0x421f42['style'][_0x2ab649]),'auto'===_0x2a6c8d&&(_0x2a6c8d=_0x421f42['offset'+_0x2ab649[0x0]['toUpperCase']()+_0x2ab649['slice'](0x1)]),_0x2a6c8d=parseFloat(_0x2a6c8d)||0x0,_0x2a6c8d+_0x14de75(_0x421f42,_0x2ab649,_0x5be3be||(_0x572b92?'border':'content'),_0x3140a3,_0x557f59)+'px');

}function _0x48ea98(_0x1bad27,_0x5b0c56,_0xb02247,_0x203f36,_0x8c2bd6){
return new _0x48ea98['prototype']['init'](_0x1bad27,_0x5b0c56,_0xb02247,_0x203f36,_0x8c2bd6);

}function _0x807017(){
_0x44f303&&(!0x1===_0x54030b['hidden']&&_0x5148b6['requestAnimationFrame']?_0x5148b6['requestAnimationFrame'](_0x807017):_0x5148b6['setTimeout'](_0x807017,_0x448dda['fx']['interval']),_0x448dda['fx']['tick']());

}function _0x25b6bc(){
return _0x5148b6['setTimeout'](function(){
_0xc47755=void 0x0;

}),_0xc47755=_0x448dda['now']();

}function _0x3832a8(_0x3133e1,_0x24c4ca){
var _0x3673c7,_0x487e67=0x0,_0x3c167f={
'height':_0x3133e1
};
for(_0x24c4ca=_0x24c4ca?0x1:0x0;
0x4>_0x487e67;
_0x487e67+=0x2-_0x24c4ca)_0x3673c7=_0x244881[_0x487e67],_0x3c167f['margin'+_0x3673c7]=_0x3c167f['padding'+_0x3673c7]=_0x3133e1;
return _0x24c4ca&&(_0x3c167f['opacity']=_0x3c167f['width']=_0x3133e1),_0x3c167f;

}function _0x5137fc(_0x57818e,_0x4e5f0b,_0x352de3){
for(var _0x3b0251,_0x26d320=(_0x2fb584['tweeners'][_0x4e5f0b]||[])['concat'](_0x2fb584['tweeners']['*']),_0x5e8329=0x0,_0x4d2bb9=_0x26d320['length'];
_0x5e8329<_0x4d2bb9;
_0x5e8329++)if(_0x3b0251=_0x26d320[_0x5e8329]['call'](_0x352de3,_0x4e5f0b,_0x57818e))return _0x3b0251;

}function _0x2fb584(_0x134336,_0x5c5b02,_0x10fa7a){
var _0x500da9,_0x3a7564,_0x46f1e7=0x0,_0x10ed45=_0x2fb584['prefilters']['length'],_0x4790ea=_0x448dda['Deferred']()['always'](function(){
delete _0x196aa4['elem'];

}),_0x196aa4=function(){
if(_0x3a7564)return!0x1;
for(var _0x4e3e30=_0xc47755||_0x25b6bc(),_0x4e3e30=Math['max'](0x0,_0x4eecc1['startTime']+_0x4eecc1['duration']-_0x4e3e30),_0x88a7c5=0x1-(_0x4e3e30/_0x4eecc1['duration']||0x0),_0x51127f=0x0,_0x4ca8b2=_0x4eecc1['tweens']['length'];
_0x51127f<_0x4ca8b2;
_0x51127f++)_0x4eecc1['tweens'][_0x51127f]['run'](_0x88a7c5);
return _0x4790ea['notifyWith'](_0x134336,[_0x4eecc1,_0x88a7c5,_0x4e3e30]),0x1>_0x88a7c5&&_0x4ca8b2?_0x4e3e30:(_0x4ca8b2||_0x4790ea['notifyWith'](_0x134336,[_0x4eecc1,0x1,0x0]),_0x4790ea['resolveWith'](_0x134336,[_0x4eecc1]),!0x1);

},_0x4eecc1=_0x4790ea['promise']({
'elem':_0x134336,'props':_0x448dda['extend']({

},_0x5c5b02),'opts':_0x448dda['extend'](!0x0,{
'specialEasing':{

},'easing':_0x448dda['easing']['_default']
},_0x10fa7a),'originalProperties':_0x5c5b02,'originalOptions':_0x10fa7a,'startTime':_0xc47755||_0x25b6bc(),'duration':_0x10fa7a['duration'],'tweens':[],'createTween':function(_0x3ef580,_0x52bb76){
var _0x28ba0a=_0x448dda['Tween'](_0x134336,_0x4eecc1['opts'],_0x3ef580,_0x52bb76,_0x4eecc1['opts']['specialEasing'][_0x3ef580]||_0x4eecc1['opts']['easing']);
return _0x4eecc1['tweens']['push'](_0x28ba0a),_0x28ba0a;

},'stop':function(_0xbdd5e6){
var _0x34836f=0x0,_0x3878f4=_0xbdd5e6?_0x4eecc1['tweens']['length']:0x0;
if(_0x3a7564)return this;
for(_0x3a7564=!0x0;
_0x34836f<_0x3878f4;
_0x34836f++)_0x4eecc1['tweens'][_0x34836f]['run'](0x1);
return _0xbdd5e6?(_0x4790ea['notifyWith'](_0x134336,[_0x4eecc1,0x1,0x0]),_0x4790ea['resolveWith'](_0x134336,[_0x4eecc1,_0xbdd5e6])):_0x4790ea['rejectWith'](_0x134336,[_0x4eecc1,_0xbdd5e6]),this;

}
});
_0x5c5b02=_0x4eecc1['props'];
_0x10fa7a=_0x4eecc1['opts']['specialEasing'];
var _0x4c166b,_0xe02bda,_0x54ffb5,_0x44c954;
for(_0x500da9 in _0x5c5b02)if(_0x4c166b=_0x448dda['camelCase'](_0x500da9),_0xe02bda=_0x10fa7a[_0x4c166b],_0x54ffb5=_0x5c5b02[_0x500da9],Array['isArray'](_0x54ffb5)&&(_0xe02bda=_0x54ffb5[0x1],_0x54ffb5=_0x5c5b02[_0x500da9]=_0x54ffb5[0x0]),_0x500da9!==_0x4c166b&&(_0x5c5b02[_0x4c166b]=_0x54ffb5,delete _0x5c5b02[_0x500da9]),_0x44c954=_0x448dda['cssHooks'][_0x4c166b],_0x44c954&&'expand'in _0x44c954)for(_0x500da9 in(_0x54ffb5=_0x44c954['expand'](_0x54ffb5),delete _0x5c5b02[_0x4c166b],_0x54ffb5))_0x500da9 in _0x5c5b02||(_0x5c5b02[_0x500da9]=_0x54ffb5[_0x500da9],_0x10fa7a[_0x500da9]=_0xe02bda);
else _0x10fa7a[_0x4c166b]=_0xe02bda;
for(;
_0x46f1e7<_0x10ed45;
_0x46f1e7++)if(_0x500da9=_0x2fb584['prefilters'][_0x46f1e7]['call'](_0x4eecc1,_0x134336,_0x5c5b02,_0x4eecc1['opts']))return _0x448dda['isFunction'](_0x500da9['stop'])&&(_0x448dda['_queueHooks'](_0x4eecc1['elem'],_0x4eecc1['opts']['queue'])['stop']=_0x448dda['proxy'](_0x500da9['stop'],_0x500da9)),_0x500da9;
return _0x448dda['map'](_0x5c5b02,_0x5137fc,_0x4eecc1),_0x448dda['isFunction'](_0x4eecc1['opts']['start'])&&_0x4eecc1['opts']['start']['call'](_0x134336,_0x4eecc1),_0x4eecc1['progress'](_0x4eecc1['opts']['progress'])['done'](_0x4eecc1['opts']['done'],_0x4eecc1['opts']['complete'])['fail'](_0x4eecc1['opts']['fail'])['always'](_0x4eecc1['opts']['always']),_0x448dda['fx']['timer'](_0x448dda['extend'](_0x196aa4,{
'elem':_0x134336,'anim':_0x4eecc1,'queue':_0x4eecc1['opts']['queue']
})),_0x4eecc1;

}function _0x5c9cfa(_0x3a359d){
return(_0x3a359d['match'](_0x335e19)||[])['join']('\x20');

}function _0x3ff06e(_0x13e91a){
return _0x13e91a['getAttribute']&&_0x13e91a['getAttribute']('class')||'';

}function _0x3a0e66(_0x7d87a0,_0x40debf,_0x5ad406,_0x49c5e6){
var _0x28c016;
if(Array['isArray'](_0x40debf))_0x448dda['each'](_0x40debf,function(_0x25f4e8,_0x1407d3){
_0x5ad406||_0x179d9d['test'](_0x7d87a0)?_0x49c5e6(_0x7d87a0,_0x1407d3):_0x3a0e66(_0x7d87a0+'['+('object'==typeof _0x1407d3&&null!=_0x1407d3?_0x25f4e8:'')+']',_0x1407d3,_0x5ad406,_0x49c5e6);

});
else if(_0x5ad406||'object'!==_0x448dda['type'](_0x40debf))_0x49c5e6(_0x7d87a0,_0x40debf);
else for(_0x28c016 in _0x40debf)_0x3a0e66(_0x7d87a0+'['+_0x28c016+']',_0x40debf[_0x28c016],_0x5ad406,_0x49c5e6);

}function _0x54c6d0(_0x10c45d){
return function(_0x2aadda,_0x15b359){
'string'!=typeof _0x2aadda&&(_0x15b359=_0x2aadda,_0x2aadda='*');
var _0x4ded1c,_0x1b5587=0x0,_0x53121d=_0x2aadda['toLowerCase']()['match'](_0x335e19)||[];
if(_0x448dda['isFunction'](_0x15b359))for(;
_0x4ded1c=_0x53121d[_0x1b5587++];
)'+'===_0x4ded1c[0x0]?(_0x4ded1c=_0x4ded1c['slice'](0x1)||'*',(_0x10c45d[_0x4ded1c]=_0x10c45d[_0x4ded1c]||[])['unshift'](_0x15b359)):(_0x10c45d[_0x4ded1c]=_0x10c45d[_0x4ded1c]||[])['push'](_0x15b359);

};

}function _0x5bbc38(_0x24f87f,_0x5d538b,_0x26c0a7,_0xf18bde){
function _0x15bf68(_0x2658a3){
var _0x37d9c5;
return _0x52cd84[_0x2658a3]=!0x0,_0x448dda['each'](_0x24f87f[_0x2658a3]||[],function(_0x1611a7,_0x128374){
var _0x4ba611=_0x128374(_0x5d538b,_0x26c0a7,_0xf18bde);
return'string'!=typeof _0x4ba611||_0x52d824||_0x52cd84[_0x4ba611]?_0x52d824?!(_0x37d9c5=_0x4ba611):void 0x0:(_0x5d538b['dataTypes']['unshift'](_0x4ba611),_0x15bf68(_0x4ba611),!0x1);

}),_0x37d9c5;

}var _0x52cd84={

},_0x52d824=_0x24f87f===_0x345432;
return _0x15bf68(_0x5d538b['dataTypes'][0x0])||!_0x52cd84['*']&&_0x15bf68('*');

}function _0x28ea31(_0xcefa42,_0x243042){
var _0x21f357,_0x58e416,_0x3f8dbb=_0x448dda['ajaxSettings']['flatOptions']||{

};
for(_0x21f357 in _0x243042)void 0x0!==_0x243042[_0x21f357]&&((_0x3f8dbb[_0x21f357]?_0xcefa42:_0x58e416||(_0x58e416={

}))[_0x21f357]=_0x243042[_0x21f357]);
return _0x58e416&&_0x448dda['extend'](!0x0,_0xcefa42,_0x58e416),_0xcefa42;

}var _0x1e6b93=[],_0x54030b=_0x5148b6['document'],_0x199848=Object['getPrototypeOf'],_0x58edc5=_0x1e6b93['slice'],_0x206a5d=_0x1e6b93['concat'],_0x5e658b=_0x1e6b93['push'],_0x5a0bce=_0x1e6b93['indexOf'],_0x4d9f0e={

},_0x4eb4b0=_0x4d9f0e['toString'],_0x386818=_0x4d9f0e['hasOwnProperty'],_0x5283ee=_0x386818['toString'],_0x43758d=_0x5283ee['call'](Object),_0x2aae6f={

},_0x448dda=function(_0x25f373,_0x57b6e4){
return new _0x448dda['fn']['init'](_0x25f373,_0x57b6e4);

},_0xfe006d=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x2c0b89=/^-ms-/,_0x369e05=/-([a-z])/g,_0x125925=function(_0x161a41,_0x3e14bd){
return _0x3e14bd['toUpperCase']();

};
_0x448dda['fn']=_0x448dda['prototype']={
'jquery':'3.2.1','constructor':_0x448dda,'length':0x0,'toArray':function(){
return _0x58edc5['call'](this);

},'get':function(_0x11cb53){
return null==_0x11cb53?_0x58edc5['call'](this):0x0>_0x11cb53?this[_0x11cb53+this['length']]:this[_0x11cb53];

},'pushStack':function(_0x2b93b3){
_0x2b93b3=_0x448dda['merge'](this['constructor'](),_0x2b93b3);
return _0x2b93b3['prevObject']=this,_0x2b93b3;

},'each':function(_0x36e1ae){
return _0x448dda['each'](this,_0x36e1ae);

},'map':function(_0xb03a41){
return this['pushStack'](_0x448dda['map'](this,function(_0x3417a6,_0x182599){
return _0xb03a41['call'](_0x3417a6,_0x182599,_0x3417a6);

}));

},'slice':function(){
return this['pushStack'](_0x58edc5['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x3b42df){
var _0x5c14e3=this['length'];
_0x3b42df=+_0x3b42df+(0x0>_0x3b42df?_0x5c14e3:0x0);
return this['pushStack'](0x0<=_0x3b42df&&_0x3b42df<_0x5c14e3?[this[_0x3b42df]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x5e658b,'sort':_0x1e6b93['sort'],'splice':_0x1e6b93['splice']
};
_0x448dda['extend']=_0x448dda['fn']['extend']=function(){
var _0x45a6cb,_0x4ca543,_0x33c03a,_0x5af5fc,_0x4aadeb,_0x180dd0,_0x11d9e9=arguments[0x0]||{

},_0x29a429=0x1,_0x3758d5=arguments['length'],_0x58a368=!0x1;
'boolean'==typeof _0x11d9e9&&(_0x58a368=_0x11d9e9,_0x11d9e9=arguments[_0x29a429]||{

},_0x29a429++);
'object'==typeof _0x11d9e9||_0x448dda['isFunction'](_0x11d9e9)||(_0x11d9e9={

});
for(_0x29a429===_0x3758d5&&(_0x11d9e9=this,_0x29a429--);
_0x29a429<_0x3758d5;
_0x29a429++)if(null!=(_0x45a6cb=arguments[_0x29a429]))for(_0x4ca543 in _0x45a6cb)_0x33c03a=_0x11d9e9[_0x4ca543],_0x5af5fc=_0x45a6cb[_0x4ca543],_0x11d9e9!==_0x5af5fc&&(_0x58a368&&_0x5af5fc&&(_0x448dda['isPlainObject'](_0x5af5fc)||(_0x4aadeb=Array['isArray'](_0x5af5fc)))?(_0x4aadeb?(_0x4aadeb=!0x1,_0x180dd0=_0x33c03a&&Array['isArray'](_0x33c03a)?_0x33c03a:[]):_0x180dd0=_0x33c03a&&_0x448dda['isPlainObject'](_0x33c03a)?_0x33c03a:{

},_0x11d9e9[_0x4ca543]=_0x448dda['extend'](_0x58a368,_0x180dd0,_0x5af5fc)):void 0x0!==_0x5af5fc&&(_0x11d9e9[_0x4ca543]=_0x5af5fc));
return _0x11d9e9;

};
_0x448dda['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x39c35f){
throw Error(_0x39c35f);

},'noop':function(){

},'isFunction':function(_0x370337){
return'function'===_0x448dda['type'](_0x370337);

},'isWindow':function(_0x1fd975){
return null!=_0x1fd975&&_0x1fd975===_0x1fd975['window'];

},'isNumeric':function(_0x3832ae){
var _0x44d782=_0x448dda['type'](_0x3832ae);
return('number'===_0x44d782||'string'===_0x44d782)&&!isNaN(_0x3832ae-parseFloat(_0x3832ae));

},'isPlainObject':function(_0x5ea172){
var _0x23bed5,_0x38b57a;
return!(!_0x5ea172||'[object\x20Object]'!==_0x4eb4b0['call'](_0x5ea172))&&(!(_0x23bed5=_0x199848(_0x5ea172))||(_0x38b57a=_0x386818['call'](_0x23bed5,'constructor')&&_0x23bed5['constructor'],'function'==typeof _0x38b57a&&_0x5283ee['call'](_0x38b57a)===_0x43758d));

},'isEmptyObject':function(_0x344109){
for(var _0x59650a in _0x344109)return!0x1;
return!0x0;

},'type':function(_0x25d40f){
return null==_0x25d40f?_0x25d40f+'':'object'==typeof _0x25d40f||'function'==typeof _0x25d40f?_0x4d9f0e[_0x4eb4b0['call'](_0x25d40f)]||'object':typeof _0x25d40f;

},'globalEval':function(_0x4a86ac){
_0x3483f6(_0x4a86ac);

},'camelCase':function(_0x3dfff6){
return _0x3dfff6['replace'](_0x2c0b89,'ms-')['replace'](_0x369e05,_0x125925);

},'each':function(_0x2e4399,_0x454125){
var _0x2ad186,_0x59eb54=0x0;
if(_0x565b22(_0x2e4399))for(_0x2ad186=_0x2e4399['length'];
_0x59eb54<_0x2ad186&&!0x1!==_0x454125['call'](_0x2e4399[_0x59eb54],_0x59eb54,_0x2e4399[_0x59eb54]);
_0x59eb54++);
else for(_0x59eb54 in _0x2e4399)if(!0x1===_0x454125['call'](_0x2e4399[_0x59eb54],_0x59eb54,_0x2e4399[_0x59eb54]))break;
return _0x2e4399;

},'trim':function(_0xe01cb9){
return null==_0xe01cb9?'':(_0xe01cb9+'')['replace'](_0xfe006d,'');

},'makeArray':function(_0x11c209,_0x309e11){
var _0x4df204=_0x309e11||[];
return null!=_0x11c209&&(_0x565b22(Object(_0x11c209))?_0x448dda['merge'](_0x4df204,'string'==typeof _0x11c209?[_0x11c209]:_0x11c209):_0x5e658b['call'](_0x4df204,_0x11c209)),_0x4df204;

},'inArray':function(_0x5be4c6,_0x47ee95,_0x30d108){
return null==_0x47ee95?-0x1:_0x5a0bce['call'](_0x47ee95,_0x5be4c6,_0x30d108);

},'merge':function(_0x4f6163,_0x463468){
for(var _0x18a8b1=+_0x463468['length'],_0x18fb6f=0x0,_0x424ff7=_0x4f6163['length'];
_0x18fb6f<_0x18a8b1;
_0x18fb6f++)_0x4f6163[_0x424ff7++]=_0x463468[_0x18fb6f];
return _0x4f6163['length']=_0x424ff7,_0x4f6163;

},'grep':function(_0x167467,_0x13c222,_0x326ab0){
for(var _0x23bbd1=[],_0x5be6bb=0x0,_0x57e9db=_0x167467['length'],_0x44c603=!_0x326ab0;
_0x5be6bb<_0x57e9db;
_0x5be6bb++)_0x326ab0=!_0x13c222(_0x167467[_0x5be6bb],_0x5be6bb),_0x326ab0!==_0x44c603&&_0x23bbd1['push'](_0x167467[_0x5be6bb]);
return _0x23bbd1;

},'map':function(_0x2deeb5,_0x1e8ea4,_0x3fb7ad){
var _0x5c41e2,_0x1748c3,_0x9bde27=0x0,_0x19a160=[];
if(_0x565b22(_0x2deeb5))for(_0x5c41e2=_0x2deeb5['length'];
_0x9bde27<_0x5c41e2;
_0x9bde27++)_0x1748c3=_0x1e8ea4(_0x2deeb5[_0x9bde27],_0x9bde27,_0x3fb7ad),null!=_0x1748c3&&_0x19a160['push'](_0x1748c3);
else for(_0x9bde27 in _0x2deeb5)_0x1748c3=_0x1e8ea4(_0x2deeb5[_0x9bde27],_0x9bde27,_0x3fb7ad),null!=_0x1748c3&&_0x19a160['push'](_0x1748c3);
return _0x206a5d['apply']([],_0x19a160);

},'guid':0x1,'proxy':function(_0x3de27b,_0x5e6eb8){
var _0x4c521c,_0x958250,_0x2350cf;
if('string'==typeof _0x5e6eb8&&(_0x4c521c=_0x3de27b[_0x5e6eb8],_0x5e6eb8=_0x3de27b,_0x3de27b=_0x4c521c),_0x448dda['isFunction'](_0x3de27b))return _0x958250=_0x58edc5['call'](arguments,0x2),_0x2350cf=function(){
return _0x3de27b['apply'](_0x5e6eb8||this,_0x958250['concat'](_0x58edc5['call'](arguments)));

},_0x2350cf['guid']=_0x3de27b['guid']=_0x3de27b['guid']||_0x448dda['guid']++,_0x2350cf;

},'now':Date['now'],'support':_0x2aae6f
});
'function'==typeof Symbol&&(_0x448dda['fn'][Symbol['iterator']]=_0x1e6b93[Symbol['iterator']]);
_0x448dda['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x310755,_0x2e70b7){
_0x4d9f0e['[object\x20'+_0x2e70b7+']']=_0x2e70b7['toLowerCase']();

});
var _0x585114,_0x2f113c=_0x5148b6,_0xa963f2=function(_0x1835df,_0xc6d2,_0x4325f8,_0x4d56cc){
var _0x28a627,_0x36b5de,_0xd2eaf3,_0x341bbe,_0x204f7a,_0x183fad=_0xc6d2&&_0xc6d2['ownerDocument'],_0x326dee=_0xc6d2?_0xc6d2['nodeType']:0x9;
if(_0x4325f8=_0x4325f8||[],'string'!=typeof _0x1835df||!_0x1835df||0x1!==_0x326dee&&0x9!==_0x326dee&&0xb!==_0x326dee)return _0x4325f8;
if(!_0x4d56cc&&((_0xc6d2?_0xc6d2['ownerDocument']||_0xc6d2:_0x4e0fc6)!==_0x5d3bf2&&_0x3852bb(_0xc6d2),_0xc6d2=_0xc6d2||_0x5d3bf2,_0x12d6b5)){
if(0xb!==_0x326dee&&(_0x341bbe=_0x5280e6['exec'](_0x1835df)))if(_0x28a627=_0x341bbe[0x1])if(0x9===_0x326dee){
if(!(_0x36b5de=_0xc6d2['getElementById'](_0x28a627)))return _0x4325f8;
if(_0x36b5de['id']===_0x28a627)return _0x4325f8['push'](_0x36b5de),_0x4325f8;

}else{
if(_0x183fad&&(_0x36b5de=_0x183fad['getElementById'](_0x28a627))&&_0x3ff04b(_0xc6d2,_0x36b5de)&&_0x36b5de['id']===_0x28a627)return _0x4325f8['push'](_0x36b5de),_0x4325f8;

}else{
if(_0x341bbe[0x2])return _0x32c830['apply'](_0x4325f8,_0xc6d2['getElementsByTagName'](_0x1835df)),_0x4325f8;
if((_0x28a627=_0x341bbe[0x3])&&_0x5d6614['getElementsByClassName']&&_0xc6d2['getElementsByClassName'])return _0x32c830['apply'](_0x4325f8,_0xc6d2['getElementsByClassName'](_0x28a627)),_0x4325f8;

}if(_0x5d6614['qsa']&&!_0x57ebc6[_0x1835df+'\x20']&&(!_0x114ef8||!_0x114ef8['test'](_0x1835df))){
if(0x1!==_0x326dee)_0x183fad=_0xc6d2,_0x204f7a=_0x1835df;
else if('object'!==_0xc6d2['nodeName']['toLowerCase']()){
(_0xd2eaf3=_0xc6d2['getAttribute']('id'))?_0xd2eaf3=_0xd2eaf3['replace'](_0x2996a3,_0x1c33df):_0xc6d2['setAttribute']('id',_0xd2eaf3=_0x150464);
_0x36b5de=_0x9ed2f5(_0x1835df);
for(_0x28a627=_0x36b5de['length'];
_0x28a627--;
)_0x36b5de[_0x28a627]='#'+_0xd2eaf3+'\x20'+_0x125bfe(_0x36b5de[_0x28a627]);
_0x204f7a=_0x36b5de['join'](',');
_0x183fad=_0x3e65d8['test'](_0x1835df)&&_0x3e250c(_0xc6d2['parentNode'])||_0xc6d2;

}if(_0x204f7a)try{
return _0x32c830['apply'](_0x4325f8,_0x183fad['querySelectorAll'](_0x204f7a)),_0x4325f8;

}catch(_0x30e161){

}finally{
_0xd2eaf3===_0x150464&&_0xc6d2['removeAttribute']('id');

}
}
}return _0x45f81c(_0x1835df['replace'](_0x5c8185,'$1'),_0xc6d2,_0x4325f8,_0x4d56cc);

},_0x555dce=function(){
function _0x19c864(_0x5084ca,_0x35d0aa){
return _0x75604b['push'](_0x5084ca+'\x20')>_0x5503f6['cacheLength']&&delete _0x19c864[_0x75604b['shift']()],_0x19c864[_0x5084ca+'\x20']=_0x35d0aa;

}var _0x75604b=[];
return _0x19c864;

},_0x1a3cf6=function(_0x1fcefe){
return _0x1fcefe[_0x150464]=!0x0,_0x1fcefe;

},_0x10daa3=function(_0x25e74f){
var _0x39d1f2=_0x5d3bf2['createElement']('fieldset');
try{
return!!_0x25e74f(_0x39d1f2);

}catch(_0x346af2){
return!0x1;

}finally{
_0x39d1f2['parentNode']&&_0x39d1f2['parentNode']['removeChild'](_0x39d1f2);

}
},_0x391ebf=function(_0x543ebe,_0x27b865){
for(var _0x10a337=_0x543ebe['split']('|'),_0x96a60f=_0x10a337['length'];
_0x96a60f--;
)_0x5503f6['attrHandle'][_0x10a337[_0x96a60f]]=_0x27b865;

},_0x510e42=function(_0x441bee,_0x3d08a5){
var _0x4a2e9c=_0x3d08a5&&_0x441bee,_0x51b5c4=_0x4a2e9c&&0x1===_0x441bee['nodeType']&&0x1===_0x3d08a5['nodeType']&&_0x441bee['sourceIndex']-_0x3d08a5['sourceIndex'];
if(_0x51b5c4)return _0x51b5c4;
if(_0x4a2e9c)for(;
_0x4a2e9c=_0x4a2e9c['nextSibling'];
)if(_0x4a2e9c===_0x3d08a5)return-0x1;
return _0x441bee?0x1:-0x1;

},_0x3b7e9e=function(_0x18de4a){
return function(_0x59cce2){
return'input'===_0x59cce2['nodeName']['toLowerCase']()&&_0x59cce2['type']===_0x18de4a;

};

},_0x5c591f=function(_0x543cc7){
return function(_0x21ab3d){
var _0x531c7c=_0x21ab3d['nodeName']['toLowerCase']();
return('input'===_0x531c7c||'button'===_0x531c7c)&&_0x21ab3d['type']===_0x543cc7;

};

},_0x44080b=function(_0x56534e){
return function(_0x2638dd){
return'form'in _0x2638dd?_0x2638dd['parentNode']&&!0x1===_0x2638dd['disabled']?'label'in _0x2638dd?'label'in _0x2638dd['parentNode']?_0x2638dd['parentNode']['disabled']===_0x56534e:_0x2638dd['disabled']===_0x56534e:_0x2638dd['isDisabled']===_0x56534e||_0x2638dd['isDisabled']!==!_0x56534e&&_0x5f621f(_0x2638dd)===_0x56534e:_0x2638dd['disabled']===_0x56534e:'label'in _0x2638dd&&_0x2638dd['disabled']===_0x56534e;

};

},_0xa18353=function(_0x18e562){
return _0x1a3cf6(function(_0x2c2324){
return _0x2c2324=+_0x2c2324,_0x1a3cf6(function(_0x1ed8a6,_0x4aa04f){
for(var _0x34675a,_0x3798ab=_0x18e562([],_0x1ed8a6['length'],_0x2c2324),_0x1ef229=_0x3798ab['length'];
_0x1ef229--;
)_0x1ed8a6[_0x34675a=_0x3798ab[_0x1ef229]]&&(_0x1ed8a6[_0x34675a]=!(_0x4aa04f[_0x34675a]=_0x1ed8a6[_0x34675a]));

});

});

},_0x3e250c=function(_0x7a70f8){
return _0x7a70f8&&'undefined'!=typeof _0x7a70f8['getElementsByTagName']&&_0x7a70f8;

},_0x42238d=function(){

},_0x125bfe=function(_0x12456a){
for(var _0x3b1ebb=0x0,_0x50f9a5=_0x12456a['length'],_0x233f10='';
_0x3b1ebb<_0x50f9a5;
_0x3b1ebb++)_0x233f10+=_0x12456a[_0x3b1ebb]['value'];
return _0x233f10;

},_0x348063=function(_0x1fcae2,_0x4f5351,_0xd2d6b7){
var _0x10b6e8=_0x4f5351['dir'],_0xeb20ca=_0x4f5351['next'],_0x199756=_0xeb20ca||_0x10b6e8,_0x23e1d0=_0xd2d6b7&&'parentNode'===_0x199756,_0x598de1=_0x41f845++;
return _0x4f5351['first']?function(_0x331ece,_0x1d662e,_0x5eaccd){
for(;
_0x331ece=_0x331ece[_0x10b6e8];
)if(0x1===_0x331ece['nodeType']||_0x23e1d0)return _0x1fcae2(_0x331ece,_0x1d662e,_0x5eaccd);
return!0x1;

}:function(_0x5220b9,_0x597938,_0x1064db){
var _0x55dc0d,_0x2e9ee0,_0x4257ad,_0x400d98=[_0x394e48,_0x598de1];
if(_0x1064db)for(;
_0x5220b9=_0x5220b9[_0x10b6e8];
){
if((0x1===_0x5220b9['nodeType']||_0x23e1d0)&&_0x1fcae2(_0x5220b9,_0x597938,_0x1064db))return!0x0;

}else for(;
_0x5220b9=_0x5220b9[_0x10b6e8];
)if(0x1===_0x5220b9['nodeType']||_0x23e1d0)if(_0x4257ad=_0x5220b9[_0x150464]||(_0x5220b9[_0x150464]={

}),_0x2e9ee0=_0x4257ad[_0x5220b9['uniqueID']]||(_0x4257ad[_0x5220b9['uniqueID']]={

}),_0xeb20ca&&_0xeb20ca===_0x5220b9['nodeName']['toLowerCase']())_0x5220b9=_0x5220b9[_0x10b6e8]||_0x5220b9;
else{
if((_0x55dc0d=_0x2e9ee0[_0x199756])&&_0x55dc0d[0x0]===_0x394e48&&_0x55dc0d[0x1]===_0x598de1)return _0x400d98[0x2]=_0x55dc0d[0x2];
if(_0x2e9ee0[_0x199756]=_0x400d98,_0x400d98[0x2]=_0x1fcae2(_0x5220b9,_0x597938,_0x1064db))return!0x0;

}return!0x1;

};

},_0x3eb4ec=function(_0x1e2de5){
return 0x1<_0x1e2de5['length']?function(_0x544fb1,_0x54a551,_0x1379ca){
for(var _0x32ea44=_0x1e2de5['length'];
_0x32ea44--;
)if(!_0x1e2de5[_0x32ea44](_0x544fb1,_0x54a551,_0x1379ca))return!0x1;
return!0x0;

}:_0x1e2de5[0x0];

},_0x40f55a=function(_0x4110c7,_0x18be75,_0x8a7695,_0x4c3e96,_0x3471f0){
for(var _0x4355c7,_0x5be269=[],_0x55fae8=0x0,_0x42dc4b=_0x4110c7['length'],_0x41727d=null!=_0x18be75;
_0x55fae8<_0x42dc4b;
_0x55fae8++)(_0x4355c7=_0x4110c7[_0x55fae8])&&(_0x8a7695&&!_0x8a7695(_0x4355c7,_0x4c3e96,_0x3471f0)||(_0x5be269['push'](_0x4355c7),_0x41727d&&_0x18be75['push'](_0x55fae8)));
return _0x5be269;

},_0x4758ad=function(_0x2e4ef1,_0x45c780,_0x45391a,_0xafc543,_0x5dd2e0,_0xd03caf){
return _0xafc543&&!_0xafc543[_0x150464]&&(_0xafc543=_0x4758ad(_0xafc543)),_0x5dd2e0&&!_0x5dd2e0[_0x150464]&&(_0x5dd2e0=_0x4758ad(_0x5dd2e0,_0xd03caf)),_0x1a3cf6(function(_0x29a5fd,_0x1c6527,_0x32f201,_0x17978f){
var _0x5ed165,_0xbac424,_0x31a969=[],_0x4fff32=[],_0xb60fc0=_0x1c6527['length'],_0x175ecc;
if(!(_0x175ecc=_0x29a5fd)){
_0x175ecc=_0x45c780||'*';
for(var _0x5034d3=_0x32f201['nodeType']?[_0x32f201]:_0x32f201,_0x2edfc3=[],_0x1f6a7e=0x0,_0x194386=_0x5034d3['length'];
_0x1f6a7e<_0x194386;
_0x1f6a7e++)_0xa963f2(_0x175ecc,_0x5034d3[_0x1f6a7e],_0x2edfc3);
_0x175ecc=_0x2edfc3;

}_0x175ecc=!_0x2e4ef1||!_0x29a5fd&&_0x45c780?_0x175ecc:_0x40f55a(_0x175ecc,_0x31a969,_0x2e4ef1,_0x32f201,_0x17978f);
_0x5034d3=_0x45391a?_0x5dd2e0||(_0x29a5fd?_0x2e4ef1:_0xb60fc0||_0xafc543)?[]:_0x1c6527:_0x175ecc;
if(_0x45391a&&_0x45391a(_0x175ecc,_0x5034d3,_0x32f201,_0x17978f),_0xafc543){
_0x5ed165=_0x40f55a(_0x5034d3,_0x4fff32);
_0xafc543(_0x5ed165,[],_0x32f201,_0x17978f);
for(_0x32f201=_0x5ed165['length'];
_0x32f201--;
)(_0xbac424=_0x5ed165[_0x32f201])&&(_0x5034d3[_0x4fff32[_0x32f201]]=!(_0x175ecc[_0x4fff32[_0x32f201]]=_0xbac424));

}if(_0x29a5fd){
if(_0x5dd2e0||_0x2e4ef1){
if(_0x5dd2e0){
_0x5ed165=[];
for(_0x32f201=_0x5034d3['length'];
_0x32f201--;
)(_0xbac424=_0x5034d3[_0x32f201])&&_0x5ed165['push'](_0x175ecc[_0x32f201]=_0xbac424);
_0x5dd2e0(null,_0x5034d3=[],_0x5ed165,_0x17978f);

}for(_0x32f201=_0x5034d3['length'];
_0x32f201--;
)(_0xbac424=_0x5034d3[_0x32f201])&&-0x1<(_0x5ed165=_0x5dd2e0?_0x4f133f(_0x29a5fd,_0xbac424):_0x31a969[_0x32f201])&&(_0x29a5fd[_0x5ed165]=!(_0x1c6527[_0x5ed165]=_0xbac424));

}
}else _0x5034d3=_0x40f55a(_0x5034d3===_0x1c6527?_0x5034d3['splice'](_0xb60fc0,_0x5034d3['length']):_0x5034d3),_0x5dd2e0?_0x5dd2e0(null,_0x1c6527,_0x5034d3,_0x17978f):_0x32c830['apply'](_0x1c6527,_0x5034d3);

});

},_0x5036d9=function(_0x2e548b){
var _0x33262d,_0x1561bc,_0x5c9298,_0x2b1a89=_0x2e548b['length'],_0x581e45=_0x5503f6['relative'][_0x2e548b[0x0]['type']];
_0x1561bc=_0x581e45||_0x5503f6['relative']['\x20'];
for(var _0x54f057=_0x581e45?0x1:0x0,_0x18c363=_0x348063(function(_0x21d747){
return _0x21d747===_0x33262d;

},_0x1561bc,!0x0),_0xcc73ee=_0x348063(function(_0x5b6465){
return-0x1<_0x4f133f(_0x33262d,_0x5b6465);

},_0x1561bc,!0x0),_0x2d8a31=[function(_0x34ee0e,_0x1826cc,_0x17befd){
_0x34ee0e=!_0x581e45&&(_0x17befd||_0x1826cc!==_0x15063a)||((_0x33262d=_0x1826cc)['nodeType']?_0x18c363(_0x34ee0e,_0x1826cc,_0x17befd):_0xcc73ee(_0x34ee0e,_0x1826cc,_0x17befd));
return _0x33262d=null,_0x34ee0e;

}];
_0x54f057<_0x2b1a89;
_0x54f057++)if(_0x1561bc=_0x5503f6['relative'][_0x2e548b[_0x54f057]['type']])_0x2d8a31=[_0x348063(_0x3eb4ec(_0x2d8a31),_0x1561bc)];
else{
if(_0x1561bc=_0x5503f6['filter'][_0x2e548b[_0x54f057]['type']]['apply'](null,_0x2e548b[_0x54f057]['matches']),_0x1561bc[_0x150464]){
for(_0x5c9298=++_0x54f057;
_0x5c9298<_0x2b1a89&&!_0x5503f6['relative'][_0x2e548b[_0x5c9298]['type']];
_0x5c9298++);
return _0x4758ad(0x1<_0x54f057&&_0x3eb4ec(_0x2d8a31),0x1<_0x54f057&&_0x125bfe(_0x2e548b['slice'](0x0,_0x54f057-0x1)['concat']({
'value':'\x20'===_0x2e548b[_0x54f057-0x2]['type']?'*':''
}))['replace'](_0x5c8185,'$1'),_0x1561bc,_0x54f057<_0x5c9298&&_0x5036d9(_0x2e548b['slice'](_0x54f057,_0x5c9298)),_0x5c9298<_0x2b1a89&&_0x5036d9(_0x2e548b=_0x2e548b['slice'](_0x5c9298)),_0x5c9298<_0x2b1a89&&_0x125bfe(_0x2e548b));

}_0x2d8a31['push'](_0x1561bc);

}return _0x3eb4ec(_0x2d8a31);

},_0x2f3cbc,_0x5d6614,_0x5503f6,_0x4b651d,_0x38496b,_0x9ed2f5,_0xc9b70d,_0x45f81c,_0x15063a,_0x30fe9e,_0x430b21,_0x3852bb,_0x5d3bf2,_0x22320f,_0x12d6b5,_0x114ef8,_0x2dce76,_0x310fb8,_0x3ff04b,_0x150464='sizzle'+0x1*new Date(),_0x4e0fc6=_0x2f113c['document'],_0x394e48=0x0,_0x41f845=0x0,_0x2612e3=_0x555dce(),_0x2554a4=_0x555dce(),_0x57ebc6=_0x555dce(),_0x2acc9d=function(_0x386598,_0x56eb8b){
return _0x386598===_0x56eb8b&&(_0x430b21=!0x0),0x0;

},_0x4772a5={

}['hasOwnProperty'],_0x339fe2=[],_0x90da13=_0x339fe2['pop'],_0xdc9a2d=_0x339fe2['push'],_0x32c830=_0x339fe2['push'],_0x1437e2=_0x339fe2['slice'],_0x4f133f=function(_0x29eab7,_0x33960a){
for(var _0x33853d=0x0,_0xc45289=_0x29eab7['length'];
_0x33853d<_0xc45289;
_0x33853d++)if(_0x29eab7[_0x33853d]===_0x33960a)return _0x33853d;
return-0x1;

},_0x5c7fae=/[\x20\t\r\n\f]+/g,_0x5c8185=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x4f463c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x2a03f8=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x2217eb=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x197f98=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x111fba=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x623c74={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x1c6151=/^(?:input|select|textarea|button)$/i,_0x29c90c=/^h\d$/i,_0x2dbd9a=/^[^{
]+\{
\s*\[native \w/,_0x5280e6=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x3e65d8=/[+~]/,_0x2920f7=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x15aa35=function(_0x28e369,_0x450f3c,_0x59d561){
_0x28e369='0x'+_0x450f3c-0x10000;
return _0x28e369!==_0x28e369||_0x59d561?_0x450f3c:0x0>_0x28e369?String['fromCharCode'](_0x28e369+0x10000):String['fromCharCode'](_0x28e369>>0xa|0xd800,0x3ff&_0x28e369|0xdc00);

},_0x2996a3=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x1c33df=function(_0xce0d85,_0x1a1886){
return _0x1a1886?' '===_0xce0d85?'�':_0xce0d85['slice'](0x0,-0x1)+'\x5c'+_0xce0d85['charCodeAt'](_0xce0d85['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0xce0d85;

},_0x949461=function(){
_0x3852bb();

},_0x5f621f=_0x348063(function(_0x5708e4){
return!0x0===_0x5708e4['disabled']&&('form'in _0x5708e4||'label'in _0x5708e4);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x32c830['apply'](_0x339fe2=_0x1437e2['call'](_0x4e0fc6['childNodes']),_0x4e0fc6['childNodes']),_0x339fe2[_0x4e0fc6['childNodes']['length']]['nodeType'];

}catch(_0x28d502){
_0x32c830={
'apply':_0x339fe2['length']?function(_0x1f7453,_0x11e796){
_0xdc9a2d['apply'](_0x1f7453,_0x1437e2['call'](_0x11e796));

}:function(_0x368a70,_0x144820){
for(var _0x2eb3e9=_0x368a70['length'],_0x455b80=0x0;
_0x368a70[_0x2eb3e9++]=_0x144820[_0x455b80++];
);
_0x368a70['length']=_0x2eb3e9-0x1;

}
};

}_0x5d6614=_0xa963f2['support']={

};
_0x38496b=_0xa963f2['isXML']=function(_0x4f452a){
_0x4f452a=_0x4f452a&&(_0x4f452a['ownerDocument']||_0x4f452a)['documentElement'];
return!!_0x4f452a&&'HTML'!==_0x4f452a['nodeName'];

};
_0x3852bb=_0xa963f2['setDocument']=function(_0x4c486f){
var _0x3c5bde,_0x1883f2;
_0x4c486f=_0x4c486f?_0x4c486f['ownerDocument']||_0x4c486f:_0x4e0fc6;
return _0x4c486f!==_0x5d3bf2&&0x9===_0x4c486f['nodeType']&&_0x4c486f['documentElement']?(_0x5d3bf2=_0x4c486f,_0x22320f=_0x5d3bf2['documentElement'],_0x12d6b5=!_0x38496b(_0x5d3bf2),_0x4e0fc6!==_0x5d3bf2&&(_0x1883f2=_0x5d3bf2['defaultView'])&&_0x1883f2['top']!==_0x1883f2&&(_0x1883f2['addEventListener']?_0x1883f2['addEventListener']('unload',_0x949461,!0x1):_0x1883f2['attachEvent']&&_0x1883f2['attachEvent']('onunload',_0x949461)),_0x5d6614['attributes']=_0x10daa3(function(_0xe40dc9){
return _0xe40dc9['className']='i',!_0xe40dc9['getAttribute']('className');

}),_0x5d6614['getElementsByTagName']=_0x10daa3(function(_0x23d5f1){
return _0x23d5f1['appendChild'](_0x5d3bf2['createComment']('')),!_0x23d5f1['getElementsByTagName']('*')['length'];

}),_0x5d6614['getElementsByClassName']=_0x2dbd9a['test'](_0x5d3bf2['getElementsByClassName']),_0x5d6614['getById']=_0x10daa3(function(_0xcae6b4){
return _0x22320f['appendChild'](_0xcae6b4)['id']=_0x150464,!_0x5d3bf2['getElementsByName']||!_0x5d3bf2['getElementsByName'](_0x150464)['length'];

}),_0x5d6614['getById']?(_0x5503f6['filter']['ID']=function(_0x2b6a77){
var _0x447324=_0x2b6a77['replace'](_0x2920f7,_0x15aa35);
return function(_0x382c45){
return _0x382c45['getAttribute']('id')===_0x447324;

};

},_0x5503f6['find']['ID']=function(_0x47b2e2,_0x40e09b){
if('undefined'!=typeof _0x40e09b['getElementById']&&_0x12d6b5){
var _0x2c2f50=_0x40e09b['getElementById'](_0x47b2e2);
return _0x2c2f50?[_0x2c2f50]:[];

}
}):(_0x5503f6['filter']['ID']=function(_0x2611be){
var _0x5df2ca=_0x2611be['replace'](_0x2920f7,_0x15aa35);
return function(_0xf88bb3){
return(_0xf88bb3='undefined'!=typeof _0xf88bb3['getAttributeNode']&&_0xf88bb3['getAttributeNode']('id'))&&_0xf88bb3['value']===_0x5df2ca;

};

},_0x5503f6['find']['ID']=function(_0x1e68e5,_0x4728d8){
if('undefined'!=typeof _0x4728d8['getElementById']&&_0x12d6b5){
var _0x56c7d5,_0x577b72,_0x62daf9,_0x2781f7=_0x4728d8['getElementById'](_0x1e68e5);
if(_0x2781f7){
if(_0x56c7d5=_0x2781f7['getAttributeNode']('id'),_0x56c7d5&&_0x56c7d5['value']===_0x1e68e5)return[_0x2781f7];
_0x62daf9=_0x4728d8['getElementsByName'](_0x1e68e5);
for(_0x577b72=0x0;
_0x2781f7=_0x62daf9[_0x577b72++];
)if(_0x56c7d5=_0x2781f7['getAttributeNode']('id'),_0x56c7d5&&_0x56c7d5['value']===_0x1e68e5)return[_0x2781f7];

}return[];

}
}),_0x5503f6['find']['TAG']=_0x5d6614['getElementsByTagName']?function(_0x223fa6,_0x254f69){
return'undefined'!=typeof _0x254f69['getElementsByTagName']?_0x254f69['getElementsByTagName'](_0x223fa6):_0x5d6614['qsa']?_0x254f69['querySelectorAll'](_0x223fa6):void 0x0;

}:function(_0x4b23ea,_0x1dea4e){
var _0x3394a1,_0x544b47=[],_0x5afb0c=0x0,_0x3513f5=_0x1dea4e['getElementsByTagName'](_0x4b23ea);
if('*'===_0x4b23ea){
for(;
_0x3394a1=_0x3513f5[_0x5afb0c++];
)0x1===_0x3394a1['nodeType']&&_0x544b47['push'](_0x3394a1);
return _0x544b47;

}return _0x3513f5;

},_0x5503f6['find']['CLASS']=_0x5d6614['getElementsByClassName']&&function(_0x292b2e,_0x3bce5e){
if('undefined'!=typeof _0x3bce5e['getElementsByClassName']&&_0x12d6b5)return _0x3bce5e['getElementsByClassName'](_0x292b2e);

},_0x2dce76=[],_0x114ef8=[],(_0x5d6614['qsa']=_0x2dbd9a['test'](_0x5d3bf2['querySelectorAll']))&&(_0x10daa3(function(_0x3ce288){
_0x22320f['appendChild'](_0x3ce288)['innerHTML']='<a\x20id=\x27'+_0x150464+'\x27></a><select\x20id=\x27'+_0x150464+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x3ce288['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x114ef8['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x3ce288['querySelectorAll']('[selected]')['length']||_0x114ef8['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x3ce288['querySelectorAll']('[id~='+_0x150464+'-]')['length']||_0x114ef8['push']('~=');
_0x3ce288['querySelectorAll'](':checked')['length']||_0x114ef8['push'](':checked');
_0x3ce288['querySelectorAll']('a#'+_0x150464+'+*')['length']||_0x114ef8['push']('.#.+[+~]');

}),_0x10daa3(function(_0x4ab226){
_0x4ab226['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x420265=_0x5d3bf2['createElement']('input');
_0x420265['setAttribute']('type','hidden');
_0x4ab226['appendChild'](_0x420265)['setAttribute']('name','D');
_0x4ab226['querySelectorAll']('[name=d]')['length']&&_0x114ef8['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x4ab226['querySelectorAll'](':enabled')['length']&&_0x114ef8['push'](':enabled',':disabled');
_0x22320f['appendChild'](_0x4ab226)['disabled']=!0x0;
0x2!==_0x4ab226['querySelectorAll'](':disabled')['length']&&_0x114ef8['push'](':enabled',':disabled');
_0x4ab226['querySelectorAll']('*,:x');
_0x114ef8['push'](',.*:');

})),(_0x5d6614['matchesSelector']=_0x2dbd9a['test'](_0x310fb8=_0x22320f['matches']||_0x22320f['webkitMatchesSelector']||_0x22320f['mozMatchesSelector']||_0x22320f['oMatchesSelector']||_0x22320f['msMatchesSelector']))&&_0x10daa3(function(_0x200015){
_0x5d6614['disconnectedMatch']=_0x310fb8['call'](_0x200015,'*');
_0x310fb8['call'](_0x200015,'[s!=\x27\x27]:x');
_0x2dce76['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x114ef8=_0x114ef8['length']&&RegExp(_0x114ef8['join']('|')),_0x2dce76=_0x2dce76['length']&&RegExp(_0x2dce76['join']('|')),_0x3c5bde=_0x2dbd9a['test'](_0x22320f['compareDocumentPosition']),_0x3ff04b=_0x3c5bde||_0x2dbd9a['test'](_0x22320f['contains'])?function(_0x3d7588,_0x28996d){
var _0x2b4737=0x9===_0x3d7588['nodeType']?_0x3d7588['documentElement']:_0x3d7588,_0x4b996c=_0x28996d&&_0x28996d['parentNode'];
return _0x3d7588===_0x4b996c||!(!_0x4b996c||0x1!==_0x4b996c['nodeType']||!(_0x2b4737['contains']?_0x2b4737['contains'](_0x4b996c):_0x3d7588['compareDocumentPosition']&&0x10&_0x3d7588['compareDocumentPosition'](_0x4b996c)));

}:function(_0x4b3439,_0x1a2ef7){
if(_0x1a2ef7)for(;
_0x1a2ef7=_0x1a2ef7['parentNode'];
)if(_0x1a2ef7===_0x4b3439)return!0x0;
return!0x1;

},_0x2acc9d=_0x3c5bde?function(_0xd7b01f,_0x301554){
if(_0xd7b01f===_0x301554)return _0x430b21=!0x0,0x0;
var _0x27c06b=!_0xd7b01f['compareDocumentPosition']-!_0x301554['compareDocumentPosition'];
return _0x27c06b?_0x27c06b:(_0x27c06b=(_0xd7b01f['ownerDocument']||_0xd7b01f)===(_0x301554['ownerDocument']||_0x301554)?_0xd7b01f['compareDocumentPosition'](_0x301554):0x1,0x1&_0x27c06b||!_0x5d6614['sortDetached']&&_0x301554['compareDocumentPosition'](_0xd7b01f)===_0x27c06b?_0xd7b01f===_0x5d3bf2||_0xd7b01f['ownerDocument']===_0x4e0fc6&&_0x3ff04b(_0x4e0fc6,_0xd7b01f)?-0x1:_0x301554===_0x5d3bf2||_0x301554['ownerDocument']===_0x4e0fc6&&_0x3ff04b(_0x4e0fc6,_0x301554)?0x1:_0x30fe9e?_0x4f133f(_0x30fe9e,_0xd7b01f)-_0x4f133f(_0x30fe9e,_0x301554):0x0:0x4&_0x27c06b?-0x1:0x1);

}:function(_0x39fed1,_0x86ec40){
if(_0x39fed1===_0x86ec40)return _0x430b21=!0x0,0x0;
var _0x459fd0,_0x5a745c=0x0;
_0x459fd0=_0x39fed1['parentNode'];
var _0x2e4107=_0x86ec40['parentNode'],_0x5c1dc6=[_0x39fed1],_0x19befc=[_0x86ec40];
if(!_0x459fd0||!_0x2e4107)return _0x39fed1===_0x5d3bf2?-0x1:_0x86ec40===_0x5d3bf2?0x1:_0x459fd0?-0x1:_0x2e4107?0x1:_0x30fe9e?_0x4f133f(_0x30fe9e,_0x39fed1)-_0x4f133f(_0x30fe9e,_0x86ec40):0x0;
if(_0x459fd0===_0x2e4107)return _0x510e42(_0x39fed1,_0x86ec40);
for(_0x459fd0=_0x39fed1;
_0x459fd0=_0x459fd0['parentNode'];
)_0x5c1dc6['unshift'](_0x459fd0);
for(_0x459fd0=_0x86ec40;
_0x459fd0=_0x459fd0['parentNode'];
)_0x19befc['unshift'](_0x459fd0);
for(;
_0x5c1dc6[_0x5a745c]===_0x19befc[_0x5a745c];
)_0x5a745c++;
return _0x5a745c?_0x510e42(_0x5c1dc6[_0x5a745c],_0x19befc[_0x5a745c]):_0x5c1dc6[_0x5a745c]===_0x4e0fc6?-0x1:_0x19befc[_0x5a745c]===_0x4e0fc6?0x1:0x0;

},_0x5d3bf2):_0x5d3bf2;

};
_0xa963f2['matches']=function(_0x5b208d,_0x535138){
return _0xa963f2(_0x5b208d,null,null,_0x535138);

};
_0xa963f2['matchesSelector']=function(_0x47de51,_0x305c0b){
if((_0x47de51['ownerDocument']||_0x47de51)!==_0x5d3bf2&&_0x3852bb(_0x47de51),_0x305c0b=_0x305c0b['replace'](_0x2217eb,'=\x27$1\x27]'),_0x5d6614['matchesSelector']&&_0x12d6b5&&!_0x57ebc6[_0x305c0b+'\x20']&&(!_0x2dce76||!_0x2dce76['test'](_0x305c0b))&&(!_0x114ef8||!_0x114ef8['test'](_0x305c0b)))try{
var _0x214e3b=_0x310fb8['call'](_0x47de51,_0x305c0b);
if(_0x214e3b||_0x5d6614['disconnectedMatch']||_0x47de51['document']&&0xb!==_0x47de51['document']['nodeType'])return _0x214e3b;

}catch(_0x23cee9){

}return 0x0<_0xa963f2(_0x305c0b,_0x5d3bf2,null,[_0x47de51])['length'];

};
_0xa963f2['contains']=function(_0x4b6136,_0x2e50fa){
return(_0x4b6136['ownerDocument']||_0x4b6136)!==_0x5d3bf2&&_0x3852bb(_0x4b6136),_0x3ff04b(_0x4b6136,_0x2e50fa);

};
_0xa963f2['attr']=function(_0x1e2869,_0x37a4b1){
(_0x1e2869['ownerDocument']||_0x1e2869)!==_0x5d3bf2&&_0x3852bb(_0x1e2869);
var _0x85b030=_0x5503f6['attrHandle'][_0x37a4b1['toLowerCase']()],_0x85b030=_0x85b030&&_0x4772a5['call'](_0x5503f6['attrHandle'],_0x37a4b1['toLowerCase']())?_0x85b030(_0x1e2869,_0x37a4b1,!_0x12d6b5):void 0x0;
return void 0x0!==_0x85b030?_0x85b030:_0x5d6614['attributes']||!_0x12d6b5?_0x1e2869['getAttribute'](_0x37a4b1):(_0x85b030=_0x1e2869['getAttributeNode'](_0x37a4b1))&&_0x85b030['specified']?_0x85b030['value']:null;

};
_0xa963f2['escape']=function(_0x4359a0){
return(_0x4359a0+'')['replace'](_0x2996a3,_0x1c33df);

};
_0xa963f2['error']=function(_0x56ff0c){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x56ff0c);

};
_0xa963f2['uniqueSort']=function(_0xacf046){
var _0x57da8e,_0x46201e=[],_0xfec9d1=0x0,_0x56bf45=0x0;
if(_0x430b21=!_0x5d6614['detectDuplicates'],_0x30fe9e=!_0x5d6614['sortStable']&&_0xacf046['slice'](0x0),_0xacf046['sort'](_0x2acc9d),_0x430b21){
for(;
_0x57da8e=_0xacf046[_0x56bf45++];
)_0x57da8e===_0xacf046[_0x56bf45]&&(_0xfec9d1=_0x46201e['push'](_0x56bf45));
for(;
_0xfec9d1--;
)_0xacf046['splice'](_0x46201e[_0xfec9d1],0x1);

}return _0x30fe9e=null,_0xacf046;

};
_0x4b651d=_0xa963f2['getText']=function(_0x430f30){
var _0x251e06,_0x7e0af6='',_0x2b86ad=0x0;
if(_0x251e06=_0x430f30['nodeType'])if(0x1===_0x251e06||0x9===_0x251e06||0xb===_0x251e06){
if('string'==typeof _0x430f30['textContent'])return _0x430f30['textContent'];
for(_0x430f30=_0x430f30['firstChild'];
_0x430f30;
_0x430f30=_0x430f30['nextSibling'])_0x7e0af6+=_0x4b651d(_0x430f30);

}else{
if(0x3===_0x251e06||0x4===_0x251e06)return _0x430f30['nodeValue'];

}else for(;
_0x251e06=_0x430f30[_0x2b86ad++];
)_0x7e0af6+=_0x4b651d(_0x251e06);
return _0x7e0af6;

};
_0x5503f6=_0xa963f2['selectors']={
'cacheLength':0x32,'createPseudo':_0x1a3cf6,'match':_0x623c74,'attrHandle':{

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
'ATTR':function(_0x5bcf38){
return _0x5bcf38[0x1]=_0x5bcf38[0x1]['replace'](_0x2920f7,_0x15aa35),_0x5bcf38[0x3]=(_0x5bcf38[0x3]||_0x5bcf38[0x4]||_0x5bcf38[0x5]||'')['replace'](_0x2920f7,_0x15aa35),'~='===_0x5bcf38[0x2]&&(_0x5bcf38[0x3]='\x20'+_0x5bcf38[0x3]+'\x20'),_0x5bcf38['slice'](0x0,0x4);

},'CHILD':function(_0x399a38){
return _0x399a38[0x1]=_0x399a38[0x1]['toLowerCase'](),'nth'===_0x399a38[0x1]['slice'](0x0,0x3)?(_0x399a38[0x3]||_0xa963f2['error'](_0x399a38[0x0]),_0x399a38[0x4]=+(_0x399a38[0x4]?_0x399a38[0x5]+(_0x399a38[0x6]||0x1):0x2*('even'===_0x399a38[0x3]||'odd'===_0x399a38[0x3])),_0x399a38[0x5]=+(_0x399a38[0x7]+_0x399a38[0x8]||'odd'===_0x399a38[0x3])):_0x399a38[0x3]&&_0xa963f2['error'](_0x399a38[0x0]),_0x399a38;

},'PSEUDO':function(_0xba841d){
var _0x3131d2,_0x2cc730=!_0xba841d[0x6]&&_0xba841d[0x2];
return _0x623c74['CHILD']['test'](_0xba841d[0x0])?null:(_0xba841d[0x3]?_0xba841d[0x2]=_0xba841d[0x4]||_0xba841d[0x5]||'':_0x2cc730&&_0x197f98['test'](_0x2cc730)&&(_0x3131d2=_0x9ed2f5(_0x2cc730,!0x0))&&(_0x3131d2=_0x2cc730['indexOf'](')',_0x2cc730['length']-_0x3131d2)-_0x2cc730['length'])&&(_0xba841d[0x0]=_0xba841d[0x0]['slice'](0x0,_0x3131d2),_0xba841d[0x2]=_0x2cc730['slice'](0x0,_0x3131d2)),_0xba841d['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x28d3ca){
var _0x60798=_0x28d3ca['replace'](_0x2920f7,_0x15aa35)['toLowerCase']();
return'*'===_0x28d3ca?function(){
return!0x0;

}:function(_0x3b1d93){
return _0x3b1d93['nodeName']&&_0x3b1d93['nodeName']['toLowerCase']()===_0x60798;

};

},'CLASS':function(_0x2b55ea){
var _0x4089fc=_0x2612e3[_0x2b55ea+'\x20'];
return _0x4089fc||(_0x4089fc=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x2b55ea+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x2612e3(_0x2b55ea,function(_0x4db6c7){
return _0x4089fc['test']('string'==typeof _0x4db6c7['className']&&_0x4db6c7['className']||'undefined'!=typeof _0x4db6c7['getAttribute']&&_0x4db6c7['getAttribute']('class')||'');

});

},'ATTR':function(_0x2b3133,_0x34b314,_0xa718f9){
return function(_0x467d73){
_0x467d73=_0xa963f2['attr'](_0x467d73,_0x2b3133);
return null==_0x467d73?'!='===_0x34b314:!_0x34b314||(_0x467d73+='','='===_0x34b314?_0x467d73===_0xa718f9:'!='===_0x34b314?_0x467d73!==_0xa718f9:'^='===_0x34b314?_0xa718f9&&0x0===_0x467d73['indexOf'](_0xa718f9):'*='===_0x34b314?_0xa718f9&&-0x1<_0x467d73['indexOf'](_0xa718f9):'$='===_0x34b314?_0xa718f9&&_0x467d73['slice'](-_0xa718f9['length'])===_0xa718f9:'~='===_0x34b314?-0x1<('\x20'+_0x467d73['replace'](_0x5c7fae,'\x20')+'\x20')['indexOf'](_0xa718f9):'|='===_0x34b314&&(_0x467d73===_0xa718f9||_0x467d73['slice'](0x0,_0xa718f9['length']+0x1)===_0xa718f9+'-'));

};

},'CHILD':function(_0x267b58,_0x524938,_0x537280,_0x3d989f,_0x1f6d3f){
var _0x552c57='nth'!==_0x267b58['slice'](0x0,0x3),_0x35539f='last'!==_0x267b58['slice'](-0x4),_0x512d1d='of-type'===_0x524938;
return 0x1===_0x3d989f&&0x0===_0x1f6d3f?function(_0x358eb3){
return!!_0x358eb3['parentNode'];

}:function(_0x57f1f7,_0x1a91d0,_0x1a69d6){
var _0x1870fe,_0x169ba3,_0x3fe8c9,_0x465778,_0x126000,_0x67f600;
_0x1a91d0=_0x552c57!==_0x35539f?'nextSibling':'previousSibling';
var _0x42e52e=_0x57f1f7['parentNode'],_0x5b929a=_0x512d1d&&_0x57f1f7['nodeName']['toLowerCase']();
_0x1a69d6=!_0x1a69d6&&!_0x512d1d;
var _0x62d50e=!0x1;
if(_0x42e52e){
if(_0x552c57){
for(;
_0x1a91d0;
){
for(_0x465778=_0x57f1f7;
_0x465778=_0x465778[_0x1a91d0];
)if(_0x512d1d?_0x465778['nodeName']['toLowerCase']()===_0x5b929a:0x1===_0x465778['nodeType'])return!0x1;
_0x67f600=_0x1a91d0='only'===_0x267b58&&!_0x67f600&&'nextSibling';

}return!0x0;

}if(_0x67f600=[_0x35539f?_0x42e52e['firstChild']:_0x42e52e['lastChild']],_0x35539f&&_0x1a69d6){
_0x465778=_0x42e52e;
_0x3fe8c9=_0x465778[_0x150464]||(_0x465778[_0x150464]={

});
_0x169ba3=_0x3fe8c9[_0x465778['uniqueID']]||(_0x3fe8c9[_0x465778['uniqueID']]={

});
_0x1870fe=_0x169ba3[_0x267b58]||[];
_0x62d50e=(_0x126000=_0x1870fe[0x0]===_0x394e48&&_0x1870fe[0x1])&&_0x1870fe[0x2];
for(_0x465778=_0x126000&&_0x42e52e['childNodes'][_0x126000];
_0x465778=++_0x126000&&_0x465778&&_0x465778[_0x1a91d0]||(_0x62d50e=_0x126000=0x0)||_0x67f600['pop']();
)if(0x1===_0x465778['nodeType']&&++_0x62d50e&&_0x465778===_0x57f1f7){
_0x169ba3[_0x267b58]=[_0x394e48,_0x126000,_0x62d50e];
break;

}
}else if(_0x1a69d6&&(_0x465778=_0x57f1f7,_0x3fe8c9=_0x465778[_0x150464]||(_0x465778[_0x150464]={

}),_0x169ba3=_0x3fe8c9[_0x465778['uniqueID']]||(_0x3fe8c9[_0x465778['uniqueID']]={

}),_0x1870fe=_0x169ba3[_0x267b58]||[],_0x126000=_0x1870fe[0x0]===_0x394e48&&_0x1870fe[0x1],_0x62d50e=_0x126000),!0x1===_0x62d50e)for(;
(_0x465778=++_0x126000&&_0x465778&&_0x465778[_0x1a91d0]||(_0x62d50e=_0x126000=0x0)||_0x67f600['pop']())&&(!(_0x512d1d?_0x465778['nodeName']['toLowerCase']()===_0x5b929a:0x1===_0x465778['nodeType'])||!++_0x62d50e||!(_0x1a69d6&&(_0x3fe8c9=_0x465778[_0x150464]||(_0x465778[_0x150464]={

}),_0x169ba3=_0x3fe8c9[_0x465778['uniqueID']]||(_0x3fe8c9[_0x465778['uniqueID']]={

}),_0x169ba3[_0x267b58]=[_0x394e48,_0x62d50e]),_0x465778===_0x57f1f7));
);
return _0x62d50e-=_0x1f6d3f,_0x62d50e===_0x3d989f||0x0===_0x62d50e%_0x3d989f&&0x0<=_0x62d50e/_0x3d989f;

}
};

},'PSEUDO':function(_0x49ad63,_0x425b8b){
var _0x139a69,_0x438610=_0x5503f6['pseudos'][_0x49ad63]||_0x5503f6['setFilters'][_0x49ad63['toLowerCase']()]||_0xa963f2['error']('unsupported\x20pseudo:\x20'+_0x49ad63);
return _0x438610[_0x150464]?_0x438610(_0x425b8b):0x1<_0x438610['length']?(_0x139a69=[_0x49ad63,_0x49ad63,'',_0x425b8b],_0x5503f6['setFilters']['hasOwnProperty'](_0x49ad63['toLowerCase']())?_0x1a3cf6(function(_0x1f22fe,_0x1ea237){
for(var _0x20bed4,_0x14cf35=_0x438610(_0x1f22fe,_0x425b8b),_0x354418=_0x14cf35['length'];
_0x354418--;
)_0x20bed4=_0x4f133f(_0x1f22fe,_0x14cf35[_0x354418]),_0x1f22fe[_0x20bed4]=!(_0x1ea237[_0x20bed4]=_0x14cf35[_0x354418]);

}):function(_0x20a98f){
return _0x438610(_0x20a98f,0x0,_0x139a69);

}):_0x438610;

}
},'pseudos':{
'not':_0x1a3cf6(function(_0x17c458){
var _0x58acfa=[],_0x52716a=[],_0x45410f=_0xc9b70d(_0x17c458['replace'](_0x5c8185,'$1'));
return _0x45410f[_0x150464]?_0x1a3cf6(function(_0x47e8c6,_0x7f3485,_0x1a5d78,_0x526a29){
var _0x1a67b1;
_0x1a5d78=_0x45410f(_0x47e8c6,null,_0x526a29,[]);
for(_0x526a29=_0x47e8c6['length'];
_0x526a29--;
)(_0x1a67b1=_0x1a5d78[_0x526a29])&&(_0x47e8c6[_0x526a29]=!(_0x7f3485[_0x526a29]=_0x1a67b1));

}):function(_0x91c5d9,_0x48f825,_0x346dff){
return _0x58acfa[0x0]=_0x91c5d9,_0x45410f(_0x58acfa,null,_0x346dff,_0x52716a),_0x58acfa[0x0]=null,!_0x52716a['pop']();

};

}),'has':_0x1a3cf6(function(_0xf2c6b4){
return function(_0x14d5c7){
return 0x0<_0xa963f2(_0xf2c6b4,_0x14d5c7)['length'];

};

}),'contains':_0x1a3cf6(function(_0x550151){
return _0x550151=_0x550151['replace'](_0x2920f7,_0x15aa35),function(_0x2f2a06){
return-0x1<(_0x2f2a06['textContent']||_0x2f2a06['innerText']||_0x4b651d(_0x2f2a06))['indexOf'](_0x550151);

};

}),'lang':_0x1a3cf6(function(_0x49cf88){
return _0x111fba['test'](_0x49cf88||'')||_0xa963f2['error']('unsupported\x20lang:\x20'+_0x49cf88),_0x49cf88=_0x49cf88['replace'](_0x2920f7,_0x15aa35)['toLowerCase'](),function(_0x51ee5d){
var _0x5243b8;
do if(_0x5243b8=_0x12d6b5?_0x51ee5d['lang']:_0x51ee5d['getAttribute']('xml:lang')||_0x51ee5d['getAttribute']('lang'))return _0x5243b8=_0x5243b8['toLowerCase'](),_0x5243b8===_0x49cf88||0x0===_0x5243b8['indexOf'](_0x49cf88+'-');
while((_0x51ee5d=_0x51ee5d['parentNode'])&&0x1===_0x51ee5d['nodeType']);
return!0x1;

};

}),'target':function(_0xd8d2c1){
var _0x1b61a4=_0x2f113c['location']&&_0x2f113c['location']['hash'];
return _0x1b61a4&&_0x1b61a4['slice'](0x1)===_0xd8d2c1['id'];

},'root':function(_0x3391c2){
return _0x3391c2===_0x22320f;

},'focus':function(_0x5e99b3){
return _0x5e99b3===_0x5d3bf2['activeElement']&&(!_0x5d3bf2['hasFocus']||_0x5d3bf2['hasFocus']())&&!(!_0x5e99b3['type']&&!_0x5e99b3['href']&&!~_0x5e99b3['tabIndex']);

},'enabled':_0x44080b(!0x1),'disabled':_0x44080b(!0x0),'checked':function(_0x129db9){
var _0x42961c=_0x129db9['nodeName']['toLowerCase']();
return'input'===_0x42961c&&!!_0x129db9['checked']||'option'===_0x42961c&&!!_0x129db9['selected'];

},'selected':function(_0x864d5f){
return _0x864d5f['parentNode']&&_0x864d5f['parentNode']['selectedIndex'],!0x0===_0x864d5f['selected'];

},'empty':function(_0x124f7f){
for(_0x124f7f=_0x124f7f['firstChild'];
_0x124f7f;
_0x124f7f=_0x124f7f['nextSibling'])if(0x6>_0x124f7f['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x3c2167){
return!_0x5503f6['pseudos']['empty'](_0x3c2167);

},'header':function(_0x313de7){
return _0x29c90c['test'](_0x313de7['nodeName']);

},'input':function(_0x5ddb53){
return _0x1c6151['test'](_0x5ddb53['nodeName']);

},'button':function(_0x1e6bc8){
var _0x4a90c8=_0x1e6bc8['nodeName']['toLowerCase']();
return'input'===_0x4a90c8&&'button'===_0x1e6bc8['type']||'button'===_0x4a90c8;

},'text':function(_0x5d715d){
var _0x538eb9;
return'input'===_0x5d715d['nodeName']['toLowerCase']()&&'text'===_0x5d715d['type']&&(null==(_0x538eb9=_0x5d715d['getAttribute']('type'))||'text'===_0x538eb9['toLowerCase']());

},'first':_0xa18353(function(){
return[0x0];

}),'last':_0xa18353(function(_0x157532,_0x680ecc){
return[_0x680ecc-0x1];

}),'eq':_0xa18353(function(_0x3b7393,_0xcd0eb0,_0x13cd5a){
return[0x0>_0x13cd5a?_0x13cd5a+_0xcd0eb0:_0x13cd5a];

}),'even':_0xa18353(function(_0x5ab478,_0x53db8b){
for(var _0x25ea1e=0x0;
_0x25ea1e<_0x53db8b;
_0x25ea1e+=0x2)_0x5ab478['push'](_0x25ea1e);
return _0x5ab478;

}),'odd':_0xa18353(function(_0x56a98f,_0x5db665){
for(var _0x4e1b04=0x1;
_0x4e1b04<_0x5db665;
_0x4e1b04+=0x2)_0x56a98f['push'](_0x4e1b04);
return _0x56a98f;

}),'lt':_0xa18353(function(_0x1cbc55,_0x4a2e5a,_0xb3c652){
for(_0x4a2e5a=0x0>_0xb3c652?_0xb3c652+_0x4a2e5a:_0xb3c652;
0x0<=--_0x4a2e5a;
)_0x1cbc55['push'](_0x4a2e5a);
return _0x1cbc55;

}),'gt':_0xa18353(function(_0x271da5,_0x5f199c,_0x15b509){
for(_0x15b509=0x0>_0x15b509?_0x15b509+_0x5f199c:_0x15b509;
++_0x15b509<_0x5f199c;
)_0x271da5['push'](_0x15b509);
return _0x271da5;

})
}
};
_0x5503f6['pseudos']['nth']=_0x5503f6['pseudos']['eq'];
for(_0x2f3cbc in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x5503f6['pseudos'][_0x2f3cbc]=_0x3b7e9e(_0x2f3cbc);
for(_0x2f3cbc in{
'submit':!0x0,'reset':!0x0
})_0x5503f6['pseudos'][_0x2f3cbc]=_0x5c591f(_0x2f3cbc);
_0x42238d['prototype']=_0x5503f6['filters']=_0x5503f6['pseudos'];
_0x5503f6['setFilters']=new _0x42238d();
_0x9ed2f5=_0xa963f2['tokenize']=function(_0x6efdeb,_0x26f78a){
var _0x1101b2,_0x1880a7,_0x1a5d1a,_0x4e0c05,_0x1da892,_0x26d0a7,_0x309489;
if(_0x1da892=_0x2554a4[_0x6efdeb+'\x20'])return _0x26f78a?0x0:_0x1da892['slice'](0x0);
_0x1da892=_0x6efdeb;
_0x26d0a7=[];
for(_0x309489=_0x5503f6['preFilter'];
_0x1da892;
){
_0x1101b2&&!(_0x1880a7=_0x4f463c['exec'](_0x1da892))||(_0x1880a7&&(_0x1da892=_0x1da892['slice'](_0x1880a7[0x0]['length'])||_0x1da892),_0x26d0a7['push'](_0x1a5d1a=[]));
_0x1101b2=!0x1;
(_0x1880a7=_0x2a03f8['exec'](_0x1da892))&&(_0x1101b2=_0x1880a7['shift'](),_0x1a5d1a['push']({
'value':_0x1101b2,'type':_0x1880a7[0x0]['replace'](_0x5c8185,'\x20')
}),_0x1da892=_0x1da892['slice'](_0x1101b2['length']));
for(_0x4e0c05 in _0x5503f6['filter'])!(_0x1880a7=_0x623c74[_0x4e0c05]['exec'](_0x1da892))||_0x309489[_0x4e0c05]&&!(_0x1880a7=_0x309489[_0x4e0c05](_0x1880a7))||(_0x1101b2=_0x1880a7['shift'](),_0x1a5d1a['push']({
'value':_0x1101b2,'type':_0x4e0c05,'matches':_0x1880a7
}),_0x1da892=_0x1da892['slice'](_0x1101b2['length']));
if(!_0x1101b2)break;

}return _0x26f78a?_0x1da892['length']:_0x1da892?_0xa963f2['error'](_0x6efdeb):_0x2554a4(_0x6efdeb,_0x26d0a7)['slice'](0x0);

};
_0x585114=(_0xc9b70d=_0xa963f2['compile']=function(_0x50de2a,_0x520211){
var _0x3e9e04,_0x8cd016=[],_0x38c9e1=[],_0x590d00=_0x57ebc6[_0x50de2a+'\x20'];
if(!_0x590d00){
_0x520211||(_0x520211=_0x9ed2f5(_0x50de2a));
for(_0x3e9e04=_0x520211['length'];
_0x3e9e04--;
)_0x590d00=_0x5036d9(_0x520211[_0x3e9e04]),_0x590d00[_0x150464]?_0x8cd016['push'](_0x590d00):_0x38c9e1['push'](_0x590d00);
_0x3e9e04=_0x57ebc6;
var _0x46008f=0x0<_0x8cd016['length'],_0x57a335=0x0<_0x38c9e1['length'],_0x590d00=function(_0x463bba,_0x35e9b6,_0x136eed,_0x1180ad,_0x41a82b){
var _0x662275,_0x11ccb9,_0x2c9613,_0x2a44a7=0x0,_0x723478='0',_0x234c00=_0x463bba&&[],_0x39ccdb=[],_0x16e746=_0x15063a,_0x4c1417=_0x463bba||_0x57a335&&_0x5503f6['find']['TAG']('*',_0x41a82b),_0x1a1719=_0x394e48+=null==_0x16e746?0x1:Math['random']()||0.1,_0x3abaa1=_0x4c1417['length'];
for(_0x41a82b&&(_0x15063a=_0x35e9b6===_0x5d3bf2||_0x35e9b6||_0x41a82b);
_0x723478!==_0x3abaa1&&null!=(_0x662275=_0x4c1417[_0x723478]);
_0x723478++){
if(_0x57a335&&_0x662275){
_0x11ccb9=0x0;
for(_0x35e9b6||_0x662275['ownerDocument']===_0x5d3bf2||(_0x3852bb(_0x662275),_0x136eed=!_0x12d6b5);
_0x2c9613=_0x38c9e1[_0x11ccb9++];
)if(_0x2c9613(_0x662275,_0x35e9b6||_0x5d3bf2,_0x136eed)){
_0x1180ad['push'](_0x662275);
break;

}_0x41a82b&&(_0x394e48=_0x1a1719);

}_0x46008f&&((_0x662275=!_0x2c9613&&_0x662275)&&_0x2a44a7--,_0x463bba&&_0x234c00['push'](_0x662275));

}if(_0x2a44a7+=_0x723478,_0x46008f&&_0x723478!==_0x2a44a7){
for(_0x11ccb9=0x0;
_0x2c9613=_0x8cd016[_0x11ccb9++];
)_0x2c9613(_0x234c00,_0x39ccdb,_0x35e9b6,_0x136eed);
if(_0x463bba){
if(0x0<_0x2a44a7)for(;
_0x723478--;
)_0x234c00[_0x723478]||_0x39ccdb[_0x723478]||(_0x39ccdb[_0x723478]=_0x90da13['call'](_0x1180ad));
_0x39ccdb=_0x40f55a(_0x39ccdb);

}_0x32c830['apply'](_0x1180ad,_0x39ccdb);
_0x41a82b&&!_0x463bba&&0x0<_0x39ccdb['length']&&0x1<_0x2a44a7+_0x8cd016['length']&&_0xa963f2['uniqueSort'](_0x1180ad);

}return _0x41a82b&&(_0x394e48=_0x1a1719,_0x15063a=_0x16e746),_0x234c00;

},_0x590d00=_0x46008f?_0x1a3cf6(_0x590d00):_0x590d00,_0x590d00=_0x3e9e04(_0x50de2a,_0x590d00);
_0x590d00['selector']=_0x50de2a;

}return _0x590d00;

},_0x45f81c=_0xa963f2['select']=function(_0x2c776e,_0x4aa89a,_0x81ee56,_0x1fa01e){
var _0x383f8e,_0x406412,_0x34f255,_0xfdb6f9,_0x35504c,_0x375cf1='function'==typeof _0x2c776e&&_0x2c776e,_0x2a7093=!_0x1fa01e&&_0x9ed2f5(_0x2c776e=_0x375cf1['selector']||_0x2c776e);
if(_0x81ee56=_0x81ee56||[],0x1===_0x2a7093['length']){
if(_0x406412=_0x2a7093[0x0]=_0x2a7093[0x0]['slice'](0x0),0x2<_0x406412['length']&&'ID'===(_0x34f255=_0x406412[0x0])['type']&&0x9===_0x4aa89a['nodeType']&&_0x12d6b5&&_0x5503f6['relative'][_0x406412[0x1]['type']]){
if(_0x4aa89a=(_0x5503f6['find']['ID'](_0x34f255['matches'][0x0]['replace'](_0x2920f7,_0x15aa35),_0x4aa89a)||[])[0x0],!_0x4aa89a)return _0x81ee56;
_0x375cf1&&(_0x4aa89a=_0x4aa89a['parentNode']);
_0x2c776e=_0x2c776e['slice'](_0x406412['shift']()['value']['length']);

}for(_0x383f8e=_0x623c74['needsContext']['test'](_0x2c776e)?0x0:_0x406412['length'];
_0x383f8e--&&!(_0x34f255=_0x406412[_0x383f8e],_0x5503f6['relative'][_0xfdb6f9=_0x34f255['type']]);
)if((_0x35504c=_0x5503f6['find'][_0xfdb6f9])&&(_0x1fa01e=_0x35504c(_0x34f255['matches'][0x0]['replace'](_0x2920f7,_0x15aa35),_0x3e65d8['test'](_0x406412[0x0]['type'])&&_0x3e250c(_0x4aa89a['parentNode'])||_0x4aa89a))){
if(_0x406412['splice'](_0x383f8e,0x1),_0x2c776e=_0x1fa01e['length']&&_0x125bfe(_0x406412),!_0x2c776e)return _0x32c830['apply'](_0x81ee56,_0x1fa01e),_0x81ee56;
break;

}
}return(_0x375cf1||_0xc9b70d(_0x2c776e,_0x2a7093))(_0x1fa01e,_0x4aa89a,!_0x12d6b5,_0x81ee56,!_0x4aa89a||_0x3e65d8['test'](_0x2c776e)&&_0x3e250c(_0x4aa89a['parentNode'])||_0x4aa89a),_0x81ee56;

},_0x5d6614['sortStable']=_0x150464['split']('')['sort'](_0x2acc9d)['join']('')===_0x150464,_0x5d6614['detectDuplicates']=!!_0x430b21,_0x3852bb(),_0x5d6614['sortDetached']=_0x10daa3(function(_0x2bf4f4){
return 0x1&_0x2bf4f4['compareDocumentPosition'](_0x5d3bf2['createElement']('fieldset'));

}),_0x10daa3(function(_0x1ab0f2){
return _0x1ab0f2['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x1ab0f2['firstChild']['getAttribute']('href');

})||_0x391ebf('type|href|height|width',function(_0x275c48,_0x2cb620,_0x4fa3b7){
if(!_0x4fa3b7)return _0x275c48['getAttribute'](_0x2cb620,'type'===_0x2cb620['toLowerCase']()?0x1:0x2);

}),_0x5d6614['attributes']&&_0x10daa3(function(_0x8b43ea){
return _0x8b43ea['innerHTML']='<input/>',_0x8b43ea['firstChild']['setAttribute']('value',''),''===_0x8b43ea['firstChild']['getAttribute']('value');

})||_0x391ebf('value',function(_0x4272da,_0x38a68b,_0x4a6ce2){
if(!_0x4a6ce2&&'input'===_0x4272da['nodeName']['toLowerCase']())return _0x4272da['defaultValue'];

}),_0x10daa3(function(_0x599c44){
return null==_0x599c44['getAttribute']('disabled');

})||_0x391ebf('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x5a30ba,_0x1d2643,_0x1b4df8){
var _0x58d4bc;
if(!_0x1b4df8)return!0x0===_0x5a30ba[_0x1d2643]?_0x1d2643['toLowerCase']():(_0x58d4bc=_0x5a30ba['getAttributeNode'](_0x1d2643))&&_0x58d4bc['specified']?_0x58d4bc['value']:null;

}),_0xa963f2);
_0x448dda['find']=_0x585114;
_0x448dda['expr']=_0x585114['selectors'];
_0x448dda['expr'][':']=_0x448dda['expr']['pseudos'];
_0x448dda['uniqueSort']=_0x448dda['unique']=_0x585114['uniqueSort'];
_0x448dda['text']=_0x585114['getText'];
_0x448dda['isXMLDoc']=_0x585114['isXML'];
_0x448dda['contains']=_0x585114['contains'];
_0x448dda['escapeSelector']=_0x585114['escape'];
var _0x468994=function(_0x42b365,_0x30d3c1,_0x28b758){
for(var _0x1ea7da=[],_0x3828df=void 0x0!==_0x28b758;
(_0x42b365=_0x42b365[_0x30d3c1])&&0x9!==_0x42b365['nodeType'];
)if(0x1===_0x42b365['nodeType']){
if(_0x3828df&&_0x448dda(_0x42b365)['is'](_0x28b758))break;
_0x1ea7da['push'](_0x42b365);

}return _0x1ea7da;

},_0x4d764f=function(_0x50b9b2,_0x1260cc){
for(var _0x9fefc0=[];
_0x50b9b2;
_0x50b9b2=_0x50b9b2['nextSibling'])0x1===_0x50b9b2['nodeType']&&_0x50b9b2!==_0x1260cc&&_0x9fefc0['push'](_0x50b9b2);
return _0x9fefc0;

},_0x433c57=_0x448dda['expr']['match']['needsContext'],_0x101e4a=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x37bcce=/^.[^:#\[\.,]*$/;
_0x448dda['filter']=function(_0x4e4936,_0x5b11a2,_0x4a758a){
var _0x283d47=_0x5b11a2[0x0];
return _0x4a758a&&(_0x4e4936=':not('+_0x4e4936+')'),0x1===_0x5b11a2['length']&&0x1===_0x283d47['nodeType']?_0x448dda['find']['matchesSelector'](_0x283d47,_0x4e4936)?[_0x283d47]:[]:_0x448dda['find']['matches'](_0x4e4936,_0x448dda['grep'](_0x5b11a2,function(_0x4cff97){
return 0x1===_0x4cff97['nodeType'];

}));

};
_0x448dda['fn']['extend']({
'find':function(_0x2980d4){
var _0x2bc3ae,_0x6c9b9d,_0x1b6e5f=this['length'],_0x64fddc=this;
if('string'!=typeof _0x2980d4)return this['pushStack'](_0x448dda(_0x2980d4)['filter'](function(){
for(_0x2bc3ae=0x0;
_0x2bc3ae<_0x1b6e5f;
_0x2bc3ae++)if(_0x448dda['contains'](_0x64fddc[_0x2bc3ae],this))return!0x0;

}));
_0x6c9b9d=this['pushStack']([]);
for(_0x2bc3ae=0x0;
_0x2bc3ae<_0x1b6e5f;
_0x2bc3ae++)_0x448dda['find'](_0x2980d4,_0x64fddc[_0x2bc3ae],_0x6c9b9d);
return 0x1<_0x1b6e5f?_0x448dda['uniqueSort'](_0x6c9b9d):_0x6c9b9d;

},'filter':function(_0x571c43){
return this['pushStack'](_0x2136ce(this,_0x571c43||[],!0x1));

},'not':function(_0x315877){
return this['pushStack'](_0x2136ce(this,_0x315877||[],!0x0));

},'is':function(_0x245d99){
return!!_0x2136ce(this,'string'==typeof _0x245d99&&_0x433c57['test'](_0x245d99)?_0x448dda(_0x245d99):_0x245d99||[],!0x1)['length'];

}
});
var _0x423e4e,_0x45313f=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x448dda['fn']['init']=function(_0x453e84,_0x5e9d8e,_0x19af7f){
var _0x3ff0e5,_0x2ba9bd;
if(!_0x453e84)return this;
if(_0x19af7f=_0x19af7f||_0x423e4e,'string'==typeof _0x453e84){
if(_0x3ff0e5='<'===_0x453e84[0x0]&&'>'===_0x453e84[_0x453e84['length']-0x1]&&0x3<=_0x453e84['length']?[null,_0x453e84,null]:_0x45313f['exec'](_0x453e84),!_0x3ff0e5||!_0x3ff0e5[0x1]&&_0x5e9d8e)return!_0x5e9d8e||_0x5e9d8e['jquery']?(_0x5e9d8e||_0x19af7f)['find'](_0x453e84):this['constructor'](_0x5e9d8e)['find'](_0x453e84);
if(_0x3ff0e5[0x1]){
if(_0x5e9d8e=_0x5e9d8e instanceof _0x448dda?_0x5e9d8e[0x0]:_0x5e9d8e,_0x448dda['merge'](this,_0x448dda['parseHTML'](_0x3ff0e5[0x1],_0x5e9d8e&&_0x5e9d8e['nodeType']?_0x5e9d8e['ownerDocument']||_0x5e9d8e:_0x54030b,!0x0)),_0x101e4a['test'](_0x3ff0e5[0x1])&&_0x448dda['isPlainObject'](_0x5e9d8e))for(_0x3ff0e5 in _0x5e9d8e)_0x448dda['isFunction'](this[_0x3ff0e5])?this[_0x3ff0e5](_0x5e9d8e[_0x3ff0e5]):this['attr'](_0x3ff0e5,_0x5e9d8e[_0x3ff0e5]);
return this;

}return _0x2ba9bd=_0x54030b['getElementById'](_0x3ff0e5[0x2]),_0x2ba9bd&&(this[0x0]=_0x2ba9bd,this['length']=0x1),this;

}return _0x453e84['nodeType']?(this[0x0]=_0x453e84,this['length']=0x1,this):_0x448dda['isFunction'](_0x453e84)?void 0x0!==_0x19af7f['ready']?_0x19af7f['ready'](_0x453e84):_0x453e84(_0x448dda):_0x448dda['makeArray'](_0x453e84,this);

})['prototype']=_0x448dda['fn'];
_0x423e4e=_0x448dda(_0x54030b);
var _0x337bae=/^(?:parents|prev(?:Until|All))/,_0x26d19a={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x448dda['fn']['extend']({
'has':function(_0x111fe2){
var _0x18f071=_0x448dda(_0x111fe2,this),_0x2a4235=_0x18f071['length'];
return this['filter'](function(){
for(var _0x3d0450=0x0;
_0x3d0450<_0x2a4235;
_0x3d0450++)if(_0x448dda['contains'](this,_0x18f071[_0x3d0450]))return!0x0;

});

},'closest':function(_0xa70d46,_0x19caa){
var _0x1a2ff5,_0x2d773c=0x0,_0x4f34b9=this['length'],_0x13dc24=[],_0x47cf36='string'!=typeof _0xa70d46&&_0x448dda(_0xa70d46);
if(!_0x433c57['test'](_0xa70d46))for(;
_0x2d773c<_0x4f34b9;
_0x2d773c++)for(_0x1a2ff5=this[_0x2d773c];
_0x1a2ff5&&_0x1a2ff5!==_0x19caa;
_0x1a2ff5=_0x1a2ff5['parentNode'])if(0xb>_0x1a2ff5['nodeType']&&(_0x47cf36?-0x1<_0x47cf36['index'](_0x1a2ff5):0x1===_0x1a2ff5['nodeType']&&_0x448dda['find']['matchesSelector'](_0x1a2ff5,_0xa70d46))){
_0x13dc24['push'](_0x1a2ff5);
break;

}return this['pushStack'](0x1<_0x13dc24['length']?_0x448dda['uniqueSort'](_0x13dc24):_0x13dc24);

},'index':function(_0xcedff7){
return _0xcedff7?'string'==typeof _0xcedff7?_0x5a0bce['call'](_0x448dda(_0xcedff7),this[0x0]):_0x5a0bce['call'](this,_0xcedff7['jquery']?_0xcedff7[0x0]:_0xcedff7):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x5ec065,_0x133128){
return this['pushStack'](_0x448dda['uniqueSort'](_0x448dda['merge'](this['get'](),_0x448dda(_0x5ec065,_0x133128))));

},'addBack':function(_0x27fba7){
return this['add'](null==_0x27fba7?this['prevObject']:this['prevObject']['filter'](_0x27fba7));

}
});
_0x448dda['each']({
'parent':function(_0x565f40){
return(_0x565f40=_0x565f40['parentNode'])&&0xb!==_0x565f40['nodeType']?_0x565f40:null;

},'parents':function(_0x242296){
return _0x468994(_0x242296,'parentNode');

},'parentsUntil':function(_0x47bd8c,_0x1e64b9,_0x461e13){
return _0x468994(_0x47bd8c,'parentNode',_0x461e13);

},'next':function(_0x172a04){
return _0x6b412b(_0x172a04,'nextSibling');

},'prev':function(_0x285ccc){
return _0x6b412b(_0x285ccc,'previousSibling');

},'nextAll':function(_0x358146){
return _0x468994(_0x358146,'nextSibling');

},'prevAll':function(_0x12e007){
return _0x468994(_0x12e007,'previousSibling');

},'nextUntil':function(_0x4c949e,_0x1e993c,_0x136dde){
return _0x468994(_0x4c949e,'nextSibling',_0x136dde);

},'prevUntil':function(_0x3f4dc1,_0x291881,_0x323d6e){
return _0x468994(_0x3f4dc1,'previousSibling',_0x323d6e);

},'siblings':function(_0x2f0d12){
return _0x4d764f((_0x2f0d12['parentNode']||{

})['firstChild'],_0x2f0d12);

},'children':function(_0x1ea126){
return _0x4d764f(_0x1ea126['firstChild']);

},'contents':function(_0xe2ed3f){
return _0x4387c6(_0xe2ed3f,'iframe')?_0xe2ed3f['contentDocument']:(_0x4387c6(_0xe2ed3f,'template')&&(_0xe2ed3f=_0xe2ed3f['content']||_0xe2ed3f),_0x448dda['merge']([],_0xe2ed3f['childNodes']));

}
},function(_0x2d24b3,_0xb5fec9){
_0x448dda['fn'][_0x2d24b3]=function(_0x21c160,_0x2c1a43){
var _0x32d62c=_0x448dda['map'](this,_0xb5fec9,_0x21c160);
return'Until'!==_0x2d24b3['slice'](-0x5)&&(_0x2c1a43=_0x21c160),_0x2c1a43&&'string'==typeof _0x2c1a43&&(_0x32d62c=_0x448dda['filter'](_0x2c1a43,_0x32d62c)),0x1<this['length']&&(_0x26d19a[_0x2d24b3]||_0x448dda['uniqueSort'](_0x32d62c),_0x337bae['test'](_0x2d24b3)&&_0x32d62c['reverse']()),this['pushStack'](_0x32d62c);

};

});
var _0x335e19=/[^\x20\t\r\n\f]+/g;
_0x448dda['Callbacks']=function(_0x2e253f){
var _0x5afdaa;
if('string'==typeof _0x2e253f){
var _0x542395={

};
_0x5afdaa=(_0x448dda['each'](_0x2e253f['match'](_0x335e19)||[],function(_0x59a40e,_0x38f004){
_0x542395[_0x38f004]=!0x0;

}),_0x542395);

}else _0x5afdaa=_0x448dda['extend']({

},_0x2e253f);
_0x2e253f=_0x5afdaa;
var _0x2ce127,_0x43966b,_0x3083dd,_0xab5978,_0x17e321=[],_0x54b386=[],_0x5bc23c=-0x1,_0x3bb028=function(){
_0xab5978=_0xab5978||_0x2e253f['once'];
for(_0x3083dd=_0x2ce127=!0x0;
_0x54b386['length'];
_0x5bc23c=-0x1)for(_0x43966b=_0x54b386['shift']();
++_0x5bc23c<_0x17e321['length'];
)!0x1===_0x17e321[_0x5bc23c]['apply'](_0x43966b[0x0],_0x43966b[0x1])&&_0x2e253f['stopOnFalse']&&(_0x5bc23c=_0x17e321['length'],_0x43966b=!0x1);
_0x2e253f['memory']||(_0x43966b=!0x1);
_0x2ce127=!0x1;
_0xab5978&&(_0x17e321=_0x43966b?[]:'');

},_0x30a811={
'add':function(){
return _0x17e321&&(_0x43966b&&!_0x2ce127&&(_0x5bc23c=_0x17e321['length']-0x1,_0x54b386['push'](_0x43966b)),function _0x23ba0d(_0x35d37a){
_0x448dda['each'](_0x35d37a,function(_0xd3bd92,_0x1d94f6){
_0x448dda['isFunction'](_0x1d94f6)?_0x2e253f['unique']&&_0x30a811['has'](_0x1d94f6)||_0x17e321['push'](_0x1d94f6):_0x1d94f6&&_0x1d94f6['length']&&'string'!==_0x448dda['type'](_0x1d94f6)&&_0x23ba0d(_0x1d94f6);

});

}(arguments),_0x43966b&&!_0x2ce127&&_0x3bb028()),this;

},'remove':function(){
return _0x448dda['each'](arguments,function(_0x52177c,_0x1cf1f4){
for(var _0x17ebab;
-0x1<(_0x17ebab=_0x448dda['inArray'](_0x1cf1f4,_0x17e321,_0x17ebab));
)_0x17e321['splice'](_0x17ebab,0x1),_0x17ebab<=_0x5bc23c&&_0x5bc23c--;

}),this;

},'has':function(_0x2cb45d){
return _0x2cb45d?-0x1<_0x448dda['inArray'](_0x2cb45d,_0x17e321):0x0<_0x17e321['length'];

},'empty':function(){
return _0x17e321&&(_0x17e321=[]),this;

},'disable':function(){
return _0xab5978=_0x54b386=[],_0x17e321=_0x43966b='',this;

},'disabled':function(){
return!_0x17e321;

},'lock':function(){
return _0xab5978=_0x54b386=[],_0x43966b||_0x2ce127||(_0x17e321=_0x43966b=''),this;

},'locked':function(){
return!!_0xab5978;

},'fireWith':function(_0x21b14c,_0x30d6aa){
return _0xab5978||(_0x30d6aa=_0x30d6aa||[],_0x30d6aa=[_0x21b14c,_0x30d6aa['slice']?_0x30d6aa['slice']():_0x30d6aa],_0x54b386['push'](_0x30d6aa),_0x2ce127||_0x3bb028()),this;

},'fire':function(){
return _0x30a811['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x3083dd;

}
};
return _0x30a811;

};
_0x448dda['extend']({
'Deferred':function(_0x4c7a85){
var _0x35c734=[['notify','progress',_0x448dda['Callbacks']('memory'),_0x448dda['Callbacks']('memory'),0x2],['resolve','done',_0x448dda['Callbacks']('once\x20memory'),_0x448dda['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x448dda['Callbacks']('once\x20memory'),_0x448dda['Callbacks']('once\x20memory'),0x1,'rejected']],_0x51446c='pending',_0xf6a47c={
'state':function(){
return _0x51446c;

},'always':function(){
return _0xf3eea1['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x204114){
return _0xf6a47c['then'](null,_0x204114);

},'pipe':function(){
var _0x5eb24a=arguments;
return _0x448dda['Deferred'](function(_0x36a0c6){
_0x448dda['each'](_0x35c734,function(_0x40276b,_0x36d1c3){
var _0x5990c2=_0x448dda['isFunction'](_0x5eb24a[_0x36d1c3[0x4]])&&_0x5eb24a[_0x36d1c3[0x4]];
_0xf3eea1[_0x36d1c3[0x1]](function(){
var _0x164f69=_0x5990c2&&_0x5990c2['apply'](this,arguments);
_0x164f69&&_0x448dda['isFunction'](_0x164f69['promise'])?_0x164f69['promise']()['progress'](_0x36a0c6['notify'])['done'](_0x36a0c6['resolve'])['fail'](_0x36a0c6['reject']):_0x36a0c6[_0x36d1c3[0x0]+'With'](this,_0x5990c2?[_0x164f69]:arguments);

});

});
_0x5eb24a=null;

})['promise']();

},'then':function(_0x200a4a,_0x5e0372,_0x44432a){
function _0x1e334c(_0x15601a,_0x29b520,_0x342bc8,_0x4c0e73){
return function(){
var _0x19dcd1=this,_0x9f0095=arguments,_0xc668e4=function(){
var _0x219542,_0x6bf5f1;
if(!(_0x15601a<_0x105e48)){
if(_0x219542=_0x342bc8['apply'](_0x19dcd1,_0x9f0095),_0x219542===_0x29b520['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x6bf5f1=_0x219542&&('object'==typeof _0x219542||'function'==typeof _0x219542)&&_0x219542['then'];
_0x448dda['isFunction'](_0x6bf5f1)?_0x4c0e73?_0x6bf5f1['call'](_0x219542,_0x1e334c(_0x105e48,_0x29b520,_0x34af21,_0x4c0e73),_0x1e334c(_0x105e48,_0x29b520,_0x2fa41d,_0x4c0e73)):(_0x105e48++,_0x6bf5f1['call'](_0x219542,_0x1e334c(_0x105e48,_0x29b520,_0x34af21,_0x4c0e73),_0x1e334c(_0x105e48,_0x29b520,_0x2fa41d,_0x4c0e73),_0x1e334c(_0x105e48,_0x29b520,_0x34af21,_0x29b520['notifyWith']))):(_0x342bc8!==_0x34af21&&(_0x19dcd1=void 0x0,_0x9f0095=[_0x219542]),(_0x4c0e73||_0x29b520['resolveWith'])(_0x19dcd1,_0x9f0095));

}
},_0x9f4231=_0x4c0e73?_0xc668e4:function(){
try{
_0xc668e4();

}catch(_0x50d7ba){
_0x448dda['Deferred']['exceptionHook']&&_0x448dda['Deferred']['exceptionHook'](_0x50d7ba,_0x9f4231['stackTrace']),_0x15601a+0x1>=_0x105e48&&(_0x342bc8!==_0x2fa41d&&(_0x19dcd1=void 0x0,_0x9f0095=[_0x50d7ba]),_0x29b520['rejectWith'](_0x19dcd1,_0x9f0095));

}
};
_0x15601a?_0x9f4231():(_0x448dda['Deferred']['getStackHook']&&(_0x9f4231['stackTrace']=_0x448dda['Deferred']['getStackHook']()),_0x5148b6['setTimeout'](_0x9f4231));

};

}var _0x105e48=0x0;
return _0x448dda['Deferred'](function(_0x5940a7){
_0x35c734[0x0][0x3]['add'](_0x1e334c(0x0,_0x5940a7,_0x448dda['isFunction'](_0x44432a)?_0x44432a:_0x34af21,_0x5940a7['notifyWith']));
_0x35c734[0x1][0x3]['add'](_0x1e334c(0x0,_0x5940a7,_0x448dda['isFunction'](_0x200a4a)?_0x200a4a:_0x34af21));
_0x35c734[0x2][0x3]['add'](_0x1e334c(0x0,_0x5940a7,_0x448dda['isFunction'](_0x5e0372)?_0x5e0372:_0x2fa41d));

})['promise']();

},'promise':function(_0x23fac9){
return null!=_0x23fac9?_0x448dda['extend'](_0x23fac9,_0xf6a47c):_0xf6a47c;

}
},_0xf3eea1={

};
return _0x448dda['each'](_0x35c734,function(_0x5324ef,_0x136294){
var _0x2d49a7=_0x136294[0x2],_0x8eeb1e=_0x136294[0x5];
_0xf6a47c[_0x136294[0x1]]=_0x2d49a7['add'];
_0x8eeb1e&&_0x2d49a7['add'](function(){
_0x51446c=_0x8eeb1e;

},_0x35c734[0x3-_0x5324ef][0x2]['disable'],_0x35c734[0x0][0x2]['lock']);
_0x2d49a7['add'](_0x136294[0x3]['fire']);
_0xf3eea1[_0x136294[0x0]]=function(){
return _0xf3eea1[_0x136294[0x0]+'With'](this===_0xf3eea1?void 0x0:this,arguments),this;

};
_0xf3eea1[_0x136294[0x0]+'With']=_0x2d49a7['fireWith'];

}),_0xf6a47c['promise'](_0xf3eea1),_0x4c7a85&&_0x4c7a85['call'](_0xf3eea1,_0xf3eea1),_0xf3eea1;

},'when':function(_0x18cea3){
var _0x47e9a1=arguments['length'],_0x1683ad=_0x47e9a1,_0x24c80d=Array(_0x1683ad),_0x1eb5c3=_0x58edc5['call'](arguments),_0x2f0c19=_0x448dda['Deferred'](),_0x3f877e=function(_0xf86717){
return function(_0x425071){
_0x24c80d[_0xf86717]=this;
_0x1eb5c3[_0xf86717]=0x1<arguments['length']?_0x58edc5['call'](arguments):_0x425071;
--_0x47e9a1||_0x2f0c19['resolveWith'](_0x24c80d,_0x1eb5c3);

};

};
if(0x1>=_0x47e9a1&&(_0x247496(_0x18cea3,_0x2f0c19['done'](_0x3f877e(_0x1683ad))['resolve'],_0x2f0c19['reject'],!_0x47e9a1),'pending'===_0x2f0c19['state']()||_0x448dda['isFunction'](_0x1eb5c3[_0x1683ad]&&_0x1eb5c3[_0x1683ad]['then'])))return _0x2f0c19['then']();
for(;
_0x1683ad--;
)_0x247496(_0x1eb5c3[_0x1683ad],_0x3f877e(_0x1683ad),_0x2f0c19['reject']);
return _0x2f0c19['promise']();

}
});
var _0x1f38be=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x448dda['Deferred']['exceptionHook']=function(_0x2144ed,_0x390f2b){
_0x5148b6['console']&&_0x5148b6['console']['warn']&&_0x2144ed&&_0x1f38be['test'](_0x2144ed['name'])&&_0x5148b6['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x2144ed['message'],_0x2144ed['stack'],_0x390f2b);

};
_0x448dda['readyException']=function(_0x8af465){
_0x5148b6['setTimeout'](function(){
throw _0x8af465;

});

};
var _0x31ca97=_0x448dda['Deferred']();
_0x448dda['fn']['ready']=function(_0x4d8b5a){
return _0x31ca97['then'](_0x4d8b5a)['catch'](function(_0x178a75){
_0x448dda['readyException'](_0x178a75);

}),this;

};
_0x448dda['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x411287){
(!0x0===_0x411287?--_0x448dda['readyWait']:_0x448dda['isReady'])||(_0x448dda['isReady']=!0x0,!0x0!==_0x411287&&0x0<--_0x448dda['readyWait']||_0x31ca97['resolveWith'](_0x54030b,[_0x448dda]));

}
});
_0x448dda['ready']['then']=_0x31ca97['then'];
'complete'===_0x54030b['readyState']||'loading'!==_0x54030b['readyState']&&!_0x54030b['documentElement']['doScroll']?_0x5148b6['setTimeout'](_0x448dda['ready']):(_0x54030b['addEventListener']('DOMContentLoaded',_0x4b946e),_0x5148b6['addEventListener']('load',_0x4b946e));
var _0x58960d=function(_0x310812,_0x12e1e1,_0xd4cc87,_0x47cb1b,_0x1f859e,_0x304b3e,_0x49e712){
var _0x17520b=0x0,_0x284db6=_0x310812['length'],_0x3c053c=null==_0xd4cc87;
if('object'===_0x448dda['type'](_0xd4cc87))for(_0x17520b in(_0x1f859e=!0x0,_0xd4cc87))_0x58960d(_0x310812,_0x12e1e1,_0x17520b,_0xd4cc87[_0x17520b],!0x0,_0x304b3e,_0x49e712);
else if(void 0x0!==_0x47cb1b&&(_0x1f859e=!0x0,_0x448dda['isFunction'](_0x47cb1b)||(_0x49e712=!0x0),_0x3c053c&&(_0x49e712?(_0x12e1e1['call'](_0x310812,_0x47cb1b),_0x12e1e1=null):(_0x3c053c=_0x12e1e1,_0x12e1e1=function(_0x49d179,_0x211ba5,_0x2e80b0){
return _0x3c053c['call'](_0x448dda(_0x49d179),_0x2e80b0);

})),_0x12e1e1))for(;
_0x17520b<_0x284db6;
_0x17520b++)_0x12e1e1(_0x310812[_0x17520b],_0xd4cc87,_0x49e712?_0x47cb1b:_0x47cb1b['call'](_0x310812[_0x17520b],_0x17520b,_0x12e1e1(_0x310812[_0x17520b],_0xd4cc87)));
return _0x1f859e?_0x310812:_0x3c053c?_0x12e1e1['call'](_0x310812):_0x284db6?_0x12e1e1(_0x310812[0x0],_0xd4cc87):_0x304b3e;

},_0x5225b6=function(_0x23ca76){
return 0x1===_0x23ca76['nodeType']||0x9===_0x23ca76['nodeType']||!+_0x23ca76['nodeType'];

};
_0x44686d['uid']=0x1;
_0x44686d['prototype']={
'cache':function(_0x10309c){
var _0x37f0e5=_0x10309c[this['expando']];
return _0x37f0e5||(_0x37f0e5={

},_0x5225b6(_0x10309c)&&(_0x10309c['nodeType']?_0x10309c[this['expando']]=_0x37f0e5:Object['defineProperty'](_0x10309c,this['expando'],{
'value':_0x37f0e5,'configurable':!0x0
}))),_0x37f0e5;

},'set':function(_0x414969,_0x2eeeba,_0xd6e1fb){
var _0x15736d;
_0x414969=this['cache'](_0x414969);
if('string'==typeof _0x2eeeba)_0x414969[_0x448dda['camelCase'](_0x2eeeba)]=_0xd6e1fb;
else for(_0x15736d in _0x2eeeba)_0x414969[_0x448dda['camelCase'](_0x15736d)]=_0x2eeeba[_0x15736d];
return _0x414969;

},'get':function(_0xb1d797,_0x2f6669){
return void 0x0===_0x2f6669?this['cache'](_0xb1d797):_0xb1d797[this['expando']]&&_0xb1d797[this['expando']][_0x448dda['camelCase'](_0x2f6669)];

},'access':function(_0x256610,_0x1b56d7,_0x23fd1b){
return void 0x0===_0x1b56d7||_0x1b56d7&&'string'==typeof _0x1b56d7&&void 0x0===_0x23fd1b?this['get'](_0x256610,_0x1b56d7):(this['set'](_0x256610,_0x1b56d7,_0x23fd1b),void 0x0!==_0x23fd1b?_0x23fd1b:_0x1b56d7);

},'remove':function(_0x38a08e,_0x4ece7b){
var _0x5cae8a,_0x2b7447=_0x38a08e[this['expando']];
if(void 0x0!==_0x2b7447){
if(void 0x0!==_0x4ece7b){
Array['isArray'](_0x4ece7b)?_0x4ece7b=_0x4ece7b['map'](_0x448dda['camelCase']):(_0x4ece7b=_0x448dda['camelCase'](_0x4ece7b),_0x4ece7b=_0x4ece7b in _0x2b7447?[_0x4ece7b]:_0x4ece7b['match'](_0x335e19)||[]);
for(_0x5cae8a=_0x4ece7b['length'];
_0x5cae8a--;
)delete _0x2b7447[_0x4ece7b[_0x5cae8a]];

}(void 0x0===_0x4ece7b||_0x448dda['isEmptyObject'](_0x2b7447))&&(_0x38a08e['nodeType']?_0x38a08e[this['expando']]=void 0x0:delete _0x38a08e[this['expando']]);

}
},'hasData':function(_0x372af7){
_0x372af7=_0x372af7[this['expando']];
return void 0x0!==_0x372af7&&!_0x448dda['isEmptyObject'](_0x372af7);

}
};
var _0x4e661d=new _0x44686d(),_0x2ba35e=new _0x44686d(),_0x273829=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x54721e=/[A-Z]/g;
_0x448dda['extend']({
'hasData':function(_0x31f750){
return _0x2ba35e['hasData'](_0x31f750)||_0x4e661d['hasData'](_0x31f750);

},'data':function(_0x50297c,_0x2be90d,_0x13c5e5){
return _0x2ba35e['access'](_0x50297c,_0x2be90d,_0x13c5e5);

},'removeData':function(_0x11bd53,_0x1ad8c9){
_0x2ba35e['remove'](_0x11bd53,_0x1ad8c9);

},'_data':function(_0x41b727,_0x3f7dd9,_0x3956e8){
return _0x4e661d['access'](_0x41b727,_0x3f7dd9,_0x3956e8);

},'_removeData':function(_0x14c4c8,_0x44fd55){
_0x4e661d['remove'](_0x14c4c8,_0x44fd55);

}
});
_0x448dda['fn']['extend']({
'data':function(_0x172b5a,_0x44543e){
var _0x33c5cc,_0x2fee15,_0x1b695f,_0x498751=this[0x0],_0x32ad72=_0x498751&&_0x498751['attributes'];
if(void 0x0===_0x172b5a){
if(this['length']&&(_0x1b695f=_0x2ba35e['get'](_0x498751),0x1===_0x498751['nodeType']&&!_0x4e661d['get'](_0x498751,'hasDataAttrs'))){
for(_0x33c5cc=_0x32ad72['length'];
_0x33c5cc--;
)_0x32ad72[_0x33c5cc]&&(_0x2fee15=_0x32ad72[_0x33c5cc]['name'],0x0===_0x2fee15['indexOf']('data-')&&(_0x2fee15=_0x448dda['camelCase'](_0x2fee15['slice'](0x5)),_0x4872d8(_0x498751,_0x2fee15,_0x1b695f[_0x2fee15])));
_0x4e661d['set'](_0x498751,'hasDataAttrs',!0x0);

}return _0x1b695f;

}return'object'==typeof _0x172b5a?this['each'](function(){
_0x2ba35e['set'](this,_0x172b5a);

}):_0x58960d(this,function(_0x800122){
var _0x29d302;
if(_0x498751&&void 0x0===_0x800122){
if((_0x29d302=_0x2ba35e['get'](_0x498751,_0x172b5a),void 0x0!==_0x29d302)||(_0x29d302=_0x4872d8(_0x498751,_0x172b5a),void 0x0!==_0x29d302))return _0x29d302;

}else this['each'](function(){
_0x2ba35e['set'](this,_0x172b5a,_0x800122);

});

},null,_0x44543e,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x43e055){
return this['each'](function(){
_0x2ba35e['remove'](this,_0x43e055);

});

}
});
_0x448dda['extend']({
'queue':function(_0x6795a9,_0x14d503,_0x18314f){
var _0x5e8bbe;
if(_0x6795a9)return _0x14d503=(_0x14d503||'fx')+'queue',_0x5e8bbe=_0x4e661d['get'](_0x6795a9,_0x14d503),_0x18314f&&(!_0x5e8bbe||Array['isArray'](_0x18314f)?_0x5e8bbe=_0x4e661d['access'](_0x6795a9,_0x14d503,_0x448dda['makeArray'](_0x18314f)):_0x5e8bbe['push'](_0x18314f)),_0x5e8bbe||[];

},'dequeue':function(_0xb1e3d7,_0x34a7e4){
_0x34a7e4=_0x34a7e4||'fx';
var _0x1717e3=_0x448dda['queue'](_0xb1e3d7,_0x34a7e4),_0x4515aa=_0x1717e3['length'],_0x1e56cd=_0x1717e3['shift'](),_0x2579f0=_0x448dda['_queueHooks'](_0xb1e3d7,_0x34a7e4),_0x1bfd28=function(){
_0x448dda['dequeue'](_0xb1e3d7,_0x34a7e4);

};
'inprogress'===_0x1e56cd&&(_0x1e56cd=_0x1717e3['shift'](),_0x4515aa--);
_0x1e56cd&&('fx'===_0x34a7e4&&_0x1717e3['unshift']('inprogress'),delete _0x2579f0['stop'],_0x1e56cd['call'](_0xb1e3d7,_0x1bfd28,_0x2579f0));
!_0x4515aa&&_0x2579f0&&_0x2579f0['empty']['fire']();

},'_queueHooks':function(_0x3c46f3,_0xb3099b){
var _0x2e0d85=_0xb3099b+'queueHooks';
return _0x4e661d['get'](_0x3c46f3,_0x2e0d85)||_0x4e661d['access'](_0x3c46f3,_0x2e0d85,{
'empty':_0x448dda['Callbacks']('once\x20memory')['add'](function(){
_0x4e661d['remove'](_0x3c46f3,[_0xb3099b+'queue',_0x2e0d85]);

})
});

}
});
_0x448dda['fn']['extend']({
'queue':function(_0x43f213,_0x41cc61){
var _0x1b7332=0x2;
return'string'!=typeof _0x43f213&&(_0x41cc61=_0x43f213,_0x43f213='fx',_0x1b7332--),arguments['length']<_0x1b7332?_0x448dda['queue'](this[0x0],_0x43f213):void 0x0===_0x41cc61?this:this['each'](function(){
var _0x2323cb=_0x448dda['queue'](this,_0x43f213,_0x41cc61);
_0x448dda['_queueHooks'](this,_0x43f213);
'fx'===_0x43f213&&'inprogress'!==_0x2323cb[0x0]&&_0x448dda['dequeue'](this,_0x43f213);

});

},'dequeue':function(_0x5b04d6){
return this['each'](function(){
_0x448dda['dequeue'](this,_0x5b04d6);

});

},'clearQueue':function(_0x51879d){
return this['queue'](_0x51879d||'fx',[]);

},'promise':function(_0x20b98e,_0x585982){
var _0x46595b,_0x4d5c1f=0x1,_0xf607a6=_0x448dda['Deferred'](),_0x2d8940=this,_0x52acb4=this['length'],_0x2f66a6=function(){
--_0x4d5c1f||_0xf607a6['resolveWith'](_0x2d8940,[_0x2d8940]);

};
'string'!=typeof _0x20b98e&&(_0x585982=_0x20b98e,_0x20b98e=void 0x0);
for(_0x20b98e=_0x20b98e||'fx';
_0x52acb4--;
)(_0x46595b=_0x4e661d['get'](_0x2d8940[_0x52acb4],_0x20b98e+'queueHooks'))&&_0x46595b['empty']&&(_0x4d5c1f++,_0x46595b['empty']['add'](_0x2f66a6));
return _0x2f66a6(),_0xf607a6['promise'](_0x585982);

}
});
var _0x2b6a52=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x46a897=RegExp('^(?:([+-])=|)('+_0x2b6a52+')([a-z%]*)$','i'),_0x244881=['Top','Right','Bottom','Left'],_0x1651ae=function(_0x329496,_0x2c428d){
return _0x329496=_0x2c428d||_0x329496,'none'===_0x329496['style']['display']||''===_0x329496['style']['display']&&_0x448dda['contains'](_0x329496['ownerDocument'],_0x329496)&&'none'===_0x448dda['css'](_0x329496,'display');

},_0x560c31=function(_0x5aa83b,_0x4475ad,_0x122362,_0x70116c){
var _0x5e444e,_0x5a3425={

};
for(_0x5e444e in _0x4475ad)_0x5a3425[_0x5e444e]=_0x5aa83b['style'][_0x5e444e],_0x5aa83b['style'][_0x5e444e]=_0x4475ad[_0x5e444e];
_0x122362=_0x122362['apply'](_0x5aa83b,_0x70116c||[]);
for(_0x5e444e in _0x4475ad)_0x5aa83b['style'][_0x5e444e]=_0x5a3425[_0x5e444e];
return _0x122362;

},_0x4dfd57={

};
_0x448dda['fn']['extend']({
'show':function(){
return _0xa98783(this,!0x0);

},'hide':function(){
return _0xa98783(this);

},'toggle':function(_0x44a067){
return'boolean'==typeof _0x44a067?_0x44a067?this['show']():this['hide']():this['each'](function(){
_0x1651ae(this)?_0x448dda(this)['show']():_0x448dda(this)['hide']();

});

}
});
var _0x3d22c8=/^(?:checkbox|radio)$/i,_0x446ee9=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x44cb78=/^$|\/(?:java|ecma)script/i,_0x3ded0f={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x3ded0f['optgroup']=_0x3ded0f['option'];
_0x3ded0f['tbody']=_0x3ded0f['tfoot']=_0x3ded0f['colgroup']=_0x3ded0f['caption']=_0x3ded0f['thead'];
_0x3ded0f['th']=_0x3ded0f['td'];
var _0x452a4d=/<|&#?\w+;
/,_0x16f02a=_0x54030b['createDocumentFragment']()['appendChild'](_0x54030b['createElement']('div')),_0x1d204c=_0x54030b['createElement']('input');
_0x1d204c['setAttribute']('type','radio');
_0x1d204c['setAttribute']('checked','checked');
_0x1d204c['setAttribute']('name','t');
_0x16f02a['appendChild'](_0x1d204c);
_0x2aae6f['checkClone']=_0x16f02a['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x16f02a['innerHTML']='<textarea>x</textarea>';
_0x2aae6f['noCloneChecked']=!!_0x16f02a['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x2db9b2=_0x54030b['documentElement'],_0x290956=/^key/,_0xc8649a=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x4196f7=/^([^.]*)(?:\.(.+)|)/;
_0x448dda['event']={
'global':{

},'add':function(_0x2e9c07,_0x31b264,_0x4074e5,_0x1ec62f,_0x26df8d){
var _0x199508,_0x266f41,_0x158f8c,_0x4943b4,_0x57ef74,_0x1ee8ac,_0x34007a,_0x1542d3,_0x52a657,_0xbf590c;
if(_0x57ef74=_0x4e661d['get'](_0x2e9c07)){
_0x4074e5['handler']&&(_0x199508=_0x4074e5,_0x4074e5=_0x199508['handler'],_0x26df8d=_0x199508['selector']);
_0x26df8d&&_0x448dda['find']['matchesSelector'](_0x2db9b2,_0x26df8d);
_0x4074e5['guid']||(_0x4074e5['guid']=_0x448dda['guid']++);
(_0x4943b4=_0x57ef74['events'])||(_0x4943b4=_0x57ef74['events']={

});
(_0x266f41=_0x57ef74['handle'])||(_0x266f41=_0x57ef74['handle']=function(_0x9e775d){
return'undefined'!=typeof _0x448dda&&_0x448dda['event']['triggered']!==_0x9e775d['type']?_0x448dda['event']['dispatch']['apply'](_0x2e9c07,arguments):void 0x0;

});
_0x31b264=(_0x31b264||'')['match'](_0x335e19)||[''];
for(_0x57ef74=_0x31b264['length'];
_0x57ef74--;
)_0x158f8c=_0x4196f7['exec'](_0x31b264[_0x57ef74])||[],_0x52a657=_0xbf590c=_0x158f8c[0x1],_0x158f8c=(_0x158f8c[0x2]||'')['split']('.')['sort'](),_0x52a657&&(_0x34007a=_0x448dda['event']['special'][_0x52a657]||{

},_0x52a657=(_0x26df8d?_0x34007a['delegateType']:_0x34007a['bindType'])||_0x52a657,_0x34007a=_0x448dda['event']['special'][_0x52a657]||{

},_0x1ee8ac=_0x448dda['extend']({
'type':_0x52a657,'origType':_0xbf590c,'data':_0x1ec62f,'handler':_0x4074e5,'guid':_0x4074e5['guid'],'selector':_0x26df8d,'needsContext':_0x26df8d&&_0x448dda['expr']['match']['needsContext']['test'](_0x26df8d),'namespace':_0x158f8c['join']('.')
},_0x199508),(_0x1542d3=_0x4943b4[_0x52a657])||(_0x1542d3=_0x4943b4[_0x52a657]=[],_0x1542d3['delegateCount']=0x0,_0x34007a['setup']&&!0x1!==_0x34007a['setup']['call'](_0x2e9c07,_0x1ec62f,_0x158f8c,_0x266f41)||_0x2e9c07['addEventListener']&&_0x2e9c07['addEventListener'](_0x52a657,_0x266f41)),_0x34007a['add']&&(_0x34007a['add']['call'](_0x2e9c07,_0x1ee8ac),_0x1ee8ac['handler']['guid']||(_0x1ee8ac['handler']['guid']=_0x4074e5['guid'])),_0x26df8d?_0x1542d3['splice'](_0x1542d3['delegateCount']++,0x0,_0x1ee8ac):_0x1542d3['push'](_0x1ee8ac),_0x448dda['event']['global'][_0x52a657]=!0x0);

}
},'remove':function(_0x401a9b,_0x5d8db6,_0x3acee8,_0x145e1e,_0x3beaed){
var _0x186660,_0x487cdd,_0x48231f,_0x123dd5,_0x58cbb9,_0x41d62c,_0x42b5d6,_0x1322b5,_0x206b36,_0x27fd61,_0x342410,_0x5087b3=_0x4e661d['hasData'](_0x401a9b)&&_0x4e661d['get'](_0x401a9b);
if(_0x5087b3&&(_0x123dd5=_0x5087b3['events'])){
_0x5d8db6=(_0x5d8db6||'')['match'](_0x335e19)||[''];
for(_0x58cbb9=_0x5d8db6['length'];
_0x58cbb9--;
)if(_0x48231f=_0x4196f7['exec'](_0x5d8db6[_0x58cbb9])||[],_0x206b36=_0x342410=_0x48231f[0x1],_0x27fd61=(_0x48231f[0x2]||'')['split']('.')['sort'](),_0x206b36){
_0x42b5d6=_0x448dda['event']['special'][_0x206b36]||{

};
_0x206b36=(_0x145e1e?_0x42b5d6['delegateType']:_0x42b5d6['bindType'])||_0x206b36;
_0x1322b5=_0x123dd5[_0x206b36]||[];
_0x48231f=_0x48231f[0x2]&&RegExp('(^|\x5c.)'+_0x27fd61['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x487cdd=_0x186660=_0x1322b5['length'];
_0x186660--;
)_0x41d62c=_0x1322b5[_0x186660],!_0x3beaed&&_0x342410!==_0x41d62c['origType']||_0x3acee8&&_0x3acee8['guid']!==_0x41d62c['guid']||_0x48231f&&!_0x48231f['test'](_0x41d62c['namespace'])||_0x145e1e&&_0x145e1e!==_0x41d62c['selector']&&('**'!==_0x145e1e||!_0x41d62c['selector'])||(_0x1322b5['splice'](_0x186660,0x1),_0x41d62c['selector']&&_0x1322b5['delegateCount']--,_0x42b5d6['remove']&&_0x42b5d6['remove']['call'](_0x401a9b,_0x41d62c));
_0x487cdd&&!_0x1322b5['length']&&(_0x42b5d6['teardown']&&!0x1!==_0x42b5d6['teardown']['call'](_0x401a9b,_0x27fd61,_0x5087b3['handle'])||_0x448dda['removeEvent'](_0x401a9b,_0x206b36,_0x5087b3['handle']),delete _0x123dd5[_0x206b36]);

}else for(_0x206b36 in _0x123dd5)_0x448dda['event']['remove'](_0x401a9b,_0x206b36+_0x5d8db6[_0x58cbb9],_0x3acee8,_0x145e1e,!0x0);
_0x448dda['isEmptyObject'](_0x123dd5)&&_0x4e661d['remove'](_0x401a9b,'handle\x20events');

}
},'dispatch':function(_0x1c2f62){
var _0x7afd13=_0x448dda['event']['fix'](_0x1c2f62),_0x55f154,_0x1cdeb5,_0x603ec6,_0x2da2e9,_0x5f1b1b,_0x13556d,_0x348641=Array(arguments['length']);
_0x1cdeb5=(_0x4e661d['get'](this,'events')||{

})[_0x7afd13['type']]||[];
var _0x23f191=_0x448dda['event']['special'][_0x7afd13['type']]||{

};
_0x348641[0x0]=_0x7afd13;
for(_0x55f154=0x1;
_0x55f154<arguments['length'];
_0x55f154++)_0x348641[_0x55f154]=arguments[_0x55f154];
if(_0x7afd13['delegateTarget']=this,!_0x23f191['preDispatch']||!0x1!==_0x23f191['preDispatch']['call'](this,_0x7afd13)){
_0x13556d=_0x448dda['event']['handlers']['call'](this,_0x7afd13,_0x1cdeb5);
for(_0x55f154=0x0;
(_0x2da2e9=_0x13556d[_0x55f154++])&&!_0x7afd13['isPropagationStopped']();
){
_0x7afd13['currentTarget']=_0x2da2e9['elem'];
for(_0x1cdeb5=0x0;
(_0x5f1b1b=_0x2da2e9['handlers'][_0x1cdeb5++])&&!_0x7afd13['isImmediatePropagationStopped']();
)_0x7afd13['rnamespace']&&!_0x7afd13['rnamespace']['test'](_0x5f1b1b['namespace'])||(_0x7afd13['handleObj']=_0x5f1b1b,_0x7afd13['data']=_0x5f1b1b['data'],_0x603ec6=((_0x448dda['event']['special'][_0x5f1b1b['origType']]||{

})['handle']||_0x5f1b1b['handler'])['apply'](_0x2da2e9['elem'],_0x348641),void 0x0!==_0x603ec6&&!0x1===(_0x7afd13['result']=_0x603ec6)&&(_0x7afd13['preventDefault'](),_0x7afd13['stopPropagation']()));

}return _0x23f191['postDispatch']&&_0x23f191['postDispatch']['call'](this,_0x7afd13),_0x7afd13['result'];

}
},'handlers':function(_0x216e34,_0x4f7ad5){
var _0x91df94,_0x23caf6,_0x3fe9af,_0x589004,_0x2a1b2c,_0x38e11a=[],_0x223618=_0x4f7ad5['delegateCount'],_0x40fa64=_0x216e34['target'];
if(_0x223618&&_0x40fa64['nodeType']&&!('click'===_0x216e34['type']&&0x1<=_0x216e34['button']))for(;
_0x40fa64!==this;
_0x40fa64=_0x40fa64['parentNode']||this)if(0x1===_0x40fa64['nodeType']&&('click'!==_0x216e34['type']||!0x0!==_0x40fa64['disabled'])){
_0x589004=[];
_0x2a1b2c={

};
for(_0x91df94=0x0;
_0x91df94<_0x223618;
_0x91df94++)_0x23caf6=_0x4f7ad5[_0x91df94],_0x3fe9af=_0x23caf6['selector']+'\x20',void 0x0===_0x2a1b2c[_0x3fe9af]&&(_0x2a1b2c[_0x3fe9af]=_0x23caf6['needsContext']?-0x1<_0x448dda(_0x3fe9af,this)['index'](_0x40fa64):_0x448dda['find'](_0x3fe9af,this,null,[_0x40fa64])['length']),_0x2a1b2c[_0x3fe9af]&&_0x589004['push'](_0x23caf6);
_0x589004['length']&&_0x38e11a['push']({
'elem':_0x40fa64,'handlers':_0x589004
});

}return _0x40fa64=this,_0x223618<_0x4f7ad5['length']&&_0x38e11a['push']({
'elem':_0x40fa64,'handlers':_0x4f7ad5['slice'](_0x223618)
}),_0x38e11a;

},'addProp':function(_0x28a31d,_0x2b20fe){
Object['defineProperty'](_0x448dda['Event']['prototype'],_0x28a31d,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x448dda['isFunction'](_0x2b20fe)?function(){
if(this['originalEvent'])return _0x2b20fe(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x28a31d];

},'set':function(_0x3154eb){
Object['defineProperty'](this,_0x28a31d,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x3154eb
});

}
});

},'fix':function(_0xdc42ab){
return _0xdc42ab[_0x448dda['expando']]?_0xdc42ab:new _0x448dda['Event'](_0xdc42ab);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x5a9599()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x5a9599()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x4387c6(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x40c302){
return _0x4387c6(_0x40c302['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x3179e4){
void 0x0!==_0x3179e4['result']&&_0x3179e4['originalEvent']&&(_0x3179e4['originalEvent']['returnValue']=_0x3179e4['result']);

}
}
}
};
_0x448dda['removeEvent']=function(_0x5fea1c,_0x195ec1,_0x83ee8e){
_0x5fea1c['removeEventListener']&&_0x5fea1c['removeEventListener'](_0x195ec1,_0x83ee8e);

};
_0x448dda['Event']=function(_0x4d6796,_0x509820){
return this instanceof _0x448dda['Event']?(_0x4d6796&&_0x4d6796['type']?(this['originalEvent']=_0x4d6796,this['type']=_0x4d6796['type'],this['isDefaultPrevented']=_0x4d6796['defaultPrevented']||void 0x0===_0x4d6796['defaultPrevented']&&!0x1===_0x4d6796['returnValue']?_0x2d8b00:_0x3a397a,this['target']=_0x4d6796['target']&&0x3===_0x4d6796['target']['nodeType']?_0x4d6796['target']['parentNode']:_0x4d6796['target'],this['currentTarget']=_0x4d6796['currentTarget'],this['relatedTarget']=_0x4d6796['relatedTarget']):this['type']=_0x4d6796,_0x509820&&_0x448dda['extend'](this,_0x509820),this['timeStamp']=_0x4d6796&&_0x4d6796['timeStamp']||_0x448dda['now'](),void(this[_0x448dda['expando']]=!0x0)):new _0x448dda['Event'](_0x4d6796,_0x509820);

};
_0x448dda['Event']['prototype']={
'constructor':_0x448dda['Event'],'isDefaultPrevented':_0x3a397a,'isPropagationStopped':_0x3a397a,'isImmediatePropagationStopped':_0x3a397a,'isSimulated':!0x1,'preventDefault':function(){
var _0x52355a=this['originalEvent'];
this['isDefaultPrevented']=_0x2d8b00;
_0x52355a&&!this['isSimulated']&&_0x52355a['preventDefault']();

},'stopPropagation':function(){
var _0x2fad3f=this['originalEvent'];
this['isPropagationStopped']=_0x2d8b00;
_0x2fad3f&&!this['isSimulated']&&_0x2fad3f['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x52daca=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x2d8b00;
_0x52daca&&!this['isSimulated']&&_0x52daca['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x448dda['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x23965a){
var _0x5becc9=_0x23965a['button'];
return null==_0x23965a['which']&&_0x290956['test'](_0x23965a['type'])?null!=_0x23965a['charCode']?_0x23965a['charCode']:_0x23965a['keyCode']:!_0x23965a['which']&&void 0x0!==_0x5becc9&&_0xc8649a['test'](_0x23965a['type'])?0x1&_0x5becc9?0x1:0x2&_0x5becc9?0x3:0x4&_0x5becc9?0x2:0x0:_0x23965a['which'];

}
},_0x448dda['event']['addProp']);
_0x448dda['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x2c6878,_0x379a7d){
_0x448dda['event']['special'][_0x2c6878]={
'delegateType':_0x379a7d,'bindType':_0x379a7d,'handle':function(_0x12b9db){
var _0x5e597b,_0x54676f=_0x12b9db['relatedTarget'],_0x1e706c=_0x12b9db['handleObj'];
return _0x54676f&&(_0x54676f===this||_0x448dda['contains'](this,_0x54676f))||(_0x12b9db['type']=_0x1e706c['origType'],_0x5e597b=_0x1e706c['handler']['apply'](this,arguments),_0x12b9db['type']=_0x379a7d),_0x5e597b;

}
};

});
_0x448dda['fn']['extend']({
'on':function(_0x41991b,_0x5f3f2c,_0x2208a5,_0x1bfe84){
return _0x357d02(this,_0x41991b,_0x5f3f2c,_0x2208a5,_0x1bfe84);

},'one':function(_0x454e8b,_0x2b2c57,_0x320bc6,_0x36964f){
return _0x357d02(this,_0x454e8b,_0x2b2c57,_0x320bc6,_0x36964f,0x1);

},'off':function(_0x302eae,_0x9354a2,_0x8b9dd3){
var _0x22fd66,_0x1c9926;
if(_0x302eae&&_0x302eae['preventDefault']&&_0x302eae['handleObj'])return _0x22fd66=_0x302eae['handleObj'],_0x448dda(_0x302eae['delegateTarget'])['off'](_0x22fd66['namespace']?_0x22fd66['origType']+'.'+_0x22fd66['namespace']:_0x22fd66['origType'],_0x22fd66['selector'],_0x22fd66['handler']),this;
if('object'==typeof _0x302eae){
for(_0x1c9926 in _0x302eae)this['off'](_0x1c9926,_0x9354a2,_0x302eae[_0x1c9926]);
return this;

}return!0x1!==_0x9354a2&&'function'!=typeof _0x9354a2||(_0x8b9dd3=_0x9354a2,_0x9354a2=void 0x0),!0x1===_0x8b9dd3&&(_0x8b9dd3=_0x3a397a),this['each'](function(){
_0x448dda['event']['remove'](this,_0x302eae,_0x8b9dd3,_0x9354a2);

});

}
});
var _0x1ce96c=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3cd76b=/<script|<style|<link/i,_0x3b9d26=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x3f9e3c=/^true\/(.*)/,_0x51a18e=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x448dda['extend']({
'htmlPrefilter':function(_0x3d6a83){
return _0x3d6a83['replace'](_0x1ce96c,'<$1></$2>');

},'clone':function(_0x2a5976,_0x1b49ee,_0x4d8202){
var _0x5f4507,_0x6a9a48,_0x15c760,_0x38bd0a,_0x4bfd12=_0x2a5976['cloneNode'](!0x0),_0x3e3c5d=_0x448dda['contains'](_0x2a5976['ownerDocument'],_0x2a5976);
if(!_0x2aae6f['noCloneChecked']&&!(0x1!==_0x2a5976['nodeType']&&0xb!==_0x2a5976['nodeType']||_0x448dda['isXMLDoc'](_0x2a5976))){
_0x38bd0a=_0x1c197a(_0x4bfd12);
_0x15c760=_0x1c197a(_0x2a5976);
_0x5f4507=0x0;
for(_0x6a9a48=_0x15c760['length'];
_0x5f4507<_0x6a9a48;
_0x5f4507++){
var _0x407ba0=_0x15c760[_0x5f4507],_0x3b201f=_0x38bd0a[_0x5f4507],_0x2c882b=_0x3b201f['nodeName']['toLowerCase']();
'input'===_0x2c882b&&_0x3d22c8['test'](_0x407ba0['type'])?_0x3b201f['checked']=_0x407ba0['checked']:'input'!==_0x2c882b&&'textarea'!==_0x2c882b||(_0x3b201f['defaultValue']=_0x407ba0['defaultValue']);

}
}if(_0x1b49ee)if(_0x4d8202){
_0x15c760=_0x15c760||_0x1c197a(_0x2a5976);
_0x38bd0a=_0x38bd0a||_0x1c197a(_0x4bfd12);
_0x5f4507=0x0;
for(_0x6a9a48=_0x15c760['length'];
_0x5f4507<_0x6a9a48;
_0x5f4507++)_0x3e0f43(_0x15c760[_0x5f4507],_0x38bd0a[_0x5f4507]);

}else _0x3e0f43(_0x2a5976,_0x4bfd12);
return _0x38bd0a=_0x1c197a(_0x4bfd12,'script'),0x0<_0x38bd0a['length']&&_0x4940bc(_0x38bd0a,!_0x3e3c5d&&_0x1c197a(_0x2a5976,'script')),_0x4bfd12;

},'cleanData':function(_0x1dc961){
for(var _0x1bdaf0,_0x51c118,_0x3f83f8,_0x1029bf=_0x448dda['event']['special'],_0x125f5d=0x0;
void 0x0!==(_0x51c118=_0x1dc961[_0x125f5d]);
_0x125f5d++)if(_0x5225b6(_0x51c118)){
if(_0x1bdaf0=_0x51c118[_0x4e661d['expando']]){
if(_0x1bdaf0['events'])for(_0x3f83f8 in _0x1bdaf0['events'])_0x1029bf[_0x3f83f8]?_0x448dda['event']['remove'](_0x51c118,_0x3f83f8):_0x448dda['removeEvent'](_0x51c118,_0x3f83f8,_0x1bdaf0['handle']);
_0x51c118[_0x4e661d['expando']]=void 0x0;

}_0x51c118[_0x2ba35e['expando']]&&(_0x51c118[_0x2ba35e['expando']]=void 0x0);

}
}
});
_0x448dda['fn']['extend']({
'detach':function(_0x39e4b1){
return _0x22f47d(this,_0x39e4b1,!0x0);

},'remove':function(_0x12248a){
return _0x22f47d(this,_0x12248a);

},'text':function(_0x541319){
return _0x58960d(this,function(_0x594f68){
return void 0x0===_0x594f68?_0x448dda['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x594f68);

});

},null,_0x541319,arguments['length']);

},'append':function(){
return _0x1d5fd7(this,arguments,function(_0x417633){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x465911(this,_0x417633)['appendChild'](_0x417633);

});

},'prepend':function(){
return _0x1d5fd7(this,arguments,function(_0x3e23da){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x2e650a=_0x465911(this,_0x3e23da);
_0x2e650a['insertBefore'](_0x3e23da,_0x2e650a['firstChild']);

}
});

},'before':function(){
return _0x1d5fd7(this,arguments,function(_0x165e9c){
this['parentNode']&&this['parentNode']['insertBefore'](_0x165e9c,this);

});

},'after':function(){
return _0x1d5fd7(this,arguments,function(_0x4b4d97){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4b4d97,this['nextSibling']);

});

},'empty':function(){
for(var _0x6492e7,_0x24c259=0x0;
null!=(_0x6492e7=this[_0x24c259]);
_0x24c259++)0x1===_0x6492e7['nodeType']&&(_0x448dda['cleanData'](_0x1c197a(_0x6492e7,!0x1)),_0x6492e7['textContent']='');
return this;

},'clone':function(_0x26a6b1,_0x19d5bd){
return _0x26a6b1=null!=_0x26a6b1&&_0x26a6b1,_0x19d5bd=null==_0x19d5bd?_0x26a6b1:_0x19d5bd,this['map'](function(){
return _0x448dda['clone'](this,_0x26a6b1,_0x19d5bd);

});

},'html':function(_0x1254d3){
return _0x58960d(this,function(_0x2d3094){
var _0x5e5c45=this[0x0]||{

},_0x4af5fd=0x0,_0x5ee046=this['length'];
if(void 0x0===_0x2d3094&&0x1===_0x5e5c45['nodeType'])return _0x5e5c45['innerHTML'];
if('string'==typeof _0x2d3094&&!_0x3cd76b['test'](_0x2d3094)&&!_0x3ded0f[(_0x446ee9['exec'](_0x2d3094)||['',''])[0x1]['toLowerCase']()]){
_0x2d3094=_0x448dda['htmlPrefilter'](_0x2d3094);
try{
for(;
_0x4af5fd<_0x5ee046;
_0x4af5fd++)_0x5e5c45=this[_0x4af5fd]||{

},0x1===_0x5e5c45['nodeType']&&(_0x448dda['cleanData'](_0x1c197a(_0x5e5c45,!0x1)),_0x5e5c45['innerHTML']=_0x2d3094);
_0x5e5c45=0x0;

}catch(_0x9ac888){

}
}_0x5e5c45&&this['empty']()['append'](_0x2d3094);

},null,_0x1254d3,arguments['length']);

},'replaceWith':function(){
var _0x3d235c=[];
return _0x1d5fd7(this,arguments,function(_0x13091e){
var _0x53ad5f=this['parentNode'];
0x0>_0x448dda['inArray'](this,_0x3d235c)&&(_0x448dda['cleanData'](_0x1c197a(this)),_0x53ad5f&&_0x53ad5f['replaceChild'](_0x13091e,this));

},_0x3d235c);

}
});
_0x448dda['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x1ad601,_0x30ffb1){
_0x448dda['fn'][_0x1ad601]=function(_0xac195c){
for(var _0x2b6aa8=[],_0x520adc=_0x448dda(_0xac195c),_0x4a1985=_0x520adc['length']-0x1,_0x5d371e=0x0;
_0x5d371e<=_0x4a1985;
_0x5d371e++)_0xac195c=_0x5d371e===_0x4a1985?this:this['clone'](!0x0),_0x448dda(_0x520adc[_0x5d371e])[_0x30ffb1](_0xac195c),_0x5e658b['apply'](_0x2b6aa8,_0xac195c['get']());
return this['pushStack'](_0x2b6aa8);

};

});
var _0x5b5db3=/^margin/,_0x522f4c=RegExp('^('+_0x2b6a52+')(?!px)[a-z%]+$','i'),_0x570920=function(_0x19e64f){
var _0x11ed84=_0x19e64f['ownerDocument']['defaultView'];
return _0x11ed84&&_0x11ed84['opener']||(_0x11ed84=_0x5148b6),_0x11ed84['getComputedStyle'](_0x19e64f);

},_0x56fbee=function(){
if(_0x311983){
_0x311983['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x311983['innerHTML']='';
_0x2db9b2['appendChild'](_0x495042);
var _0xae0823=_0x5148b6['getComputedStyle'](_0x311983);
_0x51bc07='1%'!==_0xae0823['top'];
_0x5c51e0='2px'===_0xae0823['marginLeft'];
_0x1b6ccf='4px'===_0xae0823['width'];
_0x311983['style']['marginRight']='50%';
_0x182498='4px'===_0xae0823['marginRight'];
_0x2db9b2['removeChild'](_0x495042);
_0x311983=null;

}
},_0x51bc07,_0x1b6ccf,_0x182498,_0x5c51e0,_0x495042=_0x54030b['createElement']('div'),_0x311983=_0x54030b['createElement']('div');
_0x311983['style']&&(_0x311983['style']['backgroundClip']='content-box',_0x311983['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2aae6f['clearCloneStyle']='content-box'===_0x311983['style']['backgroundClip'],_0x495042['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x495042['appendChild'](_0x311983),_0x448dda['extend'](_0x2aae6f,{
'pixelPosition':function(){
return _0x56fbee(),_0x51bc07;

},'boxSizingReliable':function(){
return _0x56fbee(),_0x1b6ccf;

},'pixelMarginRight':function(){
return _0x56fbee(),_0x182498;

},'reliableMarginLeft':function(){
return _0x56fbee(),_0x5c51e0;

}
}));
!0x0;
var _0x1f365e=/^(none|table(?!-c[ea]).+)/,_0x1b4cc5=/^--/,_0x42acc1={
'position':'absolute','visibility':'hidden','display':'block'
},_0x48e0b3={
'letterSpacing':'0','fontWeight':'400'
},_0x3296a6=['Webkit','Moz','ms'],_0x46cde9=_0x54030b['createElement']('div')['style'];
_0x448dda['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x351f3f,_0x576c57){
if(_0x576c57){
var _0x267445=_0x12daa6(_0x351f3f,'opacity');
return''===_0x267445?'1':_0x267445;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x125d66,_0x3047de,_0x53f7db,_0x371d1b){
if(_0x125d66&&0x3!==_0x125d66['nodeType']&&0x8!==_0x125d66['nodeType']&&_0x125d66['style']){
var _0x23a3b3,_0x346ffb,_0x4dd44d,_0x50d6ee=_0x448dda['camelCase'](_0x3047de),_0x9e8bde=_0x1b4cc5['test'](_0x3047de),_0x1669a3=_0x125d66['style'];
return _0x9e8bde||(_0x3047de=_0x1d69bb(_0x50d6ee)),_0x4dd44d=_0x448dda['cssHooks'][_0x3047de]||_0x448dda['cssHooks'][_0x50d6ee],void 0x0===_0x53f7db?_0x4dd44d&&'get'in _0x4dd44d&&void 0x0!==(_0x23a3b3=_0x4dd44d['get'](_0x125d66,!0x1,_0x371d1b))?_0x23a3b3:_0x1669a3[_0x3047de]:(_0x346ffb=typeof _0x53f7db,'string'===_0x346ffb&&(_0x23a3b3=_0x46a897['exec'](_0x53f7db))&&_0x23a3b3[0x1]&&(_0x53f7db=_0x1e2969(_0x125d66,_0x3047de,_0x23a3b3),_0x346ffb='number'),null!=_0x53f7db&&_0x53f7db===_0x53f7db&&('number'===_0x346ffb&&(_0x53f7db+=_0x23a3b3&&_0x23a3b3[0x3]||(_0x448dda['cssNumber'][_0x50d6ee]?'':'px')),_0x2aae6f['clearCloneStyle']||''!==_0x53f7db||0x0!==_0x3047de['indexOf']('background')||(_0x1669a3[_0x3047de]='inherit'),_0x4dd44d&&'set'in _0x4dd44d&&void 0x0===(_0x53f7db=_0x4dd44d['set'](_0x125d66,_0x53f7db,_0x371d1b))||(_0x9e8bde?_0x1669a3['setProperty'](_0x3047de,_0x53f7db):_0x1669a3[_0x3047de]=_0x53f7db)),void 0x0);

}
},'css':function(_0x4de8ba,_0x542055,_0x3f8b8e,_0x43f9fe){
var _0xb9879b,_0x5db2c3,_0x3db37b,_0x78cfb=_0x448dda['camelCase'](_0x542055);
return _0x1b4cc5['test'](_0x542055)||(_0x542055=_0x1d69bb(_0x78cfb)),_0x3db37b=_0x448dda['cssHooks'][_0x542055]||_0x448dda['cssHooks'][_0x78cfb],_0x3db37b&&'get'in _0x3db37b&&(_0xb9879b=_0x3db37b['get'](_0x4de8ba,!0x0,_0x3f8b8e)),void 0x0===_0xb9879b&&(_0xb9879b=_0x12daa6(_0x4de8ba,_0x542055,_0x43f9fe)),'normal'===_0xb9879b&&_0x542055 in _0x48e0b3&&(_0xb9879b=_0x48e0b3[_0x542055]),''===_0x3f8b8e||_0x3f8b8e?(_0x5db2c3=parseFloat(_0xb9879b),!0x0===_0x3f8b8e||isFinite(_0x5db2c3)?_0x5db2c3||0x0:_0xb9879b):_0xb9879b;

}
});
_0x448dda['each'](['height','width'],function(_0x4899b1,_0x52f5a6){
_0x448dda['cssHooks'][_0x52f5a6]={
'get':function(_0x35289e,_0x189ad7,_0x35f36a){
if(_0x189ad7)return!_0x1f365e['test'](_0x448dda['css'](_0x35289e,'display'))||_0x35289e['getClientRects']()['length']&&_0x35289e['getBoundingClientRect']()['width']?_0x4723f3(_0x35289e,_0x52f5a6,_0x35f36a):_0x560c31(_0x35289e,_0x42acc1,function(){
return _0x4723f3(_0x35289e,_0x52f5a6,_0x35f36a);

});

},'set':function(_0x2dda34,_0x5c28cf,_0x2077f8){
var _0x35577b,_0x53d175=_0x2077f8&&_0x570920(_0x2dda34);
_0x2077f8=_0x2077f8&&_0x14de75(_0x2dda34,_0x52f5a6,_0x2077f8,'border-box'===_0x448dda['css'](_0x2dda34,'boxSizing',!0x1,_0x53d175),_0x53d175);
return _0x2077f8&&(_0x35577b=_0x46a897['exec'](_0x5c28cf))&&'px'!==(_0x35577b[0x3]||'px')&&(_0x2dda34['style'][_0x52f5a6]=_0x5c28cf,_0x5c28cf=_0x448dda['css'](_0x2dda34,_0x52f5a6)),_0x2dcb46(_0x2dda34,_0x5c28cf,_0x2077f8);

}
};

});
_0x448dda['cssHooks']['marginLeft']=_0x18aa22(_0x2aae6f['reliableMarginLeft'],function(_0x40623a,_0xa04ea2){
if(_0xa04ea2)return(parseFloat(_0x12daa6(_0x40623a,'marginLeft'))||_0x40623a['getBoundingClientRect']()['left']-_0x560c31(_0x40623a,{
'marginLeft':0x0
},function(){
return _0x40623a['getBoundingClientRect']()['left'];

}))+'px';

});
_0x448dda['each']({
'margin':'','padding':'','border':'Width'
},function(_0x536f44,_0x58f332){
_0x448dda['cssHooks'][_0x536f44+_0x58f332]={
'expand':function(_0x4fea3a){
var _0x41ec83=0x0,_0x382acf={

};
for(_0x4fea3a='string'==typeof _0x4fea3a?_0x4fea3a['split']('\x20'):[_0x4fea3a];
0x4>_0x41ec83;
_0x41ec83++)_0x382acf[_0x536f44+_0x244881[_0x41ec83]+_0x58f332]=_0x4fea3a[_0x41ec83]||_0x4fea3a[_0x41ec83-0x2]||_0x4fea3a[0x0];
return _0x382acf;

}
};
_0x5b5db3['test'](_0x536f44)||(_0x448dda['cssHooks'][_0x536f44+_0x58f332]['set']=_0x2dcb46);

});
_0x448dda['fn']['extend']({
'css':function(_0x5bd5b0,_0x4a8c71){
return _0x58960d(this,function(_0xdf7966,_0x394c64,_0x1b8931){
var _0x270a49,_0x554d0c={

},_0x175051=0x0;
if(Array['isArray'](_0x394c64)){
_0x1b8931=_0x570920(_0xdf7966);
for(_0x270a49=_0x394c64['length'];
_0x175051<_0x270a49;
_0x175051++)_0x554d0c[_0x394c64[_0x175051]]=_0x448dda['css'](_0xdf7966,_0x394c64[_0x175051],!0x1,_0x1b8931);
return _0x554d0c;

}return void 0x0!==_0x1b8931?_0x448dda['style'](_0xdf7966,_0x394c64,_0x1b8931):_0x448dda['css'](_0xdf7966,_0x394c64);

},_0x5bd5b0,_0x4a8c71,0x1<arguments['length']);

}
});
_0x448dda['Tween']=_0x48ea98;
_0x48ea98['prototype']={
'constructor':_0x48ea98,'init':function(_0x4b8891,_0x3f8b9b,_0x21a5c0,_0x2c8fd8,_0x3f7024,_0xd54d1d){
this['elem']=_0x4b8891;
this['prop']=_0x21a5c0;
this['easing']=_0x3f7024||_0x448dda['easing']['_default'];
this['options']=_0x3f8b9b;
this['start']=this['now']=this['cur']();
this['end']=_0x2c8fd8;
this['unit']=_0xd54d1d||(_0x448dda['cssNumber'][_0x21a5c0]?'':'px');

},'cur':function(){
var _0x5b73dd=_0x48ea98['propHooks'][this['prop']];
return _0x5b73dd&&_0x5b73dd['get']?_0x5b73dd['get'](this):_0x48ea98['propHooks']['_default']['get'](this);

},'run':function(_0x1be203){
var _0x3e8fb4,_0x346ec1=_0x48ea98['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x3e8fb4=_0x448dda['easing'][this['easing']](_0x1be203,this['options']['duration']*_0x1be203,0x0,0x1,this['options']['duration']):this['pos']=_0x3e8fb4=_0x1be203,this['now']=(this['end']-this['start'])*_0x3e8fb4+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x346ec1&&_0x346ec1['set']?_0x346ec1['set'](this):_0x48ea98['propHooks']['_default']['set'](this),this;

}
};
_0x48ea98['prototype']['init']['prototype']=_0x48ea98['prototype'];
_0x48ea98['propHooks']={
'_default':{
'get':function(_0x51f659){
var _0x365d0d;
return 0x1!==_0x51f659['elem']['nodeType']||null!=_0x51f659['elem'][_0x51f659['prop']]&&null==_0x51f659['elem']['style'][_0x51f659['prop']]?_0x51f659['elem'][_0x51f659['prop']]:(_0x365d0d=_0x448dda['css'](_0x51f659['elem'],_0x51f659['prop'],''),_0x365d0d&&'auto'!==_0x365d0d?_0x365d0d:0x0);

},'set':function(_0x5763e1){
_0x448dda['fx']['step'][_0x5763e1['prop']]?_0x448dda['fx']['step'][_0x5763e1['prop']](_0x5763e1):0x1!==_0x5763e1['elem']['nodeType']||null==_0x5763e1['elem']['style'][_0x448dda['cssProps'][_0x5763e1['prop']]]&&!_0x448dda['cssHooks'][_0x5763e1['prop']]?_0x5763e1['elem'][_0x5763e1['prop']]=_0x5763e1['now']:_0x448dda['style'](_0x5763e1['elem'],_0x5763e1['prop'],_0x5763e1['now']+_0x5763e1['unit']);

}
}
};
_0x48ea98['propHooks']['scrollTop']=_0x48ea98['propHooks']['scrollLeft']={
'set':function(_0x3eee32){
_0x3eee32['elem']['nodeType']&&_0x3eee32['elem']['parentNode']&&(_0x3eee32['elem'][_0x3eee32['prop']]=_0x3eee32['now']);

}
};
_0x448dda['easing']={
'linear':function(_0x458fe1){
return _0x458fe1;

},'swing':function(_0x78aad4){
return 0.5-Math['cos'](_0x78aad4*Math['PI'])/0x2;

},'_default':'swing'
};
_0x448dda['fx']=_0x48ea98['prototype']['init'];
_0x448dda['fx']['step']={

};
var _0xc47755,_0x44f303,_0x4b9ea2=/^(?:toggle|show|hide)$/,_0x3fba61=/queueHooks$/;
_0x448dda['Animation']=_0x448dda['extend'](_0x2fb584,{
'tweeners':{
'*':[function(_0x296482,_0x115968){
var _0x5346b5=this['createTween'](_0x296482,_0x115968);
return _0x1e2969(_0x5346b5['elem'],_0x296482,_0x46a897['exec'](_0x115968),_0x5346b5),_0x5346b5;

}]
},'tweener':function(_0x3eb85d,_0x309c3b){
_0x448dda['isFunction'](_0x3eb85d)?(_0x309c3b=_0x3eb85d,_0x3eb85d=['*']):_0x3eb85d=_0x3eb85d['match'](_0x335e19);
for(var _0x1e3fb6,_0x2462be=0x0,_0x4fa6d0=_0x3eb85d['length'];
_0x2462be<_0x4fa6d0;
_0x2462be++)_0x1e3fb6=_0x3eb85d[_0x2462be],_0x2fb584['tweeners'][_0x1e3fb6]=_0x2fb584['tweeners'][_0x1e3fb6]||[],_0x2fb584['tweeners'][_0x1e3fb6]['unshift'](_0x309c3b);

},'prefilters':[function(_0x539c0e,_0x21ce6c,_0x7f86f6){
var _0xeb7277,_0x441554,_0x53df44,_0x5e323d,_0x5f0aa4,_0x262599,_0xf59727,_0x362529,_0x1c2655='width'in _0x21ce6c||'height'in _0x21ce6c,_0x4f748a=this,_0x496a88={

},_0x4454e9=_0x539c0e['style'],_0x397571=_0x539c0e['nodeType']&&_0x1651ae(_0x539c0e),_0x3427d4=_0x4e661d['get'](_0x539c0e,'fxshow');
_0x7f86f6['queue']||(_0x5e323d=_0x448dda['_queueHooks'](_0x539c0e,'fx'),null==_0x5e323d['unqueued']&&(_0x5e323d['unqueued']=0x0,_0x5f0aa4=_0x5e323d['empty']['fire'],_0x5e323d['empty']['fire']=function(){
_0x5e323d['unqueued']||_0x5f0aa4();

}),_0x5e323d['unqueued']++,_0x4f748a['always'](function(){
_0x4f748a['always'](function(){
_0x5e323d['unqueued']--;
_0x448dda['queue'](_0x539c0e,'fx')['length']||_0x5e323d['empty']['fire']();

});

}));
for(_0xeb7277 in _0x21ce6c)if(_0x441554=_0x21ce6c[_0xeb7277],_0x4b9ea2['test'](_0x441554)){
if(delete _0x21ce6c[_0xeb7277],_0x53df44=_0x53df44||'toggle'===_0x441554,_0x441554===(_0x397571?'hide':'show')){
if('show'!==_0x441554||!_0x3427d4||void 0x0===_0x3427d4[_0xeb7277])continue;
_0x397571=!0x0;

}_0x496a88[_0xeb7277]=_0x3427d4&&_0x3427d4[_0xeb7277]||_0x448dda['style'](_0x539c0e,_0xeb7277);

}if(_0x262599=!_0x448dda['isEmptyObject'](_0x21ce6c),_0x262599||!_0x448dda['isEmptyObject'](_0x496a88))for(_0xeb7277 in(_0x1c2655&&0x1===_0x539c0e['nodeType']&&(_0x7f86f6['overflow']=[_0x4454e9['overflow'],_0x4454e9['overflowX'],_0x4454e9['overflowY']],_0xf59727=_0x3427d4&&_0x3427d4['display'],null==_0xf59727&&(_0xf59727=_0x4e661d['get'](_0x539c0e,'display')),_0x362529=_0x448dda['css'](_0x539c0e,'display'),'none'===_0x362529&&(_0xf59727?_0x362529=_0xf59727:(_0xa98783([_0x539c0e],!0x0),_0xf59727=_0x539c0e['style']['display']||_0xf59727,_0x362529=_0x448dda['css'](_0x539c0e,'display'),_0xa98783([_0x539c0e]))),('inline'===_0x362529||'inline-block'===_0x362529&&null!=_0xf59727)&&'none'===_0x448dda['css'](_0x539c0e,'float')&&(_0x262599||(_0x4f748a['done'](function(){
_0x4454e9['display']=_0xf59727;

}),null==_0xf59727&&(_0x362529=_0x4454e9['display'],_0xf59727='none'===_0x362529?'':_0x362529)),_0x4454e9['display']='inline-block')),_0x7f86f6['overflow']&&(_0x4454e9['overflow']='hidden',_0x4f748a['always'](function(){
_0x4454e9['overflow']=_0x7f86f6['overflow'][0x0];
_0x4454e9['overflowX']=_0x7f86f6['overflow'][0x1];
_0x4454e9['overflowY']=_0x7f86f6['overflow'][0x2];

})),_0x262599=!0x1,_0x496a88))_0x262599||(_0x3427d4?'hidden'in _0x3427d4&&(_0x397571=_0x3427d4['hidden']):_0x3427d4=_0x4e661d['access'](_0x539c0e,'fxshow',{
'display':_0xf59727
}),_0x53df44&&(_0x3427d4['hidden']=!_0x397571),_0x397571&&_0xa98783([_0x539c0e],!0x0),_0x4f748a['done'](function(){
_0x397571||_0xa98783([_0x539c0e]);
_0x4e661d['remove'](_0x539c0e,'fxshow');
for(_0xeb7277 in _0x496a88)_0x448dda['style'](_0x539c0e,_0xeb7277,_0x496a88[_0xeb7277]);

})),_0x262599=_0x5137fc(_0x397571?_0x3427d4[_0xeb7277]:0x0,_0xeb7277,_0x4f748a),_0xeb7277 in _0x3427d4||(_0x3427d4[_0xeb7277]=_0x262599['start'],_0x397571&&(_0x262599['end']=_0x262599['start'],_0x262599['start']=0x0));

}],'prefilter':function(_0x13ab3d,_0x3a4b80){
_0x3a4b80?_0x2fb584['prefilters']['unshift'](_0x13ab3d):_0x2fb584['prefilters']['push'](_0x13ab3d);

}
});
_0x448dda['speed']=function(_0x277a89,_0x46e940,_0x61f6bc){
var _0x304196=_0x277a89&&'object'==typeof _0x277a89?_0x448dda['extend']({

},_0x277a89):{
'complete':_0x61f6bc||!_0x61f6bc&&_0x46e940||_0x448dda['isFunction'](_0x277a89)&&_0x277a89,'duration':_0x277a89,'easing':_0x61f6bc&&_0x46e940||_0x46e940&&!_0x448dda['isFunction'](_0x46e940)&&_0x46e940
};
return _0x448dda['fx']['off']?_0x304196['duration']=0x0:'number'!=typeof _0x304196['duration']&&(_0x304196['duration']in _0x448dda['fx']['speeds']?_0x304196['duration']=_0x448dda['fx']['speeds'][_0x304196['duration']]:_0x304196['duration']=_0x448dda['fx']['speeds']['_default']),null!=_0x304196['queue']&&!0x0!==_0x304196['queue']||(_0x304196['queue']='fx'),_0x304196['old']=_0x304196['complete'],_0x304196['complete']=function(){
_0x448dda['isFunction'](_0x304196['old'])&&_0x304196['old']['call'](this);
_0x304196['queue']&&_0x448dda['dequeue'](this,_0x304196['queue']);

},_0x304196;

};
_0x448dda['fn']['extend']({
'fadeTo':function(_0x3f9989,_0x6377d,_0x3f9598,_0x53275e){
return this['filter'](_0x1651ae)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x6377d
},_0x3f9989,_0x3f9598,_0x53275e);

},'animate':function(_0x4e1f99,_0xf1e2ff,_0x526c5b,_0x22542f){
var _0x460af0=_0x448dda['isEmptyObject'](_0x4e1f99),_0x2384d5=_0x448dda['speed'](_0xf1e2ff,_0x526c5b,_0x22542f);
_0xf1e2ff=function(){
var _0x2b9843=_0x2fb584(this,_0x448dda['extend']({

},_0x4e1f99),_0x2384d5);
(_0x460af0||_0x4e661d['get'](this,'finish'))&&_0x2b9843['stop'](!0x0);

};
return _0xf1e2ff['finish']=_0xf1e2ff,_0x460af0||!0x1===_0x2384d5['queue']?this['each'](_0xf1e2ff):this['queue'](_0x2384d5['queue'],_0xf1e2ff);

},'stop':function(_0x8fa370,_0x15a0d6,_0x52bfb7){
var _0x59de66=function(_0x2d7adc){
var _0x528882=_0x2d7adc['stop'];
delete _0x2d7adc['stop'];
_0x528882(_0x52bfb7);

};
return'string'!=typeof _0x8fa370&&(_0x52bfb7=_0x15a0d6,_0x15a0d6=_0x8fa370,_0x8fa370=void 0x0),_0x15a0d6&&!0x1!==_0x8fa370&&this['queue'](_0x8fa370||'fx',[]),this['each'](function(){
var _0x49c5ec=!0x0,_0x30db9f=null!=_0x8fa370&&_0x8fa370+'queueHooks',_0x20090d=_0x448dda['timers'],_0x1a3a63=_0x4e661d['get'](this);
if(_0x30db9f)_0x1a3a63[_0x30db9f]&&_0x1a3a63[_0x30db9f]['stop']&&_0x59de66(_0x1a3a63[_0x30db9f]);
else for(_0x30db9f in _0x1a3a63)_0x1a3a63[_0x30db9f]&&_0x1a3a63[_0x30db9f]['stop']&&_0x3fba61['test'](_0x30db9f)&&_0x59de66(_0x1a3a63[_0x30db9f]);
for(_0x30db9f=_0x20090d['length'];
_0x30db9f--;
)_0x20090d[_0x30db9f]['elem']!==this||null!=_0x8fa370&&_0x20090d[_0x30db9f]['queue']!==_0x8fa370||(_0x20090d[_0x30db9f]['anim']['stop'](_0x52bfb7),_0x49c5ec=!0x1,_0x20090d['splice'](_0x30db9f,0x1));
!_0x49c5ec&&_0x52bfb7||_0x448dda['dequeue'](this,_0x8fa370);

});

},'finish':function(_0x5dff50){
return!0x1!==_0x5dff50&&(_0x5dff50=_0x5dff50||'fx'),this['each'](function(){
var _0x553cf7,_0x48de6f=_0x4e661d['get'](this),_0x1ab6b4=_0x48de6f[_0x5dff50+'queue'];
_0x553cf7=_0x48de6f[_0x5dff50+'queueHooks'];
var _0x4d6337=_0x448dda['timers'],_0x113b7a=_0x1ab6b4?_0x1ab6b4['length']:0x0;
_0x48de6f['finish']=!0x0;
_0x448dda['queue'](this,_0x5dff50,[]);
_0x553cf7&&_0x553cf7['stop']&&_0x553cf7['stop']['call'](this,!0x0);
for(_0x553cf7=_0x4d6337['length'];
_0x553cf7--;
)_0x4d6337[_0x553cf7]['elem']===this&&_0x4d6337[_0x553cf7]['queue']===_0x5dff50&&(_0x4d6337[_0x553cf7]['anim']['stop'](!0x0),_0x4d6337['splice'](_0x553cf7,0x1));
for(_0x553cf7=0x0;
_0x553cf7<_0x113b7a;
_0x553cf7++)_0x1ab6b4[_0x553cf7]&&_0x1ab6b4[_0x553cf7]['finish']&&_0x1ab6b4[_0x553cf7]['finish']['call'](this);
delete _0x48de6f['finish'];

});

}
});
_0x448dda['each'](['toggle','show','hide'],function(_0x4c73c7,_0x416445){
var _0x368e63=_0x448dda['fn'][_0x416445];
_0x448dda['fn'][_0x416445]=function(_0x424ca2,_0x2618f0,_0x1e0f9a){
return null==_0x424ca2||'boolean'==typeof _0x424ca2?_0x368e63['apply'](this,arguments):this['animate'](_0x3832a8(_0x416445,!0x0),_0x424ca2,_0x2618f0,_0x1e0f9a);

};

});
_0x448dda['each']({
'slideDown':_0x3832a8('show'),'slideUp':_0x3832a8('hide'),'slideToggle':_0x3832a8('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x50444f,_0x4e5d6f){
_0x448dda['fn'][_0x50444f]=function(_0x3d689b,_0xb12b81,_0xdc907){
return this['animate'](_0x4e5d6f,_0x3d689b,_0xb12b81,_0xdc907);

};

});
_0x448dda['timers']=[];
_0x448dda['fx']['tick']=function(){
var _0x57d639,_0x551cdb=0x0,_0x5c212d=_0x448dda['timers'];
for(_0xc47755=_0x448dda['now']();
_0x551cdb<_0x5c212d['length'];
_0x551cdb++)_0x57d639=_0x5c212d[_0x551cdb],_0x57d639()||_0x5c212d[_0x551cdb]!==_0x57d639||_0x5c212d['splice'](_0x551cdb--,0x1);
_0x5c212d['length']||_0x448dda['fx']['stop']();
_0xc47755=void 0x0;

};
_0x448dda['fx']['timer']=function(_0x43830e){
_0x448dda['timers']['push'](_0x43830e);
_0x448dda['fx']['start']();

};
_0x448dda['fx']['interval']=0xd;
_0x448dda['fx']['start']=function(){
_0x44f303||(_0x44f303=!0x0,_0x807017());

};
_0x448dda['fx']['stop']=function(){
_0x44f303=null;

};
_0x448dda['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x448dda['fn']['delay']=function(_0x519806,_0x179036){
return _0x519806=_0x448dda['fx']?_0x448dda['fx']['speeds'][_0x519806]||_0x519806:_0x519806,_0x179036=_0x179036||'fx',this['queue'](_0x179036,function(_0x4367a5,_0x3e96f0){
var _0x5e8cc3=_0x5148b6['setTimeout'](_0x4367a5,_0x519806);
_0x3e96f0['stop']=function(){
_0x5148b6['clearTimeout'](_0x5e8cc3);

};

});

};
var _0x3a12db=_0x54030b['createElement']('input'),_0x1ea5ee=_0x54030b['createElement']('select')['appendChild'](_0x54030b['createElement']('option'));
_0x3a12db['type']='checkbox';
_0x2aae6f['checkOn']=''!==_0x3a12db['value'];
_0x2aae6f['optSelected']=_0x1ea5ee['selected'];
_0x3a12db=_0x54030b['createElement']('input');
_0x3a12db['value']='t';
_0x3a12db['type']='radio';
_0x2aae6f['radioValue']='t'===_0x3a12db['value'];
var _0x82a10f,_0x10d2f8=_0x448dda['expr']['attrHandle'];
_0x448dda['fn']['extend']({
'attr':function(_0x499686,_0x10b800){
return _0x58960d(this,_0x448dda['attr'],_0x499686,_0x10b800,0x1<arguments['length']);

},'removeAttr':function(_0x1ae635){
return this['each'](function(){
_0x448dda['removeAttr'](this,_0x1ae635);

});

}
});
_0x448dda['extend']({
'attr':function(_0x1cbd96,_0x3b618f,_0x1b91e5){
var _0x5f174c,_0x1f1bad,_0x529c9b=_0x1cbd96['nodeType'];
if(0x3!==_0x529c9b&&0x8!==_0x529c9b&&0x2!==_0x529c9b)return'undefined'==typeof _0x1cbd96['getAttribute']?_0x448dda['prop'](_0x1cbd96,_0x3b618f,_0x1b91e5):(0x1===_0x529c9b&&_0x448dda['isXMLDoc'](_0x1cbd96)||(_0x1f1bad=_0x448dda['attrHooks'][_0x3b618f['toLowerCase']()]||(_0x448dda['expr']['match']['bool']['test'](_0x3b618f)?_0x82a10f:void 0x0)),void 0x0!==_0x1b91e5?null===_0x1b91e5?void _0x448dda['removeAttr'](_0x1cbd96,_0x3b618f):_0x1f1bad&&'set'in _0x1f1bad&&void 0x0!==(_0x5f174c=_0x1f1bad['set'](_0x1cbd96,_0x1b91e5,_0x3b618f))?_0x5f174c:(_0x1cbd96['setAttribute'](_0x3b618f,_0x1b91e5+''),_0x1b91e5):_0x1f1bad&&'get'in _0x1f1bad&&null!==(_0x5f174c=_0x1f1bad['get'](_0x1cbd96,_0x3b618f))?_0x5f174c:(_0x5f174c=_0x448dda['find']['attr'](_0x1cbd96,_0x3b618f),null==_0x5f174c?void 0x0:_0x5f174c));

},'attrHooks':{
'type':{
'set':function(_0x3c3871,_0x2dda83){
if(!_0x2aae6f['radioValue']&&'radio'===_0x2dda83&&_0x4387c6(_0x3c3871,'input')){
var _0x234e89=_0x3c3871['value'];
return _0x3c3871['setAttribute']('type',_0x2dda83),_0x234e89&&(_0x3c3871['value']=_0x234e89),_0x2dda83;

}
}
}
},'removeAttr':function(_0xe5a816,_0x412c14){
var _0x588629,_0x1a1d49=0x0,_0x26efa4=_0x412c14&&_0x412c14['match'](_0x335e19);
if(_0x26efa4&&0x1===_0xe5a816['nodeType'])for(;
_0x588629=_0x26efa4[_0x1a1d49++];
)_0xe5a816['removeAttribute'](_0x588629);

}
});
_0x82a10f={
'set':function(_0x2fc336,_0x1985ec,_0x438ba3){
return!0x1===_0x1985ec?_0x448dda['removeAttr'](_0x2fc336,_0x438ba3):_0x2fc336['setAttribute'](_0x438ba3,_0x438ba3),_0x438ba3;

}
};
_0x448dda['each'](_0x448dda['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x358505,_0x4af533){
var _0x5efc5f=_0x10d2f8[_0x4af533]||_0x448dda['find']['attr'];
_0x10d2f8[_0x4af533]=function(_0x261dc2,_0x30f54b,_0x5ee994){
var _0x3a36c4,_0x3a2150,_0x47f06a=_0x30f54b['toLowerCase']();
return _0x5ee994||(_0x3a2150=_0x10d2f8[_0x47f06a],_0x10d2f8[_0x47f06a]=_0x3a36c4,_0x3a36c4=null!=_0x5efc5f(_0x261dc2,_0x30f54b,_0x5ee994)?_0x47f06a:null,_0x10d2f8[_0x47f06a]=_0x3a2150),_0x3a36c4;

};

});
var _0x124aa6=/^(?:input|select|textarea|button)$/i,_0x51ae9d=/^(?:a|area)$/i;
_0x448dda['fn']['extend']({
'prop':function(_0x473c7d,_0x331bb6){
return _0x58960d(this,_0x448dda['prop'],_0x473c7d,_0x331bb6,0x1<arguments['length']);

},'removeProp':function(_0x3eaa04){
return this['each'](function(){
delete this[_0x448dda['propFix'][_0x3eaa04]||_0x3eaa04];

});

}
});
_0x448dda['extend']({
'prop':function(_0x3a9f86,_0x257f82,_0x3d9001){
var _0x703680,_0x478b9f,_0x26bd61=_0x3a9f86['nodeType'];
if(0x3!==_0x26bd61&&0x8!==_0x26bd61&&0x2!==_0x26bd61)return 0x1===_0x26bd61&&_0x448dda['isXMLDoc'](_0x3a9f86)||(_0x257f82=_0x448dda['propFix'][_0x257f82]||_0x257f82,_0x478b9f=_0x448dda['propHooks'][_0x257f82]),void 0x0!==_0x3d9001?_0x478b9f&&'set'in _0x478b9f&&void 0x0!==(_0x703680=_0x478b9f['set'](_0x3a9f86,_0x3d9001,_0x257f82))?_0x703680:_0x3a9f86[_0x257f82]=_0x3d9001:_0x478b9f&&'get'in _0x478b9f&&null!==(_0x703680=_0x478b9f['get'](_0x3a9f86,_0x257f82))?_0x703680:_0x3a9f86[_0x257f82];

},'propHooks':{
'tabIndex':{
'get':function(_0x6b6792){
var _0x21c699=_0x448dda['find']['attr'](_0x6b6792,'tabindex');
return _0x21c699?parseInt(_0x21c699,0xa):_0x124aa6['test'](_0x6b6792['nodeName'])||_0x51ae9d['test'](_0x6b6792['nodeName'])&&_0x6b6792['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x2aae6f['optSelected']||(_0x448dda['propHooks']['selected']={
'get':function(_0x129b60){
_0x129b60=_0x129b60['parentNode'];
return _0x129b60&&_0x129b60['parentNode']&&_0x129b60['parentNode']['selectedIndex'],null;

},'set':function(_0x385350){
_0x385350=_0x385350['parentNode'];
_0x385350&&(_0x385350['selectedIndex'],_0x385350['parentNode']&&_0x385350['parentNode']['selectedIndex']);

}
});
_0x448dda['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x448dda['propFix'][this['toLowerCase']()]=this;

});
_0x448dda['fn']['extend']({
'addClass':function(_0x241ea9){
var _0x4c60f7,_0x157f71,_0x5d46f1,_0x3e8b10,_0xd0d95,_0x20bd79,_0x5303ac=0x0;
if(_0x448dda['isFunction'](_0x241ea9))return this['each'](function(_0x4c09d5){
_0x448dda(this)['addClass'](_0x241ea9['call'](this,_0x4c09d5,_0x3ff06e(this)));

});
if('string'==typeof _0x241ea9&&_0x241ea9)for(_0x4c60f7=_0x241ea9['match'](_0x335e19)||[];
_0x157f71=this[_0x5303ac++];
)if(_0x3e8b10=_0x3ff06e(_0x157f71),_0x5d46f1=0x1===_0x157f71['nodeType']&&'\x20'+_0x5c9cfa(_0x3e8b10)+'\x20'){
for(_0x20bd79=0x0;
_0xd0d95=_0x4c60f7[_0x20bd79++];
)0x0>_0x5d46f1['indexOf']('\x20'+_0xd0d95+'\x20')&&(_0x5d46f1+=_0xd0d95+'\x20');
_0x5d46f1=_0x5c9cfa(_0x5d46f1);
_0x3e8b10!==_0x5d46f1&&_0x157f71['setAttribute']('class',_0x5d46f1);

}return this;

},'removeClass':function(_0xea2a52){
var _0x383614,_0x22371a,_0x30a692,_0x4f39d5,_0x2c690d,_0x28bdc8,_0x500b6a=0x0;
if(_0x448dda['isFunction'](_0xea2a52))return this['each'](function(_0xaa33d2){
_0x448dda(this)['removeClass'](_0xea2a52['call'](this,_0xaa33d2,_0x3ff06e(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0xea2a52&&_0xea2a52)for(_0x383614=_0xea2a52['match'](_0x335e19)||[];
_0x22371a=this[_0x500b6a++];
)if(_0x4f39d5=_0x3ff06e(_0x22371a),_0x30a692=0x1===_0x22371a['nodeType']&&'\x20'+_0x5c9cfa(_0x4f39d5)+'\x20'){
for(_0x28bdc8=0x0;
_0x2c690d=_0x383614[_0x28bdc8++];
)for(;
-0x1<_0x30a692['indexOf']('\x20'+_0x2c690d+'\x20');
)_0x30a692=_0x30a692['replace']('\x20'+_0x2c690d+'\x20','\x20');
_0x30a692=_0x5c9cfa(_0x30a692);
_0x4f39d5!==_0x30a692&&_0x22371a['setAttribute']('class',_0x30a692);

}return this;

},'toggleClass':function(_0x56c2c9,_0x73cc0a){
var _0x370668=typeof _0x56c2c9;
return'boolean'==typeof _0x73cc0a&&'string'===_0x370668?_0x73cc0a?this['addClass'](_0x56c2c9):this['removeClass'](_0x56c2c9):_0x448dda['isFunction'](_0x56c2c9)?this['each'](function(_0x5f3124){
_0x448dda(this)['toggleClass'](_0x56c2c9['call'](this,_0x5f3124,_0x3ff06e(this),_0x73cc0a),_0x73cc0a);

}):this['each'](function(){
var _0xebe775,_0x1d1360,_0x3cfb00,_0x5cf1e0;
if('string'===_0x370668){
_0x1d1360=0x0;
_0x3cfb00=_0x448dda(this);
for(_0x5cf1e0=_0x56c2c9['match'](_0x335e19)||[];
_0xebe775=_0x5cf1e0[_0x1d1360++];
)_0x3cfb00['hasClass'](_0xebe775)?_0x3cfb00['removeClass'](_0xebe775):_0x3cfb00['addClass'](_0xebe775);

}else void 0x0!==_0x56c2c9&&'boolean'!==_0x370668||(_0xebe775=_0x3ff06e(this),_0xebe775&&_0x4e661d['set'](this,'__className__',_0xebe775),this['setAttribute']&&this['setAttribute']('class',_0xebe775||!0x1===_0x56c2c9?'':_0x4e661d['get'](this,'__className__')||''));

});

},'hasClass':function(_0x592c11){
var _0x5eba27,_0x371dea=0x0;
for(_0x592c11='\x20'+_0x592c11+'\x20';
_0x5eba27=this[_0x371dea++];
)if(0x1===_0x5eba27['nodeType']&&-0x1<('\x20'+_0x5c9cfa(_0x3ff06e(_0x5eba27))+'\x20')['indexOf'](_0x592c11))return!0x0;
return!0x1;

}
});
var _0x280313=/\r/g;
_0x448dda['fn']['extend']({
'val':function(_0x15c0dc){
var _0x5e92d3,_0x2ff77e,_0xef506f,_0x4abda1=this[0x0];
if(arguments['length'])return _0xef506f=_0x448dda['isFunction'](_0x15c0dc),this['each'](function(_0x2f946c){
var _0x5888bd;
0x1===this['nodeType']&&(_0x5888bd=_0xef506f?_0x15c0dc['call'](this,_0x2f946c,_0x448dda(this)['val']()):_0x15c0dc,null==_0x5888bd?_0x5888bd='':'number'==typeof _0x5888bd?_0x5888bd+='':Array['isArray'](_0x5888bd)&&(_0x5888bd=_0x448dda['map'](_0x5888bd,function(_0x1989d1){
return null==_0x1989d1?'':_0x1989d1+'';

})),_0x5e92d3=_0x448dda['valHooks'][this['type']]||_0x448dda['valHooks'][this['nodeName']['toLowerCase']()],_0x5e92d3&&'set'in _0x5e92d3&&void 0x0!==_0x5e92d3['set'](this,_0x5888bd,'value')||(this['value']=_0x5888bd));

});
if(_0x4abda1)return _0x5e92d3=_0x448dda['valHooks'][_0x4abda1['type']]||_0x448dda['valHooks'][_0x4abda1['nodeName']['toLowerCase']()],_0x5e92d3&&'get'in _0x5e92d3&&void 0x0!==(_0x2ff77e=_0x5e92d3['get'](_0x4abda1,'value'))?_0x2ff77e:(_0x2ff77e=_0x4abda1['value'],'string'==typeof _0x2ff77e?_0x2ff77e['replace'](_0x280313,''):null==_0x2ff77e?'':_0x2ff77e);

}
});
_0x448dda['extend']({
'valHooks':{
'option':{
'get':function(_0x1b3a1a){
var _0x46c69b=_0x448dda['find']['attr'](_0x1b3a1a,'value');
return null!=_0x46c69b?_0x46c69b:_0x5c9cfa(_0x448dda['text'](_0x1b3a1a));

}
},'select':{
'get':function(_0x798166){
var _0x31c369,_0x5e7042,_0x559d5f=_0x798166['options'],_0x19775e=_0x798166['selectedIndex'],_0x12a6ac='select-one'===_0x798166['type'],_0x2b3b57=_0x12a6ac?null:[],_0x35074b=_0x12a6ac?_0x19775e+0x1:_0x559d5f['length'];
for(_0x5e7042=0x0>_0x19775e?_0x35074b:_0x12a6ac?_0x19775e:0x0;
_0x5e7042<_0x35074b;
_0x5e7042++)if(_0x31c369=_0x559d5f[_0x5e7042],(_0x31c369['selected']||_0x5e7042===_0x19775e)&&!_0x31c369['disabled']&&(!_0x31c369['parentNode']['disabled']||!_0x4387c6(_0x31c369['parentNode'],'optgroup'))){
if(_0x798166=_0x448dda(_0x31c369)['val'](),_0x12a6ac)return _0x798166;
_0x2b3b57['push'](_0x798166);

}return _0x2b3b57;

},'set':function(_0x5adbc6,_0x688042){
for(var _0x280c7c,_0x400ad2,_0x895b22=_0x5adbc6['options'],_0x31f66f=_0x448dda['makeArray'](_0x688042),_0x540feb=_0x895b22['length'];
_0x540feb--;
)_0x400ad2=_0x895b22[_0x540feb],(_0x400ad2['selected']=-0x1<_0x448dda['inArray'](_0x448dda['valHooks']['option']['get'](_0x400ad2),_0x31f66f))&&(_0x280c7c=!0x0);
return _0x280c7c||(_0x5adbc6['selectedIndex']=-0x1),_0x31f66f;

}
}
}
});
_0x448dda['each'](['radio','checkbox'],function(){
_0x448dda['valHooks'][this]={
'set':function(_0x278949,_0x5547c3){
if(Array['isArray'](_0x5547c3))return _0x278949['checked']=-0x1<_0x448dda['inArray'](_0x448dda(_0x278949)['val'](),_0x5547c3);

}
};
_0x2aae6f['checkOn']||(_0x448dda['valHooks'][this]['get']=function(_0x7b2cde){
return null===_0x7b2cde['getAttribute']('value')?'on':_0x7b2cde['value'];

});

});
var _0xa4f183=/^(?:focusinfocus|focusoutblur)$/;
_0x448dda['extend'](_0x448dda['event'],{
'trigger':function(_0x3d1345,_0x231105,_0x28b909,_0x504649){
var _0x59ef11,_0x4791a2,_0x1e4078,_0x3e0f06,_0x69a1b,_0x3283b9,_0x523167,_0x25c626=[_0x28b909||_0x54030b],_0x1ff1a8=_0x386818['call'](_0x3d1345,'type')?_0x3d1345['type']:_0x3d1345;
_0x59ef11=_0x386818['call'](_0x3d1345,'namespace')?_0x3d1345['namespace']['split']('.'):[];
if(_0x4791a2=_0x1e4078=_0x28b909=_0x28b909||_0x54030b,0x3!==_0x28b909['nodeType']&&0x8!==_0x28b909['nodeType']&&!_0xa4f183['test'](_0x1ff1a8+_0x448dda['event']['triggered'])&&(-0x1<_0x1ff1a8['indexOf']('.')&&(_0x59ef11=_0x1ff1a8['split']('.'),_0x1ff1a8=_0x59ef11['shift'](),_0x59ef11['sort']()),_0x69a1b=0x0>_0x1ff1a8['indexOf'](':')&&'on'+_0x1ff1a8,_0x3d1345=_0x3d1345[_0x448dda['expando']]?_0x3d1345:new _0x448dda['Event'](_0x1ff1a8,'object'==typeof _0x3d1345&&_0x3d1345),_0x3d1345['isTrigger']=_0x504649?0x2:0x3,_0x3d1345['namespace']=_0x59ef11['join']('.'),_0x3d1345['rnamespace']=_0x3d1345['namespace']?RegExp('(^|\x5c.)'+_0x59ef11['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3d1345['result']=void 0x0,_0x3d1345['target']||(_0x3d1345['target']=_0x28b909),_0x231105=null==_0x231105?[_0x3d1345]:_0x448dda['makeArray'](_0x231105,[_0x3d1345]),_0x523167=_0x448dda['event']['special'][_0x1ff1a8]||{

},_0x504649||!_0x523167['trigger']||!0x1!==_0x523167['trigger']['apply'](_0x28b909,_0x231105))){
if(!_0x504649&&!_0x523167['noBubble']&&!_0x448dda['isWindow'](_0x28b909)){
_0x3e0f06=_0x523167['delegateType']||_0x1ff1a8;
for(_0xa4f183['test'](_0x3e0f06+_0x1ff1a8)||(_0x4791a2=_0x4791a2['parentNode']);
_0x4791a2;
_0x4791a2=_0x4791a2['parentNode'])_0x25c626['push'](_0x4791a2),_0x1e4078=_0x4791a2;
_0x1e4078===(_0x28b909['ownerDocument']||_0x54030b)&&_0x25c626['push'](_0x1e4078['defaultView']||_0x1e4078['parentWindow']||_0x5148b6);

}for(_0x59ef11=0x0;
(_0x4791a2=_0x25c626[_0x59ef11++])&&!_0x3d1345['isPropagationStopped']();
)_0x3d1345['type']=0x1<_0x59ef11?_0x3e0f06:_0x523167['bindType']||_0x1ff1a8,(_0x3283b9=(_0x4e661d['get'](_0x4791a2,'events')||{

})[_0x3d1345['type']]&&_0x4e661d['get'](_0x4791a2,'handle'))&&_0x3283b9['apply'](_0x4791a2,_0x231105),(_0x3283b9=_0x69a1b&&_0x4791a2[_0x69a1b])&&_0x3283b9['apply']&&_0x5225b6(_0x4791a2)&&(_0x3d1345['result']=_0x3283b9['apply'](_0x4791a2,_0x231105),!0x1===_0x3d1345['result']&&_0x3d1345['preventDefault']());
return _0x3d1345['type']=_0x1ff1a8,_0x504649||_0x3d1345['isDefaultPrevented']()||_0x523167['_default']&&!0x1!==_0x523167['_default']['apply'](_0x25c626['pop'](),_0x231105)||!_0x5225b6(_0x28b909)||_0x69a1b&&_0x448dda['isFunction'](_0x28b909[_0x1ff1a8])&&!_0x448dda['isWindow'](_0x28b909)&&(_0x1e4078=_0x28b909[_0x69a1b],_0x1e4078&&(_0x28b909[_0x69a1b]=null),_0x448dda['event']['triggered']=_0x1ff1a8,_0x28b909[_0x1ff1a8](),_0x448dda['event']['triggered']=void 0x0,_0x1e4078&&(_0x28b909[_0x69a1b]=_0x1e4078)),_0x3d1345['result'];

}
},'simulate':function(_0x1574ca,_0x2ab024,_0x21cb96){
_0x1574ca=_0x448dda['extend'](new _0x448dda['Event'](),_0x21cb96,{
'type':_0x1574ca,'isSimulated':!0x0
});
_0x448dda['event']['trigger'](_0x1574ca,null,_0x2ab024);

}
});
_0x448dda['fn']['extend']({
'trigger':function(_0x9dd372,_0x2d6445){
return this['each'](function(){
_0x448dda['event']['trigger'](_0x9dd372,_0x2d6445,this);

});

},'triggerHandler':function(_0x37d515,_0x1de25b){
var _0x15412a=this[0x0];
if(_0x15412a)return _0x448dda['event']['trigger'](_0x37d515,_0x1de25b,_0x15412a,!0x0);

}
});
_0x448dda['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x315c74,_0x947ff9){
_0x448dda['fn'][_0x947ff9]=function(_0x3f73ec,_0x1abf68){
return 0x0<arguments['length']?this['on'](_0x947ff9,null,_0x3f73ec,_0x1abf68):this['trigger'](_0x947ff9);

};

});
_0x448dda['fn']['extend']({
'hover':function(_0x443b88,_0x48c4ab){
return this['mouseenter'](_0x443b88)['mouseleave'](_0x48c4ab||_0x443b88);

}
});
_0x2aae6f['focusin']='onfocusin'in _0x5148b6;
_0x2aae6f['focusin']||_0x448dda['each']({
'focus':'focusin','blur':'focusout'
},function(_0x4ac1d2,_0x5bce65){
var _0x411a68=function(_0x21d792){
_0x448dda['event']['simulate'](_0x5bce65,_0x21d792['target'],_0x448dda['event']['fix'](_0x21d792));

};
_0x448dda['event']['special'][_0x5bce65]={
'setup':function(){
var _0x1f6a7f=this['ownerDocument']||this,_0xd11913=_0x4e661d['access'](_0x1f6a7f,_0x5bce65);
_0xd11913||_0x1f6a7f['addEventListener'](_0x4ac1d2,_0x411a68,!0x0);
_0x4e661d['access'](_0x1f6a7f,_0x5bce65,(_0xd11913||0x0)+0x1);

},'teardown':function(){
var _0x41ca8a=this['ownerDocument']||this,_0x240442=_0x4e661d['access'](_0x41ca8a,_0x5bce65)-0x1;
_0x240442?_0x4e661d['access'](_0x41ca8a,_0x5bce65,_0x240442):(_0x41ca8a['removeEventListener'](_0x4ac1d2,_0x411a68,!0x0),_0x4e661d['remove'](_0x41ca8a,_0x5bce65));

}
};

});
var _0x4d9db0=_0x5148b6['location'],_0xd84236=_0x448dda['now'](),_0x6cc3c8=/\?/;
_0x448dda['parseXML']=function(_0x165418){
var _0x57c1c5;
if(!_0x165418||'string'!=typeof _0x165418)return null;
try{
_0x57c1c5=new _0x5148b6['DOMParser']()['parseFromString'](_0x165418,'text/xml');

}catch(_0x49ab35){
_0x57c1c5=void 0x0;

}return _0x57c1c5&&!_0x57c1c5['getElementsByTagName']('parsererror')['length']||_0x448dda['error']('Invalid\x20XML:\x20'+_0x165418),_0x57c1c5;

};
var _0x179d9d=/\[\]$/,_0x8e5ae6=/\r?\n/g,_0x510b3d=/^(?:submit|button|image|reset|file)$/i,_0x5ea740=/^(?:input|select|textarea|keygen)/i;
_0x448dda['param']=function(_0xcdc109,_0x41b9ca){
var _0x29a43b,_0x50cd29=[],_0x2b69b1=function(_0x3c457c,_0x5bffa6){
var _0x2729bc=_0x448dda['isFunction'](_0x5bffa6)?_0x5bffa6():_0x5bffa6;
_0x50cd29[_0x50cd29['length']]=encodeURIComponent(_0x3c457c)+'='+encodeURIComponent(null==_0x2729bc?'':_0x2729bc);

};
if(Array['isArray'](_0xcdc109)||_0xcdc109['jquery']&&!_0x448dda['isPlainObject'](_0xcdc109))_0x448dda['each'](_0xcdc109,function(){
_0x2b69b1(this['name'],this['value']);

});
else for(_0x29a43b in _0xcdc109)_0x3a0e66(_0x29a43b,_0xcdc109[_0x29a43b],_0x41b9ca,_0x2b69b1);
return _0x50cd29['join']('&');

};
_0x448dda['fn']['extend']({
'serialize':function(){
return _0x448dda['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x3115fd=_0x448dda['prop'](this,'elements');
return _0x3115fd?_0x448dda['makeArray'](_0x3115fd):this;

})['filter'](function(){
var _0x5c329a=this['type'];
return this['name']&&!_0x448dda(this)['is'](':disabled')&&_0x5ea740['test'](this['nodeName'])&&!_0x510b3d['test'](_0x5c329a)&&(this['checked']||!_0x3d22c8['test'](_0x5c329a));

})['map'](function(_0x290381,_0x55b124){
var _0x1f63ff=_0x448dda(this)['val']();
return null==_0x1f63ff?null:Array['isArray'](_0x1f63ff)?_0x448dda['map'](_0x1f63ff,function(_0x3f9d96){
return{
'name':_0x55b124['name'],'value':_0x3f9d96['replace'](_0x8e5ae6,'\x0d\x0a')
};

}):{
'name':_0x55b124['name'],'value':_0x1f63ff['replace'](_0x8e5ae6,'\x0d\x0a')
};

})['get']();

}
});
var _0x120723=/%20/g,_0x541f30=/#.*$/,_0x3878cb=/([?&])_=[^&]*/,_0x12f187=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x254970=/^(?:GET|HEAD)$/,_0x2b0519=/^\/\//,_0x4a21f9={

},_0x345432={

},_0x5177c2='*/'['concat']('*'),_0x49b773=_0x54030b['createElement']('a');
_0x49b773['href']=_0x4d9db0['href'];
_0x448dda['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x4d9db0['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x4d9db0['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x5177c2,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x448dda['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x1880c3,_0x1efd69){
return _0x1efd69?_0x28ea31(_0x28ea31(_0x1880c3,_0x448dda['ajaxSettings']),_0x1efd69):_0x28ea31(_0x448dda['ajaxSettings'],_0x1880c3);

},'ajaxPrefilter':_0x54c6d0(_0x4a21f9),'ajaxTransport':_0x54c6d0(_0x345432),'ajax':function(_0x52f824,_0x16e507){
function _0x512e2a(_0x523417,_0x2e3f94,_0x124e9a,_0x5d6f3b){
var _0x4438cc,_0x5aebc2,_0x15cf65,_0x490f39,_0x3c5880=_0x2e3f94;
if(!_0x42014a){
_0x42014a=!0x0;
_0x313a9f&&_0x5148b6['clearTimeout'](_0x313a9f);
_0x27a816=void 0x0;
_0x4eb3aa=_0x5d6f3b||'';
_0x292618['readyState']=0x0<_0x523417?0x4:0x0;
_0x5d6f3b=0xc8<=_0x523417&&0x12c>_0x523417||0x130===_0x523417;
if(_0x124e9a){
_0x15cf65=_0x3402e1;
for(var _0x5abe8e=_0x292618,_0x3f4dc4,_0x81b05d,_0x493537,_0x41b8e5,_0x4ffe84=_0x15cf65['contents'],_0x19a12c=_0x15cf65['dataTypes'];
'*'===_0x19a12c[0x0];
)_0x19a12c['shift'](),void 0x0===_0x3f4dc4&&(_0x3f4dc4=_0x15cf65['mimeType']||_0x5abe8e['getResponseHeader']('Content-Type'));
if(_0x3f4dc4)for(_0x81b05d in _0x4ffe84)if(_0x4ffe84[_0x81b05d]&&_0x4ffe84[_0x81b05d]['test'](_0x3f4dc4)){
_0x19a12c['unshift'](_0x81b05d);
break;

}if(_0x19a12c[0x0]in _0x124e9a)_0x493537=_0x19a12c[0x0];
else{
for(_0x81b05d in _0x124e9a){
if(!_0x19a12c[0x0]||_0x15cf65['converters'][_0x81b05d+'\x20'+_0x19a12c[0x0]]){
_0x493537=_0x81b05d;
break;

}_0x41b8e5||(_0x41b8e5=_0x81b05d);

}_0x493537=_0x493537||_0x41b8e5;

}_0x15cf65=_0x124e9a=_0x493537?(_0x493537!==_0x19a12c[0x0]&&_0x19a12c['unshift'](_0x493537),_0x124e9a[_0x493537]):void 0x0;

}var _0x1f2b06;
_0xa51bad:{
_0x124e9a=_0x3402e1;
_0x3f4dc4=_0x15cf65;
_0x81b05d=_0x292618;
_0x493537=_0x5d6f3b;
var _0x56a6ae,_0x5babb9,_0x25af83;
_0x15cf65={

};
_0x5abe8e=_0x124e9a['dataTypes']['slice']();
if(_0x5abe8e[0x1])for(_0x56a6ae in _0x124e9a['converters'])_0x15cf65[_0x56a6ae['toLowerCase']()]=_0x124e9a['converters'][_0x56a6ae];
for(_0x41b8e5=_0x5abe8e['shift']();
_0x41b8e5;
)if(_0x124e9a['responseFields'][_0x41b8e5]&&(_0x81b05d[_0x124e9a['responseFields'][_0x41b8e5]]=_0x3f4dc4),!_0x25af83&&_0x493537&&_0x124e9a['dataFilter']&&(_0x3f4dc4=_0x124e9a['dataFilter'](_0x3f4dc4,_0x124e9a['dataType'])),_0x25af83=_0x41b8e5,_0x41b8e5=_0x5abe8e['shift']())if('*'===_0x41b8e5)_0x41b8e5=_0x25af83;
else if('*'!==_0x25af83&&_0x25af83!==_0x41b8e5){
if(_0x56a6ae=_0x15cf65[_0x25af83+'\x20'+_0x41b8e5]||_0x15cf65['*\x20'+_0x41b8e5],!_0x56a6ae)for(_0x1f2b06 in _0x15cf65)if(_0x5babb9=_0x1f2b06['split']('\x20'),_0x5babb9[0x1]===_0x41b8e5&&(_0x56a6ae=_0x15cf65[_0x25af83+'\x20'+_0x5babb9[0x0]]||_0x15cf65['*\x20'+_0x5babb9[0x0]])){
!0x0===_0x56a6ae?_0x56a6ae=_0x15cf65[_0x1f2b06]:!0x0!==_0x15cf65[_0x1f2b06]&&(_0x41b8e5=_0x5babb9[0x0],_0x5abe8e['unshift'](_0x5babb9[0x1]));
break;

}if(!0x0!==_0x56a6ae)if(_0x56a6ae&&_0x124e9a['throws'])_0x3f4dc4=_0x56a6ae(_0x3f4dc4);
else try{
_0x3f4dc4=_0x56a6ae(_0x3f4dc4);

}catch(_0x197c21){
_0x1f2b06={
'state':'parsererror','error':_0x56a6ae?_0x197c21:'No\x20conversion\x20from\x20'+_0x25af83+'\x20to\x20'+_0x41b8e5
};
break _0xa51bad;

}
}_0x1f2b06={
'state':'success','data':_0x3f4dc4
};

}_0x15cf65=_0x1f2b06;
_0x5d6f3b?(_0x3402e1['ifModified']&&(_0x490f39=_0x292618['getResponseHeader']('Last-Modified'),_0x490f39&&(_0x448dda['lastModified'][_0x4a373c]=_0x490f39),_0x490f39=_0x292618['getResponseHeader']('etag'),_0x490f39&&(_0x448dda['etag'][_0x4a373c]=_0x490f39)),0xcc===_0x523417||'HEAD'===_0x3402e1['type']?_0x3c5880='nocontent':0x130===_0x523417?_0x3c5880='notmodified':(_0x3c5880=_0x15cf65['state'],_0x4438cc=_0x15cf65['data'],_0x5aebc2=_0x15cf65['error'],_0x5d6f3b=!_0x5aebc2)):(_0x5aebc2=_0x3c5880,!_0x523417&&_0x3c5880||(_0x3c5880='error',0x0>_0x523417&&(_0x523417=0x0)));
_0x292618['status']=_0x523417;
_0x292618['statusText']=(_0x2e3f94||_0x3c5880)+'';
_0x5d6f3b?_0xf37c97['resolveWith'](_0x89aee6,[_0x4438cc,_0x3c5880,_0x292618]):_0xf37c97['rejectWith'](_0x89aee6,[_0x292618,_0x3c5880,_0x5aebc2]);
_0x292618['statusCode'](_0x5e9450);
_0x5e9450=void 0x0;
_0x23e9e4&&_0x3456b7['trigger'](_0x5d6f3b?'ajaxSuccess':'ajaxError',[_0x292618,_0x3402e1,_0x5d6f3b?_0x4438cc:_0x5aebc2]);
_0x340561['fireWith'](_0x89aee6,[_0x292618,_0x3c5880]);
_0x23e9e4&&(_0x3456b7['trigger']('ajaxComplete',[_0x292618,_0x3402e1]),--_0x448dda['active']||_0x448dda['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x52f824&&(_0x16e507=_0x52f824,_0x52f824=void 0x0);
_0x16e507=_0x16e507||{

};
var _0x27a816,_0x4a373c,_0x4eb3aa,_0x2462c0,_0x313a9f,_0x3631d3,_0x42014a,_0x23e9e4,_0x2f69d5,_0x3c080e,_0x3402e1=_0x448dda['ajaxSetup']({

},_0x16e507),_0x89aee6=_0x3402e1['context']||_0x3402e1,_0x3456b7=_0x3402e1['context']&&(_0x89aee6['nodeType']||_0x89aee6['jquery'])?_0x448dda(_0x89aee6):_0x448dda['event'],_0xf37c97=_0x448dda['Deferred'](),_0x340561=_0x448dda['Callbacks']('once\x20memory'),_0x5e9450=_0x3402e1['statusCode']||{

},_0x10ed8b={

},_0x42b0a3={

},_0x2a0925='canceled',_0x292618={
'readyState':0x0,'getResponseHeader':function(_0x3cbac3){
var _0x14451e;
if(_0x42014a){
if(!_0x2462c0)for(_0x2462c0={

};
_0x14451e=_0x12f187['exec'](_0x4eb3aa);
)_0x2462c0[_0x14451e[0x1]['toLowerCase']()]=_0x14451e[0x2];
_0x14451e=_0x2462c0[_0x3cbac3['toLowerCase']()];

}return null==_0x14451e?null:_0x14451e;

},'getAllResponseHeaders':function(){
return _0x42014a?_0x4eb3aa:null;

},'setRequestHeader':function(_0x1eba45,_0x337a14){
return null==_0x42014a&&(_0x1eba45=_0x42b0a3[_0x1eba45['toLowerCase']()]=_0x42b0a3[_0x1eba45['toLowerCase']()]||_0x1eba45,_0x10ed8b[_0x1eba45]=_0x337a14),this;

},'overrideMimeType':function(_0x1b0e9b){
return null==_0x42014a&&(_0x3402e1['mimeType']=_0x1b0e9b),this;

},'statusCode':function(_0x2398af){
var _0x1bdc17;
if(_0x2398af)if(_0x42014a)_0x292618['always'](_0x2398af[_0x292618['status']]);
else for(_0x1bdc17 in _0x2398af)_0x5e9450[_0x1bdc17]=[_0x5e9450[_0x1bdc17],_0x2398af[_0x1bdc17]];
return this;

},'abort':function(_0x3801cc){
_0x3801cc=_0x3801cc||_0x2a0925;
return _0x27a816&&_0x27a816['abort'](_0x3801cc),_0x512e2a(0x0,_0x3801cc),this;

}
};
if(_0xf37c97['promise'](_0x292618),_0x3402e1['url']=((_0x52f824||_0x3402e1['url']||_0x4d9db0['href'])+'')['replace'](_0x2b0519,_0x4d9db0['protocol']+'//'),_0x3402e1['type']=_0x16e507['method']||_0x16e507['type']||_0x3402e1['method']||_0x3402e1['type'],_0x3402e1['dataTypes']=(_0x3402e1['dataType']||'*')['toLowerCase']()['match'](_0x335e19)||[''],null==_0x3402e1['crossDomain']){
_0x3631d3=_0x54030b['createElement']('a');
try{
_0x3631d3['href']=_0x3402e1['url'],_0x3631d3['href']=_0x3631d3['href'],_0x3402e1['crossDomain']=_0x49b773['protocol']+'//'+_0x49b773['host']!=_0x3631d3['protocol']+'//'+_0x3631d3['host'];

}catch(_0x536049){
_0x3402e1['crossDomain']=!0x0;

}
}if(_0x3402e1['data']&&_0x3402e1['processData']&&'string'!=typeof _0x3402e1['data']&&(_0x3402e1['data']=_0x448dda['param'](_0x3402e1['data'],_0x3402e1['traditional'])),_0x5bbc38(_0x4a21f9,_0x3402e1,_0x16e507,_0x292618),_0x42014a)return _0x292618;
(_0x23e9e4=_0x448dda['event']&&_0x3402e1['global'])&&0x0===_0x448dda['active']++&&_0x448dda['event']['trigger']('ajaxStart');
_0x3402e1['type']=_0x3402e1['type']['toUpperCase']();
_0x3402e1['hasContent']=!_0x254970['test'](_0x3402e1['type']);
_0x4a373c=_0x3402e1['url']['replace'](_0x541f30,'');
_0x3402e1['hasContent']?_0x3402e1['data']&&_0x3402e1['processData']&&0x0===(_0x3402e1['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x3402e1['data']=_0x3402e1['data']['replace'](_0x120723,'+')):(_0x3c080e=_0x3402e1['url']['slice'](_0x4a373c['length']),_0x3402e1['data']&&(_0x4a373c+=(_0x6cc3c8['test'](_0x4a373c)?'&':'?')+_0x3402e1['data'],delete _0x3402e1['data']),!0x1===_0x3402e1['cache']&&(_0x4a373c=_0x4a373c['replace'](_0x3878cb,'$1'),_0x3c080e=(_0x6cc3c8['test'](_0x4a373c)?'&':'?')+'_='+_0xd84236++ +_0x3c080e),_0x3402e1['url']=_0x4a373c+_0x3c080e);
_0x3402e1['ifModified']&&(_0x448dda['lastModified'][_0x4a373c]&&_0x292618['setRequestHeader']('If-Modified-Since',_0x448dda['lastModified'][_0x4a373c]),_0x448dda['etag'][_0x4a373c]&&_0x292618['setRequestHeader']('If-None-Match',_0x448dda['etag'][_0x4a373c]));
(_0x3402e1['data']&&_0x3402e1['hasContent']&&!0x1!==_0x3402e1['contentType']||_0x16e507['contentType'])&&_0x292618['setRequestHeader']('Content-Type',_0x3402e1['contentType']);
_0x292618['setRequestHeader']('Accept',_0x3402e1['dataTypes'][0x0]&&_0x3402e1['accepts'][_0x3402e1['dataTypes'][0x0]]?_0x3402e1['accepts'][_0x3402e1['dataTypes'][0x0]]+('*'!==_0x3402e1['dataTypes'][0x0]?',\x20'+_0x5177c2+';
\x20q=0.01':''):_0x3402e1['accepts']['*']);
for(_0x2f69d5 in _0x3402e1['headers'])_0x292618['setRequestHeader'](_0x2f69d5,_0x3402e1['headers'][_0x2f69d5]);
if(_0x3402e1['beforeSend']&&(!0x1===_0x3402e1['beforeSend']['call'](_0x89aee6,_0x292618,_0x3402e1)||_0x42014a))return _0x292618['abort']();
if(_0x2a0925='abort',_0x340561['add'](_0x3402e1['complete']),_0x292618['done'](_0x3402e1['success']),_0x292618['fail'](_0x3402e1['error']),_0x27a816=_0x5bbc38(_0x345432,_0x3402e1,_0x16e507,_0x292618)){
if(_0x292618['readyState']=0x1,_0x23e9e4&&_0x3456b7['trigger']('ajaxSend',[_0x292618,_0x3402e1]),_0x42014a)return _0x292618;
_0x3402e1['async']&&0x0<_0x3402e1['timeout']&&(_0x313a9f=_0x5148b6['setTimeout'](function(){
_0x292618['abort']('timeout');

},_0x3402e1['timeout']));
try{
_0x42014a=!0x1,_0x27a816['send'](_0x10ed8b,_0x512e2a);

}catch(_0x5bcb14){
if(_0x42014a)throw _0x5bcb14;
_0x512e2a(-0x1,_0x5bcb14);

}
}else _0x512e2a(-0x1,'No\x20Transport');
return _0x292618;

},'getJSON':function(_0x332ba7,_0x3fa3af,_0x2f1038){
return _0x448dda['get'](_0x332ba7,_0x3fa3af,_0x2f1038,'json');

},'getScript':function(_0xc21cde,_0x509a16){
return _0x448dda['get'](_0xc21cde,void 0x0,_0x509a16,'script');

}
});
_0x448dda['each'](['get','post'],function(_0x28bafa,_0x86d472){
_0x448dda[_0x86d472]=function(_0x1beac5,_0x1a2410,_0x2ce6a3,_0x52ca7d){
return _0x448dda['isFunction'](_0x1a2410)&&(_0x52ca7d=_0x52ca7d||_0x2ce6a3,_0x2ce6a3=_0x1a2410,_0x1a2410=void 0x0),_0x448dda['ajax'](_0x448dda['extend']({
'url':_0x1beac5,'type':_0x86d472,'dataType':_0x52ca7d,'data':_0x1a2410,'success':_0x2ce6a3
},_0x448dda['isPlainObject'](_0x1beac5)&&_0x1beac5));

};

});
_0x448dda['_evalUrl']=function(_0x1477e2){
return _0x448dda['ajax']({
'url':_0x1477e2,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x448dda['fn']['extend']({
'wrapAll':function(_0x4b5480){
var _0x27cdf9;
return this[0x0]&&(_0x448dda['isFunction'](_0x4b5480)&&(_0x4b5480=_0x4b5480['call'](this[0x0])),_0x27cdf9=_0x448dda(_0x4b5480,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x27cdf9['insertBefore'](this[0x0]),_0x27cdf9['map'](function(){
for(var _0x4e49e6=this;
_0x4e49e6['firstElementChild'];
)_0x4e49e6=_0x4e49e6['firstElementChild'];
return _0x4e49e6;

})['append'](this)),this;

},'wrapInner':function(_0x1b74c9){
return _0x448dda['isFunction'](_0x1b74c9)?this['each'](function(_0x552687){
_0x448dda(this)['wrapInner'](_0x1b74c9['call'](this,_0x552687));

}):this['each'](function(){
var _0x21bebe=_0x448dda(this),_0x6788e4=_0x21bebe['contents']();
_0x6788e4['length']?_0x6788e4['wrapAll'](_0x1b74c9):_0x21bebe['append'](_0x1b74c9);

});

},'wrap':function(_0x292cc5){
var _0x29e1c9=_0x448dda['isFunction'](_0x292cc5);
return this['each'](function(_0x31dfeb){
_0x448dda(this)['wrapAll'](_0x29e1c9?_0x292cc5['call'](this,_0x31dfeb):_0x292cc5);

});

},'unwrap':function(_0x2a09c2){
return this['parent'](_0x2a09c2)['not']('body')['each'](function(){
_0x448dda(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x448dda['expr']['pseudos']['hidden']=function(_0x3611b2){
return!_0x448dda['expr']['pseudos']['visible'](_0x3611b2);

};
_0x448dda['expr']['pseudos']['visible']=function(_0x2d5099){
return!(!_0x2d5099['offsetWidth']&&!_0x2d5099['offsetHeight']&&!_0x2d5099['getClientRects']()['length']);

};
_0x448dda['ajaxSettings']['xhr']=function(){
try{
return new _0x5148b6['XMLHttpRequest']();

}catch(_0x39e5bd){

}
};
var _0x5dbf75={
'0':0xc8,1223:0xcc
},_0x158c3b=_0x448dda['ajaxSettings']['xhr']();
_0x2aae6f['cors']=!!_0x158c3b&&'withCredentials'in _0x158c3b;
_0x2aae6f['ajax']=_0x158c3b=!!_0x158c3b;
_0x448dda['ajaxTransport'](function(_0x9e710d){
var _0x4be16f,_0x260d26;
if(_0x2aae6f['cors']||_0x158c3b&&!_0x9e710d['crossDomain'])return{
'send':function(_0x190a20,_0x51df8e){
var _0x541e49,_0x5d0eb4=_0x9e710d['xhr']();
if(_0x5d0eb4['open'](_0x9e710d['type'],_0x9e710d['url'],_0x9e710d['async'],_0x9e710d['username'],_0x9e710d['password']),_0x9e710d['xhrFields'])for(_0x541e49 in _0x9e710d['xhrFields'])_0x5d0eb4[_0x541e49]=_0x9e710d['xhrFields'][_0x541e49];
_0x9e710d['mimeType']&&_0x5d0eb4['overrideMimeType']&&_0x5d0eb4['overrideMimeType'](_0x9e710d['mimeType']);
_0x9e710d['crossDomain']||_0x190a20['X-Requested-With']||(_0x190a20['X-Requested-With']='XMLHttpRequest');
for(_0x541e49 in _0x190a20)_0x5d0eb4['setRequestHeader'](_0x541e49,_0x190a20[_0x541e49]);
_0x4be16f=function(_0x38af34){
return function(){
_0x4be16f&&(_0x4be16f=_0x260d26=_0x5d0eb4['onload']=_0x5d0eb4['onerror']=_0x5d0eb4['onabort']=_0x5d0eb4['onreadystatechange']=null,'abort'===_0x38af34?_0x5d0eb4['abort']():'error'===_0x38af34?'number'!=typeof _0x5d0eb4['status']?_0x51df8e(0x0,'error'):_0x51df8e(_0x5d0eb4['status'],_0x5d0eb4['statusText']):_0x51df8e(_0x5dbf75[_0x5d0eb4['status']]||_0x5d0eb4['status'],_0x5d0eb4['statusText'],'text'!==(_0x5d0eb4['responseType']||'text')||'string'!=typeof _0x5d0eb4['responseText']?{
'binary':_0x5d0eb4['response']
}:{
'text':_0x5d0eb4['responseText']
},_0x5d0eb4['getAllResponseHeaders']()));

};

};
_0x5d0eb4['onload']=_0x4be16f();
_0x260d26=_0x5d0eb4['onerror']=_0x4be16f('error');
void 0x0!==_0x5d0eb4['onabort']?_0x5d0eb4['onabort']=_0x260d26:_0x5d0eb4['onreadystatechange']=function(){
0x4===_0x5d0eb4['readyState']&&_0x5148b6['setTimeout'](function(){
_0x4be16f&&_0x260d26();

});

};
_0x4be16f=_0x4be16f('abort');
try{
_0x5d0eb4['send'](_0x9e710d['hasContent']&&_0x9e710d['data']||null);

}catch(_0x117e0f){
if(_0x4be16f)throw _0x117e0f;

}
},'abort':function(){
_0x4be16f&&_0x4be16f();

}
};

});
_0x448dda['ajaxPrefilter'](function(_0x25ff6a){
_0x25ff6a['crossDomain']&&(_0x25ff6a['contents']['script']=!0x1);

});
_0x448dda['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x3cb386){
return _0x448dda['globalEval'](_0x3cb386),_0x3cb386;

}
}
});
_0x448dda['ajaxPrefilter']('script',function(_0x3bf83b){
void 0x0===_0x3bf83b['cache']&&(_0x3bf83b['cache']=!0x1);
_0x3bf83b['crossDomain']&&(_0x3bf83b['type']='GET');

});
_0x448dda['ajaxTransport']('script',function(_0x17cfaa){
if(_0x17cfaa['crossDomain']){
var _0x38e8e8,_0x375255;
return{
'send':function(_0x49af95,_0x30503e){
_0x38e8e8=_0x448dda('<script>')['prop']({
'charset':_0x17cfaa['scriptCharset'],'src':_0x17cfaa['url']
})['on']('load\x20error',_0x375255=function(_0x4773fd){
_0x38e8e8['remove']();
_0x375255=null;
_0x4773fd&&_0x30503e('error'===_0x4773fd['type']?0x194:0xc8,_0x4773fd['type']);

});
_0x54030b['head']['appendChild'](_0x38e8e8[0x0]);

},'abort':function(){
_0x375255&&_0x375255();

}
};

}
});
var _0x226498=[],_0x19793f=/(=)\?(?=&|$)|\?\?/;
_0x448dda['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x39ee4b=_0x226498['pop']()||_0x448dda['expando']+'_'+_0xd84236++;
return this[_0x39ee4b]=!0x0,_0x39ee4b;

}
});
_0x448dda['ajaxPrefilter']('json\x20jsonp',function(_0x521d4f,_0x27a1c9,_0x2f6b44){
var _0xdfefc3,_0x2e6bab,_0x3ca14a,_0x2b10b1=!0x1!==_0x521d4f['jsonp']&&(_0x19793f['test'](_0x521d4f['url'])?'url':'string'==typeof _0x521d4f['data']&&0x0===(_0x521d4f['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x19793f['test'](_0x521d4f['data'])&&'data');
if(_0x2b10b1||'jsonp'===_0x521d4f['dataTypes'][0x0])return _0xdfefc3=_0x521d4f['jsonpCallback']=_0x448dda['isFunction'](_0x521d4f['jsonpCallback'])?_0x521d4f['jsonpCallback']():_0x521d4f['jsonpCallback'],_0x2b10b1?_0x521d4f[_0x2b10b1]=_0x521d4f[_0x2b10b1]['replace'](_0x19793f,'$1'+_0xdfefc3):!0x1!==_0x521d4f['jsonp']&&(_0x521d4f['url']+=(_0x6cc3c8['test'](_0x521d4f['url'])?'&':'?')+_0x521d4f['jsonp']+'='+_0xdfefc3),_0x521d4f['converters']['script\x20json']=function(){
return _0x3ca14a||_0x448dda['error'](_0xdfefc3+'\x20was\x20not\x20called'),_0x3ca14a[0x0];

},_0x521d4f['dataTypes'][0x0]='json',_0x2e6bab=_0x5148b6[_0xdfefc3],_0x5148b6[_0xdfefc3]=function(){
_0x3ca14a=arguments;

},_0x2f6b44['always'](function(){
void 0x0===_0x2e6bab?_0x448dda(_0x5148b6)['removeProp'](_0xdfefc3):_0x5148b6[_0xdfefc3]=_0x2e6bab;
_0x521d4f[_0xdfefc3]&&(_0x521d4f['jsonpCallback']=_0x27a1c9['jsonpCallback'],_0x226498['push'](_0xdfefc3));
_0x3ca14a&&_0x448dda['isFunction'](_0x2e6bab)&&_0x2e6bab(_0x3ca14a[0x0]);
_0x3ca14a=_0x2e6bab=void 0x0;

}),'script';

});
var _0x319192=_0x2aae6f,_0x3f0b73,_0x3e6334=_0x54030b['implementation']['createHTMLDocument']('')['body'];
_0x3f0b73=(_0x3e6334['innerHTML']='<form></form><form></form>',0x2===_0x3e6334['childNodes']['length']);
_0x319192['createHTMLDocument']=_0x3f0b73;
_0x448dda['parseHTML']=function(_0x4eff30,_0x5d656e,_0x43a44e){
if('string'!=typeof _0x4eff30)return[];
'boolean'==typeof _0x5d656e&&(_0x43a44e=_0x5d656e,_0x5d656e=!0x1);
var _0x3c93e3,_0x319d51,_0x3a8b77;
return _0x5d656e||(_0x2aae6f['createHTMLDocument']?(_0x5d656e=_0x54030b['implementation']['createHTMLDocument'](''),_0x3c93e3=_0x5d656e['createElement']('base'),_0x3c93e3['href']=_0x54030b['location']['href'],_0x5d656e['head']['appendChild'](_0x3c93e3)):_0x5d656e=_0x54030b),_0x319d51=_0x101e4a['exec'](_0x4eff30),_0x3a8b77=!_0x43a44e&&[],_0x319d51?[_0x5d656e['createElement'](_0x319d51[0x1])]:(_0x319d51=_0x35d028([_0x4eff30],_0x5d656e,_0x3a8b77),_0x3a8b77&&_0x3a8b77['length']&&_0x448dda(_0x3a8b77)['remove'](),_0x448dda['merge']([],_0x319d51['childNodes']));

};
_0x448dda['fn']['load']=function(_0x3943be,_0x29e290,_0x5e49e1){
var _0x2a5ec8,_0x223244,_0x4170ea,_0x11108f=this,_0x455e76=_0x3943be['indexOf']('\x20');
return-0x1<_0x455e76&&(_0x2a5ec8=_0x5c9cfa(_0x3943be['slice'](_0x455e76)),_0x3943be=_0x3943be['slice'](0x0,_0x455e76)),_0x448dda['isFunction'](_0x29e290)?(_0x5e49e1=_0x29e290,_0x29e290=void 0x0):_0x29e290&&'object'==typeof _0x29e290&&(_0x223244='POST'),0x0<_0x11108f['length']&&_0x448dda['ajax']({
'url':_0x3943be,'type':_0x223244||'GET','dataType':'html','data':_0x29e290
})['done'](function(_0x1f2d7a){
_0x4170ea=arguments;
_0x11108f['html'](_0x2a5ec8?_0x448dda('<div>')['append'](_0x448dda['parseHTML'](_0x1f2d7a))['find'](_0x2a5ec8):_0x1f2d7a);

})['always'](_0x5e49e1&&function(_0x285df1,_0x55f651){
_0x11108f['each'](function(){
_0x5e49e1['apply'](this,_0x4170ea||[_0x285df1['responseText'],_0x55f651,_0x285df1]);

});

}),this;

};
_0x448dda['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x4845b0,_0x10c7f9){
_0x448dda['fn'][_0x10c7f9]=function(_0x2557ad){
return this['on'](_0x10c7f9,_0x2557ad);

};

});
_0x448dda['expr']['pseudos']['animated']=function(_0x3cc0c3){
return _0x448dda['grep'](_0x448dda['timers'],function(_0x5c780a){
return _0x3cc0c3===_0x5c780a['elem'];

})['length'];

};
_0x448dda['offset']={
'setOffset':function(_0x231f29,_0x343020,_0x1b66ad){
var _0x2e13a1,_0x4918ef,_0x2ee5ce,_0x48e3d7,_0x28dd05,_0x3caef,_0x4fa051=_0x448dda['css'](_0x231f29,'position'),_0x3c3c4b=_0x448dda(_0x231f29),_0x2774ca={

};
'static'===_0x4fa051&&(_0x231f29['style']['position']='relative');
_0x28dd05=_0x3c3c4b['offset']();
_0x2ee5ce=_0x448dda['css'](_0x231f29,'top');
_0x3caef=_0x448dda['css'](_0x231f29,'left');
('absolute'===_0x4fa051||'fixed'===_0x4fa051)&&-0x1<(_0x2ee5ce+_0x3caef)['indexOf']('auto')?(_0x2e13a1=_0x3c3c4b['position'](),_0x48e3d7=_0x2e13a1['top'],_0x4918ef=_0x2e13a1['left']):(_0x48e3d7=parseFloat(_0x2ee5ce)||0x0,_0x4918ef=parseFloat(_0x3caef)||0x0);
_0x448dda['isFunction'](_0x343020)&&(_0x343020=_0x343020['call'](_0x231f29,_0x1b66ad,_0x448dda['extend']({

},_0x28dd05)));
null!=_0x343020['top']&&(_0x2774ca['top']=_0x343020['top']-_0x28dd05['top']+_0x48e3d7);
null!=_0x343020['left']&&(_0x2774ca['left']=_0x343020['left']-_0x28dd05['left']+_0x4918ef);
'using'in _0x343020?_0x343020['using']['call'](_0x231f29,_0x2774ca):_0x3c3c4b['css'](_0x2774ca);

}
};
_0x448dda['fn']['extend']({
'offset':function(_0x4c16d2){
if(arguments['length'])return void 0x0===_0x4c16d2?this:this['each'](function(_0x4b2e68){
_0x448dda['offset']['setOffset'](this,_0x4c16d2,_0x4b2e68);

});
var _0x3457ad,_0x1cc516,_0x41d81d,_0x1467ae,_0x4966ca=this[0x0];
if(_0x4966ca)return _0x4966ca['getClientRects']()['length']?(_0x41d81d=_0x4966ca['getBoundingClientRect'](),_0x3457ad=_0x4966ca['ownerDocument'],_0x1cc516=_0x3457ad['documentElement'],_0x1467ae=_0x3457ad['defaultView'],{
'top':_0x41d81d['top']+_0x1467ae['pageYOffset']-_0x1cc516['clientTop'],'left':_0x41d81d['left']+_0x1467ae['pageXOffset']-_0x1cc516['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x3a8c9e,_0x135b4d,_0x373468=this[0x0],_0x596c32={
'top':0x0,'left':0x0
};
return'fixed'===_0x448dda['css'](_0x373468,'position')?_0x135b4d=_0x373468['getBoundingClientRect']():(_0x3a8c9e=this['offsetParent'](),_0x135b4d=this['offset'](),_0x4387c6(_0x3a8c9e[0x0],'html')||(_0x596c32=_0x3a8c9e['offset']()),_0x596c32={
'top':_0x596c32['top']+_0x448dda['css'](_0x3a8c9e[0x0],'borderTopWidth',!0x0),'left':_0x596c32['left']+_0x448dda['css'](_0x3a8c9e[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x135b4d['top']-_0x596c32['top']-_0x448dda['css'](_0x373468,'marginTop',!0x0),'left':_0x135b4d['left']-_0x596c32['left']-_0x448dda['css'](_0x373468,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x28c150=this['offsetParent'];
_0x28c150&&'static'===_0x448dda['css'](_0x28c150,'position');
)_0x28c150=_0x28c150['offsetParent'];
return _0x28c150||_0x2db9b2;

});

}
});
_0x448dda['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x1eadda,_0x2b1c5d){
var _0x3caa42='pageYOffset'===_0x2b1c5d;
_0x448dda['fn'][_0x1eadda]=function(_0x46e20a){
return _0x58960d(this,function(_0x2a77b9,_0x2c49df,_0x33e6e6){
var _0x8725b3;
return _0x448dda['isWindow'](_0x2a77b9)?_0x8725b3=_0x2a77b9:0x9===_0x2a77b9['nodeType']&&(_0x8725b3=_0x2a77b9['defaultView']),void 0x0===_0x33e6e6?_0x8725b3?_0x8725b3[_0x2b1c5d]:_0x2a77b9[_0x2c49df]:void(_0x8725b3?_0x8725b3['scrollTo'](_0x3caa42?_0x8725b3['pageXOffset']:_0x33e6e6,_0x3caa42?_0x33e6e6:_0x8725b3['pageYOffset']):_0x2a77b9[_0x2c49df]=_0x33e6e6);

},_0x1eadda,_0x46e20a,arguments['length']);

};

});
_0x448dda['each'](['top','left'],function(_0x13b1de,_0x49095d){
_0x448dda['cssHooks'][_0x49095d]=_0x18aa22(_0x2aae6f['pixelPosition'],function(_0x4c61d5,_0x5c67b5){
if(_0x5c67b5)return _0x5c67b5=_0x12daa6(_0x4c61d5,_0x49095d),_0x522f4c['test'](_0x5c67b5)?_0x448dda(_0x4c61d5)['position']()[_0x49095d]+'px':_0x5c67b5;

});

});
_0x448dda['each']({
'Height':'height','Width':'width'
},function(_0x317915,_0x42a4ad){
_0x448dda['each']({
'padding':'inner'+_0x317915,'content':_0x42a4ad,'':'outer'+_0x317915
},function(_0x2a849a,_0x1db6ab){
_0x448dda['fn'][_0x1db6ab]=function(_0x3f0427,_0x535f5){
var _0x162850=arguments['length']&&(_0x2a849a||'boolean'!=typeof _0x3f0427),_0x4ffa93=_0x2a849a||(!0x0===_0x3f0427||!0x0===_0x535f5?'margin':'border');
return _0x58960d(this,function(_0x237374,_0xb64431,_0x247b7e){
var _0x5105d8;
return _0x448dda['isWindow'](_0x237374)?0x0===_0x1db6ab['indexOf']('outer')?_0x237374['inner'+_0x317915]:_0x237374['document']['documentElement']['client'+_0x317915]:0x9===_0x237374['nodeType']?(_0x5105d8=_0x237374['documentElement'],Math['max'](_0x237374['body']['scroll'+_0x317915],_0x5105d8['scroll'+_0x317915],_0x237374['body']['offset'+_0x317915],_0x5105d8['offset'+_0x317915],_0x5105d8['client'+_0x317915])):void 0x0===_0x247b7e?_0x448dda['css'](_0x237374,_0xb64431,_0x4ffa93):_0x448dda['style'](_0x237374,_0xb64431,_0x247b7e,_0x4ffa93);

},_0x42a4ad,_0x162850?_0x3f0427:void 0x0,_0x162850);

};

});

});
_0x448dda['fn']['extend']({
'bind':function(_0x29d656,_0x46a61f,_0x3c0bed){
return this['on'](_0x29d656,null,_0x46a61f,_0x3c0bed);

},'unbind':function(_0x3ce773,_0x50f7a9){
return this['off'](_0x3ce773,null,_0x50f7a9);

},'delegate':function(_0x328b06,_0x1e9ca0,_0xca165e,_0x515c90){
return this['on'](_0x1e9ca0,_0x328b06,_0xca165e,_0x515c90);

},'undelegate':function(_0x7d36fd,_0x120a02,_0xe37bf3){
return 0x1===arguments['length']?this['off'](_0x7d36fd,'**'):this['off'](_0x120a02,_0x7d36fd||'**',_0xe37bf3);

}
});
_0x448dda['holdReady']=function(_0x391bfa){
_0x391bfa?_0x448dda['readyWait']++:_0x448dda['ready'](!0x0);

};
_0x448dda['isArray']=Array['isArray'];
_0x448dda['parseJSON']=JSON['parse'];
_0x448dda['nodeName']=_0x4387c6;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x448dda;

});
var _0x3b2a91=_0x5148b6['jQuery'],_0x59d6a0=_0x5148b6['$'];
return _0x448dda['noConflict']=function(_0x3d13ff){
return _0x5148b6['$']===_0x448dda&&(_0x5148b6['$']=_0x59d6a0),_0x3d13ff&&_0x5148b6['jQuery']===_0x448dda&&(_0x5148b6['jQuery']=_0x3b2a91),_0x448dda;

},_0x203410||(_0x5148b6['jQuery']=_0x5148b6['$']=_0x448dda),_0x448dda;

});
function getInternetExplorerVersion(){
var _0x309d43=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x309d43=parseFloat(RegExp['$1']));
return _0x309d43;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x4c5a37){
for(var _0x5781c1=window['location']['search']['substring'](0x1)['split']('&'),_0x3d2f3c=0x0;
_0x3d2f3c<_0x5781c1['length'];
_0x3d2f3c++){
var _0x123d12=_0x5781c1[_0x3d2f3c]['split']('=');
if(decodeURIComponent(_0x123d12[0x0])==_0x4c5a37)return decodeURIComponent(_0x123d12[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x488150,_0x5adb87){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x5adb87||null;
this['settings']={

};
for(var _0x13c30d in this['defaults'])this['settings'][_0x13c30d]=this['defaults'][_0x13c30d];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x488150))for(var _0x308ade in _0x488150)this['settings'][_0x308ade]=_0x488150[_0x308ade];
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
var _0x230fa7=this,_0x3a854e=this['settings'],_0x33dbc3={

},_0x4d2dfa;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x33dbc3=jukebox['Manager']['features']);
if(!0x0===_0x33dbc3['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x953587=function(_0x29b95e){
_0x230fa7['__addToManager'](_0x29b95e);

};
this['context']['addEventListener']('canplaythrough',_0x953587,!0x0);
window['setTimeout'](function(){
_0x230fa7['context']['removeEventListener']('canplaythrough',_0x953587,!0x0);
_0x953587('timeout');

},_0x3a854e['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x4d2dfa in this['HTML5API'])this[_0x4d2dfa]=this['HTML5API'][_0x4d2dfa];
0x1<_0x33dbc3['channels']?!0x0===_0x3a854e['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x3a854e['spritemap'][_0x3a854e['autoplay']]&&this['play'](_0x3a854e['autoplay']):0x1===_0x33dbc3['channels']&&void 0x0!==_0x3a854e['spritemap'][_0x3a854e['autoplay']]&&(this['backgroundMusic']=_0x3a854e['spritemap'][_0x3a854e['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x3a854e['autoplay']));
0x1==_0x33dbc3['channels']&&!0x0!==_0x3a854e['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x230fa7['isPlaying']&&(_0x230fa7['pause'](),_0x230fa7['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x230fa7['__wasAutoPaused']&&(_0x230fa7['resume'](),delete _0x230fa7['_wasAutoPaused']);

}));

}else if(!0x0===_0x33dbc3['flashaudio']){
for(_0x4d2dfa in this['FLASHAPI'])this[_0x4d2dfa]=this['FLASHAPI'][_0x4d2dfa];
_0x33dbc3=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x3a854e['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x33dbc3);
!0x0===_0x3a854e['autoplay']?this['play'](0x0):_0x3a854e['spritemap'][_0x3a854e['autoplay']]&&this['play'](_0x3a854e['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x21daf2){
var _0x426676,_0x9bfb68=this['settings']['flashMediaElement'],_0x118f03,_0x561b31={
'flashvars':_0x21daf2['join']('&'),'quality':'high','bgcolor':'#FFFFFF','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x426676=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x426676);
var _0x671eed=document['createElement']('object');
_0x671eed['id']='jukebox-flashstream-'+this['id'];
_0x671eed['setAttribute']('type','application/x-shockwave-flash');
_0x671eed['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x671eed['setAttribute']('width','0');
_0x671eed['setAttribute']('height','0');
_0x561b31['movie']=_0x9bfb68+'?x='+(Date['now']?Date['now']():+new Date());
_0x561b31['flashvars']=_0x21daf2['join']('&amp;
');
for(_0x118f03 in _0x561b31)_0x21daf2=document['createElement']('param'),_0x21daf2['setAttribute']('name',_0x118f03),_0x21daf2['setAttribute']('value',_0x561b31[_0x118f03]),_0x671eed['appendChild'](_0x21daf2);
_0x426676['outerHTML']=_0x671eed['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x426676=document['createElement']('embed');
_0x426676['id']='jukebox-flashstream-'+this['id'];
_0x426676['setAttribute']('type','application/x-shockwave-flash');
_0x426676['setAttribute']('width','100');
_0x426676['setAttribute']('height','100');
_0x561b31['play']=!0x1;
_0x561b31['loop']=!0x1;
_0x561b31['src']=_0x9bfb68+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x118f03 in _0x561b31)_0x426676['setAttribute'](_0x118f03,_0x561b31[_0x118f03]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x426676);
this['context']=_0x426676;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x3a0255=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x3a0255,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x3a0255-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0xce736b,_0x2a1d80){
if(null!==this['isPlaying']&&!0x0!==_0x2a1d80)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0xce736b,this['id']);
else{
var _0x1ea414=this['settings']['spritemap'],_0x418950;
if(void 0x0!==_0x1ea414[_0xce736b])_0x418950=_0x1ea414[_0xce736b]['start'];
else if('number'===typeof _0xce736b){
_0x418950=_0xce736b;
for(var _0x484200 in _0x1ea414)if(_0x418950>=_0x1ea414[_0x484200]['start']&&_0x418950<=_0x1ea414[_0x484200]['end']){
_0xce736b=_0x484200;
break;

}
}void 0x0!==_0x418950&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x1ea414[_0xce736b])&&(this['isPlaying']=this['settings']['spritemap'][_0xce736b],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x418950));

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

},'resume':function(_0x5210c5){
_0x5210c5='number'===typeof _0x5210c5?_0x5210c5:this['__lastPosition'];
if(null!==_0x5210c5)return this['play'](_0x5210c5),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x2c7d0c){
this['context']['volume']=_0x2c7d0c;
return 0.0001>Math['abs'](this['context']['volume']-_0x2c7d0c)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x3a42d8){
try{
return this['context']['currentTime']=_0x3a42d8,!0x0;

}catch(_0x1c15f8){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x54f5a9){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x54f5a9),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x125aaa){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x125aaa):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x4b1ac8){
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
for(var _0x2681a3 in this['defaults'])this['settings'][_0x2681a3]=this['defaults'][_0x2681a3];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x4b1ac8))for(var _0xd84218 in _0x4b1ac8)this['settings'][_0xd84218]=_0x4b1ac8[_0xd84218];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x2d342b=window['Audio']&&new Audio();
if(_0x2d342b&&_0x2d342b['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4f25c3=[{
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
}],_0x9fafee,_0x58d462,_0x17b517=0x0,_0x76a8b1=_0x4f25c3['length'];
_0x17b517<_0x76a8b1;
_0x17b517++)if(_0x58d462=_0x4f25c3[_0x17b517]['e'],_0x4f25c3[_0x17b517]['m']['length']&&'object'===typeof _0x4f25c3[_0x17b517]['m'])for(var _0x530853=0x0,_0x2e8bb4=_0x4f25c3[_0x17b517]['m']['length'];
_0x530853<_0x2e8bb4;
_0x530853++)if(_0x9fafee=_0x4f25c3[_0x17b517]['m'][_0x530853],''!==_0x2d342b['canPlayType'](_0x9fafee)){
this['codecs'][_0x58d462]=_0x9fafee;
break;

}else this['codecs'][_0x58d462]||(this['codecs'][_0x58d462]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x2d342b['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x2d342b['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x18dd30){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5522fc){
return this['__players']&&void 0x0!==this['__players'][_0x5522fc]?this['__players'][_0x5522fc]:null;

},'__getClone':function(_0x561192,_0x1cc623){
for(var _0x29222a in this['__clones']){
var _0x1584e0=this['__clones'][_0x29222a];
if(null===_0x1584e0['isPlaying']&&_0x1584e0['origin']===_0x561192)return _0x1584e0;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x1cc623)){
_0x29222a={

};
for(var _0xc32d0d in _0x1cc623)_0x29222a[_0xc32d0d]=_0x1cc623[_0xc32d0d];
_0x29222a['autoplay']=!0x1;
_0xc32d0d=new jukebox['Player'](_0x29222a,_0x561192);
_0xc32d0d['isClone']=!0x0;
_0xc32d0d['wasReady']=!0x1;
return this['__clones'][_0xc32d0d['id']]=_0xc32d0d;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x271f2d=this['__queue'][0x0],_0x4d06ee=this['__getPlayerById'](_0x271f2d['origin']);
if(null!==_0x4d06ee){
var _0x193ada=this['__getClone'](_0x271f2d['origin'],_0x4d06ee['settings']);
null!==_0x193ada&&(!0x0===this['features']['volume']&&(_0x4d06ee=this['__players'][_0x271f2d['origin']])&&_0x193ada['setVolume'](_0x4d06ee['getVolume']()),this['add'](_0x193ada),_0x193ada['play'](_0x271f2d['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x193ada in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x271f2d=this['__queue'][0x0],_0x4d06ee=this['__getPlayerById'](_0x271f2d['origin']),null!==_0x4d06ee&&_0x4d06ee['play'](_0x271f2d['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x271f2d=this['__players'][_0x193ada],_0x4d06ee=_0x271f2d['getCurrentTime']()||0x0,_0x271f2d['isPlaying']&&!0x1===_0x271f2d['wasReady']?_0x271f2d['wasReady']=_0x271f2d['setCurrentTime'](_0x271f2d['isPlaying']['start']):_0x271f2d['isPlaying']&&!0x0===_0x271f2d['wasReady']?_0x4d06ee>_0x271f2d['isPlaying']['end']&&(!0x0===_0x271f2d['isPlaying']['loop']?_0x271f2d['play'](_0x271f2d['isPlaying']['start'],!0x0):_0x271f2d['stop']()):_0x271f2d['isClone']&&null===_0x271f2d['isPlaying']?this['remove'](_0x271f2d):void 0x0!==_0x271f2d['backgroundMusic']&&null===_0x271f2d['isPlaying']&&_0x4d06ee>_0x271f2d['backgroundMusic']['end']&&_0x271f2d['backgroundHackForiOS']();

},'getPlayableResource':function(_0x275de5){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x275de5)&&(_0x275de5=[_0x275de5]);
for(var _0x615348=0x0,_0x37f6d4=_0x275de5['length'];
_0x615348<_0x37f6d4;
_0x615348++){
var _0x31f475=_0x275de5[_0x615348],_0x5f0bfd=_0x31f475['match'](/\.([^\.]*)$/)[0x1];
if(_0x5f0bfd&&this['codecs'][_0x5f0bfd])return _0x31f475;

}return null;

},'add':function(_0x128f12){
return _0x128f12 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x128f12['id']]?(this['__playersLength']++,this['__players'][_0x128f12['id']]=_0x128f12,!0x0):!0x1;

},'remove':function(_0x57449d){
return _0x57449d instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x57449d['id']]?(this['__playersLength']--,delete this['__players'][_0x57449d['id']],!0x0):!0x1;

},'addToQueue':function(_0x32d1d9,_0x18d521){
return('string'===typeof _0x32d1d9||'number'===typeof _0x32d1d9)&&void 0x0!==this['__players'][_0x18d521]?(this['__queue']['push']({
'pointer':_0x32d1d9,'origin':_0x18d521
}),!0x0):!0x1;

}
};
(function(){
var _0x12ed18=function(){
this['init']();

};
_0x12ed18['prototype']={
'init':function(){
var _0x11faba=this||_0x5af3ac;
_0x11faba['_counter']=0x3e8;
_0x11faba['_html5AudioPool']=[];
_0x11faba['html5PoolSize']=0xa;
_0x11faba['_codecs']={

};
_0x11faba['_howls']=[];
_0x11faba['_muted']=!0x1;
_0x11faba['_volume']=0x1;
_0x11faba['_canPlayEvent']='canplaythrough';
_0x11faba['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x11faba['masterGain']=null;
_0x11faba['noAudio']=!0x1;
_0x11faba['usingWebAudio']=!0x0;
_0x11faba['autoSuspend']=!0x1;
_0x11faba['ctx']=null;
_0x11faba['autoUnlock']=!0x0;
_0x11faba['_setup']();
return _0x11faba;

},'volume':function(_0x36ba33){
var _0x222ebe=this||_0x5af3ac;
_0x36ba33=parseFloat(_0x36ba33);
_0x222ebe['ctx']||_0x3f06d4();
if('undefined'!==typeof _0x36ba33&&0x0<=_0x36ba33&&0x1>=_0x36ba33){
_0x222ebe['_volume']=_0x36ba33;
if(_0x222ebe['_muted'])return _0x222ebe;
_0x222ebe['usingWebAudio']&&_0x222ebe['masterGain']['gain']['setValueAtTime'](_0x36ba33,_0x5af3ac['ctx']['currentTime']);
for(var _0x33f875=0x0;
_0x33f875<_0x222ebe['_howls']['length'];
_0x33f875++)if(!_0x222ebe['_howls'][_0x33f875]['_webAudio'])for(var _0x20f88c=_0x222ebe['_howls'][_0x33f875]['_getSoundIds'](),_0x218cb9=0x0;
_0x218cb9<_0x20f88c['length'];
_0x218cb9++){
var _0x4732c9=_0x222ebe['_howls'][_0x33f875]['_soundById'](_0x20f88c[_0x218cb9]);
_0x4732c9&&_0x4732c9['_node']&&(_0x4732c9['_node']['volume']=_0x4732c9['_volume']*_0x36ba33);

}return _0x222ebe;

}return _0x222ebe['_volume'];

},'mute':function(_0x133c5a){
var _0x3fad58=this||_0x5af3ac;
_0x3fad58['ctx']||_0x3f06d4();
_0x3fad58['_muted']=_0x133c5a;
_0x3fad58['usingWebAudio']&&_0x3fad58['masterGain']['gain']['setValueAtTime'](_0x133c5a?0x0:_0x3fad58['_volume'],_0x5af3ac['ctx']['currentTime']);
for(var _0x36e521=0x0;
_0x36e521<_0x3fad58['_howls']['length'];
_0x36e521++)if(!_0x3fad58['_howls'][_0x36e521]['_webAudio'])for(var _0x2f8bfa=_0x3fad58['_howls'][_0x36e521]['_getSoundIds'](),_0x26409e=0x0;
_0x26409e<_0x2f8bfa['length'];
_0x26409e++){
var _0xd2ed92=_0x3fad58['_howls'][_0x36e521]['_soundById'](_0x2f8bfa[_0x26409e]);
_0xd2ed92&&_0xd2ed92['_node']&&(_0xd2ed92['_node']['muted']=_0x133c5a?!0x0:_0xd2ed92['_muted']);

}return _0x3fad58;

},'unload':function(){
for(var _0x295ac5=this||_0x5af3ac,_0x18c611=_0x295ac5['_howls']['length']-0x1;
0x0<=_0x18c611;
_0x18c611--)_0x295ac5['_howls'][_0x18c611]['unload']();
_0x295ac5['usingWebAudio']&&_0x295ac5['ctx']&&'undefined'!==typeof _0x295ac5['ctx']['close']&&(_0x295ac5['ctx']['close'](),_0x295ac5['ctx']=null,_0x3f06d4());
return _0x295ac5;

},'codecs':function(_0x114bad){
return(this||_0x5af3ac)['_codecs'][_0x114bad['replace'](/^x-/,'')];

},'_setup':function(){
var _0x57a18c=this||_0x5af3ac;
_0x57a18c['state']=_0x57a18c['ctx']?_0x57a18c['ctx']['state']||'suspended':'suspended';
_0x57a18c['_autoSuspend']();
if(!_0x57a18c['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x154f18=new Audio();
'undefined'===typeof _0x154f18['oncanplaythrough']&&(_0x57a18c['_canPlayEvent']='canplay');

}catch(_0x13242b){
_0x57a18c['noAudio']=!0x0;

}else _0x57a18c['noAudio']=!0x0;
try{
_0x154f18=new Audio(),_0x154f18['muted']&&(_0x57a18c['noAudio']=!0x0);

}catch(_0x4eb2b4){

}_0x57a18c['noAudio']||_0x57a18c['_setupCodecs']();
return _0x57a18c;

},'_setupCodecs':function(){
var _0x16b856=this||_0x5af3ac,_0xf7b1b7=null;
try{
_0xf7b1b7='undefined'!==typeof Audio?new Audio():null;

}catch(_0x197655){
return _0x16b856;

}if(!_0xf7b1b7||'function'!==typeof _0xf7b1b7['canPlayType'])return _0x16b856;
var _0x48bb7c=_0xf7b1b7['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0xf548a0=_0x16b856['_navigator']&&_0x16b856['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0xf548a0=_0xf548a0&&0x21>parseInt(_0xf548a0[0x0]['split']('/')[0x1],0xa);
_0x16b856['_codecs']={
'mp3':!(_0xf548a0||!_0x48bb7c&&!_0xf7b1b7['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x48bb7c,'opus':!!_0xf7b1b7['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0xf7b1b7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0xf7b1b7['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0xf7b1b7['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0xf7b1b7['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0xf7b1b7['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0xf7b1b7['canPlayType']('audio/x-m4a;
')||_0xf7b1b7['canPlayType']('audio/m4a;
')||_0xf7b1b7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0xf7b1b7['canPlayType']('audio/x-mp4;
')||_0xf7b1b7['canPlayType']('audio/mp4;
')||_0xf7b1b7['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0xf7b1b7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0xf7b1b7['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0xf7b1b7['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0xf7b1b7['canPlayType']('audio/x-flac;
')||_0xf7b1b7['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x16b856;

},'_unlockAudio':function(){
var _0x4ae6e0=this||_0x5af3ac;
if(!_0x4ae6e0['_audioUnlocked']&&_0x4ae6e0['ctx']){
_0x4ae6e0['_audioUnlocked']=!0x1;
_0x4ae6e0['autoUnlock']=!0x1;
!_0x4ae6e0['_mobileUnloaded']&&0xac44!==_0x4ae6e0['ctx']['sampleRate']&&(_0x4ae6e0['_mobileUnloaded']=!0x0,_0x4ae6e0['unload']());
_0x4ae6e0['ctx']||_0x3f06d4();
_0x4ae6e0['ctx']&&(_0x4ae6e0['_scratchBuffer']=_0x4ae6e0['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x3014f0=function(){
for(var _0x41c5e4=0x0;
_0x41c5e4<_0x4ae6e0['html5PoolSize'];
_0x41c5e4++)try{
var _0x1af628=new Audio();
_0x1af628['_unlocked']=!0x0;
_0x4ae6e0['_releaseHtml5Audio'](_0x1af628);

}catch(_0x44ff97){
_0x4ae6e0['noAudio']=!0x0;

}for(_0x41c5e4=0x0;
_0x41c5e4<_0x4ae6e0['_howls']['length'];
_0x41c5e4++)if(!_0x4ae6e0['_howls'][_0x41c5e4]['_webAudio'])for(var _0x1af628=_0x4ae6e0['_howls'][_0x41c5e4]['_getSoundIds'](),_0x3d7f49=0x0;
_0x3d7f49<_0x1af628['length'];
_0x3d7f49++){
var _0xbe0e84=_0x4ae6e0['_howls'][_0x41c5e4]['_soundById'](_0x1af628[_0x3d7f49]);
_0xbe0e84&&_0xbe0e84['_node']&&!_0xbe0e84['_node']['_unlocked']&&(_0xbe0e84['_node']['_unlocked']=!0x0,_0xbe0e84['_node']['load']());

}_0x4ae6e0['_autoResume']();
_0x4ae6e0['ctx']||_0x3f06d4();
var _0x39bce6=_0x4ae6e0['ctx']['createBufferSource']();
_0x39bce6['buffer']=_0x4ae6e0['_scratchBuffer'];
_0x39bce6['connect'](_0x4ae6e0['ctx']['destination']);
'undefined'===typeof _0x39bce6['start']?_0x39bce6['noteOn'](0x0):_0x39bce6['start'](0x0);
'function'===typeof _0x4ae6e0['ctx']['resume']&&_0x4ae6e0['ctx']['resume']();
_0x39bce6['onended']=function(){
_0x39bce6['disconnect'](0x0);
_0x4ae6e0['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x3014f0,!0x0);
document['removeEventListener']('touchend',_0x3014f0,!0x0);
document['removeEventListener']('click',_0x3014f0,!0x0);
for(var _0x4a7fb9=0x0;
_0x4a7fb9<_0x4ae6e0['_howls']['length'];
_0x4a7fb9++)_0x4ae6e0['_howls'][_0x4a7fb9]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x3014f0,!0x0);
document['addEventListener']('touchend',_0x3014f0,!0x0);
document['addEventListener']('click',_0x3014f0,!0x0);
return _0x4ae6e0;

}
},'_obtainHtml5Audio':function(){
var _0x45ba35=this||_0x5af3ac;
if(_0x45ba35['_html5AudioPool']['length'])return _0x45ba35['_html5AudioPool']['pop']();
(_0x45ba35=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x45ba35 instanceof Promise||'function'===typeof _0x45ba35['then'])&&_0x45ba35['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x2e3c63){
var _0x107dd5=this||_0x5af3ac;
_0x2e3c63['_unlocked']&&_0x107dd5['_html5AudioPool']['push'](_0x2e3c63);
return _0x107dd5;

},'_autoSuspend':function(){
var _0xe2ad25=this;
if(_0xe2ad25['autoSuspend']&&_0xe2ad25['ctx']&&'undefined'!==typeof _0xe2ad25['ctx']['suspend']&&_0x5af3ac['usingWebAudio']){
for(var _0x484262=0x0;
_0x484262<_0xe2ad25['_howls']['length'];
_0x484262++)if(_0xe2ad25['_howls'][_0x484262]['_webAudio'])for(var _0xaf7e95=0x0;
_0xaf7e95<_0xe2ad25['_howls'][_0x484262]['_sounds']['length'];
_0xaf7e95++)if(!_0xe2ad25['_howls'][_0x484262]['_sounds'][_0xaf7e95]['_paused'])return _0xe2ad25;
_0xe2ad25['_suspendTimer']&&clearTimeout(_0xe2ad25['_suspendTimer']);
_0xe2ad25['_suspendTimer']=setTimeout(function(){
_0xe2ad25['autoSuspend']&&(_0xe2ad25['_suspendTimer']=null,_0xe2ad25['state']='suspending',_0xe2ad25['ctx']['suspend']()['then'](function(){
_0xe2ad25['state']='suspended';
_0xe2ad25['_resumeAfterSuspend']&&(delete _0xe2ad25['_resumeAfterSuspend'],_0xe2ad25['_autoResume']());

}));

},0x7530);
return _0xe2ad25;

}
},'_autoResume':function(){
var _0x291477=this;
if(_0x291477['ctx']&&'undefined'!==typeof _0x291477['ctx']['resume']&&_0x5af3ac['usingWebAudio'])return'running'===_0x291477['state']&&_0x291477['_suspendTimer']?(clearTimeout(_0x291477['_suspendTimer']),_0x291477['_suspendTimer']=null):'suspended'===_0x291477['state']?(_0x291477['ctx']['resume']()['then'](function(){
_0x291477['state']='running';
for(var _0x160930=0x0;
_0x160930<_0x291477['_howls']['length'];
_0x160930++)_0x291477['_howls'][_0x160930]['_emit']('resume');

}),_0x291477['_suspendTimer']&&(clearTimeout(_0x291477['_suspendTimer']),_0x291477['_suspendTimer']=null)):'suspending'===_0x291477['state']&&(_0x291477['_resumeAfterSuspend']=!0x0),_0x291477;

}
};
var _0x5af3ac=new _0x12ed18(),_0x33e538=function(_0x347bd8){
!_0x347bd8['src']||0x0===_0x347bd8['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x347bd8);

};
_0x33e538['prototype']={
'init':function(_0xd4b0ad){
var _0x197e6a=this;
_0x5af3ac['ctx']||_0x3f06d4();
_0x197e6a['_autoplay']=_0xd4b0ad['autoplay']||!0x1;
_0x197e6a['_format']='string'!==typeof _0xd4b0ad['format']?_0xd4b0ad['format']:[_0xd4b0ad['format']];
_0x197e6a['_html5']=_0xd4b0ad['html5']||!0x1;
_0x197e6a['_muted']=_0xd4b0ad['mute']||!0x1;
_0x197e6a['_loop']=_0xd4b0ad['loop']||!0x1;
_0x197e6a['_pool']=_0xd4b0ad['pool']||0x5;
_0x197e6a['_preload']='boolean'===typeof _0xd4b0ad['preload']?_0xd4b0ad['preload']:!0x0;
_0x197e6a['_rate']=_0xd4b0ad['rate']||0x1;
_0x197e6a['_sprite']=_0xd4b0ad['sprite']||{

};
_0x197e6a['_src']='string'!==typeof _0xd4b0ad['src']?_0xd4b0ad['src']:[_0xd4b0ad['src']];
_0x197e6a['_volume']=void 0x0!==_0xd4b0ad['volume']?_0xd4b0ad['volume']:0x1;
_0x197e6a['_xhrWithCredentials']=_0xd4b0ad['xhrWithCredentials']||!0x1;
_0x197e6a['_duration']=0x0;
_0x197e6a['_state']='unloaded';
_0x197e6a['_sounds']=[];
_0x197e6a['_endTimers']={

};
_0x197e6a['_queue']=[];
_0x197e6a['_playLock']=!0x1;
_0x197e6a['_onend']=_0xd4b0ad['onend']?[{
'fn':_0xd4b0ad['onend']
}]:[];
_0x197e6a['_onfade']=_0xd4b0ad['onfade']?[{
'fn':_0xd4b0ad['onfade']
}]:[];
_0x197e6a['_onload']=_0xd4b0ad['onload']?[{
'fn':_0xd4b0ad['onload']
}]:[];
_0x197e6a['_onloaderror']=_0xd4b0ad['onloaderror']?[{
'fn':_0xd4b0ad['onloaderror']
}]:[];
_0x197e6a['_onplayerror']=_0xd4b0ad['onplayerror']?[{
'fn':_0xd4b0ad['onplayerror']
}]:[];
_0x197e6a['_onpause']=_0xd4b0ad['onpause']?[{
'fn':_0xd4b0ad['onpause']
}]:[];
_0x197e6a['_onplay']=_0xd4b0ad['onplay']?[{
'fn':_0xd4b0ad['onplay']
}]:[];
_0x197e6a['_onstop']=_0xd4b0ad['onstop']?[{
'fn':_0xd4b0ad['onstop']
}]:[];
_0x197e6a['_onmute']=_0xd4b0ad['onmute']?[{
'fn':_0xd4b0ad['onmute']
}]:[];
_0x197e6a['_onvolume']=_0xd4b0ad['onvolume']?[{
'fn':_0xd4b0ad['onvolume']
}]:[];
_0x197e6a['_onrate']=_0xd4b0ad['onrate']?[{
'fn':_0xd4b0ad['onrate']
}]:[];
_0x197e6a['_onseek']=_0xd4b0ad['onseek']?[{
'fn':_0xd4b0ad['onseek']
}]:[];
_0x197e6a['_onunlock']=_0xd4b0ad['onunlock']?[{
'fn':_0xd4b0ad['onunlock']
}]:[];
_0x197e6a['_onresume']=[];
_0x197e6a['_webAudio']=_0x5af3ac['usingWebAudio']&&!_0x197e6a['_html5'];
'undefined'!==typeof _0x5af3ac['ctx']&&_0x5af3ac['ctx']&&_0x5af3ac['autoUnlock']&&_0x5af3ac['_unlockAudio']();
_0x5af3ac['_howls']['push'](_0x197e6a);
_0x197e6a['_autoplay']&&_0x197e6a['_queue']['push']({
'event':'play','action':function(){
_0x197e6a['play']();

}
});
_0x197e6a['_preload']&&_0x197e6a['load']();
return _0x197e6a;

},'load':function(){
var _0x72c174=null;
if(_0x5af3ac['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0xa34915=0x0;
_0xa34915<this['_src']['length'];
_0xa34915++){
var _0x2119bf,_0x350b13;
if(this['_format']&&this['_format'][_0xa34915])_0x2119bf=this['_format'][_0xa34915];
else{
_0x350b13=this['_src'][_0xa34915];
if('string'!==typeof _0x350b13){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x2119bf=/^data:audio\/([^;
,]+);
/i['exec'](_0x350b13))||(_0x2119bf=/\.([^.]+)$/['exec'](_0x350b13['split']('?',0x1)[0x0]));
_0x2119bf&&(_0x2119bf=_0x2119bf[0x1]['toLowerCase']());

}_0x2119bf||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x2119bf&&_0x5af3ac['codecs'](_0x2119bf)){
_0x72c174=this['_src'][_0xa34915];
break;

}
}if(_0x72c174){
this['_src']=_0x72c174;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x72c174['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x4029eb(this);
if(this['_webAudio']){
var _0x39248c=this,_0x53081f=_0x39248c['_src'];
if(_0xfd4043[_0x53081f])_0x39248c['_duration']=_0xfd4043[_0x53081f]['duration'],_0x276ea8(_0x39248c);
else if(/^data:[^;
]+;
base64,/['test'](_0x53081f)){
_0x72c174=atob(_0x53081f['split'](',')[0x1]);
_0xa34915=new Uint8Array(_0x72c174['length']);
for(_0x2119bf=0x0;
_0x2119bf<_0x72c174['length'];
++_0x2119bf)_0xa34915[_0x2119bf]=_0x72c174['charCodeAt'](_0x2119bf);
_0x3cd17b(_0xa34915['buffer'],_0x39248c);

}else{
var _0x33452f=new XMLHttpRequest();
_0x33452f['open']('GET',_0x53081f,!0x0);
_0x33452f['withCredentials']=_0x39248c['_xhrWithCredentials'];
_0x33452f['responseType']='arraybuffer';
_0x33452f['onload']=function(){
var _0x147562=(_0x33452f['status']+'')[0x0];
'0'!==_0x147562&&'2'!==_0x147562&&'3'!==_0x147562?_0x39248c['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x33452f['status']+'.'):_0x3cd17b(_0x33452f['response'],_0x39248c);

};
_0x33452f['onerror']=function(){
_0x39248c['_webAudio']&&(_0x39248c['_html5']=!0x0,_0x39248c['_webAudio']=!0x1,_0x39248c['_sounds']=[],delete _0xfd4043[_0x53081f],_0x39248c['load']());

};
try{
_0x33452f['send']();

}catch(_0x472cb7){
_0x33452f['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x26616,_0x100cf8){
var _0x4706a8=this,_0x54ab12=null;
if('number'===typeof _0x26616)_0x54ab12=_0x26616,_0x26616=null;
else{
if('string'===typeof _0x26616&&'loaded'===_0x4706a8['_state']&&!_0x4706a8['_sprite'][_0x26616])return null;
if('undefined'===typeof _0x26616&&(_0x26616='__default',!_0x4706a8['_playLock'])){
for(var _0x2f9963=0x0,_0x33aca3=0x0;
_0x33aca3<_0x4706a8['_sounds']['length'];
_0x33aca3++)_0x4706a8['_sounds'][_0x33aca3]['_paused']&&!_0x4706a8['_sounds'][_0x33aca3]['_ended']&&(_0x2f9963++,_0x54ab12=_0x4706a8['_sounds'][_0x33aca3]['_id']);
0x1===_0x2f9963?_0x26616=null:_0x54ab12=null;

}
}var _0x369793=_0x54ab12?_0x4706a8['_soundById'](_0x54ab12):_0x4706a8['_inactiveSound']();
if(!_0x369793)return null;
_0x54ab12&&!_0x26616&&(_0x26616=_0x369793['_sprite']||'__default');
if('loaded'!==_0x4706a8['_state']){
_0x369793['_sprite']=_0x26616;
_0x369793['_ended']=!0x1;
var _0x2dd28c=_0x369793['_id'];
_0x4706a8['_queue']['push']({
'event':'play','action':function(){
_0x4706a8['play'](_0x2dd28c);

}
});
return _0x2dd28c;

}if(_0x54ab12&&!_0x369793['_paused'])return _0x100cf8||_0x4706a8['_loadQueue']('play'),_0x369793['_id'];
_0x4706a8['_webAudio']&&_0x5af3ac['_autoResume']();
var _0x3e6e4d=Math['max'](0x0,0x0<_0x369793['_seek']?_0x369793['_seek']:_0x4706a8['_sprite'][_0x26616][0x0]/0x3e8),_0x28082a=Math['max'](0x0,(_0x4706a8['_sprite'][_0x26616][0x0]+_0x4706a8['_sprite'][_0x26616][0x1])/0x3e8-_0x3e6e4d),_0x1f164b=0x3e8*_0x28082a/Math['abs'](_0x369793['_rate']),_0x24cd04=_0x4706a8['_sprite'][_0x26616][0x0]/0x3e8,_0x2292dd=(_0x4706a8['_sprite'][_0x26616][0x0]+_0x4706a8['_sprite'][_0x26616][0x1])/0x3e8,_0x592c13=!(!_0x369793['_loop']&&!_0x4706a8['_sprite'][_0x26616][0x2]);
_0x369793['_sprite']=_0x26616;
_0x369793['_ended']=!0x1;
var _0x5cefaa=function(){
_0x369793['_paused']=!0x1;
_0x369793['_seek']=_0x3e6e4d;
_0x369793['_start']=_0x24cd04;
_0x369793['_stop']=_0x2292dd;
_0x369793['_loop']=_0x592c13;

};
if(_0x3e6e4d>=_0x2292dd)_0x4706a8['_ended'](_0x369793);
else{
var _0x1e0897=_0x369793['_node'];
if(_0x4706a8['_webAudio'])_0x54ab12=function(){
_0x4706a8['_playLock']=!0x1;
_0x5cefaa();
_0x4706a8['_refreshBuffer'](_0x369793);
_0x1e0897['gain']['setValueAtTime'](_0x369793['_muted']||_0x4706a8['_muted']?0x0:_0x369793['_volume'],_0x5af3ac['ctx']['currentTime']);
_0x369793['_playStart']=_0x5af3ac['ctx']['currentTime'];
'undefined'===typeof _0x1e0897['bufferSource']['start']?_0x369793['_loop']?_0x1e0897['bufferSource']['noteGrainOn'](0x0,_0x3e6e4d,0x15180):_0x1e0897['bufferSource']['noteGrainOn'](0x0,_0x3e6e4d,_0x28082a):_0x369793['_loop']?_0x1e0897['bufferSource']['start'](0x0,_0x3e6e4d,0x15180):_0x1e0897['bufferSource']['start'](0x0,_0x3e6e4d,_0x28082a);
Infinity!==_0x1f164b&&(_0x4706a8['_endTimers'][_0x369793['_id']]=setTimeout(_0x4706a8['_ended']['bind'](_0x4706a8,_0x369793),_0x1f164b));
_0x100cf8||setTimeout(function(){
_0x4706a8['_emit']('play',_0x369793['_id']);
_0x4706a8['_loadQueue']();

},0x0);

},'running'===_0x5af3ac['state']?_0x54ab12():(_0x4706a8['_playLock']=!0x0,_0x4706a8['once']('resume',_0x54ab12),_0x4706a8['_clearTimer'](_0x369793['_id']));
else{
var _0x35a8ea=function(){
_0x1e0897['currentTime']=_0x3e6e4d;
_0x1e0897['muted']=_0x369793['_muted']||_0x4706a8['_muted']||_0x5af3ac['_muted']||_0x1e0897['muted'];
_0x1e0897['volume']=_0x369793['_volume']*_0x5af3ac['volume']();
_0x1e0897['playbackRate']=_0x369793['_rate'];
try{
var _0x34aa52=_0x1e0897['play']();
_0x34aa52&&'undefined'!==typeof Promise&&(_0x34aa52 instanceof Promise||'function'===typeof _0x34aa52['then'])?(_0x4706a8['_playLock']=!0x0,_0x5cefaa(),_0x34aa52['then'](function(){
_0x4706a8['_playLock']=!0x1;
_0x1e0897['_unlocked']=!0x0;
_0x100cf8||(_0x4706a8['_emit']('play',_0x369793['_id']),_0x4706a8['_loadQueue']());

})['catch'](function(){
_0x4706a8['_playLock']=!0x1;
_0x4706a8['_emit']('playerror',_0x369793['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x369793['_ended']=!0x0;
_0x369793['_paused']=!0x0;

})):_0x100cf8||(_0x4706a8['_playLock']=!0x1,_0x5cefaa(),_0x4706a8['_emit']('play',_0x369793['_id']),_0x4706a8['_loadQueue']());
_0x1e0897['playbackRate']=_0x369793['_rate'];
_0x1e0897['paused']?_0x4706a8['_emit']('playerror',_0x369793['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x26616||_0x369793['_loop']?_0x4706a8['_endTimers'][_0x369793['_id']]=setTimeout(_0x4706a8['_ended']['bind'](_0x4706a8,_0x369793),_0x1f164b):(_0x4706a8['_endTimers'][_0x369793['_id']]=function(){
_0x4706a8['_ended'](_0x369793);
_0x1e0897['removeEventListener']('ended',_0x4706a8['_endTimers'][_0x369793['_id']],!0x1);

},_0x1e0897['addEventListener']('ended',_0x4706a8['_endTimers'][_0x369793['_id']],!0x1));

}catch(_0x236936){
_0x4706a8['_emit']('playerror',_0x369793['_id'],_0x236936);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x1e0897['src']&&(_0x1e0897['src']=_0x4706a8['_src'],_0x1e0897['load']());
_0x54ab12=window&&window['ejecta']||!_0x1e0897['readyState']&&_0x5af3ac['_navigator']['isCocoonJS'];
if(0x3<=_0x1e0897['readyState']||_0x54ab12)_0x35a8ea();
else{
_0x4706a8['_playLock']=!0x0;
var _0x1cf9f7=function(){
_0x35a8ea();
_0x1e0897['removeEventListener'](_0x5af3ac['_canPlayEvent'],_0x1cf9f7,!0x1);

};
_0x1e0897['addEventListener'](_0x5af3ac['_canPlayEvent'],_0x1cf9f7,!0x1);
_0x4706a8['_clearTimer'](_0x369793['_id']);

}
}return _0x369793['_id'];

}
},'pause':function(_0x16de8a,_0x351517){
var _0x2a5fce=this;
if('loaded'!==_0x2a5fce['_state']||_0x2a5fce['_playLock'])return _0x2a5fce['_queue']['push']({
'event':'pause','action':function(){
_0x2a5fce['pause'](_0x16de8a);

}
}),_0x2a5fce;
for(var _0x83e2df=_0x2a5fce['_getSoundIds'](_0x16de8a),_0x15dd76=0x0;
_0x15dd76<_0x83e2df['length'];
_0x15dd76++){
_0x2a5fce['_clearTimer'](_0x83e2df[_0x15dd76]);
var _0x2e47d0=_0x2a5fce['_soundById'](_0x83e2df[_0x15dd76]);
if(_0x2e47d0&&!_0x2e47d0['_paused']&&(_0x2e47d0['_seek']=_0x2a5fce['seek'](_0x83e2df[_0x15dd76]),_0x2e47d0['_rateSeek']=0x0,_0x2e47d0['_paused']=!0x0,_0x2a5fce['_stopFade'](_0x83e2df[_0x15dd76]),_0x2e47d0['_node']))if(_0x2a5fce['_webAudio']){
if(!_0x2e47d0['_node']['bufferSource'])continue;
'undefined'===typeof _0x2e47d0['_node']['bufferSource']['stop']?_0x2e47d0['_node']['bufferSource']['noteOff'](0x0):_0x2e47d0['_node']['bufferSource']['stop'](0x0);
_0x2a5fce['_cleanBuffer'](_0x2e47d0['_node']);

}else(!isNaN(_0x2e47d0['_node']['duration'])||Infinity===_0x2e47d0['_node']['duration'])&&_0x2e47d0['_node']['pause']();
_0x351517||_0x2a5fce['_emit']('pause',_0x2e47d0?_0x2e47d0['_id']:null);

}return _0x2a5fce;

},'stop':function(_0x410b13,_0x44c104){
var _0x22161d=this;
if('loaded'!==_0x22161d['_state']||_0x22161d['_playLock'])return _0x22161d['_queue']['push']({
'event':'stop','action':function(){
_0x22161d['stop'](_0x410b13);

}
}),_0x22161d;
for(var _0x129d83=_0x22161d['_getSoundIds'](_0x410b13),_0x119635=0x0;
_0x119635<_0x129d83['length'];
_0x119635++){
_0x22161d['_clearTimer'](_0x129d83[_0x119635]);
var _0x362ba8=_0x22161d['_soundById'](_0x129d83[_0x119635]);
if(_0x362ba8){
_0x362ba8['_seek']=_0x362ba8['_start']||0x0;
_0x362ba8['_rateSeek']=0x0;
_0x362ba8['_paused']=!0x0;
_0x362ba8['_ended']=!0x0;
_0x22161d['_stopFade'](_0x129d83[_0x119635]);
if(_0x362ba8['_node'])if(_0x22161d['_webAudio'])_0x362ba8['_node']['bufferSource']&&('undefined'===typeof _0x362ba8['_node']['bufferSource']['stop']?_0x362ba8['_node']['bufferSource']['noteOff'](0x0):_0x362ba8['_node']['bufferSource']['stop'](0x0),_0x22161d['_cleanBuffer'](_0x362ba8['_node']));
else if(!isNaN(_0x362ba8['_node']['duration'])||Infinity===_0x362ba8['_node']['duration'])_0x362ba8['_node']['currentTime']=_0x362ba8['_start']||0x0,_0x362ba8['_node']['pause'](),Infinity===_0x362ba8['_node']['duration']&&_0x22161d['_clearSound'](_0x362ba8['_node']);
_0x44c104||_0x22161d['_emit']('stop',_0x362ba8['_id']);

}
}return _0x22161d;

},'mute':function(_0x13f760,_0x215a35){
var _0xf75152=this;
if('loaded'!==_0xf75152['_state']||_0xf75152['_playLock'])return _0xf75152['_queue']['push']({
'event':'mute','action':function(){
_0xf75152['mute'](_0x13f760,_0x215a35);

}
}),_0xf75152;
if('undefined'===typeof _0x215a35)if('boolean'===typeof _0x13f760)_0xf75152['_muted']=_0x13f760;
else return _0xf75152['_muted'];
for(var _0x5142ba=_0xf75152['_getSoundIds'](_0x215a35),_0x2ae6e8=0x0;
_0x2ae6e8<_0x5142ba['length'];
_0x2ae6e8++){
var _0x407870=_0xf75152['_soundById'](_0x5142ba[_0x2ae6e8]);
_0x407870&&(_0x407870['_muted']=_0x13f760,_0x407870['_interval']&&_0xf75152['_stopFade'](_0x407870['_id']),_0xf75152['_webAudio']&&_0x407870['_node']?_0x407870['_node']['gain']['setValueAtTime'](_0x13f760?0x0:_0x407870['_volume'],_0x5af3ac['ctx']['currentTime']):_0x407870['_node']&&(_0x407870['_node']['muted']=_0x5af3ac['_muted']?!0x0:_0x13f760),_0xf75152['_emit']('mute',_0x407870['_id']));

}return _0xf75152;

},'volume':function(){
var _0x184127=this,_0x1f37cc=arguments,_0x5b76aa,_0x1d2726;
if(0x0===_0x1f37cc['length'])return _0x184127['_volume'];
0x1===_0x1f37cc['length']||0x2===_0x1f37cc['length']&&'undefined'===typeof _0x1f37cc[0x1]?0x0<=_0x184127['_getSoundIds']()['indexOf'](_0x1f37cc[0x0])?_0x1d2726=parseInt(_0x1f37cc[0x0],0xa):_0x5b76aa=parseFloat(_0x1f37cc[0x0]):0x2<=_0x1f37cc['length']&&(_0x5b76aa=parseFloat(_0x1f37cc[0x0]),_0x1d2726=parseInt(_0x1f37cc[0x1],0xa));
var _0x154c16;
if('undefined'!==typeof _0x5b76aa&&0x0<=_0x5b76aa&&0x1>=_0x5b76aa){
if('loaded'!==_0x184127['_state']||_0x184127['_playLock'])return _0x184127['_queue']['push']({
'event':'volume','action':function(){
_0x184127['volume']['apply'](_0x184127,_0x1f37cc);

}
}),_0x184127;
'undefined'===typeof _0x1d2726&&(_0x184127['_volume']=_0x5b76aa);
_0x1d2726=_0x184127['_getSoundIds'](_0x1d2726);
for(var _0x1a3651=0x0;
_0x1a3651<_0x1d2726['length'];
_0x1a3651++)if(_0x154c16=_0x184127['_soundById'](_0x1d2726[_0x1a3651]))_0x154c16['_volume']=_0x5b76aa,_0x1f37cc[0x2]||_0x184127['_stopFade'](_0x1d2726[_0x1a3651]),_0x184127['_webAudio']&&_0x154c16['_node']&&!_0x154c16['_muted']?_0x154c16['_node']['gain']['setValueAtTime'](_0x5b76aa,_0x5af3ac['ctx']['currentTime']):_0x154c16['_node']&&!_0x154c16['_muted']&&(_0x154c16['_node']['volume']=_0x5b76aa*_0x5af3ac['volume']()),_0x184127['_emit']('volume',_0x154c16['_id']);

}else return(_0x154c16=_0x1d2726?_0x184127['_soundById'](_0x1d2726):_0x184127['_sounds'][0x0])?_0x154c16['_volume']:0x0;
return _0x184127;

},'fade':function(_0x357f51,_0x29d5a6,_0x15282b,_0x5e05d7){
var _0x137f9e=this;
if('loaded'!==_0x137f9e['_state']||_0x137f9e['_playLock'])return _0x137f9e['_queue']['push']({
'event':'fade','action':function(){
_0x137f9e['fade'](_0x357f51,_0x29d5a6,_0x15282b,_0x5e05d7);

}
}),_0x137f9e;
_0x357f51=parseFloat(_0x357f51);
_0x29d5a6=parseFloat(_0x29d5a6);
_0x15282b=parseFloat(_0x15282b);
_0x137f9e['volume'](_0x357f51,_0x5e05d7);
for(var _0x33b0dd=_0x137f9e['_getSoundIds'](_0x5e05d7),_0x410e6e=0x0;
_0x410e6e<_0x33b0dd['length'];
_0x410e6e++){
var _0x55c0f0=_0x137f9e['_soundById'](_0x33b0dd[_0x410e6e]);
if(_0x55c0f0){
_0x5e05d7||_0x137f9e['_stopFade'](_0x33b0dd[_0x410e6e]);
if(_0x137f9e['_webAudio']&&!_0x55c0f0['_muted']){
var _0x162102=_0x5af3ac['ctx']['currentTime'],_0x60c407=_0x162102+_0x15282b/0x3e8;
_0x55c0f0['_volume']=_0x357f51;
_0x55c0f0['_node']['gain']['setValueAtTime'](_0x357f51,_0x162102);
_0x55c0f0['_node']['gain']['linearRampToValueAtTime'](_0x29d5a6,_0x60c407);

}_0x137f9e['_startFadeInterval'](_0x55c0f0,_0x357f51,_0x29d5a6,_0x15282b,_0x33b0dd[_0x410e6e],'undefined'===typeof _0x5e05d7);

}
}return _0x137f9e;

},'_startFadeInterval':function(_0x2e5d1e,_0x48ae86,_0x374a3d,_0x5bb705,_0x2c535c,_0x514acf){
var _0x14caa0=this,_0x2cdc6a=_0x48ae86,_0x10c631=_0x374a3d-_0x48ae86;
_0x2c535c=Math['abs'](_0x10c631/0.01);
_0x2c535c=Math['max'](0x4,0x0<_0x2c535c?_0x5bb705/_0x2c535c:_0x5bb705);
var _0x3fb11f=Date['now']();
_0x2e5d1e['_fadeTo']=_0x374a3d;
_0x2e5d1e['_interval']=setInterval(function(){
var _0x277f06=(Date['now']()-_0x3fb11f)/_0x5bb705;
_0x3fb11f=Date['now']();
_0x2cdc6a+=_0x10c631*_0x277f06;
_0x2cdc6a=Math['max'](0x0,_0x2cdc6a);
_0x2cdc6a=Math['min'](0x1,_0x2cdc6a);
_0x2cdc6a=Math['round'](0x64*_0x2cdc6a)/0x64;
_0x14caa0['_webAudio']?_0x2e5d1e['_volume']=_0x2cdc6a:_0x14caa0['volume'](_0x2cdc6a,_0x2e5d1e['_id'],!0x0);
_0x514acf&&(_0x14caa0['_volume']=_0x2cdc6a);
if(_0x374a3d<_0x48ae86&&_0x2cdc6a<=_0x374a3d||_0x374a3d>_0x48ae86&&_0x2cdc6a>=_0x374a3d)clearInterval(_0x2e5d1e['_interval']),_0x2e5d1e['_interval']=null,_0x2e5d1e['_fadeTo']=null,_0x14caa0['volume'](_0x374a3d,_0x2e5d1e['_id']),_0x14caa0['_emit']('fade',_0x2e5d1e['_id']);

},_0x2c535c);

},'_stopFade':function(_0x189c39){
var _0x4d83bd=this['_soundById'](_0x189c39);
_0x4d83bd&&_0x4d83bd['_interval']&&(this['_webAudio']&&_0x4d83bd['_node']['gain']['cancelScheduledValues'](_0x5af3ac['ctx']['currentTime']),clearInterval(_0x4d83bd['_interval']),_0x4d83bd['_interval']=null,this['volume'](_0x4d83bd['_fadeTo'],_0x189c39),_0x4d83bd['_fadeTo']=null,this['_emit']('fade',_0x189c39));
return this;

},'loop':function(){
var _0x598a97=arguments,_0x33728b,_0x325f74;
if(0x0===_0x598a97['length'])return this['_loop'];
if(0x1===_0x598a97['length'])if('boolean'===typeof _0x598a97[0x0])this['_loop']=_0x33728b=_0x598a97[0x0];
else return(_0x598a97=this['_soundById'](parseInt(_0x598a97[0x0],0xa)))?_0x598a97['_loop']:!0x1;
else 0x2===_0x598a97['length']&&(_0x33728b=_0x598a97[0x0],_0x325f74=parseInt(_0x598a97[0x1],0xa));
_0x325f74=this['_getSoundIds'](_0x325f74);
for(var _0x2afc3a=0x0;
_0x2afc3a<_0x325f74['length'];
_0x2afc3a++)if(_0x598a97=this['_soundById'](_0x325f74[_0x2afc3a]))if(_0x598a97['_loop']=_0x33728b,this['_webAudio']&&_0x598a97['_node']&&_0x598a97['_node']['bufferSource']&&(_0x598a97['_node']['bufferSource']['loop']=_0x33728b))_0x598a97['_node']['bufferSource']['loopStart']=_0x598a97['_start']||0x0,_0x598a97['_node']['bufferSource']['loopEnd']=_0x598a97['_stop'];
return this;

},'rate':function(){
var _0x28b80e=this,_0x383dd1=arguments,_0x526eb0,_0x2dcfa1;
0x0===_0x383dd1['length']?_0x2dcfa1=_0x28b80e['_sounds'][0x0]['_id']:0x1===_0x383dd1['length']?0x0<=_0x28b80e['_getSoundIds']()['indexOf'](_0x383dd1[0x0])?_0x2dcfa1=parseInt(_0x383dd1[0x0],0xa):_0x526eb0=parseFloat(_0x383dd1[0x0]):0x2===_0x383dd1['length']&&(_0x526eb0=parseFloat(_0x383dd1[0x0]),_0x2dcfa1=parseInt(_0x383dd1[0x1],0xa));
var _0xe6f3fa;
if('number'===typeof _0x526eb0){
if('loaded'!==_0x28b80e['_state']||_0x28b80e['_playLock'])return _0x28b80e['_queue']['push']({
'event':'rate','action':function(){
_0x28b80e['rate']['apply'](_0x28b80e,_0x383dd1);

}
}),_0x28b80e;
'undefined'===typeof _0x2dcfa1&&(_0x28b80e['_rate']=_0x526eb0);
_0x2dcfa1=_0x28b80e['_getSoundIds'](_0x2dcfa1);
for(var _0x1147e5=0x0;
_0x1147e5<_0x2dcfa1['length'];
_0x1147e5++)if(_0xe6f3fa=_0x28b80e['_soundById'](_0x2dcfa1[_0x1147e5])){
_0x28b80e['playing'](_0x2dcfa1[_0x1147e5])&&(_0xe6f3fa['_rateSeek']=_0x28b80e['seek'](_0x2dcfa1[_0x1147e5]),_0xe6f3fa['_playStart']=_0x28b80e['_webAudio']?_0x5af3ac['ctx']['currentTime']:_0xe6f3fa['_playStart']);
_0xe6f3fa['_rate']=_0x526eb0;
_0x28b80e['_webAudio']&&_0xe6f3fa['_node']&&_0xe6f3fa['_node']['bufferSource']?_0xe6f3fa['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x526eb0,_0x5af3ac['ctx']['currentTime']):_0xe6f3fa['_node']&&(_0xe6f3fa['_node']['playbackRate']=_0x526eb0);
var _0x3e1172=_0x28b80e['seek'](_0x2dcfa1[_0x1147e5]),_0x3e1172=0x3e8*((_0x28b80e['_sprite'][_0xe6f3fa['_sprite']][0x0]+_0x28b80e['_sprite'][_0xe6f3fa['_sprite']][0x1])/0x3e8-_0x3e1172)/Math['abs'](_0xe6f3fa['_rate']);
if(_0x28b80e['_endTimers'][_0x2dcfa1[_0x1147e5]]||!_0xe6f3fa['_paused'])_0x28b80e['_clearTimer'](_0x2dcfa1[_0x1147e5]),_0x28b80e['_endTimers'][_0x2dcfa1[_0x1147e5]]=setTimeout(_0x28b80e['_ended']['bind'](_0x28b80e,_0xe6f3fa),_0x3e1172);
_0x28b80e['_emit']('rate',_0xe6f3fa['_id']);

}
}else return(_0xe6f3fa=_0x28b80e['_soundById'](_0x2dcfa1))?_0xe6f3fa['_rate']:_0x28b80e['_rate'];
return _0x28b80e;

},'seek':function(){
var _0x2809a9=this,_0x5b1c48=arguments,_0x33e743,_0x326ed4;
0x0===_0x5b1c48['length']?_0x326ed4=_0x2809a9['_sounds'][0x0]['_id']:0x1===_0x5b1c48['length']?0x0<=_0x2809a9['_getSoundIds']()['indexOf'](_0x5b1c48[0x0])?_0x326ed4=parseInt(_0x5b1c48[0x0],0xa):_0x2809a9['_sounds']['length']&&(_0x326ed4=_0x2809a9['_sounds'][0x0]['_id'],_0x33e743=parseFloat(_0x5b1c48[0x0])):0x2===_0x5b1c48['length']&&(_0x33e743=parseFloat(_0x5b1c48[0x0]),_0x326ed4=parseInt(_0x5b1c48[0x1],0xa));
if('undefined'===typeof _0x326ed4)return _0x2809a9;
if('loaded'!==_0x2809a9['_state']||_0x2809a9['_playLock'])return _0x2809a9['_queue']['push']({
'event':'seek','action':function(){
_0x2809a9['seek']['apply'](_0x2809a9,_0x5b1c48);

}
}),_0x2809a9;
var _0x5b2bfd=_0x2809a9['_soundById'](_0x326ed4);
if(_0x5b2bfd)if('number'===typeof _0x33e743&&0x0<=_0x33e743){
var _0xb0e120=_0x2809a9['playing'](_0x326ed4);
_0xb0e120&&_0x2809a9['pause'](_0x326ed4,!0x0);
_0x5b2bfd['_seek']=_0x33e743;
_0x5b2bfd['_ended']=!0x1;
_0x2809a9['_clearTimer'](_0x326ed4);
!_0x2809a9['_webAudio']&&_0x5b2bfd['_node']&&!isNaN(_0x5b2bfd['_node']['duration'])&&(_0x5b2bfd['_node']['currentTime']=_0x33e743);
var _0x2119c7=function(){
_0x2809a9['_emit']('seek',_0x326ed4);
_0xb0e120&&_0x2809a9['play'](_0x326ed4,!0x0);

};
if(_0xb0e120&&!_0x2809a9['_webAudio']){
var _0x2f5690=function(){
_0x2809a9['_playLock']?setTimeout(_0x2f5690,0x0):_0x2119c7();

};
setTimeout(_0x2f5690,0x0);

}else _0x2119c7();

}else return _0x2809a9['_webAudio']?(_0x33e743=_0x2809a9['playing'](_0x326ed4)?_0x5af3ac['ctx']['currentTime']-_0x5b2bfd['_playStart']:0x0,_0x5b2bfd['_seek']+((_0x5b2bfd['_rateSeek']?_0x5b2bfd['_rateSeek']-_0x5b2bfd['_seek']:0x0)+_0x33e743*Math['abs'](_0x5b2bfd['_rate']))):_0x5b2bfd['_node']['currentTime'];
return _0x2809a9;

},'playing':function(_0x4fdfbb){
if('number'===typeof _0x4fdfbb)return(_0x4fdfbb=this['_soundById'](_0x4fdfbb))?!_0x4fdfbb['_paused']:!0x1;
for(_0x4fdfbb=0x0;
_0x4fdfbb<this['_sounds']['length'];
_0x4fdfbb++)if(!this['_sounds'][_0x4fdfbb]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x346b5a){
var _0x59218f=this['_duration'];
(_0x346b5a=this['_soundById'](_0x346b5a))&&(_0x59218f=this['_sprite'][_0x346b5a['_sprite']][0x1]/0x3e8);
return _0x59218f;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x1c1b63=this['_sounds'],_0x2c3451=0x0;
_0x2c3451<_0x1c1b63['length'];
_0x2c3451++)_0x1c1b63[_0x2c3451]['_paused']||this['stop'](_0x1c1b63[_0x2c3451]['_id']),this['_webAudio']||(this['_clearSound'](_0x1c1b63[_0x2c3451]['_node']),_0x1c1b63[_0x2c3451]['_node']['removeEventListener']('error',_0x1c1b63[_0x2c3451]['_errorFn'],!0x1),_0x1c1b63[_0x2c3451]['_node']['removeEventListener'](_0x5af3ac['_canPlayEvent'],_0x1c1b63[_0x2c3451]['_loadFn'],!0x1),_0x5af3ac['_releaseHtml5Audio'](_0x1c1b63[_0x2c3451]['_node'])),delete _0x1c1b63[_0x2c3451]['_node'],this['_clearTimer'](_0x1c1b63[_0x2c3451]['_id']);
_0x2c3451=_0x5af3ac['_howls']['indexOf'](this);
0x0<=_0x2c3451&&_0x5af3ac['_howls']['splice'](_0x2c3451,0x1);
_0x1c1b63=!0x0;
for(_0x2c3451=0x0;
_0x2c3451<_0x5af3ac['_howls']['length'];
_0x2c3451++)if(_0x5af3ac['_howls'][_0x2c3451]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x5af3ac['_howls'][_0x2c3451]['_src'])){
_0x1c1b63=!0x1;
break;

}_0xfd4043&&_0x1c1b63&&delete _0xfd4043[this['_src']];
_0x5af3ac['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0xf7641c,_0x1fe894,_0x635555,_0x46d74a){
_0xf7641c=this['_on'+_0xf7641c];
'function'===typeof _0x1fe894&&_0xf7641c['push'](_0x46d74a?{
'id':_0x635555,'fn':_0x1fe894,'once':_0x46d74a
}:{
'id':_0x635555,'fn':_0x1fe894
});
return this;

},'off':function(_0xcc6d94,_0x3afb84,_0x1f1353){
var _0x44b8b1=this['_on'+_0xcc6d94],_0x1b0598=0x0;
'number'===typeof _0x3afb84&&(_0x1f1353=_0x3afb84,_0x3afb84=null);
if(_0x3afb84||_0x1f1353)for(_0x1b0598=0x0;
_0x1b0598<_0x44b8b1['length'];
_0x1b0598++){
if(_0xcc6d94=_0x1f1353===_0x44b8b1[_0x1b0598]['id'],_0x3afb84===_0x44b8b1[_0x1b0598]['fn']&&_0xcc6d94||!_0x3afb84&&_0xcc6d94){
_0x44b8b1['splice'](_0x1b0598,0x1);
break;

}
}else if(_0xcc6d94)this['_on'+_0xcc6d94]=[];
else{
_0x3afb84=Object['keys'](this);
for(_0x1b0598=0x0;
_0x1b0598<_0x3afb84['length'];
_0x1b0598++)0x0===_0x3afb84[_0x1b0598]['indexOf']('_on')&&Array['isArray'](this[_0x3afb84[_0x1b0598]])&&(this[_0x3afb84[_0x1b0598]]=[]);

}return this;

},'once':function(_0x1a785c,_0xb1d72a,_0x9cd183){
this['on'](_0x1a785c,_0xb1d72a,_0x9cd183,0x1);
return this;

},'_emit':function(_0x137d2e,_0x460810,_0x541917){
for(var _0x51c5ce=this['_on'+_0x137d2e],_0x57996f=_0x51c5ce['length']-0x1;
0x0<=_0x57996f;
_0x57996f--)if(!_0x51c5ce[_0x57996f]['id']||_0x51c5ce[_0x57996f]['id']===_0x460810||'load'===_0x137d2e)setTimeout(function(_0x2412d6){
_0x2412d6['call'](this,_0x460810,_0x541917);

}['bind'](this,_0x51c5ce[_0x57996f]['fn']),0x0),_0x51c5ce[_0x57996f]['once']&&this['off'](_0x137d2e,_0x51c5ce[_0x57996f]['fn'],_0x51c5ce[_0x57996f]['id']);
this['_loadQueue'](_0x137d2e);
return this;

},'_loadQueue':function(_0x5ca415){
if(0x0<this['_queue']['length']){
var _0x4e64cd=this['_queue'][0x0];
_0x4e64cd['event']===_0x5ca415&&(this['_queue']['shift'](),this['_loadQueue']());
_0x5ca415||_0x4e64cd['action']();

}return this;

},'_ended':function(_0x1822dc){
var _0x1adc1f=_0x1822dc['_sprite'];
if(!this['_webAudio']&&_0x1822dc['_node']&&!_0x1822dc['_node']['paused']&&!_0x1822dc['_node']['ended']&&_0x1822dc['_node']['currentTime']<_0x1822dc['_stop'])return setTimeout(this['_ended']['bind'](this,_0x1822dc),0x64),this;
_0x1adc1f=!(!_0x1822dc['_loop']&&!this['_sprite'][_0x1adc1f][0x2]);
this['_emit']('end',_0x1822dc['_id']);
!this['_webAudio']&&_0x1adc1f&&this['stop'](_0x1822dc['_id'],!0x0)['play'](_0x1822dc['_id']);
if(this['_webAudio']&&_0x1adc1f){
this['_emit']('play',_0x1822dc['_id']);
_0x1822dc['_seek']=_0x1822dc['_start']||0x0;
_0x1822dc['_rateSeek']=0x0;
_0x1822dc['_playStart']=_0x5af3ac['ctx']['currentTime'];
var _0x3f7477=0x3e8*(_0x1822dc['_stop']-_0x1822dc['_start'])/Math['abs'](_0x1822dc['_rate']);
this['_endTimers'][_0x1822dc['_id']]=setTimeout(this['_ended']['bind'](this,_0x1822dc),_0x3f7477);

}this['_webAudio']&&!_0x1adc1f&&(_0x1822dc['_paused']=!0x0,_0x1822dc['_ended']=!0x0,_0x1822dc['_seek']=_0x1822dc['_start']||0x0,_0x1822dc['_rateSeek']=0x0,this['_clearTimer'](_0x1822dc['_id']),this['_cleanBuffer'](_0x1822dc['_node']),_0x5af3ac['_autoSuspend']());
!this['_webAudio']&&!_0x1adc1f&&this['stop'](_0x1822dc['_id'],!0x0);
return this;

},'_clearTimer':function(_0x190455){
if(this['_endTimers'][_0x190455]){
if('function'!==typeof this['_endTimers'][_0x190455])clearTimeout(this['_endTimers'][_0x190455]);
else{
var _0x149f9a=this['_soundById'](_0x190455);
_0x149f9a&&_0x149f9a['_node']&&_0x149f9a['_node']['removeEventListener']('ended',this['_endTimers'][_0x190455],!0x1);

}delete this['_endTimers'][_0x190455];

}return this;

},'_soundById':function(_0x3f0a22){
for(var _0x2bdf94=0x0;
_0x2bdf94<this['_sounds']['length'];
_0x2bdf94++)if(_0x3f0a22===this['_sounds'][_0x2bdf94]['_id'])return this['_sounds'][_0x2bdf94];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x17b2bf=0x0;
_0x17b2bf<this['_sounds']['length'];
_0x17b2bf++)if(this['_sounds'][_0x17b2bf]['_ended'])return this['_sounds'][_0x17b2bf]['reset']();
return new _0x4029eb(this);

},'_drain':function(){
var _0x3f32d4=this['_pool'],_0x18c301=0x0,_0x4edfda=0x0;
if(!(this['_sounds']['length']<_0x3f32d4)){
for(_0x4edfda=0x0;
_0x4edfda<this['_sounds']['length'];
_0x4edfda++)this['_sounds'][_0x4edfda]['_ended']&&_0x18c301++;
for(_0x4edfda=this['_sounds']['length']-0x1;
0x0<=_0x4edfda&&!(_0x18c301<=_0x3f32d4);
_0x4edfda--)this['_sounds'][_0x4edfda]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4edfda]['_node']&&this['_sounds'][_0x4edfda]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4edfda,0x1),_0x18c301--);

}
},'_getSoundIds':function(_0x1ae7b2){
if('undefined'===typeof _0x1ae7b2){
_0x1ae7b2=[];
for(var _0x377750=0x0;
_0x377750<this['_sounds']['length'];
_0x377750++)_0x1ae7b2['push'](this['_sounds'][_0x377750]['_id']);
return _0x1ae7b2;

}return[_0x1ae7b2];

},'_refreshBuffer':function(_0x16923e){
_0x5af3ac['ctx']||_0x3f06d4();
_0x16923e['_node']['bufferSource']=_0x5af3ac['ctx']['createBufferSource']();
_0x16923e['_node']['bufferSource']['buffer']=_0xfd4043[this['_src']];
_0x16923e['_panner']?_0x16923e['_node']['bufferSource']['connect'](_0x16923e['_panner']):_0x16923e['_node']['bufferSource']['connect'](_0x16923e['_node']);
if(_0x16923e['_node']['bufferSource']['loop']=_0x16923e['_loop'])_0x16923e['_node']['bufferSource']['loopStart']=_0x16923e['_start']||0x0,_0x16923e['_node']['bufferSource']['loopEnd']=_0x16923e['_stop']||0x0;
_0x16923e['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x16923e['_rate'],_0x5af3ac['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x8c15db){
var _0x5d5fad=_0x5af3ac['_navigator']&&0x0<=_0x5af3ac['_navigator']['vendor']['indexOf']('Apple');
if(_0x5af3ac['_scratchBuffer']&&_0x8c15db['bufferSource']&&(_0x8c15db['bufferSource']['onended']=null,_0x8c15db['bufferSource']['disconnect'](0x0),_0x5d5fad))try{
_0x8c15db['bufferSource']['buffer']=_0x5af3ac['_scratchBuffer'];

}catch(_0x2bd1e8){

}_0x8c15db['bufferSource']=null;
return this;

},'_clearSound':function(_0x2c0433){
/MSIE |Trident\//['test'](_0x5af3ac['_navigator']&&_0x5af3ac['_navigator']['userAgent'])||(_0x2c0433['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x4029eb=function(_0x56e669){
this['_parent']=_0x56e669;
this['init']();

};
_0x4029eb['prototype']={
'init':function(){
var _0x40801f=this['_parent'];
this['_muted']=_0x40801f['_muted'];
this['_loop']=_0x40801f['_loop'];
this['_volume']=_0x40801f['_volume'];
this['_rate']=_0x40801f['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5af3ac['_counter'];
_0x40801f['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0xd86509=this['_parent'],_0xb6b178=_0x5af3ac['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0xd86509['_webAudio']?(_0x5af3ac['ctx']||_0x3f06d4(),this['_node']='undefined'===typeof _0x5af3ac['ctx']['createGain']?_0x5af3ac['ctx']['createGainNode']():_0x5af3ac['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0xb6b178,_0x5af3ac['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x5af3ac['masterGain'])):(this['_node']=_0x5af3ac['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x5af3ac['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0xd86509['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0xb6b178*_0x5af3ac['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x219b82=this['_parent'];
this['_muted']=_0x219b82['_muted'];
this['_loop']=_0x219b82['_loop'];
this['_volume']=_0x219b82['_volume'];
this['_rate']=_0x219b82['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x5af3ac['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x51096a=this['_parent'];
_0x51096a['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x51096a['_sprite'])['length']&&(_0x51096a['_sprite']={
'__default':[0x0,0x3e8*_0x51096a['_duration']]
});
'loaded'!==_0x51096a['_state']&&(_0x51096a['_state']='loaded',_0x51096a['_emit']('load'),_0x51096a['_loadQueue']());
this['_node']['removeEventListener'](_0x5af3ac['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0xfd4043={

},_0x3cd17b=function(_0x23659e,_0x181303){
var _0x1b1e62=function(){
_0x181303['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x48b2d2=function(_0x1647b2){
_0x1647b2&&0x0<_0x181303['_sounds']['length']?(_0xfd4043[_0x181303['_src']]=_0x1647b2,_0x276ea8(_0x181303,_0x1647b2)):_0x1b1e62();

};
'undefined'!==typeof Promise&&0x1===_0x5af3ac['ctx']['decodeAudioData']['length']?_0x5af3ac['ctx']['decodeAudioData'](_0x23659e)['then'](_0x48b2d2)['catch'](_0x1b1e62):_0x5af3ac['ctx']['decodeAudioData'](_0x23659e,_0x48b2d2,_0x1b1e62);

},_0x276ea8=function(_0x44187f,_0x30d77d){
_0x30d77d&&!_0x44187f['_duration']&&(_0x44187f['_duration']=_0x30d77d['duration']);
0x0===Object['keys'](_0x44187f['_sprite'])['length']&&(_0x44187f['_sprite']={
'__default':[0x0,0x3e8*_0x44187f['_duration']]
});
'loaded'!==_0x44187f['_state']&&(_0x44187f['_state']='loaded',_0x44187f['_emit']('load'),_0x44187f['_loadQueue']());

},_0x3f06d4=function(){
if(_0x5af3ac['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x5af3ac['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x5af3ac['ctx']=new webkitAudioContext():_0x5af3ac['usingWebAudio']=!0x1;

}catch(_0xdcba46){
_0x5af3ac['usingWebAudio']=!0x1;

}_0x5af3ac['ctx']||(_0x5af3ac['usingWebAudio']=!0x1);
var _0x2c7641=/iP(hone|od|ad)/['test'](_0x5af3ac['_navigator']&&_0x5af3ac['_navigator']['platform']),_0x59b996=_0x5af3ac['_navigator']&&_0x5af3ac['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x59b996=_0x59b996?parseInt(_0x59b996[0x1],0xa):null;
if(_0x2c7641&&_0x59b996&&0x9>_0x59b996&&(_0x2c7641=/safari/['test'](_0x5af3ac['_navigator']&&_0x5af3ac['_navigator']['userAgent']['toLowerCase']()),_0x5af3ac['_navigator']&&_0x5af3ac['_navigator']['standalone']&&!_0x2c7641||_0x5af3ac['_navigator']&&!_0x5af3ac['_navigator']['standalone']&&!_0x2c7641))_0x5af3ac['usingWebAudio']=!0x1;
_0x5af3ac['usingWebAudio']&&(_0x5af3ac['masterGain']='undefined'===typeof _0x5af3ac['ctx']['createGain']?_0x5af3ac['ctx']['createGainNode']():_0x5af3ac['ctx']['createGain'](),_0x5af3ac['masterGain']['gain']['setValueAtTime'](_0x5af3ac['_muted']?0x0:0x1,_0x5af3ac['ctx']['currentTime']),_0x5af3ac['masterGain']['connect'](_0x5af3ac['ctx']['destination']));
_0x5af3ac['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x5af3ac,'Howl':_0x33e538
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x5af3ac,exports['Howl']=_0x33e538);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x12ed18,window['Howler']=_0x5af3ac,window['Howl']=_0x33e538,window['Sound']=_0x4029eb):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x12ed18,global['Howler']=_0x5af3ac,global['Howl']=_0x33e538,global['Sound']=_0x4029eb);

}());
(function(){
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x401596){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x23dd54=this['_howls']['length']-0x1;
0x0<=_0x23dd54;
_0x23dd54--)this['_howls'][_0x23dd54]['stereo'](_0x401596);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x2c4f7a,_0x472d73,_0x397f04){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x472d73='number'!==typeof _0x472d73?this['_pos'][0x1]:_0x472d73;
_0x397f04='number'!==typeof _0x397f04?this['_pos'][0x2]:_0x397f04;
if('number'===typeof _0x2c4f7a)this['_pos']=[_0x2c4f7a,_0x472d73,_0x397f04],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x52c713,_0x21b68f,_0x308043,_0x5c4db1,_0x59a468,_0x32f1d8){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x1a68bb=this['_orientation'];
_0x21b68f='number'!==typeof _0x21b68f?_0x1a68bb[0x1]:_0x21b68f;
_0x308043='number'!==typeof _0x308043?_0x1a68bb[0x2]:_0x308043;
_0x5c4db1='number'!==typeof _0x5c4db1?_0x1a68bb[0x3]:_0x5c4db1;
_0x59a468='number'!==typeof _0x59a468?_0x1a68bb[0x4]:_0x59a468;
_0x32f1d8='number'!==typeof _0x32f1d8?_0x1a68bb[0x5]:_0x32f1d8;
if('number'===typeof _0x52c713)this['_orientation']=[_0x52c713,_0x21b68f,_0x308043,_0x5c4db1,_0x59a468,_0x32f1d8],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x52c713,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x21b68f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x308043,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x52c713,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x21b68f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x308043,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x52c713,_0x21b68f,_0x308043,_0x5c4db1,_0x59a468,_0x32f1d8);
else return _0x1a68bb;
return this;

};
var _0x2f0717=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x19892b){
this['_orientation']=_0x19892b['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x19892b['stereo']||null;
this['_pos']=_0x19892b['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x19892b['coneInnerAngle']?_0x19892b['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x19892b['coneOuterAngle']?_0x19892b['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x19892b['coneOuterGain']?_0x19892b['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x19892b['distanceModel']?_0x19892b['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x19892b['maxDistance']?_0x19892b['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x19892b['panningModel']?_0x19892b['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x19892b['refDistance']?_0x19892b['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x19892b['rolloffFactor']?_0x19892b['rolloffFactor']:0x1
};
this['_onstereo']=_0x19892b['onstereo']?[{
'fn':_0x19892b['onstereo']
}]:[];
this['_onpos']=_0x19892b['onpos']?[{
'fn':_0x19892b['onpos']
}]:[];
this['_onorientation']=_0x19892b['onorientation']?[{
'fn':_0x19892b['onorientation']
}]:[];
return _0x2f0717['call'](this,_0x19892b);

};
Howl['prototype']['stereo']=function(_0x40a6aa,_0x30e431){
var _0x2d6082=this;
if(!_0x2d6082['_webAudio'])return _0x2d6082;
if('loaded'!==_0x2d6082['_state'])return _0x2d6082['_queue']['push']({
'event':'stereo','action':function(){
_0x2d6082['stereo'](_0x40a6aa,_0x30e431);

}
}),_0x2d6082;
var _0x2e77f0='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x30e431)if('number'===typeof _0x40a6aa)_0x2d6082['_stereo']=_0x40a6aa,_0x2d6082['_pos']=[_0x40a6aa,0x0,0x0];
else return _0x2d6082['_stereo'];
for(var _0x57f3c9=_0x2d6082['_getSoundIds'](_0x30e431),_0x527c4c=0x0;
_0x527c4c<_0x57f3c9['length'];
_0x527c4c++){
var _0x2b50c1=_0x2d6082['_soundById'](_0x57f3c9[_0x527c4c]);
if(_0x2b50c1)if('number'===typeof _0x40a6aa)_0x2b50c1['_stereo']=_0x40a6aa,_0x2b50c1['_pos']=[_0x40a6aa,0x0,0x0],_0x2b50c1['_node']&&(_0x2b50c1['_pannerAttr']['panningModel']='equalpower',(!_0x2b50c1['_panner']||!_0x2b50c1['_panner']['pan'])&&_0x4de2a7(_0x2b50c1,_0x2e77f0),'spatial'===_0x2e77f0?'undefined'!==typeof _0x2b50c1['_panner']['positionX']?(_0x2b50c1['_panner']['positionX']['setValueAtTime'](_0x40a6aa,Howler['ctx']['currentTime']),_0x2b50c1['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x2b50c1['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x2b50c1['_panner']['setPosition'](_0x40a6aa,0x0,0x0):_0x2b50c1['_panner']['pan']['setValueAtTime'](_0x40a6aa,Howler['ctx']['currentTime'])),_0x2d6082['_emit']('stereo',_0x2b50c1['_id']);
else return _0x2b50c1['_stereo'];

}return _0x2d6082;

};
Howl['prototype']['pos']=function(_0xdbb47a,_0x2ebf37,_0x355fa7,_0x6ce710){
var _0x542bc7=this;
if(!_0x542bc7['_webAudio'])return _0x542bc7;
if('loaded'!==_0x542bc7['_state'])return _0x542bc7['_queue']['push']({
'event':'pos','action':function(){
_0x542bc7['pos'](_0xdbb47a,_0x2ebf37,_0x355fa7,_0x6ce710);

}
}),_0x542bc7;
_0x2ebf37='number'!==typeof _0x2ebf37?0x0:_0x2ebf37;
_0x355fa7='number'!==typeof _0x355fa7?-0.5:_0x355fa7;
if('undefined'===typeof _0x6ce710)if('number'===typeof _0xdbb47a)_0x542bc7['_pos']=[_0xdbb47a,_0x2ebf37,_0x355fa7];
else return _0x542bc7['_pos'];
for(var _0x3266c1=_0x542bc7['_getSoundIds'](_0x6ce710),_0x7606ee=0x0;
_0x7606ee<_0x3266c1['length'];
_0x7606ee++){
var _0x45baab=_0x542bc7['_soundById'](_0x3266c1[_0x7606ee]);
if(_0x45baab)if('number'===typeof _0xdbb47a)_0x45baab['_pos']=[_0xdbb47a,_0x2ebf37,_0x355fa7],_0x45baab['_node']&&((!_0x45baab['_panner']||_0x45baab['_panner']['pan'])&&_0x4de2a7(_0x45baab,'spatial'),'undefined'!==typeof _0x45baab['_panner']['positionX']?(_0x45baab['_panner']['positionX']['setValueAtTime'](_0xdbb47a,Howler['ctx']['currentTime']),_0x45baab['_panner']['positionY']['setValueAtTime'](_0x2ebf37,Howler['ctx']['currentTime']),_0x45baab['_panner']['positionZ']['setValueAtTime'](_0x355fa7,Howler['ctx']['currentTime'])):_0x45baab['_panner']['setPosition'](_0xdbb47a,_0x2ebf37,_0x355fa7)),_0x542bc7['_emit']('pos',_0x45baab['_id']);
else return _0x45baab['_pos'];

}return _0x542bc7;

};
Howl['prototype']['orientation']=function(_0x1d381d,_0x22aba6,_0x4fb160,_0x5e4b5c){
var _0x41de0b=this;
if(!_0x41de0b['_webAudio'])return _0x41de0b;
if('loaded'!==_0x41de0b['_state'])return _0x41de0b['_queue']['push']({
'event':'orientation','action':function(){
_0x41de0b['orientation'](_0x1d381d,_0x22aba6,_0x4fb160,_0x5e4b5c);

}
}),_0x41de0b;
_0x22aba6='number'!==typeof _0x22aba6?_0x41de0b['_orientation'][0x1]:_0x22aba6;
_0x4fb160='number'!==typeof _0x4fb160?_0x41de0b['_orientation'][0x2]:_0x4fb160;
if('undefined'===typeof _0x5e4b5c)if('number'===typeof _0x1d381d)_0x41de0b['_orientation']=[_0x1d381d,_0x22aba6,_0x4fb160];
else return _0x41de0b['_orientation'];
for(var _0x5b9d6c=_0x41de0b['_getSoundIds'](_0x5e4b5c),_0xefe0c3=0x0;
_0xefe0c3<_0x5b9d6c['length'];
_0xefe0c3++){
var _0x6ed106=_0x41de0b['_soundById'](_0x5b9d6c[_0xefe0c3]);
if(_0x6ed106)if('number'===typeof _0x1d381d)_0x6ed106['_orientation']=[_0x1d381d,_0x22aba6,_0x4fb160],_0x6ed106['_node']&&(_0x6ed106['_panner']||(_0x6ed106['_pos']||(_0x6ed106['_pos']=_0x41de0b['_pos']||[0x0,0x0,-0.5]),_0x4de2a7(_0x6ed106,'spatial')),'undefined'!==typeof _0x6ed106['_panner']['orientationX']?(_0x6ed106['_panner']['orientationX']['setValueAtTime'](_0x1d381d,Howler['ctx']['currentTime']),_0x6ed106['_panner']['orientationY']['setValueAtTime'](_0x22aba6,Howler['ctx']['currentTime']),_0x6ed106['_panner']['orientationZ']['setValueAtTime'](_0x4fb160,Howler['ctx']['currentTime'])):_0x6ed106['_panner']['setOrientation'](_0x1d381d,_0x22aba6,_0x4fb160)),_0x41de0b['_emit']('orientation',_0x6ed106['_id']);
else return _0x6ed106['_orientation'];

}return _0x41de0b;

};
Howl['prototype']['pannerAttr']=function(){
var _0x497bc4=arguments,_0x5d7a7d,_0x39c237;
if(!this['_webAudio'])return this;
if(0x0===_0x497bc4['length'])return this['_pannerAttr'];
if(0x1===_0x497bc4['length'])if('object'===typeof _0x497bc4[0x0])_0x5d7a7d=_0x497bc4[0x0],'undefined'===typeof _0x39c237&&(_0x5d7a7d['pannerAttr']||(_0x5d7a7d['pannerAttr']={
'coneInnerAngle':_0x5d7a7d['coneInnerAngle'],'coneOuterAngle':_0x5d7a7d['coneOuterAngle'],'coneOuterGain':_0x5d7a7d['coneOuterGain'],'distanceModel':_0x5d7a7d['distanceModel'],'maxDistance':_0x5d7a7d['maxDistance'],'refDistance':_0x5d7a7d['refDistance'],'rolloffFactor':_0x5d7a7d['rolloffFactor'],'panningModel':_0x5d7a7d['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x5d7a7d['pannerAttr']['coneInnerAngle']?_0x5d7a7d['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5d7a7d['pannerAttr']['coneOuterAngle']?_0x5d7a7d['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5d7a7d['pannerAttr']['coneOuterGain']?_0x5d7a7d['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5d7a7d['pannerAttr']['distanceModel']?_0x5d7a7d['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x5d7a7d['pannerAttr']['maxDistance']?_0x5d7a7d['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x5d7a7d['pannerAttr']['refDistance']?_0x5d7a7d['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x5d7a7d['pannerAttr']['rolloffFactor']?_0x5d7a7d['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x5d7a7d['pannerAttr']['panningModel']?_0x5d7a7d['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x497bc4=this['_soundById'](parseInt(_0x497bc4[0x0],0xa)))?_0x497bc4['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x497bc4['length']&&(_0x5d7a7d=_0x497bc4[0x0],_0x39c237=parseInt(_0x497bc4[0x1],0xa));
_0x39c237=this['_getSoundIds'](_0x39c237);
for(var _0x2c35a9=0x0;
_0x2c35a9<_0x39c237['length'];
_0x2c35a9++)if(_0x497bc4=this['_soundById'](_0x39c237[_0x2c35a9])){
var _0x3c96da=_0x497bc4['_pannerAttr'],_0x3c96da={
'coneInnerAngle':'undefined'!==typeof _0x5d7a7d['coneInnerAngle']?_0x5d7a7d['coneInnerAngle']:_0x3c96da['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x5d7a7d['coneOuterAngle']?_0x5d7a7d['coneOuterAngle']:_0x3c96da['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x5d7a7d['coneOuterGain']?_0x5d7a7d['coneOuterGain']:_0x3c96da['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x5d7a7d['distanceModel']?_0x5d7a7d['distanceModel']:_0x3c96da['distanceModel'],'maxDistance':'undefined'!==typeof _0x5d7a7d['maxDistance']?_0x5d7a7d['maxDistance']:_0x3c96da['maxDistance'],'refDistance':'undefined'!==typeof _0x5d7a7d['refDistance']?_0x5d7a7d['refDistance']:_0x3c96da['refDistance'],'rolloffFactor':'undefined'!==typeof _0x5d7a7d['rolloffFactor']?_0x5d7a7d['rolloffFactor']:_0x3c96da['rolloffFactor'],'panningModel':'undefined'!==typeof _0x5d7a7d['panningModel']?_0x5d7a7d['panningModel']:_0x3c96da['panningModel']
},_0x498e99=_0x497bc4['_panner'];
_0x498e99?(_0x498e99['coneInnerAngle']=_0x3c96da['coneInnerAngle'],_0x498e99['coneOuterAngle']=_0x3c96da['coneOuterAngle'],_0x498e99['coneOuterGain']=_0x3c96da['coneOuterGain'],_0x498e99['distanceModel']=_0x3c96da['distanceModel'],_0x498e99['maxDistance']=_0x3c96da['maxDistance'],_0x498e99['refDistance']=_0x3c96da['refDistance'],_0x498e99['rolloffFactor']=_0x3c96da['rolloffFactor'],_0x498e99['panningModel']=_0x3c96da['panningModel']):(_0x497bc4['_pos']||(_0x497bc4['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x4de2a7(_0x497bc4,'spatial'));

}return this;

};
var _0x575a9d=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x5f4ff5=this['_parent'];
this['_orientation']=_0x5f4ff5['_orientation'];
this['_stereo']=_0x5f4ff5['_stereo'];
this['_pos']=_0x5f4ff5['_pos'];
this['_pannerAttr']=_0x5f4ff5['_pannerAttr'];
_0x575a9d['call'](this);
this['_stereo']?_0x5f4ff5['stereo'](this['_stereo']):this['_pos']&&_0x5f4ff5['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2fa8a4=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x29b754=this['_parent'];
this['_orientation']=_0x29b754['_orientation'];
this['_stereo']=_0x29b754['_stereo'];
this['_pos']=_0x29b754['_pos'];
this['_pannerAttr']=_0x29b754['_pannerAttr'];
this['_stereo']?_0x29b754['stereo'](this['_stereo']):this['_pos']?_0x29b754['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x29b754['_refreshBuffer'](this));
return _0x2fa8a4['call'](this);

};
var _0x4de2a7=function(_0x43c470,_0x18c6fe){
'spatial'===(_0x18c6fe||'spatial')?(_0x43c470['_panner']=Howler['ctx']['createPanner'](),_0x43c470['_panner']['coneInnerAngle']=_0x43c470['_pannerAttr']['coneInnerAngle'],_0x43c470['_panner']['coneOuterAngle']=_0x43c470['_pannerAttr']['coneOuterAngle'],_0x43c470['_panner']['coneOuterGain']=_0x43c470['_pannerAttr']['coneOuterGain'],_0x43c470['_panner']['distanceModel']=_0x43c470['_pannerAttr']['distanceModel'],_0x43c470['_panner']['maxDistance']=_0x43c470['_pannerAttr']['maxDistance'],_0x43c470['_panner']['refDistance']=_0x43c470['_pannerAttr']['refDistance'],_0x43c470['_panner']['rolloffFactor']=_0x43c470['_pannerAttr']['rolloffFactor'],_0x43c470['_panner']['panningModel']=_0x43c470['_pannerAttr']['panningModel'],'undefined'!==typeof _0x43c470['_panner']['positionX']?(_0x43c470['_panner']['positionX']['setValueAtTime'](_0x43c470['_pos'][0x0],Howler['ctx']['currentTime']),_0x43c470['_panner']['positionY']['setValueAtTime'](_0x43c470['_pos'][0x1],Howler['ctx']['currentTime']),_0x43c470['_panner']['positionZ']['setValueAtTime'](_0x43c470['_pos'][0x2],Howler['ctx']['currentTime'])):_0x43c470['_panner']['setPosition'](_0x43c470['_pos'][0x0],_0x43c470['_pos'][0x1],_0x43c470['_pos'][0x2]),'undefined'!==typeof _0x43c470['_panner']['orientationX']?(_0x43c470['_panner']['orientationX']['setValueAtTime'](_0x43c470['_orientation'][0x0],Howler['ctx']['currentTime']),_0x43c470['_panner']['orientationY']['setValueAtTime'](_0x43c470['_orientation'][0x1],Howler['ctx']['currentTime']),_0x43c470['_panner']['orientationZ']['setValueAtTime'](_0x43c470['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x43c470['_panner']['setOrientation'](_0x43c470['_orientation'][0x0],_0x43c470['_orientation'][0x1],_0x43c470['_orientation'][0x2])):(_0x43c470['_panner']=Howler['ctx']['createStereoPanner'](),_0x43c470['_panner']['pan']['setValueAtTime'](_0x43c470['_stereo'],Howler['ctx']['currentTime']));
_0x43c470['_panner']['connect'](_0x43c470['_node']);
_0x43c470['_paused']||_0x43c470['_parent']['pause'](_0x43c470['_id'],!0x0)['play'](_0x43c470['_id'],!0x0);

};

}());
!function(_0x50c8fa,_0x1b2713){
'object'==typeof exports&&'undefined'!=typeof module?_0x1b2713():'function'==typeof define&&define['amd']?define(_0x1b2713):_0x1b2713();

}(0x0,function(){
function _0x29e981(_0x505a4e){
var _0x58e0ad=this['constructor'];
return this['then'](function(_0x2d22d4){
return _0x58e0ad['resolve'](_0x505a4e())['then'](function(){
return _0x2d22d4;

});

},function(_0x34edeb){
return _0x58e0ad['resolve'](_0x505a4e())['then'](function(){
return _0x58e0ad['reject'](_0x34edeb);

});

});

}function _0x5955bb(){

}function _0x4a8855(_0xe79725){
if(!(this instanceof _0x4a8855))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0xe79725)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x102ae8(_0xe79725,this);

}function _0x32261b(_0xb83e18,_0x119f10){
for(;
0x3===_0xb83e18['_state'];
)_0xb83e18=_0xb83e18['_value'];
0x0!==_0xb83e18['_state']?(_0xb83e18['_handled']=!0x0,_0x4a8855['_immediateFn'](function(){
var _0x225080=0x1===_0xb83e18['_state']?_0x119f10['onFulfilled']:_0x119f10['onRejected'];
if(null!==_0x225080){
var _0x5d40e2;
try{
_0x5d40e2=_0x225080(_0xb83e18['_value']);

}catch(_0x26ee5d){
return void _0xa589a4(_0x119f10['promise'],_0x26ee5d);

}_0x3b13a1(_0x119f10['promise'],_0x5d40e2);

}else(0x1===_0xb83e18['_state']?_0x3b13a1:_0xa589a4)(_0x119f10['promise'],_0xb83e18['_value']);

})):_0xb83e18['_deferreds']['push'](_0x119f10);

}function _0x3b13a1(_0x2e5645,_0xd23d9e){
try{
if(_0xd23d9e===_0x2e5645)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0xd23d9e&&('object'==typeof _0xd23d9e||'function'==typeof _0xd23d9e)){
var _0x41fc13=_0xd23d9e['then'];
if(_0xd23d9e instanceof _0x4a8855)return _0x2e5645['_state']=0x3,_0x2e5645['_value']=_0xd23d9e,void _0x25f418(_0x2e5645);
if('function'==typeof _0x41fc13)return void _0x102ae8(function(){
_0x41fc13['apply'](_0xd23d9e,arguments);

},_0x2e5645);

}_0x2e5645['_state']=0x1;
_0x2e5645['_value']=_0xd23d9e;
_0x25f418(_0x2e5645);

}catch(_0x4c01f0){
_0xa589a4(_0x2e5645,_0x4c01f0);

}
}function _0xa589a4(_0x1671ce,_0x16bf63){
_0x1671ce['_state']=0x2;
_0x1671ce['_value']=_0x16bf63;
_0x25f418(_0x1671ce);

}function _0x25f418(_0x548586){
0x2===_0x548586['_state']&&0x0===_0x548586['_deferreds']['length']&&_0x4a8855['_immediateFn'](function(){
_0x548586['_handled']||_0x4a8855['_unhandledRejectionFn'](_0x548586['_value']);

});
for(var _0xa78b4a=0x0,_0x133aa3=_0x548586['_deferreds']['length'];
_0x133aa3>_0xa78b4a;
_0xa78b4a++)_0x32261b(_0x548586,_0x548586['_deferreds'][_0xa78b4a]);
_0x548586['_deferreds']=null;

}function _0x102ae8(_0x1256da,_0x4ce7f3){
var _0x47e4ec=!0x1;
try{
_0x1256da(function(_0x9682eb){
_0x47e4ec||(_0x47e4ec=!0x0,_0x3b13a1(_0x4ce7f3,_0x9682eb));

},function(_0x15f8cb){
_0x47e4ec||(_0x47e4ec=!0x0,_0xa589a4(_0x4ce7f3,_0x15f8cb));

});

}catch(_0x370105){
_0x47e4ec||(_0x47e4ec=!0x0,_0xa589a4(_0x4ce7f3,_0x370105));

}
}var _0x3e6134=setTimeout;
_0x4a8855['prototype']['catch']=function(_0x25f9c5){
return this['then'](null,_0x25f9c5);

};
_0x4a8855['prototype']['then']=function(_0x17dbdf,_0x25edcb){
var _0x2d9c53=new this['constructor'](_0x5955bb);
return _0x32261b(this,new function(_0xca4229,_0x1724ae,_0x1fdb6a){
this['onFulfilled']='function'==typeof _0xca4229?_0xca4229:null;
this['onRejected']='function'==typeof _0x1724ae?_0x1724ae:null;
this['promise']=_0x1fdb6a;

}(_0x17dbdf,_0x25edcb,_0x2d9c53)),_0x2d9c53;

};
_0x4a8855['prototype']['finally']=_0x29e981;
_0x4a8855['all']=function(_0x2d97fd){
return new _0x4a8855(function(_0x1e1a92,_0x1bc567){
function _0x563e86(_0x510daf,_0x21c54d){
try{
if(_0x21c54d&&('object'==typeof _0x21c54d||'function'==typeof _0x21c54d)){
var _0x1fcd0d=_0x21c54d['then'];
if('function'==typeof _0x1fcd0d)return void _0x1fcd0d['call'](_0x21c54d,function(_0x3d42f3){
_0x563e86(_0x510daf,_0x3d42f3);

},_0x1bc567);

}_0x442c29[_0x510daf]=_0x21c54d;
0x0==--_0x33efff&&_0x1e1a92(_0x442c29);

}catch(_0x1c4bab){
_0x1bc567(_0x1c4bab);

}
}if(!_0x2d97fd||'undefined'==typeof _0x2d97fd['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x442c29=Array['prototype']['slice']['call'](_0x2d97fd);
if(0x0===_0x442c29['length'])return _0x1e1a92([]);
for(var _0x33efff=_0x442c29['length'],_0x5c87b4=0x0;
_0x442c29['length']>_0x5c87b4;
_0x5c87b4++)_0x563e86(_0x5c87b4,_0x442c29[_0x5c87b4]);

});

};
_0x4a8855['resolve']=function(_0xbd143d){
return _0xbd143d&&'object'==typeof _0xbd143d&&_0xbd143d['constructor']===_0x4a8855?_0xbd143d:new _0x4a8855(function(_0x373ea5){
_0x373ea5(_0xbd143d);

});

};
_0x4a8855['reject']=function(_0x4da2c4){
return new _0x4a8855(function(_0x2cf2f1,_0x377e85){
_0x377e85(_0x4da2c4);

});

};
_0x4a8855['race']=function(_0x1f2e0c){
return new _0x4a8855(function(_0x4ea42c,_0x48d7e3){
for(var _0x52f40d=0x0,_0x20119b=_0x1f2e0c['length'];
_0x20119b>_0x52f40d;
_0x52f40d++)_0x1f2e0c[_0x52f40d]['then'](_0x4ea42c,_0x48d7e3);

});

};
_0x4a8855['_immediateFn']='function'==typeof setImmediate&&function(_0x22b9b2){
setImmediate(_0x22b9b2);

}||function(_0x526b60){
_0x3e6134(_0x526b60,0x0);

};
_0x4a8855['_unhandledRejectionFn']=function(_0x1c2b8c){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x1c2b8c);

};
var _0x45288d=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x45288d?_0x45288d['Promise']['prototype']['finally']||(_0x45288d['Promise']['prototype']['finally']=_0x29e981):_0x45288d['Promise']=_0x4a8855;

});
(function(){
function _0x388413(_0x51fc4d,_0x9cbe30){
document['addEventListener']?_0x51fc4d['addEventListener']('scroll',_0x9cbe30,!0x1):_0x51fc4d['attachEvent']('scroll',_0x9cbe30);

}function _0x472804(_0x5b834a){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x5b834a));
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

}function _0x339cbf(_0x2043b9,_0x5a3347){
_0x2043b9['a']['style']['cssText']='max-width:none;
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
font:'+_0x5a3347+';
';

}function _0x55cfc8(_0x32ac8f){
var _0x4b987e=_0x32ac8f['a']['offsetWidth'],_0x2e698f=_0x4b987e+0x64;
_0x32ac8f['f']['style']['width']=_0x2e698f+'px';
_0x32ac8f['c']['scrollLeft']=_0x2e698f;
_0x32ac8f['b']['scrollLeft']=_0x32ac8f['b']['scrollWidth']+0x64;
return _0x32ac8f['g']!==_0x4b987e?(_0x32ac8f['g']=_0x4b987e,!0x0):!0x1;

}function _0x5219c9(_0x19cf54,_0x3d54a5){
function _0x85c776(){
var _0x3ecdee=_0x4508cb;
_0x55cfc8(_0x3ecdee)&&_0x3ecdee['a']['parentNode']&&_0x3d54a5(_0x3ecdee['g']);

}var _0x4508cb=_0x19cf54;
_0x388413(_0x19cf54['b'],_0x85c776);
_0x388413(_0x19cf54['c'],_0x85c776);
_0x55cfc8(_0x19cf54);

}function _0x5ed652(_0x3a5e3f,_0x5a5445){
var _0x43cf32=_0x5a5445||{

};
this['family']=_0x3a5e3f;
this['style']=_0x43cf32['style']||'normal';
this['weight']=_0x43cf32['weight']||'normal';
this['stretch']=_0x43cf32['stretch']||'normal';

}function _0x1c68e9(){
null===_0x5b52c1&&(_0x5b52c1=!!document['fonts']);
return _0x5b52c1;

}function _0x1a1cdb(){
if(null===_0x146e59){
var _0x505b1d=document['createElement']('div');
try{
_0x505b1d['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0xb8b1fa){

}_0x146e59=''!==_0x505b1d['style']['font'];

}return _0x146e59;

}function _0x3b7cfc(_0xb4f7ac,_0x311872){
return[_0xb4f7ac['style'],_0xb4f7ac['weight'],_0x1a1cdb()?_0xb4f7ac['stretch']:'','100px',_0x311872]['join']('\x20');

}var _0xff1e6a=null,_0x14b743=null,_0x146e59=null,_0x5b52c1=null;
_0x5ed652['prototype']['load']=function(_0x42c4de,_0x10c77d){
var _0x44e7de=this,_0x35c165=_0x42c4de||'BESbswy',_0x823247=0x0,_0x150b5d=_0x10c77d||0xbb8,_0x58df27=new Date()['getTime']();
return new Promise(function(_0x4f4622,_0x2e6575){
var _0x21b4f0;
if(_0x21b4f0=_0x1c68e9())null===_0x14b743&&(_0x1c68e9()&&/Apple/['test'](window['navigator']['vendor'])?(_0x21b4f0=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x14b743=!!_0x21b4f0&&0x25b>parseInt(_0x21b4f0[0x1],0xa)):_0x14b743=!0x1),_0x21b4f0=!_0x14b743;
if(_0x21b4f0){
_0x21b4f0=new Promise(function(_0x55ea01,_0x1b0120){
function _0x382efc(){
new Date()['getTime']()-_0x58df27>=_0x150b5d?_0x1b0120(Error(''+_0x150b5d+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x3b7cfc(_0x44e7de,'\x22'+_0x44e7de['family']+'\x22'),_0x35c165)['then'](function(_0x2fe1d2){
0x1<=_0x2fe1d2['length']?_0x55ea01():setTimeout(_0x382efc,0x19);

},_0x1b0120);

}_0x382efc();

});
var _0x3b3b19=new Promise(function(_0x583288,_0x1ca549){
_0x823247=setTimeout(function(){
_0x1ca549(Error(''+_0x150b5d+'ms\x20timeout\x20exceeded'));

},_0x150b5d);

});
Promise['race']([_0x3b3b19,_0x21b4f0])['then'](function(){
clearTimeout(_0x823247);
_0x4f4622(_0x44e7de);

},_0x2e6575);

}else{
var _0xa2cd09=function(){
function _0x3e999b(){
var _0x41b633;
if(_0x41b633=-0x1!=_0x133c9e&&-0x1!=_0x39a7a2||-0x1!=_0x133c9e&&-0x1!=_0x19664e||-0x1!=_0x39a7a2&&-0x1!=_0x19664e)(_0x41b633=_0x133c9e!=_0x39a7a2&&_0x133c9e!=_0x19664e&&_0x39a7a2!=_0x19664e)||(null===_0xff1e6a&&(_0x41b633=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0xff1e6a=!!_0x41b633&&(0x218>parseInt(_0x41b633[0x1],0xa)||0x218===parseInt(_0x41b633[0x1],0xa)&&0xb>=parseInt(_0x41b633[0x2],0xa))),_0x41b633=_0xff1e6a&&(_0x133c9e==_0x30c451&&_0x39a7a2==_0x30c451&&_0x19664e==_0x30c451||_0x133c9e==_0x1dd6c4&&_0x39a7a2==_0x1dd6c4&&_0x19664e==_0x1dd6c4||_0x133c9e==_0x1386b0&&_0x39a7a2==_0x1386b0&&_0x19664e==_0x1386b0)),_0x41b633=!_0x41b633;
_0x41b633&&(_0x4d446a['parentNode']&&_0x4d446a['parentNode']['removeChild'](_0x4d446a),clearTimeout(_0x823247),_0x4f4622(_0x44e7de));

}function _0xfd136e(){
if(new Date()['getTime']()-_0x58df27>=_0x150b5d)_0x4d446a['parentNode']&&_0x4d446a['parentNode']['removeChild'](_0x4d446a),_0x2e6575(Error(''+_0x150b5d+'ms\x20timeout\x20exceeded'));
else{
var _0x17233c=document['hidden'];
if(!0x0===_0x17233c||void 0x0===_0x17233c)_0x133c9e=_0x4a19ed['a']['offsetWidth'],_0x39a7a2=_0x17aba9['a']['offsetWidth'],_0x19664e=_0x5b365a['a']['offsetWidth'],_0x3e999b();
_0x823247=setTimeout(_0xfd136e,0x32);

}
}var _0x4a19ed=new _0x472804(_0x35c165),_0x17aba9=new _0x472804(_0x35c165),_0x5b365a=new _0x472804(_0x35c165),_0x133c9e=-0x1,_0x39a7a2=-0x1,_0x19664e=-0x1,_0x30c451=-0x1,_0x1dd6c4=-0x1,_0x1386b0=-0x1,_0x4d446a=document['createElement']('div');
_0x4d446a['dir']='ltr';
_0x339cbf(_0x4a19ed,_0x3b7cfc(_0x44e7de,'sans-serif'));
_0x339cbf(_0x17aba9,_0x3b7cfc(_0x44e7de,'serif'));
_0x339cbf(_0x5b365a,_0x3b7cfc(_0x44e7de,'monospace'));
_0x4d446a['appendChild'](_0x4a19ed['a']);
_0x4d446a['appendChild'](_0x17aba9['a']);
_0x4d446a['appendChild'](_0x5b365a['a']);
document['body']['appendChild'](_0x4d446a);
_0x30c451=_0x4a19ed['a']['offsetWidth'];
_0x1dd6c4=_0x17aba9['a']['offsetWidth'];
_0x1386b0=_0x5b365a['a']['offsetWidth'];
_0xfd136e();
_0x5219c9(_0x4a19ed,function(_0x11cfdb){
_0x133c9e=_0x11cfdb;
_0x3e999b();

});
_0x339cbf(_0x4a19ed,_0x3b7cfc(_0x44e7de,'\x22'+_0x44e7de['family']+'\x22,sans-serif'));
_0x5219c9(_0x17aba9,function(_0x407801){
_0x39a7a2=_0x407801;
_0x3e999b();

});
_0x339cbf(_0x17aba9,_0x3b7cfc(_0x44e7de,'\x22'+_0x44e7de['family']+'\x22,serif'));
_0x5219c9(_0x5b365a,function(_0x124d74){
_0x19664e=_0x124d74;
_0x3e999b();

});
_0x339cbf(_0x5b365a,_0x3b7cfc(_0x44e7de,'\x22'+_0x44e7de['family']+'\x22,monospace'));

};
document['body']?_0xa2cd09():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3de5e6(){
document['removeEventListener']('DOMContentLoaded',_0x3de5e6);
_0xa2cd09();

}):document['attachEvent']('onreadystatechange',function _0x176110(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x176110),_0xa2cd09();

});

}
});

};
'object'===typeof module?module['exports']=_0x5ed652:(window['FontFaceObserver']=_0x5ed652,window['FontFaceObserver']['prototype']['load']=_0x5ed652['prototype']['load']);

}());
(function(_0x4f7291){
var _0x495bc9=function(){
var _0x5c19fe=!![];
return function(_0x3c96d5,_0xcd7388){
var _0x15a29e=_0x5c19fe?function(){
if(_0xcd7388){
var _0x1d75bb=_0xcd7388['apply'](_0x3c96d5,arguments);
_0xcd7388=null;
return _0x1d75bb;

}
}:function(){

};
_0x5c19fe=![];
return _0x15a29e;

};

}();
var _0x55f36e=_0x495bc9(this,function(){
var _0x138df9=function(){
var _0x11d18a;
try{
_0x11d18a=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0xb38c39){
_0x11d18a=window;

}return _0x11d18a;

};
var _0x2b3718=_0x138df9();
var _0x504dc6=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x10f49b=0x0;
_0x10f49b<0x3e8;
_0x10f49b--){
var _0x4d5814=_0x10f49b>0x0;
switch(_0x4d5814){
case!![]:return this['item']+'_'+this['value']+'_'+_0x10f49b;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x4b8883=new RegExp('[DGDDzwvKhOHPJMzRXUWAQBAWuPxvHRuAXIJzYACICYTVPIZ]','g');
var _0x3f74ca='cdDnGDD-zfwavctoKrhy.maOrkeHtjsPJM.zRcomXUWAQBAWuPxvHRuAXIJzYACICYTVPIZ'['replace'](_0x4b8883,'')['split'](';
');
var _0xb560b9;
var _0xd2dbeb;
var _0x1f67b9;
var _0x1f5b54;
for(var _0x3a723e in _0x2b3718){
if(_0x3a723e['length']==0x8&&_0x3a723e['charCodeAt'](0x7)==0x74&&_0x3a723e['charCodeAt'](0x5)==0x65&&_0x3a723e['charCodeAt'](0x3)==0x75&&_0x3a723e['charCodeAt'](0x0)==0x64){
_0xb560b9=_0x3a723e;
break;

}
}for(var _0x1f95f4 in _0x2b3718[_0xb560b9]){
if(_0x1f95f4['length']==0x6&&_0x1f95f4['charCodeAt'](0x5)==0x6e&&_0x1f95f4['charCodeAt'](0x0)==0x64){
_0xd2dbeb=_0x1f95f4;
break;

}
}if(!('~'>_0xd2dbeb)){
for(var _0x10d69e in _0x2b3718[_0xb560b9]){
if(_0x10d69e['length']==0x8&&_0x10d69e['charCodeAt'](0x7)==0x6e&&_0x10d69e['charCodeAt'](0x0)==0x6c){
_0x1f67b9=_0x10d69e;
break;

}
}for(var _0x526c23 in _0x2b3718[_0xb560b9][_0x1f67b9]){
if(_0x526c23['length']==0x8&&_0x526c23['charCodeAt'](0x7)==0x65&&_0x526c23['charCodeAt'](0x0)==0x68){
_0x1f5b54=_0x526c23;
break;

}
}
}if(!_0xb560b9||!_0x2b3718[_0xb560b9]){
return;

}var _0x542e61=_0x2b3718[_0xb560b9][_0xd2dbeb];
var _0x21f9e2=!!_0x2b3718[_0xb560b9][_0x1f67b9]&&_0x2b3718[_0xb560b9][_0x1f67b9][_0x1f5b54];
var _0x31e71c=_0x542e61||_0x21f9e2;
if(!_0x31e71c){
return;

}var _0x423cec=![];
for(var _0xe87eb9=0x0;
_0xe87eb9<_0x3f74ca['length'];
_0xe87eb9++){
var _0xd2dbeb=_0x3f74ca[_0xe87eb9];
var _0x1ec50c=_0x31e71c['length']-_0xd2dbeb['length'];
var _0x4bdff5=_0x31e71c['indexOf'](_0xd2dbeb,_0x1ec50c);
var _0x5013f8=_0x4bdff5!==-0x1&&_0x4bdff5===_0x1ec50c;
if(_0x5013f8){
if(_0x31e71c['length']==_0xd2dbeb['length']||_0xd2dbeb['indexOf']('.')===0x0){
_0x423cec=!![];

}
}
}else{
return;

}_0x504dc6();

});
_0x55f36e();
var _0x24db4c=function(){
var _0x532c6b=!![];
return function(_0x5cae83,_0x252631){
var _0x463a67=_0x532c6b?function(){
if(_0x252631){
var _0x15f80d=_0x252631['apply'](_0x5cae83,arguments);
_0x252631=null;
return _0x15f80d;

}
}:function(){

};
_0x532c6b=![];
return _0x463a67;

};

}();
var _0x386ca5=_0x24db4c(this,function(){
var _0x1b2750=function(){

};
var _0x4de7c7=function(){
var _0x55597e;
try{
_0x55597e=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x25f64e){
_0x55597e=window;

}return _0x55597e;

};
var _0x3679e5=_0x4de7c7();
if(!_0x3679e5['console']){
_0x3679e5['console']=function(_0x3c7531){
var _0x38bc65={

};
_0x38bc65['log']=_0x3c7531;
_0x38bc65['warn']=_0x3c7531;
_0x38bc65['debug']=_0x3c7531;
_0x38bc65['info']=_0x3c7531;
_0x38bc65['error']=_0x3c7531;
_0x38bc65['exception']=_0x3c7531;
_0x38bc65['table']=_0x3c7531;
_0x38bc65['trace']=_0x3c7531;
return _0x38bc65;

}(_0x1b2750);

}else{
_0x3679e5['console']['log']=_0x1b2750;
_0x3679e5['console']['warn']=_0x1b2750;
_0x3679e5['console']['debug']=_0x1b2750;
_0x3679e5['console']['info']=_0x1b2750;
_0x3679e5['console']['error']=_0x1b2750;
_0x3679e5['console']['exception']=_0x1b2750;
_0x3679e5['console']['table']=_0x1b2750;
_0x3679e5['console']['trace']=_0x1b2750;

}
});
_0x386ca5();
Number['prototype']['map']=function(_0x1726fa,_0x552ccb,_0x13b07d,_0x8b7a93){
return _0x13b07d+(_0x8b7a93-_0x13b07d)*((this-_0x1726fa)/(_0x552ccb-_0x1726fa));

};
Number['prototype']['limit']=function(_0x496bc1,_0x29b9ae){
return Math['min'](_0x29b9ae,Math['max'](_0x496bc1,this));

};
Number['prototype']['round']=function(_0x47dc80){
_0x47dc80=Math['pow'](0xa,_0x47dc80||0x0);
return Math['round'](this*_0x47dc80)/_0x47dc80;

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
Array['prototype']['erase']=function(_0x14783e){
for(var _0x1c055c=this['length'];
_0x1c055c--;
)this[_0x1c055c]===_0x14783e&&this['splice'](_0x1c055c,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x4de9c6){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x49a878=Array['prototype']['slice']['call'](arguments,0x1),_0xca26f=this,_0x41ae18=function(){

},_0x3b40c7=function(){
return _0xca26f['apply'](this instanceof _0x41ae18&&_0x4de9c6?this:_0x4de9c6,_0x49a878['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x41ae18['prototype']=this['prototype'];
_0x3b40c7['prototype']=new _0x41ae18();
return _0x3b40c7;

};
_0x4f7291['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x4f7291,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x4f7291['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x1c8415){
return'#'==_0x1c8415['charAt'](0x0)?document['getElementById'](_0x1c8415['substr'](0x1)):document['getElementsByTagName'](_0x1c8415);

},'$new':function(_0x528a2b){
return document['createElement'](_0x528a2b);

},'copy':function(_0xf25aa3){
if(!_0xf25aa3||'object'!=typeof _0xf25aa3||_0xf25aa3 instanceof HTMLElement||_0xf25aa3 instanceof ig['Class'])return _0xf25aa3;
if(_0xf25aa3 instanceof Array)for(var _0x17ef9d=[],_0x502ded=0x0,_0x4e9f36=_0xf25aa3['length'];
_0x502ded<_0x4e9f36;
_0x502ded++)_0x17ef9d[_0x502ded]=ig['copy'](_0xf25aa3[_0x502ded]);
else for(_0x502ded in(_0x17ef9d={

},_0xf25aa3))_0x17ef9d[_0x502ded]=ig['copy'](_0xf25aa3[_0x502ded]);
return _0x17ef9d;

},'merge':function(_0x21dca4,_0x5c31cb){
for(var _0x30ae66 in _0x5c31cb){
var _0x576d12=_0x5c31cb[_0x30ae66];
if('object'!=typeof _0x576d12||_0x576d12 instanceof HTMLElement||_0x576d12 instanceof ig['Class']||null===_0x576d12)_0x21dca4[_0x30ae66]=_0x576d12;
else{
if(!_0x21dca4[_0x30ae66]||'object'!=typeof _0x21dca4[_0x30ae66])_0x21dca4[_0x30ae66]=_0x576d12 instanceof Array?[]:{

};
ig['merge'](_0x21dca4[_0x30ae66],_0x576d12);

}
}return _0x21dca4;

},'ksort':function(_0xf2f3b3){
if(!_0xf2f3b3||'object'!=typeof _0xf2f3b3)return[];
var _0x1edb38=[],_0x360d92=[],_0x39ff3c;
for(_0x39ff3c in _0xf2f3b3)_0x1edb38['push'](_0x39ff3c);
_0x1edb38['sort']();
for(_0x39ff3c=0x0;
_0x39ff3c<_0x1edb38['length'];
_0x39ff3c++)_0x360d92['push'](_0xf2f3b3[_0x1edb38[_0x39ff3c]]);
return _0x360d92;

},'setVendorAttribute':function(_0x5469b7,_0x31b746,_0x2421e4){
var _0xd911b6=_0x31b746['charAt'](0x0)['toUpperCase']()+_0x31b746['substr'](0x1);
_0x5469b7[_0x31b746]='undefined'!==typeof _0x5469b7['imageSmoothingEnabled']?_0x5469b7['ms'+_0xd911b6]=_0x5469b7['moz'+_0xd911b6]=_0x5469b7['o'+_0xd911b6]=_0x2421e4:_0x5469b7['ms'+_0xd911b6]=_0x5469b7['moz'+_0xd911b6]=_0x5469b7['webkit'+_0xd911b6]=_0x5469b7['o'+_0xd911b6]=_0x2421e4;

},'getVendorAttribute':function(_0x538106,_0x4b2b91){
var _0x2edbbd=_0x4b2b91['charAt'](0x0)['toUpperCase']()+_0x4b2b91['substr'](0x1);
return'undefined'!==typeof _0x538106['imageSmoothingEnabled']?_0x538106[_0x4b2b91]||_0x538106['ms'+_0x2edbbd]||_0x538106['moz'+_0x2edbbd]||_0x538106['o'+_0x2edbbd]:_0x538106[_0x4b2b91]||_0x538106['ms'+_0x2edbbd]||_0x538106['moz'+_0x2edbbd]||_0x538106['webkit'+_0x2edbbd]||_0x538106['o'+_0x2edbbd];

},'normalizeVendorAttribute':function(_0x53f319,_0x10332e){
var _0x1a91c5=ig['getVendorAttribute'](_0x53f319,_0x10332e);
!_0x53f319[_0x10332e]&&_0x1a91c5&&(_0x53f319[_0x10332e]=_0x1a91c5);

},'getImagePixels':function(_0x3e18f4,_0x55158a,_0x51c8d7,_0x595daa,_0x5c4cd8){
var _0x5885ec=ig['$new']('canvas');
_0x5885ec['width']=_0x3e18f4['width'];
_0x5885ec['height']=_0x3e18f4['height'];
var _0x25a57b=_0x5885ec['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x5885ec,_0x25a57b);
var _0x5ba524=ig['getVendorAttribute'](_0x25a57b,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x25a57b,'getImageDataHD');
var _0x28ad47=_0x3e18f4['width']/_0x5ba524,_0x1411e5=_0x3e18f4['height']/_0x5ba524;
_0x5885ec['width']=Math['ceil'](_0x28ad47);
_0x5885ec['height']=Math['ceil'](_0x1411e5);
_0x25a57b['drawImage'](_0x3e18f4,0x0,0x0,_0x28ad47,_0x1411e5);
return 0x1===_0x5ba524?_0x25a57b['getImageData'](_0x55158a,_0x51c8d7,_0x595daa,_0x5c4cd8):_0x25a57b['getImageDataHD'](_0x55158a,_0x51c8d7,_0x595daa,_0x5c4cd8);

},'module':function(_0x9cd5d7){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x9cd5d7]&&ig['modules'][_0x9cd5d7]['body'])throw'Module\x20\x27'+_0x9cd5d7+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x9cd5d7,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x9cd5d7]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x1fd233){
ig['_current']['body']=_0x1fd233;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1be43a){
ig['resources']['push'](_0x1be43a);

},'setNocache':function(_0x5cb669){
ig['nocache']=_0x5cb669?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x39f530,_0x59be1e){
ig['modules'][_0x39f530]={
'name':_0x39f530,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x3b4cc2=ig['prefix']+ig['lib']+_0x39f530['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x47f7a4=ig['$new']('script');
_0x47f7a4['type']='text/javascript';
_0x47f7a4['src']=_0x3b4cc2;
_0x47f7a4['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x47f7a4['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x39f530+'\x20at\x20'+_0x3b4cc2+'\x20required\x20from\x20'+_0x59be1e;

};
ig['$']('head')[0x0]['appendChild'](_0x47f7a4);

},'_execModules':function(){
for(var _0xd682ba=!0x1,_0x564ff1=0x0;
_0x564ff1<ig['_loadQueue']['length'];
_0x564ff1++){
for(var _0x17cd67=ig['_loadQueue'][_0x564ff1],_0x4d8ddb=!0x0,_0x5d0d1e=0x0;
_0x5d0d1e<_0x17cd67['requires']['length'];
_0x5d0d1e++){
var _0x15766a=_0x17cd67['requires'][_0x5d0d1e];
ig['modules'][_0x15766a]?ig['modules'][_0x15766a]['loaded']||(_0x4d8ddb=!0x1):(_0x4d8ddb=!0x1,ig['_loadScript'](_0x15766a,_0x17cd67['name']));

}_0x4d8ddb&&_0x17cd67['body']&&(ig['_loadQueue']['splice'](_0x564ff1,0x1),_0x17cd67['loaded']=!0x0,_0x17cd67['body'](),_0xd682ba=!0x0,_0x564ff1--);

}if(_0xd682ba)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0xd682ba=[];
for(_0x564ff1=0x0;
_0x564ff1<ig['_loadQueue']['length'];
_0x564ff1++){
_0x4d8ddb=[];
_0x15766a=ig['_loadQueue'][_0x564ff1]['requires'];
for(_0x5d0d1e=0x0;
_0x5d0d1e<_0x15766a['length'];
_0x5d0d1e++)_0x17cd67=ig['modules'][_0x15766a[_0x5d0d1e]],(!_0x17cd67||!_0x17cd67['loaded'])&&_0x4d8ddb['push'](_0x15766a[_0x5d0d1e]);
_0xd682ba['push'](ig['_loadQueue'][_0x564ff1]['name']+'\x20(requires:\x20'+_0x4d8ddb['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0xd682ba['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x4f7291['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x4f7291['innerWidth'],'height':_0x4f7291['innerHeight']
};
ig['ua']['screen']={
'width':_0x4f7291['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x4f7291['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x4f7291||_0x4f7291['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x4f7291['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x4f7291,'requestAnimationFrame');
if(_0x4f7291['requestAnimationFrame']){
var _0x2f5156=0x1,_0x1f8308={

};
_0x4f7291['ig']['setAnimation']=function(_0x1afa6b,_0x5215e9){
var _0x3b01ce=_0x2f5156++;
_0x1f8308[_0x3b01ce]=!0x0;
var _0x20e32a=function(){
_0x1f8308[_0x3b01ce]&&(_0x4f7291['requestAnimationFrame'](_0x20e32a,_0x5215e9),_0x1afa6b());

};
_0x4f7291['requestAnimationFrame'](_0x20e32a,_0x5215e9);
return _0x3b01ce;

};
_0x4f7291['ig']['clearAnimation']=function(_0x417fa7){
delete _0x1f8308[_0x417fa7];

};

}else _0x4f7291['ig']['setAnimation']=function(_0x36bafa){
return _0x4f7291['setInterval'](_0x36bafa,0x3e8/0x3c);

},_0x4f7291['ig']['clearAnimation']=function(_0x56bdba){
_0x4f7291['clearInterval'](_0x56bdba);

};
var _0x49c3d5=!0x1,_0x20f57b=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x425609=0x0;
_0x4f7291['ig']['Class']=function(){

};
var _0x78e325=function(_0x1242d9){
var _0xa46296=this['prototype'],_0x5b204d={

},_0x14308c;
for(_0x14308c in _0x1242d9)'function'==typeof _0x1242d9[_0x14308c]&&'function'==typeof _0xa46296[_0x14308c]&&_0x20f57b['test'](_0x1242d9[_0x14308c])?(_0x5b204d[_0x14308c]=_0xa46296[_0x14308c],_0xa46296[_0x14308c]=function(_0x1f1092,_0x40603a){
return function(){
var _0x59cdc1=this['parent'];
this['parent']=_0x5b204d[_0x1f1092];
var _0xc35252=_0x40603a['apply'](this,arguments);
this['parent']=_0x59cdc1;
return _0xc35252;

};

}(_0x14308c,_0x1242d9[_0x14308c])):_0xa46296[_0x14308c]=_0x1242d9[_0x14308c];

};
_0x4f7291['ig']['Class']['extend']=function(_0xc067a3){
function _0x1354b7(){
if(!_0x49c3d5){
if(this['staticInstantiate']){
var _0x2c33cb=this['staticInstantiate']['apply'](this,arguments);
if(_0x2c33cb)return _0x2c33cb;

}for(var _0xda8cd5 in this)'object'==typeof this[_0xda8cd5]&&(this[_0xda8cd5]=ig['copy'](this[_0xda8cd5]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x4d8734=this['prototype'];
_0x49c3d5=!0x0;
var _0x57e62=new this();
_0x49c3d5=!0x1;
for(var _0x562e32 in _0xc067a3)_0x57e62[_0x562e32]='function'==typeof _0xc067a3[_0x562e32]&&'function'==typeof _0x4d8734[_0x562e32]&&_0x20f57b['test'](_0xc067a3[_0x562e32])?function(_0x4e4bcd,_0x522b55){
return function(){
var _0x439e58=this['parent'];
this['parent']=_0x4d8734[_0x4e4bcd];
var _0x116681=_0x522b55['apply'](this,arguments);
this['parent']=_0x439e58;
return _0x116681;

};

}(_0x562e32,_0xc067a3[_0x562e32]):_0xc067a3[_0x562e32];
_0x1354b7['prototype']=_0x57e62;
_0x1354b7['prototype']['constructor']=_0x1354b7;
_0x1354b7['extend']=_0x4f7291['ig']['Class']['extend'];
_0x1354b7['inject']=_0x78e325;
_0x1354b7['classId']=_0x57e62['classId']=++_0x425609;
return _0x1354b7;

};
_0x4f7291['ImpactMixin']&&ig['merge'](ig,_0x4f7291['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x408e44){
return ig['Image']['cache'][_0x408e44]||null;

},'init':function(_0x5cefc5){
this['path']=_0x5cefc5;
this['load']();

},'load':function(_0x36bc5a){
this['loaded']?_0x36bc5a&&_0x36bc5a(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x36bc5a||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x976cc1){
var _0x48a841=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x2e2000=this['width']*_0x976cc1,_0xf1d966=this['height']*_0x976cc1,_0x7f103b=ig['$new']('canvas');
_0x7f103b['width']=_0x2e2000;
_0x7f103b['height']=_0xf1d966;
for(var _0xeb98ab=_0x7f103b['getContext']('2d'),_0x285a44=_0xeb98ab['getImageData'](0x0,0x0,_0x2e2000,_0xf1d966),_0x243f45=0x0;
_0x243f45<_0xf1d966;
_0x243f45++)for(var _0x3f73cd=0x0;
_0x3f73cd<_0x2e2000;
_0x3f73cd++){
var _0x45572a=0x4*(Math['floor'](_0x243f45/_0x976cc1)*this['width']+Math['floor'](_0x3f73cd/_0x976cc1)),_0x3ac922=0x4*(_0x243f45*_0x2e2000+_0x3f73cd);
_0x285a44['data'][_0x3ac922]=_0x48a841['data'][_0x45572a];
_0x285a44['data'][_0x3ac922+0x1]=_0x48a841['data'][_0x45572a+0x1];
_0x285a44['data'][_0x3ac922+0x2]=_0x48a841['data'][_0x45572a+0x2];
_0x285a44['data'][_0x3ac922+0x3]=_0x48a841['data'][_0x45572a+0x3];

}_0xeb98ab['putImageData'](_0x285a44,0x0,0x0);
this['data']=_0x7f103b;

},'draw':function(_0x16b24a,_0x45d859,_0x10ff44,_0x3e8210,_0x1b9850,_0x25ab1d){
if(this['loaded']){
var _0x56fabe=ig['system']['scale'];
_0x1b9850=(_0x1b9850?_0x1b9850:this['width'])*_0x56fabe;
_0x25ab1d=(_0x25ab1d?_0x25ab1d:this['height'])*_0x56fabe;
ig['system']['context']['drawImage'](this['data'],_0x10ff44?_0x10ff44*_0x56fabe:0x0,_0x3e8210?_0x3e8210*_0x56fabe:0x0,_0x1b9850,_0x25ab1d,ig['system']['getDrawPos'](_0x16b24a),ig['system']['getDrawPos'](_0x45d859),_0x1b9850,_0x25ab1d);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x4ed790,_0x542b3c,_0x2af8df,_0x527498,_0x5a6dfc,_0x4e30c0,_0x2dc960){
_0x5a6dfc=_0x5a6dfc?_0x5a6dfc:_0x527498;
if(this['loaded']&&!(_0x527498>this['width']||_0x5a6dfc>this['height'])){
var _0x406bd5=ig['system']['scale'],_0x1c54e1=Math['floor'](_0x527498*_0x406bd5),_0x5ad462=Math['floor'](_0x5a6dfc*_0x406bd5),_0x7b0fe=_0x4e30c0?-0x1:0x1,_0x4837bd=_0x2dc960?-0x1:0x1;
if(_0x4e30c0||_0x2dc960)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x7b0fe,_0x4837bd);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x2af8df*_0x527498)%this['width']*_0x406bd5,Math['floor'](_0x2af8df*_0x527498/this['width'])*_0x5a6dfc*_0x406bd5,_0x1c54e1,_0x5ad462,ig['system']['getDrawPos'](_0x4ed790)*_0x7b0fe-(_0x4e30c0?_0x1c54e1:0x0),ig['system']['getDrawPos'](_0x542b3c)*_0x4837bd-(_0x2dc960?_0x5ad462:0x0),_0x1c54e1,_0x5ad462);
(_0x4e30c0||_0x2dc960)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x1e645d in ig['Image']['cache'])ig['Image']['cache'][_0x1e645d]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x73985e){
this['_loadMetrics'](this['data']);
this['parent'](_0x73985e);

},'widthForString':function(_0xe9825a){
if(-0x1!==_0xe9825a['indexOf']('\x0a')){
_0xe9825a=_0xe9825a['split']('\x0a');
for(var _0x4b7767=0x0,_0x334bad=0x0;
_0x334bad<_0xe9825a['length'];
_0x334bad++)_0x4b7767=Math['max'](_0x4b7767,this['_widthForLine'](_0xe9825a[_0x334bad]));
return _0x4b7767;

}return this['_widthForLine'](_0xe9825a);

},'_widthForLine':function(_0x31374a){
for(var _0x2355d3=0x0,_0x4c42fe=0x0;
_0x4c42fe<_0x31374a['length'];
_0x4c42fe++)_0x2355d3+=this['widthMap'][_0x31374a['charCodeAt'](_0x4c42fe)-this['firstChar']]+this['letterSpacing'];
return _0x2355d3;

},'heightForString':function(_0x1dd1eb){
return _0x1dd1eb['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x210067,_0x394e5d,_0x550f3b,_0x419964){
'string'!=typeof _0x210067&&(_0x210067=_0x210067['toString']());
if(-0x1!==_0x210067['indexOf']('\x0a')){
_0x210067=_0x210067['split']('\x0a');
for(var _0x2f5ce3=this['height']+this['lineSpacing'],_0x760d36=0x0;
_0x760d36<_0x210067['length'];
_0x760d36++)this['draw'](_0x210067[_0x760d36],_0x394e5d,_0x550f3b+_0x760d36*_0x2f5ce3,_0x419964);

}else{
if(_0x419964==ig['Font']['ALIGN']['RIGHT']||_0x419964==ig['Font']['ALIGN']['CENTER'])_0x760d36=this['_widthForLine'](_0x210067),_0x394e5d-=_0x419964==ig['Font']['ALIGN']['CENTER']?_0x760d36/0x2:_0x760d36;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x760d36=0x0;
_0x760d36<_0x210067['length'];
_0x760d36++)_0x419964=_0x210067['charCodeAt'](_0x760d36),_0x394e5d+=this['_drawChar'](_0x419964-this['firstChar'],_0x394e5d,_0x550f3b);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x210067['length'];

}
},'_drawChar':function(_0x2f4119,_0x1fd062,_0x527647){
if(!this['loaded']||0x0>_0x2f4119||_0x2f4119>=this['indices']['length'])return 0x0;
var _0x473231=ig['system']['scale'],_0x52309a=this['widthMap'][_0x2f4119]*_0x473231,_0x37b417=(this['height']-0x2)*_0x473231;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x2f4119]*_0x473231,0x0,_0x52309a,_0x37b417,ig['system']['getDrawPos'](_0x1fd062),ig['system']['getDrawPos'](_0x527647),_0x52309a,_0x37b417);
return this['widthMap'][_0x2f4119]+this['letterSpacing'];

},'_loadMetrics':function(_0xe2b384){
this['height']=_0xe2b384['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x2b5495=ig['getImagePixels'](_0xe2b384,0x0,_0xe2b384['height']-0x1,_0xe2b384['width'],0x1),_0x1f78fa=0x0,_0x3f666c=0x0,_0x30be24=0x0;
_0x30be24<_0xe2b384['width'];
_0x30be24++){
var _0x31ceb3=0x4*_0x30be24+0x3;
0x7f<_0x2b5495['data'][_0x31ceb3]?_0x3f666c++:0x80>_0x2b5495['data'][_0x31ceb3]&&_0x3f666c&&(this['widthMap']['push'](_0x3f666c),this['indices']['push'](_0x30be24-_0x3f666c),_0x1f78fa++,_0x3f666c=0x0);

}this['widthMap']['push'](_0x3f666c);
this['indices']['push'](_0x30be24-_0x3f666c);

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
for(var _0x5f231e=new Audio(),_0x4abdb6=0x0;
_0x4abdb6<ig['Sound']['use']['length'];
_0x4abdb6++){
var _0x368229=ig['Sound']['use'][_0x4abdb6];
if(_0x5f231e['canPlayType'](_0x368229['mime'])){
this['format']=_0x368229;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x325642,_0x9c495d,_0x109426){
var _0x2a7a51=ig['prefix']+_0x325642['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x325642]){
if(_0x9c495d&&this['clips'][_0x325642]['length']<ig['Sound']['channels'])for(_0x9c495d=this['clips'][_0x325642]['length'];
_0x9c495d<ig['Sound']['channels'];
_0x9c495d++){
var _0xe7bb20=new Audio(_0x2a7a51);
_0xe7bb20['load']();
this['clips'][_0x325642]['push'](_0xe7bb20);

}return this['clips'][_0x325642][0x0];

}var _0x4a45d2=new Audio(_0x2a7a51);
_0x109426&&(_0x4a45d2['addEventListener']('canplaythrough',function _0x1059c1(_0x32cf49){
_0x4a45d2['removeEventListener']('canplaythrough',_0x1059c1,!0x1);
_0x109426(_0x325642,!0x0,_0x32cf49);

},!0x1),_0x4a45d2['addEventListener']('error',function(_0x22f16a){
_0x109426(_0x325642,!0x1,_0x22f16a);

},!0x1));
_0x4a45d2['preload']='auto';
_0x4a45d2['load']();
this['clips'][_0x325642]=[_0x4a45d2];
if(_0x9c495d)for(_0x9c495d=0x1;
_0x9c495d<ig['Sound']['channels'];
_0x9c495d++)_0xe7bb20=new Audio(_0x2a7a51),_0xe7bb20['load'](),this['clips'][_0x325642]['push'](_0xe7bb20);
return _0x4a45d2;

},'get':function(_0x54b1c8){
_0x54b1c8=this['clips'][_0x54b1c8];
for(var _0x24cf64=0x0,_0x2d4d92;
_0x2d4d92=_0x54b1c8[_0x24cf64++];
)if(_0x2d4d92['paused']||_0x2d4d92['ended'])return _0x2d4d92['ended']&&(_0x2d4d92['currentTime']=0x0),_0x2d4d92;
_0x54b1c8[0x0]['pause']();
_0x54b1c8[0x0]['currentTime']=0x0;
return _0x54b1c8[0x0];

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

},'add':function(_0x3af16b,_0x2f68a3){
if(ig['Sound']['enabled']){
var _0x28b6da=ig['soundManager']['load'](_0x3af16b instanceof ig['Sound']?_0x3af16b['path']:_0x3af16b,!0x1);
_0x28b6da['loop']=this['_loop'];
_0x28b6da['volume']=this['_volume'];
_0x28b6da['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x28b6da);
_0x2f68a3&&(this['namedTracks'][_0x2f68a3]=_0x28b6da);
this['currentTrack']||(this['currentTrack']=_0x28b6da);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x325bad){
if(_0x325bad&&this['namedTracks'][_0x325bad])_0x325bad=this['namedTracks'][_0x325bad],_0x325bad!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x325bad);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x4a8c44){
this['_loop']=_0x4a8c44;
for(var _0x18baef in this['tracks'])this['tracks'][_0x18baef]['loop']=_0x4a8c44;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x42761a){
this['_volume']=_0x42761a['limit'](0x0,0x1);
for(var _0x1c6b93 in this['tracks'])this['tracks'][_0x1c6b93]['volume']=this['_volume'];

},'fadeOut':function(_0x4d30d2){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x4d30d2),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x4f4bae=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x4f4bae?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x4f4bae;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x597c4e,_0xb9df06){
this['path']=_0x597c4e;
this['multiChannel']=!0x1!==_0xb9df06;
this['load']();

},'load':function(_0x259e7d){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x259e7d):ig['addResource'](this):_0x259e7d&&_0x259e7d(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x3256b6,_0x40d6c5){
this['gameClass']=_0x3256b6;
this['resources']=_0x40d6c5;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x3d4a13=0x0;
_0x3d4a13<this['resources']['length'];
_0x3d4a13++)this['_unloaded']['push'](this['resources'][_0x3d4a13]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x29f705=0x0;
_0x29f705<this['resources']['length'];
_0x29f705++)this['loadResource'](this['resources'][_0x29f705]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x238f85){
_0x238f85['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x3660f6,_0xf4b7d2){
if(_0xf4b7d2)this['_unloaded']['erase'](_0x3660f6);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x3660f6;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x244326){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x244326||0x0;

},'set':function(_0x1189f3){
this['target']=_0x1189f3||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x293cdd=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x293cdd;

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
var _0x537ab9=Date['now']();
ig['Timer']['time']+=Math['min']((_0x537ab9-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x537ab9;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x14a33e,_0x2ac72e,_0x498995,_0x5b2ec7,_0x455865){
this['fps']=_0x2ac72e;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x14a33e);
this['resize'](_0x498995,_0x5b2ec7,_0x455865);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x6c5bba,_0x14617f,_0x48b81c){
this['width']=_0x6c5bba;
this['height']=_0x14617f;
this['scale']=_0x48b81c||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x1c362c){
this['running']?this['newGameClass']=_0x1c362c:this['setGameNow'](_0x1c362c);

},'setGameNow':function(_0x307535){
ig['game']=new _0x307535();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x484ca6){
if('function'==typeof _0x484ca6['run'])this['delegate']=_0x484ca6,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x58a850){
this['context']['fillStyle']=_0x58a850;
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
'AUTHENTIC':function(_0xd9960c){
return Math['round'](_0xd9960c)*this['scale'];

},'SMOOTH':function(_0x13a5d8){
return Math['round'](_0x13a5d8*this['scale']);

},'SUBPIXEL':function(_0x1476dd){
return _0x1476dd*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x32272c,_0x2a7b16){
ig['setVendorAttribute'](_0x2a7b16,'imageSmoothingEnabled',!0x1);
_0x32272c['style']['imageRendering']='-moz-crisp-edges';
_0x32272c['style']['imageRendering']='-o-crisp-edges';
_0x32272c['style']['imageRendering']='-webkit-optimize-contrast';
_0x32272c['style']['imageRendering']='crisp-edges';
_0x32272c['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0xc14dcd,_0x3a4115){
ig['setVendorAttribute'](_0x3a4115,'imageSmoothingEnabled',!0x0);
_0xc14dcd['style']['imageRendering']='';
_0xc14dcd['style']['msInterpolationMode']='';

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
var _0x3feffc=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x3feffc,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x3feffc,!0x1);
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

},'mousewheel':function(_0x44015f){
var _0x141eaa=this['bindings'][0x0<(_0x44015f['wheelDelta']?_0x44015f['wheelDelta']:-0x1*_0x44015f['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x141eaa&&(this['actions'][_0x141eaa]=!0x0,this['presses'][_0x141eaa]=!0x0,this['delayedKeyup'][_0x141eaa]=!0x0,_0x44015f['stopPropagation'](),_0x44015f['preventDefault']());

},'mousemove':function(_0x5afe49){
var _0x7a7a5b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x7a7a5b=ig['system']['scale']*(_0x7a7a5b/ ig['system']['realWidth']),_0x29647e={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x29647e=ig['system']['canvas']['getBoundingClientRect']());
_0x5afe49=_0x5afe49['touches']?_0x5afe49['touches'][0x0]:_0x5afe49;
this['mouse']['x']=(_0x5afe49['clientX']-_0x29647e['left'])/_0x7a7a5b;
this['mouse']['y']=(_0x5afe49['clientY']-_0x29647e['top'])/_0x7a7a5b;

},'contextmenu':function(_0x95eee4){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x95eee4['stopPropagation'](),_0x95eee4['preventDefault']());

},'keydown':function(_0x130847){
var _0x17dbe9=_0x130847['target']['tagName'];
if(!('INPUT'==_0x17dbe9||'TEXTAREA'==_0x17dbe9))if(_0x17dbe9='keydown'==_0x130847['type']?_0x130847['keyCode']:0x2==_0x130847['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x130847['type']||'mousedown'==_0x130847['type'])&&this['mousemove'](_0x130847),_0x17dbe9=this['bindings'][_0x17dbe9])this['actions'][_0x17dbe9]=!0x0,this['locks'][_0x17dbe9]||(this['presses'][_0x17dbe9]=!0x0,this['locks'][_0x17dbe9]=!0x0),_0x130847['stopPropagation'](),_0x130847['preventDefault']();

},'keyup':function(_0x8c211f){
var _0x2b67cb=_0x8c211f['target']['tagName'];
if(!('INPUT'==_0x2b67cb||'TEXTAREA'==_0x2b67cb))if(_0x2b67cb=this['bindings']['keyup'==_0x8c211f['type']?_0x8c211f['keyCode']:0x2==_0x8c211f['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x2b67cb]=!0x0,_0x8c211f['stopPropagation'](),_0x8c211f['preventDefault']();

},'devicemotion':function(_0x1c5261){
this['accel']=_0x1c5261['accelerationIncludingGravity'];

},'bind':function(_0x26e859,_0x3c4919){
0x0>_0x26e859?this['initMouse']():0x0<_0x26e859&&this['initKeyboard']();
this['bindings'][_0x26e859]=_0x3c4919;

},'bindTouch':function(_0x29e8a2,_0x5ad794){
var _0x1a0b7d=ig['$'](_0x29e8a2),_0x4d9220=this;
_0x1a0b7d['addEventListener']('touchstart',function(_0x5f0242){
_0x4d9220['touchStart'](_0x5f0242,_0x5ad794);

},!0x1);
_0x1a0b7d['addEventListener']('touchend',function(_0x5645c8){
_0x4d9220['touchEnd'](_0x5645c8,_0x5ad794);

},!0x1);
_0x1a0b7d['addEventListener']('MSPointerDown',function(_0x4c6fa1){
_0x4d9220['touchStart'](_0x4c6fa1,_0x5ad794);

},!0x1);
_0x1a0b7d['addEventListener']('MSPointerUp',function(_0x26e4a5){
_0x4d9220['touchEnd'](_0x26e4a5,_0x5ad794);

},!0x1);

},'unbind':function(_0x5e7a5d){
this['delayedKeyup'][this['bindings'][_0x5e7a5d]]=!0x0;
this['bindings'][_0x5e7a5d]=null;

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

},'state':function(_0x21d979){
return this['actions'][_0x21d979];

},'pressed':function(_0xde4621){
return this['presses'][_0xde4621];

},'released':function(_0x5bcf4a){
return!!this['delayedKeyup'][_0x5bcf4a];

},'clearPressed':function(){
for(var _0x3de6aa in this['delayedKeyup'])this['actions'][_0x3de6aa]=!0x1,this['locks'][_0x3de6aa]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x43a718,_0x5e6e7c){
this['actions'][_0x5e6e7c]=!0x0;
this['presses'][_0x5e6e7c]=!0x0;
_0x43a718['stopPropagation']();
_0x43a718['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5011f3,_0x3645af){
this['delayedKeyup'][_0x3645af]=!0x0;
_0x5011f3['stopPropagation']();
_0x5011f3['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x1c1a19,_0x1e56ae,_0x1a0b72,_0x46c567,_0x57b8cf,_0x32d608,_0x53efc0){
ig['system']=new ig['System'](_0x1c1a19,_0x1a0b72,_0x46c567,_0x57b8cf,_0x32d608||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x53efc0||ig['Loader'])(_0x1e56ae,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x2c3239,_0x58fe8c,_0x375533){
this['width']=_0x58fe8c;
this['height']=_0x375533;
this['image']=new ig['Image'](_0x2c3239);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x21990f,_0x279ebc,_0x1eebb3,_0x25e1ca){
this['sheet']=_0x21990f;
this['pivot']={
'x':_0x21990f['width']/0x2,'y':_0x21990f['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x279ebc;
this['sequence']=_0x1eebb3;
this['stop']=!!_0x25e1ca;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x32545a){
this['timer']['set'](this['frameTime']*-_0x32545a-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x10b7ae=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x10b7ae/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x10b7ae%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x583be7,_0x1e2f5f){
var _0x20e991=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x583be7>ig['system']['width']||_0x1e2f5f>ig['system']['height']||(0x0>_0x583be7+_0x20e991||0x0>_0x1e2f5f+_0x20e991)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x583be7,_0x1e2f5f,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x583be7+this['pivot']['x']),ig['system']['getDrawPos'](_0x1e2f5f+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x570a6b,_0xa8d904,_0x2bfc8a){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x570a6b;
this['pos']['y']=this['last']['y']=_0xa8d904;
ig['merge'](this,_0x2bfc8a);

},'reset':function(_0x4af2a2,_0x546340,_0x534611){
var _0x4f5b6f=this['constructor']['prototype'];
this['pos']['x']=_0x4af2a2;
this['pos']['y']=_0x546340;
this['last']['x']=_0x4af2a2;
this['last']['y']=_0x546340;
this['vel']['x']=_0x4f5b6f['vel']['x'];
this['vel']['y']=_0x4f5b6f['vel']['y'];
this['accel']['x']=_0x4f5b6f['accel']['x'];
this['accel']['y']=_0x4f5b6f['accel']['y'];
this['health']=_0x4f5b6f['health'];
this['_killed']=_0x4f5b6f['_killed'];
this['standing']=_0x4f5b6f['standing'];
this['type']=_0x4f5b6f['type'];
this['checkAgainst']=_0x4f5b6f['checkAgainst'];
this['collides']=_0x4f5b6f['collides'];
ig['merge'](this,_0x534611);

},'addAnim':function(_0x37e8b8,_0x53e4b7,_0x46c6e3,_0x5b08c9){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x37e8b8+'\x20to.';
_0x53e4b7=new ig['Animation'](this['animSheet'],_0x53e4b7,_0x46c6e3,_0x5b08c9);
this['anims'][_0x37e8b8]=_0x53e4b7;
this['currentAnim']||(this['currentAnim']=_0x53e4b7);
return _0x53e4b7;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x254687=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x254687);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x16129b,_0x4437a1,_0x24f3cf,_0x584c51){
return _0x4437a1?(_0x16129b+_0x4437a1*ig['system']['tick'])['limit'](-_0x584c51,_0x584c51):_0x24f3cf?(_0x4437a1=_0x24f3cf*ig['system']['tick'],0x0<_0x16129b-_0x4437a1?_0x16129b-_0x4437a1:0x0>_0x16129b+_0x4437a1?_0x16129b+_0x4437a1:0x0):_0x16129b['limit'](-_0x584c51,_0x584c51);

},'handleMovementTrace':function(_0x5f17e6){
this['standing']=!0x1;
_0x5f17e6['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x5f17e6['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x5f17e6['collision']['slope']){
var _0x56539c=_0x5f17e6['collision']['slope'];
if(0x0<this['bounciness']){
var _0x198fa0=this['vel']['x']*_0x56539c['nx']+this['vel']['y']*_0x56539c['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x56539c['nx']*_0x198fa0)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x56539c['ny']*_0x198fa0)*this['bounciness'];

}else _0x198fa0=(this['vel']['x']*_0x56539c['x']+this['vel']['y']*_0x56539c['y'])/(_0x56539c['x']*_0x56539c['x']+_0x56539c['y']*_0x56539c['y']),this['vel']['x']=_0x56539c['x']*_0x198fa0,this['vel']['y']=_0x56539c['y']*_0x198fa0,_0x56539c=Math['atan2'](_0x56539c['x'],_0x56539c['y']),_0x56539c>this['slopeStanding']['min']&&_0x56539c<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x5f17e6['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0xf75d21){
this['health']-=_0xf75d21;
0x0>=this['health']&&this['kill']();

},'touches':function(_0xdeac6d){
return!(this['pos']['x']>=_0xdeac6d['pos']['x']+_0xdeac6d['size']['x']||this['pos']['x']+this['size']['x']<=_0xdeac6d['pos']['x']||this['pos']['y']>=_0xdeac6d['pos']['y']+_0xdeac6d['size']['y']||this['pos']['y']+this['size']['y']<=_0xdeac6d['pos']['y']);

},'distanceTo':function(_0x4b4d6c){
var _0x545978=this['pos']['x']+this['size']['x']/0x2-(_0x4b4d6c['pos']['x']+_0x4b4d6c['size']['x']/0x2);
_0x4b4d6c=this['pos']['y']+this['size']['y']/0x2-(_0x4b4d6c['pos']['y']+_0x4b4d6c['size']['y']/0x2);
return Math['sqrt'](_0x545978*_0x545978+_0x4b4d6c*_0x4b4d6c);

},'angleTo':function(_0x24ea69){
return Math['atan2'](_0x24ea69['pos']['y']+_0x24ea69['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x24ea69['pos']['x']+_0x24ea69['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x2344b7,_0x231304){
_0x2344b7['checkAgainst']&_0x231304['type']&&_0x2344b7['check'](_0x231304);
_0x231304['checkAgainst']&_0x2344b7['type']&&_0x231304['check'](_0x2344b7);
_0x2344b7['collides']&&_0x231304['collides']&&_0x2344b7['collides']+_0x231304['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x2344b7,_0x231304);

};
ig['Entity']['solveCollision']=function(_0x43195d,_0x91ec58){
var _0x2544a5=null;
if(_0x43195d['collides']==ig['Entity']['COLLIDES']['LITE']||_0x91ec58['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2544a5=_0x43195d;
else if(_0x91ec58['collides']==ig['Entity']['COLLIDES']['LITE']||_0x43195d['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x2544a5=_0x91ec58;
_0x43195d['last']['x']+_0x43195d['size']['x']>_0x91ec58['last']['x']&&_0x43195d['last']['x']<_0x91ec58['last']['x']+_0x91ec58['size']['x']?(_0x43195d['last']['y']<_0x91ec58['last']['y']?ig['Entity']['seperateOnYAxis'](_0x43195d,_0x91ec58,_0x2544a5):ig['Entity']['seperateOnYAxis'](_0x91ec58,_0x43195d,_0x2544a5),_0x43195d['collideWith'](_0x91ec58,'y'),_0x91ec58['collideWith'](_0x43195d,'y')):_0x43195d['last']['y']+_0x43195d['size']['y']>_0x91ec58['last']['y']&&_0x43195d['last']['y']<_0x91ec58['last']['y']+_0x91ec58['size']['y']&&(_0x43195d['last']['x']<_0x91ec58['last']['x']?ig['Entity']['seperateOnXAxis'](_0x43195d,_0x91ec58,_0x2544a5):ig['Entity']['seperateOnXAxis'](_0x91ec58,_0x43195d,_0x2544a5),_0x43195d['collideWith'](_0x91ec58,'x'),_0x91ec58['collideWith'](_0x43195d,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x5201c8,_0x31ad47,_0x49c801){
var _0x2ac278=_0x5201c8['pos']['x']+_0x5201c8['size']['x']-_0x31ad47['pos']['x'];
_0x49c801?(_0x49c801['vel']['x']=-_0x49c801['vel']['x']*_0x49c801['bounciness']+(_0x5201c8===_0x49c801?_0x31ad47:_0x5201c8)['vel']['x'],_0x31ad47=ig['game']['collisionMap']['trace'](_0x49c801['pos']['x'],_0x49c801['pos']['y'],_0x49c801==_0x5201c8?-_0x2ac278:_0x2ac278,0x0,_0x49c801['size']['x'],_0x49c801['size']['y']),_0x49c801['pos']['x']=_0x31ad47['pos']['x']):(_0x49c801=(_0x5201c8['vel']['x']-_0x31ad47['vel']['x'])/0x2,_0x5201c8['vel']['x']=-_0x49c801,_0x31ad47['vel']['x']=_0x49c801,_0x49c801=ig['game']['collisionMap']['trace'](_0x5201c8['pos']['x'],_0x5201c8['pos']['y'],-_0x2ac278/0x2,0x0,_0x5201c8['size']['x'],_0x5201c8['size']['y']),_0x5201c8['pos']['x']=Math['floor'](_0x49c801['pos']['x']),_0x5201c8=ig['game']['collisionMap']['trace'](_0x31ad47['pos']['x'],_0x31ad47['pos']['y'],_0x2ac278/0x2,0x0,_0x31ad47['size']['x'],_0x31ad47['size']['y']),_0x31ad47['pos']['x']=Math['ceil'](_0x5201c8['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x2f11f4,_0x21a8cd,_0x759336){
var _0x53ac27=_0x2f11f4['pos']['y']+_0x2f11f4['size']['y']-_0x21a8cd['pos']['y'];
if(_0x759336){
_0x21a8cd=_0x2f11f4===_0x759336?_0x21a8cd:_0x2f11f4;
_0x759336['vel']['y']=-_0x759336['vel']['y']*_0x759336['bounciness']+_0x21a8cd['vel']['y'];
var _0x46d604=0x0;
_0x759336==_0x2f11f4&&Math['abs'](_0x759336['vel']['y']-_0x21a8cd['vel']['y'])<_0x759336['minBounceVelocity']&&(_0x759336['standing']=!0x0,_0x46d604=_0x21a8cd['vel']['x']*ig['system']['tick']);
_0x2f11f4=ig['game']['collisionMap']['trace'](_0x759336['pos']['x'],_0x759336['pos']['y'],_0x46d604,_0x759336==_0x2f11f4?-_0x53ac27:_0x53ac27,_0x759336['size']['x'],_0x759336['size']['y']);
_0x759336['pos']['y']=_0x2f11f4['pos']['y'];
_0x759336['pos']['x']=_0x2f11f4['pos']['x'];

}else ig['game']['gravity']&&(_0x21a8cd['standing']||0x0<_0x2f11f4['vel']['y'])?(_0x759336=ig['game']['collisionMap']['trace'](_0x2f11f4['pos']['x'],_0x2f11f4['pos']['y'],0x0,-(_0x2f11f4['pos']['y']+_0x2f11f4['size']['y']-_0x21a8cd['pos']['y']),_0x2f11f4['size']['x'],_0x2f11f4['size']['y']),_0x2f11f4['pos']['y']=_0x759336['pos']['y'],0x0<_0x2f11f4['bounciness']&&_0x2f11f4['vel']['y']>_0x2f11f4['minBounceVelocity']?_0x2f11f4['vel']['y']*=-_0x2f11f4['bounciness']:(_0x2f11f4['standing']=!0x0,_0x2f11f4['vel']['y']=0x0)):(_0x759336=(_0x2f11f4['vel']['y']-_0x21a8cd['vel']['y'])/0x2,_0x2f11f4['vel']['y']=-_0x759336,_0x21a8cd['vel']['y']=_0x759336,_0x46d604=_0x21a8cd['vel']['x']*ig['system']['tick'],_0x759336=ig['game']['collisionMap']['trace'](_0x2f11f4['pos']['x'],_0x2f11f4['pos']['y'],_0x46d604,-_0x53ac27/0x2,_0x2f11f4['size']['x'],_0x2f11f4['size']['y']),_0x2f11f4['pos']['y']=_0x759336['pos']['y'],_0x2f11f4=ig['game']['collisionMap']['trace'](_0x21a8cd['pos']['x'],_0x21a8cd['pos']['y'],0x0,_0x53ac27/0x2,_0x21a8cd['size']['x'],_0x21a8cd['size']['y']),_0x21a8cd['pos']['y']=_0x2f11f4['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x1c6aa2,_0x252b7c){
this['tilesize']=_0x1c6aa2;
this['data']=_0x252b7c;
this['height']=_0x252b7c['length'];
this['width']=_0x252b7c[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x4fc445,_0x25d148){
var _0x20c524=Math['floor'](_0x4fc445/this['tilesize']),_0x141995=Math['floor'](_0x25d148/this['tilesize']);
return 0x0<=_0x20c524&&_0x20c524<this['width']&&0x0<=_0x141995&&_0x141995<this['height']?this['data'][_0x141995][_0x20c524]:0x0;

},'setTile':function(_0x41face,_0x490239,_0x472fe3){
_0x41face=Math['floor'](_0x41face/this['tilesize']);
_0x490239=Math['floor'](_0x490239/this['tilesize']);
0x0<=_0x41face&&_0x41face<this['width']&&0x0<=_0x490239&&_0x490239<this['height']&&(this['data'][_0x490239][_0x41face]=_0x472fe3);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x254d86,_0x193224,_0x58d937){
this['parent'](_0x254d86,_0x193224);
this['tiledef']=_0x58d937||ig['CollisionMap']['defaultTileDef'];
for(var _0x44e38b in this['tiledef'])_0x44e38b|0x0>this['lastSlope']&&(this['lastSlope']=_0x44e38b|0x0);

},'trace':function(_0x7b7fa3,_0x1f6245,_0x36c7f7,_0x48dc3f,_0x1f1096,_0x11e386){
var _0x23d7b6={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x7b7fa3,'y':_0x1f6245
},'tile':{
'x':0x0,'y':0x0
}
},_0x3a6e85=Math['ceil'](Math['max'](Math['abs'](_0x36c7f7),Math['abs'](_0x48dc3f))/this['tilesize']);
if(0x1<_0x3a6e85)for(var _0x245e45=_0x36c7f7/_0x3a6e85,_0x5b164d=_0x48dc3f/_0x3a6e85,_0x215ea2=0x0;
_0x215ea2<_0x3a6e85&&(_0x245e45||_0x5b164d)&&!(this['_traceStep'](_0x23d7b6,_0x7b7fa3,_0x1f6245,_0x245e45,_0x5b164d,_0x1f1096,_0x11e386,_0x36c7f7,_0x48dc3f,_0x215ea2),_0x7b7fa3=_0x23d7b6['pos']['x'],_0x1f6245=_0x23d7b6['pos']['y'],_0x23d7b6['collision']['x']&&(_0x36c7f7=_0x245e45=0x0),_0x23d7b6['collision']['y']&&(_0x48dc3f=_0x5b164d=0x0),_0x23d7b6['collision']['slope']);
_0x215ea2++);
else this['_traceStep'](_0x23d7b6,_0x7b7fa3,_0x1f6245,_0x36c7f7,_0x48dc3f,_0x1f1096,_0x11e386,_0x36c7f7,_0x48dc3f,0x0);
return _0x23d7b6;

},'_traceStep':function(_0x478de7,_0x47fea7,_0x29d034,_0xb516b9,_0x19b92e,_0x5cda9f,_0x398e9e,_0x3d724c,_0x161687,_0x3c48d5){
_0x478de7['pos']['x']+=_0xb516b9;
_0x478de7['pos']['y']+=_0x19b92e;
var _0x5a560b=0x0;
if(_0xb516b9){
var _0x2ce715=0x0<_0xb516b9?_0x5cda9f:0x0,_0x5114b7=0x0>_0xb516b9?this['tilesize']:0x0,_0x5a560b=Math['max'](Math['floor'](_0x29d034/this['tilesize']),0x0),_0x5919ce=Math['min'](Math['ceil']((_0x29d034+_0x398e9e)/this['tilesize']),this['height']);
_0xb516b9=Math['floor']((_0x478de7['pos']['x']+_0x2ce715)/this['tilesize']);
var _0x4c633b=Math['floor']((_0x47fea7+_0x2ce715)/this['tilesize']);
if(0x0<_0x3c48d5||_0xb516b9==_0x4c633b||0x0>_0x4c633b||_0x4c633b>=this['width'])_0x4c633b=-0x1;
if(0x0<=_0xb516b9&&_0xb516b9<this['width'])for(var _0x14ad74=_0x5a560b;
_0x14ad74<_0x5919ce&&!(-0x1!=_0x4c633b&&(_0x5a560b=this['data'][_0x14ad74][_0x4c633b],0x1<_0x5a560b&&_0x5a560b<=this['lastSlope']&&this['_checkTileDef'](_0x478de7,_0x5a560b,_0x47fea7,_0x29d034,_0x3d724c,_0x161687,_0x5cda9f,_0x398e9e,_0x4c633b,_0x14ad74)));
_0x14ad74++)if(_0x5a560b=this['data'][_0x14ad74][_0xb516b9],0x1==_0x5a560b||_0x5a560b>this['lastSlope']||0x1<_0x5a560b&&this['_checkTileDef'](_0x478de7,_0x5a560b,_0x47fea7,_0x29d034,_0x3d724c,_0x161687,_0x5cda9f,_0x398e9e,_0xb516b9,_0x14ad74)){
if(0x1<_0x5a560b&&_0x5a560b<=this['lastSlope']&&_0x478de7['collision']['slope'])break;
_0x478de7['collision']['x']=!0x0;
_0x478de7['tile']['x']=_0x5a560b;
_0x47fea7=_0x478de7['pos']['x']=_0xb516b9*this['tilesize']-_0x2ce715+_0x5114b7;
_0x3d724c=0x0;
break;

}
}if(_0x19b92e){
_0x2ce715=0x0<_0x19b92e?_0x398e9e:0x0;
_0x19b92e=0x0>_0x19b92e?this['tilesize']:0x0;
_0x5a560b=Math['max'](Math['floor'](_0x478de7['pos']['x']/this['tilesize']),0x0);
_0x5114b7=Math['min'](Math['ceil']((_0x478de7['pos']['x']+_0x5cda9f)/this['tilesize']),this['width']);
_0x14ad74=Math['floor']((_0x478de7['pos']['y']+_0x2ce715)/this['tilesize']);
_0x5919ce=Math['floor']((_0x29d034+_0x2ce715)/this['tilesize']);
if(0x0<_0x3c48d5||_0x14ad74==_0x5919ce||0x0>_0x5919ce||_0x5919ce>=this['height'])_0x5919ce=-0x1;
if(0x0<=_0x14ad74&&_0x14ad74<this['height'])for(_0xb516b9=_0x5a560b;
_0xb516b9<_0x5114b7&&!(-0x1!=_0x5919ce&&(_0x5a560b=this['data'][_0x5919ce][_0xb516b9],0x1<_0x5a560b&&_0x5a560b<=this['lastSlope']&&this['_checkTileDef'](_0x478de7,_0x5a560b,_0x47fea7,_0x29d034,_0x3d724c,_0x161687,_0x5cda9f,_0x398e9e,_0xb516b9,_0x5919ce)));
_0xb516b9++)if(_0x5a560b=this['data'][_0x14ad74][_0xb516b9],0x1==_0x5a560b||_0x5a560b>this['lastSlope']||0x1<_0x5a560b&&this['_checkTileDef'](_0x478de7,_0x5a560b,_0x47fea7,_0x29d034,_0x3d724c,_0x161687,_0x5cda9f,_0x398e9e,_0xb516b9,_0x14ad74)){
if(0x1<_0x5a560b&&_0x5a560b<=this['lastSlope']&&_0x478de7['collision']['slope'])break;
_0x478de7['collision']['y']=!0x0;
_0x478de7['tile']['y']=_0x5a560b;
_0x478de7['pos']['y']=_0x14ad74*this['tilesize']-_0x2ce715+_0x19b92e;
break;

}
}
},'_checkTileDef':function(_0x5aa032,_0x3dd0cb,_0x256885,_0x40ef66,_0x2e17e0,_0x3dd550,_0x140ecf,_0x27548c,_0x2d5e11,_0x12f5ab){
var _0xc57bcb=this['tiledef'][_0x3dd0cb];
if(!_0xc57bcb)return!0x1;
_0x3dd0cb=(_0xc57bcb[0x2]-_0xc57bcb[0x0])*this['tilesize'];
var _0x44b489=(_0xc57bcb[0x3]-_0xc57bcb[0x1])*this['tilesize'],_0x6c5a22=_0xc57bcb[0x4];
_0x140ecf=_0x256885+_0x2e17e0+(0x0>_0x44b489?_0x140ecf:0x0)-(_0x2d5e11+_0xc57bcb[0x0])*this['tilesize'];
_0x27548c=_0x40ef66+_0x3dd550+(0x0<_0x3dd0cb?_0x27548c:0x0)-(_0x12f5ab+_0xc57bcb[0x1])*this['tilesize'];
if(0x0<_0x3dd0cb*_0x27548c-_0x44b489*_0x140ecf){
if(0x0>_0x2e17e0*-_0x44b489+_0x3dd550*_0x3dd0cb)return _0x6c5a22;
_0x2d5e11=Math['sqrt'](_0x3dd0cb*_0x3dd0cb+_0x44b489*_0x44b489);
_0x12f5ab=_0x44b489/_0x2d5e11;
_0x2d5e11=-_0x3dd0cb/_0x2d5e11;
var _0x51ada4=_0x140ecf*_0x12f5ab+_0x27548c*_0x2d5e11,_0xc57bcb=_0x12f5ab*_0x51ada4,_0x51ada4=_0x2d5e11*_0x51ada4;
if(_0xc57bcb*_0xc57bcb+_0x51ada4*_0x51ada4>=_0x2e17e0*_0x2e17e0+_0x3dd550*_0x3dd550)return _0x6c5a22||0.5>_0x3dd0cb*(_0x27548c-_0x3dd550)-_0x44b489*(_0x140ecf-_0x2e17e0);
_0x5aa032['pos']['x']=_0x256885+_0x2e17e0-_0xc57bcb;
_0x5aa032['pos']['y']=_0x40ef66+_0x3dd550-_0x51ada4;
_0x5aa032['collision']['slope']={
'x':_0x3dd0cb,'y':_0x44b489,'nx':_0x12f5ab,'ny':_0x2d5e11
};
return!0x0;

}return!0x1;

}
});
var _0x5060b3=0x1/0x3,_0xc488b2=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0xc488b2,!0x0],6:[0x0,_0xc488b2,0x1,_0x5060b3,!0x0],7:[0x0,_0x5060b3,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0xc488b2,0x1,0x1,0x0,!0x0],43:[_0x5060b3,0x1,_0xc488b2,0x0,!0x0],54:[0x0,0x1,_0x5060b3,0x0,!0x0],27:[0x0,0x0,0x1,_0x5060b3,!0x0],28:[0x0,_0x5060b3,0x1,_0xc488b2,!0x0],29:[0x0,_0xc488b2,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x5060b3,0x1,!0x0],44:[_0x5060b3,0x0,_0xc488b2,0x1,!0x0],55:[_0xc488b2,0x0,0x1,0x1,!0x0],16:[0x1,_0x5060b3,0x0,0x0,!0x0],17:[0x1,_0xc488b2,0x0,_0x5060b3,!0x0],18:[0x1,0x1,0x0,_0xc488b2,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x5060b3,0x1,0x0,0x0,!0x0],41:[_0xc488b2,0x1,_0x5060b3,0x0,!0x0],52:[0x1,0x1,_0xc488b2,0x0,!0x0],38:[0x1,_0xc488b2,0x0,0x1,!0x0],39:[0x1,_0x5060b3,0x0,_0xc488b2,!0x0],40:[0x1,0x0,0x0,_0x5060b3,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0xc488b2,0x1,!0x0],42:[_0xc488b2,0x0,_0x5060b3,0x1,!0x0],53:[_0x5060b3,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x1cf075,_0x176c41,_0x439a28,_0x37ed84){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x1cf075+_0x439a28,'y':_0x176c41+_0x37ed84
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

},'init':function(_0xba6d34,_0x882c0c,_0x44a570){
this['parent'](_0xba6d34,_0x882c0c);
this['setTileset'](_0x44a570);

},'setTileset':function(_0x239824){
this['tilesetName']=_0x239824 instanceof ig['Image']?_0x239824['path']:_0x239824;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x39098b,_0x342102){
this['scroll']['x']=_0x39098b/this['distance'];
this['scroll']['y']=_0x342102/this['distance'];

},'preRenderMapToChunks':function(){
var _0x152bab=this['width']*this['tilesize']*ig['system']['scale'],_0x34bfa9=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x152bab,_0x34bfa9),this['chunkSize']);
var _0x48d5ef=Math['ceil'](_0x152bab/this['chunkSize']),_0x24cbba=Math['ceil'](_0x34bfa9/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5a751e=0x0;
_0x5a751e<_0x24cbba;
_0x5a751e++){
this['preRenderedChunks'][_0x5a751e]=[];
for(var _0x47ea9d=0x0;
_0x47ea9d<_0x48d5ef;
_0x47ea9d++)this['preRenderedChunks'][_0x5a751e][_0x47ea9d]=this['preRenderChunk'](_0x47ea9d,_0x5a751e,_0x47ea9d==_0x48d5ef-0x1?_0x152bab-_0x47ea9d*this['chunkSize']:this['chunkSize'],_0x5a751e==_0x24cbba-0x1?_0x34bfa9-_0x5a751e*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x569610,_0x2b0a71,_0x13506b,_0x3424ef){
var _0x2c32e6=_0x13506b/this['tilesize']/ ig['system']['scale']+0x1,_0x4b86c5=_0x3424ef/this['tilesize']/ ig['system']['scale']+0x1,_0x45e24a=_0x569610*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x1e9af4=_0x2b0a71*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x569610=Math['floor'](_0x569610*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x2b0a71=Math['floor'](_0x2b0a71*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x219502=ig['$new']('canvas');
_0x219502['width']=_0x13506b;
_0x219502['height']=_0x3424ef;
_0x219502['retinaResolutionEnabled']=!0x1;
_0x3424ef=_0x219502['getContext']('2d');
ig['System']['scaleMode'](_0x219502,_0x3424ef);
_0x13506b=ig['system']['context'];
ig['system']['context']=_0x3424ef;
for(_0x3424ef=0x0;
_0x3424ef<_0x2c32e6;
_0x3424ef++)for(var _0xe53752=0x0;
_0xe53752<_0x4b86c5;
_0xe53752++)if(_0x3424ef+_0x569610<this['width']&&_0xe53752+_0x2b0a71<this['height']){
var _0x3a391e=this['data'][_0xe53752+_0x2b0a71][_0x3424ef+_0x569610];
_0x3a391e&&this['tiles']['drawTile'](_0x3424ef*this['tilesize']-_0x45e24a,_0xe53752*this['tilesize']-_0x1e9af4,_0x3a391e-0x1,this['tilesize']);

}ig['system']['context']=_0x13506b;
return _0x219502;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x236e61=ig['system']['getDrawPos'](this['scroll']['x']),_0x58b137=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x40d970=this['width']*this['tilesize']*ig['system']['scale'],_0x236e61=(_0x236e61%_0x40d970+_0x40d970)%_0x40d970,_0x40d970=this['height']*this['tilesize']*ig['system']['scale'],_0x58b137=(_0x58b137%_0x40d970+_0x40d970)%_0x40d970;
var _0x40d970=Math['max'](Math['floor'](_0x236e61/this['chunkSize']),0x0),_0x349578=Math['max'](Math['floor'](_0x58b137/this['chunkSize']),0x0),_0x174e07=Math['ceil']((_0x236e61+ig['system']['realWidth'])/this['chunkSize']),_0xe380c4=Math['ceil']((_0x58b137+ig['system']['realHeight'])/this['chunkSize']),_0x1c554b=this['preRenderedChunks'][0x0]['length'],_0x55f40a=this['preRenderedChunks']['length'];
this['repeat']||(_0x174e07=Math['min'](_0x174e07,_0x1c554b),_0xe380c4=Math['min'](_0xe380c4,_0x55f40a));
for(var _0x142344=0x0;
_0x349578<_0xe380c4;
_0x349578++){
for(var _0x33526f=0x0,_0x395d48=_0x40d970;
_0x395d48<_0x174e07;
_0x395d48++){
var _0x1fd57e=this['preRenderedChunks'][_0x349578%_0x55f40a][_0x395d48%_0x1c554b],_0x564938=-_0x236e61+_0x395d48*this['chunkSize']-_0x33526f,_0x2eff8b=-_0x58b137+_0x349578*this['chunkSize']-_0x142344;
ig['system']['context']['drawImage'](_0x1fd57e,_0x564938,_0x2eff8b);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x564938,_0x2eff8b,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x1fd57e['width']<this['chunkSize']&&_0x564938+_0x1fd57e['width']<ig['system']['realWidth']&&(_0x33526f+=this['chunkSize']-_0x1fd57e['width'],_0x174e07++);

}this['repeat']&&_0x1fd57e['height']<this['chunkSize']&&_0x2eff8b+_0x1fd57e['height']<ig['system']['realHeight']&&(_0x142344+=this['chunkSize']-_0x1fd57e['height'],_0xe380c4++);

}
},'drawTiled':function(){
for(var _0xf1209f=0x0,_0x5a55cb=null,_0x5a0b33=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x3b9d98=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x156bba=this['scroll']['x']%this['tilesize'],_0x5c8bfc=this['scroll']['y']%this['tilesize'],_0x43b73b=-_0x156bba-this['tilesize'],_0x156bba=ig['system']['width']+this['tilesize']-_0x156bba,_0x1f784c=ig['system']['height']+this['tilesize']-_0x5c8bfc,_0x46cf65=-0x1,_0x5c8bfc=-_0x5c8bfc-this['tilesize'];
_0x5c8bfc<_0x1f784c;
_0x46cf65++,_0x5c8bfc+=this['tilesize']){
var _0x353fa5=_0x46cf65+_0x3b9d98;
if(_0x353fa5>=this['height']||0x0>_0x353fa5){
if(!this['repeat'])continue;
_0x353fa5=(_0x353fa5%this['height']+this['height'])%this['height'];

}for(var _0x596328=-0x1,_0x5aad35=_0x43b73b;
_0x5aad35<_0x156bba;
_0x596328++,_0x5aad35+=this['tilesize']){
_0xf1209f=_0x596328+_0x5a0b33;
if(_0xf1209f>=this['width']||0x0>_0xf1209f){
if(!this['repeat'])continue;
_0xf1209f=(_0xf1209f%this['width']+this['width'])%this['width'];

}if(_0xf1209f=this['data'][_0x353fa5][_0xf1209f])(_0x5a55cb=this['anims'][_0xf1209f-0x1])?_0x5a55cb['draw'](_0x5aad35,_0x5c8bfc):this['tiles']['drawTile'](_0x5aad35,_0x5c8bfc,_0xf1209f-0x1,this['tilesize']);

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('impact.game')['requires']('impact.impact','impact.entity','impact.collision-map','impact.background-map')['defines'](function(){
ig['Game']=ig['Class']['extend']({
'clearColor':'#FFFFFF','gravity':0x0,'screen':{
'x':0x0,'y':0x0
},'_rscreen':{
'x':0x0,'y':0x0
},'entities':[],'namedEntities':{

},'collisionMap':ig['CollisionMap']['staticNoCollision'],'backgroundMaps':[],'backgroundAnims':{

},'autoSort':!0x1,'sortBy':null,'cellSize':0x40,'_deferredKill':[],'_levelToLoad':null,'_doSortEntities':!0x1,'staticInstantiate':function(){
this['sortBy']=this['sortBy']||ig['Game']['SORT']['Z_INDEX'];
ig['game']=this;
return null;

},'loadLevel':function(_0x55204c){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x50cbcf=0x0;
_0x50cbcf<_0x55204c['entities']['length'];
_0x50cbcf++){
var _0x4899a2=_0x55204c['entities'][_0x50cbcf];
this['spawnEntity'](_0x4899a2['type'],_0x4899a2['x'],_0x4899a2['y'],_0x4899a2['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x50cbcf=0x0;
_0x50cbcf<_0x55204c['layer']['length'];
_0x50cbcf++)if(_0x4899a2=_0x55204c['layer'][_0x50cbcf],'collision'==_0x4899a2['name'])this['collisionMap']=new ig['CollisionMap'](_0x4899a2['tilesize'],_0x4899a2['data']);
else{
var _0x4434bc=new ig['BackgroundMap'](_0x4899a2['tilesize'],_0x4899a2['data'],_0x4899a2['tilesetName']);
_0x4434bc['anims']=this['backgroundAnims'][_0x4899a2['tilesetName']]||{

};
_0x4434bc['repeat']=_0x4899a2['repeat'];
_0x4434bc['distance']=_0x4899a2['distance'];
_0x4434bc['foreground']=!!_0x4899a2['foreground'];
_0x4434bc['preRender']=!!_0x4899a2['preRender'];
_0x4434bc['name']=_0x4899a2['name'];
this['backgroundMaps']['push'](_0x4434bc);

}for(_0x50cbcf=0x0;
_0x50cbcf<this['entities']['length'];
_0x50cbcf++)this['entities'][_0x50cbcf]['ready']();

},'loadLevelDeferred':function(_0x36d4ff){
this['_levelToLoad']=_0x36d4ff;

},'getMapByName':function(_0x295805){
if('collision'==_0x295805)return this['collisionMap'];
for(var _0x560f62=0x0;
_0x560f62<this['backgroundMaps']['length'];
_0x560f62++)if(this['backgroundMaps'][_0x560f62]['name']==_0x295805)return this['backgroundMaps'][_0x560f62];
return null;

},'getEntityByName':function(_0x5f334b){
return this['namedEntities'][_0x5f334b];

},'getEntitiesByType':function(_0x5c3405){
_0x5c3405='string'===typeof _0x5c3405?ig['global'][_0x5c3405]:_0x5c3405;
for(var _0x37ea97=[],_0x9fc1cd=0x0;
_0x9fc1cd<this['entities']['length'];
_0x9fc1cd++){
var _0x414962=this['entities'][_0x9fc1cd];
_0x414962 instanceof _0x5c3405&&!_0x414962['_killed']&&_0x37ea97['push'](_0x414962);

}return _0x37ea97;

},'spawnEntity':function(_0x3b3100,_0x4b653e,_0x56172e,_0x3a510c){
var _0x33dbf5='string'===typeof _0x3b3100?ig['global'][_0x3b3100]:_0x3b3100;
if(!_0x33dbf5)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3b3100;
_0x3b3100=new _0x33dbf5(_0x4b653e,_0x56172e,_0x3a510c||{

});
this['entities']['push'](_0x3b3100);
_0x3b3100['name']&&(this['namedEntities'][_0x3b3100['name']]=_0x3b3100);
return _0x3b3100;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x1a8de4){
_0x1a8de4['name']&&delete this['namedEntities'][_0x1a8de4['name']];
_0x1a8de4['_killed']=!0x0;
_0x1a8de4['type']=ig['Entity']['TYPE']['NONE'];
_0x1a8de4['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x1a8de4['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x1a8de4);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x1c090e=0x0;
_0x1c090e<this['_deferredKill']['length'];
_0x1c090e++)this['_deferredKill'][_0x1c090e]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x1c090e]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x204896 in this['backgroundAnims']){
var _0x1c090e=this['backgroundAnims'][_0x204896],_0x5c2526;
for(_0x5c2526 in _0x1c090e)_0x1c090e[_0x5c2526]['update']();

}
},'updateEntities':function(){
for(var _0x554a52=0x0;
_0x554a52<this['entities']['length'];
_0x554a52++){
var _0xdccae9=this['entities'][_0x554a52];
_0xdccae9['_killed']||_0xdccae9['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0xe4da2f;
for(_0xe4da2f=0x0;
_0xe4da2f<this['backgroundMaps']['length'];
_0xe4da2f++){
var _0x4c1db5=this['backgroundMaps'][_0xe4da2f];
if(_0x4c1db5['foreground'])break;
_0x4c1db5['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x4c1db5['draw']();

}this['drawEntities']();
for(_0xe4da2f;
_0xe4da2f<this['backgroundMaps']['length'];
_0xe4da2f++)_0x4c1db5=this['backgroundMaps'][_0xe4da2f],_0x4c1db5['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x4c1db5['draw']();

},'drawEntities':function(){
for(var _0x3388ef=0x0;
_0x3388ef<this['entities']['length'];
_0x3388ef++)this['entities'][_0x3388ef]['draw']();

},'checkEntities':function(){
for(var _0x4b178e={

},_0x599e7b=0x0;
_0x599e7b<this['entities']['length'];
_0x599e7b++){
var _0x29cf22=this['entities'][_0x599e7b];
if(!(_0x29cf22['type']==ig['Entity']['TYPE']['NONE']&&_0x29cf22['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x29cf22['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x5b430f={

},_0x2c784e=Math['floor'](_0x29cf22['pos']['y']/this['cellSize']),_0x5c0fb4=Math['floor']((_0x29cf22['pos']['x']+_0x29cf22['size']['x'])/this['cellSize'])+0x1,_0x8b6f7=Math['floor']((_0x29cf22['pos']['y']+_0x29cf22['size']['y'])/this['cellSize'])+0x1,_0x2fb53f=Math['floor'](_0x29cf22['pos']['x']/this['cellSize']);
_0x2fb53f<_0x5c0fb4;
_0x2fb53f++)for(var _0x126794=_0x2c784e;
_0x126794<_0x8b6f7;
_0x126794++)if(_0x4b178e[_0x2fb53f])if(_0x4b178e[_0x2fb53f][_0x126794]){
for(var _0x24ea4b=_0x4b178e[_0x2fb53f][_0x126794],_0xc1657c=0x0;
_0xc1657c<_0x24ea4b['length'];
_0xc1657c++)_0x29cf22['touches'](_0x24ea4b[_0xc1657c])&&!_0x5b430f[_0x24ea4b[_0xc1657c]['id']]&&(_0x5b430f[_0x24ea4b[_0xc1657c]['id']]=!0x0,ig['Entity']['checkPair'](_0x29cf22,_0x24ea4b[_0xc1657c]));
_0x24ea4b['push'](_0x29cf22);

}else _0x4b178e[_0x2fb53f][_0x126794]=[_0x29cf22];
else _0x4b178e[_0x2fb53f]={

},_0x4b178e[_0x2fb53f][_0x126794]=[_0x29cf22];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x455120,_0x44acd4){
return _0x455120['zIndex']-_0x44acd4['zIndex'];

},'POS_X':function(_0x15d857,_0x586e2a){
return _0x15d857['pos']['x']+_0x15d857['size']['x']-(_0x586e2a['pos']['x']+_0x586e2a['size']['x']);

},'POS_Y':function(_0x745e78,_0x3f8774){
return _0x745e78['pos']['y']+_0x745e78['size']['y']-(_0x3f8774['pos']['y']+_0x3f8774['size']['y']);

}
};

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
'CRISP':function(_0x404f7a,_0x2e2ccc){
_0x2e2ccc['imageSmoothingEnabled']=_0x2e2ccc['msImageSmoothingEnabled']=_0x2e2ccc['mozImageSmoothingEnabled']=_0x2e2ccc['oImageSmoothingEnabled']=!0x1;
_0x404f7a['style']['imageRendering']='-moz-crisp-edges';
_0x404f7a['style']['imageRendering']='-o-crisp-edges';
_0x404f7a['style']['imageRendering']='-webkit-optimize-contrast';
_0x404f7a['style']['imageRendering']='crisp-edges';
_0x404f7a['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x3cd63d,_0x45c5d2){
_0x45c5d2['imageSmoothingEnabled']=_0x45c5d2['msImageSmoothingEnabled']=_0x45c5d2['mozImageSmoothingEnabled']=_0x45c5d2['oImageSmoothingEnabled']=!0x0;
_0x3cd63d['style']['imageRendering']='';
_0x3cd63d['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5b67e7=!0x1;
try{
_0x5b67e7=window['self']!==window['top'],!0x1===_0x5b67e7&&(_0x5b67e7=0x0<window['frames']['length']);

}catch(_0x1ee3e7){
_0x5b67e7=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x3f08ff){
var _0x36e67f=_0x3f08ff['target']['tagName'];
if(!('INPUT'==_0x36e67f||'TEXTAREA'==_0x36e67f))if(_0x36e67f='keydown'==_0x3f08ff['type']?_0x3f08ff['keyCode']:0x2==_0x3f08ff['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5b67e7&&0x0>_0x36e67f&&window['focus'](),('touchstart'==_0x3f08ff['type']||'mousedown'==_0x3f08ff['type'])&&this['mousemove'](_0x3f08ff),_0x36e67f=this['bindings'][_0x36e67f])this['actions'][_0x36e67f]=!0x0,this['locks'][_0x36e67f]||(this['presses'][_0x36e67f]=!0x0,this['locks'][_0x36e67f]=!0x0),_0x3f08ff['stopPropagation'](),_0x3f08ff['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x454767){
var _0x32e945=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x509d59={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x509d59=ig['system']['canvas']['getBoundingClientRect']());
_0x454767=_0x454767['touches']?_0x454767['touches'][0x0]:_0x454767;
this['mouse']['x']=(_0x454767['clientX']-_0x509d59['left'])/_0x32e945;
this['mouse']['y']=(_0x454767['clientY']-_0x509d59['top'])/_0x32e945;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x8800){

}
},'keyup':function(_0x3f8345){
var _0x36d968=_0x3f8345['target']['tagName'];
if(!('INPUT'==_0x36d968||'TEXTAREA'==_0x36d968))if(_0x36d968=this['bindings']['keyup'==_0x3f8345['type']?_0x3f8345['keyCode']:0x2==_0x3f8345['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x36d968]=!0x0;
_0x3f8345['stopPropagation']();
_0x3f8345['preventDefault']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x2df52d){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'grobold','source':'media/fonts/grobold'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x5cec57=document['createElement']('style');
_0x5cec57['type']='text/css';
for(var _0x5c96f6='',_0x5c6326=0x0;
_0x5c6326<this['fonts']['length'];
_0x5c6326++)var _0x4f1c94=this['fonts'][_0x5c6326],_0x5c96f6=_0x5c96f6+('@font-face\x20{
font-family:\x20\x27'+_0x4f1c94['name']+'\x27;
src:\x20url(\x27'+_0x4f1c94['source']+'.eot\x27);
src:\x20url(\x27'+_0x4f1c94['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x4f1c94['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x4f1c94['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x4f1c94['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x4f1c94['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x5cec57['appendChild'](document['createTextNode'](_0x5c96f6));
document['head']['appendChild'](_0x5cec57);

}
},'isValid':function(){
for(var _0x103274=0x0;
_0x103274<this['fonts']['length'];
_0x103274++)if(!this['_isValidName'](this['fonts'][_0x103274]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x1a4884){
return-0x1==_0x1a4884['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x34f0a3,_0x516ead){
this['onload']=_0x34f0a3;
this['onerror']=_0x516ead;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x5df09d=[],_0x10758d=0x0;
_0x10758d<this['fontInfo']['fonts']['length'];
_0x10758d++){
var _0x1d8582=new FontFaceObserver(this['fontInfo']['fonts'][_0x10758d]['name']);
_0x5df09d['push'](_0x1d8582['load']());

}Promise['all'](_0x5df09d)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0xadc109,_0x2b9970,_0x4823ac,_0x4a3d96){
if(this['JQUERYAVAILABLE'])_0xadc109['on'](_0x2b9970,_0x4823ac);
else _0xadc109['addEventListener'](_0x2b9970,_0x4823ac,_0x4a3d96);

},'create':function(_0x56f54c){
return this['JQUERYAVAILABLE']?$('<'+_0x56f54c+'>'):ig['$new'](_0x56f54c);

},'getElementByClass':function(_0x488479){
return this['JQUERYAVAILABLE']?$('.'+_0x488479):document['getElementsByClassName'](_0x488479);

},'getElementById':function(_0x1f9d37){
return this['JQUERYAVAILABLE']?0x0<$(_0x1f9d37)['length']?$(_0x1f9d37):null:ig['$'](_0x1f9d37);

},'appendChild':function(_0x250093,_0x3c3757){
this['JQUERYAVAILABLE']?_0x250093['append'](_0x3c3757):_0x250093['appendChild'](_0x3c3757);

},'appendToBody':function(_0x71568c){
this['JQUERYAVAILABLE']?$('body')['append'](_0x71568c):document['body']['appendChild'](_0x71568c);

},'resize':function(_0x4ee590,_0x4767d0,_0x4698fe){
if(this['JQUERYAVAILABLE'])_0x4ee590['width'](_0x4767d0['toFixed'](0x2)),_0x4ee590['height'](_0x4698fe['toFixed'](0x2));
else{
var _0x2695ad=_0x4ee590['style']['visibility'];
_0x4767d0='width:'+_0x4767d0['toFixed'](0x2)+'px;
\x20height:'+_0x4698fe['toFixed'](0x2)+'px;
';
this['attr'](_0x4ee590,'style',_0x4767d0);
_0x4ee590['style']['visibility']=_0x2695ad;

}
},'resizeOffsetLeft':function(_0x2625a7,_0x101d35,_0x363a95,_0x1529a7){
if(this['JQUERYAVAILABLE'])_0x2625a7['width'](_0x101d35['toFixed'](0x2)),_0x2625a7['height'](_0x363a95['toFixed'](0x2)),_0x2625a7['css']('left',_0x1529a7);
else{
var _0x4ae2a6=_0x2625a7['style']['visibility'];
_0x101d35='width:'+_0x101d35['toFixed'](0x2)+'px;
\x20height:'+_0x363a95['toFixed'](0x2)+'px;
\x20left:\x20'+_0x1529a7['toFixed'](0x2)+'px;
';
this['attr'](_0x2625a7,'style',_0x101d35);
_0x2625a7['style']['visibility']=_0x4ae2a6;

}
},'resizeOffset':function(_0x37916d,_0x192e75,_0xd9dffd,_0x2a4baa,_0x185bb9){
if(this['JQUERYAVAILABLE'])_0x37916d['width'](_0x192e75['toFixed'](0x2)),_0x37916d['height'](_0xd9dffd['toFixed'](0x2)),_0x37916d['css']('left',_0x2a4baa),_0x37916d['css']('top',_0x185bb9);
else{
var _0x281474=_0x37916d['style']['visibility'];
_0x192e75='width:'+_0x192e75['toFixed'](0x2)+'px;
\x20height:'+_0xd9dffd['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2a4baa['toFixed'](0x2)+'px;
\x20top:\x20'+_0x185bb9['toFixed'](0x2)+'px;
';
this['attr'](_0x37916d,'style',_0x192e75);
_0x37916d['style']['visibility']=_0x281474;

}
},'css':function(_0x3a6016,_0x61f8e8){
if(this['JQUERYAVAILABLE'])_0x3a6016['css'](_0x61f8e8);
else{
var _0x400701='',_0x175150;
for(_0x175150 in _0x61f8e8)_0x400701+=_0x175150+':'+_0x61f8e8[_0x175150]+';
';
this['attr'](_0x3a6016,'style',_0x400701);

}
},'getOffsets':function(_0x133641){
return this['JQUERYAVAILABLE']?(_0x133641=_0x133641['offset'](),{
'left':_0x133641['left'],'top':_0x133641['top']
}):{
'left':_0x133641['offsetLeft'],'top':_0x133641['offsetTop']
};

},'attr':function(_0x5bb8e8,_0x172932,_0x13ba73){
if('undefined'===typeof _0x13ba73)return this['JQUERYAVAILABLE']?_0x5bb8e8['attr'](_0x172932):_0x5bb8e8['getAttribute'](_0x172932);
this['JQUERYAVAILABLE']?_0x5bb8e8['attr'](_0x172932,_0x13ba73):_0x5bb8e8['setAttribute'](_0x172932,_0x13ba73);

},'show':function(_0x269cd4){
_0x269cd4&&'undefined'!==typeof _0x269cd4&&(this['JQUERYAVAILABLE']?(_0x269cd4['show'](),_0x269cd4['css']('visibility','visible')):_0x269cd4&&(_0x269cd4['style']?_0x269cd4['style']['visibility']='visible':_0x269cd4[0x0]&&(_0x269cd4[0x0]['style']['visibility']='visible')));

},'hide':function(_0x5b18ec){
_0x5b18ec&&'undefined'!==typeof _0x5b18ec&&(this['JQUERYAVAILABLE']?(_0x5b18ec['hide'](),_0x5b18ec['css']('visibility','hidden')):_0x5b18ec&&(_0x5b18ec['style']?_0x5b18ec['style']['visibility']='hidden':_0x5b18ec[0x0]&&(_0x5b18ec[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0xf8d93e){
for(var _0x53dd6a=window['location']['search']['substring'](0x1)['split']('&'),_0x1a50e9=0x0;
_0x1a50e9<_0x53dd6a['length'];
_0x1a50e9++){
var _0x48fcfb=_0x53dd6a[_0x1a50e9]['split']('=');
if(decodeURIComponent(_0x48fcfb[0x0])==_0xf8d93e)return decodeURIComponent(_0x48fcfb[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x597e23=this['getQueryVariable']('device');
if(_0x597e23)switch(_0x597e23){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x449b8a=this['getQueryVariable']('force-rotate');
if(_0x449b8a)switch(_0x449b8a){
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
Vector2=function(_0x1827ba,_0x22abf8){
this['x']=_0x1827ba||0x0;
this['y']=_0x22abf8||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x302436){
typeof _0x302436===this['valType']&&(this['y']=_0x302436);
return this['y'];

},'col':function(_0xe64bf3){
typeof _0xe64bf3===this['valType']&&(this['x']=_0xe64bf3);
return this['x'];

},'add':function(_0x19f62c){
_0x19f62c instanceof Vector2?(this['x']+=_0x19f62c['x'],this['y']+=_0x19f62c['y']):(this['x']+=_0x19f62c,this['y']+=_0x19f62c);
return this;

},'sub':function(_0x2c87e2){
_0x2c87e2 instanceof Vector2?(this['x']-=_0x2c87e2['x'],this['y']-=_0x2c87e2['y']):(this['x']-=_0x2c87e2,this['y']-=_0x2c87e2);
return this;

},'mul':function(_0x42edd2){
_0x42edd2 instanceof Vector2?(this['x']*=_0x42edd2['x'],this['y']*=_0x42edd2['y']):(this['x']*=_0x42edd2,this['y']*=_0x42edd2);
return this;

},'div':function(_0xcc6ad6){
_0xcc6ad6 instanceof Vector2?(0x0!=_0xcc6ad6['x']&&(this['x']/=_0xcc6ad6['x']),0x0!=_0xcc6ad6['y']&&(this['y']/=_0xcc6ad6['y'])):0x0!=_0xcc6ad6&&(this['x']/=_0xcc6ad6,this['y']/=_0xcc6ad6);
return this;

},'equals':function(_0x3b39c1){
return this['x']==_0x3b39c1['x']&&this['y']==_0x3b39c1['y'];

},'dot':function(_0x4cab81){
return this['x']*_0x4cab81['x']+this['y']*_0x4cab81['y'];

},'cross':function(_0x5cf9e1){
return this['x']*_0x5cf9e1['y']-this['y']*_0x5cf9e1['x'];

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

},'angleTo':function(_0x2f8a4e){
return Math['acos'](this['dot'](_0x2f8a4e)/(this['length']()*_0x2f8a4e['length']()));

},'toArray':function(_0x37d5e){
return[this['x'],this['y']]['slice'](0x0,_0x37d5e||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x275c33,_0x32181d){
this['x']=_0x275c33;
this['y']=_0x32181d;
return this;

},'unit':function(){
var _0x248521=this['length']();
if(0x0<_0x248521)return new Vector2(this['x']/_0x248521,this['y']/_0x248521);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x3a8107=this['x'];
this['x']=-this['y'];
this['y']=_0x3a8107;
return this;

},'turnLeft':function(){
var _0x44972d=this['x'];
this['x']=this['y'];
this['y']=-_0x44972d;
return this;

},'rotate':function(_0x5a37d8){
var _0x5373c4=this['clone']();
this['x']=_0x5373c4['x']*Math['cos'](_0x5a37d8)-_0x5373c4['y']*Math['sin'](_0x5a37d8);
this['y']=_0x5373c4['x']*Math['sin'](_0x5a37d8)+_0x5373c4['y']*Math['cos'](_0x5a37d8);
return this;

}
};
Vector2['negative']=function(_0x9a2bf8){
return new Vector2(-_0x9a2bf8['x'],-_0x9a2bf8['y']);

};
Vector2['add']=function(_0x2616da,_0x1af2d4){
return _0x1af2d4 instanceof Vector2?new Vector2(_0x2616da['x']+_0x1af2d4['x'],_0x2616da['y']+_0x1af2d4['y']):new Vector2(_0x2616da['x']+v,_0x2616da['y']+v);

};
Vector2['subtract']=function(_0x407d21,_0x31dbd4){
return _0x31dbd4 instanceof Vector2?new Vector2(_0x407d21['x']-_0x31dbd4['x'],_0x407d21['y']-_0x31dbd4['y']):new Vector2(_0x407d21['x']-v,_0x407d21['y']-v);

};
Vector2['multiply']=function(_0x1f0dcd,_0x5949c4){
return _0x5949c4 instanceof Vector2?new Vector2(_0x1f0dcd['x']*_0x5949c4['x'],_0x1f0dcd['y']*_0x5949c4['y']):new Vector2(_0x1f0dcd['x']*v,_0x1f0dcd['y']*v);

};
Vector2['divide']=function(_0x34b749,_0x3cfef6){
return _0x3cfef6 instanceof Vector2?new Vector2(_0x34b749['x']/_0x3cfef6['x'],_0x34b749['y']/_0x3cfef6['y']):new Vector2(_0x34b749['x']/v,_0x34b749['y']/v);

};
Vector2['equals']=function(_0x9e3848,_0x5d05ba){
return _0x9e3848['x']==_0x5d05ba['x']&&_0x9e3848['y']==_0x5d05ba['y'];

};
Vector2['dot']=function(_0x344be1,_0x35857c){
return _0x344be1['x']*_0x35857c['x']+_0x344be1['y']*_0x35857c['y'];

};
Vector2['cross']=function(_0x8d4874,_0x229792){
return _0x8d4874['x']*_0x229792['y']-_0x8d4874['y']*_0x229792['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x1,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x21c)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x2d0,0x21c)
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
},'init':function(_0x4d744d){
this['domHandler']=_0x4d744d;
if('undefined'===typeof _0x4d744d)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x941184=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x941184['x'],this['mobile']['actualSize']['y']/_0x941184['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x3bdda6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x3bdda6=_0x3bdda6['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x941184['x']*_0x3bdda6;
this['mobile']['actualSize']['y']=_0x941184['y']*_0x3bdda6;
this['scaleRatioMultiplier']['x']=_0x3bdda6;
this['scaleRatioMultiplier']['y']=_0x3bdda6;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x941184=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x941184['x'],this['desktop']['actualSize']['y']/_0x941184['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x3bdda6=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x3bdda6=_0x3bdda6['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x941184['x']*_0x3bdda6,this['desktop']['actualSize']['y']=_0x941184['y']*_0x3bdda6,this['scaleRatioMultiplier']['x']=_0x3bdda6,this['scaleRatioMultiplier']['y']=_0x3bdda6);

},'resizeLayers':function(){
for(var _0x472b44=0x0;
_0x472b44<this['coreDivsToResize']['length'];
_0x472b44++){
var _0x312f8a=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x472b44]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x50ce21=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x4fc418=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x50ce21&&(_0x50ce21=0x0);
0x0>_0x4fc418&&(_0x4fc418=0x0);
ig['domHandler']['resizeOffset'](_0x312f8a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x50ce21,_0x4fc418);
var _0x4894dc=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x312f8a,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x4894dc=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x50ce21=Math['min'](_0x4894dc['x'],_0x4894dc['y']),_0x4894dc=this['mobile']['actualResolution']['y']*_0x50ce21,_0x43435d=this['mobile']['actualResolution']['x']*_0x50ce21,_0x50ce21=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x4894dc/0x2),_0x4fc418=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x43435d/0x2);
0x0>_0x50ce21&&(_0x50ce21=0x0);
0x0>_0x4fc418&&(_0x4fc418=0x0);
ig['domHandler']['resizeOffset'](_0x312f8a,Math['floor'](_0x4894dc),Math['floor'](_0x43435d),_0x50ce21,_0x4fc418);

}
}else ig['domHandler']['resize'](_0x312f8a,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x312f8a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x50ce21=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4fc418=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x50ce21&&(_0x50ce21=0x0),0x0>_0x4fc418&&(_0x4fc418=0x0),ig['domHandler']['resizeOffset'](_0x312f8a,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x50ce21,_0x4fc418));

}for(var _0x1f64b7 in this['adsToResize'])_0x472b44=ig['domHandler']['getElementById']('#'+_0x1f64b7),_0x312f8a=ig['domHandler']['getElementById']('#'+_0x1f64b7+'-Box'),_0x4894dc=(window['innerWidth']-this['adsToResize'][_0x1f64b7]['box-width'])/0x2+'px',_0x50ce21=(window['innerHeight']-this['adsToResize'][_0x1f64b7]['box-height'])/0x2+'px',_0x472b44&&ig['domHandler']['css'](_0x472b44,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x312f8a&&ig['domHandler']['css'](_0x312f8a,{
'left':_0x4894dc,'top':_0x50ce21
});
_0x472b44=ig['domHandler']['getElementById']('#canvas');
_0x312f8a=ig['domHandler']['getOffsets'](_0x472b44);
_0x472b44=_0x312f8a['left'];
_0x312f8a=_0x312f8a['top'];
_0x4894dc=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x1f64b7 in this['dynamicClickableEntityDivs']){
_0x50ce21=ig['domHandler']['getElementById']('#'+_0x1f64b7);
if(ig['ua']['mobile']){
var _0x43435d=this['dynamicClickableEntityDivs'][_0x1f64b7]['entity_pos_x'],_0x3f2edd=this['dynamicClickableEntityDivs'][_0x1f64b7]['entity_pos_y'],_0x383819=this['dynamicClickableEntityDivs'][_0x1f64b7]['width'],_0x4fc418=this['dynamicClickableEntityDivs'][_0x1f64b7]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x43435d=Math['floor'](_0x472b44+_0x43435d*this['scaleRatioMultiplier']['x'])+'px',_0x3f2edd=Math['floor'](_0x312f8a+_0x3f2edd*this['scaleRatioMultiplier']['y'])+'px',_0x383819=Math['floor'](_0x383819*this['scaleRatioMultiplier']['x'])+'px',_0x4fc418=Math['floor'](_0x4fc418*this['scaleRatioMultiplier']['y'])+'px'):(_0x43435d=Math['floor'](_0x43435d*this['sizeRatio']['x'])+'px',_0x3f2edd=Math['floor'](_0x3f2edd*this['sizeRatio']['y'])+'px',_0x383819=Math['floor'](_0x383819*this['sizeRatio']['x'])+'px',_0x4fc418=Math['floor'](_0x4fc418*this['sizeRatio']['y'])+'px');

}else _0x43435d=this['dynamicClickableEntityDivs'][_0x1f64b7]['entity_pos_x'],_0x3f2edd=this['dynamicClickableEntityDivs'][_0x1f64b7]['entity_pos_y'],_0x383819=this['dynamicClickableEntityDivs'][_0x1f64b7]['width'],_0x4fc418=this['dynamicClickableEntityDivs'][_0x1f64b7]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x43435d=Math['floor'](_0x43435d*this['sizeRatio']['x'])+'px',_0x3f2edd=Math['floor'](_0x3f2edd*this['sizeRatio']['y'])+'px',_0x383819=Math['floor'](_0x383819*this['sizeRatio']['x'])+'px',_0x4fc418=Math['floor'](_0x4fc418*this['sizeRatio']['y'])+'px'):(_0x43435d=Math['floor'](_0x472b44+_0x43435d*this['scaleRatioMultiplier']['x'])+'px',_0x3f2edd=Math['floor'](_0x312f8a+_0x3f2edd*this['scaleRatioMultiplier']['y'])+'px',_0x383819=Math['floor'](_0x383819*this['scaleRatioMultiplier']['x'])+'px',_0x4fc418=Math['floor'](_0x4fc418*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x50ce21,{
'float':'left','position':'absolute','left':_0x43435d,'top':_0x3f2edd,'width':_0x383819,'height':_0x4fc418,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x1f64b7]['font-size']&&ig['domHandler']['css'](_0x50ce21,{
'font-size':this['dynamicClickableEntityDivs'][_0x1f64b7]['font-size']*_0x4894dc+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x231b7e=!0x1,_0x231b7e=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x2e6f0e=this['domHandler']['getElementById']('#orientate'),_0x4f6ed7=this['domHandler']['getElementById']('#game');
_0x231b7e?(this['domHandler']['show'](_0x2e6f0e),this['domHandler']['hide'](_0x4f6ed7),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x4f6ed7),this['domHandler']['hide'](_0x2e6f0e),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x482abd in this['adsToResize']){
var _0xf40ad1=ig['domHandler']['getElementById']('#'+_0x482abd),_0x2d2071=ig['domHandler']['getElementById']('#'+_0x482abd+'-Box'),_0x2be83f=(window['innerWidth']-this['adsToResize'][_0x482abd]['box-width'])/0x2+'px',_0x17d075=(window['innerHeight']-this['adsToResize'][_0x482abd]['box-height'])/0x2+'px';
_0xf40ad1&&ig['domHandler']['css'](_0xf40ad1,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x2d2071&&ig['domHandler']['css'](_0x2d2071,{
'left':_0x2be83f,'top':_0x17d075
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x3d20f5){
_0x3d20f5['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x3277ce){
_0x3277ce['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x266f98){
_0x266f98['preventDefault']();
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
document['ontouchmove']=function(_0x18ca76){
window['scrollTo'](0x0,0x1);
_0x18ca76['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x2154f4=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x5bacb9='ontouchstart'in document['documentElement'];
if(_0x2154f4&&_0x5bacb9){
var _0x560c0b=_0x2154f4=!0x1,_0x52a21c=0x0,_0x4f8081=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x2154f4=!0x0);

}catch(_0x4020c5){

}try{
if(_0x2154f4)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x5735b1){

}_0x2154f4=document['head']||document['body'];
_0x5bacb9=document['createElement']('style');
_0x5bacb9['type']='text/css';
_0x5bacb9['styleSheet']?_0x5bacb9['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x5bacb9['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x2154f4['appendChild'](_0x5bacb9);
try{
addEventListener('test',null,{
get 'passive'(){
_0x560c0b=!0x0;

}
});

}catch(_0x265a5f){

}document['addEventListener']('touchstart',function(_0x425164){
0x1===_0x425164['touches']['length']&&(_0x52a21c=_0x425164['touches'][0x0]['clientY'],_0x4f8081=0x0===window['pageYOffset']);

},!!_0x560c0b&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x30dc15){
var _0x16e5b2;
if(_0x16e5b2=_0x4f8081){
_0x4f8081=!0x1;
_0x16e5b2=_0x30dc15['touches'][0x0]['clientY'];
var _0x1ddd5e=_0x16e5b2-_0x52a21c;
_0x16e5b2=(_0x52a21c=_0x16e5b2,0x0<_0x1ddd5e);

}if(_0x16e5b2)return _0x30dc15['preventDefault']();

},!!_0x560c0b&&{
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
},'run':function(_0x5d9b6a,_0x414b9d){
if(this['apiAvailable'][_0x5d9b6a])this['apiAvailable'][_0x5d9b6a](_0x414b9d);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x3d0e4c){
this['debug']&&console['log']('play\x20sound\x20',_0x3d0e4c);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x2618a9){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x2618a9?this['stayMuteFlag']=!0x0:_0x2618a9&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x842076){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x842076?this['stayMuteFlag']=!0x1:_0x842076&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x311430,_0x487a63){
this['parent'](_0x311430,_0x487a63);
for(var _0x141777 in _0x311430)this['soundList'][_0x141777]=_0x141777,ig['music']['add'](_0x311430[_0x141777]['path']+'.*',_0x141777);
_0x487a63&&_0x487a63['loop']&&(ig['music']['loop']=_0x487a63['loop']);

},'play':function(_0x592977){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x592977?ig['music']['play'](_0x592977):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x5ccb84){
console['log']('impactmusic:',_0x5ccb84);
ig['music']['volume']=0x0>_0x5ccb84?0x0:isNaN(_0x5ccb84)?0x1:0x1<_0x5ccb84?0x1:_0x5ccb84;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x443bc3){
this['parent'](_0x443bc3);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x32d5a7){
this['parent'](_0x32d5a7);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x33d0b5,_0x1aa19c){
this['parent'](_0x33d0b5,_0x1aa19c);
for(var _0xf32052 in _0x33d0b5){
var _0x231927=new ig['Sound'](_0x33d0b5[_0xf32052]['path']+'.*');
this['soundList'][_0xf32052]=_0x231927;

}
},'play':function(_0x4c73db){
this['stayMuteFlag']||('object'===typeof _0x4c73db?(console['log'](_0x4c73db+'\x20exists'),_0x4c73db['play']()):'string'===typeof _0x4c73db&&this['soundList'][_0x4c73db]['play']());

},'stop':function(_0x4a49e6){
this['parent'](_0x4a49e6);
_0x4a49e6['stop']();

},'volume':function(_0x12d12b){
ig['soundManager']['volume']=0x0>_0x12d12b?0x0:isNaN(_0x12d12b)?0x1:0x1<_0x12d12b?0x1:_0x12d12b;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x5149da){
this['parent'](_0x5149da);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x58a3cc){
this['parent'](_0x58a3cc);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x67a801,_0x2847fe){
this['parent'](_0x67a801,_0x2847fe);
for(var _0x3ccd5c in _0x67a801){
var _0x1c89a5=_0x67a801[_0x3ccd5c]['path'],_0x1c89a5=new Howl({
'src':[_0x1c89a5+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x1c89a5+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3ccd5c]=_0x1c89a5;

}
},'play':function(_0x1fb33d){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x1fb33d?_0x1fb33d['play']():'string'===typeof _0x1fb33d&&this['soundList'][_0x1fb33d]['play']());

},'stop':function(_0x472026){
this['parent'](_0x472026);
'object'===typeof _0x472026?_0x472026['stop']():'string'===typeof _0x472026&&this['soundList'][_0x472026]['stop']();

},'volume':function(_0x4e396b){
for(var _0x1f0f61 in this['soundList']){
if(0x0>_0x4e396b){
this['soundList'][_0x1f0f61]['volume'](0x0);
break;

}isNaN(_0x4e396b)?this['soundList'][_0x1f0f61]['volume'](0x1):0x1<_0x4e396b?this['soundList'][_0x1f0f61]['volume'](0x1):this['soundList'][_0x1f0f61]['volume'](_0x4e396b);

}
},'getVolume':function(){
for(var _0x386c04 in this['soundList'])return this['soundList'][_0x386c04]['volume']();

},'mute':function(_0x2f9f46){
this['parent'](_0x2f9f46);
Howler['mute'](!0x0);

},'unmute':function(_0x4c44cd){
this['parent'](_0x4c44cd);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x92ac77,_0x5cad53){
this['parent'](_0x92ac77,_0x5cad53);
for(var _0x1eeb6f in _0x92ac77){
var _0x3e27f1=_0x92ac77[_0x1eeb6f]['path'],_0x3e27f1=new Howl({
'src':[_0x3e27f1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3e27f1+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1eeb6f]=_0x3e27f1;

}
},'play':function(_0x42af6e){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x42af6e)this['bgmPlaying']=!0x0,_0x42af6e['play']();
else if('string'===typeof _0x42af6e)this['bgmPlaying']=!0x0,this['soundList'][_0x42af6e]['play']();
else for(var _0x45d66d in this['soundList']){
this['soundList'][_0x45d66d]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x14afb9){
this['parent'](_0x14afb9);
if(this['bgmPlaying']){
for(var _0x2a7ed6 in this['soundList'])this['soundList'][_0x2a7ed6]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x203593){
console['log']('howler',_0x203593);
for(var _0x56260e in this['soundList']){
if(0x0>_0x203593){
this['soundList'][_0x56260e]['volume'](0x0);
break;

}isNaN(_0x203593)?this['soundList'][_0x56260e]['volume'](0x1):0x1<_0x203593?this['soundList'][_0x56260e]['volume'](0x1):this['soundList'][_0x56260e]['volume'](_0x203593);

}
},'getVolume':function(){
for(var _0x486f3f in this['soundList'])return this['soundList'][_0x486f3f]['volume']();

},'mute':function(_0x8da277){
this['parent'](_0x8da277);
Howler['mute'](!0x0);

},'unmute':function(_0x4952e9){
this['parent'](_0x4952e9);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x471aff,_0x349ace){
this['parent'](_0x471aff,_0x349ace);
for(var _0x3c86f1 in _0x471aff){
this['soundList'][_0x3c86f1]=_0x3c86f1;
var _0x461837=_0x471aff[_0x3c86f1]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x461837+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x461837+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x471aff[_0x3c86f1]['startMp3'],'end':_0x471aff[_0x3c86f1]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x306235){
console['log']('jukebox:',_0x306235);
0x0>=_0x306235?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x306235)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x306235?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x306235);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x1b1561){
this['parent'](_0x1b1561);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x537418){
this['parent'](_0x537418);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x21db13){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x3a5331){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x1045bf){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x21db13));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x21db13,this['initWebAudio'](_0x21db13));

},'initWebAudio':function(_0x13b1f4){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x212a12='start',_0x145987='stop',_0x1043a0=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x1043a0['start']&&(_0x212a12='noteOn');
this['webaudio']['compatibility']['start']=_0x212a12;
'function'!==typeof _0x1043a0['stop']&&(_0x145987='noteOff');
this['webaudio']['compatibility']['stop']=_0x145987;
for(var _0x2602a0 in _0x13b1f4){
this['soundList'][_0x2602a0]=_0x2602a0;
var _0x145987=_0x13b1f4[_0x2602a0]['path'],_0x212a12=_0x145987+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3383d5=_0x145987+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3383d5=_0x212a12):(_0x145987=navigator['userAgent']['toLowerCase'](),-0x1!=_0x145987['indexOf']('safari')&&-0x1>=_0x145987['indexOf']('chrome')&&(_0x3383d5=_0x212a12),_0x145987['indexOf']('win64')&&(_0x3383d5=_0x212a12));
var _0x5df3a4=new XMLHttpRequest();
_0x5df3a4['open']('GET',_0x3383d5,!0x0);
_0x5df3a4['responseType']='arraybuffer';
_0x5df3a4['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5df3a4['response'],function(_0x124abe){
this['webaudio']['buffer']=_0x124abe;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3383d5+'\x22.');

});

}['bind'](this);
_0x5df3a4['send']();
if(0x4==_0x5df3a4['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x1faeb1){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x13b1f4));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x1f80db=function(){
var _0x31c4d5=webaudio['context'],_0x3c3530=_0x31c4d5['createBuffer'](0x1,0x1,0x5622),_0x34ae72=_0x31c4d5['createBufferSource']();
_0x34ae72['buffer']=_0x3c3530;
_0x34ae72['connect'](_0x31c4d5['destination']);
'undefined'===typeof _0x34ae72['start']?_0x34ae72['noteOn'](0x0):_0x34ae72['start'](0x0);
setTimeout(function(){
(_0x34ae72['playbackState']===_0x34ae72['PLAYING_STATE']||_0x34ae72['playbackState']===_0x34ae72['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x1f80db,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x1f80db,!0x1);

}
},'initHTML5Audio':function(_0x34e768){
if(this['useHTML5Audio']&&this['audio']){
var _0x43ad00=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x43ad00['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x43ad00['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x43ad00['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x43ad00['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x43ad00['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x43ad00['canPlayType']('audio/x-m4a;
')||_0x43ad00['canPlayType']('audio/m4a;
')||_0x43ad00['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x43ad00['canPlayType']('audio/x-mp4;
')||_0x43ad00['canPlayType']('audio/mp4;
')||_0x43ad00['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x43ad00['canPlayType']('audio/webm;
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
for(var _0x41cb19 in _0x34e768){
this['soundList'][_0x41cb19]=_0x41cb19;
var _0x5d80e2=_0x34e768[_0x41cb19]['path'],_0x43ad00=_0x5d80e2+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5d80e2=_0x5d80e2+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x539f07=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x539f07=_0x43ad00:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x539f07=_0x5d80e2);
if(_0x539f07){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x539f07=_0x5d80e2):(_0x34e768=navigator['userAgent']['toLowerCase'](),-0x1!=_0x34e768['indexOf']('safari')&&-0x1>=_0x34e768['indexOf']('chrome')&&(_0x539f07=_0x5d80e2));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x539f07;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x539f07;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x4922aa=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x4922aa,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x4922aa,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x293c68,_0x5e6732){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x5e6732&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x40c625='start',_0x1089f9='stop',_0x2632e7=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2632e7['start']&&(_0x40c625='noteOn');
this['webaudio']['compatibility']['start']=_0x40c625;
'function'!==typeof _0x2632e7['stop']&&(_0x1089f9='noteOff');
this['webaudio']['compatibility']['stop']=_0x1089f9;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x53aa17){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x293c68||isNaN(_0x293c68))_0x293c68=0x0,this['pausedTime']&&(_0x293c68=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x293c68,this['webaudio']['buffer']['duration']-_0x293c68),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x293c68));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x293c68);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x46239e=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x293c68)&&(_0x293c68=0x0,this['pausedTime']&&(_0x293c68=this['pausedTime'])),_0x40c625=this['_duration']-_0x293c68,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x28c896=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x28c896;

}this['play']();

}['bind'](this),0x3e8*_0x40c625+this['playDelay']),0x4===_0x46239e['readyState']||!_0x46239e['readyState']&&navigator['isCocoonJS'])_0x46239e['readyState']=0x4,_0x46239e['currentTime']=_0x293c68,_0x46239e['muted']=this['muteFlag']||_0x46239e['muted'],_0x46239e['volume']=this['_volume'],setTimeout(function(){
_0x46239e['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x3ff935=function(){
typeof('function'==this['play'])&&(this['play'](),_0x46239e['removeEventListener']('canplaythrough',_0x3ff935,!0x1));

}['bind'](this);
_0x46239e['addEventListener']('canplaythrough',_0x3ff935,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x5d40e7=this['audio'];
0x4==_0x5d40e7['readyState']&&(this['pausedTime']=_0x5d40e7['currentTime'],_0x5d40e7['currentTime']=0x0,_0x5d40e7['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x20f8c5){
if(isNaN(_0x20f8c5)||null==_0x20f8c5)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x20f8c5,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x51fd23){
this['parent'](_0x51fd23);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x1db159){
this['parent'](_0x1db159);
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
},'buttonSound':{
'path':'media/audio/click'
},'popSound':{
'path':'media/audio/pop'
},'hitSound':{
'path':'media/audio/hit'
},'bonusSound':{
'path':'media/audio/bonus'
},'buzzSound':{
'path':'media/audio/buzz'
}
},'bgm':{
'background':{
'path':'media/audio/bgm','startOgg':0x0,'endOgg':10.645,'startMp3':0x0,'endMp3':10.645
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-handler')['requires']('plugins.audio.impact-music-player','plugins.audio.impact-sound-player','plugins.audio.howler-player','plugins.audio.howler-music-player','plugins.audio.jukebox-player','plugins.audio.webaudio-music-player','plugins.audio.sound-info')['defines'](function(){
ig['SoundHandler']=ig['Class']['extend']({
'bgmPlayer':null,'sfxPlayer':null,'focusBlurMute':!0x1,'soundInfo':new SoundInfo(),'init':function(){
console['log']('Initiating\x20sound\x20handler');
ig['ua']['mobile']?(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new JukeboxPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}))):(this['bgmPlayer']=new WebaudioMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
}),this['bgmPlayer']['isSupported']||(this['bgmPlayer']=new ImpactMusicPlayer(this['soundInfo']['bgm'],{
'loop':!0x0
})));
this['sfxPlayer']=new HowlerPlayer(this['soundInfo']['sfx']);

},'unlockWebAudio':function(){
Howler&&(Howler['ctx']&&'running'!==Howler['ctx']['state']&&Howler['ctx']['resume'](),Howler['_audioUnlocked']||'function'===typeof Howler['_unlockAudio']&&Howler['_unlockAudio']());
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x2c4e0d){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2c4e0d);

},'muteBGM':function(_0x5ccedc){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x5ccedc);

},'unmuteSFX':function(_0x419cf9){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x419cf9);

},'unmuteBGM':function(_0x36fa05){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x36fa05);

},'muteAll':function(_0x62ca39){
this['muteSFX'](_0x62ca39);
this['muteBGM'](_0x62ca39);

},'unmuteAll':function(_0x17e26a){
this['unlockWebAudio']();
this['unmuteSFX'](_0x17e26a);
this['unmuteBGM'](_0x17e26a);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x100453;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x361a80=this['bgmPlayer']['jukeboxPlayer'];
if(_0x361a80){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x100453=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x4a494e=0.1;
ig['ua']['mobile']&&(_0x4a494e=0.115,ig['ua']['android']&&(_0x4a494e=0.45,_0x100453&&(_0x4a494e=0.3)));
_0x361a80['settings']['spritemap']['music']&&(_0x100453=_0x361a80['settings']['spritemap']['music']['end']-_0x4a494e,_0x361a80['getCurrentTime']()>=_0x100453&&(_0x100453=_0x361a80['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x361a80['play'](_0x100453,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4a494e)):_0x361a80['setCurrentTime'](_0x100453)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x100453=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x4a494e=0.1,ig['ua']['mobile']&&(_0x4a494e=0.115,ig['ua']['android']&&(_0x4a494e=0.45,_0x100453&&(_0x4a494e=0.3))),_0x361a80=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x361a80=0.05),ig['music']['currentTrack']&&(_0x100453=ig['music']['currentTrack']['duration']-_0x4a494e,ig['music']['currentTrack']['currentTime']>=_0x100453&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x361a80,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x4a494e)):ig['music']['currentTrack']['currentTime']=_0x361a80)));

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
var _0x2d5f4a=null;
this['browserPrefixes']['forEach'](function(_0x59b95b){
if(this['getHiddenPropertyName'](_0x59b95b)in document)return _0x2d5f4a=_0x59b95b;

}['bind'](this));
return _0x2d5f4a;

},'getHiddenPropertyName':function(_0x1a29e4){
return _0x1a29e4?_0x1a29e4+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x246792){
return(_0x246792?_0x246792:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x4cd1cc){
return _0x4cd1cc?_0x4cd1cc+'VisibilityState':'visibilityState';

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

},'focus':function(_0x31086f){
window['focus']&&_0x31086f&&window['focus']();

},'handleDelayedEvent':function(_0x5c991c){
if(!this['hasView']()||'pause'===_0x5c991c['type']||'pageHide'===_0x5c991c['type']||'blur'===_0x5c991c['type']||'focusout'===_0x5c991c['type']){
if('blur'===_0x5c991c['type']||'focusout'===_0x5c991c['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x5c991c);

}if('focus'===_0x5c991c['type']||'focusin'===_0x5c991c['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x5c991c);

},'startDelayedEventHandler':function(_0x24262c){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x2fb9af){
this['handleDelayedEvent'](_0x2fb9af);

}['bind'](this,_0x24262c),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x24262c):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x345278){
this['handleDelayedEvent'](_0x345278);

}['bind'](this,_0x24262c),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x24262c):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x33dd12){
this['handleDelayedEvent'](_0x33dd12);

}['bind'](this,_0x24262c),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x24262c);

},'onChange':function(_0x52e8ce){
this['startDelayedEventHandler'](_0x52e8ce);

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

},'isSet':function(_0x168568){
return null!==this['get'](_0x168568);

},'initUnset':function(_0x5f13f5,_0x341678){
null===this['get'](_0x5f13f5)&&this['set'](_0x5f13f5,_0x341678);

},'get':function(_0x4252fb){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x4252fb));

}catch(_0x195c78){
return window['localStorage']['getItem'](_0x4252fb);

}
},'getInt':function(_0x266e09){
return~~this['get'](_0x266e09);

},'getFloat':function(_0x4f4dde){
return parseFloat(this['get'](_0x4f4dde));

},'getBool':function(_0x545a2f){
return!!this['get'](_0x545a2f);

},'key':function(_0x1b4ff2){
return this['isCapable']()?window['localStorage']['key'](_0x1b4ff2):null;

},'set':function(_0x299ced,_0xc2e96e){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x299ced,JSON['stringify'](_0xc2e96e));

}catch(_0x18a1fc){
console['log'](_0x18a1fc);

}
},'setHighest':function(_0x3ad190,_0xe7994e){
_0xe7994e>this['getFloat'](_0x3ad190)&&this['set'](_0x3ad190,_0xe7994e);

},'remove':function(_0x2f35e4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x2f35e4);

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
for(var _0x54d284 in this['bindings']){
this[_0x54d284]=_0x54d284;
for(var _0x56276b=0x0;
_0x56276b<this['bindings'][_0x54d284]['length'];
_0x56276b++)ig['input']['bind'](this['bindings'][_0x54d284][_0x56276b],_0x54d284);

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
for(var _0x543ba6 in this['bindings']){
this[_0x543ba6]=_0x543ba6;
for(var _0x456068=0x0;
_0x456068<this['bindings'][_0x543ba6]['length'];
_0x456068++)ig['input']['bind'](this['bindings'][_0x543ba6][_0x456068],_0x543ba6);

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
var _0x24e233=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x24e233&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x24e233;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x168ddc){
return'object'==typeof _0x168ddc?_0x168ddc['pressed']:0x1==_0x168ddc;

},'buttonDown':function(_0x31a3ac){
if(_0x31a3ac=this['bindings'][_0x31a3ac])this['states'][_0x31a3ac]=!0x0,this['downLocks'][_0x31a3ac]||(this['presses'][_0x31a3ac]=!0x0,this['downLocks'][_0x31a3ac]=!0x0);

},'buttonUp':function(_0x4b6961){
if((_0x4b6961=this['bindings'][_0x4b6961])&&this['downLocks'][_0x4b6961]&&!this['upLocks'][_0x4b6961])this['states'][_0x4b6961]=!0x1,this['releases'][_0x4b6961]=!0x0,this['upLocks'][_0x4b6961]=!0x0;

},'clearPressed':function(){
for(var _0x14add6 in this['releases'])this['states'][_0x14add6]=!0x1,this['downLocks'][_0x14add6]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x3835db,_0x5edc87){
this['bindings'][_0x3835db]=_0x5edc87;

},'unbind':function(_0x53ded9){
this['releases'][this['bindings'][_0x53ded9]]=!0x0;
this['bindings'][_0x53ded9]=null;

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

},'state':function(_0x1c44f6){
return this['states'][_0x1c44f6];

},'pressed':function(_0x53043a){
return this['presses'][_0x53043a];

},'released':function(_0x166b71){
return this['releases'][_0x166b71];

},'clamp':function(_0x1ff209,_0x41ab53,_0x495970){
return _0x1ff209<_0x41ab53?_0x41ab53:_0x1ff209>_0x495970?_0x495970:_0x1ff209;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x1c474f in this['bindings']){
for(var _0x3da717=!0x1,_0x1c4074=0x0;
_0x1c4074<this['list']['length'];
_0x1c4074++){
var _0x10647a=this['list'][_0x1c4074];
if(_0x10647a&&_0x10647a['buttons']&&this['buttonPressed'](_0x10647a['buttons'][_0x1c474f])){
_0x3da717=!0x0;
break;

}
}_0x3da717?this['buttonDown'](_0x1c474f):this['buttonUp'](_0x1c474f);

}for(_0x1c4074=0x0;
_0x1c4074<this['list']['length'];
_0x1c4074++)if((_0x10647a=this['list'][_0x1c4074])&&_0x10647a['axes']){
_0x1c474f=_0x10647a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x3da717=_0x10647a['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x30c2bc=_0x10647a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x10647a=_0x10647a['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1c474f)?0x0:_0x1c474f;
this['leftStick']['y']+=isNaN(_0x3da717)?0x0:_0x3da717;
this['rightStick']['x']+=isNaN(_0x30c2bc)?0x0:_0x30c2bc;
this['rightStick']['y']+=isNaN(_0x10647a)?0x0:_0x10647a;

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
for(var _0x511bf1 in this['bindings'])for(var _0xb3529f=0x0;
_0xb3529f<this['bindings'][_0x511bf1]['length'];
_0xb3529f++)ig['gamepadInput']['bind'](this['bindings'][_0x511bf1][_0xb3529f],_0x511bf1);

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
for(var _0xa2f779=[],_0x157730=0x0;
_0x157730<ig['multitouchInput']['touches']['length'];
_0x157730++){
var _0x7088ae=ig['multitouchInput']['touches'][_0x157730];
_0xa2f779['push']({
'x':_0x7088ae['x'],'y':_0x7088ae['y']
});

}return _0xa2f779;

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

},'touchmove':function(_0xbd9cc5){
if(ig['ua']['touchDevice']){
var _0x5ec9a0=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2481fa=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5ec9a0=ig['system']['scale']*(_0x5ec9a0/ ig['system']['realWidth']),_0x2481fa=ig['system']['scale']*(_0x2481fa/ ig['system']['realHeight']);
if(_0xbd9cc5['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xbd9cc5['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x4c6ce3={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4c6ce3=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x3e0ea0=0x0;
_0x3e0ea0<_0xbd9cc5['touches']['length'];
_0x3e0ea0++){
var _0x3fd607=_0xbd9cc5['touches'][_0x3e0ea0];
_0x3fd607&&this['touches']['push']({
'x':(_0x3fd607['clientX']-_0x4c6ce3['left'])/_0x5ec9a0,'y':(_0x3fd607['clientY']-_0x4c6ce3['top'])/_0x2481fa
});

}
}else this['windowMove'](_0xbd9cc5);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x121b5e){

}
},'touchdown':function(_0x314a31){
var _0x2d1ae2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xdd8578=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2d1ae2=ig['system']['scale']*(_0x2d1ae2/ ig['system']['realWidth']),_0xdd8578=ig['system']['scale']*(_0xdd8578/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x314a31);
else if(ig['ua']['touchDevice']&&_0x314a31['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x314a31['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2febca={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2febca=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x571a2f=0x0;
_0x571a2f<_0x314a31['touches']['length'];
_0x571a2f++){
var _0x1203d4=_0x314a31['touches'][_0x571a2f];
_0x1203d4&&this['touches']['push']({
'x':(_0x1203d4['clientX']-_0x2febca['left'])/_0x2d1ae2,'y':(_0x1203d4['clientY']-_0x2febca['top'])/_0xdd8578
});

}
}
},'touchup':function(_0x52d6f0){
var _0x1283e2=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x1283e2=ig['system']['scale']*(_0x1283e2/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x52d6f0);
else{
this['lastEventUp']=_0x52d6f0;
var _0x1be9b1={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1be9b1=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x52d6f0=(_0x52d6f0['changedTouches'][0x0]['clientX']-_0x1be9b1['left'])/_0x1283e2;
for(_0x1283e2=0x0;
_0x1283e2<this['touches']['length'];
_0x1283e2++)this['touches'][_0x1283e2]['x']>=_0x52d6f0-0x28&&this['touches'][_0x1283e2]['x']<=_0x52d6f0+0x28&&this['touches']['splice'](_0x1283e2,0x1);

}
}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x11d56b){

}
},'windowKeyDown':function(_0x1f0846){
var _0x4dd7fd=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xca9f4b=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4dd7fd=ig['system']['scale']*(_0x4dd7fd/ ig['system']['realWidth']),_0xca9f4b=ig['system']['scale']*(_0xca9f4b/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x317e54={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x317e54=ig['system']['canvas']['getBoundingClientRect']());
_0x1f0846=_0x1f0846['changedTouches']?_0x1f0846['changedTouches']:[_0x1f0846];
for(var _0x44737f=0x0;
_0x44737f<_0x1f0846['length'];
++_0x44737f){
for(var _0x370b3c=_0x1f0846[_0x44737f],_0x3b349e='undefined'!=typeof _0x370b3c['identifier']?_0x370b3c['identifier']:'undefined'!=typeof _0x370b3c['pointerId']?_0x370b3c['pointerId']:0x1,_0x541340=(_0x370b3c['clientX']-_0x317e54['left'])/_0x4dd7fd,_0x370b3c=(_0x370b3c['clientY']-_0x317e54['top'])/_0xca9f4b,_0x4075a8=0x0;
_0x4075a8<this['touches']['length'];
++_0x4075a8)this['touches'][_0x4075a8]['identifier']==_0x3b349e&&this['touches']['splice'](_0x4075a8,0x1);
this['touches']['push']({
'x':_0x541340,'y':_0x370b3c,'identifier':_0x3b349e
});

}for(_0x4dd7fd=0x0;
_0x4dd7fd<this['touches']['length'];
_0x4dd7fd++);

}
},'windowKeyUp':function(_0x38503d){
_0x38503d='undefined'!=typeof _0x38503d['identifier']?_0x38503d['identifier']:'undefined'!=typeof _0x38503d['pointerId']?_0x38503d['pointerId']:0x1;
for(var _0xb98351=0x0;
_0xb98351<this['touches']['length'];
++_0xb98351)this['touches'][_0xb98351]['identifier']==_0x38503d&&this['touches']['splice'](_0xb98351,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x582c50){

}
},'windowMove':function(_0x4e81b1){
var _0x4a75bc=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x537ea2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4a75bc=ig['system']['scale']*(_0x4a75bc/ ig['system']['realWidth']),_0x537ea2=ig['system']['scale']*(_0x537ea2/ ig['system']['realHeight']),_0xa137cf={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0xa137cf=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x1f1912='undefined'!=typeof _0x4e81b1['identifier']?_0x4e81b1['identifier']:'undefined'!=typeof _0x4e81b1['pointerId']?_0x4e81b1['pointerId']:0x1,_0xe97faf=0x0;
_0xe97faf<this['touches']['length'];
++_0xe97faf)if(this['touches'][_0xe97faf]['identifier']==_0x1f1912){
var _0x3c0d7c=(_0x4e81b1['clientY']-_0xa137cf['top'])/_0x537ea2;
this['touches'][_0xe97faf]['x']=(_0x4e81b1['clientX']-_0xa137cf['left'])/_0x4a75bc;
this['touches'][_0xe97faf]['y']=_0x3c0d7c;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x3aa5e5){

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

},'initUnset':function(_0x3acee4,_0x7fb844){
null===this['get'](_0x3acee4)&&this['set'](_0x3acee4,_0x7fb844);

},'set':function(_0x431d22,_0x4adda8){
this['tempData'][_0x431d22]=JSON['stringify'](_0x4adda8);

},'setHighest':function(_0x1f4b9d,_0x52d94c){
_0x52d94c>this['getFloat'](_0x1f4b9d)&&this['set'](_0x1f4b9d,_0x52d94c);

},'get':function(_0x47ab56){
return'undefined'==typeof this['tempData'][_0x47ab56]?null:JSON['parse'](this['tempData'][_0x47ab56]);

},'getInt':function(_0x2fd862){
return~~this['get'](_0x2fd862);

},'getFloat':function(_0x177d84){
return parseFloat(this['get'](_0x177d84));

},'getBool':function(_0x3d0314){
return!!this['get'](_0x3d0314);

},'isSet':function(_0x84e073){
return null!==this['get'](_0x84e073);

},'remove':function(_0x5b51c2){
delete this['tempData'][_0x5b51c2];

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

}catch(_0x19146d){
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

},'press':function(_0x40d8f4){
return ig['input']['pressed'](_0x40d8f4)||this['gamepad']&&this['gamepad']['press'](_0x40d8f4)?!0x0:!0x1;

},'held':function(_0x1e1e6e){
return ig['input']['state'](_0x1e1e6e)||this['gamepad']&&this['gamepad']['state'](_0x1e1e6e)?!0x0:!0x1;

},'release':function(_0x57c910){
return ig['input']['released'](_0x57c910)||this['gamepad']&&this['gamepad']['released'](_0x57c910)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x4012c2,_0x1381c1,_0x2f2bd3,_0x4362f3,_0x22d47b){
return _0x4012c2['x']>_0x1381c1+_0x4362f3||_0x4012c2['x']<_0x1381c1||_0x4012c2['y']>_0x2f2bd3+_0x22d47b||_0x4012c2['y']<_0x2f2bd3?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2ad11c){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x793873){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x793873);

},'storageGet':function(_0x55f804){
return!this['localStorageSupport']?null:this['storage']['get'](_0x55f804);

},'storageSet':function(_0x22fa93,_0x2fb015){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x22fa93,_0x2fb015);

},'assert':function(_0xa13db,_0x17e00f,_0x5e605f){
if(_0x17e00f!==_0x5e605f)throw'actualValue:'+_0x17e00f+'\x20not\x20equal\x20to\x20testValue:'+_0x5e605f+'\x20at\x20'+_0xa13db;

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
},'init':function(_0x1d3aa5,_0x3e72c0,_0x2767d7){
this['parent'](_0x1d3aa5,_0x3e72c0,_0x2767d7);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x128cec=ig['system']['context'];
_0x128cec['save']();
this['centeredScale']?(_0x128cec['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x128cec['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x128cec['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x128cec['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0));
_0x128cec['restore']();

},'setScale':function(_0x3e1aea,_0x3e032d){
var _0xbf4e44=this['size']['x'],_0x28b570=this['size']['y'];
this['scale']['x']=_0x3e1aea||this['scale']['x'];
this['scale']['y']=_0x3e032d||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0xbf4e44-this['size']['x'])/0x2;
this['pos']['y']+=(_0x28b570-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='MJS-pop-the-frog';
ig['Game']['prototype']['version']='1.0.0';
ig['Game']['prototype']['sessionData']={

};
ig['Game']['prototype']['initData']=function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'highscore':0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x270ae2=this['storage']['get'](this['storageName']);
if(null===_0x270ae2||'undefined'===typeof _0x270ae2)_0x270ae2=this['initData']();
for(var _0x1d0651 in _0x270ae2)this['sessionData'][_0x1d0651]=_0x270ae2[_0x1d0651];
this['storage']['set'](this['storageName'],_0x270ae2);

};
ig['Game']['prototype']['saveAll']=function(){
var _0xf2be71=this['storage']['get'](this['storageName']),_0x31c5a9;
for(_0x31c5a9 in _0xf2be71)_0xf2be71[_0x31c5a9]=this['sessionData'][_0x31c5a9];
this['storage']['set'](this['storageName'],_0xf2be71);

};
ig['Game']['prototype']['load']=function(_0x131e12){
return this['storage']['get'](this['storageName'])[_0x131e12];

};
ig['Game']['prototype']['save']=function(_0x49fb9f,_0x362593){
var _0x34067b=this['storage']['get'](this['storageName']);
_0x34067b[_0x49fb9f]=_0x362593;
this['storage']['set'](this['storageName'],_0x34067b);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/background.png'),'splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingBarSize':{
'x':0x190,'y':0x26
},'init':function(_0x55b8da,_0x42f883){
this['parent'](_0x55b8da,_0x42f883);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x1bd8ee){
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
\x20font-family:\x20grobold;
\x27>'+_STRINGS['Splash']['TapToStart']+'</div></div>';
(document['getElementById']('play')['parentNode']||document['getElementById']('ajaxbar'))['appendChild'](this['desktopCoverDIV']);
try{
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&console['log']('sizeHandler'));

}catch(_0x14f469){
console['log'](_0x14f469);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x1bd8ee&&_0x1bd8ee();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();
this['customAnim']['update']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['responsive']['width'],ig['responsive']['height']);
var _0x3bc932=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0xe67b1f=ig['responsive']['fillScale'];
w=this['loadingBarSize']['x'];
h=this['loadingBarSize']['y'];
x=0.5*ig['responsive']['width']-w/0x2;
y=0.65*ig['responsive']['height'];
ig['responsive']['drawScaledImage'](this['bg'],_0x3bc932['x'],_0x3bc932['y'],_0xe67b1f,_0xe67b1f,0.5,0.5);
ig['ua']['mobile']?this['splashMobile']['draw'](_0x3bc932['x']-0.5*this['splashMobile']['width'],_0x3bc932['y']-0.5*this['splashMobile']['height']):this['splashDesktop']['draw'](_0x3bc932['x']-0.5*this['splashDesktop']['width'],_0x3bc932['y']-0.5*this['splashDesktop']['height']);
this['loadingFrameImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']);
this['loadingBarImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x1d8b06){
for(var _0x91f4a2=0x0;
_0x91f4a2<this['length'];
++_0x91f4a2)if(this[_0x91f4a2]===_0x1d8b06)return _0x91f4a2;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x3f8809=[],_0x3b2a4a=0x0;
_0x3b2a4a<this['tweens']['length'];
_0x3b2a4a++)this['tweens'][_0x3b2a4a]['update'](),this['tweens'][_0x3b2a4a]['complete']||_0x3f8809['push'](this['tweens'][_0x3b2a4a]);
this['tweens']=_0x3f8809;

}
};
ig['Entity']['prototype']['tween']=function(_0x1b270f,_0x54a9d4,_0x5cfe0a){
_0x1b270f=new ig['Tween'](this,_0x1b270f,_0x54a9d4,_0x5cfe0a);
this['tweens']['push'](_0x1b270f);
return _0x1b270f;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x13907a=0x0;
_0x13907a<this['tweens']['length'];
_0x13907a++)this['tweens'][_0x13907a]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x520863=0x0;
_0x520863<this['tweens']['length'];
_0x520863++)this['tweens'][_0x520863]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x451d61){
for(var _0x3f0166=0x0;
_0x3f0166<this['tweens']['length'];
_0x3f0166++)this['tweens'][_0x3f0166]['stop'](_0x451d61);

};
ig['Tween']=function(_0x505ecb,_0x43f024,_0x2791be,_0x4826a0){
var _0x1039c2={

},_0x17963e={

},_0x116764={

},_0x263b45=0x0,_0x256ffb=!0x1,_0x232ce2=!0x1,_0x473688=!0x1;
this['duration']=_0x2791be;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=this['onStart']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x4826a0);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x2df3b7){
_0x473688=_0x2df3b7;

};
this['initEnd']=function(_0x4e7b7b,_0x149549,_0x26b33c){
if('object'!==typeof _0x149549[_0x4e7b7b])_0x26b33c[_0x4e7b7b]=_0x149549[_0x4e7b7b];
else for(subprop in _0x149549[_0x4e7b7b])_0x26b33c[_0x4e7b7b]||(_0x26b33c[_0x4e7b7b]={

}),this['initEnd'](subprop,_0x149549[_0x4e7b7b],_0x26b33c[_0x4e7b7b]);

};
this['initStart']=function(_0x3d628a,_0x3e7cdd,_0xd3284f,_0x3c0366){
if('object'!==typeof _0xd3284f[_0x3d628a])'undefined'!==typeof _0x3e7cdd[_0x3d628a]&&(_0x3c0366[_0x3d628a]=_0xd3284f[_0x3d628a]);
else for(subprop in _0xd3284f[_0x3d628a])_0x3c0366[_0x3d628a]||(_0x3c0366[_0x3d628a]={

}),'undefined'!==typeof _0x3e7cdd[_0x3d628a]&&this['initStart'](subprop,_0x3e7cdd[_0x3d628a],_0xd3284f[_0x3d628a],_0x3c0366[_0x3d628a]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x263b45=0x0;
-0x1==_0x505ecb['tweens']['indexOf'](this)&&_0x505ecb['tweens']['push'](this);
_0x232ce2=!0x0;
_0x256ffb=new ig['Timer']();
for(var _0x17e82d in _0x43f024)this['initEnd'](_0x17e82d,_0x43f024,_0x17963e);
for(_0x17e82d in _0x17963e)this['initStart'](_0x17e82d,_0x17963e,_0x505ecb,_0x1039c2),this['initDelta'](_0x17e82d,_0x116764,_0x505ecb,_0x17963e);
if(this['onStart'])this['onStart']();

};
this['initDelta']=function(_0x163ab3,_0x49e9e0,_0x35a9e5,_0x42133a){
if('object'!==typeof _0x42133a[_0x163ab3])_0x49e9e0[_0x163ab3]=_0x42133a[_0x163ab3]-_0x35a9e5[_0x163ab3];
else for(subprop in _0x42133a[_0x163ab3])_0x49e9e0[_0x163ab3]||(_0x49e9e0[_0x163ab3]={

}),this['initDelta'](subprop,_0x49e9e0[_0x163ab3],_0x35a9e5[_0x163ab3],_0x42133a[_0x163ab3]);

};
this['propUpdate']=function(_0x34da31,_0x501025,_0x47ba0e,_0x1284a4,_0x2cf7b1){
if('object'!==typeof _0x47ba0e[_0x34da31])_0x501025[_0x34da31]='undefined'!=typeof _0x47ba0e[_0x34da31]?_0x47ba0e[_0x34da31]+_0x1284a4[_0x34da31]*_0x2cf7b1:_0x501025[_0x34da31];
else for(subprop in _0x47ba0e[_0x34da31])this['propUpdate'](subprop,_0x501025[_0x34da31],_0x47ba0e[_0x34da31],_0x1284a4[_0x34da31],_0x2cf7b1);

};
this['propSet']=function(_0x1baed1,_0x87b79b,_0x4a301f){
if('object'!==typeof _0x87b79b[_0x1baed1])_0x4a301f[_0x1baed1]=_0x87b79b[_0x1baed1];
else for(subprop in _0x87b79b[_0x1baed1])_0x4a301f[_0x1baed1]||(_0x4a301f[_0x1baed1]={

}),this['propSet'](subprop,_0x87b79b[_0x1baed1],_0x4a301f[_0x1baed1]);

};
this['update']=function(){
if(!_0x232ce2)return!0x1;
if(this['delay']){
if(_0x256ffb['delta']()<this['delay'])return;
this['delay']=0x0;
_0x256ffb['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0xb4e855=(_0x256ffb['delta']()+_0x263b45)/this['duration'],_0xb4e855=0x1<_0xb4e855?0x1:_0xb4e855,_0x4f3a4a=this['easing'](_0xb4e855);
for(property in _0x116764)this['propUpdate'](property,_0x505ecb,_0x1039c2,_0x116764,_0x4f3a4a);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0xb4e855){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x473688&&_0x473688['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x1039c2)this['propSet'](property,_0x1039c2,_0x505ecb);
_0x263b45=0x0;
_0x256ffb['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0xb4e855={

};
_0x4f3a4a={

};
ig['merge'](_0xb4e855,_0x17963e);
ig['merge'](_0x4f3a4a,_0x1039c2);
ig['merge'](_0x1039c2,_0xb4e855);
ig['merge'](_0x17963e,_0x4f3a4a);
for(property in _0x17963e)this['initDelta'](property,_0x116764,_0x505ecb,_0x17963e);
_0x263b45=0x0;
_0x256ffb['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x256ffb&&_0x256ffb['delta']&&(_0x263b45+=_0x256ffb['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x256ffb&&_0x256ffb['reset']&&_0x256ffb['reset']();

};
this['stop']=function(_0x115869){
_0x115869&&(this['loop']=this['complete']=this['paused']=!0x1,_0x263b45+=_0x2791be,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x5971c0){
return _0x5971c0;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x2f8b5e){
return _0x2f8b5e*_0x2f8b5e;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x5748f3){
return-_0x5748f3*(_0x5748f3-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x1e535c){
return 0x1>(_0x1e535c*=0x2)?0.5*_0x1e535c*_0x1e535c:-0.5*(--_0x1e535c*(_0x1e535c-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x36930e){
return _0x36930e*_0x36930e*_0x36930e;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x5bfc56){
return--_0x5bfc56*_0x5bfc56*_0x5bfc56+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x271c71){
return 0x1>(_0x271c71*=0x2)?0.5*_0x271c71*_0x271c71*_0x271c71:0.5*((_0x271c71-=0x2)*_0x271c71*_0x271c71+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0xcbc3a7){
return _0xcbc3a7*_0xcbc3a7*_0xcbc3a7*_0xcbc3a7;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x490d1e){
return-(--_0x490d1e*_0x490d1e*_0x490d1e*_0x490d1e-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x2d0948){
return 0x1>(_0x2d0948*=0x2)?0.5*_0x2d0948*_0x2d0948*_0x2d0948*_0x2d0948:-0.5*((_0x2d0948-=0x2)*_0x2d0948*_0x2d0948*_0x2d0948-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x152002){
return _0x152002*_0x152002*_0x152002*_0x152002*_0x152002;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x47f0e9){
return(_0x47f0e9-=0x1)*_0x47f0e9*_0x47f0e9*_0x47f0e9*_0x47f0e9+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x3910cd){
return 0x1>(_0x3910cd*=0x2)?0.5*_0x3910cd*_0x3910cd*_0x3910cd*_0x3910cd*_0x3910cd:0.5*((_0x3910cd-=0x2)*_0x3910cd*_0x3910cd*_0x3910cd*_0x3910cd+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x358873){
return-Math['cos'](_0x358873*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x3d66a8){
return Math['sin'](_0x3d66a8*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x1116be){
return-0.5*(Math['cos'](Math['PI']*_0x1116be)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x4c05e0){
return 0x0==_0x4c05e0?0x0:Math['pow'](0x2,0xa*(_0x4c05e0-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4f126f){
return 0x1==_0x4f126f?0x1:-Math['pow'](0x2,-0xa*_0x4f126f)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x2e0f23){
return 0x0==_0x2e0f23?0x0:0x1==_0x2e0f23?0x1:0x1>(_0x2e0f23*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x2e0f23-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x2e0f23-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x51a611){
return-(Math['sqrt'](0x1-_0x51a611*_0x51a611)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x40e283){
return Math['sqrt'](0x1- --_0x40e283*_0x40e283);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x78296e){
return 0x1>(_0x78296e/=0.5)?-0.5*(Math['sqrt'](0x1-_0x78296e*_0x78296e)-0x1):0.5*(Math['sqrt'](0x1-(_0x78296e-=0x2)*_0x78296e)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0xe3dde0){
var _0x46d965,_0x41c069=0.1,_0x209cd5=0.4;
if(0x0==_0xe3dde0)return 0x0;
if(0x1==_0xe3dde0)return 0x1;
_0x209cd5||(_0x209cd5=0.3);
!_0x41c069||0x1>_0x41c069?(_0x41c069=0x1,_0x46d965=_0x209cd5/0x4):_0x46d965=_0x209cd5/(0x2*Math['PI'])*Math['asin'](0x1/_0x41c069);
return-(_0x41c069*Math['pow'](0x2,0xa*(_0xe3dde0-=0x1))*Math['sin'](0x2*(_0xe3dde0-_0x46d965)*Math['PI']/_0x209cd5));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x35bbfa){
var _0x3c4d3c,_0x511839=0.1,_0x5aeff5=0.4;
if(0x0==_0x35bbfa)return 0x0;
if(0x1==_0x35bbfa)return 0x1;
_0x5aeff5||(_0x5aeff5=0.3);
!_0x511839||0x1>_0x511839?(_0x511839=0x1,_0x3c4d3c=_0x5aeff5/0x4):_0x3c4d3c=_0x5aeff5/(0x2*Math['PI'])*Math['asin'](0x1/_0x511839);
return _0x511839*Math['pow'](0x2,-0xa*_0x35bbfa)*Math['sin'](0x2*(_0x35bbfa-_0x3c4d3c)*Math['PI']/_0x5aeff5)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x3aaca9){
var _0x3f5f07,_0x346d74=0.1,_0x182550=0.4;
if(0x0==_0x3aaca9)return 0x0;
if(0x1==_0x3aaca9)return 0x1;
_0x182550||(_0x182550=0.3);
!_0x346d74||0x1>_0x346d74?(_0x346d74=0x1,_0x3f5f07=_0x182550/0x4):_0x3f5f07=_0x182550/(0x2*Math['PI'])*Math['asin'](0x1/_0x346d74);
return 0x1>(_0x3aaca9*=0x2)?-0.5*_0x346d74*Math['pow'](0x2,0xa*(_0x3aaca9-=0x1))*Math['sin'](0x2*(_0x3aaca9-_0x3f5f07)*Math['PI']/_0x182550):0.5*_0x346d74*Math['pow'](0x2,-0xa*(_0x3aaca9-=0x1))*Math['sin'](0x2*(_0x3aaca9-_0x3f5f07)*Math['PI']/_0x182550)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x44f936){
return _0x44f936*_0x44f936*(2.70158*_0x44f936-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x5a51a6){
return(_0x5a51a6-=0x1)*_0x5a51a6*(2.70158*_0x5a51a6+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x2f0e0a){
return 0x1>(_0x2f0e0a*=0x2)?0.5*_0x2f0e0a*_0x2f0e0a*(3.5949095*_0x2f0e0a-2.5949095):0.5*((_0x2f0e0a-=0x2)*_0x2f0e0a*(3.5949095*_0x2f0e0a+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x112a43){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x112a43);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x7dc20a){
return(_0x7dc20a/=0x1)<0x1/2.75?7.5625*_0x7dc20a*_0x7dc20a:_0x7dc20a<0x2/2.75?7.5625*(_0x7dc20a-=1.5/2.75)*_0x7dc20a+0.75:_0x7dc20a<2.5/2.75?7.5625*(_0x7dc20a-=2.25/2.75)*_0x7dc20a+0.9375:7.5625*(_0x7dc20a-=2.625/2.75)*_0x7dc20a+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x28f757){
return 0.5>_0x28f757?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x28f757):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x28f757-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x2fa188,_0x1616d1){
var _0xcb9fbc=_0x2fa188['length']-0x1,_0x402aee=_0xcb9fbc*_0x1616d1,_0x116d5e=Math['floor'](_0x402aee),_0x300786=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x1616d1?_0x300786(_0x2fa188[0x0],_0x2fa188[0x1],_0x402aee):0x1<_0x1616d1?_0x300786(_0x2fa188[_0xcb9fbc],_0x2fa188[_0xcb9fbc-0x1],_0xcb9fbc-_0x402aee):_0x300786(_0x2fa188[_0x116d5e],_0x2fa188[_0x116d5e+0x1>_0xcb9fbc?_0xcb9fbc:_0x116d5e+0x1],_0x402aee-_0x116d5e);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x48d7f4){
this['standing']=!0x1;
_0x48d7f4['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x48d7f4['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x48d7f4['collision']['slope']){
var _0x83966d=_0x48d7f4['collision']['slope'];
if(0x0<this['bounciness']){
var _0x34864a=this['vel']['x']*_0x83966d['nx']+this['vel']['y']*_0x83966d['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x83966d['nx']*_0x34864a)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x83966d['ny']*_0x34864a)*this['bounciness'];

}else _0x34864a=(this['vel']['x']*_0x83966d['x']+this['vel']['y']*_0x83966d['y'])/(_0x83966d['x']*_0x83966d['x']+_0x83966d['y']*_0x83966d['y']),this['vel']['x']=_0x83966d['x']*_0x34864a,this['vel']['y']=_0x83966d['y']*_0x34864a,_0x83966d=Math['atan2'](_0x83966d['x'],_0x83966d['y']),_0x83966d>this['slopeStanding']['min']&&_0x83966d<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x48d7f4['pos']['x'];
this['pos']['y']=_0x48d7f4['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x32791b){
for(var _0xd75527=0x0;
_0xd75527<this['length'];
++_0xd75527)if(this[_0xd75527]===_0x32791b)return _0xd75527;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x1d5be1){
this['_tweens']['push'](_0x1d5be1);

},'remove':function(_0x9edb32){
_0x9edb32=this['_tweens']['indexOf'](_0x9edb32);
-0x1!==_0x9edb32&&this['_tweens']['splice'](_0x9edb32,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x559c6f=0x0,_0x53c59e=null;
_0x559c6f<this['_tweens']['length'];
)_0x53c59e=this['_tweens'][_0x559c6f],_0x53c59e['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x53c59e),_0x53c59e['pause']()),_0x559c6f++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x4ae972=0x0;
_0x4ae972<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x4ae972]['resume'](),_0x4ae972++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x5ce406,_0x394673){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x287819=0x0;
for(_0x5ce406=void 0x0!==_0x5ce406?_0x5ce406:ig['game']['tweens']['now']();
_0x287819<this['_tweens']['length'];
)this['_tweens'][_0x287819]['update'](_0x5ce406)||_0x394673?_0x287819++:this['_tweens']['splice'](_0x287819,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x5f2ea1){
this['_object']=_0x5f2ea1;

},'to':function(_0x53958a,_0x55e43a){
this['_valuesEnd']=_0x53958a;
void 0x0!==_0x55e43a&&(this['_duration']=_0x55e43a);
return this;

},'start':function(_0x3a5228){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x3a5228?_0x3a5228:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x5de100 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x5de100]instanceof Array){
if(0x0===this['_valuesEnd'][_0x5de100]['length'])continue;
this['_valuesEnd'][_0x5de100]=[this['_object'][_0x5de100]]['concat'](this['_valuesEnd'][_0x5de100]);

}void 0x0!==this['_object'][_0x5de100]&&(this['_valuesStart'][_0x5de100]=this['_object'][_0x5de100],!0x1===this['_valuesStart'][_0x5de100]instanceof Array&&(this['_valuesStart'][_0x5de100]*=0x1),this['_valuesStartRepeat'][_0x5de100]=this['_valuesStart'][_0x5de100]||0x0);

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
var _0x5a216d=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x5a216d;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x28b38d=0x0,_0x471582=this['_chainedTweens']['length'];
_0x28b38d<_0x471582;
_0x28b38d++)this['_chainedTweens'][_0x28b38d]['stop']();

},'delay':function(_0x14ab50){
this['_delayTime']=_0x14ab50;
return this;

},'repeat':function(_0x23c6c0){
this['_repeat']=_0x23c6c0;
return this;

},'repeatDelay':function(_0xd01416){
this['_repeatDelayTime']=_0xd01416;
return this;

},'yoyo':function(_0x193f87){
this['_yoyo']=_0x193f87;
return this;

},'easing':function(_0x18591b){
this['_easingFunction']=_0x18591b;
return this;

},'interpolation':function(_0x28d543){
this['_interpolationFunction']=_0x28d543;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x23a25b){
this['_onStartCallback']=_0x23a25b;
return this;

},'onUpdate':function(_0x44a270){
this['_onUpdateCallback']=_0x44a270;
return this;

},'onComplete':function(_0x1c918b){
this['_onCompleteCallback']=_0x1c918b;
return this;

},'onStop':function(_0x520248){
this['_onStopCallback']=_0x520248;
return this;

},'onPause':function(_0x4aaa8d){
this['_onPauseCallback']=_0x4aaa8d;
return this;

},'onResume':function(_0x26ec0c){
this['_onResumeCallback']=_0x26ec0c;
return this;

},'update':function(_0x9224e){
var _0x191a60,_0x4af828,_0x4ed070;
if(_0x9224e<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x4af828=(_0x9224e-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x4af828=0x1<_0x4af828?0x1:_0x4af828;
_0x4ed070=this['_easingFunction'](_0x4af828);
for(_0x191a60 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x191a60]){
var _0x4aee47=this['_valuesStart'][_0x191a60]||0x0,_0x2d2fdd=this['_valuesEnd'][_0x191a60];
_0x2d2fdd instanceof Array?this['_object'][_0x191a60]=this['_interpolationFunction'](_0x2d2fdd,_0x4ed070):('string'===typeof _0x2d2fdd&&(_0x2d2fdd='+'===_0x2d2fdd['charAt'](0x0)||'-'===_0x2d2fdd['charAt'](0x0)?_0x4aee47+parseFloat(_0x2d2fdd):parseFloat(_0x2d2fdd)),'number'===typeof _0x2d2fdd&&(this['_object'][_0x191a60]=_0x4aee47+(_0x2d2fdd-_0x4aee47)*_0x4ed070));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x4ed070);
if(0x1===_0x4af828)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x191a60 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x191a60]&&(this['_valuesStartRepeat'][_0x191a60]=_valuesStartRepeat[_0x191a60]+parseFloat(_valuesEnd[_0x191a60])),this['_yoyo']&&(_0x4af828=this['_valuesStartRepeat'][_0x191a60],this['_valuesStartRepeat'][_0x191a60]=this['_valuesEnd'][_0x191a60],this['_valuesEnd'][_0x191a60]=_0x4af828),this['_valuesStart'][_0x191a60]=this['_valuesStartRepeat'][_0x191a60];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x9224e+this['_repeatDelayTime']:_0x9224e+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x9224e=0x0;
for(_0x191a60=this['_chainedTweens']['length'];
_0x9224e<_0x191a60;
_0x9224e++)this['_chainedTweens'][_0x9224e]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x30e47e=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x28bced,_0x4265e4){
var _0x5801dd=_0x28bced['length']-0x1,_0x49aa5c=_0x5801dd*_0x4265e4,_0x493526=Math['floor'](_0x49aa5c),_0x4011b4=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x4265e4?_0x4011b4(_0x28bced[0x0],_0x28bced[0x1],_0x49aa5c):0x1<_0x4265e4?_0x4011b4(_0x28bced[_0x5801dd],_0x28bced[_0x5801dd-0x1],_0x5801dd-_0x49aa5c):_0x4011b4(_0x28bced[_0x493526],_0x28bced[_0x493526+0x1>_0x5801dd?_0x5801dd:_0x493526+0x1],_0x49aa5c-_0x493526);

},'Bezier':function(_0x535716,_0x3f614e){
for(var _0x324d03=0x0,_0x153264=_0x535716['length']-0x1,_0x5d1851=Math['pow'],_0x320239=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x2bb188=0x0;
_0x2bb188<=_0x153264;
_0x2bb188++)_0x324d03+=_0x5d1851(0x1-_0x3f614e,_0x153264-_0x2bb188)*_0x5d1851(_0x3f614e,_0x2bb188)*_0x535716[_0x2bb188]*_0x320239(_0x153264,_0x2bb188);
return _0x324d03;

},'CatmullRom':function(_0x443252,_0xb260ed){
var _0x31954d=_0x443252['length']-0x1,_0xcd2f61=_0x31954d*_0xb260ed,_0xdf9dcd=Math['floor'](_0xcd2f61),_0xfeb379=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x443252[0x0]===_0x443252[_0x31954d]?(0x0>_0xb260ed&&(_0xdf9dcd=Math['floor'](_0xcd2f61=_0x31954d*(0x1+_0xb260ed))),_0xfeb379(_0x443252[(_0xdf9dcd-0x1+_0x31954d)%_0x31954d],_0x443252[_0xdf9dcd],_0x443252[(_0xdf9dcd+0x1)%_0x31954d],_0x443252[(_0xdf9dcd+0x2)%_0x31954d],_0xcd2f61-_0xdf9dcd)):0x0>_0xb260ed?_0x443252[0x0]-(_0xfeb379(_0x443252[0x0],_0x443252[0x0],_0x443252[0x1],_0x443252[0x1],-_0xcd2f61)-_0x443252[0x0]):0x1<_0xb260ed?_0x443252[_0x31954d]-(_0xfeb379(_0x443252[_0x31954d],_0x443252[_0x31954d],_0x443252[_0x31954d-0x1],_0x443252[_0x31954d-0x1],_0xcd2f61-_0x31954d)-_0x443252[_0x31954d]):_0xfeb379(_0x443252[_0xdf9dcd?_0xdf9dcd-0x1:0x0],_0x443252[_0xdf9dcd],_0x443252[_0x31954d<_0xdf9dcd+0x1?_0x31954d:_0xdf9dcd+0x1],_0x443252[_0x31954d<_0xdf9dcd+0x2?_0x31954d:_0xdf9dcd+0x2],_0xcd2f61-_0xdf9dcd);

},'Utils':{
'Linear':function(_0x54e34e,_0x366c40,_0x1fc5a9){
return(_0x366c40-_0x54e34e)*_0x1fc5a9+_0x54e34e;

},'Bernstein':function(_0x44293f,_0x1d42c3){
var _0x15ec2e=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x15ec2e(_0x44293f)/_0x15ec2e(_0x1d42c3)/_0x15ec2e(_0x44293f-_0x1d42c3);

},'Factorial':function(_0x15260f){
var _0x1eaba2=0x1;
if(_0x30e47e[_0x15260f])return _0x30e47e[_0x15260f];
for(var _0x497157=_0x15260f;
0x1<_0x497157;
_0x497157--)_0x1eaba2*=_0x497157;
return _0x30e47e[_0x15260f]=_0x1eaba2;

},'CatmullRom':function(_0x1c8999,_0x41477e,_0x7afd33,_0x36602c,_0x38d2e1){
_0x1c8999=0.5*(_0x7afd33-_0x1c8999);
_0x36602c=0.5*(_0x36602c-_0x41477e);
var _0x53753c=_0x38d2e1*_0x38d2e1;
return(0x2*_0x41477e-0x2*_0x7afd33+_0x1c8999+_0x36602c)*_0x38d2e1*_0x53753c+(-0x3*_0x41477e+0x3*_0x7afd33-0x2*_0x1c8999-_0x36602c)*_0x53753c+_0x1c8999*_0x38d2e1+_0x41477e;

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

}var _0x1badb6=getQueryVariable('webview');
if(_0x1badb6)switch(_0x1badb6){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x1badb6=getQueryVariable('debug'))switch(_0x1badb6){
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
'init':function(_0x1db015,_0xe0575c){
this['game']=_0x1db015;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0xe0575c);

},'loadLevel':function(_0x428b8e){
for(var _0x1b93f8 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0xff5fa6=ig['domHandler']['getElementById']('#'+_0x1b93f8);
ig['domHandler']['hide'](_0xff5fa6);

}this['currentLevel']=_0x428b8e;
this['game']['loadLevel'](this['levels'][_0x428b8e]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x2f314c){
this['currentLevel']=_0x2f314c;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x2f314c]);
return!0x0;

},'append':function(_0x16510a){
newLevels=[];
return'object'===typeof _0x16510a?(_0x16510a['constructor']===[]['constructor']?newLevels=_0x16510a:newLevels[0x0]=_0x16510a,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x44f58e){
var _0x54f1a8=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x44f58e&&(_0x54f1a8=i);
return 0x0<=_0x54f1a8?this['loadLevel'](_0x54f1a8):!0x1;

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

},'isSet':function(_0x1b2cee){
return null!==this['get'](_0x1b2cee);

},'initUnset':function(_0x114dd5,_0x245f5b){
null===this['get'](_0x114dd5)&&this['set'](_0x114dd5,_0x245f5b);

},'get':function(_0x2d07ff){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x2d07ff));

}catch(_0x466107){
return window['localStorage']['getItem'](_0x2d07ff);

}
},'getInt':function(_0x4d10ee){
return~~this['get'](_0x4d10ee);

},'getFloat':function(_0x408932){
return parseFloat(this['get'](_0x408932));

},'getBool':function(_0x2d534f){
return!!this['get'](_0x2d534f);

},'key':function(_0x50fc99){
return this['isCapable']()?window['localStorage']['key'](_0x50fc99):null;

},'set':function(_0x3d8524,_0x1c5a38){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x3d8524,JSON['stringify'](_0x1c5a38));

}catch(_0x5b3fa0){
console['log'](_0x5b3fa0);

}
},'setHighest':function(_0x2b105b,_0x26c898){
_0x26c898>this['getFloat'](_0x2b105b)&&this['set'](_0x2b105b,_0x26c898);

},'remove':function(_0x12770a){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x12770a);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x37a9e6,_0x474dbd,_0x3842e8){
switch(_0x3842e8){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x37a9e6,_0x474dbd);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x37a9e6,_0x474dbd);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x37a9e6,_0x474dbd);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x37a9e6,_0x474dbd);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x37a9e6,_0x474dbd);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x37a9e6,_0x474dbd);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x37a9e6,_0x474dbd);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x37a9e6,_0x474dbd);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x37a9e6,_0x474dbd);
default:return this['toAnchorDefault'](_0x37a9e6,_0x474dbd);

}
},'toAnchorDefault':function(_0x1ecb12,_0x49e16b){
return{
'x':_0x1ecb12+(this['width']-this['originalWidth'])/0x2,'y':_0x49e16b+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x304ffa,_0x41046c){
return{
'x':_0x304ffa+this['halfWidth'],'y':_0x41046c+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x4058a0,_0xfe3fe2){
return{
'x':_0x4058a0,'y':_0xfe3fe2+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x1eb958,_0x26bf45){
return{
'x':_0x1eb958+this['halfWidth'],'y':_0x26bf45
};

},'toAnchorRightMiddle':function(_0x5a7a0f,_0x44a23a){
return{
'x':_0x5a7a0f+this['width'],'y':_0x44a23a+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x7e830,_0x372e8d){
return{
'x':_0x7e830+this['halfWidth'],'y':_0x372e8d+this['height']
};

},'toAnchorTopLeft':function(_0x50e175,_0x277111){
return{
'x':_0x50e175,'y':_0x277111
};

},'toAnchorBottomLeft':function(_0x355604,_0x300d92){
return{
'x':_0x355604,'y':_0x300d92+this['height']
};

},'toAnchorTopRight':function(_0x30e53a,_0x5b02b2){
return{
'x':_0x30e53a+this['width'],'y':_0x5b02b2
};

},'toAnchorBottomRight':function(_0x11d378,_0x3336f8){
return{
'x':_0x11d378+this['width'],'y':_0x3336f8+this['height']
};

},'drawScaledImage':function(_0x2536c6,_0x587ccc,_0x52df9e,_0x4b35f5,_0x24c4d9,_0xd8e9ec,_0x217635){
_0xd8e9ec||(_0xd8e9ec=0x0);
_0x217635||(_0x217635=0x0);
var _0x155483=ig['system']['context'];
_0x155483['save']();
_0x155483['translate'](_0x587ccc,_0x52df9e);
(0x1!=_0x4b35f5||0x1!=_0x24c4d9)&&_0x155483['scale'](_0x4b35f5,_0x24c4d9);
_0x2536c6['draw'](-_0x2536c6['width']*_0xd8e9ec,-_0x2536c6['height']*_0x217635);
_0x155483['restore']();

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-plugin')['requires']('impact.system','impact.entity','plugins.handlers.size-handler','plugins.responsive.responsive-utils')['defines'](function(){
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();

},'sizeCalcs':function(){
this['originalResolution']||(this['originalResolution']=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),ig['responsive']['originalWidth']=this['desktop']['actualResolution']['x'],ig['responsive']['originalHeight']=this['desktop']['actualResolution']['y']);
var _0x1aeccc=window['innerWidth'],_0x13b6f9=window['innerHeight'],_0xc150dc=_0x1aeccc/_0x13b6f9,_0x4536c0=this['originalResolution']['x']/this['originalResolution']['y'],_0x46d23e=0x0,_0x5f0bb8=0x0;
this['windowSize']=new Vector2(_0x1aeccc,_0x13b6f9);
_0xc150dc<_0x4536c0?(_0x46d23e=this['originalResolution']['x'],_0x5f0bb8=_0x46d23e/_0xc150dc,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x5f0bb8/this['originalResolution']['y']):(_0x5f0bb8=this['originalResolution']['y'],_0x46d23e=_0x5f0bb8*_0xc150dc,ig['responsive']['scaleX']=_0x46d23e/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x1aeccc/_0x46d23e,_0x13b6f9/_0x5f0bb8);
this['desktop']['actualResolution']=new Vector2(_0x46d23e,_0x5f0bb8);
this['mobile']['actualResolution']=new Vector2(_0x46d23e,_0x5f0bb8);
this['desktop']['actualSize']=new Vector2(_0x1aeccc,_0x13b6f9);
this['mobile']['actualSize']=new Vector2(_0x1aeccc,_0x13b6f9);
ig['responsive']['width']=_0x46d23e;
ig['responsive']['height']=_0x5f0bb8;
ig['responsive']['halfWidth']=_0x46d23e/0x2;
ig['responsive']['halfHeight']=_0x5f0bb8/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x394cf4=0x0;
_0x394cf4<this['coreDivsToResize']['length'];
_0x394cf4++){
var _0x351f3d=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x394cf4]),_0x536677=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x3867b0=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x536677&&(_0x536677=0x0);
0x0>_0x3867b0&&(_0x3867b0=0x0);
ig['domHandler']['resizeOffset'](_0x351f3d,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x536677,_0x3867b0);

}for(var _0x658563 in this['adsToResize'])_0x394cf4=ig['domHandler']['getElementById']('#'+_0x658563),_0x351f3d=ig['domHandler']['getElementById']('#'+_0x658563+'-Box'),_0x536677=(window['innerWidth']-this['adsToResize'][_0x658563]['box-width'])/0x2+'px',_0x3867b0=(window['innerHeight']-this['adsToResize'][_0x658563]['box-height'])/0x2+'px',_0x394cf4&&ig['domHandler']['css'](_0x394cf4,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x351f3d&&ig['domHandler']['css'](_0x351f3d,{
'left':_0x536677,'top':_0x3867b0
});
_0x394cf4=ig['domHandler']['getElementById']('#canvas');
_0x351f3d=ig['domHandler']['getOffsets'](_0x394cf4);
_0x394cf4=_0x351f3d['left'];
_0x351f3d=_0x351f3d['top'];
_0x536677=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x658563 in this['dynamicClickableEntityDivs'])_0x3867b0=ig['domHandler']['getElementById']('#'+_0x658563),ig['domHandler']['css'](_0x3867b0,{
'float':'left','position':'absolute','left':Math['floor'](_0x394cf4+this['dynamicClickableEntityDivs'][_0x658563]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x351f3d+this['dynamicClickableEntityDivs'][_0x658563]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x658563]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x658563]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x658563]['font-size']&&ig['domHandler']['css'](_0x3867b0,{
'font-size':this['dynamicClickableEntityDivs'][_0x658563]['font-size']*_0x536677+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig&&ig['game']&&(ig['game']['update'](),ig['game']['draw']());

}
});
ig['Entity']['inject']({
'init':function(_0x5e7799,_0x3fda32,_0x126a2e){
this['parent'](_0x5e7799,_0x3fda32,_0x126a2e);
this['anchorType']='none';
this['anchoredPositionX']=_0x5e7799;
this['anchoredPositionY']=_0x3fda32;

},'setAnchoredPosition':function(_0x52cd38,_0x3a5510,_0x33c25a){
_0x33c25a||(_0x33c25a='default');
this['anchorType']=_0x33c25a;
this['anchoredPositionX']=_0x52cd38;
this['anchoredPositionY']=_0x3a5510;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x587c9a=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x587c9a['x'];
this['pos']['y']=_0x587c9a['y'];

}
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
ig['soundHandler']['unlockWebAudio']();

},'requestFullscreen':function(){
var _0x2beccd=document['documentElement'];
_0x2beccd['requestFullscreen']?_0x2beccd['requestFullscreen']():_0x2beccd['webkitRequestFullscreen']?_0x2beccd['webkitRequestFullscreen']():_0x2beccd['mozRequestFullScreen']?_0x2beccd['mozRequestFullScreen']():_0x2beccd['msRequestFullscreen']?_0x2beccd['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x41af29){
var _0x56402d=ig['Fullscreen']['divs'],_0x4cc20c;
for(_0x4cc20c in _0x56402d)_0x56402d=ig['domHandler']['getElementById']('#'+_0x4cc20c),ig['domHandler']['hide'](_0x56402d);
return this['parent'](_0x41af29);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x4fa17d=ig['Fullscreen']['divs'],_0xa59c51;
for(_0xa59c51 in _0x4fa17d){
var _0x1130b9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x26f21d=ig['domHandler']['getElementById']('#'+_0xa59c51),_0x58db04=_0x4fa17d[_0xa59c51]['entity_pos_x'],_0x4bfc86=_0x4fa17d[_0xa59c51]['entity_pos_y'],_0x5e8a59=_0x4fa17d[_0xa59c51]['width'],_0x3e8308=_0x4fa17d[_0xa59c51]['height'],_0x4e0b74=ig['domHandler']['getElementById']('#canvas'),_0x4e0b74=ig['domHandler']['getOffsets'](_0x4e0b74);
ig['domHandler']['css'](_0x26f21d,{
'float':'left','position':'absolute','left':Math['floor'](_0x4e0b74['left']+_0x58db04*_0x1130b9)+'px','top':Math['floor'](_0x4e0b74['top']+_0x4bfc86*_0x1130b9)+'px','width':Math['floor'](_0x5e8a59*_0x1130b9)+'px','height':Math['floor'](_0x3e8308*_0x1130b9)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x3121ac,_0xc534e9,_0x45e120){
this['parent'](_0x3121ac,_0xc534e9,_0x45e120);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x1fd121=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x1fd121&&ig['domHandler']['show'](_0x1fd121);

},'hide':function(){
var _0x20ba0e=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x20ba0e&&ig['domHandler']['hide'](_0x20ba0e);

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

},'createClickableLayer':function(){
this['identifier']='fullscreen-button-layer';
var _0x18f77f=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x18f77f?(ig['domHandler']['show'](_0x18f77f),ig['domHandler']['attr'](_0x18f77f,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0xe51e47,_0x3dc0ef){
_0xe51e47=this['pos']['x'];
_0x3dc0ef=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0xe51e47&&this['prevPos']['y']===_0x3dc0ef)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0xe51e47,this['prevPos']['y']=_0x3dc0ef);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x542156=this['identifier'],_0x243058=this['invisImagePath'],_0x5043f2=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5043f2,'id',_0x542156);
ig['domHandler']['attr'](_0x5043f2,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x2a8c6a=ig['domHandler']['create']('a'),_0x1872d8=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1872d8,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1872d8,'src',_0x243058);
_0x243058=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x5c2594=ig['domHandler']['getElementById']('#canvas'),_0x38d7e8=ig['domHandler']['getOffsets'](_0x5c2594),_0x5c2594=_0x38d7e8['left'],_0x38d7e8=_0x38d7e8['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0x5c2594=Math['floor'](_0x5c2594+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x38d7e8=Math['floor'](_0x38d7e8+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x51ad00=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x243058=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0x5c2594=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38d7e8=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x51ad00=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x243058=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x5c2594=ig['domHandler']['getElementById']('#canvas'),_0x38d7e8=ig['domHandler']['getOffsets'](_0x5c2594),_0x5c2594=_0x38d7e8['left'],_0x38d7e8=_0x38d7e8['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5c2594=Math['floor'](_0x5c2594+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x38d7e8=Math['floor'](_0x38d7e8+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x51ad00=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x243058=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5c2594=Math['floor'](_0x5c2594+this['pos']['x']*_0x243058)+'px',_0x38d7e8=Math['floor'](_0x38d7e8+this['pos']['y']*_0x243058)+'px',_0x51ad00=Math['floor'](this['size']['x']*_0x243058)+'px',_0x243058=Math['floor'](this['size']['y']*_0x243058)+'px');
ig['domHandler']['css'](_0x5043f2,{
'float':'left','position':'absolute','left':_0x5c2594,'top':_0x38d7e8,'width':_0x51ad00,'height':_0x243058,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5043f2,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x2a8c6a,_0x1872d8);
ig['domHandler']['appendChild'](_0x5043f2,_0x2a8c6a);
ig['domHandler']['appendToBody'](_0x5043f2);
ig['Fullscreen']['divs'][_0x542156]={

};
ig['Fullscreen']['divs'][_0x542156]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x542156]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x542156]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x542156]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.multitouch')['requires']('impact.game','impact.input')['defines'](function(){
var _0x50349b=function(_0x26b4f7,_0x27bd29,_0x2f1fbe,_0x2f3b37){
this['x']=_0x26b4f7;
this['y']=_0x27bd29;
this['id']=_0x2f1fbe;
this['state']=_0x2f3b37;

};
ig['Input']['inject']({
'touches':{

},'delayedTouchUp':[],'fingerCount':[],'initMouse':function(){
if(!this['isUsingMouse'])if(this['isUsingMouse']=!0x0,'undefined'!=typeof ios&&ios)this['_touchInput']=new native['TouchInput'](),this['_touchInput']['touchStart'](this['multitouchstart']['bind'](this)),this['_touchInput']['touchEnd'](this['multitouchend']['bind'](this)),this['_touchInput']['touchMove'](this['multitouchmove']['bind'](this));
else{
var _0x6111b6=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x6111b6,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x6111b6,!0x1);
ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchstart',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchmove',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchend',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchcancel',this['touchEvent']['bind'](this),!0x1);

}
},'keydown':function(_0x1c2f65){
this['parent'](_0x1c2f65);
'mousedown'==_0x1c2f65['type']&&!this['touches']['mouse']&&(this['touches']['mouse']=new _0x50349b(this['mouse']['x'],this['mouse']['y'],'mouse','down'));

},'keyup':function(_0x12de87){
this['parent'](_0x12de87);
if('mouseup'==_0x12de87['type']&&!this['actions'][this['bindings'][0x2==_0x12de87['button']?ig['KEY']['MOUSE1']:ig['KEY']['MOUSE2']]]&&this['touches']['mouse'])this['touches']['mouse']['state']='up',this['touches']['mouse']['x']=this['mouse']['x'],this['touches']['mouse']['y']=this['mouse']['y'],this['delayedTouchUp']['push']('mouse');

},'mousemove':function(_0x52e7e6){
this['parent'](_0x52e7e6);
this['state']('click')&&this['touches']['mouse']&&(this['touches']['mouse']['x']=this['mouse']['x'],this['touches']['mouse']['y']=this['mouse']['y']);

},'clearPressed':function(){
this['parent']();
this['ent']=ig['game']['entities'];
for(var _0x5d7a35=this['delayedTouchUp']['length'];
_0x5d7a35--;
)delete this['touches'][ig['input']['delayedTouchUp'][_0x5d7a35]];
this['delayedTouchUp']=[];
this['multitouchState']();

},'touchedEntity':function(){
for(var _0x5e89f7=0x0;
_0x5e89f7<this['ent']['length'];
_0x5e89f7++)for(var _0x317dde in this['touches']){
var _0x3e3128=this['touches'][_0x317dde]['x'],_0x299302=this['touches'][_0x317dde]['y'];
if(_0x3e3128>this['ent'][_0x5e89f7]['pos']['x']&&_0x3e3128<this['ent'][_0x5e89f7]['pos']['x']+this['ent'][_0x5e89f7]['size']['x']&&_0x299302>this['ent'][_0x5e89f7]['pos']['y']&&_0x299302<this['ent'][_0x5e89f7]['pos']['y']+this['ent'][_0x5e89f7]['size']['y'])return this['ent'][_0x5e89f7]['clickedFinger']=this['touches'][_0x317dde],this['ent'][_0x5e89f7]['statedFinger']=this['touches'][_0x317dde],this['ent'][_0x5e89f7];
this['ent'][_0x5e89f7]['statedFinger']==this['touches'][_0x317dde]&&(this['ent'][_0x5e89f7]['clickedFinger']=null,this['ent'][_0x5e89f7]['statedFinger']=null,this['ent'][_0x5e89f7]['isClicked']=!0x1);

}
},'touchEvent':function(_0x100777){
_0x100777['stopPropagation']();
_0x100777['preventDefault']();
var _0x14fc77=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1b9cb9=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x14fc77=ig['system']['scale']*(_0x14fc77/ ig['system']['realWidth']),_0x1b9cb9=ig['system']['scale']*(_0x1b9cb9/ ig['system']['realHeight']),_0x234d65={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x234d65=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x4472cd=_0x100777['changedTouches']['length'];
_0x4472cd--;
){
var _0x442d56=_0x100777['changedTouches'][_0x4472cd];
this['multi'+_0x100777['type']]((_0x442d56['clientX']-_0x234d65['left'])/_0x14fc77,(_0x442d56['clientY']-_0x234d65['top'])/_0x1b9cb9,_0x442d56['identifier']);

}
},'multitouchState':function(){
for(var _0x42cf66=0x0;
_0x42cf66<this['ent']['length'];
_0x42cf66++){
for(var _0x30eb68 in this['touches']){
var _0xf50b8c=this['touches'][_0x30eb68]['x'],_0xdd4df4=this['touches'][_0x30eb68]['y'];
_0xf50b8c>this['ent'][_0x42cf66]['pos']['x']&&_0xf50b8c<this['ent'][_0x42cf66]['pos']['x']+this['ent'][_0x42cf66]['size']['x']&&_0xdd4df4>this['ent'][_0x42cf66]['pos']['y']&&_0xdd4df4<this['ent'][_0x42cf66]['pos']['y']+this['ent'][_0x42cf66]['size']['y']?(this['ent'][_0x42cf66]['clickedFinger']=this['touches'][_0x30eb68],this['ent'][_0x42cf66]['statedFinger']=this['touches'][_0x30eb68],'function'==typeof this['ent'][_0x42cf66]['clicking']&&this['ent'][_0x42cf66]['clicking']()):this['ent'][_0x42cf66]['statedFinger']==this['touches'][_0x30eb68]&&(this['ent'][_0x42cf66]['clickedFinger']=null,this['ent'][_0x42cf66]['statedFinger']=null,this['ent'][_0x42cf66]['isClicked']=!0x1);

}this['fingerCount']['length']||(null!=this['ent'][_0x42cf66]['clickedFinger']&&(this['ent'][_0x42cf66]['clickedFinger']=null),null!=this['ent'][_0x42cf66]['statedFinger']&&(this['ent'][_0x42cf66]['statedFinger']=null),this['ent'][_0x42cf66]['isClicked']=!0x1);

}
},'multitouchstart':function(_0x3e2d19,_0xdde418,_0x4f138){
var _0x40441a=this['bindings'][ig['KEY']['MOUSE1']];
_0x40441a&&(this['actions'][_0x40441a]=!0x0,this['presses'][_0x40441a]=!0x0);
this['touches'][_0x4f138]=new _0x50349b(_0x3e2d19+ig['game']['screen']['x'],_0xdde418+ig['game']['screen']['y'],_0x4f138,'down');
this['fingerCount']['push'](_0x4f138);
this['touches'][_0x4f138]['pressed']=!0x0;
for(_0x3e2d19=0x0;
_0x3e2d19<this['ent']['length'];
_0x3e2d19++)for(var _0x11affa in this['touches'])if(_0xdde418=this['touches'][_0x11affa]['x'],_0x4f138=this['touches'][_0x11affa]['y'],_0xdde418>this['ent'][_0x3e2d19]['pos']['x']&&_0xdde418<this['ent'][_0x3e2d19]['pos']['x']+this['ent'][_0x3e2d19]['size']['x']&&(_0x4f138>this['ent'][_0x3e2d19]['pos']['y']&&_0x4f138<this['ent'][_0x3e2d19]['pos']['y']+this['ent'][_0x3e2d19]['size']['y'])&&(this['ent'][_0x3e2d19]['clickedFinger']=this['touches'][_0x11affa],'function'==typeof this['ent'][_0x3e2d19]['clicked'])){
this['ent'][_0x3e2d19]['clicked']();
break;

}
},'multitouchmove':function(_0x2731ed,_0x629879,_0xc744a4){
this['touches'][_0xc744a4]&&(this['touches'][_0xc744a4]['x']=_0x2731ed+ig['game']['screen']['x'],this['touches'][_0xc744a4]['y']=_0x629879+ig['game']['screen']['y']);

},'multitouchend':function(_0x2c1074,_0x1a5fad,_0x1fd557){
this['touches'][_0x1fd557]&&(this['touches'][_0x1fd557]['state']='up',this['delayedTouchUp']['push'](_0x1fd557),(_0x2c1074=this['bindings'][ig['KEY']['MOUSE1']])&&this['_isEmpty'](this['touches'])&&(this['delayedKeyup'][_0x2c1074]=!0x0));
this['fingerCount']['pop']();
this['touches'][_0x1fd557]['released']=!0x0;
for(_0x2c1074=0x0;
_0x2c1074<this['ent']['length'];
_0x2c1074++)for(var _0x465e81 in this['touches']){
_0x1a5fad=this['touches'][_0x465e81]['x'];
var _0x1b32b2=this['touches'][_0x465e81]['y'];
_0x1a5fad>this['ent'][_0x2c1074]['pos']['x']&&_0x1a5fad<this['ent'][_0x2c1074]['pos']['x']+this['ent'][_0x2c1074]['size']['x']&&_0x1b32b2>this['ent'][_0x2c1074]['pos']['y']&&_0x1b32b2<this['ent'][_0x2c1074]['pos']['y']+this['ent'][_0x2c1074]['size']['y']&&this['ent'][_0x2c1074]['clickedFinger']==this['touches'][_0x1fd557]&&'function'==typeof this['ent'][_0x2c1074]['released']&&this['ent'][_0x2c1074]['released']();

}
},'multitouchcancel':function(_0x4f7f77,_0x21f8d8,_0x28a58a){
this['multitouchend'](_0x4f7f77,_0x21f8d8,_0x28a58a);

},'_isEmpty':function(_0x3e8167){
for(var _0x44cfd4 in _0x3e8167)return!0x1;
return!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.collision')['defines'](function(){
ig['Collision']=ig['Class']['extend']({
'init':function(){

},'polyPoly':function(_0xeddbe0,_0x48c32b){
for(var _0x50890d=0x0,_0x4e7a72=0x0;
_0x4e7a72<_0xeddbe0['length'];
_0x4e7a72++){
_0x50890d=_0x4e7a72+0x1;
_0x50890d==_0xeddbe0['length']&&(_0x50890d=0x0);
var _0x984f31=_0xeddbe0[_0x4e7a72],_0x50890d=_0xeddbe0[_0x50890d];
if(this['polyLine'](_0x48c32b,_0x984f31['x'],_0x984f31['y'],_0x50890d['x'],_0x50890d['y'])||this['polyPoint'](_0xeddbe0,_0x48c32b[0x0]['x'],_0x48c32b[0x0]['y']))return!0x0;

}return!0x1;

},'polyLine':function(_0x42920d,_0x3634a7,_0x145274,_0x58122d,_0x1dae97){
for(var _0x4a632e=0x0,_0x156d76=0x0;
_0x156d76<_0x42920d['length'];
_0x156d76++)if(_0x4a632e=_0x156d76+0x1,_0x4a632e==_0x42920d['length']&&(_0x4a632e=0x0),this['lineLine'](_0x3634a7,_0x145274,_0x58122d,_0x1dae97,_0x42920d[_0x156d76]['x'],_0x42920d[_0x156d76]['y'],_0x42920d[_0x4a632e]['x'],_0x42920d[_0x4a632e]['y']))return!0x0;
return!0x1;

},'lineLine':function(_0x414396,_0x5608fc,_0x22a69f,_0x56bf93,_0x33025c,_0x263c70,_0x4a94de,_0x2402fc){
var _0x4e2d39=((_0x4a94de-_0x33025c)*(_0x5608fc-_0x263c70)-(_0x2402fc-_0x263c70)*(_0x414396-_0x33025c))/((_0x2402fc-_0x263c70)*(_0x22a69f-_0x414396)-(_0x4a94de-_0x33025c)*(_0x56bf93-_0x5608fc));
_0x414396=((_0x22a69f-_0x414396)*(_0x5608fc-_0x263c70)-(_0x56bf93-_0x5608fc)*(_0x414396-_0x33025c))/((_0x2402fc-_0x263c70)*(_0x22a69f-_0x414396)-(_0x4a94de-_0x33025c)*(_0x56bf93-_0x5608fc));
return 0x0<=_0x4e2d39&&0x1>=_0x4e2d39&&0x0<=_0x414396&&0x1>=_0x414396?!0x0:!0x1;

},'polyPoint':function(_0x20d0fa,_0xa2a4dd,_0x3e1482){
for(var _0x4152d3=!0x1,_0x40be9e=_0x20d0fa[0x0]['x'],_0x5cd8f2=_0x20d0fa[0x0]['x'],_0x342724=_0x20d0fa[0x0]['y'],_0x1c9b4c=_0x20d0fa[0x0]['y'],_0x26fbd0=0x1;
_0x26fbd0<_0x20d0fa['length'];
_0x26fbd0++)var _0x286da9=_0x20d0fa[_0x26fbd0],_0x40be9e=Math['min'](_0x286da9['x'],_0x40be9e),_0x5cd8f2=Math['max'](_0x286da9['x'],_0x5cd8f2),_0x342724=Math['min'](_0x286da9['y'],_0x342724),_0x1c9b4c=Math['max'](_0x286da9['y'],_0x1c9b4c);
if(_0xa2a4dd<_0x40be9e||_0xa2a4dd>_0x5cd8f2||_0x3e1482<_0x342724||_0x3e1482>_0x1c9b4c)return!0x1;
_0x40be9e=0x0;
_0x5cd8f2=_0x20d0fa['length']-0x1;
_0x40be9e;
for(_0x5cd8f2;
_0x40be9e<_0x20d0fa['length'];
_0x5cd8f2=_0x40be9e++)_0x20d0fa[_0x40be9e]['y']>_0x3e1482!=_0x20d0fa[_0x5cd8f2]['y']>_0x3e1482&&_0xa2a4dd<(_0x20d0fa[_0x5cd8f2]['x']-_0x20d0fa[_0x40be9e]['x'])*(_0x3e1482-_0x20d0fa[_0x40be9e]['y'])/(_0x20d0fa[_0x5cd8f2]['y']-_0x20d0fa[_0x40be9e]['y'])+_0x20d0fa[_0x40be9e]['x']&&(_0x4152d3=!_0x4152d3);
return _0x4152d3;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4a3822,_0x857c2f,_0x3dfab1,_0x563216){
this['r']=_0x4a3822||0x0;
this['g']=_0x857c2f||0x0;
this['b']=_0x3dfab1||0x0;
this['a']=_0x563216||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x142861=this['r']['toString'](0x10),_0xc7df02=this['g']['toString'](0x10),_0x26d062=this['b']['toString'](0x10);
0x2>_0x142861['length'];
)_0x142861='0'+_0x142861;
for(;
0x2>_0xc7df02['length'];
)_0xc7df02='0'+_0xc7df02;
for(;
0x2>_0x26d062['length'];
)_0x26d062='0'+_0x26d062;
return'#'+_0x142861+_0xc7df02+_0x26d062;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x1ee04a,_0x25a736,_0x3dba80){
this['parent'](_0x1ee04a,_0x25a736,_0x3dba80);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x1ee04a=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x25a736=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x1ee04a['chain'](_0x25a736);
_0x1ee04a['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x2dda51){
for(k in dynamicClickableEntityDivs)if(k==_0x2dda51)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x209584,_0x4edfcb,_0x18101a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x209584)?(ig['game']['showOverlay']([_0x209584]),$('#'+_0x209584)['find']('[href]')['attr']('href',_0x4edfcb)):this['createClickableOutboundLayer'](_0x209584,_0x4edfcb,'media/graphics/misc/invisible.png',_0x18101a));

},'createClickableOutboundLayer':function(_0x437146,_0x1f6de7,_0x26f8e8,_0x5a8336){
var _0x5c5986=ig['$new']('div');
_0x5c5986['id']=_0x437146;
document['body']['appendChild'](_0x5c5986);
_0x5c5986=$('#'+_0x5c5986['id']);
_0x5c5986['css']('float','left');
_0x5c5986['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x39e0e8=window['innerHeight']/mobileHeight,_0xaf0a53=window['innerWidth']/mobileWidth;
_0x5c5986['css']('left',this['pos']['x']*_0xaf0a53);
_0x5c5986['css']('top',this['pos']['y']*_0x39e0e8);
_0x5c5986['css']('width',this['size']['x']*_0xaf0a53);
_0x5c5986['css']('height',this['size']['y']*_0x39e0e8);

}else _0x39e0e8=w/0x2-destW/0x2,_0xaf0a53=h/0x2-destH/0x2,console['log'](_0x39e0e8,_0xaf0a53),_0x5c5986['css']('left',_0x39e0e8+this['pos']['x']*multiplier),_0x5c5986['css']('top',_0xaf0a53+this['pos']['y']*multiplier),_0x5c5986['css']('width',this['size']['x']*multiplier),_0x5c5986['css']('height',this['size']['y']*multiplier);
_0x5a8336?_0x5c5986['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1f6de7+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x26f8e8+'\x27></a>'):_0x5c5986['html']('<a\x20href=\x27'+_0x1f6de7+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x26f8e8+'\x27></a>');
dynamicClickableEntityDivs[_0x437146]={

};
dynamicClickableEntityDivs[_0x437146]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x437146]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x437146]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x437146]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'init':function(_0x4098bd,_0xa0a4a5,_0x5f1c90){
this['parent'](_0x4098bd,_0xa0a4a5,_0x5f1c90);
!ig['global']['wm']&&!isNaN(_0x5f1c90['zIndex'])&&(this['zIndex']=_0x5f1c90['zIndex']);
_0x4098bd=Math['floor'](0x100*Math['random']());
_0xa0a4a5=Math['floor'](0x100*Math['random']());
_0x5f1c90=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x4098bd+','+_0x5f1c90+','+_0xa0a4a5+',1)';

},'clicked':function(){
throw'no\x20implementation\x20on\x20clicked()';

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'over':function(){

},'leave':function(){

},'update':function(){
this['parent']();

},'satCollisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x363223=0x0;
_0x363223<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x363223++){
var _0x3d728b=ig['game']['getEntitiesByType'](EntityPointer)[_0x363223];
ig['game']['sat']['simpleShapeIntersect'](this['getSAT'](),_0x3d728b['getSAT']())&&this['clicked']();

}
},'collisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x39d47e=0x0;
_0x39d47e<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x39d47e++){
var _0x1560ea=ig['game']['getEntitiesByType'](EntityPointer)[_0x39d47e];
ig['game']['collision']['polyPoly'](this['getVertices'](),_0x1560ea['getVertices']())&&this['clicked']();

}
},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x10164e=[];
_0x10164e[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x10164e[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x10164e[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x10164e[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x10164e;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x25e2b7){
this['pos']=new Vector2(_0x25e2b7['pos']['x'],_0x25e2b7['pos']['y']);
this['size']=new Vector2(_0x25e2b7['size']['x'],_0x25e2b7['size']['y']);
var _0x546d27='more-games',_0x5cc628='www.google.com',_0x4c89fc=!0x1;
_0x25e2b7['div_layer_name']&&(_0x546d27=_0x25e2b7['div_layer_name']);
_0x25e2b7['link']&&(_0x5cc628=_0x25e2b7['link']);
_0x25e2b7['newWindow']&&(_0x4c89fc=_0x25e2b7['newWindow']);
this['createClickableLayer'](_0x546d27,_0x5cc628,_0x4c89fc);

},'createClickableLayer':function(_0x22e83f,_0x3a6955,_0x1ee9d4){
this['identifier']=_0x22e83f;
var _0x2e8779=ig['domHandler']['getElementById']('#'+_0x22e83f);
_0x2e8779?(ig['domHandler']['show'](_0x2e8779),ig['domHandler']['attr'](_0x2e8779,'href',_0x3a6955)):this['createClickableOutboundLayer'](_0x22e83f,_0x3a6955,this['invisImagePath'],_0x1ee9d4);

},'update':function(_0x57681f,_0x1efbeb){
this['pos']['x']==_0x57681f&&this['pos']['y']==_0x1efbeb||(this['pos']['x']=_0x57681f,this['pos']['y']=_0x1efbeb,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x3291a2,_0x298c11,_0x4b7dc9,_0x583c44){
var _0x55ad46=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x55ad46,'id',_0x3291a2);
var _0x27f698=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x55ad46,'mousedown',function(_0x55c12a){
_0x55c12a['preventDefault']();

});
_0x583c44?(ig['domHandler']['attr'](_0x27f698,'href',_0x298c11),ig['domHandler']['attr'](_0x27f698,'target','_blank')):ig['domHandler']['attr'](_0x27f698,'href',_0x298c11);
_0x298c11=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x298c11,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x298c11,'src',_0x4b7dc9);
_0x4b7dc9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x583c44=ig['domHandler']['getElementById']('#canvas');
var _0x249d8d=ig['domHandler']['getOffsets'](_0x583c44);
_0x583c44=_0x249d8d['left'];
_0x249d8d=_0x249d8d['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x583c44=Math['floor'](_0x583c44+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x249d8d=Math['floor'](_0x249d8d+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3db194=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x4b7dc9=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x583c44=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x249d8d=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3db194=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4b7dc9=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x583c44=ig['domHandler']['getElementById']('#canvas'),_0x249d8d=ig['domHandler']['getOffsets'](_0x583c44),_0x583c44=_0x249d8d['left'],_0x249d8d=_0x249d8d['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x583c44=Math['floor'](_0x583c44+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x249d8d=Math['floor'](_0x249d8d+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3db194=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4b7dc9=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x583c44=Math['floor'](_0x583c44+this['pos']['x']*_0x4b7dc9)+'px',_0x249d8d=Math['floor'](_0x249d8d+this['pos']['y']*_0x4b7dc9)+'px',_0x3db194=Math['floor'](this['size']['x']*_0x4b7dc9)+'px',_0x4b7dc9=Math['floor'](this['size']['y']*_0x4b7dc9)+'px');
ig['domHandler']['css'](_0x55ad46,{
'float':'left','position':'absolute','left':_0x583c44,'top':_0x249d8d,'width':_0x3db194,'height':_0x4b7dc9,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x55ad46,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x27f698,_0x298c11);
ig['domHandler']['appendChild'](_0x55ad46,_0x27f698);
ig['domHandler']['appendToBody'](_0x55ad46);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3291a2]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3291a2]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3291a2]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3291a2]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x3291a2]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x141c4f,_0x310940,_0x420ef4){
this['parent'](_0x141c4f,_0x310940,_0x420ef4);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x420ef4&&_0x420ef4['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x420ef4['div_layer_name']?_0x420ef4['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x369850=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x369850);

},'hide':function(){
var _0x38f509=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x38f509);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1f3bc5,_0x1fa741,_0x38acef){
this['parent'](_0x1f3bc5,_0x1fa741,_0x38acef);
if(_0x38acef)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1f3bc5=_0x38acef['div_layer_name'],console['log']('settings.centralize:',_0x38acef['centralize']),_0x38acef['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1f3bc5='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1f3bc5,'centralize':centralize
});

}catch(_0x2eeab8){
console['log'](_0x2eeab8);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/menu/moregame-btn.png',0x78,0x7c),'size':{
'x':0x78,'y':0x7c
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x28017e,_0x5f0a9f,_0x21dd44){
this['parent'](_0x28017e,_0x5f0a9f,_0x21dd44);
ig['global']['wm']||(this['div_layer_name']=_0x21dd44['div_layer_name']?_0x21dd44['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x1f7e34=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1f7e34&&ig['domHandler']['show'](_0x1f7e34);

},'hide':function(){
var _0x1bea99=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1bea99&&ig['domHandler']['hide'](_0x1bea99);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x776a90,_0x4c1d0d,_0x1730e1){
this['parent'](_0x776a90,_0x4c1d0d,_0x1730e1);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x30d40d){
console['log'](_0x30d40d);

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
var _0x14c155=ig['system']['context'];
_0x14c155['save']();
var _0x59d0b8=ig['system']['width']/0x2,_0x4fc9e2=ig['system']['height']/0x2;
_0x14c155['translate'](_0x59d0b8,_0x4fc9e2);
_0x14c155['rotate'](this['move']*Math['PI']/0xb4);
_0x14c155['beginPath']();
_0x14c155['moveTo'](0x0,0x0);
for(var _0x33a950=0x0,_0x48723d=0x1;
0x30>=_0x48723d;
_0x48723d+=0x1)_0x14c155['lineTo'](0x0+0x320*Math['cos'](0x2*_0x48723d*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x48723d*Math['PI']/0x30)),_0x33a950++,0x2==_0x33a950&&(_0x33a950=0x0,_0x14c155['lineTo'](0x0,0x0));
_0x14c155['translate'](-_0x59d0b8,-_0x4fc9e2);
_0x59d0b8=_0x14c155['createRadialGradient'](_0x59d0b8,_0x4fc9e2,0x64,_0x59d0b8,_0x4fc9e2,0xfa);
_0x59d0b8['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x59d0b8['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x14c155['fillStyle']=_0x59d0b8;
_0x14c155['fill']();
_0x14c155['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x16a483,_0x256d65,_0x55e7dc){
this['parent'](_0x16a483,_0x256d65,_0x55e7dc);

},'ready':function(){
if(!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x3c44a6){
console['log'](_0x3c44a6);

}
}
},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
ig['input']['released']('click')&&ig['soundHandler']['unlockWebAudio']();

},'draw':function(){
this['parent']();
ig['global']['wm']||(this['nextLevelTimer']&&0x0>this['nextLevelTimer']['delta']()&&(ig['system']['context']['globalAlpha']=-this['nextLevelTimer']['delta']()),this['drawKittyOpening']());

},'updateKittyOpening':function(){
ig['wm']||(_SETTINGS['DeveloperBranding']['Splash']['Enabled']?(this['initTimer']&&0x0<this['initTimer']['delta']()&&(this['initTimer']=null,this['kittyTimer']=new ig['Timer'](0.15)),this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2))),this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1)):(ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']()));

},'drawKittyOpening':function(){
var _0x588aec=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x588aec['addColorStop'](0x0,'#ffed94');
_0x588aec['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x588aec;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x5b0ca9){
this['objectArray']['push'](_0x5b0ca9);

},'clickObject':function(_0x5cd16e){
this['isFirstPressed']&&'function'==typeof _0x5cd16e['clicked']&&(_0x5cd16e['clicked'](),this['addToClickedObjectList'](_0x5cd16e));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5cd16e['clicking']&&_0x5cd16e['clicking']();
this['isReleased']&&'function'==typeof _0x5cd16e['released']&&(_0x5cd16e['released'](),this['removeFromClickedObjectList'](_0x5cd16e));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x585d39=null,_0x442b67=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x442b67&&(_0x442b67=this['objectArray'][a]['zIndex'],_0x585d39=this['objectArray'][a]);
if(null!=_0x585d39)null!=this['hoveringItem']?this['hoveringItem']!=_0x585d39&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x585d39['over']&&_0x585d39['over']()):'function'==typeof _0x585d39['over']&&_0x585d39['over'](),this['hoveringItem']=_0x585d39,this['clickObject'](_0x585d39),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x585d39=0x0;
_0x585d39<this['clickedObjectList']['length'];
_0x585d39++)_0x442b67=this['clickedObjectList'][_0x585d39],'function'==typeof _0x442b67['releasedOutside']&&_0x442b67['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x4461db){
this['clickedObjectList']['push'](_0x4461db);

},'removeFromClickedObjectList':function(_0x197910){
for(var _0x26fc00=[],_0x2ab701=0x0;
_0x2ab701<this['clickedObjectList']['length'];
_0x2ab701++){
var _0x42a8cf=this['clickedObjectList'][_0x2ab701];
_0x42a8cf!=_0x197910&&_0x26fc00['push'](_0x42a8cf);

}this['clickedObjectList']=_0x26fc00;

},'getSAT':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x34d344=[];
_0x34d344[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x34d344[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x34d344[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x34d344[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return new ig['SAT']['Shape'](_0x34d344);

},'getVertices':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x3858dd=[];
_0x3858dd[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x3858dd[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x3858dd[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x3858dd[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x3858dd;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x4574fb,_0x4aadec,_0x464d06){
this['parent'](_0x4574fb,_0x4aadec,_0x464d06);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x497182,_0x12aa70,_0x189fb8){
this['parent'](_0x497182,_0x12aa70,_0x189fb8);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x11aed0){
for(k in dynamicClickableEntityDivs)if(k==_0x11aed0)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x159267,_0x438349,_0xcc1a54){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x159267)?(ig['game']['showOverlay']([_0x159267]),$('#'+_0x159267)['find']('[href]')['attr']('href',_0x438349)):this['createClickableOutboundLayer'](_0x159267,_0x438349,'media/graphics/misc/invisible.png',_0xcc1a54));

},'createClickableOutboundLayer':function(_0x470f1f,_0x12aaa6,_0x53cf01,_0x54ab63){
var _0x1126d7=ig['$new']('div');
_0x1126d7['id']=_0x470f1f;
document['body']['appendChild'](_0x1126d7);
$('#'+_0x1126d7['id'])['css']('float','left');
$('#'+_0x1126d7['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x1126d7['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x1126d7['id'])['css']('position','absolute');
var _0x380dd4=w/0x2-destW/0x2,_0x5b9785=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x1126d7['id'])['css']('left',this['pos']['x']),$('#'+_0x1126d7['id'])['css']('top',this['pos']['y'])):($('#'+_0x1126d7['id'])['css']('left',_0x380dd4+this['pos']['x']*multiplier),$('#'+_0x1126d7['id'])['css']('top',_0x5b9785+this['pos']['y']*multiplier));
_0x54ab63?$('#'+_0x1126d7['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x12aaa6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x53cf01+'\x27></a>'):$('#'+_0x1126d7['id'])['html']('<a\x20href=\x27'+_0x12aaa6+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x53cf01+'\x27></a>');
dynamicClickableEntityDivs[_0x470f1f]={

};
dynamicClickableEntityDivs[_0x470f1f]['width']=$('#'+_0x1126d7['id'])['width']();
dynamicClickableEntityDivs[_0x470f1f]['height']=$('#'+_0x1126d7['id'])['height']();
dynamicClickableEntityDivs[_0x470f1f]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x470f1f]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x31268a=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x31268a['length'];
i++)_0x31268a[i]!=this&&(_0x31268a[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x10d961=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x10d961['length'];
i++)_0x10d961[i]!=this&&(_0x10d961[i]['isSelected']=!0x1);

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
ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'spawnEntity':function(_0x17ef71,_0x3e8191,_0x1364a3,_0x33ab03){
_0x17ef71=ig['game']['spawnEntity'](_0x17ef71,this['pos']['x']+_0x3e8191,this['pos']['y']+_0x1364a3,_0x33ab03);
_0x17ef71['childX']=_0x3e8191;
_0x17ef71['childY']=_0x1364a3;
this['childArr']['push'](_0x17ef71);
return _0x17ef71;

},'kill':function(){
for(var _0x501f38=this['childArr']['length']-0x1;
0x0<=_0x501f38;
_0x501f38--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/shadow.png'),'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x5caed9,_0x50d718,_0x3585c2){
this['parent'](_0x5caed9,_0x50d718,_0x3585c2);

},'draw':function(){
this['context']=ig['system']['context'];
if(this['gAlpha']!=this['targetAlpha']){
this['context']['save']();
this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1);
this['gAlpha']=this['context']['globalAlpha'];
var _0x3655d1=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x14fcd3=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x3655d1['x'],_0x3655d1['y'],_0x14fcd3,_0x14fcd3,0.5,0.5);
this['context']['restore']();

}else _0x3655d1=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x14fcd3=ig['responsive']['fillScale'],ig['responsive']['drawScaledImage'](this['image'],_0x3655d1['x'],_0x3655d1['y'],_0x14fcd3,_0x14fcd3,0.5,0.5);

},'lerp':function(_0x51a664,_0x39e7fc,_0x3bff73){
return(0x1-_0x3bff73)*_0x51a664+_0x3bff73*_0x39e7fc;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x138,0x108),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x138,0x108),'init':function(_0x56d550,_0x474d60,_0x108f4a){
this['parent'](_0x56d550,_0x474d60,_0x108f4a);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/home-btn.png',0x54,0x54),'size':{
'x':0x54,'y':0x54
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x18f573,_0x269045,_0x50e0fe){
this['parent'](_0x18f573,_0x269045,_0x50e0fe);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['titleController']?ig['game']['titleController']['hideSettingPanel']():ig['game']['gameController']&&ig['game']['gameController']['returnToTitle']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-bar')['requires']('impact.entity')['defines'](function(){
EntitySliderBar=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x85,0xd),'image':new ig['Image']('media/graphics/sprites/setting/slider-bar.png'),'percentage':0x1,'init':function(_0x460da5,_0x86e9d9,_0x99e4ef){
this['parent'](_0x460da5,_0x86e9d9,_0x99e4ef);

},'draw':function(){
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']);

},'updatePercentage':function(_0xcaefcc){
this['percentage']=_0xcaefcc;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-frame')['requires']('impact.entity')['defines'](function(){
EntitySliderFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x85,0xd),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-frame.png',0x85,0xd),'init':function(_0x1501c2,_0x40d55d,_0x4bdef2){
this['parent'](_0x1501c2,_0x40d55d,_0x4bdef2);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-knot')['requires']('impact.entity','game.entities.pointer')['defines'](function(){
EntitySliderKnot=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x15,0x15),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-knot.png',0x15,0x15),'pointer':null,'isHolding':!0x1,'zIndex':0x17700,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'init':function(_0x402c5b,_0x450766,_0x1715d0){
this['parent'](_0x402c5b,_0x450766,_0x1715d0);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
this['isHolding']=!0x0;
this['pointer']=this['clickedFinger']?this['clickedFinger']:ig['game']['getEntitiesByType'](EntityPointer)[0x0];

},'released':function(){
this['isHolding']=!0x1;
this['pointer']=null;
this['changeCallback']&&this['changeCallback']((this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']));

},'update':function(){
this['parent']();
if(this['isHolding']&&null!=this['pointer']){
this['anchoredPositionX']=(null!=this['pointer']['pos']?this['pointer']['pos']['x']:this['pointer']['x'])-0.5*ig['responsive']['width']-0xa;
this['checkLimit']();
var _0x194e04=(this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']);
this['sliderBar']&&this['sliderBar']['updatePercentage'](_0x194e04);
this['pointer']['isReleased']&&this['released']();

}
},'checkLimit':function(){
this['anchoredPositionX']<this['minX']?this['anchoredPositionX']=this['minX']:this['anchoredPositionX']>this['maxX']&&(this['anchoredPositionX']=this['maxX']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x2e,0x31),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-music.png',0x2e,0x31),'init':function(_0x2cdf0d,_0x638eea,_0x567f56){
this['parent'](_0x2cdf0d,_0x638eea,_0x567f56);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3a,0x2c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-sound.png',0x3a,0x2c),'init':function(_0x4d043d,_0x3f820d,_0x79e0ea){
this['parent'](_0x4d043d,_0x3f820d,_0x79e0ea);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.shadow','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.ui.slider-bar','game.entities.ui.slider-frame','game.entities.ui.slider-knot','game.entities.ui.icon-music','game.entities.ui.icon-sound')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'init':function(_0x4b074b,_0x21218a,_0xe59d52){
this['parent'](_0x4b074b,_0x21218a,_0xe59d52);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

});
this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'grobold','fontSize':0x28,'fontColor':'#fff','text':''+_STRINGS['Game']['Settings']
});
this['musicIcon']=this['spawnEntity'](EntityIconMusic,0.5*ig['system']['width']-0x78,0.5*ig['system']['height']-0x4b,{

});
this['soundIcon']=this['spawnEntity'](EntityIconSound,0.5*ig['system']['width']-0x78,0.5*ig['system']['height']+0x5,{

});
this['musicSliderBg']=this['spawnEntity'](EntitySliderFrame,0.475*ig['system']['width'],0.5*ig['system']['height']-0x38,{

});
this['soundSliderBg']=this['spawnEntity'](EntitySliderFrame,0.475*ig['system']['width'],0.5*ig['system']['height']+0x13,{

});
this['musicBar']=this['spawnEntity'](EntitySliderBar,0.475*ig['system']['width'],0.5*ig['system']['height']-0x38,{

});
this['soundBar']=this['spawnEntity'](EntitySliderBar,0.475*ig['system']['width'],0.5*ig['system']['height']+0x13,{

});
this['bgmKnot']=this['spawnEntity'](EntitySliderKnot,0.475*ig['system']['width']+0x78,0.5*ig['system']['height']-0x3c,{
'minX':-0x28,'maxX':0x5a,'changeCallback':this['changeBGMVolume']['bind'](this),'sliderBar':this['musicBar']
});
this['sfxKnot']=this['spawnEntity'](EntitySliderKnot,0.475*ig['system']['width']+0x78,0.5*ig['system']['height']+0xf,{
'minX':-0x28,'maxX':0x5a,'changeCallback':this['changeSFXVolume']['bind'](this),'sliderBar':this['soundBar']
});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-0x2c,0.5*ig['system']['height']+0x64,{

});
this['panel']['setAnchoredPosition'](-0x9c,-0xb6,'center-middle');
this['title']['setAnchoredPosition'](0x5,-0x96,'center-middle');
this['musicIcon']['setAnchoredPosition'](-0x78,-0x4b,'center-middle');
this['soundIcon']['setAnchoredPosition'](-0x78,0x5,'center-middle');
this['musicSliderBg']['setAnchoredPosition'](-0x1e,-0x38,'center-middle');
this['soundSliderBg']['setAnchoredPosition'](-0x1e,0x13,'center-middle');
this['musicBar']['setAnchoredPosition'](-0x1e,-0x38,'center-middle');
this['soundBar']['setAnchoredPosition'](-0x1e,0x13,'center-middle');
this['bgmKnot']['setAnchoredPosition'](0x64,-0x3c,'center-middle');
this['sfxKnot']['setAnchoredPosition'](0x64,0xf,'center-middle');
this['homeBtn']['setAnchoredPosition'](-0x2c,0x64,'center-middle');
_0x4b074b=ig['game']['getMusicVolume']();
_0x21218a=ig['game']['getSoundVolume']();
this['musicBar']['updatePercentage'](_0x4b074b);
this['soundBar']['updatePercentage'](_0x21218a);
this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0x4b074b;
this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x21218a;

},'changeBGMVolume':function(_0x518657){
ig['soundHandler']['bgmPlayer']['volume'](_0x518657);
ig['game']['setMusicVolume'](_0x518657);

},'changeSFXVolume':function(_0x5cd115){
ig['soundHandler']['sfxPlayer']['volume'](_0x5cd115);
ig['game']['setSoundVolume'](_0x5cd115);

},'update':function(){
this['parent']();
var _0x6ec861=1.75<ig['responsive']['fillScale']?1.75:ig['responsive']['fillScale'];
this['bgmKnot']['setScale'](_0x6ec861,_0x6ec861);
this['sfxKnot']['setScale'](_0x6ec861,_0x6ec861);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/background.png',0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0x279de0,_0x159504,_0x225e5b){
this['parent'](_0x279de0,_0x159504,_0x225e5b);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();
var _0x453055=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x303528=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x453055['x'],_0x453055['y'],_0x303528,_0x303528,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0x19b,0xd9),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x19b,0xd9),'zIndex':0x32c8,'init':function(_0x3b3a17,_0x15582b,_0x36fc5e){
this['parent'](_0x3b3a17,_0x15582b,_0x36fc5e);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/play-btn.png',0x91,0x96),'size':{
'x':0x91,'y':0x96
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x11b941,_0x35ce8e,_0x5980d2){
this['parent'](_0x11b941,_0x35ce8e,_0x5980d2);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['titleController']['startTransitionOut']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/setting-btn.png',0x78,0x7c),'size':{
'x':0x78,'y':0x7c
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x3f7326,_0x2a8e87,_0x2004a7){
this['parent'](_0x3f7326,_0x2a8e87,_0x2004a7);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['titleController']['showSettingPanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.controllers.setting-controller','game.entities.bg.background','game.entities.ui.title','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-more-games')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'settingBtn':null,'moreBtn':null,'fullscreenBtn':null,'settingPanel':null,'buttonEnabledTimer':null,'bgImage':new ig['Image']('media/graphics/sprites/background/background.png'),'init':function(_0x46b86a,_0x254a4d,_0x1b588b){
this['parent'](_0x46b86a,_0x254a4d,_0x1b588b);
ig['game']['gameController']=null;
ig['game']['titleController']=this;
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/menu/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/menu/exit-fullscreen.png')
});
this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left');
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0.5*ig['system']['width']-0xcd,0.1*ig['system']['height'],{

});
this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0.5*ig['system']['width']-0x49,0.625*ig['system']['height'],{

});
this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0.5*ig['system']['width']-0x118,0.65*ig['system']['height'],{

});
this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*ig['system']['width']+0xa0,0.65*ig['system']['height'],{

});
this['titleLogo']['setAnchoredPosition'](-0xcd,-0x104,'center-middle');
_SETTINGS['MoreGames']['Enabled']?(this['playBtn']['setAnchoredPosition'](-0x49,0x3c,'center-middle'),this['settingBtn']['setAnchoredPosition'](-0x118,0x46,'center-middle'),this['moreBtn']['setAnchoredPosition'](0xa0,0x46,'center-middle')):(this['playBtn']['setAnchoredPosition'](-0x49,-0x14,'center-middle'),this['settingBtn']['setAnchoredPosition'](-0x3c,0x8c,'center-middle'));
this['titleLogo']['setScale'](0.01,0.01);
this['playBtn']['setScale'](0.01,0.01);
this['settingBtn']['setScale'](0.01,0.01);
this['moreBtn']['setScale'](0.01,0.01);
this['playBtn']['isEnabled']=!0x1;
this['settingBtn']['isEnabled']=!0x1;
this['moreBtn']['isEnabled']=!0x1;
this['setScaleTween'](this['titleLogo'],0x1,0x1,0x0);
this['setScaleTween'](this['playBtn'],0x1,0x1,0.5);
this['setScaleTween'](this['settingBtn'],0x1,0x1,0x1);
this['setScaleTween'](this['moreBtn'],0x1,0x1,0x1);
this['buttonEnabledTimer']=new ig['Timer'](0x2);

},'setMoveTween':function(_0x42d8da,_0x1660b2,_0x35694b,_0x296253,_0x143a69,_0x41f11){
null==_0x41f11&&(_0x41f11=ig['Tween']['Easing']['Back']['EaseOut']);
_0x42d8da['tween']({
'anchoredPositionX':_0x1660b2,'anchoredPositionY':_0x35694b
},_0x296253,{
'delay':_0x143a69,'easing':_0x41f11
})['start']();

},'setScaleTween':function(_0x2297b8,_0x15b6d3,_0x3d9e9b,_0x186fd9){
_0x2297b8['tween']({
'scale':{
'x':_0x15b6d3,'y':_0x15b6d3
}
},_0x3d9e9b,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x2297b8),'delay':_0x186fd9,'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();
this['buttonEnabledTimer']&&0x0<this['buttonEnabledTimer']['delta']()&&(this['playBtn']['isEnabled']=!0x0,this['settingBtn']['isEnabled']=!0x0,this['moreBtn']['isEnabled']=!0x0,this['buttonEnabledTimer']=null);

},'showSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x1;
this['fullscreenBtn']['enableFullscreenButton']=!0x1;
this['fullscreenBtn']['hide']();
this['playBtn']['isEnabled']=!0x1;
this['settingBtn']['isEnabled']=!0x1;
this['moreBtn']['isEnabled']=!0x1;
this['moreBtn']['hide']();
this['settingPanel']=ig['game']['spawnEntity'](EntitySettingController,0x0,0x0,{

});

},'hideSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x0;
this['fullscreenBtn']['enableFullscreenButton']=!0x0;
this['fullscreenBtn']['show']();
this['playBtn']['isEnabled']=!0x0;
this['settingBtn']['isEnabled']=!0x0;
this['moreBtn']['isEnabled']=!0x0;
this['moreBtn']['show']();
this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.title')['requires']('impact.image','game.entities.controllers.title-controller')['defines'](function(){
LevelTitle={
'entities':[{
'type':'EntityTitleController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/resume-btn.png',0x54,0x54),'size':{
'x':0x54,'y':0x54
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0xdb06f0,_0x3738c1,_0x33396c){
this['parent'](_0xdb06f0,_0x3738c1,_0x33396c);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['gameController']&&ig['game']['gameController']['hidePausePanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.shadow','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.buttons.button-resume','game.entities.ui.slider-bar','game.entities.ui.slider-frame','game.entities.ui.slider-knot','game.entities.ui.icon-music','game.entities.ui.icon-sound')['defines'](function(){
EntityPauseController=EntityPopupController['extend']({
'init':function(_0xca2169,_0x4acf5a,_0x4d7dfe){
this['parent'](_0xca2169,_0x4acf5a,_0x4d7dfe);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

});
this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'grobold','fontSize':0x28,'fontColor':'#fff','text':''+_STRINGS['Game']['Paused']
});
this['musicIcon']=this['spawnEntity'](EntityIconMusic,0.5*ig['system']['width']-0x78,0.5*ig['system']['height']-0x4b,{

});
this['soundIcon']=this['spawnEntity'](EntityIconSound,0.5*ig['system']['width']-0x78,0.5*ig['system']['height']+0x5,{

});
this['musicSliderBg']=this['spawnEntity'](EntitySliderFrame,0.475*ig['system']['width'],0.5*ig['system']['height']-0x38,{

});
this['soundSliderBg']=this['spawnEntity'](EntitySliderFrame,0.475*ig['system']['width'],0.5*ig['system']['height']+0x13,{

});
this['musicBar']=this['spawnEntity'](EntitySliderBar,0.475*ig['system']['width'],0.5*ig['system']['height']-0x38,{

});
this['soundBar']=this['spawnEntity'](EntitySliderBar,0.475*ig['system']['width'],0.5*ig['system']['height']+0x13,{

});
this['bgmKnot']=this['spawnEntity'](EntitySliderKnot,0.475*ig['system']['width']+0x78,0.5*ig['system']['height']-0x3c,{
'minX':-0x28,'maxX':0x5a,'changeCallback':this['changeBGMVolume']['bind'](this),'sliderBar':this['musicBar']
});
this['sfxKnot']=this['spawnEntity'](EntitySliderKnot,0.475*ig['system']['width']+0x78,0.5*ig['system']['height']+0xf,{
'minX':-0x28,'maxX':0x5a,'changeCallback':this['changeSFXVolume']['bind'](this),'sliderBar':this['soundBar']
});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-0x84,0.5*ig['system']['height']+0x64,{

});
this['resumeBtn']=this['spawnEntity'](EntityButtonResume,0.5*ig['system']['width']+0x2c,0.5*ig['system']['height']+0x64,{

});
this['panel']['setAnchoredPosition'](-0x9c,-0xb6,'center-middle');
this['title']['setAnchoredPosition'](0x5,-0x96,'center-middle');
this['musicIcon']['setAnchoredPosition'](-0x78,-0x4b,'center-middle');
this['soundIcon']['setAnchoredPosition'](-0x78,0x5,'center-middle');
this['musicSliderBg']['setAnchoredPosition'](-0x1e,-0x38,'center-middle');
this['soundSliderBg']['setAnchoredPosition'](-0x1e,0x13,'center-middle');
this['musicBar']['setAnchoredPosition'](-0x1e,-0x38,'center-middle');
this['soundBar']['setAnchoredPosition'](-0x1e,0x13,'center-middle');
this['bgmKnot']['setAnchoredPosition'](0x64,-0x3c,'center-middle');
this['sfxKnot']['setAnchoredPosition'](0x64,0xf,'center-middle');
this['homeBtn']['setAnchoredPosition'](-0x84,0x64,'center-middle');
this['resumeBtn']['setAnchoredPosition'](0x2c,0x64,'center-middle');
_0xca2169=ig['game']['getMusicVolume']();
_0x4acf5a=ig['game']['getSoundVolume']();
this['musicBar']['updatePercentage'](_0xca2169);
this['soundBar']['updatePercentage'](_0x4acf5a);
this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0xca2169;
this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x4acf5a;

},'changeBGMVolume':function(_0x21061b){
ig['soundHandler']['bgmPlayer']['volume'](_0x21061b);
ig['game']['setMusicVolume'](_0x21061b);

},'changeSFXVolume':function(_0x24a1d2){
ig['soundHandler']['sfxPlayer']['volume'](_0x24a1d2);
ig['game']['setSoundVolume'](_0x24a1d2);

},'update':function(){
this['parent']();
var _0x4beaeb=1.75<ig['responsive']['fillScale']?1.75:ig['responsive']['fillScale'];
this['bgmKnot']['setScale'](_0x4beaeb,_0x4beaeb);
this['sfxKnot']['setScale'](_0x4beaeb,_0x4beaeb);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x5dd149,_0x4d3b92,_0x1183a4){
this['parent'](_0x5dd149,_0x4d3b92,_0x1183a4);
'undefined'==typeof wm&&_0x1183a4&&(this['name']=_0x1183a4['name'],this['useLanguageFile']=_0x1183a4['useLanguageFile'],this['languageFileSectionName']=_0x1183a4['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x1183a4['text']]:_0x1183a4['text'],this['fontSize']=_0x1183a4['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x1183a4['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x1183a4['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x1183a4['fontColor'],this['fontColor']||(this['fontColor']='#e8571d'),this['backgroundBorderColor']=_0x1183a4['backgroundBorderColor'],this['backgroundColor']=_0x1183a4['backgroundColor'],this['backgroundHeight']=_0x1183a4['backgroundHeight']);

},'update':function(){
this['parent']();
0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill']();

},'draw':function(){
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(this['gAlpha']!=this['targetAlpha']?(this['context']=ig['system']['context'],this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'],ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']),this['parent'](),this['context']['restore']()):(this['parent'](),ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y'])));

},'lerp':function(_0xe61fc7,_0x3000e0,_0x356ae5){
return(0x1-_0x356ae5)*_0xe61fc7+_0x356ae5*_0x3000e0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/result/replay-btn.png',0x54,0x54),'size':{
'x':0x54,'y':0x54
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x1ec363,_0xbb3d9e,_0x5ac490){
this['parent'](_0x1ec363,_0xbb3d9e,_0x5ac490);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['gameController']&&ig['game']['gameController']['replayGame']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.text','game.entities.bg.shadow','game.entities.buttons.button-home','game.entities.buttons.button-replay')['defines'](function(){
EntityResultController=EntityPopupController['extend']({
'scoreTxt':null,'bestTxt':null,'init':function(_0x1ea255,_0x4666b6,_0x2891f4){
this['parent'](_0x1ea255,_0x4666b6,_0x2891f4);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['titleTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.15*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x3c,'fontColor':'#e8571d','text':''+_STRINGS['Game']['TimesUp']
});
this['scoreTitleTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.31*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x28,'fontColor':'#e8571d','text':''+_STRINGS['Game']['Score']
});
this['bestTitleTxt']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.56*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x28,'fontColor':'#e8571d','text':''+_STRINGS['Game']['Best']
});
this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.42*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x3c,'fontColor':'#e8571d','text':''+this['score']
});
this['bestTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.63*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x23,'fontColor':'#e8571d','text':''+this['best']
});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,0.5*ig['system']['width']-0x84,0.8*ig['system']['height'],{

});
this['replayBtn']=this['spawnEntity'](EntityButtonReplay,0.5*ig['system']['width']+0x2c,0.8*ig['system']['height'],{

});
this['titleTxt']['setAnchoredPosition'](0x0,-0xd2,'center-middle');
this['scoreTitleTxt']['setAnchoredPosition'](0x0,-0x96,'center-middle');
this['bestTitleTxt']['setAnchoredPosition'](0x0,0xa,'center-middle');
this['scoreTxt']['setAnchoredPosition'](0x0,-0x5a,'center-middle');
this['bestTxt']['setAnchoredPosition'](0x0,0x32,'center-middle');
this['homeBtn']['setAnchoredPosition'](-0x84,0x8c,'center-middle');
this['replayBtn']['setAnchoredPosition'](0x2c,0x8c,'center-middle');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.time-box')['requires']('impact.entity')['defines'](function(){
EntityTimeBox=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0xc8,0x3c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/time-box.png',0xc8,0x3c),'init':function(_0x153aff,_0x15dcc8,_0x25d30c){
this['parent'](_0x153aff,_0x15dcc8,_0x25d30c);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/pause-btn.png',0x32,0x34),'size':{
'x':0x32,'y':0x34
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x379e8a,_0x516d01,_0x784d48){
this['parent'](_0x379e8a,_0x516d01,_0x784d48);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('buttonSound'),ig['game']['gameController']&&ig['game']['gameController']['showPausePanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.hat')['requires']('impact.entity')['defines'](function(){
EntityHat=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x2710,'centeredScale':!0x0,'size':new Vector2(0x3c,0x3c),'animSheetArr':[new ig['AnimationSheet']('media/graphics/sprites/game/hat.png',0x3c,0x32),new ig['AnimationSheet']('media/graphics/sprites/game/construction-hat.png',0x41,0x2d),new ig['AnimationSheet']('media/graphics/sprites/game/armored-helmet.png',0x3c,0x46)],'frog':null,'gAlpha':0x1,'targetAlpha':0x1,'init':function(_0x4a6f24,_0x3feee7,_0x3159d8){
this['parent'](_0x4a6f24,_0x3feee7,_0x3159d8);
0x1==this['type']?(this['animSheet']=this['animSheetArr'][0x0],this['addAnim']('1',0x1,[0x0])):0x2==this['type']?(this['animSheet']=this['animSheetArr'][0x1],this['addAnim']('1',0x1,[0x1]),this['addAnim']('2',0x1,[0x0])):0x3==this['type']&&(this['animSheet']=this['animSheetArr'][0x2],this['addAnim']('1',0x1,[0x2]),this['addAnim']('2',0x1,[0x1]),this['addAnim']('3',0x1,[0x0]));
this['pos']['y']-=0xa;
this['updateState'](this['type']);

},'update':function(){
this['parent']();
this['isHidden']()&&(this['frog']=null,this['kill']());

},'draw':function(){
this['context']=ig['system']['context'];
this['gAlpha']!=this['targetAlpha']?(this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'],this['parent'](),this['context']['restore']()):this['parent']();

},'clicked':function(){
this['frog']&&null==this['clickedFinger']&&this['frog']['clicked']();

},'updateState':function(_0x4b93f8){
this['currentAnim']=this['anims'][_0x4b93f8];

},'lerp':function(_0x2d125a,_0x238a2a,_0x5b4cf4){
return(0x1-_0x5b4cf4)*_0x2d125a+_0x5b4cf4*_0x238a2a;

},'hide':function(){
this['targetAlpha']=0x0;
this['tween']({
'scale':{
'x':1.5,'y':1.5
}
},0x1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](this),'easing':ig['Tween']['Easing']['Sinusoidal']['EaseOut']
})['start']();

},'isHidden':function(){
return 0.1>=this['gAlpha']&&0x0==this['targetAlpha'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.smoke')['requires']('impact.entity')['defines'](function(){
EntitySmoke=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x4e20,'size':new Vector2(0x12c,0x10b),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/smoke.png',0x12c,0x10b),'init':function(_0x41574f,_0x387c05,_0x1f84ce){
this['parent'](_0x41574f,_0x387c05,_0x1f84ce);
this['addAnim']('idle',0.075,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);
this['setScale'](0.5,0.5);

},'update':function(){
this['parent']();
this['currentAnim']==this['anims']['idle']&&0x0<this['currentAnim']['loopCount']&&this['kill']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.games.frog')['requires']('impact.entity','game.entities.games.hat','game.entities.games.smoke')['defines'](function(){
EntityFrog=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'zIndex':0x1388,'score':0x1,'centeredScale':!0x0,'size':new Vector2(0x5a,0x50),'animSheet1':new ig['AnimationSheet']('media/graphics/sprites/game/frog1.png',0x5a,0x50),'animSheet2':new ig['AnimationSheet']('media/graphics/sprites/game/frog2.png',0x5a,0x50),'hat':null,'init':function(_0x3e2c48,_0x548a57,_0x375af9){
this['parent'](_0x3e2c48,_0x548a57,_0x375af9);
this['animSheet']=0.5<Math['random']()?this['animSheet1']:this['animSheet2'];
this['addAnim']('idle',0x1,[0x0]);
this['score']=this['health'];
0x1<this['health']&&(this['hat']=ig['game']['spawnEntity'](EntityHat,this['pos']['x'],this['pos']['y'],{
'type':this['health']-0x1,'frog':this
}));

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

},'clicked':function(){
if(!ig['game']['gameController']||!ig['game']['gameController']['isPaused'])this['health']--,this['hat']?(0x1==this['health']?(this['hat']['hide'](),this['hat']=null):this['hat']['updateState'](this['health']-0x1),ig['soundHandler']['sfxPlayer']['play']('hitSound')):ig['soundHandler']['sfxPlayer']['play']('popSound'),0x0==this['health']&&(ig['game']['gameController']&&ig['game']['gameController']['removeFrog'](this),this['kill']());

},'kill':function(){
this['hat']&&(this['hat']['kill'](),this['hat']=null);
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.pause-controller','game.entities.controllers.result-controller','game.entities.text','game.entities.bg.background','game.entities.ui.time-box','game.entities.buttons.button-pause','game.entities.games.frog')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'tutorialTxt':null,'timeTxt':null,'scoreTxt':null,'pauseBtn':null,'frogArr':[],'pausePanel':null,'resultPanel':null,'isPaused':!0x1,'time':0x1f,'score':0x0,'level':0x0,'frogSpawnTimer':null,'init':function(_0x40d65b,_0x26b78e,_0x265304){
this['parent'](_0x40d65b,_0x26b78e,_0x265304);
ig['game']['titleController']=null;
ig['game']['gameController']=this;
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['timeBox']=ig['game']['spawnEntity'](EntityTimeBox,-0x64,0xa,{

});
this['timeTxt']=ig['game']['spawnEntity'](EntityText,-0xa,0x12,{
'fontStyle':'grobold','text':'00:30','fontSize':0x20,'fontColor':'fff'
});
this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x1e,{
'fontStyle':'grobold','fontSize':0x3c,'text':'0'
});
this['pauseBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{

});
this['timeBox']['setAnchoredPosition'](-0x64,0xa,'top-left');
this['timeTxt']['setAnchoredPosition'](-0x6e,0x15,'top-left');
this['scoreTxt']['setAnchoredPosition'](0x0,-0x1e,'top-center');
this['pauseBtn']['setAnchoredPosition'](-0x3c,0xa,'top-right');
this['setMoveTween'](this['timeBox'],0xa,0xa,0x1,0x0);
this['setMoveTween'](this['timeTxt'],0x70,0x15,0x1,0x0);
this['setMoveTween'](this['scoreTxt'],0x0,0x1f,0x1,0x0);
0x0==ig['game']['getHighscore']()&&this['showTutorial']();
this['nextLevel']();

},'setMoveTween':function(_0x457eee,_0x28e4bc,_0x57fb8b,_0xd6981b,_0x60a112,_0x55cb28){
null==_0x55cb28&&(_0x55cb28=ig['Tween']['Easing']['Back']['EaseOut']);
_0x457eee['tween']({
'anchoredPositionX':_0x28e4bc,'anchoredPositionY':_0x57fb8b
},_0xd6981b,{
'delay':_0x60a112,'easing':_0x55cb28
})['start']();

},'setScaleTween':function(_0x54a778,_0x3c366f,_0x370b9a,_0x44c365){
_0x3c366f=_0x54a778['tween']({
'scale':{
'x':_0x3c366f,'y':_0x3c366f
}
},_0x370b9a,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x54a778),'onComplete':function(){
this['tempTween']=null;
0x0==this['scale']['x']&&0x0==this['scale']['y']&&this['kill']();

}['bind'](_0x54a778),'delay':_0x44c365,'easing':ig['Tween']['Easing']['Back']['EaseOut']
});
_0x3c366f['start']();
_0x54a778['tempTween']=_0x3c366f;

},'showTutorial':function(){
this['tutorialTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.2*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x2a,'text':ig['ua']['mobile']?_STRINGS['Game']['TutorialMobile']:_STRINGS['Game']['TutorialDesktop'],'zIndex':0x7530,'fontColor':'#e8571d'
});
this['tutorialTxt2']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],0.2*ig['system']['height'],{
'fontStyle':'grobold','fontSize':0x2a,'text':_STRINGS['Game']['TutorialToPopIt'],'zIndex':0x7530,'fontColor':'#e8571d'
});
this['tutorialTxt']['setAnchoredPosition'](0x0,0x78,'top-center');
this['tutorialTxt2']['setAnchoredPosition'](0x0,0xaa,'top-center');
this['tutorialTxt']['setScale'](0.01,0.01);
this['tutorialTxt2']['setScale'](0.01,0.01);

},'update':function(){
this['parent']();
this['pauseBtn']['setScale'](0.8*ig['responsive']['fillScale'],0.8*ig['responsive']['fillScale']);
this['pauseBtn']['anchoredPositionX']=-0x32*this['pauseBtn']['scale']['x']-0xa;
this['pauseBtn']['anchoredPositionY']=0xa;
!0x1==this['isPaused']&&(this['time']-=ig['system']['tick'],this['timeTxt']['text']='00:'+(0xa>Math['floor'](this['time'])?'0'+Math['floor'](this['time']):Math['floor'](this['time'])),0x0>=Math['floor'](this['time'])&&(this['frogSpawnTimer']=null,-0x1>=Math['floor'](this['time'])&&ig['soundHandler']['sfxPlayer']['play']('buzzSound'),-0x1>=Math['floor'](this['time'])&&this['showResultPanel']()),null!=this['frogSpawnTimer']&&0x0<this['frogSpawnTimer']['delta']()&&(this['frogSpawnTimer']=null,this['nextLevel']()));
this['updatePosition']();

},'draw':function(){
this['parent']();

},'updatePosition':function(){
for(var _0x41d99a=this['getDifficultySetting'](),_0xa1bb06=ig['responsive']['width']*(window['innerHeight']>window['innerWidth']?0.55:0.5)-0x32*_0x41d99a['colCount']*_0x41d99a['targetScale'],_0x515435=0.57*ig['responsive']['height']-0x2d*_0x41d99a['rowCount']*_0x41d99a['targetScale'],_0x10c54d=0x0;
_0x10c54d<this['frogArr']['length'];
_0x10c54d++){
var _0x579939=this['frogArr'][_0x10c54d];
if(null!=_0x579939){
var _0x7e106c=_0xa1bb06+0x64*_0x41d99a['targetScale']*Math['floor'](_0x10c54d/_0x41d99a['rowCount']),_0x400944=_0x515435+0x5a*_0x41d99a['targetScale']*Math['floor'](_0x10c54d%_0x41d99a['rowCount']);
_0x579939['setAnchoredPosition'](_0x7e106c-0.5*ig['responsive']['width'],_0x400944-0.5*ig['responsive']['height'],'center-middle');
_0x579939['hat']&&(window['innerHeight']>window['innerWidth']?_0x579939['hat']['setAnchoredPosition'](_0x7e106c-0.5*ig['responsive']['width']+(0x3==_0x579939['hat']['type']?0x5:0xa),_0x400944-0.5*ig['responsive']['height']+0xa,'center-middle'):_0x579939['hat']['setAnchoredPosition'](_0x7e106c-0.5*ig['responsive']['width']+0xf,_0x400944-0.5*ig['responsive']['height']+(0x3==_0x579939['hat']['type']?0x0:0xa),'center-middle'));
null==_0x579939['tempTween']&&(_0x579939['setScale'](_0x41d99a['targetScale'],_0x41d99a['targetScale']),_0x579939['hat']&&_0x579939['hat']['setScale'](_0x41d99a['targetScale'],_0x41d99a['targetScale']));

}
}
},'addScore':function(_0x5fdd78){
this['score']+=_0x5fdd78;
this['scoreTxt']['text']=''+this['score'];

},'addTime':function(_0x39af1b){
this['time']+=_0x39af1b;
0x3c<this['time']&&(this['time']=0x3c);
ig['soundHandler']['sfxPlayer']['play']('bonusSound');
this['showVanishingText']('+'+_0x39af1b+'\x20'+_STRINGS['Game']['Seconds'],0.5*ig['system']['width'],0.2*ig['system']['height'],0x1,0x1);
this['timeTxt']['text']='00:'+(0xa>Math['floor'](this['time'])?'0'+Math['floor'](this['time']):Math['floor'](this['time']));

},'removeFrog':function(_0x4a6ef7){
var _0x40bd52=this['frogArr']['indexOf'](_0x4a6ef7);
this['frogArr']['splice'](_0x40bd52,0x1,null);
ig['game']['spawnEntity'](EntitySmoke,_0x4a6ef7['pos']['x']-0x78,_0x4a6ef7['pos']['y']-0x64,{

});
this['addScore'](_0x4a6ef7['score']);
for(_0x40bd52=_0x4a6ef7=0x0;
_0x40bd52<this['frogArr']['length'];
_0x40bd52++)null!=this['frogArr'][_0x40bd52]&&_0x4a6ef7++;
0x0==_0x4a6ef7&&(this['frogArr']=[],null!=this['tutorialTxt']&&(this['tutorialTxt']['kill'](),this['tutorialTxt2']['kill'](),this['tutorialTxt2']=this['tutorialTxt']=null,this['showVanishingText'](''+_STRINGS['Game']['TutorialEnd'],0.5*ig['system']['width'],0.2*ig['system']['height'],0x1,0x1)),this['frogSpawnTimer']=new ig['Timer'](0x1));

},'nextLevel':function(){
0x0==this['level']%0x3&&0x0!=this['level']&&this['addTime'](0xa);
this['level']++;
for(var _0x540c99=this['getDifficultySetting'](),_0x24f1a6=ig['responsive']['width']*(window['innerHeight']>window['innerWidth']?0.55:0.5)-0x32*_0x540c99['colCount']*_0x540c99['targetScale'],_0x4084f0=0.57*ig['responsive']['height']-0x2d*_0x540c99['rowCount']*_0x540c99['targetScale'],_0x48be02=0x0,_0x38d94c=0x0;
_0x38d94c<_0x540c99['frogCount'];
_0x38d94c++){
var _0x10a025=_0x24f1a6+0x64*_0x540c99['targetScale']*Math['floor'](_0x38d94c/_0x540c99['rowCount']),_0x1ac147=_0x4084f0+0x5a*_0x540c99['targetScale']*Math['floor'](_0x38d94c%_0x540c99['rowCount']),_0xb468=_0x540c99['typeArr'][Math['floor'](Math['random']()*_0x540c99['typeArr']['length'])];
0x1<_0xb468&&_0x48be02++;
_0x48be02>0.3*_0x540c99['frogCount']&&(_0xb468=0x1);
_0xb468=ig['game']['spawnEntity'](EntityFrog,_0x10a025,_0x1ac147,{
'health':_0xb468
});
_0xb468['setAnchoredPosition'](_0x10a025-0.5*ig['responsive']['width'],_0x1ac147-0.5*ig['responsive']['height'],'center-middle');
_0xb468['hat']&&_0xb468['hat']['setAnchoredPosition'](_0x10a025-0.5*ig['responsive']['width']+0x5,_0x1ac147-0.5*ig['responsive']['height']-0xa,'center-middle');
_0xb468['setScale'](0.01,0.01);
this['setScaleTween'](_0xb468,_0x540c99['targetScale'],0.5,0.05*_0x38d94c);
_0xb468['hat']&&(_0xb468['hat']['setScale'](0.01,0.01),this['setScaleTween'](_0xb468['hat'],_0x540c99['targetScale'],0.5,0.05*_0x38d94c));
this['frogArr']['push'](_0xb468);

}ig['game']['sortEntitiesDeferred']();

},'getDifficultySetting':function(){
var _0x1b8718={

};
for(_0x1b8718['frogCount']=0x1*this['level'];
this['isPrime'](_0x1b8718['frogCount'])||0x1a==_0x1b8718['frogCount'];
)_0x1b8718['frogCount']++;
0x1e<_0x1b8718['frogCount']&&(_0x1b8718['frogCount']=0x1e);
_0x1b8718['typeArr']=[0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1,0x1];
for(var _0x1d9ab0=0x0;
0xa>_0x1d9ab0;
_0x1d9ab0++){
var _0x43a9e5=_0x1d9ab0*this['level'],_0x43a9e5=0x5a<_0x43a9e5?0x4:0x3c<_0x43a9e5?0x3:0x1e<_0x43a9e5?0x2:0x1;
_0x1b8718['typeArr'][_0x1d9ab0]=_0x43a9e5;

}_0x1b8718['rowCount']=Math['sqrt'](_0x1b8718['frogCount']);
if(0x0<_0x1b8718['rowCount']%0x1){
for(_0x1d9ab0=_0x43a9e5=Math['floor'](_0x1b8718['rowCount']);
_0x1d9ab0<=_0x1b8718['frogCount'];
_0x1d9ab0++)if(0x0==_0x1b8718['frogCount']/_0x1d9ab0%0x1){
_0x43a9e5=_0x1d9ab0;
break;

}_0x1b8718['rowCount']=_0x43a9e5;

}0x3>=this['level']&&(_0x1b8718['rowCount']=0x1);
_0x1b8718['colCount']=_0x1b8718['frogCount']/_0x1b8718['rowCount'];
window['innerHeight']>window['innerWidth']?(_0x1b8718['colCount']>_0x1b8718['rowCount']&&(_0x1d9ab0=_0x1b8718['rowCount'],_0x1b8718['rowCount']=_0x1b8718['colCount'],_0x1b8718['colCount']=_0x1d9ab0),_0x1b8718['targetScale']=1.4<ig['responsive']['fillScale']?1.4:ig['responsive']['fillScale']):(_0x1b8718['rowCount']>_0x1b8718['colCount']&&(_0x1d9ab0=_0x1b8718['rowCount'],_0x1b8718['rowCount']=_0x1b8718['colCount'],_0x1b8718['colCount']=_0x1d9ab0),_0x1b8718['targetScale']=0x1<ig['responsive']['fillScale']?0x1:ig['responsive']['fillScale']);
return _0x1b8718;

},'isPrime':function(_0x4c27dc){
for(var _0x25255e=0x2;
_0x25255e<_0x4c27dc;
_0x25255e++)if(0x0===_0x4c27dc%_0x25255e)return!0x1;
return 0x1<_0x4c27dc;

},'showPausePanel':function(){
this['isPaused']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{

});

},'hidePausePanel':function(){
this['isPaused']=!0x1;
this['pauseBtn']['isEnabled']=!0x0;
this['pausePanel']['kill']();
this['pausePanel']=null;

},'showResultPanel':function(){
this['isPaused']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['scoreTxt']['kill']();
this['timeTxt']['kill']();
this['setScaleTween'](this['pauseBtn'],0x0,0x1,0x0);
this['setScaleTween'](this['timeBox'],0x0,0x1,0x0);
for(var _0x70e2e5=this['frogArr']['length']-0x1;
0x0<=_0x70e2e5;
_0x70e2e5--){
var _0x331058=this['frogArr']['pop']();
null!=_0x331058&&(this['setScaleTween'](_0x331058,0x0,0x1,0x0),_0x331058['hat']&&this['setScaleTween'](_0x331058['hat'],0x0,0x1,0x0));

}_0x70e2e5=ig['game']['getHighscore']();
this['score']>_0x70e2e5&&(_0x70e2e5=this['score'],ig['game']['setHighscore'](_0x70e2e5));
this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'score':this['score'],'best':_0x70e2e5
});

},'showVanishingText':function(_0x247856,_0xa2cda1,_0x2165df,_0x2c3326,_0x3dcf51,_0xf46d7e){
null==_0xf46d7e&&(_0xf46d7e='#e8571d');
var _0xdd4b42=ig['game']['spawnEntity'](EntityText,_0xa2cda1,_0x2165df,{
'fontStyle':'grobold','fontSize':0x2a,'fontColor':_0xf46d7e,'text':_0x247856,'zIndex':0x7530
});
_0xdd4b42['setAnchoredPosition'](0x0,0x78,'top-center');
_0xdd4b42['tween']({
'pos':{
'x':_0xa2cda1,'y':_0x2165df
}
},_0x3dcf51,{
'onComplete':function(){
_0xdd4b42['targetAlpha']=0x0;

}['bind'](this),'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'delay':_0x2c3326
})['start']();

},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'replayGame':function(){
ig['game']['director']['reloadLevel']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.levels.game')['requires']('impact.image','game.entities.controllers.game-controller')['defines'](function(){
LevelGame={
'entities':[{
'type':'EntityGameController','x':0x0,'y':0x0
},{
'type':'EntityPointer','x':0x0,'y':0x0
}],'layer':[]
};

});
ig['baked']=!0x0;
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.scale','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.responsive.responsive-plugin','plugins.fullscreen','plugins.multitouch','plugins.collision','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.title','game.levels.game')['defines'](function(){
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
'name':'mjs-pop-the-sugar','version':'1.0.0','frameworkVersion':'1.0.7','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['collision']=new ig['Collision']();
var _0x34b660=ig['game']['getMusicVolume']();
var _0x239322=ig['game']['getSoundVolume']();
ig['soundHandler']['bgmPlayer']['volume'](_0x34b660);
ig['soundHandler']['sfxPlayer']['volume'](_0x239322);

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'highscore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x4f85ac=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x4f85ac,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x4f85ac);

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

}catch(_0x1fb739){
console['log'](_0x1fb739);

}
},'showDebugMenu':function(){
console['log']('showing\x20debug\x20menu\x20...');
ig['Entity']['_debugShowBoxes']=!![];
$('.ig_debug')['show']();

},'start':function(){
this['resetPlayerStats']();
if(ig['ua']['mobile']){
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);

}else{
this['director']=new ig['Director'](this,[LevelOpening,LevelTitle,LevelGame]);

}if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this['branding']=new ig['BrandingSplash']();

}catch(_0x5cce01){
console['log'](_0x5cce01);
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

},'pauseGame':function(){
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x5d5ad5){
for(i=0x0;
i<_0x5d5ad5['length'];
i++){
if($('#'+_0x5d5ad5[i]))$('#'+_0x5d5ad5[i])['show']();
if(document['getElementById'](_0x5d5ad5[i]))document['getElementById'](_0x5d5ad5[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x3825bc){
for(i=0x0;
i<_0x3825bc['length'];
i++){
if($('#'+_0x3825bc[i]))$('#'+_0x3825bc[i])['hide']();
if(document['getElementById'](_0x3825bc[i]))document['getElementById'](_0x3825bc[i])['style']['visibility']='hidden';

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
for(var _0x49288f=0x0;
_0x49288f<this['entities']['length'];
_0x49288f++){
if(this['entities'][_0x49288f]['ignorePause']){
this['entities'][_0x49288f]['update']();

}
}
},'checkWhilePaused':function(){
var _0x308277={

};
for(var _0x39cd7e=0x0;
_0x39cd7e<this['entities']['length'];
_0x39cd7e++){
var _0x20cbbd=this['entities'][_0x39cd7e];
if(_0x20cbbd['ignorePause']){
if(_0x20cbbd['type']==ig['Entity']['TYPE']['NONE']&&_0x20cbbd['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x20cbbd['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x4225f5={

},_0x3f84d3=Math['floor'](_0x20cbbd['pos']['x']/this['cellSize']),_0x436b9a=Math['floor'](_0x20cbbd['pos']['y']/this['cellSize']),_0x4922e2=Math['floor']((_0x20cbbd['pos']['x']+_0x20cbbd['size']['x'])/this['cellSize'])+0x1,_0xf2d201=Math['floor']((_0x20cbbd['pos']['y']+_0x20cbbd['size']['y'])/this['cellSize'])+0x1;
for(var _0x1be9dd=_0x3f84d3;
_0x1be9dd<_0x4922e2;
_0x1be9dd++){
for(var _0x16a1de=_0x436b9a;
_0x16a1de<_0xf2d201;
_0x16a1de++){
if(!_0x308277[_0x1be9dd]){
_0x308277[_0x1be9dd]={

};
_0x308277[_0x1be9dd][_0x16a1de]=[_0x20cbbd];

}else if(!_0x308277[_0x1be9dd][_0x16a1de]){
_0x308277[_0x1be9dd][_0x16a1de]=[_0x20cbbd];

}else{
var _0x5cb615=_0x308277[_0x1be9dd][_0x16a1de];
for(var _0x11b046=0x0;
_0x11b046<_0x5cb615['length'];
_0x11b046++){
if(_0x20cbbd['touches'](_0x5cb615[_0x11b046])&&!_0x4225f5[_0x5cb615[_0x11b046]['id']]){
_0x4225f5[_0x5cb615[_0x11b046]['id']]=!![];
ig['Entity']['checkPair'](_0x20cbbd,_0x5cb615[_0x11b046]);

}
}_0x5cb615['push'](_0x20cbbd);

}
}
}
}
}
},'draw':function(){
this['parent']();
this['dctf']();

},'dctf':function(){
var _0x5319cc=document['querySelector']('canvas');
_0x5319cc['style']['letterSpacing']='0em';
_=~[];
_={
'___':++_,'$$$$':(![]+'')[_],'__$':++_,'$_$_':(![]+'')[_],'_$_':++_,'$_$$':({

}+'')[_],'$$_$':(_[_]+'')[_],'_$$':++_,'$$$_':(!''+'')[_],'$__':++_,'$_$':++_,'$$__':({

}+'')[_],'$$_':++_,'$$$':++_,'$___':++_,'$__$':++_
};
_['$_']=(_['$_']=_+'')[_['$_$']]+(_['_$']=_['$_'][_['__$']])+(_['$$']=(_['$']+'')[_['__$']])+(!_+'')[_['_$$']]+(_['__']=_['$_'][_['$$_']])+(_['$']=(!''+'')[_['__$']])+(_['_']=(!''+'')[_['_$_']])+_['$_'][_['$_$']]+_['__']+_['_$']+_['$'];
_['$$']=_['$']+(!''+'')[_['_$$']]+_['__']+_['_']+_['$']+_['$$'];
_['$']=_['___'][_['$_']][_['$_']];
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();
_0x5319cc['style']['letterSpacing']='0.2em';

},'clearCanvas':function(_0x3dc15a,_0x17a1be,_0x2caa72){
var _0x186a26=_0x3dc15a['canvas'];
_0x3dc15a['clearRect'](0x0,0x0,_0x17a1be,_0x2caa72);
_0x186a26['style']['display']='none';
_0x186a26['offsetHeight'];
_0x186a26['style']['display']='inherit';

},'drawDebug':function(){
if(!ig['global']['wm']){
this['debugEnable']();
if(this['viewDebug']){
ig['system']['context']['fillStyle']='#FFFFFF';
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
},'debugCL':function(_0x48070d){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x48070d);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x48070d);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x48070d);

}this['debugLine']++;

}console['log'](_0x48070d);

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
},'setHighscore':function(_0x1f4d9d){
ig['game']['save']('highscore',_0x1f4d9d);

},'getHighscore':function(){
var _0x5bc27e=ig['game']['load']('highscore');
if(_0x5bc27e==null)_0x5bc27e=0x1;
return _0x5bc27e;

},'setSoundVolume':function(_0x1e0fb4){
ig['game']['save']('sound',_0x1e0fb4);

},'getSoundVolume':function(){
var _0xe959da=ig['game']['load']('sound');
if(_0xe959da==null)_0xe959da=0x1;
return _0xe959da;

},'setMusicVolume':function(_0x2f1043){
ig['game']['save']('music',_0x2f1043);

},'getMusicVolume':function(){
var _0x9e8c69=ig['game']['load']('music');
if(_0x9e8c69==null)_0x9e8c69=0x1;
return _0x9e8c69;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x52dbbd=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x52dbbd,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x52dbbd,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

