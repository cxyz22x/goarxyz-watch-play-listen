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
'TutorialDesktop':'Click\x20on\x20the\x20virus','TutorialMobile':'Tap\x20on\x20the\x20virus','TutorialToPopIt':'to\x20pop\x20it!','TutorialEnd':'Good\x20job!','Seconds':'Seconds','Settings':'SETTINGS','Paused':'PAUSED','TimesUp':'TIME\x20IS\x20UP!','Score':'Score','Best':'Best'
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
var _0x48215b=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0xd2c5fb=_0x48215b['MobileAdInGamePreroll'],_0x338ade=_0xd2c5fb+_0x48215b['MobileAdInGamePreroll2'],_0x48215b=_0x338ade+_0x48215b['MobileAdInGamePreroll3'],_0x592543=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x592543);
_0x592543<=_0xd2c5fb?this['selectedOverlayName']='MobileAdInGamePreroll':_0x592543<=_0x338ade?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x592543<=_0x48215b&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0xda7927){
var _0xa66290=_0xda7927,_0x4d9fa8=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0xa66290+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0xa66290--;
0x0>_0xa66290&&(clearInterval(_0x4d9fa8),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x219c82=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x28ba33=_0x219c82['MobileAdInGameHeader'],_0x4054dd=_0x28ba33+_0x219c82['MobileAdInGameHeader2'],_0x219c82=_0x4054dd+_0x219c82['MobileAdInGameHeader3'],_0x401c2a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x401c2a);
_0x401c2a<=_0x28ba33?this['selectedOverlayName']='MobileAdInGameHeader':_0x401c2a<=_0x4054dd?this['selectedOverlayName']='MobileAdInGameHeader2':_0x401c2a<=_0x219c82&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x4784d8){
var _0x8b087=setInterval(function(){
_0x4784d8--;
0x0>_0x4784d8&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x8b087));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x495d7e=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0xe80d3d=_0x495d7e['MobileAdInGameFooter'],_0x52fae6=_0xe80d3d+_0x495d7e['MobileAdInGameFooter2'],_0x495d7e=_0x52fae6+_0x495d7e['MobileAdInGameFooter3'],_0x1b806d=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x1b806d);
_0x1b806d<=_0xe80d3d?this['selectedOverlayName']='MobileAdInGameFooter':_0x1b806d<=_0x52fae6?this['selectedOverlayName']='MobileAdInGameFooter2':_0x1b806d<=_0x495d7e&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x1a8dc3){
var _0x530ba8=setInterval(function(){
_0x1a8dc3--;
0x0>_0x1a8dc3&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x530ba8));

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
var _0x1e6914=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x32aeb6=_0x1e6914['MobileAdInGameEnd'],_0x27fd46=_0x32aeb6+_0x1e6914['MobileAdInGameEnd2'],_0x1e6914=_0x27fd46+_0x1e6914['MobileAdInGameEnd3'],_0x45b77b=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x45b77b);
_0x45b77b<=_0x32aeb6?this['selectedOverlayName']='MobileAdInGameEnd':_0x45b77b<=_0x27fd46?this['selectedOverlayName']='MobileAdInGameEnd2':_0x45b77b<=_0x1e6914&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x588a4e){
var _0x5ebd78=_0x588a4e,_0x3725a2=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x5ebd78+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x5ebd78--;
0x0>_0x5ebd78&&(clearInterval(_0x3725a2),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x24e835,_0x4825ae){
var _0xbd1200=function(){
var _0x1bb1ef=!![];
return function(_0x4597bf,_0x5971c8){
var _0x53e5ff=_0x1bb1ef?function(){
if(_0x5971c8){
var _0x2bc151=_0x5971c8['apply'](_0x4597bf,arguments);
_0x5971c8=null;
return _0x2bc151;

}
}:function(){

};
_0x1bb1ef=![];
return _0x53e5ff;

};

}();
var _0x2a4194=_0xbd1200(this,function(){
var _0x5f02da=function(){

};
var _0x3e86e6;
try{
var _0x458592=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x3e86e6=_0x458592();

}catch(_0x214cfd){
_0x3e86e6=window;

}if(!_0x3e86e6['console']){
_0x3e86e6['console']=function(_0x20a53e){
var _0x17f321={

};
_0x17f321['log']=_0x20a53e;
_0x17f321['warn']=_0x20a53e;
_0x17f321['debug']=_0x20a53e;
_0x17f321['info']=_0x20a53e;
_0x17f321['error']=_0x20a53e;
_0x17f321['exception']=_0x20a53e;
_0x17f321['table']=_0x20a53e;
_0x17f321['trace']=_0x20a53e;
return _0x17f321;

}(_0x5f02da);

}else{
_0x3e86e6['console']['log']=_0x5f02da;
_0x3e86e6['console']['warn']=_0x5f02da;
_0x3e86e6['console']['debug']=_0x5f02da;
_0x3e86e6['console']['info']=_0x5f02da;
_0x3e86e6['console']['error']=_0x5f02da;
_0x3e86e6['console']['exception']=_0x5f02da;
_0x3e86e6['console']['table']=_0x5f02da;
_0x3e86e6['console']['trace']=_0x5f02da;

}
});
_0x2a4194();
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x24e835['document']?_0x4825ae(_0x24e835,!0x0):function(_0x239a7f){
if(!_0x239a7f['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x4825ae(_0x239a7f);

}:_0x4825ae(_0x24e835);

}('undefined'!=typeof window?window:this,function(_0x5e79c5,_0x93ada4){
function _0x561a33(_0x58ed74,_0x36d2b0){
_0x36d2b0=_0x36d2b0||_0x244fd4;
var _0x4f0a64=_0x36d2b0['createElement']('script');
_0x4f0a64['text']=_0x58ed74;
_0x36d2b0['head']['appendChild'](_0x4f0a64)['parentNode']['removeChild'](_0x4f0a64);

}function _0x4df4cd(_0x5e0834){
var _0x3df637=!!_0x5e0834&&'length'in _0x5e0834&&_0x5e0834['length'],_0x52c427=_0xaaae7d['type'](_0x5e0834);
return'function'!==_0x52c427&&!_0xaaae7d['isWindow'](_0x5e0834)&&('array'===_0x52c427||0x0===_0x3df637||'number'==typeof _0x3df637&&0x0<_0x3df637&&_0x3df637-0x1 in _0x5e0834);

}function _0x3b4a99(_0x211930,_0x194f25){
return _0x211930['nodeName']&&_0x211930['nodeName']['toLowerCase']()===_0x194f25['toLowerCase']();

}function _0x2566d4(_0x5e83ef,_0x1005ce,_0x2b79b6){
return _0xaaae7d['isFunction'](_0x1005ce)?_0xaaae7d['grep'](_0x5e83ef,function(_0x169785,_0x56cbec){
return!!_0x1005ce['call'](_0x169785,_0x56cbec,_0x169785)!==_0x2b79b6;

}):_0x1005ce['nodeType']?_0xaaae7d['grep'](_0x5e83ef,function(_0xc06547){
return _0xc06547===_0x1005ce!==_0x2b79b6;

}):'string'!=typeof _0x1005ce?_0xaaae7d['grep'](_0x5e83ef,function(_0x537882){
return-0x1<_0x139ac0['call'](_0x1005ce,_0x537882)!==_0x2b79b6;

}):_0x54d075['test'](_0x1005ce)?_0xaaae7d['filter'](_0x1005ce,_0x5e83ef,_0x2b79b6):(_0x1005ce=_0xaaae7d['filter'](_0x1005ce,_0x5e83ef),_0xaaae7d['grep'](_0x5e83ef,function(_0x59be74){
return-0x1<_0x139ac0['call'](_0x1005ce,_0x59be74)!==_0x2b79b6&&0x1===_0x59be74['nodeType'];

}));

}function _0x43b86e(_0x3e8e2d,_0x13f68d){
for(;
(_0x3e8e2d=_0x3e8e2d[_0x13f68d])&&0x1!==_0x3e8e2d['nodeType'];
);
return _0x3e8e2d;

}function _0x3cffff(_0x2ab3f4){
return _0x2ab3f4;

}function _0x390ad9(_0x473b7b){
throw _0x473b7b;

}function _0x1d60e2(_0x20076c,_0xde1298,_0x55f90d,_0x4dbc92){
var _0x1d8094;
try{
_0x20076c&&_0xaaae7d['isFunction'](_0x1d8094=_0x20076c['promise'])?_0x1d8094['call'](_0x20076c)['done'](_0xde1298)['fail'](_0x55f90d):_0x20076c&&_0xaaae7d['isFunction'](_0x1d8094=_0x20076c['then'])?_0x1d8094['call'](_0x20076c,_0xde1298,_0x55f90d):_0xde1298['apply'](void 0x0,[_0x20076c]['slice'](_0x4dbc92));

}catch(_0xcf934e){
_0x55f90d['apply'](void 0x0,[_0xcf934e]);

}
}function _0xa72e55(){
_0x244fd4['removeEventListener']('DOMContentLoaded',_0xa72e55);
_0x5e79c5['removeEventListener']('load',_0xa72e55);
_0xaaae7d['ready']();

}function _0x165994(){
this['expando']=_0xaaae7d['expando']+_0x165994['uid']++;

}function _0x6f4e82(_0x202d18,_0x19f708,_0x58013a){
var _0x262115;
if(void 0x0===_0x58013a&&0x1===_0x202d18['nodeType'])if(_0x262115='data-'+_0x19f708['replace'](_0x271e9c,'-$&')['toLowerCase'](),_0x58013a=_0x202d18['getAttribute'](_0x262115),'string'==typeof _0x58013a){
try{
_0x58013a='true'===_0x58013a||'false'!==_0x58013a&&('null'===_0x58013a?null:_0x58013a===+_0x58013a+''?+_0x58013a:_0x11d5f['test'](_0x58013a)?JSON['parse'](_0x58013a):_0x58013a);

}catch(_0x328d7f){

}_0x4f8062['set'](_0x202d18,_0x19f708,_0x58013a);

}else _0x58013a=void 0x0;
return _0x58013a;

}function _0x131cdc(_0x53bfb6,_0x3bed6a,_0x4da380,_0x4d2c82){
var _0x1b778c,_0x4a5ef6=0x1,_0x3b376a=0x14,_0x54e82a=_0x4d2c82?function(){
return _0x4d2c82['cur']();

}:function(){
return _0xaaae7d['css'](_0x53bfb6,_0x3bed6a,'');

},_0x34ed8e=_0x54e82a(),_0x4fb7e5=_0x4da380&&_0x4da380[0x3]||(_0xaaae7d['cssNumber'][_0x3bed6a]?'':'px'),_0x5e4ad0=(_0xaaae7d['cssNumber'][_0x3bed6a]||'px'!==_0x4fb7e5&&+_0x34ed8e)&&_0x26a412['exec'](_0xaaae7d['css'](_0x53bfb6,_0x3bed6a));
if(_0x5e4ad0&&_0x5e4ad0[0x3]!==_0x4fb7e5){
_0x4fb7e5=_0x4fb7e5||_0x5e4ad0[0x3];
_0x4da380=_0x4da380||[];
_0x5e4ad0=+_0x34ed8e||0x1;
do _0x4a5ef6=_0x4a5ef6||'.5',_0x5e4ad0/=_0x4a5ef6,_0xaaae7d['style'](_0x53bfb6,_0x3bed6a,_0x5e4ad0+_0x4fb7e5);
while(_0x4a5ef6!==(_0x4a5ef6=_0x54e82a()/_0x34ed8e)&&0x1!==_0x4a5ef6&&--_0x3b376a);

}return _0x4da380&&(_0x5e4ad0=+_0x5e4ad0||+_0x34ed8e||0x0,_0x1b778c=_0x4da380[0x1]?_0x5e4ad0+(_0x4da380[0x1]+0x1)*_0x4da380[0x2]:+_0x4da380[0x2],_0x4d2c82&&(_0x4d2c82['unit']=_0x4fb7e5,_0x4d2c82['start']=_0x5e4ad0,_0x4d2c82['end']=_0x1b778c)),_0x1b778c;

}function _0x3ab017(_0x477be6,_0x55cecb){
for(var _0x5c7a63,_0xff849,_0x143d06=[],_0x11354b=0x0,_0x3c7af9=_0x477be6['length'];
_0x11354b<_0x3c7af9;
_0x11354b++)if(_0xff849=_0x477be6[_0x11354b],_0xff849['style'])if(_0x5c7a63=_0xff849['style']['display'],_0x55cecb){
if('none'===_0x5c7a63&&(_0x143d06[_0x11354b]=_0x5ee094['get'](_0xff849,'display')||null,_0x143d06[_0x11354b]||(_0xff849['style']['display']='')),''===_0xff849['style']['display']&&_0x10a949(_0xff849)){
_0x5c7a63=_0x143d06;
var _0x489084=_0x11354b,_0x299427,_0x1a127e=void 0x0;
_0x299427=_0xff849['ownerDocument'];
var _0x2fd5a0=_0xff849['nodeName'];
_0x299427=(_0xff849=_0x258c73[_0x2fd5a0])?_0xff849:(_0x1a127e=_0x299427['body']['appendChild'](_0x299427['createElement'](_0x2fd5a0)),_0xff849=_0xaaae7d['css'](_0x1a127e,'display'),_0x1a127e['parentNode']['removeChild'](_0x1a127e),'none'===_0xff849&&(_0xff849='block'),_0x258c73[_0x2fd5a0]=_0xff849,_0xff849);
_0x5c7a63[_0x489084]=_0x299427;

}
}else'none'!==_0x5c7a63&&(_0x143d06[_0x11354b]='none',_0x5ee094['set'](_0xff849,'display',_0x5c7a63));
for(_0x11354b=0x0;
_0x11354b<_0x3c7af9;
_0x11354b++)null!=_0x143d06[_0x11354b]&&(_0x477be6[_0x11354b]['style']['display']=_0x143d06[_0x11354b]);
return _0x477be6;

}function _0x17b41b(_0x29d297,_0x1d7152){
var _0x31626;
return _0x31626='undefined'!=typeof _0x29d297['getElementsByTagName']?_0x29d297['getElementsByTagName'](_0x1d7152||'*'):'undefined'!=typeof _0x29d297['querySelectorAll']?_0x29d297['querySelectorAll'](_0x1d7152||'*'):[],void 0x0===_0x1d7152||_0x1d7152&&_0x3b4a99(_0x29d297,_0x1d7152)?_0xaaae7d['merge']([_0x29d297],_0x31626):_0x31626;

}function _0x4ca7fc(_0x6ba03d,_0xa08f9d){
for(var _0x515262=0x0,_0x3f822e=_0x6ba03d['length'];
_0x515262<_0x3f822e;
_0x515262++)_0x5ee094['set'](_0x6ba03d[_0x515262],'globalEval',!_0xa08f9d||_0x5ee094['get'](_0xa08f9d[_0x515262],'globalEval'));

}function _0x17647b(_0x45abd3,_0x541d9e,_0x4e9bac,_0x222620,_0x3c63e1){
for(var _0x4ad97e,_0xc5d0f8,_0x2783a4,_0xc27f10,_0x575690=_0x541d9e['createDocumentFragment'](),_0x2722a8=[],_0x3e7932=0x0,_0x180d42=_0x45abd3['length'];
_0x3e7932<_0x180d42;
_0x3e7932++)if(_0x4ad97e=_0x45abd3[_0x3e7932],_0x4ad97e||0x0===_0x4ad97e)if('object'===_0xaaae7d['type'](_0x4ad97e))_0xaaae7d['merge'](_0x2722a8,_0x4ad97e['nodeType']?[_0x4ad97e]:_0x4ad97e);
else if(_0x5a973d['test'](_0x4ad97e)){
_0xc5d0f8=_0xc5d0f8||_0x575690['appendChild'](_0x541d9e['createElement']('div'));
_0x2783a4=(_0x1a1c89['exec'](_0x4ad97e)||['',''])[0x1]['toLowerCase']();
_0x2783a4=_0x4cbecf[_0x2783a4]||_0x4cbecf['_default'];
_0xc5d0f8['innerHTML']=_0x2783a4[0x1]+_0xaaae7d['htmlPrefilter'](_0x4ad97e)+_0x2783a4[0x2];
for(_0x2783a4=_0x2783a4[0x0];
_0x2783a4--;
)_0xc5d0f8=_0xc5d0f8['lastChild'];
_0xaaae7d['merge'](_0x2722a8,_0xc5d0f8['childNodes']);
_0xc5d0f8=_0x575690['firstChild'];
_0xc5d0f8['textContent']='';

}else _0x2722a8['push'](_0x541d9e['createTextNode'](_0x4ad97e));
_0x575690['textContent']='';
for(_0x3e7932=0x0;
_0x4ad97e=_0x2722a8[_0x3e7932++];
)if(_0x222620&&-0x1<_0xaaae7d['inArray'](_0x4ad97e,_0x222620))_0x3c63e1&&_0x3c63e1['push'](_0x4ad97e);
else if(_0xc27f10=_0xaaae7d['contains'](_0x4ad97e['ownerDocument'],_0x4ad97e),_0xc5d0f8=_0x17b41b(_0x575690['appendChild'](_0x4ad97e),'script'),_0xc27f10&&_0x4ca7fc(_0xc5d0f8),_0x4e9bac)for(_0x2783a4=0x0;
_0x4ad97e=_0xc5d0f8[_0x2783a4++];
)_0x240761['test'](_0x4ad97e['type']||'')&&_0x4e9bac['push'](_0x4ad97e);
return _0x575690;

}function _0x584a50(){
return!0x0;

}function _0x39158f(){
return!0x1;

}function _0x23e749(){
try{
return _0x244fd4['activeElement'];

}catch(_0x44a3fe){

}
}function _0x1a8aa1(_0x20111b,_0x163694,_0x4216d7,_0x2c2fcf,_0x44b4eb,_0x3f2705){
var _0x3ab972,_0x5d7fe9;
if('object'==typeof _0x163694){
'string'!=typeof _0x4216d7&&(_0x2c2fcf=_0x2c2fcf||_0x4216d7,_0x4216d7=void 0x0);
for(_0x5d7fe9 in _0x163694)_0x1a8aa1(_0x20111b,_0x5d7fe9,_0x4216d7,_0x2c2fcf,_0x163694[_0x5d7fe9],_0x3f2705);
return _0x20111b;

}if(null==_0x2c2fcf&&null==_0x44b4eb?(_0x44b4eb=_0x4216d7,_0x2c2fcf=_0x4216d7=void 0x0):null==_0x44b4eb&&('string'==typeof _0x4216d7?(_0x44b4eb=_0x2c2fcf,_0x2c2fcf=void 0x0):(_0x44b4eb=_0x2c2fcf,_0x2c2fcf=_0x4216d7,_0x4216d7=void 0x0)),!0x1===_0x44b4eb)_0x44b4eb=_0x39158f;
else if(!_0x44b4eb)return _0x20111b;
return 0x1===_0x3f2705&&(_0x3ab972=_0x44b4eb,_0x44b4eb=function(_0x43bf39){
return _0xaaae7d()['off'](_0x43bf39),_0x3ab972['apply'](this,arguments);

},_0x44b4eb['guid']=_0x3ab972['guid']||(_0x3ab972['guid']=_0xaaae7d['guid']++)),_0x20111b['each'](function(){
_0xaaae7d['event']['add'](this,_0x163694,_0x44b4eb,_0x2c2fcf,_0x4216d7);

});

}function _0x4be7f9(_0x46b517,_0x21648f){
return _0x3b4a99(_0x46b517,'table')&&_0x3b4a99(0xb!==_0x21648f['nodeType']?_0x21648f:_0x21648f['firstChild'],'tr')?_0xaaae7d('>tbody',_0x46b517)[0x0]||_0x46b517:_0x46b517;

}function _0x3ce8d1(_0x43f1f6){
return _0x43f1f6['type']=(null!==_0x43f1f6['getAttribute']('type'))+'/'+_0x43f1f6['type'],_0x43f1f6;

}function _0x5627c8(_0x5662a7){
var _0x44db17=_0x47cd23['exec'](_0x5662a7['type']);
return _0x44db17?_0x5662a7['type']=_0x44db17[0x1]:_0x5662a7['removeAttribute']('type'),_0x5662a7;

}function _0x9891ed(_0x5759e4,_0x49639a){
var _0x28b35e,_0x37d302,_0x3cd4a6,_0x477c92,_0x2d90a0,_0x2af6ad;
if(0x1===_0x49639a['nodeType']){
if(_0x5ee094['hasData'](_0x5759e4)&&(_0x28b35e=_0x5ee094['access'](_0x5759e4),_0x37d302=_0x5ee094['set'](_0x49639a,_0x28b35e),_0x2af6ad=_0x28b35e['events']))for(_0x3cd4a6 in(delete _0x37d302['handle'],_0x37d302['events']={

},_0x2af6ad)){
_0x28b35e=0x0;
for(_0x37d302=_0x2af6ad[_0x3cd4a6]['length'];
_0x28b35e<_0x37d302;
_0x28b35e++)_0xaaae7d['event']['add'](_0x49639a,_0x3cd4a6,_0x2af6ad[_0x3cd4a6][_0x28b35e]);

}_0x4f8062['hasData'](_0x5759e4)&&(_0x477c92=_0x4f8062['access'](_0x5759e4),_0x2d90a0=_0xaaae7d['extend']({

},_0x477c92),_0x4f8062['set'](_0x49639a,_0x2d90a0));

}
}function _0x1a52ed(_0x16c5b1,_0x232a6c,_0x51ef23,_0x3e4060){
_0x232a6c=_0x1e58c7['apply']([],_0x232a6c);
var _0x37b52a,_0x22bb81,_0x2a8270,_0x4d393e,_0x317c3c=0x0,_0x37cf8e=_0x16c5b1['length'],_0x3a3572=_0x37cf8e-0x1,_0x304186=_0x232a6c[0x0],_0x47c23d=_0xaaae7d['isFunction'](_0x304186);
if(_0x47c23d||0x1<_0x37cf8e&&'string'==typeof _0x304186&&!_0x2a3756['checkClone']&&_0x1d9c85['test'](_0x304186))return _0x16c5b1['each'](function(_0x31b7ab){
var _0x3a7083=_0x16c5b1['eq'](_0x31b7ab);
_0x47c23d&&(_0x232a6c[0x0]=_0x304186['call'](this,_0x31b7ab,_0x3a7083['html']()));
_0x1a52ed(_0x3a7083,_0x232a6c,_0x51ef23,_0x3e4060);

});
if(_0x37cf8e&&(_0x37b52a=_0x17647b(_0x232a6c,_0x16c5b1[0x0]['ownerDocument'],!0x1,_0x16c5b1,_0x3e4060),_0x22bb81=_0x37b52a['firstChild'],0x1===_0x37b52a['childNodes']['length']&&(_0x37b52a=_0x22bb81),_0x22bb81||_0x3e4060)){
_0x22bb81=_0xaaae7d['map'](_0x17b41b(_0x37b52a,'script'),_0x3ce8d1);
for(_0x2a8270=_0x22bb81['length'];
_0x317c3c<_0x37cf8e;
_0x317c3c++)_0x4d393e=_0x37b52a,_0x317c3c!==_0x3a3572&&(_0x4d393e=_0xaaae7d['clone'](_0x4d393e,!0x0,!0x0),_0x2a8270&&_0xaaae7d['merge'](_0x22bb81,_0x17b41b(_0x4d393e,'script'))),_0x51ef23['call'](_0x16c5b1[_0x317c3c],_0x4d393e,_0x317c3c);
if(_0x2a8270){
_0x37b52a=_0x22bb81[_0x22bb81['length']-0x1]['ownerDocument'];
_0xaaae7d['map'](_0x22bb81,_0x5627c8);
for(_0x317c3c=0x0;
_0x317c3c<_0x2a8270;
_0x317c3c++)_0x4d393e=_0x22bb81[_0x317c3c],_0x240761['test'](_0x4d393e['type']||'')&&!_0x5ee094['access'](_0x4d393e,'globalEval')&&_0xaaae7d['contains'](_0x37b52a,_0x4d393e)&&(_0x4d393e['src']?_0xaaae7d['_evalUrl']&&_0xaaae7d['_evalUrl'](_0x4d393e['src']):_0x561a33(_0x4d393e['textContent']['replace'](_0x2e63ae,''),_0x37b52a));

}
}return _0x16c5b1;

}function _0x126e11(_0x263aa1,_0x34fe24,_0x24172f){
for(var _0x1e5570=_0x34fe24?_0xaaae7d['filter'](_0x34fe24,_0x263aa1):_0x263aa1,_0x2c978b=0x0;
null!=(_0x34fe24=_0x1e5570[_0x2c978b]);
_0x2c978b++)_0x24172f||0x1!==_0x34fe24['nodeType']||_0xaaae7d['cleanData'](_0x17b41b(_0x34fe24)),_0x34fe24['parentNode']&&(_0x24172f&&_0xaaae7d['contains'](_0x34fe24['ownerDocument'],_0x34fe24)&&_0x4ca7fc(_0x17b41b(_0x34fe24,'script')),_0x34fe24['parentNode']['removeChild'](_0x34fe24));
return _0x263aa1;

}function _0x3ec3f1(_0x4f8135,_0x3e7165,_0x402236){
var _0x48bef6,_0x4a44ec,_0x564076,_0x3422b7,_0x46806e=_0x4f8135['style'];
return _0x402236=_0x402236||_0x51218c(_0x4f8135),_0x402236&&(_0x3422b7=_0x402236['getPropertyValue'](_0x3e7165)||_0x402236[_0x3e7165],''!==_0x3422b7||_0xaaae7d['contains'](_0x4f8135['ownerDocument'],_0x4f8135)||(_0x3422b7=_0xaaae7d['style'](_0x4f8135,_0x3e7165)),!_0x2a3756['pixelMarginRight']()&&_0x1f1ab5['test'](_0x3422b7)&&_0x590cb7['test'](_0x3e7165)&&(_0x48bef6=_0x46806e['width'],_0x4a44ec=_0x46806e['minWidth'],_0x564076=_0x46806e['maxWidth'],_0x46806e['minWidth']=_0x46806e['maxWidth']=_0x46806e['width']=_0x3422b7,_0x3422b7=_0x402236['width'],_0x46806e['width']=_0x48bef6,_0x46806e['minWidth']=_0x4a44ec,_0x46806e['maxWidth']=_0x564076)),void 0x0!==_0x3422b7?_0x3422b7+'':_0x3422b7;

}function _0x3b11a3(_0x1ce891,_0x3a42ed){
return{
'get':function(){
return _0x1ce891()?void delete this['get']:(this['get']=_0x3a42ed)['apply'](this,arguments);

}
};

}function _0x492849(_0x494f70){
var _0x145680=_0xaaae7d['cssProps'][_0x494f70];
if(!_0x145680){
var _0x145680=_0xaaae7d['cssProps'],_0x29a331;
_0x4a030e:if(_0x29a331=_0x494f70,!(_0x29a331 in _0x59db4e)){
for(var _0x162aac=_0x29a331[0x0]['toUpperCase']()+_0x29a331['slice'](0x1),_0x4e905d=_0x8bec60['length'];
_0x4e905d--;
)if(_0x29a331=_0x8bec60[_0x4e905d]+_0x162aac,_0x29a331 in _0x59db4e)break _0x4a030e;
_0x29a331=void 0x0;

}_0x145680=_0x145680[_0x494f70]=_0x29a331||_0x494f70;

}return _0x145680;

}function _0x3d3d65(_0x5c520f,_0x2dc6e8,_0x12a137){
return(_0x5c520f=_0x26a412['exec'](_0x2dc6e8))?Math['max'](0x0,_0x5c520f[0x2]-(_0x12a137||0x0))+(_0x5c520f[0x3]||'px'):_0x2dc6e8;

}function _0x22453c(_0x565a14,_0x572403,_0x1315f7,_0x1de133,_0x1737bd){
var _0x3289fa=0x0;
for(_0x572403=_0x1315f7===(_0x1de133?'border':'content')?0x4:'width'===_0x572403?0x1:0x0;
0x4>_0x572403;
_0x572403+=0x2)'margin'===_0x1315f7&&(_0x3289fa+=_0xaaae7d['css'](_0x565a14,_0x1315f7+_0x42a087[_0x572403],!0x0,_0x1737bd)),_0x1de133?('content'===_0x1315f7&&(_0x3289fa-=_0xaaae7d['css'](_0x565a14,'padding'+_0x42a087[_0x572403],!0x0,_0x1737bd)),'margin'!==_0x1315f7&&(_0x3289fa-=_0xaaae7d['css'](_0x565a14,'border'+_0x42a087[_0x572403]+'Width',!0x0,_0x1737bd))):(_0x3289fa+=_0xaaae7d['css'](_0x565a14,'padding'+_0x42a087[_0x572403],!0x0,_0x1737bd),'padding'!==_0x1315f7&&(_0x3289fa+=_0xaaae7d['css'](_0x565a14,'border'+_0x42a087[_0x572403]+'Width',!0x0,_0x1737bd)));
return _0x3289fa;

}function _0x1a0b72(_0x1656ad,_0x20e11b,_0x157530){
var _0x3af2c0,_0x23bc67=_0x51218c(_0x1656ad),_0xabfbea=_0x3ec3f1(_0x1656ad,_0x20e11b,_0x23bc67),_0x2e21f9='border-box'===_0xaaae7d['css'](_0x1656ad,'boxSizing',!0x1,_0x23bc67);
return _0x1f1ab5['test'](_0xabfbea)?_0xabfbea:(_0x3af2c0=_0x2e21f9&&(_0x2a3756['boxSizingReliable']()||_0xabfbea===_0x1656ad['style'][_0x20e11b]),'auto'===_0xabfbea&&(_0xabfbea=_0x1656ad['offset'+_0x20e11b[0x0]['toUpperCase']()+_0x20e11b['slice'](0x1)]),_0xabfbea=parseFloat(_0xabfbea)||0x0,_0xabfbea+_0x22453c(_0x1656ad,_0x20e11b,_0x157530||(_0x2e21f9?'border':'content'),_0x3af2c0,_0x23bc67)+'px');

}function _0x2134d3(_0x5824c8,_0xf5bdde,_0x1bc3c1,_0x798da5,_0x283fc1){
return new _0x2134d3['prototype']['init'](_0x5824c8,_0xf5bdde,_0x1bc3c1,_0x798da5,_0x283fc1);

}function _0x9bfcaa(){
_0x505149&&(!0x1===_0x244fd4['hidden']&&_0x5e79c5['requestAnimationFrame']?_0x5e79c5['requestAnimationFrame'](_0x9bfcaa):_0x5e79c5['setTimeout'](_0x9bfcaa,_0xaaae7d['fx']['interval']),_0xaaae7d['fx']['tick']());

}function _0x1319cb(){
return _0x5e79c5['setTimeout'](function(){
_0x1ef131=void 0x0;

}),_0x1ef131=_0xaaae7d['now']();

}function _0x2574ad(_0x1fc362,_0x3fc314){
var _0x1ebb86,_0x595ba6=0x0,_0x4cb9d9={
'height':_0x1fc362
};
for(_0x3fc314=_0x3fc314?0x1:0x0;
0x4>_0x595ba6;
_0x595ba6+=0x2-_0x3fc314)_0x1ebb86=_0x42a087[_0x595ba6],_0x4cb9d9['margin'+_0x1ebb86]=_0x4cb9d9['padding'+_0x1ebb86]=_0x1fc362;
return _0x3fc314&&(_0x4cb9d9['opacity']=_0x4cb9d9['width']=_0x1fc362),_0x4cb9d9;

}function _0x139206(_0x477a76,_0x4c54f4,_0x535fd7){
for(var _0x3e87c1,_0x4cbe20=(_0x42b91a['tweeners'][_0x4c54f4]||[])['concat'](_0x42b91a['tweeners']['*']),_0x4f7b37=0x0,_0xbe111f=_0x4cbe20['length'];
_0x4f7b37<_0xbe111f;
_0x4f7b37++)if(_0x3e87c1=_0x4cbe20[_0x4f7b37]['call'](_0x535fd7,_0x4c54f4,_0x477a76))return _0x3e87c1;

}function _0x42b91a(_0x4d0ea0,_0x9d43ca,_0x2b87c2){
var _0x2d03e1,_0x568ee7,_0x4da243=0x0,_0x34b3b7=_0x42b91a['prefilters']['length'],_0x45a5aa=_0xaaae7d['Deferred']()['always'](function(){
delete _0x2fddfa['elem'];

}),_0x2fddfa=function(){
if(_0x568ee7)return!0x1;
for(var _0x54455e=_0x1ef131||_0x1319cb(),_0x54455e=Math['max'](0x0,_0xe49a9f['startTime']+_0xe49a9f['duration']-_0x54455e),_0x1bf2f3=0x1-(_0x54455e/_0xe49a9f['duration']||0x0),_0x1ac4b3=0x0,_0x50a42e=_0xe49a9f['tweens']['length'];
_0x1ac4b3<_0x50a42e;
_0x1ac4b3++)_0xe49a9f['tweens'][_0x1ac4b3]['run'](_0x1bf2f3);
return _0x45a5aa['notifyWith'](_0x4d0ea0,[_0xe49a9f,_0x1bf2f3,_0x54455e]),0x1>_0x1bf2f3&&_0x50a42e?_0x54455e:(_0x50a42e||_0x45a5aa['notifyWith'](_0x4d0ea0,[_0xe49a9f,0x1,0x0]),_0x45a5aa['resolveWith'](_0x4d0ea0,[_0xe49a9f]),!0x1);

},_0xe49a9f=_0x45a5aa['promise']({
'elem':_0x4d0ea0,'props':_0xaaae7d['extend']({

},_0x9d43ca),'opts':_0xaaae7d['extend'](!0x0,{
'specialEasing':{

},'easing':_0xaaae7d['easing']['_default']
},_0x2b87c2),'originalProperties':_0x9d43ca,'originalOptions':_0x2b87c2,'startTime':_0x1ef131||_0x1319cb(),'duration':_0x2b87c2['duration'],'tweens':[],'createTween':function(_0x39d8bb,_0x357a7a){
var _0x1b5bf1=_0xaaae7d['Tween'](_0x4d0ea0,_0xe49a9f['opts'],_0x39d8bb,_0x357a7a,_0xe49a9f['opts']['specialEasing'][_0x39d8bb]||_0xe49a9f['opts']['easing']);
return _0xe49a9f['tweens']['push'](_0x1b5bf1),_0x1b5bf1;

},'stop':function(_0x114a51){
var _0x18d449=0x0,_0x328074=_0x114a51?_0xe49a9f['tweens']['length']:0x0;
if(_0x568ee7)return this;
for(_0x568ee7=!0x0;
_0x18d449<_0x328074;
_0x18d449++)_0xe49a9f['tweens'][_0x18d449]['run'](0x1);
return _0x114a51?(_0x45a5aa['notifyWith'](_0x4d0ea0,[_0xe49a9f,0x1,0x0]),_0x45a5aa['resolveWith'](_0x4d0ea0,[_0xe49a9f,_0x114a51])):_0x45a5aa['rejectWith'](_0x4d0ea0,[_0xe49a9f,_0x114a51]),this;

}
});
_0x9d43ca=_0xe49a9f['props'];
_0x2b87c2=_0xe49a9f['opts']['specialEasing'];
var _0x56ad6e,_0x15bd73,_0x4e4c23,_0x5ad10c;
for(_0x2d03e1 in _0x9d43ca)if(_0x56ad6e=_0xaaae7d['camelCase'](_0x2d03e1),_0x15bd73=_0x2b87c2[_0x56ad6e],_0x4e4c23=_0x9d43ca[_0x2d03e1],Array['isArray'](_0x4e4c23)&&(_0x15bd73=_0x4e4c23[0x1],_0x4e4c23=_0x9d43ca[_0x2d03e1]=_0x4e4c23[0x0]),_0x2d03e1!==_0x56ad6e&&(_0x9d43ca[_0x56ad6e]=_0x4e4c23,delete _0x9d43ca[_0x2d03e1]),_0x5ad10c=_0xaaae7d['cssHooks'][_0x56ad6e],_0x5ad10c&&'expand'in _0x5ad10c)for(_0x2d03e1 in(_0x4e4c23=_0x5ad10c['expand'](_0x4e4c23),delete _0x9d43ca[_0x56ad6e],_0x4e4c23))_0x2d03e1 in _0x9d43ca||(_0x9d43ca[_0x2d03e1]=_0x4e4c23[_0x2d03e1],_0x2b87c2[_0x2d03e1]=_0x15bd73);
else _0x2b87c2[_0x56ad6e]=_0x15bd73;
for(;
_0x4da243<_0x34b3b7;
_0x4da243++)if(_0x2d03e1=_0x42b91a['prefilters'][_0x4da243]['call'](_0xe49a9f,_0x4d0ea0,_0x9d43ca,_0xe49a9f['opts']))return _0xaaae7d['isFunction'](_0x2d03e1['stop'])&&(_0xaaae7d['_queueHooks'](_0xe49a9f['elem'],_0xe49a9f['opts']['queue'])['stop']=_0xaaae7d['proxy'](_0x2d03e1['stop'],_0x2d03e1)),_0x2d03e1;
return _0xaaae7d['map'](_0x9d43ca,_0x139206,_0xe49a9f),_0xaaae7d['isFunction'](_0xe49a9f['opts']['start'])&&_0xe49a9f['opts']['start']['call'](_0x4d0ea0,_0xe49a9f),_0xe49a9f['progress'](_0xe49a9f['opts']['progress'])['done'](_0xe49a9f['opts']['done'],_0xe49a9f['opts']['complete'])['fail'](_0xe49a9f['opts']['fail'])['always'](_0xe49a9f['opts']['always']),_0xaaae7d['fx']['timer'](_0xaaae7d['extend'](_0x2fddfa,{
'elem':_0x4d0ea0,'anim':_0xe49a9f,'queue':_0xe49a9f['opts']['queue']
})),_0xe49a9f;

}function _0x199230(_0x32b3bf){
return(_0x32b3bf['match'](_0x38b498)||[])['join']('\x20');

}function _0x474dfe(_0x1eeff2){
return _0x1eeff2['getAttribute']&&_0x1eeff2['getAttribute']('class')||'';

}function _0x131ed4(_0x4e0992,_0x1a93f0,_0xcbe532,_0x928ac9){
var _0x53ed03;
if(Array['isArray'](_0x1a93f0))_0xaaae7d['each'](_0x1a93f0,function(_0x1a8b88,_0x3d0ae6){
_0xcbe532||_0x212164['test'](_0x4e0992)?_0x928ac9(_0x4e0992,_0x3d0ae6):_0x131ed4(_0x4e0992+'['+('object'==typeof _0x3d0ae6&&null!=_0x3d0ae6?_0x1a8b88:'')+']',_0x3d0ae6,_0xcbe532,_0x928ac9);

});
else if(_0xcbe532||'object'!==_0xaaae7d['type'](_0x1a93f0))_0x928ac9(_0x4e0992,_0x1a93f0);
else for(_0x53ed03 in _0x1a93f0)_0x131ed4(_0x4e0992+'['+_0x53ed03+']',_0x1a93f0[_0x53ed03],_0xcbe532,_0x928ac9);

}function _0x57a009(_0x217c13){
return function(_0x546a3c,_0x40b467){
'string'!=typeof _0x546a3c&&(_0x40b467=_0x546a3c,_0x546a3c='*');
var _0xc5f17f,_0x3299e9=0x0,_0x44308b=_0x546a3c['toLowerCase']()['match'](_0x38b498)||[];
if(_0xaaae7d['isFunction'](_0x40b467))for(;
_0xc5f17f=_0x44308b[_0x3299e9++];
)'+'===_0xc5f17f[0x0]?(_0xc5f17f=_0xc5f17f['slice'](0x1)||'*',(_0x217c13[_0xc5f17f]=_0x217c13[_0xc5f17f]||[])['unshift'](_0x40b467)):(_0x217c13[_0xc5f17f]=_0x217c13[_0xc5f17f]||[])['push'](_0x40b467);

};

}function _0x3f7bcc(_0x4a9f9c,_0x7f0558,_0x3b00c0,_0x7a9ec4){
function _0x577315(_0x4327ba){
var _0x5e846f;
return _0x192ea1[_0x4327ba]=!0x0,_0xaaae7d['each'](_0x4a9f9c[_0x4327ba]||[],function(_0x1e3bd0,_0x1f0548){
var _0x6147f7=_0x1f0548(_0x7f0558,_0x3b00c0,_0x7a9ec4);
return'string'!=typeof _0x6147f7||_0x25ac6a||_0x192ea1[_0x6147f7]?_0x25ac6a?!(_0x5e846f=_0x6147f7):void 0x0:(_0x7f0558['dataTypes']['unshift'](_0x6147f7),_0x577315(_0x6147f7),!0x1);

}),_0x5e846f;

}var _0x192ea1={

},_0x25ac6a=_0x4a9f9c===_0x363502;
return _0x577315(_0x7f0558['dataTypes'][0x0])||!_0x192ea1['*']&&_0x577315('*');

}function _0x2ab961(_0x5753a2,_0x42ba33){
var _0x380863,_0x565f3a,_0x381508=_0xaaae7d['ajaxSettings']['flatOptions']||{

};
for(_0x380863 in _0x42ba33)void 0x0!==_0x42ba33[_0x380863]&&((_0x381508[_0x380863]?_0x5753a2:_0x565f3a||(_0x565f3a={

}))[_0x380863]=_0x42ba33[_0x380863]);
return _0x565f3a&&_0xaaae7d['extend'](!0x0,_0x5753a2,_0x565f3a),_0x5753a2;

}var _0x49a1fb=[],_0x244fd4=_0x5e79c5['document'],_0x3ad8ce=Object['getPrototypeOf'],_0x1aefa4=_0x49a1fb['slice'],_0x1e58c7=_0x49a1fb['concat'],_0x416976=_0x49a1fb['push'],_0x139ac0=_0x49a1fb['indexOf'],_0x2f44fe={

},_0x12d834=_0x2f44fe['toString'],_0x3e346d=_0x2f44fe['hasOwnProperty'],_0x2c07ea=_0x3e346d['toString'],_0x5b9f93=_0x2c07ea['call'](Object),_0x2a3756={

},_0xaaae7d=function(_0x33e2ff,_0x284aa6){
return new _0xaaae7d['fn']['init'](_0x33e2ff,_0x284aa6);

},_0x3483c9=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x4039c5=/^-ms-/,_0x4a92dd=/-([a-z])/g,_0x4f836e=function(_0x2d7b53,_0x5f5a34){
return _0x5f5a34['toUpperCase']();

};
_0xaaae7d['fn']=_0xaaae7d['prototype']={
'jquery':'3.2.1','constructor':_0xaaae7d,'length':0x0,'toArray':function(){
return _0x1aefa4['call'](this);

},'get':function(_0x374967){
return null==_0x374967?_0x1aefa4['call'](this):0x0>_0x374967?this[_0x374967+this['length']]:this[_0x374967];

},'pushStack':function(_0x1790f5){
_0x1790f5=_0xaaae7d['merge'](this['constructor'](),_0x1790f5);
return _0x1790f5['prevObject']=this,_0x1790f5;

},'each':function(_0x4e4b41){
return _0xaaae7d['each'](this,_0x4e4b41);

},'map':function(_0x560935){
return this['pushStack'](_0xaaae7d['map'](this,function(_0x3a1af2,_0x1ce73f){
return _0x560935['call'](_0x3a1af2,_0x1ce73f,_0x3a1af2);

}));

},'slice':function(){
return this['pushStack'](_0x1aefa4['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x4b83a0){
var _0x5bb6b9=this['length'];
_0x4b83a0=+_0x4b83a0+(0x0>_0x4b83a0?_0x5bb6b9:0x0);
return this['pushStack'](0x0<=_0x4b83a0&&_0x4b83a0<_0x5bb6b9?[this[_0x4b83a0]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x416976,'sort':_0x49a1fb['sort'],'splice':_0x49a1fb['splice']
};
_0xaaae7d['extend']=_0xaaae7d['fn']['extend']=function(){
var _0x4bad33,_0x236fcc,_0x53a291,_0x26461d,_0x5de3a1,_0x16e052,_0x12b763=arguments[0x0]||{

},_0x5061fd=0x1,_0x16232a=arguments['length'],_0x470013=!0x1;
'boolean'==typeof _0x12b763&&(_0x470013=_0x12b763,_0x12b763=arguments[_0x5061fd]||{

},_0x5061fd++);
'object'==typeof _0x12b763||_0xaaae7d['isFunction'](_0x12b763)||(_0x12b763={

});
for(_0x5061fd===_0x16232a&&(_0x12b763=this,_0x5061fd--);
_0x5061fd<_0x16232a;
_0x5061fd++)if(null!=(_0x4bad33=arguments[_0x5061fd]))for(_0x236fcc in _0x4bad33)_0x53a291=_0x12b763[_0x236fcc],_0x26461d=_0x4bad33[_0x236fcc],_0x12b763!==_0x26461d&&(_0x470013&&_0x26461d&&(_0xaaae7d['isPlainObject'](_0x26461d)||(_0x5de3a1=Array['isArray'](_0x26461d)))?(_0x5de3a1?(_0x5de3a1=!0x1,_0x16e052=_0x53a291&&Array['isArray'](_0x53a291)?_0x53a291:[]):_0x16e052=_0x53a291&&_0xaaae7d['isPlainObject'](_0x53a291)?_0x53a291:{

},_0x12b763[_0x236fcc]=_0xaaae7d['extend'](_0x470013,_0x16e052,_0x26461d)):void 0x0!==_0x26461d&&(_0x12b763[_0x236fcc]=_0x26461d));
return _0x12b763;

};
_0xaaae7d['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x1b0238){
throw Error(_0x1b0238);

},'noop':function(){

},'isFunction':function(_0x12a5c5){
return'function'===_0xaaae7d['type'](_0x12a5c5);

},'isWindow':function(_0x94868d){
return null!=_0x94868d&&_0x94868d===_0x94868d['window'];

},'isNumeric':function(_0x5263ce){
var _0x3f4f0f=_0xaaae7d['type'](_0x5263ce);
return('number'===_0x3f4f0f||'string'===_0x3f4f0f)&&!isNaN(_0x5263ce-parseFloat(_0x5263ce));

},'isPlainObject':function(_0x5bc884){
var _0x5b0c6a,_0x109c74;
return!(!_0x5bc884||'[object\x20Object]'!==_0x12d834['call'](_0x5bc884))&&(!(_0x5b0c6a=_0x3ad8ce(_0x5bc884))||(_0x109c74=_0x3e346d['call'](_0x5b0c6a,'constructor')&&_0x5b0c6a['constructor'],'function'==typeof _0x109c74&&_0x2c07ea['call'](_0x109c74)===_0x5b9f93));

},'isEmptyObject':function(_0x57d024){
for(var _0x35d0b0 in _0x57d024)return!0x1;
return!0x0;

},'type':function(_0x47fe73){
return null==_0x47fe73?_0x47fe73+'':'object'==typeof _0x47fe73||'function'==typeof _0x47fe73?_0x2f44fe[_0x12d834['call'](_0x47fe73)]||'object':typeof _0x47fe73;

},'globalEval':function(_0x217582){
_0x561a33(_0x217582);

},'camelCase':function(_0x2dc2e4){
return _0x2dc2e4['replace'](_0x4039c5,'ms-')['replace'](_0x4a92dd,_0x4f836e);

},'each':function(_0x35ee13,_0x102e61){
var _0x5d7152,_0x3e199f=0x0;
if(_0x4df4cd(_0x35ee13))for(_0x5d7152=_0x35ee13['length'];
_0x3e199f<_0x5d7152&&!0x1!==_0x102e61['call'](_0x35ee13[_0x3e199f],_0x3e199f,_0x35ee13[_0x3e199f]);
_0x3e199f++);
else for(_0x3e199f in _0x35ee13)if(!0x1===_0x102e61['call'](_0x35ee13[_0x3e199f],_0x3e199f,_0x35ee13[_0x3e199f]))break;
return _0x35ee13;

},'trim':function(_0x1902dd){
return null==_0x1902dd?'':(_0x1902dd+'')['replace'](_0x3483c9,'');

},'makeArray':function(_0x30695c,_0x33cf4e){
var _0x3c6d38=_0x33cf4e||[];
return null!=_0x30695c&&(_0x4df4cd(Object(_0x30695c))?_0xaaae7d['merge'](_0x3c6d38,'string'==typeof _0x30695c?[_0x30695c]:_0x30695c):_0x416976['call'](_0x3c6d38,_0x30695c)),_0x3c6d38;

},'inArray':function(_0x3bf25d,_0x39b2d4,_0x4982fe){
return null==_0x39b2d4?-0x1:_0x139ac0['call'](_0x39b2d4,_0x3bf25d,_0x4982fe);

},'merge':function(_0x121521,_0xba7b8){
for(var _0xc9843b=+_0xba7b8['length'],_0xb593d3=0x0,_0x30e9f1=_0x121521['length'];
_0xb593d3<_0xc9843b;
_0xb593d3++)_0x121521[_0x30e9f1++]=_0xba7b8[_0xb593d3];
return _0x121521['length']=_0x30e9f1,_0x121521;

},'grep':function(_0x1b88dd,_0x57f168,_0x33f28c){
for(var _0x342de3=[],_0x21d1b9=0x0,_0x35c767=_0x1b88dd['length'],_0x15359d=!_0x33f28c;
_0x21d1b9<_0x35c767;
_0x21d1b9++)_0x33f28c=!_0x57f168(_0x1b88dd[_0x21d1b9],_0x21d1b9),_0x33f28c!==_0x15359d&&_0x342de3['push'](_0x1b88dd[_0x21d1b9]);
return _0x342de3;

},'map':function(_0x4e71ce,_0x3dcd11,_0x461e21){
var _0x2cc748,_0x28de63,_0x30a8f4=0x0,_0x2561f3=[];
if(_0x4df4cd(_0x4e71ce))for(_0x2cc748=_0x4e71ce['length'];
_0x30a8f4<_0x2cc748;
_0x30a8f4++)_0x28de63=_0x3dcd11(_0x4e71ce[_0x30a8f4],_0x30a8f4,_0x461e21),null!=_0x28de63&&_0x2561f3['push'](_0x28de63);
else for(_0x30a8f4 in _0x4e71ce)_0x28de63=_0x3dcd11(_0x4e71ce[_0x30a8f4],_0x30a8f4,_0x461e21),null!=_0x28de63&&_0x2561f3['push'](_0x28de63);
return _0x1e58c7['apply']([],_0x2561f3);

},'guid':0x1,'proxy':function(_0x275f0f,_0x3c6e14){
var _0x46f99f,_0x49e4d1,_0x46193d;
if('string'==typeof _0x3c6e14&&(_0x46f99f=_0x275f0f[_0x3c6e14],_0x3c6e14=_0x275f0f,_0x275f0f=_0x46f99f),_0xaaae7d['isFunction'](_0x275f0f))return _0x49e4d1=_0x1aefa4['call'](arguments,0x2),_0x46193d=function(){
return _0x275f0f['apply'](_0x3c6e14||this,_0x49e4d1['concat'](_0x1aefa4['call'](arguments)));

},_0x46193d['guid']=_0x275f0f['guid']=_0x275f0f['guid']||_0xaaae7d['guid']++,_0x46193d;

},'now':Date['now'],'support':_0x2a3756
});
'function'==typeof Symbol&&(_0xaaae7d['fn'][Symbol['iterator']]=_0x49a1fb[Symbol['iterator']]);
_0xaaae7d['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0x526e36,_0x32aa6c){
_0x2f44fe['[object\x20'+_0x32aa6c+']']=_0x32aa6c['toLowerCase']();

});
var _0x192884,_0x4cb533=_0x5e79c5,_0x31acad=function(_0x17835e,_0xf17ef7,_0x357ba7,_0x31e9cc){
var _0x1aaf85,_0x2b322d,_0x1ff01f,_0x2c10ce,_0x2c52fb,_0x5e716b=_0xf17ef7&&_0xf17ef7['ownerDocument'],_0x78fce=_0xf17ef7?_0xf17ef7['nodeType']:0x9;
if(_0x357ba7=_0x357ba7||[],'string'!=typeof _0x17835e||!_0x17835e||0x1!==_0x78fce&&0x9!==_0x78fce&&0xb!==_0x78fce)return _0x357ba7;
if(!_0x31e9cc&&((_0xf17ef7?_0xf17ef7['ownerDocument']||_0xf17ef7:_0x1e3304)!==_0x13f719&&_0x310ff8(_0xf17ef7),_0xf17ef7=_0xf17ef7||_0x13f719,_0x578cbe)){
if(0xb!==_0x78fce&&(_0x2c10ce=_0x40a878['exec'](_0x17835e)))if(_0x1aaf85=_0x2c10ce[0x1])if(0x9===_0x78fce){
if(!(_0x2b322d=_0xf17ef7['getElementById'](_0x1aaf85)))return _0x357ba7;
if(_0x2b322d['id']===_0x1aaf85)return _0x357ba7['push'](_0x2b322d),_0x357ba7;

}else{
if(_0x5e716b&&(_0x2b322d=_0x5e716b['getElementById'](_0x1aaf85))&&_0x586df2(_0xf17ef7,_0x2b322d)&&_0x2b322d['id']===_0x1aaf85)return _0x357ba7['push'](_0x2b322d),_0x357ba7;

}else{
if(_0x2c10ce[0x2])return _0x178349['apply'](_0x357ba7,_0xf17ef7['getElementsByTagName'](_0x17835e)),_0x357ba7;
if((_0x1aaf85=_0x2c10ce[0x3])&&_0xf2a5b9['getElementsByClassName']&&_0xf17ef7['getElementsByClassName'])return _0x178349['apply'](_0x357ba7,_0xf17ef7['getElementsByClassName'](_0x1aaf85)),_0x357ba7;

}if(_0xf2a5b9['qsa']&&!_0x1313ee[_0x17835e+'\x20']&&(!_0x4ac611||!_0x4ac611['test'](_0x17835e))){
if(0x1!==_0x78fce)_0x5e716b=_0xf17ef7,_0x2c52fb=_0x17835e;
else if('object'!==_0xf17ef7['nodeName']['toLowerCase']()){
(_0x1ff01f=_0xf17ef7['getAttribute']('id'))?_0x1ff01f=_0x1ff01f['replace'](_0x4e4df0,_0x48977a):_0xf17ef7['setAttribute']('id',_0x1ff01f=_0x31b2a7);
_0x2b322d=_0x2dab1e(_0x17835e);
for(_0x1aaf85=_0x2b322d['length'];
_0x1aaf85--;
)_0x2b322d[_0x1aaf85]='#'+_0x1ff01f+'\x20'+_0x373ff5(_0x2b322d[_0x1aaf85]);
_0x2c52fb=_0x2b322d['join'](',');
_0x5e716b=_0x414631['test'](_0x17835e)&&_0x2a4a28(_0xf17ef7['parentNode'])||_0xf17ef7;

}if(_0x2c52fb)try{
return _0x178349['apply'](_0x357ba7,_0x5e716b['querySelectorAll'](_0x2c52fb)),_0x357ba7;

}catch(_0x157e41){

}finally{
_0x1ff01f===_0x31b2a7&&_0xf17ef7['removeAttribute']('id');

}
}
}return _0x1cec37(_0x17835e['replace'](_0x27f0dc,'$1'),_0xf17ef7,_0x357ba7,_0x31e9cc);

},_0x5b293b=function(){
function _0x39f192(_0x51a889,_0xb4a816){
return _0x57b823['push'](_0x51a889+'\x20')>_0x2870d9['cacheLength']&&delete _0x39f192[_0x57b823['shift']()],_0x39f192[_0x51a889+'\x20']=_0xb4a816;

}var _0x57b823=[];
return _0x39f192;

},_0x196fdc=function(_0x183f4c){
return _0x183f4c[_0x31b2a7]=!0x0,_0x183f4c;

},_0x147dbf=function(_0x235f1a){
var _0x46643b=_0x13f719['createElement']('fieldset');
try{
return!!_0x235f1a(_0x46643b);

}catch(_0x4eedf3){
return!0x1;

}finally{
_0x46643b['parentNode']&&_0x46643b['parentNode']['removeChild'](_0x46643b);

}
},_0x38439e=function(_0x52d7c5,_0x4e4515){
for(var _0x45d53f=_0x52d7c5['split']('|'),_0x30a34b=_0x45d53f['length'];
_0x30a34b--;
)_0x2870d9['attrHandle'][_0x45d53f[_0x30a34b]]=_0x4e4515;

},_0x47fb97=function(_0x56c0ef,_0x143b22){
var _0x3bf64b=_0x143b22&&_0x56c0ef,_0x57fc60=_0x3bf64b&&0x1===_0x56c0ef['nodeType']&&0x1===_0x143b22['nodeType']&&_0x56c0ef['sourceIndex']-_0x143b22['sourceIndex'];
if(_0x57fc60)return _0x57fc60;
if(_0x3bf64b)for(;
_0x3bf64b=_0x3bf64b['nextSibling'];
)if(_0x3bf64b===_0x143b22)return-0x1;
return _0x56c0ef?0x1:-0x1;

},_0x663737=function(_0x4543f0){
return function(_0x4bc710){
return'input'===_0x4bc710['nodeName']['toLowerCase']()&&_0x4bc710['type']===_0x4543f0;

};

},_0x171725=function(_0x4cce50){
return function(_0xcc00be){
var _0x3db372=_0xcc00be['nodeName']['toLowerCase']();
return('input'===_0x3db372||'button'===_0x3db372)&&_0xcc00be['type']===_0x4cce50;

};

},_0x52a928=function(_0x3ef65d){
return function(_0x15319f){
return'form'in _0x15319f?_0x15319f['parentNode']&&!0x1===_0x15319f['disabled']?'label'in _0x15319f?'label'in _0x15319f['parentNode']?_0x15319f['parentNode']['disabled']===_0x3ef65d:_0x15319f['disabled']===_0x3ef65d:_0x15319f['isDisabled']===_0x3ef65d||_0x15319f['isDisabled']!==!_0x3ef65d&&_0x527811(_0x15319f)===_0x3ef65d:_0x15319f['disabled']===_0x3ef65d:'label'in _0x15319f&&_0x15319f['disabled']===_0x3ef65d;

};

},_0x24c8e0=function(_0xb5d1ac){
return _0x196fdc(function(_0x4ec93b){
return _0x4ec93b=+_0x4ec93b,_0x196fdc(function(_0x4f3c3c,_0xe3c0ba){
for(var _0x25644f,_0x428855=_0xb5d1ac([],_0x4f3c3c['length'],_0x4ec93b),_0x189fab=_0x428855['length'];
_0x189fab--;
)_0x4f3c3c[_0x25644f=_0x428855[_0x189fab]]&&(_0x4f3c3c[_0x25644f]=!(_0xe3c0ba[_0x25644f]=_0x4f3c3c[_0x25644f]));

});

});

},_0x2a4a28=function(_0x34a2f7){
return _0x34a2f7&&'undefined'!=typeof _0x34a2f7['getElementsByTagName']&&_0x34a2f7;

},_0x5a178a=function(){

},_0x373ff5=function(_0x42a635){
for(var _0xc009e7=0x0,_0x502e73=_0x42a635['length'],_0x4570b6='';
_0xc009e7<_0x502e73;
_0xc009e7++)_0x4570b6+=_0x42a635[_0xc009e7]['value'];
return _0x4570b6;

},_0x3db7e4=function(_0x586896,_0x1019a0,_0x14a01d){
var _0x24e6f0=_0x1019a0['dir'],_0x3ecdfa=_0x1019a0['next'],_0x5d6b89=_0x3ecdfa||_0x24e6f0,_0x284d04=_0x14a01d&&'parentNode'===_0x5d6b89,_0x4be114=_0x4cf874++;
return _0x1019a0['first']?function(_0x32707e,_0x42d763,_0x218a71){
for(;
_0x32707e=_0x32707e[_0x24e6f0];
)if(0x1===_0x32707e['nodeType']||_0x284d04)return _0x586896(_0x32707e,_0x42d763,_0x218a71);
return!0x1;

}:function(_0xc817d5,_0x3194d7,_0xd6d9f){
var _0x521cf4,_0x783ac6,_0x2c51eb,_0x292f0b=[_0x49ca14,_0x4be114];
if(_0xd6d9f)for(;
_0xc817d5=_0xc817d5[_0x24e6f0];
){
if((0x1===_0xc817d5['nodeType']||_0x284d04)&&_0x586896(_0xc817d5,_0x3194d7,_0xd6d9f))return!0x0;

}else for(;
_0xc817d5=_0xc817d5[_0x24e6f0];
)if(0x1===_0xc817d5['nodeType']||_0x284d04)if(_0x2c51eb=_0xc817d5[_0x31b2a7]||(_0xc817d5[_0x31b2a7]={

}),_0x783ac6=_0x2c51eb[_0xc817d5['uniqueID']]||(_0x2c51eb[_0xc817d5['uniqueID']]={

}),_0x3ecdfa&&_0x3ecdfa===_0xc817d5['nodeName']['toLowerCase']())_0xc817d5=_0xc817d5[_0x24e6f0]||_0xc817d5;
else{
if((_0x521cf4=_0x783ac6[_0x5d6b89])&&_0x521cf4[0x0]===_0x49ca14&&_0x521cf4[0x1]===_0x4be114)return _0x292f0b[0x2]=_0x521cf4[0x2];
if(_0x783ac6[_0x5d6b89]=_0x292f0b,_0x292f0b[0x2]=_0x586896(_0xc817d5,_0x3194d7,_0xd6d9f))return!0x0;

}return!0x1;

};

},_0x1612d8=function(_0x12b4d0){
return 0x1<_0x12b4d0['length']?function(_0x22020a,_0x1e2dd0,_0x3dccc5){
for(var _0x5099d1=_0x12b4d0['length'];
_0x5099d1--;
)if(!_0x12b4d0[_0x5099d1](_0x22020a,_0x1e2dd0,_0x3dccc5))return!0x1;
return!0x0;

}:_0x12b4d0[0x0];

},_0x3242a2=function(_0x422f87,_0x554fc2,_0x5573ba,_0x5702db,_0x71c1fe){
for(var _0x562447,_0x1162bc=[],_0x3d2f66=0x0,_0x331b11=_0x422f87['length'],_0x43a04e=null!=_0x554fc2;
_0x3d2f66<_0x331b11;
_0x3d2f66++)(_0x562447=_0x422f87[_0x3d2f66])&&(_0x5573ba&&!_0x5573ba(_0x562447,_0x5702db,_0x71c1fe)||(_0x1162bc['push'](_0x562447),_0x43a04e&&_0x554fc2['push'](_0x3d2f66)));
return _0x1162bc;

},_0x28ddc7=function(_0x28ee19,_0x30858f,_0x59a355,_0xf7eab6,_0x331b24,_0x5c078f){
return _0xf7eab6&&!_0xf7eab6[_0x31b2a7]&&(_0xf7eab6=_0x28ddc7(_0xf7eab6)),_0x331b24&&!_0x331b24[_0x31b2a7]&&(_0x331b24=_0x28ddc7(_0x331b24,_0x5c078f)),_0x196fdc(function(_0x13abe9,_0x30646b,_0x52648c,_0x5a5f93){
var _0x2caaec,_0x5f1a2c,_0x239ff0=[],_0x4beedb=[],_0x5d97b5=_0x30646b['length'],_0x31f3f6;
if(!(_0x31f3f6=_0x13abe9)){
_0x31f3f6=_0x30858f||'*';
for(var _0x1dfe55=_0x52648c['nodeType']?[_0x52648c]:_0x52648c,_0x9fbc0f=[],_0x742e6e=0x0,_0x5048f6=_0x1dfe55['length'];
_0x742e6e<_0x5048f6;
_0x742e6e++)_0x31acad(_0x31f3f6,_0x1dfe55[_0x742e6e],_0x9fbc0f);
_0x31f3f6=_0x9fbc0f;

}_0x31f3f6=!_0x28ee19||!_0x13abe9&&_0x30858f?_0x31f3f6:_0x3242a2(_0x31f3f6,_0x239ff0,_0x28ee19,_0x52648c,_0x5a5f93);
_0x1dfe55=_0x59a355?_0x331b24||(_0x13abe9?_0x28ee19:_0x5d97b5||_0xf7eab6)?[]:_0x30646b:_0x31f3f6;
if(_0x59a355&&_0x59a355(_0x31f3f6,_0x1dfe55,_0x52648c,_0x5a5f93),_0xf7eab6){
_0x2caaec=_0x3242a2(_0x1dfe55,_0x4beedb);
_0xf7eab6(_0x2caaec,[],_0x52648c,_0x5a5f93);
for(_0x52648c=_0x2caaec['length'];
_0x52648c--;
)(_0x5f1a2c=_0x2caaec[_0x52648c])&&(_0x1dfe55[_0x4beedb[_0x52648c]]=!(_0x31f3f6[_0x4beedb[_0x52648c]]=_0x5f1a2c));

}if(_0x13abe9){
if(_0x331b24||_0x28ee19){
if(_0x331b24){
_0x2caaec=[];
for(_0x52648c=_0x1dfe55['length'];
_0x52648c--;
)(_0x5f1a2c=_0x1dfe55[_0x52648c])&&_0x2caaec['push'](_0x31f3f6[_0x52648c]=_0x5f1a2c);
_0x331b24(null,_0x1dfe55=[],_0x2caaec,_0x5a5f93);

}for(_0x52648c=_0x1dfe55['length'];
_0x52648c--;
)(_0x5f1a2c=_0x1dfe55[_0x52648c])&&-0x1<(_0x2caaec=_0x331b24?_0x3ae3df(_0x13abe9,_0x5f1a2c):_0x239ff0[_0x52648c])&&(_0x13abe9[_0x2caaec]=!(_0x30646b[_0x2caaec]=_0x5f1a2c));

}
}else _0x1dfe55=_0x3242a2(_0x1dfe55===_0x30646b?_0x1dfe55['splice'](_0x5d97b5,_0x1dfe55['length']):_0x1dfe55),_0x331b24?_0x331b24(null,_0x30646b,_0x1dfe55,_0x5a5f93):_0x178349['apply'](_0x30646b,_0x1dfe55);

});

},_0x55e2c2=function(_0x24a153){
var _0x4057e7,_0x4796ce,_0x319e26,_0x4ff7e5=_0x24a153['length'],_0x201a3d=_0x2870d9['relative'][_0x24a153[0x0]['type']];
_0x4796ce=_0x201a3d||_0x2870d9['relative']['\x20'];
for(var _0x16cb69=_0x201a3d?0x1:0x0,_0x5bf4ee=_0x3db7e4(function(_0xb6c255){
return _0xb6c255===_0x4057e7;

},_0x4796ce,!0x0),_0x19d707=_0x3db7e4(function(_0x10ae72){
return-0x1<_0x3ae3df(_0x4057e7,_0x10ae72);

},_0x4796ce,!0x0),_0x3e33cf=[function(_0x21629d,_0x236895,_0x3236d8){
_0x21629d=!_0x201a3d&&(_0x3236d8||_0x236895!==_0x4e6b41)||((_0x4057e7=_0x236895)['nodeType']?_0x5bf4ee(_0x21629d,_0x236895,_0x3236d8):_0x19d707(_0x21629d,_0x236895,_0x3236d8));
return _0x4057e7=null,_0x21629d;

}];
_0x16cb69<_0x4ff7e5;
_0x16cb69++)if(_0x4796ce=_0x2870d9['relative'][_0x24a153[_0x16cb69]['type']])_0x3e33cf=[_0x3db7e4(_0x1612d8(_0x3e33cf),_0x4796ce)];
else{
if(_0x4796ce=_0x2870d9['filter'][_0x24a153[_0x16cb69]['type']]['apply'](null,_0x24a153[_0x16cb69]['matches']),_0x4796ce[_0x31b2a7]){
for(_0x319e26=++_0x16cb69;
_0x319e26<_0x4ff7e5&&!_0x2870d9['relative'][_0x24a153[_0x319e26]['type']];
_0x319e26++);
return _0x28ddc7(0x1<_0x16cb69&&_0x1612d8(_0x3e33cf),0x1<_0x16cb69&&_0x373ff5(_0x24a153['slice'](0x0,_0x16cb69-0x1)['concat']({
'value':'\x20'===_0x24a153[_0x16cb69-0x2]['type']?'*':''
}))['replace'](_0x27f0dc,'$1'),_0x4796ce,_0x16cb69<_0x319e26&&_0x55e2c2(_0x24a153['slice'](_0x16cb69,_0x319e26)),_0x319e26<_0x4ff7e5&&_0x55e2c2(_0x24a153=_0x24a153['slice'](_0x319e26)),_0x319e26<_0x4ff7e5&&_0x373ff5(_0x24a153));

}_0x3e33cf['push'](_0x4796ce);

}return _0x1612d8(_0x3e33cf);

},_0x31f7c1,_0xf2a5b9,_0x2870d9,_0x1bb974,_0x586f78,_0x2dab1e,_0x2dde93,_0x1cec37,_0x4e6b41,_0x5303e9,_0x4f9d84,_0x310ff8,_0x13f719,_0x39e404,_0x578cbe,_0x4ac611,_0x3e3062,_0x100082,_0x586df2,_0x31b2a7='sizzle'+0x1*new Date(),_0x1e3304=_0x4cb533['document'],_0x49ca14=0x0,_0x4cf874=0x0,_0x5074f5=_0x5b293b(),_0xc7368f=_0x5b293b(),_0x1313ee=_0x5b293b(),_0x3c65ea=function(_0xadfec8,_0x1038b6){
return _0xadfec8===_0x1038b6&&(_0x4f9d84=!0x0),0x0;

},_0x55c4d9={

}['hasOwnProperty'],_0x190aa8=[],_0x7ca9dd=_0x190aa8['pop'],_0xc51f3a=_0x190aa8['push'],_0x178349=_0x190aa8['push'],_0x57ef3f=_0x190aa8['slice'],_0x3ae3df=function(_0x24c6f0,_0x109d2a){
for(var _0x5c2330=0x0,_0x3dc117=_0x24c6f0['length'];
_0x5c2330<_0x3dc117;
_0x5c2330++)if(_0x24c6f0[_0x5c2330]===_0x109d2a)return _0x5c2330;
return-0x1;

},_0x34f5df=/[\x20\t\r\n\f]+/g,_0x27f0dc=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x61d2fe=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x4f6631=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x4674bc=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x1aec0c=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x5e4244=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x203156={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x797f7=/^(?:input|select|textarea|button)$/i,_0x353805=/^h\d$/i,_0x5b7d49=/^[^{
]+\{
\s*\[native \w/,_0x40a878=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x414631=/[+~]/,_0x32f512=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x179af7=function(_0x3c7ef5,_0x5d104c,_0xb1a332){
_0x3c7ef5='0x'+_0x5d104c-0x10000;
return _0x3c7ef5!==_0x3c7ef5||_0xb1a332?_0x5d104c:0x0>_0x3c7ef5?String['fromCharCode'](_0x3c7ef5+0x10000):String['fromCharCode'](_0x3c7ef5>>0xa|0xd800,0x3ff&_0x3c7ef5|0xdc00);

},_0x4e4df0=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x48977a=function(_0x303d0c,_0x1ffdf7){
return _0x1ffdf7?' '===_0x303d0c?'�':_0x303d0c['slice'](0x0,-0x1)+'\x5c'+_0x303d0c['charCodeAt'](_0x303d0c['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x303d0c;

},_0x1d5031=function(){
_0x310ff8();

},_0x527811=_0x3db7e4(function(_0x1609ab){
return!0x0===_0x1609ab['disabled']&&('form'in _0x1609ab||'label'in _0x1609ab);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x178349['apply'](_0x190aa8=_0x57ef3f['call'](_0x1e3304['childNodes']),_0x1e3304['childNodes']),_0x190aa8[_0x1e3304['childNodes']['length']]['nodeType'];

}catch(_0xbe7014){
_0x178349={
'apply':_0x190aa8['length']?function(_0x5d7e27,_0x5c5845){
_0xc51f3a['apply'](_0x5d7e27,_0x57ef3f['call'](_0x5c5845));

}:function(_0x1397e1,_0x1dd482){
for(var _0x12007e=_0x1397e1['length'],_0x4d4752=0x0;
_0x1397e1[_0x12007e++]=_0x1dd482[_0x4d4752++];
);
_0x1397e1['length']=_0x12007e-0x1;

}
};

}_0xf2a5b9=_0x31acad['support']={

};
_0x586f78=_0x31acad['isXML']=function(_0xbdcc0f){
_0xbdcc0f=_0xbdcc0f&&(_0xbdcc0f['ownerDocument']||_0xbdcc0f)['documentElement'];
return!!_0xbdcc0f&&'HTML'!==_0xbdcc0f['nodeName'];

};
_0x310ff8=_0x31acad['setDocument']=function(_0x51260f){
var _0x100161,_0x5306a0;
_0x51260f=_0x51260f?_0x51260f['ownerDocument']||_0x51260f:_0x1e3304;
return _0x51260f!==_0x13f719&&0x9===_0x51260f['nodeType']&&_0x51260f['documentElement']?(_0x13f719=_0x51260f,_0x39e404=_0x13f719['documentElement'],_0x578cbe=!_0x586f78(_0x13f719),_0x1e3304!==_0x13f719&&(_0x5306a0=_0x13f719['defaultView'])&&_0x5306a0['top']!==_0x5306a0&&(_0x5306a0['addEventListener']?_0x5306a0['addEventListener']('unload',_0x1d5031,!0x1):_0x5306a0['attachEvent']&&_0x5306a0['attachEvent']('onunload',_0x1d5031)),_0xf2a5b9['attributes']=_0x147dbf(function(_0x432e3c){
return _0x432e3c['className']='i',!_0x432e3c['getAttribute']('className');

}),_0xf2a5b9['getElementsByTagName']=_0x147dbf(function(_0x3f435a){
return _0x3f435a['appendChild'](_0x13f719['createComment']('')),!_0x3f435a['getElementsByTagName']('*')['length'];

}),_0xf2a5b9['getElementsByClassName']=_0x5b7d49['test'](_0x13f719['getElementsByClassName']),_0xf2a5b9['getById']=_0x147dbf(function(_0xe68e2f){
return _0x39e404['appendChild'](_0xe68e2f)['id']=_0x31b2a7,!_0x13f719['getElementsByName']||!_0x13f719['getElementsByName'](_0x31b2a7)['length'];

}),_0xf2a5b9['getById']?(_0x2870d9['filter']['ID']=function(_0x51973d){
var _0x3c8a41=_0x51973d['replace'](_0x32f512,_0x179af7);
return function(_0x1435cf){
return _0x1435cf['getAttribute']('id')===_0x3c8a41;

};

},_0x2870d9['find']['ID']=function(_0x13a509,_0x1331d4){
if('undefined'!=typeof _0x1331d4['getElementById']&&_0x578cbe){
var _0x21c3b6=_0x1331d4['getElementById'](_0x13a509);
return _0x21c3b6?[_0x21c3b6]:[];

}
}):(_0x2870d9['filter']['ID']=function(_0x2c0528){
var _0x5d754f=_0x2c0528['replace'](_0x32f512,_0x179af7);
return function(_0x2b89ab){
return(_0x2b89ab='undefined'!=typeof _0x2b89ab['getAttributeNode']&&_0x2b89ab['getAttributeNode']('id'))&&_0x2b89ab['value']===_0x5d754f;

};

},_0x2870d9['find']['ID']=function(_0xccb8b6,_0xf01d06){
if('undefined'!=typeof _0xf01d06['getElementById']&&_0x578cbe){
var _0x589f6f,_0x23340b,_0x386af5,_0x3d9082=_0xf01d06['getElementById'](_0xccb8b6);
if(_0x3d9082){
if(_0x589f6f=_0x3d9082['getAttributeNode']('id'),_0x589f6f&&_0x589f6f['value']===_0xccb8b6)return[_0x3d9082];
_0x386af5=_0xf01d06['getElementsByName'](_0xccb8b6);
for(_0x23340b=0x0;
_0x3d9082=_0x386af5[_0x23340b++];
)if(_0x589f6f=_0x3d9082['getAttributeNode']('id'),_0x589f6f&&_0x589f6f['value']===_0xccb8b6)return[_0x3d9082];

}return[];

}
}),_0x2870d9['find']['TAG']=_0xf2a5b9['getElementsByTagName']?function(_0x5dc03e,_0x39735c){
return'undefined'!=typeof _0x39735c['getElementsByTagName']?_0x39735c['getElementsByTagName'](_0x5dc03e):_0xf2a5b9['qsa']?_0x39735c['querySelectorAll'](_0x5dc03e):void 0x0;

}:function(_0x1c4c16,_0x219e04){
var _0x2f3b09,_0x54d13a=[],_0x2ff434=0x0,_0x467501=_0x219e04['getElementsByTagName'](_0x1c4c16);
if('*'===_0x1c4c16){
for(;
_0x2f3b09=_0x467501[_0x2ff434++];
)0x1===_0x2f3b09['nodeType']&&_0x54d13a['push'](_0x2f3b09);
return _0x54d13a;

}return _0x467501;

},_0x2870d9['find']['CLASS']=_0xf2a5b9['getElementsByClassName']&&function(_0x57a23c,_0x298453){
if('undefined'!=typeof _0x298453['getElementsByClassName']&&_0x578cbe)return _0x298453['getElementsByClassName'](_0x57a23c);

},_0x3e3062=[],_0x4ac611=[],(_0xf2a5b9['qsa']=_0x5b7d49['test'](_0x13f719['querySelectorAll']))&&(_0x147dbf(function(_0x7b483e){
_0x39e404['appendChild'](_0x7b483e)['innerHTML']='<a\x20id=\x27'+_0x31b2a7+'\x27></a><select\x20id=\x27'+_0x31b2a7+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x7b483e['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x4ac611['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x7b483e['querySelectorAll']('[selected]')['length']||_0x4ac611['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x7b483e['querySelectorAll']('[id~='+_0x31b2a7+'-]')['length']||_0x4ac611['push']('~=');
_0x7b483e['querySelectorAll'](':checked')['length']||_0x4ac611['push'](':checked');
_0x7b483e['querySelectorAll']('a#'+_0x31b2a7+'+*')['length']||_0x4ac611['push']('.#.+[+~]');

}),_0x147dbf(function(_0x2ebf17){
_0x2ebf17['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x52bbeb=_0x13f719['createElement']('input');
_0x52bbeb['setAttribute']('type','hidden');
_0x2ebf17['appendChild'](_0x52bbeb)['setAttribute']('name','D');
_0x2ebf17['querySelectorAll']('[name=d]')['length']&&_0x4ac611['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0x2ebf17['querySelectorAll'](':enabled')['length']&&_0x4ac611['push'](':enabled',':disabled');
_0x39e404['appendChild'](_0x2ebf17)['disabled']=!0x0;
0x2!==_0x2ebf17['querySelectorAll'](':disabled')['length']&&_0x4ac611['push'](':enabled',':disabled');
_0x2ebf17['querySelectorAll']('*,:x');
_0x4ac611['push'](',.*:');

})),(_0xf2a5b9['matchesSelector']=_0x5b7d49['test'](_0x100082=_0x39e404['matches']||_0x39e404['webkitMatchesSelector']||_0x39e404['mozMatchesSelector']||_0x39e404['oMatchesSelector']||_0x39e404['msMatchesSelector']))&&_0x147dbf(function(_0x5c0bab){
_0xf2a5b9['disconnectedMatch']=_0x100082['call'](_0x5c0bab,'*');
_0x100082['call'](_0x5c0bab,'[s!=\x27\x27]:x');
_0x3e3062['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x4ac611=_0x4ac611['length']&&RegExp(_0x4ac611['join']('|')),_0x3e3062=_0x3e3062['length']&&RegExp(_0x3e3062['join']('|')),_0x100161=_0x5b7d49['test'](_0x39e404['compareDocumentPosition']),_0x586df2=_0x100161||_0x5b7d49['test'](_0x39e404['contains'])?function(_0x79ddc2,_0x2592c7){
var _0x2ef38c=0x9===_0x79ddc2['nodeType']?_0x79ddc2['documentElement']:_0x79ddc2,_0x3e770a=_0x2592c7&&_0x2592c7['parentNode'];
return _0x79ddc2===_0x3e770a||!(!_0x3e770a||0x1!==_0x3e770a['nodeType']||!(_0x2ef38c['contains']?_0x2ef38c['contains'](_0x3e770a):_0x79ddc2['compareDocumentPosition']&&0x10&_0x79ddc2['compareDocumentPosition'](_0x3e770a)));

}:function(_0x131841,_0x3003f6){
if(_0x3003f6)for(;
_0x3003f6=_0x3003f6['parentNode'];
)if(_0x3003f6===_0x131841)return!0x0;
return!0x1;

},_0x3c65ea=_0x100161?function(_0x4aaeee,_0x2c3d82){
if(_0x4aaeee===_0x2c3d82)return _0x4f9d84=!0x0,0x0;
var _0x9efd32=!_0x4aaeee['compareDocumentPosition']-!_0x2c3d82['compareDocumentPosition'];
return _0x9efd32?_0x9efd32:(_0x9efd32=(_0x4aaeee['ownerDocument']||_0x4aaeee)===(_0x2c3d82['ownerDocument']||_0x2c3d82)?_0x4aaeee['compareDocumentPosition'](_0x2c3d82):0x1,0x1&_0x9efd32||!_0xf2a5b9['sortDetached']&&_0x2c3d82['compareDocumentPosition'](_0x4aaeee)===_0x9efd32?_0x4aaeee===_0x13f719||_0x4aaeee['ownerDocument']===_0x1e3304&&_0x586df2(_0x1e3304,_0x4aaeee)?-0x1:_0x2c3d82===_0x13f719||_0x2c3d82['ownerDocument']===_0x1e3304&&_0x586df2(_0x1e3304,_0x2c3d82)?0x1:_0x5303e9?_0x3ae3df(_0x5303e9,_0x4aaeee)-_0x3ae3df(_0x5303e9,_0x2c3d82):0x0:0x4&_0x9efd32?-0x1:0x1);

}:function(_0x158937,_0x23f0e3){
if(_0x158937===_0x23f0e3)return _0x4f9d84=!0x0,0x0;
var _0x1bcfd1,_0x447cf3=0x0;
_0x1bcfd1=_0x158937['parentNode'];
var _0x226444=_0x23f0e3['parentNode'],_0x58923d=[_0x158937],_0x21ec12=[_0x23f0e3];
if(!_0x1bcfd1||!_0x226444)return _0x158937===_0x13f719?-0x1:_0x23f0e3===_0x13f719?0x1:_0x1bcfd1?-0x1:_0x226444?0x1:_0x5303e9?_0x3ae3df(_0x5303e9,_0x158937)-_0x3ae3df(_0x5303e9,_0x23f0e3):0x0;
if(_0x1bcfd1===_0x226444)return _0x47fb97(_0x158937,_0x23f0e3);
for(_0x1bcfd1=_0x158937;
_0x1bcfd1=_0x1bcfd1['parentNode'];
)_0x58923d['unshift'](_0x1bcfd1);
for(_0x1bcfd1=_0x23f0e3;
_0x1bcfd1=_0x1bcfd1['parentNode'];
)_0x21ec12['unshift'](_0x1bcfd1);
for(;
_0x58923d[_0x447cf3]===_0x21ec12[_0x447cf3];
)_0x447cf3++;
return _0x447cf3?_0x47fb97(_0x58923d[_0x447cf3],_0x21ec12[_0x447cf3]):_0x58923d[_0x447cf3]===_0x1e3304?-0x1:_0x21ec12[_0x447cf3]===_0x1e3304?0x1:0x0;

},_0x13f719):_0x13f719;

};
_0x31acad['matches']=function(_0x18b88a,_0xb5be58){
return _0x31acad(_0x18b88a,null,null,_0xb5be58);

};
_0x31acad['matchesSelector']=function(_0x12a480,_0x4818c6){
if((_0x12a480['ownerDocument']||_0x12a480)!==_0x13f719&&_0x310ff8(_0x12a480),_0x4818c6=_0x4818c6['replace'](_0x4674bc,'=\x27$1\x27]'),_0xf2a5b9['matchesSelector']&&_0x578cbe&&!_0x1313ee[_0x4818c6+'\x20']&&(!_0x3e3062||!_0x3e3062['test'](_0x4818c6))&&(!_0x4ac611||!_0x4ac611['test'](_0x4818c6)))try{
var _0x322bfb=_0x100082['call'](_0x12a480,_0x4818c6);
if(_0x322bfb||_0xf2a5b9['disconnectedMatch']||_0x12a480['document']&&0xb!==_0x12a480['document']['nodeType'])return _0x322bfb;

}catch(_0x153ea5){

}return 0x0<_0x31acad(_0x4818c6,_0x13f719,null,[_0x12a480])['length'];

};
_0x31acad['contains']=function(_0x510f34,_0x3554bf){
return(_0x510f34['ownerDocument']||_0x510f34)!==_0x13f719&&_0x310ff8(_0x510f34),_0x586df2(_0x510f34,_0x3554bf);

};
_0x31acad['attr']=function(_0x2c7a66,_0x3ec60f){
(_0x2c7a66['ownerDocument']||_0x2c7a66)!==_0x13f719&&_0x310ff8(_0x2c7a66);
var _0x314239=_0x2870d9['attrHandle'][_0x3ec60f['toLowerCase']()],_0x314239=_0x314239&&_0x55c4d9['call'](_0x2870d9['attrHandle'],_0x3ec60f['toLowerCase']())?_0x314239(_0x2c7a66,_0x3ec60f,!_0x578cbe):void 0x0;
return void 0x0!==_0x314239?_0x314239:_0xf2a5b9['attributes']||!_0x578cbe?_0x2c7a66['getAttribute'](_0x3ec60f):(_0x314239=_0x2c7a66['getAttributeNode'](_0x3ec60f))&&_0x314239['specified']?_0x314239['value']:null;

};
_0x31acad['escape']=function(_0x113cf9){
return(_0x113cf9+'')['replace'](_0x4e4df0,_0x48977a);

};
_0x31acad['error']=function(_0x5d7f27){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5d7f27);

};
_0x31acad['uniqueSort']=function(_0x540b80){
var _0x3c6410,_0x393ba6=[],_0x1d421b=0x0,_0x267a0a=0x0;
if(_0x4f9d84=!_0xf2a5b9['detectDuplicates'],_0x5303e9=!_0xf2a5b9['sortStable']&&_0x540b80['slice'](0x0),_0x540b80['sort'](_0x3c65ea),_0x4f9d84){
for(;
_0x3c6410=_0x540b80[_0x267a0a++];
)_0x3c6410===_0x540b80[_0x267a0a]&&(_0x1d421b=_0x393ba6['push'](_0x267a0a));
for(;
_0x1d421b--;
)_0x540b80['splice'](_0x393ba6[_0x1d421b],0x1);

}return _0x5303e9=null,_0x540b80;

};
_0x1bb974=_0x31acad['getText']=function(_0x2b60ba){
var _0x171dde,_0x3ebe31='',_0x309156=0x0;
if(_0x171dde=_0x2b60ba['nodeType'])if(0x1===_0x171dde||0x9===_0x171dde||0xb===_0x171dde){
if('string'==typeof _0x2b60ba['textContent'])return _0x2b60ba['textContent'];
for(_0x2b60ba=_0x2b60ba['firstChild'];
_0x2b60ba;
_0x2b60ba=_0x2b60ba['nextSibling'])_0x3ebe31+=_0x1bb974(_0x2b60ba);

}else{
if(0x3===_0x171dde||0x4===_0x171dde)return _0x2b60ba['nodeValue'];

}else for(;
_0x171dde=_0x2b60ba[_0x309156++];
)_0x3ebe31+=_0x1bb974(_0x171dde);
return _0x3ebe31;

};
_0x2870d9=_0x31acad['selectors']={
'cacheLength':0x32,'createPseudo':_0x196fdc,'match':_0x203156,'attrHandle':{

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
'ATTR':function(_0x4b07d2){
return _0x4b07d2[0x1]=_0x4b07d2[0x1]['replace'](_0x32f512,_0x179af7),_0x4b07d2[0x3]=(_0x4b07d2[0x3]||_0x4b07d2[0x4]||_0x4b07d2[0x5]||'')['replace'](_0x32f512,_0x179af7),'~='===_0x4b07d2[0x2]&&(_0x4b07d2[0x3]='\x20'+_0x4b07d2[0x3]+'\x20'),_0x4b07d2['slice'](0x0,0x4);

},'CHILD':function(_0x2ecafa){
return _0x2ecafa[0x1]=_0x2ecafa[0x1]['toLowerCase'](),'nth'===_0x2ecafa[0x1]['slice'](0x0,0x3)?(_0x2ecafa[0x3]||_0x31acad['error'](_0x2ecafa[0x0]),_0x2ecafa[0x4]=+(_0x2ecafa[0x4]?_0x2ecafa[0x5]+(_0x2ecafa[0x6]||0x1):0x2*('even'===_0x2ecafa[0x3]||'odd'===_0x2ecafa[0x3])),_0x2ecafa[0x5]=+(_0x2ecafa[0x7]+_0x2ecafa[0x8]||'odd'===_0x2ecafa[0x3])):_0x2ecafa[0x3]&&_0x31acad['error'](_0x2ecafa[0x0]),_0x2ecafa;

},'PSEUDO':function(_0x350953){
var _0x38d07d,_0x19543d=!_0x350953[0x6]&&_0x350953[0x2];
return _0x203156['CHILD']['test'](_0x350953[0x0])?null:(_0x350953[0x3]?_0x350953[0x2]=_0x350953[0x4]||_0x350953[0x5]||'':_0x19543d&&_0x1aec0c['test'](_0x19543d)&&(_0x38d07d=_0x2dab1e(_0x19543d,!0x0))&&(_0x38d07d=_0x19543d['indexOf'](')',_0x19543d['length']-_0x38d07d)-_0x19543d['length'])&&(_0x350953[0x0]=_0x350953[0x0]['slice'](0x0,_0x38d07d),_0x350953[0x2]=_0x19543d['slice'](0x0,_0x38d07d)),_0x350953['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x1b6f68){
var _0x2d779a=_0x1b6f68['replace'](_0x32f512,_0x179af7)['toLowerCase']();
return'*'===_0x1b6f68?function(){
return!0x0;

}:function(_0x163275){
return _0x163275['nodeName']&&_0x163275['nodeName']['toLowerCase']()===_0x2d779a;

};

},'CLASS':function(_0xc3e8a3){
var _0x276138=_0x5074f5[_0xc3e8a3+'\x20'];
return _0x276138||(_0x276138=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0xc3e8a3+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x5074f5(_0xc3e8a3,function(_0xc34972){
return _0x276138['test']('string'==typeof _0xc34972['className']&&_0xc34972['className']||'undefined'!=typeof _0xc34972['getAttribute']&&_0xc34972['getAttribute']('class')||'');

});

},'ATTR':function(_0x42bdfa,_0x27e61b,_0x58bdac){
return function(_0x2b8aa0){
_0x2b8aa0=_0x31acad['attr'](_0x2b8aa0,_0x42bdfa);
return null==_0x2b8aa0?'!='===_0x27e61b:!_0x27e61b||(_0x2b8aa0+='','='===_0x27e61b?_0x2b8aa0===_0x58bdac:'!='===_0x27e61b?_0x2b8aa0!==_0x58bdac:'^='===_0x27e61b?_0x58bdac&&0x0===_0x2b8aa0['indexOf'](_0x58bdac):'*='===_0x27e61b?_0x58bdac&&-0x1<_0x2b8aa0['indexOf'](_0x58bdac):'$='===_0x27e61b?_0x58bdac&&_0x2b8aa0['slice'](-_0x58bdac['length'])===_0x58bdac:'~='===_0x27e61b?-0x1<('\x20'+_0x2b8aa0['replace'](_0x34f5df,'\x20')+'\x20')['indexOf'](_0x58bdac):'|='===_0x27e61b&&(_0x2b8aa0===_0x58bdac||_0x2b8aa0['slice'](0x0,_0x58bdac['length']+0x1)===_0x58bdac+'-'));

};

},'CHILD':function(_0x31709a,_0x303faa,_0x232231,_0x24d4fb,_0x56db28){
var _0x40de7a='nth'!==_0x31709a['slice'](0x0,0x3),_0x400655='last'!==_0x31709a['slice'](-0x4),_0x2dcf16='of-type'===_0x303faa;
return 0x1===_0x24d4fb&&0x0===_0x56db28?function(_0x42361e){
return!!_0x42361e['parentNode'];

}:function(_0x3cbd33,_0x1ca3d3,_0x43ab75){
var _0x8ed5d4,_0x3d4cae,_0x3ca433,_0x1a7ba2,_0x18a8b6,_0x3b35ba;
_0x1ca3d3=_0x40de7a!==_0x400655?'nextSibling':'previousSibling';
var _0x245f64=_0x3cbd33['parentNode'],_0x5d24b3=_0x2dcf16&&_0x3cbd33['nodeName']['toLowerCase']();
_0x43ab75=!_0x43ab75&&!_0x2dcf16;
var _0x3d81c1=!0x1;
if(_0x245f64){
if(_0x40de7a){
for(;
_0x1ca3d3;
){
for(_0x1a7ba2=_0x3cbd33;
_0x1a7ba2=_0x1a7ba2[_0x1ca3d3];
)if(_0x2dcf16?_0x1a7ba2['nodeName']['toLowerCase']()===_0x5d24b3:0x1===_0x1a7ba2['nodeType'])return!0x1;
_0x3b35ba=_0x1ca3d3='only'===_0x31709a&&!_0x3b35ba&&'nextSibling';

}return!0x0;

}if(_0x3b35ba=[_0x400655?_0x245f64['firstChild']:_0x245f64['lastChild']],_0x400655&&_0x43ab75){
_0x1a7ba2=_0x245f64;
_0x3ca433=_0x1a7ba2[_0x31b2a7]||(_0x1a7ba2[_0x31b2a7]={

});
_0x3d4cae=_0x3ca433[_0x1a7ba2['uniqueID']]||(_0x3ca433[_0x1a7ba2['uniqueID']]={

});
_0x8ed5d4=_0x3d4cae[_0x31709a]||[];
_0x3d81c1=(_0x18a8b6=_0x8ed5d4[0x0]===_0x49ca14&&_0x8ed5d4[0x1])&&_0x8ed5d4[0x2];
for(_0x1a7ba2=_0x18a8b6&&_0x245f64['childNodes'][_0x18a8b6];
_0x1a7ba2=++_0x18a8b6&&_0x1a7ba2&&_0x1a7ba2[_0x1ca3d3]||(_0x3d81c1=_0x18a8b6=0x0)||_0x3b35ba['pop']();
)if(0x1===_0x1a7ba2['nodeType']&&++_0x3d81c1&&_0x1a7ba2===_0x3cbd33){
_0x3d4cae[_0x31709a]=[_0x49ca14,_0x18a8b6,_0x3d81c1];
break;

}
}else if(_0x43ab75&&(_0x1a7ba2=_0x3cbd33,_0x3ca433=_0x1a7ba2[_0x31b2a7]||(_0x1a7ba2[_0x31b2a7]={

}),_0x3d4cae=_0x3ca433[_0x1a7ba2['uniqueID']]||(_0x3ca433[_0x1a7ba2['uniqueID']]={

}),_0x8ed5d4=_0x3d4cae[_0x31709a]||[],_0x18a8b6=_0x8ed5d4[0x0]===_0x49ca14&&_0x8ed5d4[0x1],_0x3d81c1=_0x18a8b6),!0x1===_0x3d81c1)for(;
(_0x1a7ba2=++_0x18a8b6&&_0x1a7ba2&&_0x1a7ba2[_0x1ca3d3]||(_0x3d81c1=_0x18a8b6=0x0)||_0x3b35ba['pop']())&&(!(_0x2dcf16?_0x1a7ba2['nodeName']['toLowerCase']()===_0x5d24b3:0x1===_0x1a7ba2['nodeType'])||!++_0x3d81c1||!(_0x43ab75&&(_0x3ca433=_0x1a7ba2[_0x31b2a7]||(_0x1a7ba2[_0x31b2a7]={

}),_0x3d4cae=_0x3ca433[_0x1a7ba2['uniqueID']]||(_0x3ca433[_0x1a7ba2['uniqueID']]={

}),_0x3d4cae[_0x31709a]=[_0x49ca14,_0x3d81c1]),_0x1a7ba2===_0x3cbd33));
);
return _0x3d81c1-=_0x56db28,_0x3d81c1===_0x24d4fb||0x0===_0x3d81c1%_0x24d4fb&&0x0<=_0x3d81c1/_0x24d4fb;

}
};

},'PSEUDO':function(_0x16f62b,_0x21b5af){
var _0x45011a,_0x4adda4=_0x2870d9['pseudos'][_0x16f62b]||_0x2870d9['setFilters'][_0x16f62b['toLowerCase']()]||_0x31acad['error']('unsupported\x20pseudo:\x20'+_0x16f62b);
return _0x4adda4[_0x31b2a7]?_0x4adda4(_0x21b5af):0x1<_0x4adda4['length']?(_0x45011a=[_0x16f62b,_0x16f62b,'',_0x21b5af],_0x2870d9['setFilters']['hasOwnProperty'](_0x16f62b['toLowerCase']())?_0x196fdc(function(_0x584d5e,_0x4b6940){
for(var _0x3a4da4,_0x55947e=_0x4adda4(_0x584d5e,_0x21b5af),_0x200d4b=_0x55947e['length'];
_0x200d4b--;
)_0x3a4da4=_0x3ae3df(_0x584d5e,_0x55947e[_0x200d4b]),_0x584d5e[_0x3a4da4]=!(_0x4b6940[_0x3a4da4]=_0x55947e[_0x200d4b]);

}):function(_0x4c7259){
return _0x4adda4(_0x4c7259,0x0,_0x45011a);

}):_0x4adda4;

}
},'pseudos':{
'not':_0x196fdc(function(_0x4048d0){
var _0x23491c=[],_0x4b7437=[],_0x3f7b71=_0x2dde93(_0x4048d0['replace'](_0x27f0dc,'$1'));
return _0x3f7b71[_0x31b2a7]?_0x196fdc(function(_0x3ba217,_0x15f1c3,_0x15d2e7,_0x55354a){
var _0x5e3a7b;
_0x15d2e7=_0x3f7b71(_0x3ba217,null,_0x55354a,[]);
for(_0x55354a=_0x3ba217['length'];
_0x55354a--;
)(_0x5e3a7b=_0x15d2e7[_0x55354a])&&(_0x3ba217[_0x55354a]=!(_0x15f1c3[_0x55354a]=_0x5e3a7b));

}):function(_0x466c02,_0x4fa6e8,_0x200534){
return _0x23491c[0x0]=_0x466c02,_0x3f7b71(_0x23491c,null,_0x200534,_0x4b7437),_0x23491c[0x0]=null,!_0x4b7437['pop']();

};

}),'has':_0x196fdc(function(_0x1278cb){
return function(_0x529dd5){
return 0x0<_0x31acad(_0x1278cb,_0x529dd5)['length'];

};

}),'contains':_0x196fdc(function(_0x2299c5){
return _0x2299c5=_0x2299c5['replace'](_0x32f512,_0x179af7),function(_0x30c884){
return-0x1<(_0x30c884['textContent']||_0x30c884['innerText']||_0x1bb974(_0x30c884))['indexOf'](_0x2299c5);

};

}),'lang':_0x196fdc(function(_0x4c1a41){
return _0x5e4244['test'](_0x4c1a41||'')||_0x31acad['error']('unsupported\x20lang:\x20'+_0x4c1a41),_0x4c1a41=_0x4c1a41['replace'](_0x32f512,_0x179af7)['toLowerCase'](),function(_0x2cd304){
var _0x3c84db;
do if(_0x3c84db=_0x578cbe?_0x2cd304['lang']:_0x2cd304['getAttribute']('xml:lang')||_0x2cd304['getAttribute']('lang'))return _0x3c84db=_0x3c84db['toLowerCase'](),_0x3c84db===_0x4c1a41||0x0===_0x3c84db['indexOf'](_0x4c1a41+'-');
while((_0x2cd304=_0x2cd304['parentNode'])&&0x1===_0x2cd304['nodeType']);
return!0x1;

};

}),'target':function(_0x1cd46d){
var _0x496d40=_0x4cb533['location']&&_0x4cb533['location']['hash'];
return _0x496d40&&_0x496d40['slice'](0x1)===_0x1cd46d['id'];

},'root':function(_0x33bd7f){
return _0x33bd7f===_0x39e404;

},'focus':function(_0x16b9eb){
return _0x16b9eb===_0x13f719['activeElement']&&(!_0x13f719['hasFocus']||_0x13f719['hasFocus']())&&!(!_0x16b9eb['type']&&!_0x16b9eb['href']&&!~_0x16b9eb['tabIndex']);

},'enabled':_0x52a928(!0x1),'disabled':_0x52a928(!0x0),'checked':function(_0x260e3a){
var _0x1a3b44=_0x260e3a['nodeName']['toLowerCase']();
return'input'===_0x1a3b44&&!!_0x260e3a['checked']||'option'===_0x1a3b44&&!!_0x260e3a['selected'];

},'selected':function(_0x1cae92){
return _0x1cae92['parentNode']&&_0x1cae92['parentNode']['selectedIndex'],!0x0===_0x1cae92['selected'];

},'empty':function(_0x4b3255){
for(_0x4b3255=_0x4b3255['firstChild'];
_0x4b3255;
_0x4b3255=_0x4b3255['nextSibling'])if(0x6>_0x4b3255['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x314c23){
return!_0x2870d9['pseudos']['empty'](_0x314c23);

},'header':function(_0x5561b3){
return _0x353805['test'](_0x5561b3['nodeName']);

},'input':function(_0x312133){
return _0x797f7['test'](_0x312133['nodeName']);

},'button':function(_0x33d975){
var _0x3d8e66=_0x33d975['nodeName']['toLowerCase']();
return'input'===_0x3d8e66&&'button'===_0x33d975['type']||'button'===_0x3d8e66;

},'text':function(_0x1a94c7){
var _0x48dbfd;
return'input'===_0x1a94c7['nodeName']['toLowerCase']()&&'text'===_0x1a94c7['type']&&(null==(_0x48dbfd=_0x1a94c7['getAttribute']('type'))||'text'===_0x48dbfd['toLowerCase']());

},'first':_0x24c8e0(function(){
return[0x0];

}),'last':_0x24c8e0(function(_0x22fc68,_0x422dfa){
return[_0x422dfa-0x1];

}),'eq':_0x24c8e0(function(_0x3790f7,_0x2835d3,_0x32765d){
return[0x0>_0x32765d?_0x32765d+_0x2835d3:_0x32765d];

}),'even':_0x24c8e0(function(_0x5e4451,_0x42bf8f){
for(var _0x453130=0x0;
_0x453130<_0x42bf8f;
_0x453130+=0x2)_0x5e4451['push'](_0x453130);
return _0x5e4451;

}),'odd':_0x24c8e0(function(_0x17b505,_0x5caa8d){
for(var _0xaf48b2=0x1;
_0xaf48b2<_0x5caa8d;
_0xaf48b2+=0x2)_0x17b505['push'](_0xaf48b2);
return _0x17b505;

}),'lt':_0x24c8e0(function(_0x2729a2,_0x51a916,_0x2f2083){
for(_0x51a916=0x0>_0x2f2083?_0x2f2083+_0x51a916:_0x2f2083;
0x0<=--_0x51a916;
)_0x2729a2['push'](_0x51a916);
return _0x2729a2;

}),'gt':_0x24c8e0(function(_0x5c558e,_0x11f1dd,_0x216477){
for(_0x216477=0x0>_0x216477?_0x216477+_0x11f1dd:_0x216477;
++_0x216477<_0x11f1dd;
)_0x5c558e['push'](_0x216477);
return _0x5c558e;

})
}
};
_0x2870d9['pseudos']['nth']=_0x2870d9['pseudos']['eq'];
for(_0x31f7c1 in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2870d9['pseudos'][_0x31f7c1]=_0x663737(_0x31f7c1);
for(_0x31f7c1 in{
'submit':!0x0,'reset':!0x0
})_0x2870d9['pseudos'][_0x31f7c1]=_0x171725(_0x31f7c1);
_0x5a178a['prototype']=_0x2870d9['filters']=_0x2870d9['pseudos'];
_0x2870d9['setFilters']=new _0x5a178a();
_0x2dab1e=_0x31acad['tokenize']=function(_0x10dac5,_0x1e1f0e){
var _0x4212ee,_0x4f2773,_0x3c1d86,_0x1d815a,_0x413b91,_0x104bd7,_0x5bf3df;
if(_0x413b91=_0xc7368f[_0x10dac5+'\x20'])return _0x1e1f0e?0x0:_0x413b91['slice'](0x0);
_0x413b91=_0x10dac5;
_0x104bd7=[];
for(_0x5bf3df=_0x2870d9['preFilter'];
_0x413b91;
){
_0x4212ee&&!(_0x4f2773=_0x61d2fe['exec'](_0x413b91))||(_0x4f2773&&(_0x413b91=_0x413b91['slice'](_0x4f2773[0x0]['length'])||_0x413b91),_0x104bd7['push'](_0x3c1d86=[]));
_0x4212ee=!0x1;
(_0x4f2773=_0x4f6631['exec'](_0x413b91))&&(_0x4212ee=_0x4f2773['shift'](),_0x3c1d86['push']({
'value':_0x4212ee,'type':_0x4f2773[0x0]['replace'](_0x27f0dc,'\x20')
}),_0x413b91=_0x413b91['slice'](_0x4212ee['length']));
for(_0x1d815a in _0x2870d9['filter'])!(_0x4f2773=_0x203156[_0x1d815a]['exec'](_0x413b91))||_0x5bf3df[_0x1d815a]&&!(_0x4f2773=_0x5bf3df[_0x1d815a](_0x4f2773))||(_0x4212ee=_0x4f2773['shift'](),_0x3c1d86['push']({
'value':_0x4212ee,'type':_0x1d815a,'matches':_0x4f2773
}),_0x413b91=_0x413b91['slice'](_0x4212ee['length']));
if(!_0x4212ee)break;

}return _0x1e1f0e?_0x413b91['length']:_0x413b91?_0x31acad['error'](_0x10dac5):_0xc7368f(_0x10dac5,_0x104bd7)['slice'](0x0);

};
_0x192884=(_0x2dde93=_0x31acad['compile']=function(_0x127fd1,_0x24bfd7){
var _0x2bbf37,_0x4b2273=[],_0x2494c5=[],_0x1ec5a1=_0x1313ee[_0x127fd1+'\x20'];
if(!_0x1ec5a1){
_0x24bfd7||(_0x24bfd7=_0x2dab1e(_0x127fd1));
for(_0x2bbf37=_0x24bfd7['length'];
_0x2bbf37--;
)_0x1ec5a1=_0x55e2c2(_0x24bfd7[_0x2bbf37]),_0x1ec5a1[_0x31b2a7]?_0x4b2273['push'](_0x1ec5a1):_0x2494c5['push'](_0x1ec5a1);
_0x2bbf37=_0x1313ee;
var _0x12a31b=0x0<_0x4b2273['length'],_0x4293dc=0x0<_0x2494c5['length'],_0x1ec5a1=function(_0x57753f,_0x1a7366,_0x2528cd,_0x4fa71e,_0x4ee49d){
var _0x2c2244,_0x1b3d21,_0x253ca7,_0x7b9401=0x0,_0xedbdb7='0',_0x41050e=_0x57753f&&[],_0x43ffea=[],_0x247cf1=_0x4e6b41,_0x27e4be=_0x57753f||_0x4293dc&&_0x2870d9['find']['TAG']('*',_0x4ee49d),_0x39b786=_0x49ca14+=null==_0x247cf1?0x1:Math['random']()||0.1,_0x59a5bb=_0x27e4be['length'];
for(_0x4ee49d&&(_0x4e6b41=_0x1a7366===_0x13f719||_0x1a7366||_0x4ee49d);
_0xedbdb7!==_0x59a5bb&&null!=(_0x2c2244=_0x27e4be[_0xedbdb7]);
_0xedbdb7++){
if(_0x4293dc&&_0x2c2244){
_0x1b3d21=0x0;
for(_0x1a7366||_0x2c2244['ownerDocument']===_0x13f719||(_0x310ff8(_0x2c2244),_0x2528cd=!_0x578cbe);
_0x253ca7=_0x2494c5[_0x1b3d21++];
)if(_0x253ca7(_0x2c2244,_0x1a7366||_0x13f719,_0x2528cd)){
_0x4fa71e['push'](_0x2c2244);
break;

}_0x4ee49d&&(_0x49ca14=_0x39b786);

}_0x12a31b&&((_0x2c2244=!_0x253ca7&&_0x2c2244)&&_0x7b9401--,_0x57753f&&_0x41050e['push'](_0x2c2244));

}if(_0x7b9401+=_0xedbdb7,_0x12a31b&&_0xedbdb7!==_0x7b9401){
for(_0x1b3d21=0x0;
_0x253ca7=_0x4b2273[_0x1b3d21++];
)_0x253ca7(_0x41050e,_0x43ffea,_0x1a7366,_0x2528cd);
if(_0x57753f){
if(0x0<_0x7b9401)for(;
_0xedbdb7--;
)_0x41050e[_0xedbdb7]||_0x43ffea[_0xedbdb7]||(_0x43ffea[_0xedbdb7]=_0x7ca9dd['call'](_0x4fa71e));
_0x43ffea=_0x3242a2(_0x43ffea);

}_0x178349['apply'](_0x4fa71e,_0x43ffea);
_0x4ee49d&&!_0x57753f&&0x0<_0x43ffea['length']&&0x1<_0x7b9401+_0x4b2273['length']&&_0x31acad['uniqueSort'](_0x4fa71e);

}return _0x4ee49d&&(_0x49ca14=_0x39b786,_0x4e6b41=_0x247cf1),_0x41050e;

},_0x1ec5a1=_0x12a31b?_0x196fdc(_0x1ec5a1):_0x1ec5a1,_0x1ec5a1=_0x2bbf37(_0x127fd1,_0x1ec5a1);
_0x1ec5a1['selector']=_0x127fd1;

}return _0x1ec5a1;

},_0x1cec37=_0x31acad['select']=function(_0x4cb5a8,_0x11c785,_0x9fae95,_0x5442e0){
var _0x2aa462,_0x4b551c,_0xd280ae,_0x4a4dac,_0x72fca,_0x254d87='function'==typeof _0x4cb5a8&&_0x4cb5a8,_0x158c4a=!_0x5442e0&&_0x2dab1e(_0x4cb5a8=_0x254d87['selector']||_0x4cb5a8);
if(_0x9fae95=_0x9fae95||[],0x1===_0x158c4a['length']){
if(_0x4b551c=_0x158c4a[0x0]=_0x158c4a[0x0]['slice'](0x0),0x2<_0x4b551c['length']&&'ID'===(_0xd280ae=_0x4b551c[0x0])['type']&&0x9===_0x11c785['nodeType']&&_0x578cbe&&_0x2870d9['relative'][_0x4b551c[0x1]['type']]){
if(_0x11c785=(_0x2870d9['find']['ID'](_0xd280ae['matches'][0x0]['replace'](_0x32f512,_0x179af7),_0x11c785)||[])[0x0],!_0x11c785)return _0x9fae95;
_0x254d87&&(_0x11c785=_0x11c785['parentNode']);
_0x4cb5a8=_0x4cb5a8['slice'](_0x4b551c['shift']()['value']['length']);

}for(_0x2aa462=_0x203156['needsContext']['test'](_0x4cb5a8)?0x0:_0x4b551c['length'];
_0x2aa462--&&!(_0xd280ae=_0x4b551c[_0x2aa462],_0x2870d9['relative'][_0x4a4dac=_0xd280ae['type']]);
)if((_0x72fca=_0x2870d9['find'][_0x4a4dac])&&(_0x5442e0=_0x72fca(_0xd280ae['matches'][0x0]['replace'](_0x32f512,_0x179af7),_0x414631['test'](_0x4b551c[0x0]['type'])&&_0x2a4a28(_0x11c785['parentNode'])||_0x11c785))){
if(_0x4b551c['splice'](_0x2aa462,0x1),_0x4cb5a8=_0x5442e0['length']&&_0x373ff5(_0x4b551c),!_0x4cb5a8)return _0x178349['apply'](_0x9fae95,_0x5442e0),_0x9fae95;
break;

}
}return(_0x254d87||_0x2dde93(_0x4cb5a8,_0x158c4a))(_0x5442e0,_0x11c785,!_0x578cbe,_0x9fae95,!_0x11c785||_0x414631['test'](_0x4cb5a8)&&_0x2a4a28(_0x11c785['parentNode'])||_0x11c785),_0x9fae95;

},_0xf2a5b9['sortStable']=_0x31b2a7['split']('')['sort'](_0x3c65ea)['join']('')===_0x31b2a7,_0xf2a5b9['detectDuplicates']=!!_0x4f9d84,_0x310ff8(),_0xf2a5b9['sortDetached']=_0x147dbf(function(_0x1856df){
return 0x1&_0x1856df['compareDocumentPosition'](_0x13f719['createElement']('fieldset'));

}),_0x147dbf(function(_0x3c9de5){
return _0x3c9de5['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x3c9de5['firstChild']['getAttribute']('href');

})||_0x38439e('type|href|height|width',function(_0x33ad61,_0x222e67,_0x4f3fdd){
if(!_0x4f3fdd)return _0x33ad61['getAttribute'](_0x222e67,'type'===_0x222e67['toLowerCase']()?0x1:0x2);

}),_0xf2a5b9['attributes']&&_0x147dbf(function(_0x9ae7e5){
return _0x9ae7e5['innerHTML']='<input/>',_0x9ae7e5['firstChild']['setAttribute']('value',''),''===_0x9ae7e5['firstChild']['getAttribute']('value');

})||_0x38439e('value',function(_0x46280b,_0x200b75,_0x256ea2){
if(!_0x256ea2&&'input'===_0x46280b['nodeName']['toLowerCase']())return _0x46280b['defaultValue'];

}),_0x147dbf(function(_0x5edcdb){
return null==_0x5edcdb['getAttribute']('disabled');

})||_0x38439e('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x43c502,_0x59b158,_0x124f62){
var _0x233e80;
if(!_0x124f62)return!0x0===_0x43c502[_0x59b158]?_0x59b158['toLowerCase']():(_0x233e80=_0x43c502['getAttributeNode'](_0x59b158))&&_0x233e80['specified']?_0x233e80['value']:null;

}),_0x31acad);
_0xaaae7d['find']=_0x192884;
_0xaaae7d['expr']=_0x192884['selectors'];
_0xaaae7d['expr'][':']=_0xaaae7d['expr']['pseudos'];
_0xaaae7d['uniqueSort']=_0xaaae7d['unique']=_0x192884['uniqueSort'];
_0xaaae7d['text']=_0x192884['getText'];
_0xaaae7d['isXMLDoc']=_0x192884['isXML'];
_0xaaae7d['contains']=_0x192884['contains'];
_0xaaae7d['escapeSelector']=_0x192884['escape'];
var _0x596960=function(_0x37ed2d,_0x3bfd99,_0x197934){
for(var _0x7c7c88=[],_0x3ebbe0=void 0x0!==_0x197934;
(_0x37ed2d=_0x37ed2d[_0x3bfd99])&&0x9!==_0x37ed2d['nodeType'];
)if(0x1===_0x37ed2d['nodeType']){
if(_0x3ebbe0&&_0xaaae7d(_0x37ed2d)['is'](_0x197934))break;
_0x7c7c88['push'](_0x37ed2d);

}return _0x7c7c88;

},_0x398f60=function(_0x5940b5,_0x7291aa){
for(var _0xdd1c4=[];
_0x5940b5;
_0x5940b5=_0x5940b5['nextSibling'])0x1===_0x5940b5['nodeType']&&_0x5940b5!==_0x7291aa&&_0xdd1c4['push'](_0x5940b5);
return _0xdd1c4;

},_0x593f6a=_0xaaae7d['expr']['match']['needsContext'],_0x38fa11=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x54d075=/^.[^:#\[\.,]*$/;
_0xaaae7d['filter']=function(_0x49c81f,_0x47e1b4,_0x2ec1dc){
var _0x182fbb=_0x47e1b4[0x0];
return _0x2ec1dc&&(_0x49c81f=':not('+_0x49c81f+')'),0x1===_0x47e1b4['length']&&0x1===_0x182fbb['nodeType']?_0xaaae7d['find']['matchesSelector'](_0x182fbb,_0x49c81f)?[_0x182fbb]:[]:_0xaaae7d['find']['matches'](_0x49c81f,_0xaaae7d['grep'](_0x47e1b4,function(_0x24345d){
return 0x1===_0x24345d['nodeType'];

}));

};
_0xaaae7d['fn']['extend']({
'find':function(_0x144788){
var _0x3f62a6,_0x3ebe77,_0x10b67c=this['length'],_0x4d4c79=this;
if('string'!=typeof _0x144788)return this['pushStack'](_0xaaae7d(_0x144788)['filter'](function(){
for(_0x3f62a6=0x0;
_0x3f62a6<_0x10b67c;
_0x3f62a6++)if(_0xaaae7d['contains'](_0x4d4c79[_0x3f62a6],this))return!0x0;

}));
_0x3ebe77=this['pushStack']([]);
for(_0x3f62a6=0x0;
_0x3f62a6<_0x10b67c;
_0x3f62a6++)_0xaaae7d['find'](_0x144788,_0x4d4c79[_0x3f62a6],_0x3ebe77);
return 0x1<_0x10b67c?_0xaaae7d['uniqueSort'](_0x3ebe77):_0x3ebe77;

},'filter':function(_0x593b17){
return this['pushStack'](_0x2566d4(this,_0x593b17||[],!0x1));

},'not':function(_0x30e2aa){
return this['pushStack'](_0x2566d4(this,_0x30e2aa||[],!0x0));

},'is':function(_0x2dc43d){
return!!_0x2566d4(this,'string'==typeof _0x2dc43d&&_0x593f6a['test'](_0x2dc43d)?_0xaaae7d(_0x2dc43d):_0x2dc43d||[],!0x1)['length'];

}
});
var _0x4ed708,_0x161841=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0xaaae7d['fn']['init']=function(_0xde5a5d,_0x178c3f,_0x5b4eb1){
var _0x2faa04,_0x4e4256;
if(!_0xde5a5d)return this;
if(_0x5b4eb1=_0x5b4eb1||_0x4ed708,'string'==typeof _0xde5a5d){
if(_0x2faa04='<'===_0xde5a5d[0x0]&&'>'===_0xde5a5d[_0xde5a5d['length']-0x1]&&0x3<=_0xde5a5d['length']?[null,_0xde5a5d,null]:_0x161841['exec'](_0xde5a5d),!_0x2faa04||!_0x2faa04[0x1]&&_0x178c3f)return!_0x178c3f||_0x178c3f['jquery']?(_0x178c3f||_0x5b4eb1)['find'](_0xde5a5d):this['constructor'](_0x178c3f)['find'](_0xde5a5d);
if(_0x2faa04[0x1]){
if(_0x178c3f=_0x178c3f instanceof _0xaaae7d?_0x178c3f[0x0]:_0x178c3f,_0xaaae7d['merge'](this,_0xaaae7d['parseHTML'](_0x2faa04[0x1],_0x178c3f&&_0x178c3f['nodeType']?_0x178c3f['ownerDocument']||_0x178c3f:_0x244fd4,!0x0)),_0x38fa11['test'](_0x2faa04[0x1])&&_0xaaae7d['isPlainObject'](_0x178c3f))for(_0x2faa04 in _0x178c3f)_0xaaae7d['isFunction'](this[_0x2faa04])?this[_0x2faa04](_0x178c3f[_0x2faa04]):this['attr'](_0x2faa04,_0x178c3f[_0x2faa04]);
return this;

}return _0x4e4256=_0x244fd4['getElementById'](_0x2faa04[0x2]),_0x4e4256&&(this[0x0]=_0x4e4256,this['length']=0x1),this;

}return _0xde5a5d['nodeType']?(this[0x0]=_0xde5a5d,this['length']=0x1,this):_0xaaae7d['isFunction'](_0xde5a5d)?void 0x0!==_0x5b4eb1['ready']?_0x5b4eb1['ready'](_0xde5a5d):_0xde5a5d(_0xaaae7d):_0xaaae7d['makeArray'](_0xde5a5d,this);

})['prototype']=_0xaaae7d['fn'];
_0x4ed708=_0xaaae7d(_0x244fd4);
var _0x51956d=/^(?:parents|prev(?:Until|All))/,_0x4c0c29={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0xaaae7d['fn']['extend']({
'has':function(_0x1ed427){
var _0x5d1ba0=_0xaaae7d(_0x1ed427,this),_0x40b468=_0x5d1ba0['length'];
return this['filter'](function(){
for(var _0x3635ef=0x0;
_0x3635ef<_0x40b468;
_0x3635ef++)if(_0xaaae7d['contains'](this,_0x5d1ba0[_0x3635ef]))return!0x0;

});

},'closest':function(_0x367aae,_0x123415){
var _0x59424e,_0x1c9240=0x0,_0x1ea6df=this['length'],_0x3fdd0b=[],_0x2eb09d='string'!=typeof _0x367aae&&_0xaaae7d(_0x367aae);
if(!_0x593f6a['test'](_0x367aae))for(;
_0x1c9240<_0x1ea6df;
_0x1c9240++)for(_0x59424e=this[_0x1c9240];
_0x59424e&&_0x59424e!==_0x123415;
_0x59424e=_0x59424e['parentNode'])if(0xb>_0x59424e['nodeType']&&(_0x2eb09d?-0x1<_0x2eb09d['index'](_0x59424e):0x1===_0x59424e['nodeType']&&_0xaaae7d['find']['matchesSelector'](_0x59424e,_0x367aae))){
_0x3fdd0b['push'](_0x59424e);
break;

}return this['pushStack'](0x1<_0x3fdd0b['length']?_0xaaae7d['uniqueSort'](_0x3fdd0b):_0x3fdd0b);

},'index':function(_0x4f362a){
return _0x4f362a?'string'==typeof _0x4f362a?_0x139ac0['call'](_0xaaae7d(_0x4f362a),this[0x0]):_0x139ac0['call'](this,_0x4f362a['jquery']?_0x4f362a[0x0]:_0x4f362a):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x29663c,_0x4132e9){
return this['pushStack'](_0xaaae7d['uniqueSort'](_0xaaae7d['merge'](this['get'](),_0xaaae7d(_0x29663c,_0x4132e9))));

},'addBack':function(_0xb8af49){
return this['add'](null==_0xb8af49?this['prevObject']:this['prevObject']['filter'](_0xb8af49));

}
});
_0xaaae7d['each']({
'parent':function(_0x202f41){
return(_0x202f41=_0x202f41['parentNode'])&&0xb!==_0x202f41['nodeType']?_0x202f41:null;

},'parents':function(_0x1ad55f){
return _0x596960(_0x1ad55f,'parentNode');

},'parentsUntil':function(_0x1075e6,_0x264157,_0x584d07){
return _0x596960(_0x1075e6,'parentNode',_0x584d07);

},'next':function(_0x540753){
return _0x43b86e(_0x540753,'nextSibling');

},'prev':function(_0x365c28){
return _0x43b86e(_0x365c28,'previousSibling');

},'nextAll':function(_0x43eee2){
return _0x596960(_0x43eee2,'nextSibling');

},'prevAll':function(_0x46742f){
return _0x596960(_0x46742f,'previousSibling');

},'nextUntil':function(_0x5d8134,_0x5b778c,_0x3dea1e){
return _0x596960(_0x5d8134,'nextSibling',_0x3dea1e);

},'prevUntil':function(_0x4d44df,_0x52327f,_0x1cf858){
return _0x596960(_0x4d44df,'previousSibling',_0x1cf858);

},'siblings':function(_0x5688c0){
return _0x398f60((_0x5688c0['parentNode']||{

})['firstChild'],_0x5688c0);

},'children':function(_0xbc3db8){
return _0x398f60(_0xbc3db8['firstChild']);

},'contents':function(_0x42d30f){
return _0x3b4a99(_0x42d30f,'iframe')?_0x42d30f['contentDocument']:(_0x3b4a99(_0x42d30f,'template')&&(_0x42d30f=_0x42d30f['content']||_0x42d30f),_0xaaae7d['merge']([],_0x42d30f['childNodes']));

}
},function(_0x2798d5,_0x12891d){
_0xaaae7d['fn'][_0x2798d5]=function(_0x2dc250,_0x23a9b0){
var _0x40e0ab=_0xaaae7d['map'](this,_0x12891d,_0x2dc250);
return'Until'!==_0x2798d5['slice'](-0x5)&&(_0x23a9b0=_0x2dc250),_0x23a9b0&&'string'==typeof _0x23a9b0&&(_0x40e0ab=_0xaaae7d['filter'](_0x23a9b0,_0x40e0ab)),0x1<this['length']&&(_0x4c0c29[_0x2798d5]||_0xaaae7d['uniqueSort'](_0x40e0ab),_0x51956d['test'](_0x2798d5)&&_0x40e0ab['reverse']()),this['pushStack'](_0x40e0ab);

};

});
var _0x38b498=/[^\x20\t\r\n\f]+/g;
_0xaaae7d['Callbacks']=function(_0x30b3b8){
var _0x199ebc;
if('string'==typeof _0x30b3b8){
var _0x48efc5={

};
_0x199ebc=(_0xaaae7d['each'](_0x30b3b8['match'](_0x38b498)||[],function(_0x354b5b,_0x3143ba){
_0x48efc5[_0x3143ba]=!0x0;

}),_0x48efc5);

}else _0x199ebc=_0xaaae7d['extend']({

},_0x30b3b8);
_0x30b3b8=_0x199ebc;
var _0x115810,_0x2e8900,_0x2dd9e2,_0x49b3ec,_0x192004=[],_0x248542=[],_0x51cb26=-0x1,_0x57b39f=function(){
_0x49b3ec=_0x49b3ec||_0x30b3b8['once'];
for(_0x2dd9e2=_0x115810=!0x0;
_0x248542['length'];
_0x51cb26=-0x1)for(_0x2e8900=_0x248542['shift']();
++_0x51cb26<_0x192004['length'];
)!0x1===_0x192004[_0x51cb26]['apply'](_0x2e8900[0x0],_0x2e8900[0x1])&&_0x30b3b8['stopOnFalse']&&(_0x51cb26=_0x192004['length'],_0x2e8900=!0x1);
_0x30b3b8['memory']||(_0x2e8900=!0x1);
_0x115810=!0x1;
_0x49b3ec&&(_0x192004=_0x2e8900?[]:'');

},_0x4965a={
'add':function(){
return _0x192004&&(_0x2e8900&&!_0x115810&&(_0x51cb26=_0x192004['length']-0x1,_0x248542['push'](_0x2e8900)),function _0x54ffb2(_0x438607){
_0xaaae7d['each'](_0x438607,function(_0x5d5384,_0x520f1c){
_0xaaae7d['isFunction'](_0x520f1c)?_0x30b3b8['unique']&&_0x4965a['has'](_0x520f1c)||_0x192004['push'](_0x520f1c):_0x520f1c&&_0x520f1c['length']&&'string'!==_0xaaae7d['type'](_0x520f1c)&&_0x54ffb2(_0x520f1c);

});

}(arguments),_0x2e8900&&!_0x115810&&_0x57b39f()),this;

},'remove':function(){
return _0xaaae7d['each'](arguments,function(_0x67dbc8,_0x64e250){
for(var _0x320d0a;
-0x1<(_0x320d0a=_0xaaae7d['inArray'](_0x64e250,_0x192004,_0x320d0a));
)_0x192004['splice'](_0x320d0a,0x1),_0x320d0a<=_0x51cb26&&_0x51cb26--;

}),this;

},'has':function(_0x466ec4){
return _0x466ec4?-0x1<_0xaaae7d['inArray'](_0x466ec4,_0x192004):0x0<_0x192004['length'];

},'empty':function(){
return _0x192004&&(_0x192004=[]),this;

},'disable':function(){
return _0x49b3ec=_0x248542=[],_0x192004=_0x2e8900='',this;

},'disabled':function(){
return!_0x192004;

},'lock':function(){
return _0x49b3ec=_0x248542=[],_0x2e8900||_0x115810||(_0x192004=_0x2e8900=''),this;

},'locked':function(){
return!!_0x49b3ec;

},'fireWith':function(_0x64015f,_0x78f718){
return _0x49b3ec||(_0x78f718=_0x78f718||[],_0x78f718=[_0x64015f,_0x78f718['slice']?_0x78f718['slice']():_0x78f718],_0x248542['push'](_0x78f718),_0x115810||_0x57b39f()),this;

},'fire':function(){
return _0x4965a['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0x2dd9e2;

}
};
return _0x4965a;

};
_0xaaae7d['extend']({
'Deferred':function(_0x4cf4c9){
var _0x273e36=[['notify','progress',_0xaaae7d['Callbacks']('memory'),_0xaaae7d['Callbacks']('memory'),0x2],['resolve','done',_0xaaae7d['Callbacks']('once\x20memory'),_0xaaae7d['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0xaaae7d['Callbacks']('once\x20memory'),_0xaaae7d['Callbacks']('once\x20memory'),0x1,'rejected']],_0x2f1461='pending',_0x2f142f={
'state':function(){
return _0x2f1461;

},'always':function(){
return _0x5f8c84['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x10d55a){
return _0x2f142f['then'](null,_0x10d55a);

},'pipe':function(){
var _0x527525=arguments;
return _0xaaae7d['Deferred'](function(_0x56ae54){
_0xaaae7d['each'](_0x273e36,function(_0x18cae9,_0x3288fb){
var _0x3a4c1d=_0xaaae7d['isFunction'](_0x527525[_0x3288fb[0x4]])&&_0x527525[_0x3288fb[0x4]];
_0x5f8c84[_0x3288fb[0x1]](function(){
var _0x30c1f9=_0x3a4c1d&&_0x3a4c1d['apply'](this,arguments);
_0x30c1f9&&_0xaaae7d['isFunction'](_0x30c1f9['promise'])?_0x30c1f9['promise']()['progress'](_0x56ae54['notify'])['done'](_0x56ae54['resolve'])['fail'](_0x56ae54['reject']):_0x56ae54[_0x3288fb[0x0]+'With'](this,_0x3a4c1d?[_0x30c1f9]:arguments);

});

});
_0x527525=null;

})['promise']();

},'then':function(_0x552fef,_0x1d25a2,_0x24b775){
function _0x188eee(_0xbddad9,_0x257325,_0x223af9,_0x4ec9b7){
return function(){
var _0x1d5ac0=this,_0x1c9c5f=arguments,_0x1913ab=function(){
var _0xeb9958,_0x6106d8;
if(!(_0xbddad9<_0x21df26)){
if(_0xeb9958=_0x223af9['apply'](_0x1d5ac0,_0x1c9c5f),_0xeb9958===_0x257325['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x6106d8=_0xeb9958&&('object'==typeof _0xeb9958||'function'==typeof _0xeb9958)&&_0xeb9958['then'];
_0xaaae7d['isFunction'](_0x6106d8)?_0x4ec9b7?_0x6106d8['call'](_0xeb9958,_0x188eee(_0x21df26,_0x257325,_0x3cffff,_0x4ec9b7),_0x188eee(_0x21df26,_0x257325,_0x390ad9,_0x4ec9b7)):(_0x21df26++,_0x6106d8['call'](_0xeb9958,_0x188eee(_0x21df26,_0x257325,_0x3cffff,_0x4ec9b7),_0x188eee(_0x21df26,_0x257325,_0x390ad9,_0x4ec9b7),_0x188eee(_0x21df26,_0x257325,_0x3cffff,_0x257325['notifyWith']))):(_0x223af9!==_0x3cffff&&(_0x1d5ac0=void 0x0,_0x1c9c5f=[_0xeb9958]),(_0x4ec9b7||_0x257325['resolveWith'])(_0x1d5ac0,_0x1c9c5f));

}
},_0xe2453a=_0x4ec9b7?_0x1913ab:function(){
try{
_0x1913ab();

}catch(_0x188959){
_0xaaae7d['Deferred']['exceptionHook']&&_0xaaae7d['Deferred']['exceptionHook'](_0x188959,_0xe2453a['stackTrace']),_0xbddad9+0x1>=_0x21df26&&(_0x223af9!==_0x390ad9&&(_0x1d5ac0=void 0x0,_0x1c9c5f=[_0x188959]),_0x257325['rejectWith'](_0x1d5ac0,_0x1c9c5f));

}
};
_0xbddad9?_0xe2453a():(_0xaaae7d['Deferred']['getStackHook']&&(_0xe2453a['stackTrace']=_0xaaae7d['Deferred']['getStackHook']()),_0x5e79c5['setTimeout'](_0xe2453a));

};

}var _0x21df26=0x0;
return _0xaaae7d['Deferred'](function(_0xdf0f67){
_0x273e36[0x0][0x3]['add'](_0x188eee(0x0,_0xdf0f67,_0xaaae7d['isFunction'](_0x24b775)?_0x24b775:_0x3cffff,_0xdf0f67['notifyWith']));
_0x273e36[0x1][0x3]['add'](_0x188eee(0x0,_0xdf0f67,_0xaaae7d['isFunction'](_0x552fef)?_0x552fef:_0x3cffff));
_0x273e36[0x2][0x3]['add'](_0x188eee(0x0,_0xdf0f67,_0xaaae7d['isFunction'](_0x1d25a2)?_0x1d25a2:_0x390ad9));

})['promise']();

},'promise':function(_0x453c72){
return null!=_0x453c72?_0xaaae7d['extend'](_0x453c72,_0x2f142f):_0x2f142f;

}
},_0x5f8c84={

};
return _0xaaae7d['each'](_0x273e36,function(_0x567fff,_0x129842){
var _0x2a2285=_0x129842[0x2],_0x1c59f0=_0x129842[0x5];
_0x2f142f[_0x129842[0x1]]=_0x2a2285['add'];
_0x1c59f0&&_0x2a2285['add'](function(){
_0x2f1461=_0x1c59f0;

},_0x273e36[0x3-_0x567fff][0x2]['disable'],_0x273e36[0x0][0x2]['lock']);
_0x2a2285['add'](_0x129842[0x3]['fire']);
_0x5f8c84[_0x129842[0x0]]=function(){
return _0x5f8c84[_0x129842[0x0]+'With'](this===_0x5f8c84?void 0x0:this,arguments),this;

};
_0x5f8c84[_0x129842[0x0]+'With']=_0x2a2285['fireWith'];

}),_0x2f142f['promise'](_0x5f8c84),_0x4cf4c9&&_0x4cf4c9['call'](_0x5f8c84,_0x5f8c84),_0x5f8c84;

},'when':function(_0x36aa78){
var _0x37dcb8=arguments['length'],_0x57c028=_0x37dcb8,_0x2c90c6=Array(_0x57c028),_0x37338b=_0x1aefa4['call'](arguments),_0x1c1820=_0xaaae7d['Deferred'](),_0x465c46=function(_0x45536c){
return function(_0x11b43d){
_0x2c90c6[_0x45536c]=this;
_0x37338b[_0x45536c]=0x1<arguments['length']?_0x1aefa4['call'](arguments):_0x11b43d;
--_0x37dcb8||_0x1c1820['resolveWith'](_0x2c90c6,_0x37338b);

};

};
if(0x1>=_0x37dcb8&&(_0x1d60e2(_0x36aa78,_0x1c1820['done'](_0x465c46(_0x57c028))['resolve'],_0x1c1820['reject'],!_0x37dcb8),'pending'===_0x1c1820['state']()||_0xaaae7d['isFunction'](_0x37338b[_0x57c028]&&_0x37338b[_0x57c028]['then'])))return _0x1c1820['then']();
for(;
_0x57c028--;
)_0x1d60e2(_0x37338b[_0x57c028],_0x465c46(_0x57c028),_0x1c1820['reject']);
return _0x1c1820['promise']();

}
});
var _0x223087=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0xaaae7d['Deferred']['exceptionHook']=function(_0x4ff059,_0x5d33a6){
_0x5e79c5['console']&&_0x5e79c5['console']['warn']&&_0x4ff059&&_0x223087['test'](_0x4ff059['name'])&&_0x5e79c5['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4ff059['message'],_0x4ff059['stack'],_0x5d33a6);

};
_0xaaae7d['readyException']=function(_0x5a20d3){
_0x5e79c5['setTimeout'](function(){
throw _0x5a20d3;

});

};
var _0x1df3f7=_0xaaae7d['Deferred']();
_0xaaae7d['fn']['ready']=function(_0x39f527){
return _0x1df3f7['then'](_0x39f527)['catch'](function(_0x3e16b4){
_0xaaae7d['readyException'](_0x3e16b4);

}),this;

};
_0xaaae7d['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0x1ce4f9){
(!0x0===_0x1ce4f9?--_0xaaae7d['readyWait']:_0xaaae7d['isReady'])||(_0xaaae7d['isReady']=!0x0,!0x0!==_0x1ce4f9&&0x0<--_0xaaae7d['readyWait']||_0x1df3f7['resolveWith'](_0x244fd4,[_0xaaae7d]));

}
});
_0xaaae7d['ready']['then']=_0x1df3f7['then'];
'complete'===_0x244fd4['readyState']||'loading'!==_0x244fd4['readyState']&&!_0x244fd4['documentElement']['doScroll']?_0x5e79c5['setTimeout'](_0xaaae7d['ready']):(_0x244fd4['addEventListener']('DOMContentLoaded',_0xa72e55),_0x5e79c5['addEventListener']('load',_0xa72e55));
var _0x19e42f=function(_0x35760c,_0x128c16,_0x397ca9,_0x58032a,_0x8e613d,_0x2b6b8d,_0x459108){
var _0x38dbc7=0x0,_0x37fbd9=_0x35760c['length'],_0x4d8aa1=null==_0x397ca9;
if('object'===_0xaaae7d['type'](_0x397ca9))for(_0x38dbc7 in(_0x8e613d=!0x0,_0x397ca9))_0x19e42f(_0x35760c,_0x128c16,_0x38dbc7,_0x397ca9[_0x38dbc7],!0x0,_0x2b6b8d,_0x459108);
else if(void 0x0!==_0x58032a&&(_0x8e613d=!0x0,_0xaaae7d['isFunction'](_0x58032a)||(_0x459108=!0x0),_0x4d8aa1&&(_0x459108?(_0x128c16['call'](_0x35760c,_0x58032a),_0x128c16=null):(_0x4d8aa1=_0x128c16,_0x128c16=function(_0x4f32a9,_0x3a93e8,_0x1fcf16){
return _0x4d8aa1['call'](_0xaaae7d(_0x4f32a9),_0x1fcf16);

})),_0x128c16))for(;
_0x38dbc7<_0x37fbd9;
_0x38dbc7++)_0x128c16(_0x35760c[_0x38dbc7],_0x397ca9,_0x459108?_0x58032a:_0x58032a['call'](_0x35760c[_0x38dbc7],_0x38dbc7,_0x128c16(_0x35760c[_0x38dbc7],_0x397ca9)));
return _0x8e613d?_0x35760c:_0x4d8aa1?_0x128c16['call'](_0x35760c):_0x37fbd9?_0x128c16(_0x35760c[0x0],_0x397ca9):_0x2b6b8d;

},_0x3db8d7=function(_0x216020){
return 0x1===_0x216020['nodeType']||0x9===_0x216020['nodeType']||!+_0x216020['nodeType'];

};
_0x165994['uid']=0x1;
_0x165994['prototype']={
'cache':function(_0x268d1b){
var _0x4f0918=_0x268d1b[this['expando']];
return _0x4f0918||(_0x4f0918={

},_0x3db8d7(_0x268d1b)&&(_0x268d1b['nodeType']?_0x268d1b[this['expando']]=_0x4f0918:Object['defineProperty'](_0x268d1b,this['expando'],{
'value':_0x4f0918,'configurable':!0x0
}))),_0x4f0918;

},'set':function(_0xd79d36,_0x4913b8,_0x1dfdf8){
var _0x2f275f;
_0xd79d36=this['cache'](_0xd79d36);
if('string'==typeof _0x4913b8)_0xd79d36[_0xaaae7d['camelCase'](_0x4913b8)]=_0x1dfdf8;
else for(_0x2f275f in _0x4913b8)_0xd79d36[_0xaaae7d['camelCase'](_0x2f275f)]=_0x4913b8[_0x2f275f];
return _0xd79d36;

},'get':function(_0x6eb373,_0x12c983){
return void 0x0===_0x12c983?this['cache'](_0x6eb373):_0x6eb373[this['expando']]&&_0x6eb373[this['expando']][_0xaaae7d['camelCase'](_0x12c983)];

},'access':function(_0x520bbc,_0x512d4e,_0x403dc6){
return void 0x0===_0x512d4e||_0x512d4e&&'string'==typeof _0x512d4e&&void 0x0===_0x403dc6?this['get'](_0x520bbc,_0x512d4e):(this['set'](_0x520bbc,_0x512d4e,_0x403dc6),void 0x0!==_0x403dc6?_0x403dc6:_0x512d4e);

},'remove':function(_0x1e4f9c,_0x30e0ce){
var _0x1629df,_0x237b10=_0x1e4f9c[this['expando']];
if(void 0x0!==_0x237b10){
if(void 0x0!==_0x30e0ce){
Array['isArray'](_0x30e0ce)?_0x30e0ce=_0x30e0ce['map'](_0xaaae7d['camelCase']):(_0x30e0ce=_0xaaae7d['camelCase'](_0x30e0ce),_0x30e0ce=_0x30e0ce in _0x237b10?[_0x30e0ce]:_0x30e0ce['match'](_0x38b498)||[]);
for(_0x1629df=_0x30e0ce['length'];
_0x1629df--;
)delete _0x237b10[_0x30e0ce[_0x1629df]];

}(void 0x0===_0x30e0ce||_0xaaae7d['isEmptyObject'](_0x237b10))&&(_0x1e4f9c['nodeType']?_0x1e4f9c[this['expando']]=void 0x0:delete _0x1e4f9c[this['expando']]);

}
},'hasData':function(_0x5acb76){
_0x5acb76=_0x5acb76[this['expando']];
return void 0x0!==_0x5acb76&&!_0xaaae7d['isEmptyObject'](_0x5acb76);

}
};
var _0x5ee094=new _0x165994(),_0x4f8062=new _0x165994(),_0x11d5f=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x271e9c=/[A-Z]/g;
_0xaaae7d['extend']({
'hasData':function(_0x1023fd){
return _0x4f8062['hasData'](_0x1023fd)||_0x5ee094['hasData'](_0x1023fd);

},'data':function(_0x54c5bb,_0x3d9bc3,_0x577808){
return _0x4f8062['access'](_0x54c5bb,_0x3d9bc3,_0x577808);

},'removeData':function(_0x11ce90,_0x98493c){
_0x4f8062['remove'](_0x11ce90,_0x98493c);

},'_data':function(_0x20469a,_0x48fad6,_0x1245d6){
return _0x5ee094['access'](_0x20469a,_0x48fad6,_0x1245d6);

},'_removeData':function(_0x2adb2,_0x5f2fab){
_0x5ee094['remove'](_0x2adb2,_0x5f2fab);

}
});
_0xaaae7d['fn']['extend']({
'data':function(_0x4fc3f4,_0x4838d8){
var _0x4ee949,_0x2ffee8,_0x136665,_0x43d53d=this[0x0],_0xa98363=_0x43d53d&&_0x43d53d['attributes'];
if(void 0x0===_0x4fc3f4){
if(this['length']&&(_0x136665=_0x4f8062['get'](_0x43d53d),0x1===_0x43d53d['nodeType']&&!_0x5ee094['get'](_0x43d53d,'hasDataAttrs'))){
for(_0x4ee949=_0xa98363['length'];
_0x4ee949--;
)_0xa98363[_0x4ee949]&&(_0x2ffee8=_0xa98363[_0x4ee949]['name'],0x0===_0x2ffee8['indexOf']('data-')&&(_0x2ffee8=_0xaaae7d['camelCase'](_0x2ffee8['slice'](0x5)),_0x6f4e82(_0x43d53d,_0x2ffee8,_0x136665[_0x2ffee8])));
_0x5ee094['set'](_0x43d53d,'hasDataAttrs',!0x0);

}return _0x136665;

}return'object'==typeof _0x4fc3f4?this['each'](function(){
_0x4f8062['set'](this,_0x4fc3f4);

}):_0x19e42f(this,function(_0x37dbf7){
var _0x530f4e;
if(_0x43d53d&&void 0x0===_0x37dbf7){
if((_0x530f4e=_0x4f8062['get'](_0x43d53d,_0x4fc3f4),void 0x0!==_0x530f4e)||(_0x530f4e=_0x6f4e82(_0x43d53d,_0x4fc3f4),void 0x0!==_0x530f4e))return _0x530f4e;

}else this['each'](function(){
_0x4f8062['set'](this,_0x4fc3f4,_0x37dbf7);

});

},null,_0x4838d8,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x5edd98){
return this['each'](function(){
_0x4f8062['remove'](this,_0x5edd98);

});

}
});
_0xaaae7d['extend']({
'queue':function(_0x293dcd,_0x4a9fdc,_0x491342){
var _0x3155a6;
if(_0x293dcd)return _0x4a9fdc=(_0x4a9fdc||'fx')+'queue',_0x3155a6=_0x5ee094['get'](_0x293dcd,_0x4a9fdc),_0x491342&&(!_0x3155a6||Array['isArray'](_0x491342)?_0x3155a6=_0x5ee094['access'](_0x293dcd,_0x4a9fdc,_0xaaae7d['makeArray'](_0x491342)):_0x3155a6['push'](_0x491342)),_0x3155a6||[];

},'dequeue':function(_0x230c21,_0x5c1fc5){
_0x5c1fc5=_0x5c1fc5||'fx';
var _0x516c42=_0xaaae7d['queue'](_0x230c21,_0x5c1fc5),_0x135ce5=_0x516c42['length'],_0x11a8ce=_0x516c42['shift'](),_0x4c92f4=_0xaaae7d['_queueHooks'](_0x230c21,_0x5c1fc5),_0x30cb5a=function(){
_0xaaae7d['dequeue'](_0x230c21,_0x5c1fc5);

};
'inprogress'===_0x11a8ce&&(_0x11a8ce=_0x516c42['shift'](),_0x135ce5--);
_0x11a8ce&&('fx'===_0x5c1fc5&&_0x516c42['unshift']('inprogress'),delete _0x4c92f4['stop'],_0x11a8ce['call'](_0x230c21,_0x30cb5a,_0x4c92f4));
!_0x135ce5&&_0x4c92f4&&_0x4c92f4['empty']['fire']();

},'_queueHooks':function(_0x4086a9,_0x271567){
var _0x50b5fa=_0x271567+'queueHooks';
return _0x5ee094['get'](_0x4086a9,_0x50b5fa)||_0x5ee094['access'](_0x4086a9,_0x50b5fa,{
'empty':_0xaaae7d['Callbacks']('once\x20memory')['add'](function(){
_0x5ee094['remove'](_0x4086a9,[_0x271567+'queue',_0x50b5fa]);

})
});

}
});
_0xaaae7d['fn']['extend']({
'queue':function(_0x4a16d5,_0x50ec4a){
var _0x2284c8=0x2;
return'string'!=typeof _0x4a16d5&&(_0x50ec4a=_0x4a16d5,_0x4a16d5='fx',_0x2284c8--),arguments['length']<_0x2284c8?_0xaaae7d['queue'](this[0x0],_0x4a16d5):void 0x0===_0x50ec4a?this:this['each'](function(){
var _0x2c11b2=_0xaaae7d['queue'](this,_0x4a16d5,_0x50ec4a);
_0xaaae7d['_queueHooks'](this,_0x4a16d5);
'fx'===_0x4a16d5&&'inprogress'!==_0x2c11b2[0x0]&&_0xaaae7d['dequeue'](this,_0x4a16d5);

});

},'dequeue':function(_0x3e5f11){
return this['each'](function(){
_0xaaae7d['dequeue'](this,_0x3e5f11);

});

},'clearQueue':function(_0x59849f){
return this['queue'](_0x59849f||'fx',[]);

},'promise':function(_0x1af30c,_0xa15e98){
var _0x1dd3fe,_0x59e786=0x1,_0x260c54=_0xaaae7d['Deferred'](),_0xff2f4a=this,_0x5c93db=this['length'],_0xb5e735=function(){
--_0x59e786||_0x260c54['resolveWith'](_0xff2f4a,[_0xff2f4a]);

};
'string'!=typeof _0x1af30c&&(_0xa15e98=_0x1af30c,_0x1af30c=void 0x0);
for(_0x1af30c=_0x1af30c||'fx';
_0x5c93db--;
)(_0x1dd3fe=_0x5ee094['get'](_0xff2f4a[_0x5c93db],_0x1af30c+'queueHooks'))&&_0x1dd3fe['empty']&&(_0x59e786++,_0x1dd3fe['empty']['add'](_0xb5e735));
return _0xb5e735(),_0x260c54['promise'](_0xa15e98);

}
});
var _0x5866e8=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x26a412=RegExp('^(?:([+-])=|)('+_0x5866e8+')([a-z%]*)$','i'),_0x42a087=['Top','Right','Bottom','Left'],_0x10a949=function(_0x2b1b89,_0x5c2e93){
return _0x2b1b89=_0x5c2e93||_0x2b1b89,'none'===_0x2b1b89['style']['display']||''===_0x2b1b89['style']['display']&&_0xaaae7d['contains'](_0x2b1b89['ownerDocument'],_0x2b1b89)&&'none'===_0xaaae7d['css'](_0x2b1b89,'display');

},_0x22393d=function(_0x1a5ec1,_0x3d8915,_0x405d94,_0x31a0c7){
var _0x3d7b5f,_0x52048a={

};
for(_0x3d7b5f in _0x3d8915)_0x52048a[_0x3d7b5f]=_0x1a5ec1['style'][_0x3d7b5f],_0x1a5ec1['style'][_0x3d7b5f]=_0x3d8915[_0x3d7b5f];
_0x405d94=_0x405d94['apply'](_0x1a5ec1,_0x31a0c7||[]);
for(_0x3d7b5f in _0x3d8915)_0x1a5ec1['style'][_0x3d7b5f]=_0x52048a[_0x3d7b5f];
return _0x405d94;

},_0x258c73={

};
_0xaaae7d['fn']['extend']({
'show':function(){
return _0x3ab017(this,!0x0);

},'hide':function(){
return _0x3ab017(this);

},'toggle':function(_0x5e8022){
return'boolean'==typeof _0x5e8022?_0x5e8022?this['show']():this['hide']():this['each'](function(){
_0x10a949(this)?_0xaaae7d(this)['show']():_0xaaae7d(this)['hide']();

});

}
});
var _0x1636fa=/^(?:checkbox|radio)$/i,_0x1a1c89=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x240761=/^$|\/(?:java|ecma)script/i,_0x4cbecf={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x4cbecf['optgroup']=_0x4cbecf['option'];
_0x4cbecf['tbody']=_0x4cbecf['tfoot']=_0x4cbecf['colgroup']=_0x4cbecf['caption']=_0x4cbecf['thead'];
_0x4cbecf['th']=_0x4cbecf['td'];
var _0x5a973d=/<|&#?\w+;
/,_0x59df6b=_0x244fd4['createDocumentFragment']()['appendChild'](_0x244fd4['createElement']('div')),_0x42acc9=_0x244fd4['createElement']('input');
_0x42acc9['setAttribute']('type','radio');
_0x42acc9['setAttribute']('checked','checked');
_0x42acc9['setAttribute']('name','t');
_0x59df6b['appendChild'](_0x42acc9);
_0x2a3756['checkClone']=_0x59df6b['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x59df6b['innerHTML']='<textarea>x</textarea>';
_0x2a3756['noCloneChecked']=!!_0x59df6b['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0xcce7ee=_0x244fd4['documentElement'],_0x17d41f=/^key/,_0x5f2f74=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0xd08149=/^([^.]*)(?:\.(.+)|)/;
_0xaaae7d['event']={
'global':{

},'add':function(_0x38e764,_0x43ba9c,_0x3089fa,_0x1360eb,_0x5d12ac){
var _0x9b84bc,_0x4befa9,_0x26515a,_0x2a19ed,_0x510e18,_0x174eca,_0x171c72,_0x7630c4,_0x167137,_0x4af9c6;
if(_0x510e18=_0x5ee094['get'](_0x38e764)){
_0x3089fa['handler']&&(_0x9b84bc=_0x3089fa,_0x3089fa=_0x9b84bc['handler'],_0x5d12ac=_0x9b84bc['selector']);
_0x5d12ac&&_0xaaae7d['find']['matchesSelector'](_0xcce7ee,_0x5d12ac);
_0x3089fa['guid']||(_0x3089fa['guid']=_0xaaae7d['guid']++);
(_0x2a19ed=_0x510e18['events'])||(_0x2a19ed=_0x510e18['events']={

});
(_0x4befa9=_0x510e18['handle'])||(_0x4befa9=_0x510e18['handle']=function(_0x4b9533){
return'undefined'!=typeof _0xaaae7d&&_0xaaae7d['event']['triggered']!==_0x4b9533['type']?_0xaaae7d['event']['dispatch']['apply'](_0x38e764,arguments):void 0x0;

});
_0x43ba9c=(_0x43ba9c||'')['match'](_0x38b498)||[''];
for(_0x510e18=_0x43ba9c['length'];
_0x510e18--;
)_0x26515a=_0xd08149['exec'](_0x43ba9c[_0x510e18])||[],_0x167137=_0x4af9c6=_0x26515a[0x1],_0x26515a=(_0x26515a[0x2]||'')['split']('.')['sort'](),_0x167137&&(_0x171c72=_0xaaae7d['event']['special'][_0x167137]||{

},_0x167137=(_0x5d12ac?_0x171c72['delegateType']:_0x171c72['bindType'])||_0x167137,_0x171c72=_0xaaae7d['event']['special'][_0x167137]||{

},_0x174eca=_0xaaae7d['extend']({
'type':_0x167137,'origType':_0x4af9c6,'data':_0x1360eb,'handler':_0x3089fa,'guid':_0x3089fa['guid'],'selector':_0x5d12ac,'needsContext':_0x5d12ac&&_0xaaae7d['expr']['match']['needsContext']['test'](_0x5d12ac),'namespace':_0x26515a['join']('.')
},_0x9b84bc),(_0x7630c4=_0x2a19ed[_0x167137])||(_0x7630c4=_0x2a19ed[_0x167137]=[],_0x7630c4['delegateCount']=0x0,_0x171c72['setup']&&!0x1!==_0x171c72['setup']['call'](_0x38e764,_0x1360eb,_0x26515a,_0x4befa9)||_0x38e764['addEventListener']&&_0x38e764['addEventListener'](_0x167137,_0x4befa9)),_0x171c72['add']&&(_0x171c72['add']['call'](_0x38e764,_0x174eca),_0x174eca['handler']['guid']||(_0x174eca['handler']['guid']=_0x3089fa['guid'])),_0x5d12ac?_0x7630c4['splice'](_0x7630c4['delegateCount']++,0x0,_0x174eca):_0x7630c4['push'](_0x174eca),_0xaaae7d['event']['global'][_0x167137]=!0x0);

}
},'remove':function(_0x1b26ce,_0x550125,_0x1945d8,_0x118eec,_0x5afdba){
var _0x2f074d,_0x3ec22e,_0x15ed86,_0x24940a,_0x29fd57,_0x1ef7f0,_0x114535,_0x346d3a,_0x3ff1df,_0x58b0b9,_0x3c9f8e,_0x7a120a=_0x5ee094['hasData'](_0x1b26ce)&&_0x5ee094['get'](_0x1b26ce);
if(_0x7a120a&&(_0x24940a=_0x7a120a['events'])){
_0x550125=(_0x550125||'')['match'](_0x38b498)||[''];
for(_0x29fd57=_0x550125['length'];
_0x29fd57--;
)if(_0x15ed86=_0xd08149['exec'](_0x550125[_0x29fd57])||[],_0x3ff1df=_0x3c9f8e=_0x15ed86[0x1],_0x58b0b9=(_0x15ed86[0x2]||'')['split']('.')['sort'](),_0x3ff1df){
_0x114535=_0xaaae7d['event']['special'][_0x3ff1df]||{

};
_0x3ff1df=(_0x118eec?_0x114535['delegateType']:_0x114535['bindType'])||_0x3ff1df;
_0x346d3a=_0x24940a[_0x3ff1df]||[];
_0x15ed86=_0x15ed86[0x2]&&RegExp('(^|\x5c.)'+_0x58b0b9['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x3ec22e=_0x2f074d=_0x346d3a['length'];
_0x2f074d--;
)_0x1ef7f0=_0x346d3a[_0x2f074d],!_0x5afdba&&_0x3c9f8e!==_0x1ef7f0['origType']||_0x1945d8&&_0x1945d8['guid']!==_0x1ef7f0['guid']||_0x15ed86&&!_0x15ed86['test'](_0x1ef7f0['namespace'])||_0x118eec&&_0x118eec!==_0x1ef7f0['selector']&&('**'!==_0x118eec||!_0x1ef7f0['selector'])||(_0x346d3a['splice'](_0x2f074d,0x1),_0x1ef7f0['selector']&&_0x346d3a['delegateCount']--,_0x114535['remove']&&_0x114535['remove']['call'](_0x1b26ce,_0x1ef7f0));
_0x3ec22e&&!_0x346d3a['length']&&(_0x114535['teardown']&&!0x1!==_0x114535['teardown']['call'](_0x1b26ce,_0x58b0b9,_0x7a120a['handle'])||_0xaaae7d['removeEvent'](_0x1b26ce,_0x3ff1df,_0x7a120a['handle']),delete _0x24940a[_0x3ff1df]);

}else for(_0x3ff1df in _0x24940a)_0xaaae7d['event']['remove'](_0x1b26ce,_0x3ff1df+_0x550125[_0x29fd57],_0x1945d8,_0x118eec,!0x0);
_0xaaae7d['isEmptyObject'](_0x24940a)&&_0x5ee094['remove'](_0x1b26ce,'handle\x20events');

}
},'dispatch':function(_0xe6940){
var _0x13a411=_0xaaae7d['event']['fix'](_0xe6940),_0x3db83f,_0x5c5816,_0x2dad05,_0x300eab,_0x3e6a8d,_0x49292e,_0x49e94b=Array(arguments['length']);
_0x5c5816=(_0x5ee094['get'](this,'events')||{

})[_0x13a411['type']]||[];
var _0x55d788=_0xaaae7d['event']['special'][_0x13a411['type']]||{

};
_0x49e94b[0x0]=_0x13a411;
for(_0x3db83f=0x1;
_0x3db83f<arguments['length'];
_0x3db83f++)_0x49e94b[_0x3db83f]=arguments[_0x3db83f];
if(_0x13a411['delegateTarget']=this,!_0x55d788['preDispatch']||!0x1!==_0x55d788['preDispatch']['call'](this,_0x13a411)){
_0x49292e=_0xaaae7d['event']['handlers']['call'](this,_0x13a411,_0x5c5816);
for(_0x3db83f=0x0;
(_0x300eab=_0x49292e[_0x3db83f++])&&!_0x13a411['isPropagationStopped']();
){
_0x13a411['currentTarget']=_0x300eab['elem'];
for(_0x5c5816=0x0;
(_0x3e6a8d=_0x300eab['handlers'][_0x5c5816++])&&!_0x13a411['isImmediatePropagationStopped']();
)_0x13a411['rnamespace']&&!_0x13a411['rnamespace']['test'](_0x3e6a8d['namespace'])||(_0x13a411['handleObj']=_0x3e6a8d,_0x13a411['data']=_0x3e6a8d['data'],_0x2dad05=((_0xaaae7d['event']['special'][_0x3e6a8d['origType']]||{

})['handle']||_0x3e6a8d['handler'])['apply'](_0x300eab['elem'],_0x49e94b),void 0x0!==_0x2dad05&&!0x1===(_0x13a411['result']=_0x2dad05)&&(_0x13a411['preventDefault'](),_0x13a411['stopPropagation']()));

}return _0x55d788['postDispatch']&&_0x55d788['postDispatch']['call'](this,_0x13a411),_0x13a411['result'];

}
},'handlers':function(_0x17a050,_0x425ae3){
var _0x28fd57,_0xdd00e,_0x374b42,_0x269704,_0x53dbd1,_0x37b702=[],_0x2f959b=_0x425ae3['delegateCount'],_0x4e5058=_0x17a050['target'];
if(_0x2f959b&&_0x4e5058['nodeType']&&!('click'===_0x17a050['type']&&0x1<=_0x17a050['button']))for(;
_0x4e5058!==this;
_0x4e5058=_0x4e5058['parentNode']||this)if(0x1===_0x4e5058['nodeType']&&('click'!==_0x17a050['type']||!0x0!==_0x4e5058['disabled'])){
_0x269704=[];
_0x53dbd1={

};
for(_0x28fd57=0x0;
_0x28fd57<_0x2f959b;
_0x28fd57++)_0xdd00e=_0x425ae3[_0x28fd57],_0x374b42=_0xdd00e['selector']+'\x20',void 0x0===_0x53dbd1[_0x374b42]&&(_0x53dbd1[_0x374b42]=_0xdd00e['needsContext']?-0x1<_0xaaae7d(_0x374b42,this)['index'](_0x4e5058):_0xaaae7d['find'](_0x374b42,this,null,[_0x4e5058])['length']),_0x53dbd1[_0x374b42]&&_0x269704['push'](_0xdd00e);
_0x269704['length']&&_0x37b702['push']({
'elem':_0x4e5058,'handlers':_0x269704
});

}return _0x4e5058=this,_0x2f959b<_0x425ae3['length']&&_0x37b702['push']({
'elem':_0x4e5058,'handlers':_0x425ae3['slice'](_0x2f959b)
}),_0x37b702;

},'addProp':function(_0x209a07,_0x3ba934){
Object['defineProperty'](_0xaaae7d['Event']['prototype'],_0x209a07,{
'enumerable':!0x0,'configurable':!0x0,'get':_0xaaae7d['isFunction'](_0x3ba934)?function(){
if(this['originalEvent'])return _0x3ba934(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x209a07];

},'set':function(_0x10ad04){
Object['defineProperty'](this,_0x209a07,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x10ad04
});

}
});

},'fix':function(_0x2a528b){
return _0x2a528b[_0xaaae7d['expando']]?_0x2a528b:new _0xaaae7d['Event'](_0x2a528b);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x23e749()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x23e749()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x3b4a99(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x4c9a13){
return _0x3b4a99(_0x4c9a13['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x5461f1){
void 0x0!==_0x5461f1['result']&&_0x5461f1['originalEvent']&&(_0x5461f1['originalEvent']['returnValue']=_0x5461f1['result']);

}
}
}
};
_0xaaae7d['removeEvent']=function(_0x198662,_0x499e76,_0x22d5ce){
_0x198662['removeEventListener']&&_0x198662['removeEventListener'](_0x499e76,_0x22d5ce);

};
_0xaaae7d['Event']=function(_0x57c4de,_0x29eba4){
return this instanceof _0xaaae7d['Event']?(_0x57c4de&&_0x57c4de['type']?(this['originalEvent']=_0x57c4de,this['type']=_0x57c4de['type'],this['isDefaultPrevented']=_0x57c4de['defaultPrevented']||void 0x0===_0x57c4de['defaultPrevented']&&!0x1===_0x57c4de['returnValue']?_0x584a50:_0x39158f,this['target']=_0x57c4de['target']&&0x3===_0x57c4de['target']['nodeType']?_0x57c4de['target']['parentNode']:_0x57c4de['target'],this['currentTarget']=_0x57c4de['currentTarget'],this['relatedTarget']=_0x57c4de['relatedTarget']):this['type']=_0x57c4de,_0x29eba4&&_0xaaae7d['extend'](this,_0x29eba4),this['timeStamp']=_0x57c4de&&_0x57c4de['timeStamp']||_0xaaae7d['now'](),void(this[_0xaaae7d['expando']]=!0x0)):new _0xaaae7d['Event'](_0x57c4de,_0x29eba4);

};
_0xaaae7d['Event']['prototype']={
'constructor':_0xaaae7d['Event'],'isDefaultPrevented':_0x39158f,'isPropagationStopped':_0x39158f,'isImmediatePropagationStopped':_0x39158f,'isSimulated':!0x1,'preventDefault':function(){
var _0x2d699d=this['originalEvent'];
this['isDefaultPrevented']=_0x584a50;
_0x2d699d&&!this['isSimulated']&&_0x2d699d['preventDefault']();

},'stopPropagation':function(){
var _0x2359dc=this['originalEvent'];
this['isPropagationStopped']=_0x584a50;
_0x2359dc&&!this['isSimulated']&&_0x2359dc['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x17cc7f=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x584a50;
_0x17cc7f&&!this['isSimulated']&&_0x17cc7f['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0xaaae7d['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x4d4d3f){
var _0x19295c=_0x4d4d3f['button'];
return null==_0x4d4d3f['which']&&_0x17d41f['test'](_0x4d4d3f['type'])?null!=_0x4d4d3f['charCode']?_0x4d4d3f['charCode']:_0x4d4d3f['keyCode']:!_0x4d4d3f['which']&&void 0x0!==_0x19295c&&_0x5f2f74['test'](_0x4d4d3f['type'])?0x1&_0x19295c?0x1:0x2&_0x19295c?0x3:0x4&_0x19295c?0x2:0x0:_0x4d4d3f['which'];

}
},_0xaaae7d['event']['addProp']);
_0xaaae7d['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0xa29244,_0x14992c){
_0xaaae7d['event']['special'][_0xa29244]={
'delegateType':_0x14992c,'bindType':_0x14992c,'handle':function(_0x38d090){
var _0x5307f9,_0x30faef=_0x38d090['relatedTarget'],_0xeae991=_0x38d090['handleObj'];
return _0x30faef&&(_0x30faef===this||_0xaaae7d['contains'](this,_0x30faef))||(_0x38d090['type']=_0xeae991['origType'],_0x5307f9=_0xeae991['handler']['apply'](this,arguments),_0x38d090['type']=_0x14992c),_0x5307f9;

}
};

});
_0xaaae7d['fn']['extend']({
'on':function(_0x277611,_0x576b4d,_0x5b0bec,_0x127598){
return _0x1a8aa1(this,_0x277611,_0x576b4d,_0x5b0bec,_0x127598);

},'one':function(_0x3bda6c,_0x507c78,_0x38fba8,_0x22c1bf){
return _0x1a8aa1(this,_0x3bda6c,_0x507c78,_0x38fba8,_0x22c1bf,0x1);

},'off':function(_0x30fade,_0x3e0b4a,_0x5926de){
var _0x4a962e,_0x4adcd6;
if(_0x30fade&&_0x30fade['preventDefault']&&_0x30fade['handleObj'])return _0x4a962e=_0x30fade['handleObj'],_0xaaae7d(_0x30fade['delegateTarget'])['off'](_0x4a962e['namespace']?_0x4a962e['origType']+'.'+_0x4a962e['namespace']:_0x4a962e['origType'],_0x4a962e['selector'],_0x4a962e['handler']),this;
if('object'==typeof _0x30fade){
for(_0x4adcd6 in _0x30fade)this['off'](_0x4adcd6,_0x3e0b4a,_0x30fade[_0x4adcd6]);
return this;

}return!0x1!==_0x3e0b4a&&'function'!=typeof _0x3e0b4a||(_0x5926de=_0x3e0b4a,_0x3e0b4a=void 0x0),!0x1===_0x5926de&&(_0x5926de=_0x39158f),this['each'](function(){
_0xaaae7d['event']['remove'](this,_0x30fade,_0x5926de,_0x3e0b4a);

});

}
});
var _0x1d91e3=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x3795c1=/<script|<style|<link/i,_0x1d9c85=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x47cd23=/^true\/(.*)/,_0x2e63ae=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0xaaae7d['extend']({
'htmlPrefilter':function(_0x307615){
return _0x307615['replace'](_0x1d91e3,'<$1></$2>');

},'clone':function(_0x4359a5,_0x5e108f,_0x446c7e){
var _0x1489c8,_0x5989b4,_0x5671a0,_0x205443,_0x4d9101=_0x4359a5['cloneNode'](!0x0),_0x974918=_0xaaae7d['contains'](_0x4359a5['ownerDocument'],_0x4359a5);
if(!_0x2a3756['noCloneChecked']&&!(0x1!==_0x4359a5['nodeType']&&0xb!==_0x4359a5['nodeType']||_0xaaae7d['isXMLDoc'](_0x4359a5))){
_0x205443=_0x17b41b(_0x4d9101);
_0x5671a0=_0x17b41b(_0x4359a5);
_0x1489c8=0x0;
for(_0x5989b4=_0x5671a0['length'];
_0x1489c8<_0x5989b4;
_0x1489c8++){
var _0x2c0851=_0x5671a0[_0x1489c8],_0x134afa=_0x205443[_0x1489c8],_0x7fbb0c=_0x134afa['nodeName']['toLowerCase']();
'input'===_0x7fbb0c&&_0x1636fa['test'](_0x2c0851['type'])?_0x134afa['checked']=_0x2c0851['checked']:'input'!==_0x7fbb0c&&'textarea'!==_0x7fbb0c||(_0x134afa['defaultValue']=_0x2c0851['defaultValue']);

}
}if(_0x5e108f)if(_0x446c7e){
_0x5671a0=_0x5671a0||_0x17b41b(_0x4359a5);
_0x205443=_0x205443||_0x17b41b(_0x4d9101);
_0x1489c8=0x0;
for(_0x5989b4=_0x5671a0['length'];
_0x1489c8<_0x5989b4;
_0x1489c8++)_0x9891ed(_0x5671a0[_0x1489c8],_0x205443[_0x1489c8]);

}else _0x9891ed(_0x4359a5,_0x4d9101);
return _0x205443=_0x17b41b(_0x4d9101,'script'),0x0<_0x205443['length']&&_0x4ca7fc(_0x205443,!_0x974918&&_0x17b41b(_0x4359a5,'script')),_0x4d9101;

},'cleanData':function(_0x375037){
for(var _0x6e9f69,_0x6e09ec,_0x3f24b8,_0x884d8=_0xaaae7d['event']['special'],_0x5bf392=0x0;
void 0x0!==(_0x6e09ec=_0x375037[_0x5bf392]);
_0x5bf392++)if(_0x3db8d7(_0x6e09ec)){
if(_0x6e9f69=_0x6e09ec[_0x5ee094['expando']]){
if(_0x6e9f69['events'])for(_0x3f24b8 in _0x6e9f69['events'])_0x884d8[_0x3f24b8]?_0xaaae7d['event']['remove'](_0x6e09ec,_0x3f24b8):_0xaaae7d['removeEvent'](_0x6e09ec,_0x3f24b8,_0x6e9f69['handle']);
_0x6e09ec[_0x5ee094['expando']]=void 0x0;

}_0x6e09ec[_0x4f8062['expando']]&&(_0x6e09ec[_0x4f8062['expando']]=void 0x0);

}
}
});
_0xaaae7d['fn']['extend']({
'detach':function(_0x11d58e){
return _0x126e11(this,_0x11d58e,!0x0);

},'remove':function(_0x4b2d77){
return _0x126e11(this,_0x4b2d77);

},'text':function(_0x2a0bce){
return _0x19e42f(this,function(_0x33c61d){
return void 0x0===_0x33c61d?_0xaaae7d['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x33c61d);

});

},null,_0x2a0bce,arguments['length']);

},'append':function(){
return _0x1a52ed(this,arguments,function(_0x199753){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x4be7f9(this,_0x199753)['appendChild'](_0x199753);

});

},'prepend':function(){
return _0x1a52ed(this,arguments,function(_0x236fa0){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x146cd5=_0x4be7f9(this,_0x236fa0);
_0x146cd5['insertBefore'](_0x236fa0,_0x146cd5['firstChild']);

}
});

},'before':function(){
return _0x1a52ed(this,arguments,function(_0x4d34c5){
this['parentNode']&&this['parentNode']['insertBefore'](_0x4d34c5,this);

});

},'after':function(){
return _0x1a52ed(this,arguments,function(_0x37a6a7){
this['parentNode']&&this['parentNode']['insertBefore'](_0x37a6a7,this['nextSibling']);

});

},'empty':function(){
for(var _0x275b9e,_0x11a411=0x0;
null!=(_0x275b9e=this[_0x11a411]);
_0x11a411++)0x1===_0x275b9e['nodeType']&&(_0xaaae7d['cleanData'](_0x17b41b(_0x275b9e,!0x1)),_0x275b9e['textContent']='');
return this;

},'clone':function(_0x42a46d,_0x32860a){
return _0x42a46d=null!=_0x42a46d&&_0x42a46d,_0x32860a=null==_0x32860a?_0x42a46d:_0x32860a,this['map'](function(){
return _0xaaae7d['clone'](this,_0x42a46d,_0x32860a);

});

},'html':function(_0x22621a){
return _0x19e42f(this,function(_0x151515){
var _0x1f7502=this[0x0]||{

},_0x27f895=0x0,_0x211d1b=this['length'];
if(void 0x0===_0x151515&&0x1===_0x1f7502['nodeType'])return _0x1f7502['innerHTML'];
if('string'==typeof _0x151515&&!_0x3795c1['test'](_0x151515)&&!_0x4cbecf[(_0x1a1c89['exec'](_0x151515)||['',''])[0x1]['toLowerCase']()]){
_0x151515=_0xaaae7d['htmlPrefilter'](_0x151515);
try{
for(;
_0x27f895<_0x211d1b;
_0x27f895++)_0x1f7502=this[_0x27f895]||{

},0x1===_0x1f7502['nodeType']&&(_0xaaae7d['cleanData'](_0x17b41b(_0x1f7502,!0x1)),_0x1f7502['innerHTML']=_0x151515);
_0x1f7502=0x0;

}catch(_0x14ac32){

}
}_0x1f7502&&this['empty']()['append'](_0x151515);

},null,_0x22621a,arguments['length']);

},'replaceWith':function(){
var _0x509244=[];
return _0x1a52ed(this,arguments,function(_0x448468){
var _0x3b7b5b=this['parentNode'];
0x0>_0xaaae7d['inArray'](this,_0x509244)&&(_0xaaae7d['cleanData'](_0x17b41b(this)),_0x3b7b5b&&_0x3b7b5b['replaceChild'](_0x448468,this));

},_0x509244);

}
});
_0xaaae7d['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x152161,_0x38a002){
_0xaaae7d['fn'][_0x152161]=function(_0x114f30){
for(var _0x216926=[],_0x17c3d3=_0xaaae7d(_0x114f30),_0x2b384f=_0x17c3d3['length']-0x1,_0x340d24=0x0;
_0x340d24<=_0x2b384f;
_0x340d24++)_0x114f30=_0x340d24===_0x2b384f?this:this['clone'](!0x0),_0xaaae7d(_0x17c3d3[_0x340d24])[_0x38a002](_0x114f30),_0x416976['apply'](_0x216926,_0x114f30['get']());
return this['pushStack'](_0x216926);

};

});
var _0x590cb7=/^margin/,_0x1f1ab5=RegExp('^('+_0x5866e8+')(?!px)[a-z%]+$','i'),_0x51218c=function(_0x13bc18){
var _0x3bea6b=_0x13bc18['ownerDocument']['defaultView'];
return _0x3bea6b&&_0x3bea6b['opener']||(_0x3bea6b=_0x5e79c5),_0x3bea6b['getComputedStyle'](_0x13bc18);

},_0xaa1831=function(){
if(_0x548962){
_0x548962['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x548962['innerHTML']='';
_0xcce7ee['appendChild'](_0x4f44e3);
var _0x446324=_0x5e79c5['getComputedStyle'](_0x548962);
_0x4502ea='1%'!==_0x446324['top'];
_0x23c3d0='2px'===_0x446324['marginLeft'];
_0x1dbcd2='4px'===_0x446324['width'];
_0x548962['style']['marginRight']='50%';
_0x5d5b3d='4px'===_0x446324['marginRight'];
_0xcce7ee['removeChild'](_0x4f44e3);
_0x548962=null;

}
},_0x4502ea,_0x1dbcd2,_0x5d5b3d,_0x23c3d0,_0x4f44e3=_0x244fd4['createElement']('div'),_0x548962=_0x244fd4['createElement']('div');
_0x548962['style']&&(_0x548962['style']['backgroundClip']='content-box',_0x548962['cloneNode'](!0x0)['style']['backgroundClip']='',_0x2a3756['clearCloneStyle']='content-box'===_0x548962['style']['backgroundClip'],_0x4f44e3['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x4f44e3['appendChild'](_0x548962),_0xaaae7d['extend'](_0x2a3756,{
'pixelPosition':function(){
return _0xaa1831(),_0x4502ea;

},'boxSizingReliable':function(){
return _0xaa1831(),_0x1dbcd2;

},'pixelMarginRight':function(){
return _0xaa1831(),_0x5d5b3d;

},'reliableMarginLeft':function(){
return _0xaa1831(),_0x23c3d0;

}
}));
!0x0;
var _0x40765a=/^(none|table(?!-c[ea]).+)/,_0x103a96=/^--/,_0x32f8d6={
'position':'absolute','visibility':'hidden','display':'block'
},_0x47466f={
'letterSpacing':'0','fontWeight':'400'
},_0x8bec60=['Webkit','Moz','ms'],_0x59db4e=_0x244fd4['createElement']('div')['style'];
_0xaaae7d['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x16081b,_0x4da64c){
if(_0x4da64c){
var _0x46b05c=_0x3ec3f1(_0x16081b,'opacity');
return''===_0x46b05c?'1':_0x46b05c;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x2cddb0,_0xc08009,_0x335023,_0xfe166a){
if(_0x2cddb0&&0x3!==_0x2cddb0['nodeType']&&0x8!==_0x2cddb0['nodeType']&&_0x2cddb0['style']){
var _0x365fd3,_0x381afe,_0x51116a,_0xb91555=_0xaaae7d['camelCase'](_0xc08009),_0x547854=_0x103a96['test'](_0xc08009),_0x34cf8e=_0x2cddb0['style'];
return _0x547854||(_0xc08009=_0x492849(_0xb91555)),_0x51116a=_0xaaae7d['cssHooks'][_0xc08009]||_0xaaae7d['cssHooks'][_0xb91555],void 0x0===_0x335023?_0x51116a&&'get'in _0x51116a&&void 0x0!==(_0x365fd3=_0x51116a['get'](_0x2cddb0,!0x1,_0xfe166a))?_0x365fd3:_0x34cf8e[_0xc08009]:(_0x381afe=typeof _0x335023,'string'===_0x381afe&&(_0x365fd3=_0x26a412['exec'](_0x335023))&&_0x365fd3[0x1]&&(_0x335023=_0x131cdc(_0x2cddb0,_0xc08009,_0x365fd3),_0x381afe='number'),null!=_0x335023&&_0x335023===_0x335023&&('number'===_0x381afe&&(_0x335023+=_0x365fd3&&_0x365fd3[0x3]||(_0xaaae7d['cssNumber'][_0xb91555]?'':'px')),_0x2a3756['clearCloneStyle']||''!==_0x335023||0x0!==_0xc08009['indexOf']('background')||(_0x34cf8e[_0xc08009]='inherit'),_0x51116a&&'set'in _0x51116a&&void 0x0===(_0x335023=_0x51116a['set'](_0x2cddb0,_0x335023,_0xfe166a))||(_0x547854?_0x34cf8e['setProperty'](_0xc08009,_0x335023):_0x34cf8e[_0xc08009]=_0x335023)),void 0x0);

}
},'css':function(_0x21ab17,_0x568c6b,_0x1225ae,_0xc56c57){
var _0x8cf8c5,_0x15b707,_0xcec81,_0x31fad3=_0xaaae7d['camelCase'](_0x568c6b);
return _0x103a96['test'](_0x568c6b)||(_0x568c6b=_0x492849(_0x31fad3)),_0xcec81=_0xaaae7d['cssHooks'][_0x568c6b]||_0xaaae7d['cssHooks'][_0x31fad3],_0xcec81&&'get'in _0xcec81&&(_0x8cf8c5=_0xcec81['get'](_0x21ab17,!0x0,_0x1225ae)),void 0x0===_0x8cf8c5&&(_0x8cf8c5=_0x3ec3f1(_0x21ab17,_0x568c6b,_0xc56c57)),'normal'===_0x8cf8c5&&_0x568c6b in _0x47466f&&(_0x8cf8c5=_0x47466f[_0x568c6b]),''===_0x1225ae||_0x1225ae?(_0x15b707=parseFloat(_0x8cf8c5),!0x0===_0x1225ae||isFinite(_0x15b707)?_0x15b707||0x0:_0x8cf8c5):_0x8cf8c5;

}
});
_0xaaae7d['each'](['height','width'],function(_0x50add5,_0x4abb37){
_0xaaae7d['cssHooks'][_0x4abb37]={
'get':function(_0x110f6a,_0x4daa22,_0x448770){
if(_0x4daa22)return!_0x40765a['test'](_0xaaae7d['css'](_0x110f6a,'display'))||_0x110f6a['getClientRects']()['length']&&_0x110f6a['getBoundingClientRect']()['width']?_0x1a0b72(_0x110f6a,_0x4abb37,_0x448770):_0x22393d(_0x110f6a,_0x32f8d6,function(){
return _0x1a0b72(_0x110f6a,_0x4abb37,_0x448770);

});

},'set':function(_0x436331,_0x27771f,_0x1d91ef){
var _0x253eb1,_0x2795da=_0x1d91ef&&_0x51218c(_0x436331);
_0x1d91ef=_0x1d91ef&&_0x22453c(_0x436331,_0x4abb37,_0x1d91ef,'border-box'===_0xaaae7d['css'](_0x436331,'boxSizing',!0x1,_0x2795da),_0x2795da);
return _0x1d91ef&&(_0x253eb1=_0x26a412['exec'](_0x27771f))&&'px'!==(_0x253eb1[0x3]||'px')&&(_0x436331['style'][_0x4abb37]=_0x27771f,_0x27771f=_0xaaae7d['css'](_0x436331,_0x4abb37)),_0x3d3d65(_0x436331,_0x27771f,_0x1d91ef);

}
};

});
_0xaaae7d['cssHooks']['marginLeft']=_0x3b11a3(_0x2a3756['reliableMarginLeft'],function(_0x13630f,_0x355f5f){
if(_0x355f5f)return(parseFloat(_0x3ec3f1(_0x13630f,'marginLeft'))||_0x13630f['getBoundingClientRect']()['left']-_0x22393d(_0x13630f,{
'marginLeft':0x0
},function(){
return _0x13630f['getBoundingClientRect']()['left'];

}))+'px';

});
_0xaaae7d['each']({
'margin':'','padding':'','border':'Width'
},function(_0x3ddd5d,_0x1b1a43){
_0xaaae7d['cssHooks'][_0x3ddd5d+_0x1b1a43]={
'expand':function(_0x36a1e0){
var _0x3e5a8b=0x0,_0x4f7f6b={

};
for(_0x36a1e0='string'==typeof _0x36a1e0?_0x36a1e0['split']('\x20'):[_0x36a1e0];
0x4>_0x3e5a8b;
_0x3e5a8b++)_0x4f7f6b[_0x3ddd5d+_0x42a087[_0x3e5a8b]+_0x1b1a43]=_0x36a1e0[_0x3e5a8b]||_0x36a1e0[_0x3e5a8b-0x2]||_0x36a1e0[0x0];
return _0x4f7f6b;

}
};
_0x590cb7['test'](_0x3ddd5d)||(_0xaaae7d['cssHooks'][_0x3ddd5d+_0x1b1a43]['set']=_0x3d3d65);

});
_0xaaae7d['fn']['extend']({
'css':function(_0x4dfe80,_0x5ff5af){
return _0x19e42f(this,function(_0x21074f,_0x545c37,_0x4e9b09){
var _0x9f9f35,_0x42cc39={

},_0x249e69=0x0;
if(Array['isArray'](_0x545c37)){
_0x4e9b09=_0x51218c(_0x21074f);
for(_0x9f9f35=_0x545c37['length'];
_0x249e69<_0x9f9f35;
_0x249e69++)_0x42cc39[_0x545c37[_0x249e69]]=_0xaaae7d['css'](_0x21074f,_0x545c37[_0x249e69],!0x1,_0x4e9b09);
return _0x42cc39;

}return void 0x0!==_0x4e9b09?_0xaaae7d['style'](_0x21074f,_0x545c37,_0x4e9b09):_0xaaae7d['css'](_0x21074f,_0x545c37);

},_0x4dfe80,_0x5ff5af,0x1<arguments['length']);

}
});
_0xaaae7d['Tween']=_0x2134d3;
_0x2134d3['prototype']={
'constructor':_0x2134d3,'init':function(_0x29a78f,_0xe41d9c,_0x15b32f,_0x30f552,_0x2ec9ed,_0x1e27da){
this['elem']=_0x29a78f;
this['prop']=_0x15b32f;
this['easing']=_0x2ec9ed||_0xaaae7d['easing']['_default'];
this['options']=_0xe41d9c;
this['start']=this['now']=this['cur']();
this['end']=_0x30f552;
this['unit']=_0x1e27da||(_0xaaae7d['cssNumber'][_0x15b32f]?'':'px');

},'cur':function(){
var _0x2b8438=_0x2134d3['propHooks'][this['prop']];
return _0x2b8438&&_0x2b8438['get']?_0x2b8438['get'](this):_0x2134d3['propHooks']['_default']['get'](this);

},'run':function(_0x56de89){
var _0x7a7b5a,_0x3bf28d=_0x2134d3['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x7a7b5a=_0xaaae7d['easing'][this['easing']](_0x56de89,this['options']['duration']*_0x56de89,0x0,0x1,this['options']['duration']):this['pos']=_0x7a7b5a=_0x56de89,this['now']=(this['end']-this['start'])*_0x7a7b5a+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x3bf28d&&_0x3bf28d['set']?_0x3bf28d['set'](this):_0x2134d3['propHooks']['_default']['set'](this),this;

}
};
_0x2134d3['prototype']['init']['prototype']=_0x2134d3['prototype'];
_0x2134d3['propHooks']={
'_default':{
'get':function(_0x1eb153){
var _0x49289d;
return 0x1!==_0x1eb153['elem']['nodeType']||null!=_0x1eb153['elem'][_0x1eb153['prop']]&&null==_0x1eb153['elem']['style'][_0x1eb153['prop']]?_0x1eb153['elem'][_0x1eb153['prop']]:(_0x49289d=_0xaaae7d['css'](_0x1eb153['elem'],_0x1eb153['prop'],''),_0x49289d&&'auto'!==_0x49289d?_0x49289d:0x0);

},'set':function(_0x415927){
_0xaaae7d['fx']['step'][_0x415927['prop']]?_0xaaae7d['fx']['step'][_0x415927['prop']](_0x415927):0x1!==_0x415927['elem']['nodeType']||null==_0x415927['elem']['style'][_0xaaae7d['cssProps'][_0x415927['prop']]]&&!_0xaaae7d['cssHooks'][_0x415927['prop']]?_0x415927['elem'][_0x415927['prop']]=_0x415927['now']:_0xaaae7d['style'](_0x415927['elem'],_0x415927['prop'],_0x415927['now']+_0x415927['unit']);

}
}
};
_0x2134d3['propHooks']['scrollTop']=_0x2134d3['propHooks']['scrollLeft']={
'set':function(_0x2e3724){
_0x2e3724['elem']['nodeType']&&_0x2e3724['elem']['parentNode']&&(_0x2e3724['elem'][_0x2e3724['prop']]=_0x2e3724['now']);

}
};
_0xaaae7d['easing']={
'linear':function(_0x57502b){
return _0x57502b;

},'swing':function(_0x5af36f){
return 0.5-Math['cos'](_0x5af36f*Math['PI'])/0x2;

},'_default':'swing'
};
_0xaaae7d['fx']=_0x2134d3['prototype']['init'];
_0xaaae7d['fx']['step']={

};
var _0x1ef131,_0x505149,_0x4730f5=/^(?:toggle|show|hide)$/,_0x3827c2=/queueHooks$/;
_0xaaae7d['Animation']=_0xaaae7d['extend'](_0x42b91a,{
'tweeners':{
'*':[function(_0x519358,_0x16b6a2){
var _0x3af0c3=this['createTween'](_0x519358,_0x16b6a2);
return _0x131cdc(_0x3af0c3['elem'],_0x519358,_0x26a412['exec'](_0x16b6a2),_0x3af0c3),_0x3af0c3;

}]
},'tweener':function(_0x92ce1a,_0x50ed07){
_0xaaae7d['isFunction'](_0x92ce1a)?(_0x50ed07=_0x92ce1a,_0x92ce1a=['*']):_0x92ce1a=_0x92ce1a['match'](_0x38b498);
for(var _0x31d338,_0x1722b3=0x0,_0xf1b7e4=_0x92ce1a['length'];
_0x1722b3<_0xf1b7e4;
_0x1722b3++)_0x31d338=_0x92ce1a[_0x1722b3],_0x42b91a['tweeners'][_0x31d338]=_0x42b91a['tweeners'][_0x31d338]||[],_0x42b91a['tweeners'][_0x31d338]['unshift'](_0x50ed07);

},'prefilters':[function(_0x4de8b0,_0x36c2a7,_0x259678){
var _0x1b9673,_0xe00694,_0x486642,_0x163663,_0x4db6d9,_0x3860f6,_0x28d875,_0x492cb8,_0x771b5a='width'in _0x36c2a7||'height'in _0x36c2a7,_0xe94282=this,_0x109d38={

},_0x34a5c7=_0x4de8b0['style'],_0xe218be=_0x4de8b0['nodeType']&&_0x10a949(_0x4de8b0),_0x548c46=_0x5ee094['get'](_0x4de8b0,'fxshow');
_0x259678['queue']||(_0x163663=_0xaaae7d['_queueHooks'](_0x4de8b0,'fx'),null==_0x163663['unqueued']&&(_0x163663['unqueued']=0x0,_0x4db6d9=_0x163663['empty']['fire'],_0x163663['empty']['fire']=function(){
_0x163663['unqueued']||_0x4db6d9();

}),_0x163663['unqueued']++,_0xe94282['always'](function(){
_0xe94282['always'](function(){
_0x163663['unqueued']--;
_0xaaae7d['queue'](_0x4de8b0,'fx')['length']||_0x163663['empty']['fire']();

});

}));
for(_0x1b9673 in _0x36c2a7)if(_0xe00694=_0x36c2a7[_0x1b9673],_0x4730f5['test'](_0xe00694)){
if(delete _0x36c2a7[_0x1b9673],_0x486642=_0x486642||'toggle'===_0xe00694,_0xe00694===(_0xe218be?'hide':'show')){
if('show'!==_0xe00694||!_0x548c46||void 0x0===_0x548c46[_0x1b9673])continue;
_0xe218be=!0x0;

}_0x109d38[_0x1b9673]=_0x548c46&&_0x548c46[_0x1b9673]||_0xaaae7d['style'](_0x4de8b0,_0x1b9673);

}if(_0x3860f6=!_0xaaae7d['isEmptyObject'](_0x36c2a7),_0x3860f6||!_0xaaae7d['isEmptyObject'](_0x109d38))for(_0x1b9673 in(_0x771b5a&&0x1===_0x4de8b0['nodeType']&&(_0x259678['overflow']=[_0x34a5c7['overflow'],_0x34a5c7['overflowX'],_0x34a5c7['overflowY']],_0x28d875=_0x548c46&&_0x548c46['display'],null==_0x28d875&&(_0x28d875=_0x5ee094['get'](_0x4de8b0,'display')),_0x492cb8=_0xaaae7d['css'](_0x4de8b0,'display'),'none'===_0x492cb8&&(_0x28d875?_0x492cb8=_0x28d875:(_0x3ab017([_0x4de8b0],!0x0),_0x28d875=_0x4de8b0['style']['display']||_0x28d875,_0x492cb8=_0xaaae7d['css'](_0x4de8b0,'display'),_0x3ab017([_0x4de8b0]))),('inline'===_0x492cb8||'inline-block'===_0x492cb8&&null!=_0x28d875)&&'none'===_0xaaae7d['css'](_0x4de8b0,'float')&&(_0x3860f6||(_0xe94282['done'](function(){
_0x34a5c7['display']=_0x28d875;

}),null==_0x28d875&&(_0x492cb8=_0x34a5c7['display'],_0x28d875='none'===_0x492cb8?'':_0x492cb8)),_0x34a5c7['display']='inline-block')),_0x259678['overflow']&&(_0x34a5c7['overflow']='hidden',_0xe94282['always'](function(){
_0x34a5c7['overflow']=_0x259678['overflow'][0x0];
_0x34a5c7['overflowX']=_0x259678['overflow'][0x1];
_0x34a5c7['overflowY']=_0x259678['overflow'][0x2];

})),_0x3860f6=!0x1,_0x109d38))_0x3860f6||(_0x548c46?'hidden'in _0x548c46&&(_0xe218be=_0x548c46['hidden']):_0x548c46=_0x5ee094['access'](_0x4de8b0,'fxshow',{
'display':_0x28d875
}),_0x486642&&(_0x548c46['hidden']=!_0xe218be),_0xe218be&&_0x3ab017([_0x4de8b0],!0x0),_0xe94282['done'](function(){
_0xe218be||_0x3ab017([_0x4de8b0]);
_0x5ee094['remove'](_0x4de8b0,'fxshow');
for(_0x1b9673 in _0x109d38)_0xaaae7d['style'](_0x4de8b0,_0x1b9673,_0x109d38[_0x1b9673]);

})),_0x3860f6=_0x139206(_0xe218be?_0x548c46[_0x1b9673]:0x0,_0x1b9673,_0xe94282),_0x1b9673 in _0x548c46||(_0x548c46[_0x1b9673]=_0x3860f6['start'],_0xe218be&&(_0x3860f6['end']=_0x3860f6['start'],_0x3860f6['start']=0x0));

}],'prefilter':function(_0x62aebb,_0x2a4d27){
_0x2a4d27?_0x42b91a['prefilters']['unshift'](_0x62aebb):_0x42b91a['prefilters']['push'](_0x62aebb);

}
});
_0xaaae7d['speed']=function(_0x145c2e,_0x485afc,_0x54352e){
var _0x4f51a1=_0x145c2e&&'object'==typeof _0x145c2e?_0xaaae7d['extend']({

},_0x145c2e):{
'complete':_0x54352e||!_0x54352e&&_0x485afc||_0xaaae7d['isFunction'](_0x145c2e)&&_0x145c2e,'duration':_0x145c2e,'easing':_0x54352e&&_0x485afc||_0x485afc&&!_0xaaae7d['isFunction'](_0x485afc)&&_0x485afc
};
return _0xaaae7d['fx']['off']?_0x4f51a1['duration']=0x0:'number'!=typeof _0x4f51a1['duration']&&(_0x4f51a1['duration']in _0xaaae7d['fx']['speeds']?_0x4f51a1['duration']=_0xaaae7d['fx']['speeds'][_0x4f51a1['duration']]:_0x4f51a1['duration']=_0xaaae7d['fx']['speeds']['_default']),null!=_0x4f51a1['queue']&&!0x0!==_0x4f51a1['queue']||(_0x4f51a1['queue']='fx'),_0x4f51a1['old']=_0x4f51a1['complete'],_0x4f51a1['complete']=function(){
_0xaaae7d['isFunction'](_0x4f51a1['old'])&&_0x4f51a1['old']['call'](this);
_0x4f51a1['queue']&&_0xaaae7d['dequeue'](this,_0x4f51a1['queue']);

},_0x4f51a1;

};
_0xaaae7d['fn']['extend']({
'fadeTo':function(_0x5ca115,_0xfdf79,_0x8fe53a,_0x125ec8){
return this['filter'](_0x10a949)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0xfdf79
},_0x5ca115,_0x8fe53a,_0x125ec8);

},'animate':function(_0x50799b,_0x9b6bd0,_0x320197,_0x15705a){
var _0x3e8dec=_0xaaae7d['isEmptyObject'](_0x50799b),_0x77765f=_0xaaae7d['speed'](_0x9b6bd0,_0x320197,_0x15705a);
_0x9b6bd0=function(){
var _0x21622a=_0x42b91a(this,_0xaaae7d['extend']({

},_0x50799b),_0x77765f);
(_0x3e8dec||_0x5ee094['get'](this,'finish'))&&_0x21622a['stop'](!0x0);

};
return _0x9b6bd0['finish']=_0x9b6bd0,_0x3e8dec||!0x1===_0x77765f['queue']?this['each'](_0x9b6bd0):this['queue'](_0x77765f['queue'],_0x9b6bd0);

},'stop':function(_0xacab50,_0xfa4c34,_0xda3316){
var _0xe56b1b=function(_0x15d5b6){
var _0x2dbfe1=_0x15d5b6['stop'];
delete _0x15d5b6['stop'];
_0x2dbfe1(_0xda3316);

};
return'string'!=typeof _0xacab50&&(_0xda3316=_0xfa4c34,_0xfa4c34=_0xacab50,_0xacab50=void 0x0),_0xfa4c34&&!0x1!==_0xacab50&&this['queue'](_0xacab50||'fx',[]),this['each'](function(){
var _0x54c676=!0x0,_0x546ce9=null!=_0xacab50&&_0xacab50+'queueHooks',_0x2e0f4d=_0xaaae7d['timers'],_0x46fcbd=_0x5ee094['get'](this);
if(_0x546ce9)_0x46fcbd[_0x546ce9]&&_0x46fcbd[_0x546ce9]['stop']&&_0xe56b1b(_0x46fcbd[_0x546ce9]);
else for(_0x546ce9 in _0x46fcbd)_0x46fcbd[_0x546ce9]&&_0x46fcbd[_0x546ce9]['stop']&&_0x3827c2['test'](_0x546ce9)&&_0xe56b1b(_0x46fcbd[_0x546ce9]);
for(_0x546ce9=_0x2e0f4d['length'];
_0x546ce9--;
)_0x2e0f4d[_0x546ce9]['elem']!==this||null!=_0xacab50&&_0x2e0f4d[_0x546ce9]['queue']!==_0xacab50||(_0x2e0f4d[_0x546ce9]['anim']['stop'](_0xda3316),_0x54c676=!0x1,_0x2e0f4d['splice'](_0x546ce9,0x1));
!_0x54c676&&_0xda3316||_0xaaae7d['dequeue'](this,_0xacab50);

});

},'finish':function(_0x422041){
return!0x1!==_0x422041&&(_0x422041=_0x422041||'fx'),this['each'](function(){
var _0x3341e4,_0x1644f8=_0x5ee094['get'](this),_0x35ffa4=_0x1644f8[_0x422041+'queue'];
_0x3341e4=_0x1644f8[_0x422041+'queueHooks'];
var _0x44d08d=_0xaaae7d['timers'],_0x28e2d4=_0x35ffa4?_0x35ffa4['length']:0x0;
_0x1644f8['finish']=!0x0;
_0xaaae7d['queue'](this,_0x422041,[]);
_0x3341e4&&_0x3341e4['stop']&&_0x3341e4['stop']['call'](this,!0x0);
for(_0x3341e4=_0x44d08d['length'];
_0x3341e4--;
)_0x44d08d[_0x3341e4]['elem']===this&&_0x44d08d[_0x3341e4]['queue']===_0x422041&&(_0x44d08d[_0x3341e4]['anim']['stop'](!0x0),_0x44d08d['splice'](_0x3341e4,0x1));
for(_0x3341e4=0x0;
_0x3341e4<_0x28e2d4;
_0x3341e4++)_0x35ffa4[_0x3341e4]&&_0x35ffa4[_0x3341e4]['finish']&&_0x35ffa4[_0x3341e4]['finish']['call'](this);
delete _0x1644f8['finish'];

});

}
});
_0xaaae7d['each'](['toggle','show','hide'],function(_0x447aa9,_0x59f5a7){
var _0x4c7ccd=_0xaaae7d['fn'][_0x59f5a7];
_0xaaae7d['fn'][_0x59f5a7]=function(_0x2ca7ba,_0x2905d9,_0x2e6098){
return null==_0x2ca7ba||'boolean'==typeof _0x2ca7ba?_0x4c7ccd['apply'](this,arguments):this['animate'](_0x2574ad(_0x59f5a7,!0x0),_0x2ca7ba,_0x2905d9,_0x2e6098);

};

});
_0xaaae7d['each']({
'slideDown':_0x2574ad('show'),'slideUp':_0x2574ad('hide'),'slideToggle':_0x2574ad('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x3c57ec,_0x1d0c24){
_0xaaae7d['fn'][_0x3c57ec]=function(_0x2072cf,_0x185c14,_0x3b8bed){
return this['animate'](_0x1d0c24,_0x2072cf,_0x185c14,_0x3b8bed);

};

});
_0xaaae7d['timers']=[];
_0xaaae7d['fx']['tick']=function(){
var _0x49729c,_0x20bde2=0x0,_0xdabcb9=_0xaaae7d['timers'];
for(_0x1ef131=_0xaaae7d['now']();
_0x20bde2<_0xdabcb9['length'];
_0x20bde2++)_0x49729c=_0xdabcb9[_0x20bde2],_0x49729c()||_0xdabcb9[_0x20bde2]!==_0x49729c||_0xdabcb9['splice'](_0x20bde2--,0x1);
_0xdabcb9['length']||_0xaaae7d['fx']['stop']();
_0x1ef131=void 0x0;

};
_0xaaae7d['fx']['timer']=function(_0x328c35){
_0xaaae7d['timers']['push'](_0x328c35);
_0xaaae7d['fx']['start']();

};
_0xaaae7d['fx']['interval']=0xd;
_0xaaae7d['fx']['start']=function(){
_0x505149||(_0x505149=!0x0,_0x9bfcaa());

};
_0xaaae7d['fx']['stop']=function(){
_0x505149=null;

};
_0xaaae7d['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0xaaae7d['fn']['delay']=function(_0x36c074,_0x4959f7){
return _0x36c074=_0xaaae7d['fx']?_0xaaae7d['fx']['speeds'][_0x36c074]||_0x36c074:_0x36c074,_0x4959f7=_0x4959f7||'fx',this['queue'](_0x4959f7,function(_0x212bdc,_0x251d64){
var _0x2cf261=_0x5e79c5['setTimeout'](_0x212bdc,_0x36c074);
_0x251d64['stop']=function(){
_0x5e79c5['clearTimeout'](_0x2cf261);

};

});

};
var _0x21e0c9=_0x244fd4['createElement']('input'),_0xdc2e21=_0x244fd4['createElement']('select')['appendChild'](_0x244fd4['createElement']('option'));
_0x21e0c9['type']='checkbox';
_0x2a3756['checkOn']=''!==_0x21e0c9['value'];
_0x2a3756['optSelected']=_0xdc2e21['selected'];
_0x21e0c9=_0x244fd4['createElement']('input');
_0x21e0c9['value']='t';
_0x21e0c9['type']='radio';
_0x2a3756['radioValue']='t'===_0x21e0c9['value'];
var _0x4092ea,_0x363ef7=_0xaaae7d['expr']['attrHandle'];
_0xaaae7d['fn']['extend']({
'attr':function(_0x238374,_0x3dd8f8){
return _0x19e42f(this,_0xaaae7d['attr'],_0x238374,_0x3dd8f8,0x1<arguments['length']);

},'removeAttr':function(_0x4d74e0){
return this['each'](function(){
_0xaaae7d['removeAttr'](this,_0x4d74e0);

});

}
});
_0xaaae7d['extend']({
'attr':function(_0x38936b,_0x10f3e6,_0x18cac8){
var _0x2330b0,_0x400f45,_0x224cad=_0x38936b['nodeType'];
if(0x3!==_0x224cad&&0x8!==_0x224cad&&0x2!==_0x224cad)return'undefined'==typeof _0x38936b['getAttribute']?_0xaaae7d['prop'](_0x38936b,_0x10f3e6,_0x18cac8):(0x1===_0x224cad&&_0xaaae7d['isXMLDoc'](_0x38936b)||(_0x400f45=_0xaaae7d['attrHooks'][_0x10f3e6['toLowerCase']()]||(_0xaaae7d['expr']['match']['bool']['test'](_0x10f3e6)?_0x4092ea:void 0x0)),void 0x0!==_0x18cac8?null===_0x18cac8?void _0xaaae7d['removeAttr'](_0x38936b,_0x10f3e6):_0x400f45&&'set'in _0x400f45&&void 0x0!==(_0x2330b0=_0x400f45['set'](_0x38936b,_0x18cac8,_0x10f3e6))?_0x2330b0:(_0x38936b['setAttribute'](_0x10f3e6,_0x18cac8+''),_0x18cac8):_0x400f45&&'get'in _0x400f45&&null!==(_0x2330b0=_0x400f45['get'](_0x38936b,_0x10f3e6))?_0x2330b0:(_0x2330b0=_0xaaae7d['find']['attr'](_0x38936b,_0x10f3e6),null==_0x2330b0?void 0x0:_0x2330b0));

},'attrHooks':{
'type':{
'set':function(_0x4f3301,_0x384520){
if(!_0x2a3756['radioValue']&&'radio'===_0x384520&&_0x3b4a99(_0x4f3301,'input')){
var _0x1b6553=_0x4f3301['value'];
return _0x4f3301['setAttribute']('type',_0x384520),_0x1b6553&&(_0x4f3301['value']=_0x1b6553),_0x384520;

}
}
}
},'removeAttr':function(_0x4b59ad,_0x42f7c7){
var _0x264ac0,_0x38c178=0x0,_0x3c5db6=_0x42f7c7&&_0x42f7c7['match'](_0x38b498);
if(_0x3c5db6&&0x1===_0x4b59ad['nodeType'])for(;
_0x264ac0=_0x3c5db6[_0x38c178++];
)_0x4b59ad['removeAttribute'](_0x264ac0);

}
});
_0x4092ea={
'set':function(_0x427760,_0x445be4,_0x141dc3){
return!0x1===_0x445be4?_0xaaae7d['removeAttr'](_0x427760,_0x141dc3):_0x427760['setAttribute'](_0x141dc3,_0x141dc3),_0x141dc3;

}
};
_0xaaae7d['each'](_0xaaae7d['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x4ed3b1,_0x1886e6){
var _0x1e8319=_0x363ef7[_0x1886e6]||_0xaaae7d['find']['attr'];
_0x363ef7[_0x1886e6]=function(_0x5ba86d,_0x16724e,_0x33367a){
var _0xebe937,_0x44a8ea,_0x4aa2f2=_0x16724e['toLowerCase']();
return _0x33367a||(_0x44a8ea=_0x363ef7[_0x4aa2f2],_0x363ef7[_0x4aa2f2]=_0xebe937,_0xebe937=null!=_0x1e8319(_0x5ba86d,_0x16724e,_0x33367a)?_0x4aa2f2:null,_0x363ef7[_0x4aa2f2]=_0x44a8ea),_0xebe937;

};

});
var _0x43b5e7=/^(?:input|select|textarea|button)$/i,_0x440291=/^(?:a|area)$/i;
_0xaaae7d['fn']['extend']({
'prop':function(_0x1ed087,_0x39939c){
return _0x19e42f(this,_0xaaae7d['prop'],_0x1ed087,_0x39939c,0x1<arguments['length']);

},'removeProp':function(_0x5d0b46){
return this['each'](function(){
delete this[_0xaaae7d['propFix'][_0x5d0b46]||_0x5d0b46];

});

}
});
_0xaaae7d['extend']({
'prop':function(_0x311ec8,_0x5bc257,_0x4bc0c9){
var _0x554c55,_0x467b58,_0x3b279d=_0x311ec8['nodeType'];
if(0x3!==_0x3b279d&&0x8!==_0x3b279d&&0x2!==_0x3b279d)return 0x1===_0x3b279d&&_0xaaae7d['isXMLDoc'](_0x311ec8)||(_0x5bc257=_0xaaae7d['propFix'][_0x5bc257]||_0x5bc257,_0x467b58=_0xaaae7d['propHooks'][_0x5bc257]),void 0x0!==_0x4bc0c9?_0x467b58&&'set'in _0x467b58&&void 0x0!==(_0x554c55=_0x467b58['set'](_0x311ec8,_0x4bc0c9,_0x5bc257))?_0x554c55:_0x311ec8[_0x5bc257]=_0x4bc0c9:_0x467b58&&'get'in _0x467b58&&null!==(_0x554c55=_0x467b58['get'](_0x311ec8,_0x5bc257))?_0x554c55:_0x311ec8[_0x5bc257];

},'propHooks':{
'tabIndex':{
'get':function(_0x440094){
var _0x572a28=_0xaaae7d['find']['attr'](_0x440094,'tabindex');
return _0x572a28?parseInt(_0x572a28,0xa):_0x43b5e7['test'](_0x440094['nodeName'])||_0x440291['test'](_0x440094['nodeName'])&&_0x440094['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x2a3756['optSelected']||(_0xaaae7d['propHooks']['selected']={
'get':function(_0x3f547e){
_0x3f547e=_0x3f547e['parentNode'];
return _0x3f547e&&_0x3f547e['parentNode']&&_0x3f547e['parentNode']['selectedIndex'],null;

},'set':function(_0x273d7d){
_0x273d7d=_0x273d7d['parentNode'];
_0x273d7d&&(_0x273d7d['selectedIndex'],_0x273d7d['parentNode']&&_0x273d7d['parentNode']['selectedIndex']);

}
});
_0xaaae7d['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0xaaae7d['propFix'][this['toLowerCase']()]=this;

});
_0xaaae7d['fn']['extend']({
'addClass':function(_0x4eea9c){
var _0x4595c4,_0x13d428,_0x2e7ea5,_0x470e26,_0x5940a9,_0x377cfc,_0x375b76=0x0;
if(_0xaaae7d['isFunction'](_0x4eea9c))return this['each'](function(_0x178428){
_0xaaae7d(this)['addClass'](_0x4eea9c['call'](this,_0x178428,_0x474dfe(this)));

});
if('string'==typeof _0x4eea9c&&_0x4eea9c)for(_0x4595c4=_0x4eea9c['match'](_0x38b498)||[];
_0x13d428=this[_0x375b76++];
)if(_0x470e26=_0x474dfe(_0x13d428),_0x2e7ea5=0x1===_0x13d428['nodeType']&&'\x20'+_0x199230(_0x470e26)+'\x20'){
for(_0x377cfc=0x0;
_0x5940a9=_0x4595c4[_0x377cfc++];
)0x0>_0x2e7ea5['indexOf']('\x20'+_0x5940a9+'\x20')&&(_0x2e7ea5+=_0x5940a9+'\x20');
_0x2e7ea5=_0x199230(_0x2e7ea5);
_0x470e26!==_0x2e7ea5&&_0x13d428['setAttribute']('class',_0x2e7ea5);

}return this;

},'removeClass':function(_0x3e8bfb){
var _0x252be9,_0xac31a9,_0x4dc7b3,_0x586539,_0x3e5212,_0x13b003,_0xea2547=0x0;
if(_0xaaae7d['isFunction'](_0x3e8bfb))return this['each'](function(_0x2e2487){
_0xaaae7d(this)['removeClass'](_0x3e8bfb['call'](this,_0x2e2487,_0x474dfe(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3e8bfb&&_0x3e8bfb)for(_0x252be9=_0x3e8bfb['match'](_0x38b498)||[];
_0xac31a9=this[_0xea2547++];
)if(_0x586539=_0x474dfe(_0xac31a9),_0x4dc7b3=0x1===_0xac31a9['nodeType']&&'\x20'+_0x199230(_0x586539)+'\x20'){
for(_0x13b003=0x0;
_0x3e5212=_0x252be9[_0x13b003++];
)for(;
-0x1<_0x4dc7b3['indexOf']('\x20'+_0x3e5212+'\x20');
)_0x4dc7b3=_0x4dc7b3['replace']('\x20'+_0x3e5212+'\x20','\x20');
_0x4dc7b3=_0x199230(_0x4dc7b3);
_0x586539!==_0x4dc7b3&&_0xac31a9['setAttribute']('class',_0x4dc7b3);

}return this;

},'toggleClass':function(_0x371f3a,_0xf048c3){
var _0x2fc450=typeof _0x371f3a;
return'boolean'==typeof _0xf048c3&&'string'===_0x2fc450?_0xf048c3?this['addClass'](_0x371f3a):this['removeClass'](_0x371f3a):_0xaaae7d['isFunction'](_0x371f3a)?this['each'](function(_0xc6fcd7){
_0xaaae7d(this)['toggleClass'](_0x371f3a['call'](this,_0xc6fcd7,_0x474dfe(this),_0xf048c3),_0xf048c3);

}):this['each'](function(){
var _0x3f5dce,_0x153ae8,_0x5618fe,_0x3aca84;
if('string'===_0x2fc450){
_0x153ae8=0x0;
_0x5618fe=_0xaaae7d(this);
for(_0x3aca84=_0x371f3a['match'](_0x38b498)||[];
_0x3f5dce=_0x3aca84[_0x153ae8++];
)_0x5618fe['hasClass'](_0x3f5dce)?_0x5618fe['removeClass'](_0x3f5dce):_0x5618fe['addClass'](_0x3f5dce);

}else void 0x0!==_0x371f3a&&'boolean'!==_0x2fc450||(_0x3f5dce=_0x474dfe(this),_0x3f5dce&&_0x5ee094['set'](this,'__className__',_0x3f5dce),this['setAttribute']&&this['setAttribute']('class',_0x3f5dce||!0x1===_0x371f3a?'':_0x5ee094['get'](this,'__className__')||''));

});

},'hasClass':function(_0x181fdd){
var _0x1cc4a4,_0x57cdd3=0x0;
for(_0x181fdd='\x20'+_0x181fdd+'\x20';
_0x1cc4a4=this[_0x57cdd3++];
)if(0x1===_0x1cc4a4['nodeType']&&-0x1<('\x20'+_0x199230(_0x474dfe(_0x1cc4a4))+'\x20')['indexOf'](_0x181fdd))return!0x0;
return!0x1;

}
});
var _0x2bf31d=/\r/g;
_0xaaae7d['fn']['extend']({
'val':function(_0x1b007a){
var _0x59c43f,_0x19872e,_0x4302a3,_0x34510d=this[0x0];
if(arguments['length'])return _0x4302a3=_0xaaae7d['isFunction'](_0x1b007a),this['each'](function(_0x472f00){
var _0x1975e3;
0x1===this['nodeType']&&(_0x1975e3=_0x4302a3?_0x1b007a['call'](this,_0x472f00,_0xaaae7d(this)['val']()):_0x1b007a,null==_0x1975e3?_0x1975e3='':'number'==typeof _0x1975e3?_0x1975e3+='':Array['isArray'](_0x1975e3)&&(_0x1975e3=_0xaaae7d['map'](_0x1975e3,function(_0x59fda6){
return null==_0x59fda6?'':_0x59fda6+'';

})),_0x59c43f=_0xaaae7d['valHooks'][this['type']]||_0xaaae7d['valHooks'][this['nodeName']['toLowerCase']()],_0x59c43f&&'set'in _0x59c43f&&void 0x0!==_0x59c43f['set'](this,_0x1975e3,'value')||(this['value']=_0x1975e3));

});
if(_0x34510d)return _0x59c43f=_0xaaae7d['valHooks'][_0x34510d['type']]||_0xaaae7d['valHooks'][_0x34510d['nodeName']['toLowerCase']()],_0x59c43f&&'get'in _0x59c43f&&void 0x0!==(_0x19872e=_0x59c43f['get'](_0x34510d,'value'))?_0x19872e:(_0x19872e=_0x34510d['value'],'string'==typeof _0x19872e?_0x19872e['replace'](_0x2bf31d,''):null==_0x19872e?'':_0x19872e);

}
});
_0xaaae7d['extend']({
'valHooks':{
'option':{
'get':function(_0x579565){
var _0x58c005=_0xaaae7d['find']['attr'](_0x579565,'value');
return null!=_0x58c005?_0x58c005:_0x199230(_0xaaae7d['text'](_0x579565));

}
},'select':{
'get':function(_0x205b99){
var _0x5c68c6,_0x3000e6,_0x1e0c3c=_0x205b99['options'],_0x1362d1=_0x205b99['selectedIndex'],_0x21e213='select-one'===_0x205b99['type'],_0x242e48=_0x21e213?null:[],_0x27fba2=_0x21e213?_0x1362d1+0x1:_0x1e0c3c['length'];
for(_0x3000e6=0x0>_0x1362d1?_0x27fba2:_0x21e213?_0x1362d1:0x0;
_0x3000e6<_0x27fba2;
_0x3000e6++)if(_0x5c68c6=_0x1e0c3c[_0x3000e6],(_0x5c68c6['selected']||_0x3000e6===_0x1362d1)&&!_0x5c68c6['disabled']&&(!_0x5c68c6['parentNode']['disabled']||!_0x3b4a99(_0x5c68c6['parentNode'],'optgroup'))){
if(_0x205b99=_0xaaae7d(_0x5c68c6)['val'](),_0x21e213)return _0x205b99;
_0x242e48['push'](_0x205b99);

}return _0x242e48;

},'set':function(_0x199b5b,_0x1ad16f){
for(var _0x4f124c,_0x1c36cc,_0x30e81f=_0x199b5b['options'],_0xf68516=_0xaaae7d['makeArray'](_0x1ad16f),_0x58d565=_0x30e81f['length'];
_0x58d565--;
)_0x1c36cc=_0x30e81f[_0x58d565],(_0x1c36cc['selected']=-0x1<_0xaaae7d['inArray'](_0xaaae7d['valHooks']['option']['get'](_0x1c36cc),_0xf68516))&&(_0x4f124c=!0x0);
return _0x4f124c||(_0x199b5b['selectedIndex']=-0x1),_0xf68516;

}
}
}
});
_0xaaae7d['each'](['radio','checkbox'],function(){
_0xaaae7d['valHooks'][this]={
'set':function(_0x151abf,_0x3b7e0f){
if(Array['isArray'](_0x3b7e0f))return _0x151abf['checked']=-0x1<_0xaaae7d['inArray'](_0xaaae7d(_0x151abf)['val'](),_0x3b7e0f);

}
};
_0x2a3756['checkOn']||(_0xaaae7d['valHooks'][this]['get']=function(_0x55ea32){
return null===_0x55ea32['getAttribute']('value')?'on':_0x55ea32['value'];

});

});
var _0xbe0507=/^(?:focusinfocus|focusoutblur)$/;
_0xaaae7d['extend'](_0xaaae7d['event'],{
'trigger':function(_0x14e6c3,_0x435614,_0x589977,_0x452a00){
var _0x3e6228,_0x4ef98c,_0x3c6118,_0x516902,_0x324552,_0x23430c,_0x5a2132,_0x1ea07d=[_0x589977||_0x244fd4],_0x48e15b=_0x3e346d['call'](_0x14e6c3,'type')?_0x14e6c3['type']:_0x14e6c3;
_0x3e6228=_0x3e346d['call'](_0x14e6c3,'namespace')?_0x14e6c3['namespace']['split']('.'):[];
if(_0x4ef98c=_0x3c6118=_0x589977=_0x589977||_0x244fd4,0x3!==_0x589977['nodeType']&&0x8!==_0x589977['nodeType']&&!_0xbe0507['test'](_0x48e15b+_0xaaae7d['event']['triggered'])&&(-0x1<_0x48e15b['indexOf']('.')&&(_0x3e6228=_0x48e15b['split']('.'),_0x48e15b=_0x3e6228['shift'](),_0x3e6228['sort']()),_0x324552=0x0>_0x48e15b['indexOf'](':')&&'on'+_0x48e15b,_0x14e6c3=_0x14e6c3[_0xaaae7d['expando']]?_0x14e6c3:new _0xaaae7d['Event'](_0x48e15b,'object'==typeof _0x14e6c3&&_0x14e6c3),_0x14e6c3['isTrigger']=_0x452a00?0x2:0x3,_0x14e6c3['namespace']=_0x3e6228['join']('.'),_0x14e6c3['rnamespace']=_0x14e6c3['namespace']?RegExp('(^|\x5c.)'+_0x3e6228['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x14e6c3['result']=void 0x0,_0x14e6c3['target']||(_0x14e6c3['target']=_0x589977),_0x435614=null==_0x435614?[_0x14e6c3]:_0xaaae7d['makeArray'](_0x435614,[_0x14e6c3]),_0x5a2132=_0xaaae7d['event']['special'][_0x48e15b]||{

},_0x452a00||!_0x5a2132['trigger']||!0x1!==_0x5a2132['trigger']['apply'](_0x589977,_0x435614))){
if(!_0x452a00&&!_0x5a2132['noBubble']&&!_0xaaae7d['isWindow'](_0x589977)){
_0x516902=_0x5a2132['delegateType']||_0x48e15b;
for(_0xbe0507['test'](_0x516902+_0x48e15b)||(_0x4ef98c=_0x4ef98c['parentNode']);
_0x4ef98c;
_0x4ef98c=_0x4ef98c['parentNode'])_0x1ea07d['push'](_0x4ef98c),_0x3c6118=_0x4ef98c;
_0x3c6118===(_0x589977['ownerDocument']||_0x244fd4)&&_0x1ea07d['push'](_0x3c6118['defaultView']||_0x3c6118['parentWindow']||_0x5e79c5);

}for(_0x3e6228=0x0;
(_0x4ef98c=_0x1ea07d[_0x3e6228++])&&!_0x14e6c3['isPropagationStopped']();
)_0x14e6c3['type']=0x1<_0x3e6228?_0x516902:_0x5a2132['bindType']||_0x48e15b,(_0x23430c=(_0x5ee094['get'](_0x4ef98c,'events')||{

})[_0x14e6c3['type']]&&_0x5ee094['get'](_0x4ef98c,'handle'))&&_0x23430c['apply'](_0x4ef98c,_0x435614),(_0x23430c=_0x324552&&_0x4ef98c[_0x324552])&&_0x23430c['apply']&&_0x3db8d7(_0x4ef98c)&&(_0x14e6c3['result']=_0x23430c['apply'](_0x4ef98c,_0x435614),!0x1===_0x14e6c3['result']&&_0x14e6c3['preventDefault']());
return _0x14e6c3['type']=_0x48e15b,_0x452a00||_0x14e6c3['isDefaultPrevented']()||_0x5a2132['_default']&&!0x1!==_0x5a2132['_default']['apply'](_0x1ea07d['pop'](),_0x435614)||!_0x3db8d7(_0x589977)||_0x324552&&_0xaaae7d['isFunction'](_0x589977[_0x48e15b])&&!_0xaaae7d['isWindow'](_0x589977)&&(_0x3c6118=_0x589977[_0x324552],_0x3c6118&&(_0x589977[_0x324552]=null),_0xaaae7d['event']['triggered']=_0x48e15b,_0x589977[_0x48e15b](),_0xaaae7d['event']['triggered']=void 0x0,_0x3c6118&&(_0x589977[_0x324552]=_0x3c6118)),_0x14e6c3['result'];

}
},'simulate':function(_0x5e0d70,_0x2b41de,_0x26a974){
_0x5e0d70=_0xaaae7d['extend'](new _0xaaae7d['Event'](),_0x26a974,{
'type':_0x5e0d70,'isSimulated':!0x0
});
_0xaaae7d['event']['trigger'](_0x5e0d70,null,_0x2b41de);

}
});
_0xaaae7d['fn']['extend']({
'trigger':function(_0x22575a,_0x3b8363){
return this['each'](function(){
_0xaaae7d['event']['trigger'](_0x22575a,_0x3b8363,this);

});

},'triggerHandler':function(_0x48426f,_0x1486a7){
var _0x159931=this[0x0];
if(_0x159931)return _0xaaae7d['event']['trigger'](_0x48426f,_0x1486a7,_0x159931,!0x0);

}
});
_0xaaae7d['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x1a4104,_0x5251c6){
_0xaaae7d['fn'][_0x5251c6]=function(_0x5417c5,_0x2e409){
return 0x0<arguments['length']?this['on'](_0x5251c6,null,_0x5417c5,_0x2e409):this['trigger'](_0x5251c6);

};

});
_0xaaae7d['fn']['extend']({
'hover':function(_0x3cca99,_0x2cdbb5){
return this['mouseenter'](_0x3cca99)['mouseleave'](_0x2cdbb5||_0x3cca99);

}
});
_0x2a3756['focusin']='onfocusin'in _0x5e79c5;
_0x2a3756['focusin']||_0xaaae7d['each']({
'focus':'focusin','blur':'focusout'
},function(_0x164bbd,_0x56f62e){
var _0x3ef3fd=function(_0x1a2aa6){
_0xaaae7d['event']['simulate'](_0x56f62e,_0x1a2aa6['target'],_0xaaae7d['event']['fix'](_0x1a2aa6));

};
_0xaaae7d['event']['special'][_0x56f62e]={
'setup':function(){
var _0x5a2716=this['ownerDocument']||this,_0x2ab3e=_0x5ee094['access'](_0x5a2716,_0x56f62e);
_0x2ab3e||_0x5a2716['addEventListener'](_0x164bbd,_0x3ef3fd,!0x0);
_0x5ee094['access'](_0x5a2716,_0x56f62e,(_0x2ab3e||0x0)+0x1);

},'teardown':function(){
var _0x87e1cb=this['ownerDocument']||this,_0x9b8a47=_0x5ee094['access'](_0x87e1cb,_0x56f62e)-0x1;
_0x9b8a47?_0x5ee094['access'](_0x87e1cb,_0x56f62e,_0x9b8a47):(_0x87e1cb['removeEventListener'](_0x164bbd,_0x3ef3fd,!0x0),_0x5ee094['remove'](_0x87e1cb,_0x56f62e));

}
};

});
var _0x459ea1=_0x5e79c5['location'],_0x5063b7=_0xaaae7d['now'](),_0x444a2c=/\?/;
_0xaaae7d['parseXML']=function(_0x369835){
var _0x3cf200;
if(!_0x369835||'string'!=typeof _0x369835)return null;
try{
_0x3cf200=new _0x5e79c5['DOMParser']()['parseFromString'](_0x369835,'text/xml');

}catch(_0x574330){
_0x3cf200=void 0x0;

}return _0x3cf200&&!_0x3cf200['getElementsByTagName']('parsererror')['length']||_0xaaae7d['error']('Invalid\x20XML:\x20'+_0x369835),_0x3cf200;

};
var _0x212164=/\[\]$/,_0x5d67a4=/\r?\n/g,_0x2cc4ce=/^(?:submit|button|image|reset|file)$/i,_0x5a9569=/^(?:input|select|textarea|keygen)/i;
_0xaaae7d['param']=function(_0x19f41a,_0x48f9d4){
var _0x556c2f,_0x5044d7=[],_0x443bf6=function(_0x1fecd2,_0x456b67){
var _0x122e57=_0xaaae7d['isFunction'](_0x456b67)?_0x456b67():_0x456b67;
_0x5044d7[_0x5044d7['length']]=encodeURIComponent(_0x1fecd2)+'='+encodeURIComponent(null==_0x122e57?'':_0x122e57);

};
if(Array['isArray'](_0x19f41a)||_0x19f41a['jquery']&&!_0xaaae7d['isPlainObject'](_0x19f41a))_0xaaae7d['each'](_0x19f41a,function(){
_0x443bf6(this['name'],this['value']);

});
else for(_0x556c2f in _0x19f41a)_0x131ed4(_0x556c2f,_0x19f41a[_0x556c2f],_0x48f9d4,_0x443bf6);
return _0x5044d7['join']('&');

};
_0xaaae7d['fn']['extend']({
'serialize':function(){
return _0xaaae7d['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0xa8acd6=_0xaaae7d['prop'](this,'elements');
return _0xa8acd6?_0xaaae7d['makeArray'](_0xa8acd6):this;

})['filter'](function(){
var _0x4050b4=this['type'];
return this['name']&&!_0xaaae7d(this)['is'](':disabled')&&_0x5a9569['test'](this['nodeName'])&&!_0x2cc4ce['test'](_0x4050b4)&&(this['checked']||!_0x1636fa['test'](_0x4050b4));

})['map'](function(_0x4e306f,_0x343ab5){
var _0x14b16c=_0xaaae7d(this)['val']();
return null==_0x14b16c?null:Array['isArray'](_0x14b16c)?_0xaaae7d['map'](_0x14b16c,function(_0x48c4d){
return{
'name':_0x343ab5['name'],'value':_0x48c4d['replace'](_0x5d67a4,'\x0d\x0a')
};

}):{
'name':_0x343ab5['name'],'value':_0x14b16c['replace'](_0x5d67a4,'\x0d\x0a')
};

})['get']();

}
});
var _0x138367=/%20/g,_0x181ece=/#.*$/,_0x59a4e4=/([?&])_=[^&]*/,_0x234d00=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x4784ba=/^(?:GET|HEAD)$/,_0x2606c2=/^\/\//,_0xe1b21b={

},_0x363502={

},_0x203219='*/'['concat']('*'),_0x21f1db=_0x244fd4['createElement']('a');
_0x21f1db['href']=_0x459ea1['href'];
_0xaaae7d['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x459ea1['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x459ea1['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x203219,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0xaaae7d['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x43dece,_0x57dad5){
return _0x57dad5?_0x2ab961(_0x2ab961(_0x43dece,_0xaaae7d['ajaxSettings']),_0x57dad5):_0x2ab961(_0xaaae7d['ajaxSettings'],_0x43dece);

},'ajaxPrefilter':_0x57a009(_0xe1b21b),'ajaxTransport':_0x57a009(_0x363502),'ajax':function(_0x30c94b,_0x5e957e){
function _0x31d3e9(_0x43c654,_0x2e9c54,_0x4bacde,_0x2f16d5){
var _0x14b982,_0x2723fa,_0xd3d333,_0x3a3a9e,_0x564170=_0x2e9c54;
if(!_0xde58dd){
_0xde58dd=!0x0;
_0x34e9dc&&_0x5e79c5['clearTimeout'](_0x34e9dc);
_0xb00580=void 0x0;
_0x11913b=_0x2f16d5||'';
_0x2674c0['readyState']=0x0<_0x43c654?0x4:0x0;
_0x2f16d5=0xc8<=_0x43c654&&0x12c>_0x43c654||0x130===_0x43c654;
if(_0x4bacde){
_0xd3d333=_0x136f40;
for(var _0xfe5d4a=_0x2674c0,_0x5c1c15,_0x4c3907,_0xe0bba4,_0x4fad6e,_0x25951c=_0xd3d333['contents'],_0x3fef30=_0xd3d333['dataTypes'];
'*'===_0x3fef30[0x0];
)_0x3fef30['shift'](),void 0x0===_0x5c1c15&&(_0x5c1c15=_0xd3d333['mimeType']||_0xfe5d4a['getResponseHeader']('Content-Type'));
if(_0x5c1c15)for(_0x4c3907 in _0x25951c)if(_0x25951c[_0x4c3907]&&_0x25951c[_0x4c3907]['test'](_0x5c1c15)){
_0x3fef30['unshift'](_0x4c3907);
break;

}if(_0x3fef30[0x0]in _0x4bacde)_0xe0bba4=_0x3fef30[0x0];
else{
for(_0x4c3907 in _0x4bacde){
if(!_0x3fef30[0x0]||_0xd3d333['converters'][_0x4c3907+'\x20'+_0x3fef30[0x0]]){
_0xe0bba4=_0x4c3907;
break;

}_0x4fad6e||(_0x4fad6e=_0x4c3907);

}_0xe0bba4=_0xe0bba4||_0x4fad6e;

}_0xd3d333=_0x4bacde=_0xe0bba4?(_0xe0bba4!==_0x3fef30[0x0]&&_0x3fef30['unshift'](_0xe0bba4),_0x4bacde[_0xe0bba4]):void 0x0;

}var _0x19f21c;
_0x709217:{
_0x4bacde=_0x136f40;
_0x5c1c15=_0xd3d333;
_0x4c3907=_0x2674c0;
_0xe0bba4=_0x2f16d5;
var _0x593016,_0x1e6b0c,_0x2966a1;
_0xd3d333={

};
_0xfe5d4a=_0x4bacde['dataTypes']['slice']();
if(_0xfe5d4a[0x1])for(_0x593016 in _0x4bacde['converters'])_0xd3d333[_0x593016['toLowerCase']()]=_0x4bacde['converters'][_0x593016];
for(_0x4fad6e=_0xfe5d4a['shift']();
_0x4fad6e;
)if(_0x4bacde['responseFields'][_0x4fad6e]&&(_0x4c3907[_0x4bacde['responseFields'][_0x4fad6e]]=_0x5c1c15),!_0x2966a1&&_0xe0bba4&&_0x4bacde['dataFilter']&&(_0x5c1c15=_0x4bacde['dataFilter'](_0x5c1c15,_0x4bacde['dataType'])),_0x2966a1=_0x4fad6e,_0x4fad6e=_0xfe5d4a['shift']())if('*'===_0x4fad6e)_0x4fad6e=_0x2966a1;
else if('*'!==_0x2966a1&&_0x2966a1!==_0x4fad6e){
if(_0x593016=_0xd3d333[_0x2966a1+'\x20'+_0x4fad6e]||_0xd3d333['*\x20'+_0x4fad6e],!_0x593016)for(_0x19f21c in _0xd3d333)if(_0x1e6b0c=_0x19f21c['split']('\x20'),_0x1e6b0c[0x1]===_0x4fad6e&&(_0x593016=_0xd3d333[_0x2966a1+'\x20'+_0x1e6b0c[0x0]]||_0xd3d333['*\x20'+_0x1e6b0c[0x0]])){
!0x0===_0x593016?_0x593016=_0xd3d333[_0x19f21c]:!0x0!==_0xd3d333[_0x19f21c]&&(_0x4fad6e=_0x1e6b0c[0x0],_0xfe5d4a['unshift'](_0x1e6b0c[0x1]));
break;

}if(!0x0!==_0x593016)if(_0x593016&&_0x4bacde['throws'])_0x5c1c15=_0x593016(_0x5c1c15);
else try{
_0x5c1c15=_0x593016(_0x5c1c15);

}catch(_0x446cbb){
_0x19f21c={
'state':'parsererror','error':_0x593016?_0x446cbb:'No\x20conversion\x20from\x20'+_0x2966a1+'\x20to\x20'+_0x4fad6e
};
break _0x709217;

}
}_0x19f21c={
'state':'success','data':_0x5c1c15
};

}_0xd3d333=_0x19f21c;
_0x2f16d5?(_0x136f40['ifModified']&&(_0x3a3a9e=_0x2674c0['getResponseHeader']('Last-Modified'),_0x3a3a9e&&(_0xaaae7d['lastModified'][_0x55a06f]=_0x3a3a9e),_0x3a3a9e=_0x2674c0['getResponseHeader']('etag'),_0x3a3a9e&&(_0xaaae7d['etag'][_0x55a06f]=_0x3a3a9e)),0xcc===_0x43c654||'HEAD'===_0x136f40['type']?_0x564170='nocontent':0x130===_0x43c654?_0x564170='notmodified':(_0x564170=_0xd3d333['state'],_0x14b982=_0xd3d333['data'],_0x2723fa=_0xd3d333['error'],_0x2f16d5=!_0x2723fa)):(_0x2723fa=_0x564170,!_0x43c654&&_0x564170||(_0x564170='error',0x0>_0x43c654&&(_0x43c654=0x0)));
_0x2674c0['status']=_0x43c654;
_0x2674c0['statusText']=(_0x2e9c54||_0x564170)+'';
_0x2f16d5?_0xd2ddc9['resolveWith'](_0x5e14b7,[_0x14b982,_0x564170,_0x2674c0]):_0xd2ddc9['rejectWith'](_0x5e14b7,[_0x2674c0,_0x564170,_0x2723fa]);
_0x2674c0['statusCode'](_0x1555fc);
_0x1555fc=void 0x0;
_0x5a2ab2&&_0x11367a['trigger'](_0x2f16d5?'ajaxSuccess':'ajaxError',[_0x2674c0,_0x136f40,_0x2f16d5?_0x14b982:_0x2723fa]);
_0x670c13['fireWith'](_0x5e14b7,[_0x2674c0,_0x564170]);
_0x5a2ab2&&(_0x11367a['trigger']('ajaxComplete',[_0x2674c0,_0x136f40]),--_0xaaae7d['active']||_0xaaae7d['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x30c94b&&(_0x5e957e=_0x30c94b,_0x30c94b=void 0x0);
_0x5e957e=_0x5e957e||{

};
var _0xb00580,_0x55a06f,_0x11913b,_0x5b5be0,_0x34e9dc,_0x18797a,_0xde58dd,_0x5a2ab2,_0x4e1090,_0x41f9bf,_0x136f40=_0xaaae7d['ajaxSetup']({

},_0x5e957e),_0x5e14b7=_0x136f40['context']||_0x136f40,_0x11367a=_0x136f40['context']&&(_0x5e14b7['nodeType']||_0x5e14b7['jquery'])?_0xaaae7d(_0x5e14b7):_0xaaae7d['event'],_0xd2ddc9=_0xaaae7d['Deferred'](),_0x670c13=_0xaaae7d['Callbacks']('once\x20memory'),_0x1555fc=_0x136f40['statusCode']||{

},_0x5725e2={

},_0x38fd5b={

},_0x1cc301='canceled',_0x2674c0={
'readyState':0x0,'getResponseHeader':function(_0x34635c){
var _0x55410c;
if(_0xde58dd){
if(!_0x5b5be0)for(_0x5b5be0={

};
_0x55410c=_0x234d00['exec'](_0x11913b);
)_0x5b5be0[_0x55410c[0x1]['toLowerCase']()]=_0x55410c[0x2];
_0x55410c=_0x5b5be0[_0x34635c['toLowerCase']()];

}return null==_0x55410c?null:_0x55410c;

},'getAllResponseHeaders':function(){
return _0xde58dd?_0x11913b:null;

},'setRequestHeader':function(_0x30e84a,_0x260e25){
return null==_0xde58dd&&(_0x30e84a=_0x38fd5b[_0x30e84a['toLowerCase']()]=_0x38fd5b[_0x30e84a['toLowerCase']()]||_0x30e84a,_0x5725e2[_0x30e84a]=_0x260e25),this;

},'overrideMimeType':function(_0x3d996){
return null==_0xde58dd&&(_0x136f40['mimeType']=_0x3d996),this;

},'statusCode':function(_0xe0a36c){
var _0x3e15dd;
if(_0xe0a36c)if(_0xde58dd)_0x2674c0['always'](_0xe0a36c[_0x2674c0['status']]);
else for(_0x3e15dd in _0xe0a36c)_0x1555fc[_0x3e15dd]=[_0x1555fc[_0x3e15dd],_0xe0a36c[_0x3e15dd]];
return this;

},'abort':function(_0x3f4573){
_0x3f4573=_0x3f4573||_0x1cc301;
return _0xb00580&&_0xb00580['abort'](_0x3f4573),_0x31d3e9(0x0,_0x3f4573),this;

}
};
if(_0xd2ddc9['promise'](_0x2674c0),_0x136f40['url']=((_0x30c94b||_0x136f40['url']||_0x459ea1['href'])+'')['replace'](_0x2606c2,_0x459ea1['protocol']+'//'),_0x136f40['type']=_0x5e957e['method']||_0x5e957e['type']||_0x136f40['method']||_0x136f40['type'],_0x136f40['dataTypes']=(_0x136f40['dataType']||'*')['toLowerCase']()['match'](_0x38b498)||[''],null==_0x136f40['crossDomain']){
_0x18797a=_0x244fd4['createElement']('a');
try{
_0x18797a['href']=_0x136f40['url'],_0x18797a['href']=_0x18797a['href'],_0x136f40['crossDomain']=_0x21f1db['protocol']+'//'+_0x21f1db['host']!=_0x18797a['protocol']+'//'+_0x18797a['host'];

}catch(_0x2f2e85){
_0x136f40['crossDomain']=!0x0;

}
}if(_0x136f40['data']&&_0x136f40['processData']&&'string'!=typeof _0x136f40['data']&&(_0x136f40['data']=_0xaaae7d['param'](_0x136f40['data'],_0x136f40['traditional'])),_0x3f7bcc(_0xe1b21b,_0x136f40,_0x5e957e,_0x2674c0),_0xde58dd)return _0x2674c0;
(_0x5a2ab2=_0xaaae7d['event']&&_0x136f40['global'])&&0x0===_0xaaae7d['active']++&&_0xaaae7d['event']['trigger']('ajaxStart');
_0x136f40['type']=_0x136f40['type']['toUpperCase']();
_0x136f40['hasContent']=!_0x4784ba['test'](_0x136f40['type']);
_0x55a06f=_0x136f40['url']['replace'](_0x181ece,'');
_0x136f40['hasContent']?_0x136f40['data']&&_0x136f40['processData']&&0x0===(_0x136f40['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x136f40['data']=_0x136f40['data']['replace'](_0x138367,'+')):(_0x41f9bf=_0x136f40['url']['slice'](_0x55a06f['length']),_0x136f40['data']&&(_0x55a06f+=(_0x444a2c['test'](_0x55a06f)?'&':'?')+_0x136f40['data'],delete _0x136f40['data']),!0x1===_0x136f40['cache']&&(_0x55a06f=_0x55a06f['replace'](_0x59a4e4,'$1'),_0x41f9bf=(_0x444a2c['test'](_0x55a06f)?'&':'?')+'_='+_0x5063b7++ +_0x41f9bf),_0x136f40['url']=_0x55a06f+_0x41f9bf);
_0x136f40['ifModified']&&(_0xaaae7d['lastModified'][_0x55a06f]&&_0x2674c0['setRequestHeader']('If-Modified-Since',_0xaaae7d['lastModified'][_0x55a06f]),_0xaaae7d['etag'][_0x55a06f]&&_0x2674c0['setRequestHeader']('If-None-Match',_0xaaae7d['etag'][_0x55a06f]));
(_0x136f40['data']&&_0x136f40['hasContent']&&!0x1!==_0x136f40['contentType']||_0x5e957e['contentType'])&&_0x2674c0['setRequestHeader']('Content-Type',_0x136f40['contentType']);
_0x2674c0['setRequestHeader']('Accept',_0x136f40['dataTypes'][0x0]&&_0x136f40['accepts'][_0x136f40['dataTypes'][0x0]]?_0x136f40['accepts'][_0x136f40['dataTypes'][0x0]]+('*'!==_0x136f40['dataTypes'][0x0]?',\x20'+_0x203219+';
\x20q=0.01':''):_0x136f40['accepts']['*']);
for(_0x4e1090 in _0x136f40['headers'])_0x2674c0['setRequestHeader'](_0x4e1090,_0x136f40['headers'][_0x4e1090]);
if(_0x136f40['beforeSend']&&(!0x1===_0x136f40['beforeSend']['call'](_0x5e14b7,_0x2674c0,_0x136f40)||_0xde58dd))return _0x2674c0['abort']();
if(_0x1cc301='abort',_0x670c13['add'](_0x136f40['complete']),_0x2674c0['done'](_0x136f40['success']),_0x2674c0['fail'](_0x136f40['error']),_0xb00580=_0x3f7bcc(_0x363502,_0x136f40,_0x5e957e,_0x2674c0)){
if(_0x2674c0['readyState']=0x1,_0x5a2ab2&&_0x11367a['trigger']('ajaxSend',[_0x2674c0,_0x136f40]),_0xde58dd)return _0x2674c0;
_0x136f40['async']&&0x0<_0x136f40['timeout']&&(_0x34e9dc=_0x5e79c5['setTimeout'](function(){
_0x2674c0['abort']('timeout');

},_0x136f40['timeout']));
try{
_0xde58dd=!0x1,_0xb00580['send'](_0x5725e2,_0x31d3e9);

}catch(_0x141b10){
if(_0xde58dd)throw _0x141b10;
_0x31d3e9(-0x1,_0x141b10);

}
}else _0x31d3e9(-0x1,'No\x20Transport');
return _0x2674c0;

},'getJSON':function(_0x123e66,_0x515caf,_0x2219d1){
return _0xaaae7d['get'](_0x123e66,_0x515caf,_0x2219d1,'json');

},'getScript':function(_0x3e4981,_0xb11af0){
return _0xaaae7d['get'](_0x3e4981,void 0x0,_0xb11af0,'script');

}
});
_0xaaae7d['each'](['get','post'],function(_0x2677d2,_0x3d50f4){
_0xaaae7d[_0x3d50f4]=function(_0x274ee4,_0x802ca2,_0x51cb61,_0x4b18ea){
return _0xaaae7d['isFunction'](_0x802ca2)&&(_0x4b18ea=_0x4b18ea||_0x51cb61,_0x51cb61=_0x802ca2,_0x802ca2=void 0x0),_0xaaae7d['ajax'](_0xaaae7d['extend']({
'url':_0x274ee4,'type':_0x3d50f4,'dataType':_0x4b18ea,'data':_0x802ca2,'success':_0x51cb61
},_0xaaae7d['isPlainObject'](_0x274ee4)&&_0x274ee4));

};

});
_0xaaae7d['_evalUrl']=function(_0x39f9d7){
return _0xaaae7d['ajax']({
'url':_0x39f9d7,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0xaaae7d['fn']['extend']({
'wrapAll':function(_0x4caf1b){
var _0x34efd9;
return this[0x0]&&(_0xaaae7d['isFunction'](_0x4caf1b)&&(_0x4caf1b=_0x4caf1b['call'](this[0x0])),_0x34efd9=_0xaaae7d(_0x4caf1b,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x34efd9['insertBefore'](this[0x0]),_0x34efd9['map'](function(){
for(var _0x16793a=this;
_0x16793a['firstElementChild'];
)_0x16793a=_0x16793a['firstElementChild'];
return _0x16793a;

})['append'](this)),this;

},'wrapInner':function(_0x189667){
return _0xaaae7d['isFunction'](_0x189667)?this['each'](function(_0x5000a4){
_0xaaae7d(this)['wrapInner'](_0x189667['call'](this,_0x5000a4));

}):this['each'](function(){
var _0x34127c=_0xaaae7d(this),_0x537e27=_0x34127c['contents']();
_0x537e27['length']?_0x537e27['wrapAll'](_0x189667):_0x34127c['append'](_0x189667);

});

},'wrap':function(_0x81dedb){
var _0x35a74c=_0xaaae7d['isFunction'](_0x81dedb);
return this['each'](function(_0xbc1315){
_0xaaae7d(this)['wrapAll'](_0x35a74c?_0x81dedb['call'](this,_0xbc1315):_0x81dedb);

});

},'unwrap':function(_0x5e1ce6){
return this['parent'](_0x5e1ce6)['not']('body')['each'](function(){
_0xaaae7d(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0xaaae7d['expr']['pseudos']['hidden']=function(_0x5325d3){
return!_0xaaae7d['expr']['pseudos']['visible'](_0x5325d3);

};
_0xaaae7d['expr']['pseudos']['visible']=function(_0x4399aa){
return!(!_0x4399aa['offsetWidth']&&!_0x4399aa['offsetHeight']&&!_0x4399aa['getClientRects']()['length']);

};
_0xaaae7d['ajaxSettings']['xhr']=function(){
try{
return new _0x5e79c5['XMLHttpRequest']();

}catch(_0x37f7f2){

}
};
var _0x3cec9f={
'0':0xc8,1223:0xcc
},_0xa0afc6=_0xaaae7d['ajaxSettings']['xhr']();
_0x2a3756['cors']=!!_0xa0afc6&&'withCredentials'in _0xa0afc6;
_0x2a3756['ajax']=_0xa0afc6=!!_0xa0afc6;
_0xaaae7d['ajaxTransport'](function(_0x102471){
var _0x431f58,_0x17847a;
if(_0x2a3756['cors']||_0xa0afc6&&!_0x102471['crossDomain'])return{
'send':function(_0x6dd6b6,_0x3337ab){
var _0x471d15,_0xc3ba78=_0x102471['xhr']();
if(_0xc3ba78['open'](_0x102471['type'],_0x102471['url'],_0x102471['async'],_0x102471['username'],_0x102471['password']),_0x102471['xhrFields'])for(_0x471d15 in _0x102471['xhrFields'])_0xc3ba78[_0x471d15]=_0x102471['xhrFields'][_0x471d15];
_0x102471['mimeType']&&_0xc3ba78['overrideMimeType']&&_0xc3ba78['overrideMimeType'](_0x102471['mimeType']);
_0x102471['crossDomain']||_0x6dd6b6['X-Requested-With']||(_0x6dd6b6['X-Requested-With']='XMLHttpRequest');
for(_0x471d15 in _0x6dd6b6)_0xc3ba78['setRequestHeader'](_0x471d15,_0x6dd6b6[_0x471d15]);
_0x431f58=function(_0x278472){
return function(){
_0x431f58&&(_0x431f58=_0x17847a=_0xc3ba78['onload']=_0xc3ba78['onerror']=_0xc3ba78['onabort']=_0xc3ba78['onreadystatechange']=null,'abort'===_0x278472?_0xc3ba78['abort']():'error'===_0x278472?'number'!=typeof _0xc3ba78['status']?_0x3337ab(0x0,'error'):_0x3337ab(_0xc3ba78['status'],_0xc3ba78['statusText']):_0x3337ab(_0x3cec9f[_0xc3ba78['status']]||_0xc3ba78['status'],_0xc3ba78['statusText'],'text'!==(_0xc3ba78['responseType']||'text')||'string'!=typeof _0xc3ba78['responseText']?{
'binary':_0xc3ba78['response']
}:{
'text':_0xc3ba78['responseText']
},_0xc3ba78['getAllResponseHeaders']()));

};

};
_0xc3ba78['onload']=_0x431f58();
_0x17847a=_0xc3ba78['onerror']=_0x431f58('error');
void 0x0!==_0xc3ba78['onabort']?_0xc3ba78['onabort']=_0x17847a:_0xc3ba78['onreadystatechange']=function(){
0x4===_0xc3ba78['readyState']&&_0x5e79c5['setTimeout'](function(){
_0x431f58&&_0x17847a();

});

};
_0x431f58=_0x431f58('abort');
try{
_0xc3ba78['send'](_0x102471['hasContent']&&_0x102471['data']||null);

}catch(_0x55f82a){
if(_0x431f58)throw _0x55f82a;

}
},'abort':function(){
_0x431f58&&_0x431f58();

}
};

});
_0xaaae7d['ajaxPrefilter'](function(_0x595702){
_0x595702['crossDomain']&&(_0x595702['contents']['script']=!0x1);

});
_0xaaae7d['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x47dbad){
return _0xaaae7d['globalEval'](_0x47dbad),_0x47dbad;

}
}
});
_0xaaae7d['ajaxPrefilter']('script',function(_0x3a27ff){
void 0x0===_0x3a27ff['cache']&&(_0x3a27ff['cache']=!0x1);
_0x3a27ff['crossDomain']&&(_0x3a27ff['type']='GET');

});
_0xaaae7d['ajaxTransport']('script',function(_0x2295df){
if(_0x2295df['crossDomain']){
var _0x3003af,_0x3bdb63;
return{
'send':function(_0x214d43,_0x4969e5){
_0x3003af=_0xaaae7d('<script>')['prop']({
'charset':_0x2295df['scriptCharset'],'src':_0x2295df['url']
})['on']('load\x20error',_0x3bdb63=function(_0x45b2c1){
_0x3003af['remove']();
_0x3bdb63=null;
_0x45b2c1&&_0x4969e5('error'===_0x45b2c1['type']?0x194:0xc8,_0x45b2c1['type']);

});
_0x244fd4['head']['appendChild'](_0x3003af[0x0]);

},'abort':function(){
_0x3bdb63&&_0x3bdb63();

}
};

}
});
var _0x2b2cf1=[],_0x4ecc5b=/(=)\?(?=&|$)|\?\?/;
_0xaaae7d['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0x286dbb=_0x2b2cf1['pop']()||_0xaaae7d['expando']+'_'+_0x5063b7++;
return this[_0x286dbb]=!0x0,_0x286dbb;

}
});
_0xaaae7d['ajaxPrefilter']('json\x20jsonp',function(_0x30a2d7,_0x2b9f33,_0x1b5b67){
var _0x53e354,_0x4f43e3,_0x2a20ed,_0x569a8f=!0x1!==_0x30a2d7['jsonp']&&(_0x4ecc5b['test'](_0x30a2d7['url'])?'url':'string'==typeof _0x30a2d7['data']&&0x0===(_0x30a2d7['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x4ecc5b['test'](_0x30a2d7['data'])&&'data');
if(_0x569a8f||'jsonp'===_0x30a2d7['dataTypes'][0x0])return _0x53e354=_0x30a2d7['jsonpCallback']=_0xaaae7d['isFunction'](_0x30a2d7['jsonpCallback'])?_0x30a2d7['jsonpCallback']():_0x30a2d7['jsonpCallback'],_0x569a8f?_0x30a2d7[_0x569a8f]=_0x30a2d7[_0x569a8f]['replace'](_0x4ecc5b,'$1'+_0x53e354):!0x1!==_0x30a2d7['jsonp']&&(_0x30a2d7['url']+=(_0x444a2c['test'](_0x30a2d7['url'])?'&':'?')+_0x30a2d7['jsonp']+'='+_0x53e354),_0x30a2d7['converters']['script\x20json']=function(){
return _0x2a20ed||_0xaaae7d['error'](_0x53e354+'\x20was\x20not\x20called'),_0x2a20ed[0x0];

},_0x30a2d7['dataTypes'][0x0]='json',_0x4f43e3=_0x5e79c5[_0x53e354],_0x5e79c5[_0x53e354]=function(){
_0x2a20ed=arguments;

},_0x1b5b67['always'](function(){
void 0x0===_0x4f43e3?_0xaaae7d(_0x5e79c5)['removeProp'](_0x53e354):_0x5e79c5[_0x53e354]=_0x4f43e3;
_0x30a2d7[_0x53e354]&&(_0x30a2d7['jsonpCallback']=_0x2b9f33['jsonpCallback'],_0x2b2cf1['push'](_0x53e354));
_0x2a20ed&&_0xaaae7d['isFunction'](_0x4f43e3)&&_0x4f43e3(_0x2a20ed[0x0]);
_0x2a20ed=_0x4f43e3=void 0x0;

}),'script';

});
var _0xaf0881=_0x2a3756,_0x3e6c45,_0x393063=_0x244fd4['implementation']['createHTMLDocument']('')['body'];
_0x3e6c45=(_0x393063['innerHTML']='<form></form><form></form>',0x2===_0x393063['childNodes']['length']);
_0xaf0881['createHTMLDocument']=_0x3e6c45;
_0xaaae7d['parseHTML']=function(_0x30b571,_0x1e5aec,_0x323d26){
if('string'!=typeof _0x30b571)return[];
'boolean'==typeof _0x1e5aec&&(_0x323d26=_0x1e5aec,_0x1e5aec=!0x1);
var _0x55ef1d,_0x50111e,_0x1a1ef4;
return _0x1e5aec||(_0x2a3756['createHTMLDocument']?(_0x1e5aec=_0x244fd4['implementation']['createHTMLDocument'](''),_0x55ef1d=_0x1e5aec['createElement']('base'),_0x55ef1d['href']=_0x244fd4['location']['href'],_0x1e5aec['head']['appendChild'](_0x55ef1d)):_0x1e5aec=_0x244fd4),_0x50111e=_0x38fa11['exec'](_0x30b571),_0x1a1ef4=!_0x323d26&&[],_0x50111e?[_0x1e5aec['createElement'](_0x50111e[0x1])]:(_0x50111e=_0x17647b([_0x30b571],_0x1e5aec,_0x1a1ef4),_0x1a1ef4&&_0x1a1ef4['length']&&_0xaaae7d(_0x1a1ef4)['remove'](),_0xaaae7d['merge']([],_0x50111e['childNodes']));

};
_0xaaae7d['fn']['load']=function(_0xca228a,_0x310dde,_0x1762ee){
var _0x1ba2d4,_0x59f2df,_0x2aceaa,_0x135175=this,_0x50c1eb=_0xca228a['indexOf']('\x20');
return-0x1<_0x50c1eb&&(_0x1ba2d4=_0x199230(_0xca228a['slice'](_0x50c1eb)),_0xca228a=_0xca228a['slice'](0x0,_0x50c1eb)),_0xaaae7d['isFunction'](_0x310dde)?(_0x1762ee=_0x310dde,_0x310dde=void 0x0):_0x310dde&&'object'==typeof _0x310dde&&(_0x59f2df='POST'),0x0<_0x135175['length']&&_0xaaae7d['ajax']({
'url':_0xca228a,'type':_0x59f2df||'GET','dataType':'html','data':_0x310dde
})['done'](function(_0x17842f){
_0x2aceaa=arguments;
_0x135175['html'](_0x1ba2d4?_0xaaae7d('<div>')['append'](_0xaaae7d['parseHTML'](_0x17842f))['find'](_0x1ba2d4):_0x17842f);

})['always'](_0x1762ee&&function(_0xd9197b,_0x4388fa){
_0x135175['each'](function(){
_0x1762ee['apply'](this,_0x2aceaa||[_0xd9197b['responseText'],_0x4388fa,_0xd9197b]);

});

}),this;

};
_0xaaae7d['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x1fca05,_0x5d1387){
_0xaaae7d['fn'][_0x5d1387]=function(_0x1dd944){
return this['on'](_0x5d1387,_0x1dd944);

};

});
_0xaaae7d['expr']['pseudos']['animated']=function(_0x1bd1c4){
return _0xaaae7d['grep'](_0xaaae7d['timers'],function(_0x379f8){
return _0x1bd1c4===_0x379f8['elem'];

})['length'];

};
_0xaaae7d['offset']={
'setOffset':function(_0x5c8605,_0x18b360,_0xfb97df){
var _0x13759a,_0xdf55de,_0x41e1b4,_0x5d3bb9,_0x234154,_0x5eac3a,_0x538988=_0xaaae7d['css'](_0x5c8605,'position'),_0x5ea1c4=_0xaaae7d(_0x5c8605),_0x2853c5={

};
'static'===_0x538988&&(_0x5c8605['style']['position']='relative');
_0x234154=_0x5ea1c4['offset']();
_0x41e1b4=_0xaaae7d['css'](_0x5c8605,'top');
_0x5eac3a=_0xaaae7d['css'](_0x5c8605,'left');
('absolute'===_0x538988||'fixed'===_0x538988)&&-0x1<(_0x41e1b4+_0x5eac3a)['indexOf']('auto')?(_0x13759a=_0x5ea1c4['position'](),_0x5d3bb9=_0x13759a['top'],_0xdf55de=_0x13759a['left']):(_0x5d3bb9=parseFloat(_0x41e1b4)||0x0,_0xdf55de=parseFloat(_0x5eac3a)||0x0);
_0xaaae7d['isFunction'](_0x18b360)&&(_0x18b360=_0x18b360['call'](_0x5c8605,_0xfb97df,_0xaaae7d['extend']({

},_0x234154)));
null!=_0x18b360['top']&&(_0x2853c5['top']=_0x18b360['top']-_0x234154['top']+_0x5d3bb9);
null!=_0x18b360['left']&&(_0x2853c5['left']=_0x18b360['left']-_0x234154['left']+_0xdf55de);
'using'in _0x18b360?_0x18b360['using']['call'](_0x5c8605,_0x2853c5):_0x5ea1c4['css'](_0x2853c5);

}
};
_0xaaae7d['fn']['extend']({
'offset':function(_0x2c136d){
if(arguments['length'])return void 0x0===_0x2c136d?this:this['each'](function(_0x2c1d21){
_0xaaae7d['offset']['setOffset'](this,_0x2c136d,_0x2c1d21);

});
var _0x68c400,_0x8f8a6,_0x3d0780,_0x90d0ae,_0x2b0a4b=this[0x0];
if(_0x2b0a4b)return _0x2b0a4b['getClientRects']()['length']?(_0x3d0780=_0x2b0a4b['getBoundingClientRect'](),_0x68c400=_0x2b0a4b['ownerDocument'],_0x8f8a6=_0x68c400['documentElement'],_0x90d0ae=_0x68c400['defaultView'],{
'top':_0x3d0780['top']+_0x90d0ae['pageYOffset']-_0x8f8a6['clientTop'],'left':_0x3d0780['left']+_0x90d0ae['pageXOffset']-_0x8f8a6['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x1aed51,_0x5955f5,_0x493c9b=this[0x0],_0x15bb3f={
'top':0x0,'left':0x0
};
return'fixed'===_0xaaae7d['css'](_0x493c9b,'position')?_0x5955f5=_0x493c9b['getBoundingClientRect']():(_0x1aed51=this['offsetParent'](),_0x5955f5=this['offset'](),_0x3b4a99(_0x1aed51[0x0],'html')||(_0x15bb3f=_0x1aed51['offset']()),_0x15bb3f={
'top':_0x15bb3f['top']+_0xaaae7d['css'](_0x1aed51[0x0],'borderTopWidth',!0x0),'left':_0x15bb3f['left']+_0xaaae7d['css'](_0x1aed51[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x5955f5['top']-_0x15bb3f['top']-_0xaaae7d['css'](_0x493c9b,'marginTop',!0x0),'left':_0x5955f5['left']-_0x15bb3f['left']-_0xaaae7d['css'](_0x493c9b,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x481729=this['offsetParent'];
_0x481729&&'static'===_0xaaae7d['css'](_0x481729,'position');
)_0x481729=_0x481729['offsetParent'];
return _0x481729||_0xcce7ee;

});

}
});
_0xaaae7d['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x2506d7,_0x258287){
var _0x23dbb1='pageYOffset'===_0x258287;
_0xaaae7d['fn'][_0x2506d7]=function(_0x51a8d7){
return _0x19e42f(this,function(_0x58de30,_0x5a2641,_0x3c0d2c){
var _0x18ee3b;
return _0xaaae7d['isWindow'](_0x58de30)?_0x18ee3b=_0x58de30:0x9===_0x58de30['nodeType']&&(_0x18ee3b=_0x58de30['defaultView']),void 0x0===_0x3c0d2c?_0x18ee3b?_0x18ee3b[_0x258287]:_0x58de30[_0x5a2641]:void(_0x18ee3b?_0x18ee3b['scrollTo'](_0x23dbb1?_0x18ee3b['pageXOffset']:_0x3c0d2c,_0x23dbb1?_0x3c0d2c:_0x18ee3b['pageYOffset']):_0x58de30[_0x5a2641]=_0x3c0d2c);

},_0x2506d7,_0x51a8d7,arguments['length']);

};

});
_0xaaae7d['each'](['top','left'],function(_0x126feb,_0x2fd319){
_0xaaae7d['cssHooks'][_0x2fd319]=_0x3b11a3(_0x2a3756['pixelPosition'],function(_0x5e9ef2,_0x169479){
if(_0x169479)return _0x169479=_0x3ec3f1(_0x5e9ef2,_0x2fd319),_0x1f1ab5['test'](_0x169479)?_0xaaae7d(_0x5e9ef2)['position']()[_0x2fd319]+'px':_0x169479;

});

});
_0xaaae7d['each']({
'Height':'height','Width':'width'
},function(_0x5b7197,_0x49a585){
_0xaaae7d['each']({
'padding':'inner'+_0x5b7197,'content':_0x49a585,'':'outer'+_0x5b7197
},function(_0x39afa7,_0x1525f7){
_0xaaae7d['fn'][_0x1525f7]=function(_0x4de8ac,_0x1d7876){
var _0x570acc=arguments['length']&&(_0x39afa7||'boolean'!=typeof _0x4de8ac),_0x30dfce=_0x39afa7||(!0x0===_0x4de8ac||!0x0===_0x1d7876?'margin':'border');
return _0x19e42f(this,function(_0x25a2f0,_0x4ca6b0,_0x22946c){
var _0x1a1e3b;
return _0xaaae7d['isWindow'](_0x25a2f0)?0x0===_0x1525f7['indexOf']('outer')?_0x25a2f0['inner'+_0x5b7197]:_0x25a2f0['document']['documentElement']['client'+_0x5b7197]:0x9===_0x25a2f0['nodeType']?(_0x1a1e3b=_0x25a2f0['documentElement'],Math['max'](_0x25a2f0['body']['scroll'+_0x5b7197],_0x1a1e3b['scroll'+_0x5b7197],_0x25a2f0['body']['offset'+_0x5b7197],_0x1a1e3b['offset'+_0x5b7197],_0x1a1e3b['client'+_0x5b7197])):void 0x0===_0x22946c?_0xaaae7d['css'](_0x25a2f0,_0x4ca6b0,_0x30dfce):_0xaaae7d['style'](_0x25a2f0,_0x4ca6b0,_0x22946c,_0x30dfce);

},_0x49a585,_0x570acc?_0x4de8ac:void 0x0,_0x570acc);

};

});

});
_0xaaae7d['fn']['extend']({
'bind':function(_0x5c07a4,_0x5e1151,_0x577297){
return this['on'](_0x5c07a4,null,_0x5e1151,_0x577297);

},'unbind':function(_0x1dd537,_0x4f412e){
return this['off'](_0x1dd537,null,_0x4f412e);

},'delegate':function(_0x16d77a,_0x1c7668,_0x4cf3dc,_0x4c5205){
return this['on'](_0x1c7668,_0x16d77a,_0x4cf3dc,_0x4c5205);

},'undelegate':function(_0x4ee00f,_0x2cdd6e,_0xde48af){
return 0x1===arguments['length']?this['off'](_0x4ee00f,'**'):this['off'](_0x2cdd6e,_0x4ee00f||'**',_0xde48af);

}
});
_0xaaae7d['holdReady']=function(_0xc97436){
_0xc97436?_0xaaae7d['readyWait']++:_0xaaae7d['ready'](!0x0);

};
_0xaaae7d['isArray']=Array['isArray'];
_0xaaae7d['parseJSON']=JSON['parse'];
_0xaaae7d['nodeName']=_0x3b4a99;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0xaaae7d;

});
var _0x310b3c=_0x5e79c5['jQuery'],_0x5cfdf6=_0x5e79c5['$'];
return _0xaaae7d['noConflict']=function(_0x4a7a67){
return _0x5e79c5['$']===_0xaaae7d&&(_0x5e79c5['$']=_0x5cfdf6),_0x4a7a67&&_0x5e79c5['jQuery']===_0xaaae7d&&(_0x5e79c5['jQuery']=_0x310b3c),_0xaaae7d;

},_0x93ada4||(_0x5e79c5['jQuery']=_0x5e79c5['$']=_0xaaae7d),_0xaaae7d;

});
function getInternetExplorerVersion(){
var _0x23499f=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x23499f=parseFloat(RegExp['$1']));
return _0x23499f;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3f06f6){
for(var _0x2f9cfd=window['location']['search']['substring'](0x1)['split']('&'),_0x28343b=0x0;
_0x28343b<_0x2f9cfd['length'];
_0x28343b++){
var _0x254e41=_0x2f9cfd[_0x28343b]['split']('=');
if(decodeURIComponent(_0x254e41[0x0])==_0x3f06f6)return decodeURIComponent(_0x254e41[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x2606ab,_0x3e63ee){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x3e63ee||null;
this['settings']={

};
for(var _0x1d460a in this['defaults'])this['settings'][_0x1d460a]=this['defaults'][_0x1d460a];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x2606ab))for(var _0x5bfc4a in _0x2606ab)this['settings'][_0x5bfc4a]=_0x2606ab[_0x5bfc4a];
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
var _0x3f9246=this,_0x317b58=this['settings'],_0x5ab26a={

},_0x547c78;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x5ab26a=jukebox['Manager']['features']);
if(!0x0===_0x5ab26a['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x1f0b67=function(_0x5533e3){
_0x3f9246['__addToManager'](_0x5533e3);

};
this['context']['addEventListener']('canplaythrough',_0x1f0b67,!0x0);
window['setTimeout'](function(){
_0x3f9246['context']['removeEventListener']('canplaythrough',_0x1f0b67,!0x0);
_0x1f0b67('timeout');

},_0x317b58['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x547c78 in this['HTML5API'])this[_0x547c78]=this['HTML5API'][_0x547c78];
0x1<_0x5ab26a['channels']?!0x0===_0x317b58['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x317b58['spritemap'][_0x317b58['autoplay']]&&this['play'](_0x317b58['autoplay']):0x1===_0x5ab26a['channels']&&void 0x0!==_0x317b58['spritemap'][_0x317b58['autoplay']]&&(this['backgroundMusic']=_0x317b58['spritemap'][_0x317b58['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x317b58['autoplay']));
0x1==_0x5ab26a['channels']&&!0x0!==_0x317b58['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x3f9246['isPlaying']&&(_0x3f9246['pause'](),_0x3f9246['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x3f9246['__wasAutoPaused']&&(_0x3f9246['resume'](),delete _0x3f9246['_wasAutoPaused']);

}));

}else if(!0x0===_0x5ab26a['flashaudio']){
for(_0x547c78 in this['FLASHAPI'])this[_0x547c78]=this['FLASHAPI'][_0x547c78];
_0x5ab26a=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x317b58['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x5ab26a);
!0x0===_0x317b58['autoplay']?this['play'](0x0):_0x317b58['spritemap'][_0x317b58['autoplay']]&&this['play'](_0x317b58['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x3863ef){
var _0x5a22e2,_0x1e955a=this['settings']['flashMediaElement'],_0x16d44e,_0x5129af={
'flashvars':_0x3863ef['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x5a22e2=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5a22e2);
var _0x3185ce=document['createElement']('object');
_0x3185ce['id']='jukebox-flashstream-'+this['id'];
_0x3185ce['setAttribute']('type','application/x-shockwave-flash');
_0x3185ce['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x3185ce['setAttribute']('width','0');
_0x3185ce['setAttribute']('height','0');
_0x5129af['movie']=_0x1e955a+'?x='+(Date['now']?Date['now']():+new Date());
_0x5129af['flashvars']=_0x3863ef['join']('&amp;
');
for(_0x16d44e in _0x5129af)_0x3863ef=document['createElement']('param'),_0x3863ef['setAttribute']('name',_0x16d44e),_0x3863ef['setAttribute']('value',_0x5129af[_0x16d44e]),_0x3185ce['appendChild'](_0x3863ef);
_0x5a22e2['outerHTML']=_0x3185ce['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x5a22e2=document['createElement']('embed');
_0x5a22e2['id']='jukebox-flashstream-'+this['id'];
_0x5a22e2['setAttribute']('type','application/x-shockwave-flash');
_0x5a22e2['setAttribute']('width','100');
_0x5a22e2['setAttribute']('height','100');
_0x5129af['play']=!0x1;
_0x5129af['loop']=!0x1;
_0x5129af['src']=_0x1e955a+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x16d44e in _0x5129af)_0x5a22e2['setAttribute'](_0x16d44e,_0x5129af[_0x16d44e]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x5a22e2);
this['context']=_0x5a22e2;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x4fcedf=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x4fcedf,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x4fcedf-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x2a6f6e,_0x2a220c){
if(null!==this['isPlaying']&&!0x0!==_0x2a220c)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x2a6f6e,this['id']);
else{
var _0x161d8d=this['settings']['spritemap'],_0x215145;
if(void 0x0!==_0x161d8d[_0x2a6f6e])_0x215145=_0x161d8d[_0x2a6f6e]['start'];
else if('number'===typeof _0x2a6f6e){
_0x215145=_0x2a6f6e;
for(var _0x363d43 in _0x161d8d)if(_0x215145>=_0x161d8d[_0x363d43]['start']&&_0x215145<=_0x161d8d[_0x363d43]['end']){
_0x2a6f6e=_0x363d43;
break;

}
}void 0x0!==_0x215145&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x161d8d[_0x2a6f6e])&&(this['isPlaying']=this['settings']['spritemap'][_0x2a6f6e],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x215145));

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

},'resume':function(_0x3c4233){
_0x3c4233='number'===typeof _0x3c4233?_0x3c4233:this['__lastPosition'];
if(null!==_0x3c4233)return this['play'](_0x3c4233),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0xdb94db){
this['context']['volume']=_0xdb94db;
return 0.0001>Math['abs'](this['context']['volume']-_0xdb94db)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x5c3404){
try{
return this['context']['currentTime']=_0x5c3404,!0x0;

}catch(_0xff51ee){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x306152){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x306152),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x1ea8aa){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x1ea8aa):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x348887){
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
for(var _0x254e3c in this['defaults'])this['settings'][_0x254e3c]=this['defaults'][_0x254e3c];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x348887))for(var _0x3d345d in _0x348887)this['settings'][_0x3d345d]=_0x348887[_0x3d345d];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x1d8d5f=window['Audio']&&new Audio();
if(_0x1d8d5f&&_0x1d8d5f['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x361001=[{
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
}],_0x4dcdb0,_0x10327c,_0x4b4459=0x0,_0x44bc7f=_0x361001['length'];
_0x4b4459<_0x44bc7f;
_0x4b4459++)if(_0x10327c=_0x361001[_0x4b4459]['e'],_0x361001[_0x4b4459]['m']['length']&&'object'===typeof _0x361001[_0x4b4459]['m'])for(var _0x5293bb=0x0,_0x25255c=_0x361001[_0x4b4459]['m']['length'];
_0x5293bb<_0x25255c;
_0x5293bb++)if(_0x4dcdb0=_0x361001[_0x4b4459]['m'][_0x5293bb],''!==_0x1d8d5f['canPlayType'](_0x4dcdb0)){
this['codecs'][_0x10327c]=_0x4dcdb0;
break;

}else this['codecs'][_0x10327c]||(this['codecs'][_0x10327c]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x1d8d5f['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x1d8d5f['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x309f1a){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0x5d0963){
return this['__players']&&void 0x0!==this['__players'][_0x5d0963]?this['__players'][_0x5d0963]:null;

},'__getClone':function(_0x4aaa0c,_0x535b15){
for(var _0x2d53a2 in this['__clones']){
var _0x94549d=this['__clones'][_0x2d53a2];
if(null===_0x94549d['isPlaying']&&_0x94549d['origin']===_0x4aaa0c)return _0x94549d;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x535b15)){
_0x2d53a2={

};
for(var _0x2d3b9a in _0x535b15)_0x2d53a2[_0x2d3b9a]=_0x535b15[_0x2d3b9a];
_0x2d53a2['autoplay']=!0x1;
_0x2d3b9a=new jukebox['Player'](_0x2d53a2,_0x4aaa0c);
_0x2d3b9a['isClone']=!0x0;
_0x2d3b9a['wasReady']=!0x1;
return this['__clones'][_0x2d3b9a['id']]=_0x2d3b9a;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x13c8e3=this['__queue'][0x0],_0x52dad2=this['__getPlayerById'](_0x13c8e3['origin']);
if(null!==_0x52dad2){
var _0x3a8c6c=this['__getClone'](_0x13c8e3['origin'],_0x52dad2['settings']);
null!==_0x3a8c6c&&(!0x0===this['features']['volume']&&(_0x52dad2=this['__players'][_0x13c8e3['origin']])&&_0x3a8c6c['setVolume'](_0x52dad2['getVolume']()),this['add'](_0x3a8c6c),_0x3a8c6c['play'](_0x13c8e3['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x3a8c6c in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x13c8e3=this['__queue'][0x0],_0x52dad2=this['__getPlayerById'](_0x13c8e3['origin']),null!==_0x52dad2&&_0x52dad2['play'](_0x13c8e3['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x13c8e3=this['__players'][_0x3a8c6c],_0x52dad2=_0x13c8e3['getCurrentTime']()||0x0,_0x13c8e3['isPlaying']&&!0x1===_0x13c8e3['wasReady']?_0x13c8e3['wasReady']=_0x13c8e3['setCurrentTime'](_0x13c8e3['isPlaying']['start']):_0x13c8e3['isPlaying']&&!0x0===_0x13c8e3['wasReady']?_0x52dad2>_0x13c8e3['isPlaying']['end']&&(!0x0===_0x13c8e3['isPlaying']['loop']?_0x13c8e3['play'](_0x13c8e3['isPlaying']['start'],!0x0):_0x13c8e3['stop']()):_0x13c8e3['isClone']&&null===_0x13c8e3['isPlaying']?this['remove'](_0x13c8e3):void 0x0!==_0x13c8e3['backgroundMusic']&&null===_0x13c8e3['isPlaying']&&_0x52dad2>_0x13c8e3['backgroundMusic']['end']&&_0x13c8e3['backgroundHackForiOS']();

},'getPlayableResource':function(_0x422ac7){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x422ac7)&&(_0x422ac7=[_0x422ac7]);
for(var _0x394db7=0x0,_0x564b64=_0x422ac7['length'];
_0x394db7<_0x564b64;
_0x394db7++){
var _0x2652d2=_0x422ac7[_0x394db7],_0x41ecd6=_0x2652d2['match'](/\.([^\.]*)$/)[0x1];
if(_0x41ecd6&&this['codecs'][_0x41ecd6])return _0x2652d2;

}return null;

},'add':function(_0x41bae8){
return _0x41bae8 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x41bae8['id']]?(this['__playersLength']++,this['__players'][_0x41bae8['id']]=_0x41bae8,!0x0):!0x1;

},'remove':function(_0x33a6dc){
return _0x33a6dc instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x33a6dc['id']]?(this['__playersLength']--,delete this['__players'][_0x33a6dc['id']],!0x0):!0x1;

},'addToQueue':function(_0x411605,_0x5b43ea){
return('string'===typeof _0x411605||'number'===typeof _0x411605)&&void 0x0!==this['__players'][_0x5b43ea]?(this['__queue']['push']({
'pointer':_0x411605,'origin':_0x5b43ea
}),!0x0):!0x1;

}
};
(function(){
var _0x51c9e2=function(){
this['init']();

};
_0x51c9e2['prototype']={
'init':function(){
var _0x43b59c=this||_0x3865c4;
_0x43b59c['_counter']=0x3e8;
_0x43b59c['_html5AudioPool']=[];
_0x43b59c['html5PoolSize']=0xa;
_0x43b59c['_codecs']={

};
_0x43b59c['_howls']=[];
_0x43b59c['_muted']=!0x1;
_0x43b59c['_volume']=0x1;
_0x43b59c['_canPlayEvent']='canplaythrough';
_0x43b59c['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x43b59c['masterGain']=null;
_0x43b59c['noAudio']=!0x1;
_0x43b59c['usingWebAudio']=!0x0;
_0x43b59c['autoSuspend']=!0x1;
_0x43b59c['ctx']=null;
_0x43b59c['autoUnlock']=!0x0;
_0x43b59c['_setup']();
return _0x43b59c;

},'volume':function(_0x412cb7){
var _0x1ea926=this||_0x3865c4;
_0x412cb7=parseFloat(_0x412cb7);
_0x1ea926['ctx']||_0x4693e7();
if('undefined'!==typeof _0x412cb7&&0x0<=_0x412cb7&&0x1>=_0x412cb7){
_0x1ea926['_volume']=_0x412cb7;
if(_0x1ea926['_muted'])return _0x1ea926;
_0x1ea926['usingWebAudio']&&_0x1ea926['masterGain']['gain']['setValueAtTime'](_0x412cb7,_0x3865c4['ctx']['currentTime']);
for(var _0x58329c=0x0;
_0x58329c<_0x1ea926['_howls']['length'];
_0x58329c++)if(!_0x1ea926['_howls'][_0x58329c]['_webAudio'])for(var _0x2819a6=_0x1ea926['_howls'][_0x58329c]['_getSoundIds'](),_0x55db0f=0x0;
_0x55db0f<_0x2819a6['length'];
_0x55db0f++){
var _0x2c3b75=_0x1ea926['_howls'][_0x58329c]['_soundById'](_0x2819a6[_0x55db0f]);
_0x2c3b75&&_0x2c3b75['_node']&&(_0x2c3b75['_node']['volume']=_0x2c3b75['_volume']*_0x412cb7);

}return _0x1ea926;

}return _0x1ea926['_volume'];

},'mute':function(_0x145928){
var _0x37dfd6=this||_0x3865c4;
_0x37dfd6['ctx']||_0x4693e7();
_0x37dfd6['_muted']=_0x145928;
_0x37dfd6['usingWebAudio']&&_0x37dfd6['masterGain']['gain']['setValueAtTime'](_0x145928?0x0:_0x37dfd6['_volume'],_0x3865c4['ctx']['currentTime']);
for(var _0x9f7d93=0x0;
_0x9f7d93<_0x37dfd6['_howls']['length'];
_0x9f7d93++)if(!_0x37dfd6['_howls'][_0x9f7d93]['_webAudio'])for(var _0x5e088a=_0x37dfd6['_howls'][_0x9f7d93]['_getSoundIds'](),_0x5b828a=0x0;
_0x5b828a<_0x5e088a['length'];
_0x5b828a++){
var _0x561315=_0x37dfd6['_howls'][_0x9f7d93]['_soundById'](_0x5e088a[_0x5b828a]);
_0x561315&&_0x561315['_node']&&(_0x561315['_node']['muted']=_0x145928?!0x0:_0x561315['_muted']);

}return _0x37dfd6;

},'unload':function(){
for(var _0x196f4c=this||_0x3865c4,_0x4a9791=_0x196f4c['_howls']['length']-0x1;
0x0<=_0x4a9791;
_0x4a9791--)_0x196f4c['_howls'][_0x4a9791]['unload']();
_0x196f4c['usingWebAudio']&&_0x196f4c['ctx']&&'undefined'!==typeof _0x196f4c['ctx']['close']&&(_0x196f4c['ctx']['close'](),_0x196f4c['ctx']=null,_0x4693e7());
return _0x196f4c;

},'codecs':function(_0x2a0c9c){
return(this||_0x3865c4)['_codecs'][_0x2a0c9c['replace'](/^x-/,'')];

},'_setup':function(){
var _0x1cc65b=this||_0x3865c4;
_0x1cc65b['state']=_0x1cc65b['ctx']?_0x1cc65b['ctx']['state']||'suspended':'suspended';
_0x1cc65b['_autoSuspend']();
if(!_0x1cc65b['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x4b0d58=new Audio();
'undefined'===typeof _0x4b0d58['oncanplaythrough']&&(_0x1cc65b['_canPlayEvent']='canplay');

}catch(_0x630662){
_0x1cc65b['noAudio']=!0x0;

}else _0x1cc65b['noAudio']=!0x0;
try{
_0x4b0d58=new Audio(),_0x4b0d58['muted']&&(_0x1cc65b['noAudio']=!0x0);

}catch(_0x47e7ec){

}_0x1cc65b['noAudio']||_0x1cc65b['_setupCodecs']();
return _0x1cc65b;

},'_setupCodecs':function(){
var _0x166364=this||_0x3865c4,_0x1c700=null;
try{
_0x1c700='undefined'!==typeof Audio?new Audio():null;

}catch(_0x129714){
return _0x166364;

}if(!_0x1c700||'function'!==typeof _0x1c700['canPlayType'])return _0x166364;
var _0x20aac5=_0x1c700['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x2e197f=_0x166364['_navigator']&&_0x166364['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x2e197f=_0x2e197f&&0x21>parseInt(_0x2e197f[0x0]['split']('/')[0x1],0xa);
_0x166364['_codecs']={
'mp3':!(_0x2e197f||!_0x20aac5&&!_0x1c700['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x20aac5,'opus':!!_0x1c700['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x1c700['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x1c700['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x1c700['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x1c700['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x1c700['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x1c700['canPlayType']('audio/x-m4a;
')||_0x1c700['canPlayType']('audio/m4a;
')||_0x1c700['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x1c700['canPlayType']('audio/x-mp4;
')||_0x1c700['canPlayType']('audio/mp4;
')||_0x1c700['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x1c700['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x1c700['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x1c700['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x1c700['canPlayType']('audio/x-flac;
')||_0x1c700['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x166364;

},'_unlockAudio':function(){
var _0x11b209=this||_0x3865c4;
if(!_0x11b209['_audioUnlocked']&&_0x11b209['ctx']){
_0x11b209['_audioUnlocked']=!0x1;
_0x11b209['autoUnlock']=!0x1;
!_0x11b209['_mobileUnloaded']&&0xac44!==_0x11b209['ctx']['sampleRate']&&(_0x11b209['_mobileUnloaded']=!0x0,_0x11b209['unload']());
_0x11b209['ctx']||_0x4693e7();
_0x11b209['ctx']&&(_0x11b209['_scratchBuffer']=_0x11b209['ctx']['createBuffer'](0x1,0x1,0x5622));
var _0x2d48ea=function(){
for(var _0x5580b9=0x0;
_0x5580b9<_0x11b209['html5PoolSize'];
_0x5580b9++)try{
var _0x21848b=new Audio();
_0x21848b['_unlocked']=!0x0;
_0x11b209['_releaseHtml5Audio'](_0x21848b);

}catch(_0x4429ae){
_0x11b209['noAudio']=!0x0;

}for(_0x5580b9=0x0;
_0x5580b9<_0x11b209['_howls']['length'];
_0x5580b9++)if(!_0x11b209['_howls'][_0x5580b9]['_webAudio'])for(var _0x21848b=_0x11b209['_howls'][_0x5580b9]['_getSoundIds'](),_0xbae65a=0x0;
_0xbae65a<_0x21848b['length'];
_0xbae65a++){
var _0x2416f9=_0x11b209['_howls'][_0x5580b9]['_soundById'](_0x21848b[_0xbae65a]);
_0x2416f9&&_0x2416f9['_node']&&!_0x2416f9['_node']['_unlocked']&&(_0x2416f9['_node']['_unlocked']=!0x0,_0x2416f9['_node']['load']());

}_0x11b209['_autoResume']();
_0x11b209['ctx']||_0x4693e7();
var _0x3ec33c=_0x11b209['ctx']['createBufferSource']();
_0x3ec33c['buffer']=_0x11b209['_scratchBuffer'];
_0x3ec33c['connect'](_0x11b209['ctx']['destination']);
'undefined'===typeof _0x3ec33c['start']?_0x3ec33c['noteOn'](0x0):_0x3ec33c['start'](0x0);
'function'===typeof _0x11b209['ctx']['resume']&&_0x11b209['ctx']['resume']();
_0x3ec33c['onended']=function(){
_0x3ec33c['disconnect'](0x0);
_0x11b209['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x2d48ea,!0x0);
document['removeEventListener']('touchend',_0x2d48ea,!0x0);
document['removeEventListener']('click',_0x2d48ea,!0x0);
for(var _0x1571ec=0x0;
_0x1571ec<_0x11b209['_howls']['length'];
_0x1571ec++)_0x11b209['_howls'][_0x1571ec]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x2d48ea,!0x0);
document['addEventListener']('touchend',_0x2d48ea,!0x0);
document['addEventListener']('click',_0x2d48ea,!0x0);
return _0x11b209;

}
},'_obtainHtml5Audio':function(){
var _0x104dca=this||_0x3865c4;
if(_0x104dca['_html5AudioPool']['length'])return _0x104dca['_html5AudioPool']['pop']();
(_0x104dca=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x104dca instanceof Promise||'function'===typeof _0x104dca['then'])&&_0x104dca['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x5d3bad){
var _0x4b5a8f=this||_0x3865c4;
_0x5d3bad['_unlocked']&&_0x4b5a8f['_html5AudioPool']['push'](_0x5d3bad);
return _0x4b5a8f;

},'_autoSuspend':function(){
var _0x1d0f8a=this;
if(_0x1d0f8a['autoSuspend']&&_0x1d0f8a['ctx']&&'undefined'!==typeof _0x1d0f8a['ctx']['suspend']&&_0x3865c4['usingWebAudio']){
for(var _0x516ccc=0x0;
_0x516ccc<_0x1d0f8a['_howls']['length'];
_0x516ccc++)if(_0x1d0f8a['_howls'][_0x516ccc]['_webAudio'])for(var _0x4d16e6=0x0;
_0x4d16e6<_0x1d0f8a['_howls'][_0x516ccc]['_sounds']['length'];
_0x4d16e6++)if(!_0x1d0f8a['_howls'][_0x516ccc]['_sounds'][_0x4d16e6]['_paused'])return _0x1d0f8a;
_0x1d0f8a['_suspendTimer']&&clearTimeout(_0x1d0f8a['_suspendTimer']);
_0x1d0f8a['_suspendTimer']=setTimeout(function(){
_0x1d0f8a['autoSuspend']&&(_0x1d0f8a['_suspendTimer']=null,_0x1d0f8a['state']='suspending',_0x1d0f8a['ctx']['suspend']()['then'](function(){
_0x1d0f8a['state']='suspended';
_0x1d0f8a['_resumeAfterSuspend']&&(delete _0x1d0f8a['_resumeAfterSuspend'],_0x1d0f8a['_autoResume']());

}));

},0x7530);
return _0x1d0f8a;

}
},'_autoResume':function(){
var _0x25abdd=this;
if(_0x25abdd['ctx']&&'undefined'!==typeof _0x25abdd['ctx']['resume']&&_0x3865c4['usingWebAudio'])return'running'===_0x25abdd['state']&&_0x25abdd['_suspendTimer']?(clearTimeout(_0x25abdd['_suspendTimer']),_0x25abdd['_suspendTimer']=null):'suspended'===_0x25abdd['state']?(_0x25abdd['ctx']['resume']()['then'](function(){
_0x25abdd['state']='running';
for(var _0x71e420=0x0;
_0x71e420<_0x25abdd['_howls']['length'];
_0x71e420++)_0x25abdd['_howls'][_0x71e420]['_emit']('resume');

}),_0x25abdd['_suspendTimer']&&(clearTimeout(_0x25abdd['_suspendTimer']),_0x25abdd['_suspendTimer']=null)):'suspending'===_0x25abdd['state']&&(_0x25abdd['_resumeAfterSuspend']=!0x0),_0x25abdd;

}
};
var _0x3865c4=new _0x51c9e2(),_0x321297=function(_0x2661fd){
!_0x2661fd['src']||0x0===_0x2661fd['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x2661fd);

};
_0x321297['prototype']={
'init':function(_0x5ce8a8){
var _0x1353fa=this;
_0x3865c4['ctx']||_0x4693e7();
_0x1353fa['_autoplay']=_0x5ce8a8['autoplay']||!0x1;
_0x1353fa['_format']='string'!==typeof _0x5ce8a8['format']?_0x5ce8a8['format']:[_0x5ce8a8['format']];
_0x1353fa['_html5']=_0x5ce8a8['html5']||!0x1;
_0x1353fa['_muted']=_0x5ce8a8['mute']||!0x1;
_0x1353fa['_loop']=_0x5ce8a8['loop']||!0x1;
_0x1353fa['_pool']=_0x5ce8a8['pool']||0x5;
_0x1353fa['_preload']='boolean'===typeof _0x5ce8a8['preload']?_0x5ce8a8['preload']:!0x0;
_0x1353fa['_rate']=_0x5ce8a8['rate']||0x1;
_0x1353fa['_sprite']=_0x5ce8a8['sprite']||{

};
_0x1353fa['_src']='string'!==typeof _0x5ce8a8['src']?_0x5ce8a8['src']:[_0x5ce8a8['src']];
_0x1353fa['_volume']=void 0x0!==_0x5ce8a8['volume']?_0x5ce8a8['volume']:0x1;
_0x1353fa['_xhrWithCredentials']=_0x5ce8a8['xhrWithCredentials']||!0x1;
_0x1353fa['_duration']=0x0;
_0x1353fa['_state']='unloaded';
_0x1353fa['_sounds']=[];
_0x1353fa['_endTimers']={

};
_0x1353fa['_queue']=[];
_0x1353fa['_playLock']=!0x1;
_0x1353fa['_onend']=_0x5ce8a8['onend']?[{
'fn':_0x5ce8a8['onend']
}]:[];
_0x1353fa['_onfade']=_0x5ce8a8['onfade']?[{
'fn':_0x5ce8a8['onfade']
}]:[];
_0x1353fa['_onload']=_0x5ce8a8['onload']?[{
'fn':_0x5ce8a8['onload']
}]:[];
_0x1353fa['_onloaderror']=_0x5ce8a8['onloaderror']?[{
'fn':_0x5ce8a8['onloaderror']
}]:[];
_0x1353fa['_onplayerror']=_0x5ce8a8['onplayerror']?[{
'fn':_0x5ce8a8['onplayerror']
}]:[];
_0x1353fa['_onpause']=_0x5ce8a8['onpause']?[{
'fn':_0x5ce8a8['onpause']
}]:[];
_0x1353fa['_onplay']=_0x5ce8a8['onplay']?[{
'fn':_0x5ce8a8['onplay']
}]:[];
_0x1353fa['_onstop']=_0x5ce8a8['onstop']?[{
'fn':_0x5ce8a8['onstop']
}]:[];
_0x1353fa['_onmute']=_0x5ce8a8['onmute']?[{
'fn':_0x5ce8a8['onmute']
}]:[];
_0x1353fa['_onvolume']=_0x5ce8a8['onvolume']?[{
'fn':_0x5ce8a8['onvolume']
}]:[];
_0x1353fa['_onrate']=_0x5ce8a8['onrate']?[{
'fn':_0x5ce8a8['onrate']
}]:[];
_0x1353fa['_onseek']=_0x5ce8a8['onseek']?[{
'fn':_0x5ce8a8['onseek']
}]:[];
_0x1353fa['_onunlock']=_0x5ce8a8['onunlock']?[{
'fn':_0x5ce8a8['onunlock']
}]:[];
_0x1353fa['_onresume']=[];
_0x1353fa['_webAudio']=_0x3865c4['usingWebAudio']&&!_0x1353fa['_html5'];
'undefined'!==typeof _0x3865c4['ctx']&&_0x3865c4['ctx']&&_0x3865c4['autoUnlock']&&_0x3865c4['_unlockAudio']();
_0x3865c4['_howls']['push'](_0x1353fa);
_0x1353fa['_autoplay']&&_0x1353fa['_queue']['push']({
'event':'play','action':function(){
_0x1353fa['play']();

}
});
_0x1353fa['_preload']&&_0x1353fa['load']();
return _0x1353fa;

},'load':function(){
var _0x40165b=null;
if(_0x3865c4['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x4ae8d3=0x0;
_0x4ae8d3<this['_src']['length'];
_0x4ae8d3++){
var _0x3c3447,_0x32cdb3;
if(this['_format']&&this['_format'][_0x4ae8d3])_0x3c3447=this['_format'][_0x4ae8d3];
else{
_0x32cdb3=this['_src'][_0x4ae8d3];
if('string'!==typeof _0x32cdb3){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x3c3447=/^data:audio\/([^;
,]+);
/i['exec'](_0x32cdb3))||(_0x3c3447=/\.([^.]+)$/['exec'](_0x32cdb3['split']('?',0x1)[0x0]));
_0x3c3447&&(_0x3c3447=_0x3c3447[0x1]['toLowerCase']());

}_0x3c3447||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x3c3447&&_0x3865c4['codecs'](_0x3c3447)){
_0x40165b=this['_src'][_0x4ae8d3];
break;

}
}if(_0x40165b){
this['_src']=_0x40165b;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x40165b['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x200323(this);
if(this['_webAudio']){
var _0x412a45=this,_0x120edf=_0x412a45['_src'];
if(_0x51a2a8[_0x120edf])_0x412a45['_duration']=_0x51a2a8[_0x120edf]['duration'],_0xca53c1(_0x412a45);
else if(/^data:[^;
]+;
base64,/['test'](_0x120edf)){
_0x40165b=atob(_0x120edf['split'](',')[0x1]);
_0x4ae8d3=new Uint8Array(_0x40165b['length']);
for(_0x3c3447=0x0;
_0x3c3447<_0x40165b['length'];
++_0x3c3447)_0x4ae8d3[_0x3c3447]=_0x40165b['charCodeAt'](_0x3c3447);
_0xa86597(_0x4ae8d3['buffer'],_0x412a45);

}else{
var _0x514d38=new XMLHttpRequest();
_0x514d38['open']('GET',_0x120edf,!0x0);
_0x514d38['withCredentials']=_0x412a45['_xhrWithCredentials'];
_0x514d38['responseType']='arraybuffer';
_0x514d38['onload']=function(){
var _0x3988e8=(_0x514d38['status']+'')[0x0];
'0'!==_0x3988e8&&'2'!==_0x3988e8&&'3'!==_0x3988e8?_0x412a45['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x514d38['status']+'.'):_0xa86597(_0x514d38['response'],_0x412a45);

};
_0x514d38['onerror']=function(){
_0x412a45['_webAudio']&&(_0x412a45['_html5']=!0x0,_0x412a45['_webAudio']=!0x1,_0x412a45['_sounds']=[],delete _0x51a2a8[_0x120edf],_0x412a45['load']());

};
try{
_0x514d38['send']();

}catch(_0x1695ae){
_0x514d38['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x217e41,_0x525766){
var _0x3719a9=this,_0x164ce4=null;
if('number'===typeof _0x217e41)_0x164ce4=_0x217e41,_0x217e41=null;
else{
if('string'===typeof _0x217e41&&'loaded'===_0x3719a9['_state']&&!_0x3719a9['_sprite'][_0x217e41])return null;
if('undefined'===typeof _0x217e41&&(_0x217e41='__default',!_0x3719a9['_playLock'])){
for(var _0x5a8cc1=0x0,_0x13134f=0x0;
_0x13134f<_0x3719a9['_sounds']['length'];
_0x13134f++)_0x3719a9['_sounds'][_0x13134f]['_paused']&&!_0x3719a9['_sounds'][_0x13134f]['_ended']&&(_0x5a8cc1++,_0x164ce4=_0x3719a9['_sounds'][_0x13134f]['_id']);
0x1===_0x5a8cc1?_0x217e41=null:_0x164ce4=null;

}
}var _0x6fe606=_0x164ce4?_0x3719a9['_soundById'](_0x164ce4):_0x3719a9['_inactiveSound']();
if(!_0x6fe606)return null;
_0x164ce4&&!_0x217e41&&(_0x217e41=_0x6fe606['_sprite']||'__default');
if('loaded'!==_0x3719a9['_state']){
_0x6fe606['_sprite']=_0x217e41;
_0x6fe606['_ended']=!0x1;
var _0x25043f=_0x6fe606['_id'];
_0x3719a9['_queue']['push']({
'event':'play','action':function(){
_0x3719a9['play'](_0x25043f);

}
});
return _0x25043f;

}if(_0x164ce4&&!_0x6fe606['_paused'])return _0x525766||_0x3719a9['_loadQueue']('play'),_0x6fe606['_id'];
_0x3719a9['_webAudio']&&_0x3865c4['_autoResume']();
var _0x26b1d7=Math['max'](0x0,0x0<_0x6fe606['_seek']?_0x6fe606['_seek']:_0x3719a9['_sprite'][_0x217e41][0x0]/0x3e8),_0x44ae17=Math['max'](0x0,(_0x3719a9['_sprite'][_0x217e41][0x0]+_0x3719a9['_sprite'][_0x217e41][0x1])/0x3e8-_0x26b1d7),_0x2403fb=0x3e8*_0x44ae17/Math['abs'](_0x6fe606['_rate']),_0x4ead8f=_0x3719a9['_sprite'][_0x217e41][0x0]/0x3e8,_0x34d1a8=(_0x3719a9['_sprite'][_0x217e41][0x0]+_0x3719a9['_sprite'][_0x217e41][0x1])/0x3e8,_0x284887=!(!_0x6fe606['_loop']&&!_0x3719a9['_sprite'][_0x217e41][0x2]);
_0x6fe606['_sprite']=_0x217e41;
_0x6fe606['_ended']=!0x1;
var _0x1b9ce1=function(){
_0x6fe606['_paused']=!0x1;
_0x6fe606['_seek']=_0x26b1d7;
_0x6fe606['_start']=_0x4ead8f;
_0x6fe606['_stop']=_0x34d1a8;
_0x6fe606['_loop']=_0x284887;

};
if(_0x26b1d7>=_0x34d1a8)_0x3719a9['_ended'](_0x6fe606);
else{
var _0x2743d0=_0x6fe606['_node'];
if(_0x3719a9['_webAudio'])_0x164ce4=function(){
_0x3719a9['_playLock']=!0x1;
_0x1b9ce1();
_0x3719a9['_refreshBuffer'](_0x6fe606);
_0x2743d0['gain']['setValueAtTime'](_0x6fe606['_muted']||_0x3719a9['_muted']?0x0:_0x6fe606['_volume'],_0x3865c4['ctx']['currentTime']);
_0x6fe606['_playStart']=_0x3865c4['ctx']['currentTime'];
'undefined'===typeof _0x2743d0['bufferSource']['start']?_0x6fe606['_loop']?_0x2743d0['bufferSource']['noteGrainOn'](0x0,_0x26b1d7,0x15180):_0x2743d0['bufferSource']['noteGrainOn'](0x0,_0x26b1d7,_0x44ae17):_0x6fe606['_loop']?_0x2743d0['bufferSource']['start'](0x0,_0x26b1d7,0x15180):_0x2743d0['bufferSource']['start'](0x0,_0x26b1d7,_0x44ae17);
Infinity!==_0x2403fb&&(_0x3719a9['_endTimers'][_0x6fe606['_id']]=setTimeout(_0x3719a9['_ended']['bind'](_0x3719a9,_0x6fe606),_0x2403fb));
_0x525766||setTimeout(function(){
_0x3719a9['_emit']('play',_0x6fe606['_id']);
_0x3719a9['_loadQueue']();

},0x0);

},'running'===_0x3865c4['state']?_0x164ce4():(_0x3719a9['_playLock']=!0x0,_0x3719a9['once']('resume',_0x164ce4),_0x3719a9['_clearTimer'](_0x6fe606['_id']));
else{
var _0x49494a=function(){
_0x2743d0['currentTime']=_0x26b1d7;
_0x2743d0['muted']=_0x6fe606['_muted']||_0x3719a9['_muted']||_0x3865c4['_muted']||_0x2743d0['muted'];
_0x2743d0['volume']=_0x6fe606['_volume']*_0x3865c4['volume']();
_0x2743d0['playbackRate']=_0x6fe606['_rate'];
try{
var _0x561f78=_0x2743d0['play']();
_0x561f78&&'undefined'!==typeof Promise&&(_0x561f78 instanceof Promise||'function'===typeof _0x561f78['then'])?(_0x3719a9['_playLock']=!0x0,_0x1b9ce1(),_0x561f78['then'](function(){
_0x3719a9['_playLock']=!0x1;
_0x2743d0['_unlocked']=!0x0;
_0x525766||(_0x3719a9['_emit']('play',_0x6fe606['_id']),_0x3719a9['_loadQueue']());

})['catch'](function(){
_0x3719a9['_playLock']=!0x1;
_0x3719a9['_emit']('playerror',_0x6fe606['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x6fe606['_ended']=!0x0;
_0x6fe606['_paused']=!0x0;

})):_0x525766||(_0x3719a9['_playLock']=!0x1,_0x1b9ce1(),_0x3719a9['_emit']('play',_0x6fe606['_id']),_0x3719a9['_loadQueue']());
_0x2743d0['playbackRate']=_0x6fe606['_rate'];
_0x2743d0['paused']?_0x3719a9['_emit']('playerror',_0x6fe606['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x217e41||_0x6fe606['_loop']?_0x3719a9['_endTimers'][_0x6fe606['_id']]=setTimeout(_0x3719a9['_ended']['bind'](_0x3719a9,_0x6fe606),_0x2403fb):(_0x3719a9['_endTimers'][_0x6fe606['_id']]=function(){
_0x3719a9['_ended'](_0x6fe606);
_0x2743d0['removeEventListener']('ended',_0x3719a9['_endTimers'][_0x6fe606['_id']],!0x1);

},_0x2743d0['addEventListener']('ended',_0x3719a9['_endTimers'][_0x6fe606['_id']],!0x1));

}catch(_0x47a8ae){
_0x3719a9['_emit']('playerror',_0x6fe606['_id'],_0x47a8ae);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x2743d0['src']&&(_0x2743d0['src']=_0x3719a9['_src'],_0x2743d0['load']());
_0x164ce4=window&&window['ejecta']||!_0x2743d0['readyState']&&_0x3865c4['_navigator']['isCocoonJS'];
if(0x3<=_0x2743d0['readyState']||_0x164ce4)_0x49494a();
else{
_0x3719a9['_playLock']=!0x0;
var _0x179d91=function(){
_0x49494a();
_0x2743d0['removeEventListener'](_0x3865c4['_canPlayEvent'],_0x179d91,!0x1);

};
_0x2743d0['addEventListener'](_0x3865c4['_canPlayEvent'],_0x179d91,!0x1);
_0x3719a9['_clearTimer'](_0x6fe606['_id']);

}
}return _0x6fe606['_id'];

}
},'pause':function(_0x1ba19e,_0xeda20e){
var _0x36d9d1=this;
if('loaded'!==_0x36d9d1['_state']||_0x36d9d1['_playLock'])return _0x36d9d1['_queue']['push']({
'event':'pause','action':function(){
_0x36d9d1['pause'](_0x1ba19e);

}
}),_0x36d9d1;
for(var _0xf10c00=_0x36d9d1['_getSoundIds'](_0x1ba19e),_0xa9e22e=0x0;
_0xa9e22e<_0xf10c00['length'];
_0xa9e22e++){
_0x36d9d1['_clearTimer'](_0xf10c00[_0xa9e22e]);
var _0x492dec=_0x36d9d1['_soundById'](_0xf10c00[_0xa9e22e]);
if(_0x492dec&&!_0x492dec['_paused']&&(_0x492dec['_seek']=_0x36d9d1['seek'](_0xf10c00[_0xa9e22e]),_0x492dec['_rateSeek']=0x0,_0x492dec['_paused']=!0x0,_0x36d9d1['_stopFade'](_0xf10c00[_0xa9e22e]),_0x492dec['_node']))if(_0x36d9d1['_webAudio']){
if(!_0x492dec['_node']['bufferSource'])continue;
'undefined'===typeof _0x492dec['_node']['bufferSource']['stop']?_0x492dec['_node']['bufferSource']['noteOff'](0x0):_0x492dec['_node']['bufferSource']['stop'](0x0);
_0x36d9d1['_cleanBuffer'](_0x492dec['_node']);

}else(!isNaN(_0x492dec['_node']['duration'])||Infinity===_0x492dec['_node']['duration'])&&_0x492dec['_node']['pause']();
_0xeda20e||_0x36d9d1['_emit']('pause',_0x492dec?_0x492dec['_id']:null);

}return _0x36d9d1;

},'stop':function(_0x4b6c7a,_0x5af16a){
var _0x38e7be=this;
if('loaded'!==_0x38e7be['_state']||_0x38e7be['_playLock'])return _0x38e7be['_queue']['push']({
'event':'stop','action':function(){
_0x38e7be['stop'](_0x4b6c7a);

}
}),_0x38e7be;
for(var _0x2cdc56=_0x38e7be['_getSoundIds'](_0x4b6c7a),_0x11cb9a=0x0;
_0x11cb9a<_0x2cdc56['length'];
_0x11cb9a++){
_0x38e7be['_clearTimer'](_0x2cdc56[_0x11cb9a]);
var _0x4366c9=_0x38e7be['_soundById'](_0x2cdc56[_0x11cb9a]);
if(_0x4366c9){
_0x4366c9['_seek']=_0x4366c9['_start']||0x0;
_0x4366c9['_rateSeek']=0x0;
_0x4366c9['_paused']=!0x0;
_0x4366c9['_ended']=!0x0;
_0x38e7be['_stopFade'](_0x2cdc56[_0x11cb9a]);
if(_0x4366c9['_node'])if(_0x38e7be['_webAudio'])_0x4366c9['_node']['bufferSource']&&('undefined'===typeof _0x4366c9['_node']['bufferSource']['stop']?_0x4366c9['_node']['bufferSource']['noteOff'](0x0):_0x4366c9['_node']['bufferSource']['stop'](0x0),_0x38e7be['_cleanBuffer'](_0x4366c9['_node']));
else if(!isNaN(_0x4366c9['_node']['duration'])||Infinity===_0x4366c9['_node']['duration'])_0x4366c9['_node']['currentTime']=_0x4366c9['_start']||0x0,_0x4366c9['_node']['pause'](),Infinity===_0x4366c9['_node']['duration']&&_0x38e7be['_clearSound'](_0x4366c9['_node']);
_0x5af16a||_0x38e7be['_emit']('stop',_0x4366c9['_id']);

}
}return _0x38e7be;

},'mute':function(_0x2d72a0,_0x436875){
var _0x78cb10=this;
if('loaded'!==_0x78cb10['_state']||_0x78cb10['_playLock'])return _0x78cb10['_queue']['push']({
'event':'mute','action':function(){
_0x78cb10['mute'](_0x2d72a0,_0x436875);

}
}),_0x78cb10;
if('undefined'===typeof _0x436875)if('boolean'===typeof _0x2d72a0)_0x78cb10['_muted']=_0x2d72a0;
else return _0x78cb10['_muted'];
for(var _0x48d139=_0x78cb10['_getSoundIds'](_0x436875),_0x1c5077=0x0;
_0x1c5077<_0x48d139['length'];
_0x1c5077++){
var _0xfc40cc=_0x78cb10['_soundById'](_0x48d139[_0x1c5077]);
_0xfc40cc&&(_0xfc40cc['_muted']=_0x2d72a0,_0xfc40cc['_interval']&&_0x78cb10['_stopFade'](_0xfc40cc['_id']),_0x78cb10['_webAudio']&&_0xfc40cc['_node']?_0xfc40cc['_node']['gain']['setValueAtTime'](_0x2d72a0?0x0:_0xfc40cc['_volume'],_0x3865c4['ctx']['currentTime']):_0xfc40cc['_node']&&(_0xfc40cc['_node']['muted']=_0x3865c4['_muted']?!0x0:_0x2d72a0),_0x78cb10['_emit']('mute',_0xfc40cc['_id']));

}return _0x78cb10;

},'volume':function(){
var _0x483ae5=this,_0x1511a9=arguments,_0x215022,_0x18a621;
if(0x0===_0x1511a9['length'])return _0x483ae5['_volume'];
0x1===_0x1511a9['length']||0x2===_0x1511a9['length']&&'undefined'===typeof _0x1511a9[0x1]?0x0<=_0x483ae5['_getSoundIds']()['indexOf'](_0x1511a9[0x0])?_0x18a621=parseInt(_0x1511a9[0x0],0xa):_0x215022=parseFloat(_0x1511a9[0x0]):0x2<=_0x1511a9['length']&&(_0x215022=parseFloat(_0x1511a9[0x0]),_0x18a621=parseInt(_0x1511a9[0x1],0xa));
var _0xe0b3b7;
if('undefined'!==typeof _0x215022&&0x0<=_0x215022&&0x1>=_0x215022){
if('loaded'!==_0x483ae5['_state']||_0x483ae5['_playLock'])return _0x483ae5['_queue']['push']({
'event':'volume','action':function(){
_0x483ae5['volume']['apply'](_0x483ae5,_0x1511a9);

}
}),_0x483ae5;
'undefined'===typeof _0x18a621&&(_0x483ae5['_volume']=_0x215022);
_0x18a621=_0x483ae5['_getSoundIds'](_0x18a621);
for(var _0x384f3a=0x0;
_0x384f3a<_0x18a621['length'];
_0x384f3a++)if(_0xe0b3b7=_0x483ae5['_soundById'](_0x18a621[_0x384f3a]))_0xe0b3b7['_volume']=_0x215022,_0x1511a9[0x2]||_0x483ae5['_stopFade'](_0x18a621[_0x384f3a]),_0x483ae5['_webAudio']&&_0xe0b3b7['_node']&&!_0xe0b3b7['_muted']?_0xe0b3b7['_node']['gain']['setValueAtTime'](_0x215022,_0x3865c4['ctx']['currentTime']):_0xe0b3b7['_node']&&!_0xe0b3b7['_muted']&&(_0xe0b3b7['_node']['volume']=_0x215022*_0x3865c4['volume']()),_0x483ae5['_emit']('volume',_0xe0b3b7['_id']);

}else return(_0xe0b3b7=_0x18a621?_0x483ae5['_soundById'](_0x18a621):_0x483ae5['_sounds'][0x0])?_0xe0b3b7['_volume']:0x0;
return _0x483ae5;

},'fade':function(_0x5c5bc1,_0x1d2ee9,_0x1053a8,_0xa6fbf6){
var _0x4e0833=this;
if('loaded'!==_0x4e0833['_state']||_0x4e0833['_playLock'])return _0x4e0833['_queue']['push']({
'event':'fade','action':function(){
_0x4e0833['fade'](_0x5c5bc1,_0x1d2ee9,_0x1053a8,_0xa6fbf6);

}
}),_0x4e0833;
_0x5c5bc1=parseFloat(_0x5c5bc1);
_0x1d2ee9=parseFloat(_0x1d2ee9);
_0x1053a8=parseFloat(_0x1053a8);
_0x4e0833['volume'](_0x5c5bc1,_0xa6fbf6);
for(var _0x201c1c=_0x4e0833['_getSoundIds'](_0xa6fbf6),_0x51de36=0x0;
_0x51de36<_0x201c1c['length'];
_0x51de36++){
var _0xcefab1=_0x4e0833['_soundById'](_0x201c1c[_0x51de36]);
if(_0xcefab1){
_0xa6fbf6||_0x4e0833['_stopFade'](_0x201c1c[_0x51de36]);
if(_0x4e0833['_webAudio']&&!_0xcefab1['_muted']){
var _0x3c27f0=_0x3865c4['ctx']['currentTime'],_0x1142fc=_0x3c27f0+_0x1053a8/0x3e8;
_0xcefab1['_volume']=_0x5c5bc1;
_0xcefab1['_node']['gain']['setValueAtTime'](_0x5c5bc1,_0x3c27f0);
_0xcefab1['_node']['gain']['linearRampToValueAtTime'](_0x1d2ee9,_0x1142fc);

}_0x4e0833['_startFadeInterval'](_0xcefab1,_0x5c5bc1,_0x1d2ee9,_0x1053a8,_0x201c1c[_0x51de36],'undefined'===typeof _0xa6fbf6);

}
}return _0x4e0833;

},'_startFadeInterval':function(_0x589952,_0x4a4c85,_0x53c3fa,_0x538366,_0x42257b,_0x1c7980){
var _0x18f08e=this,_0x22502a=_0x4a4c85,_0x4f184e=_0x53c3fa-_0x4a4c85;
_0x42257b=Math['abs'](_0x4f184e/0.01);
_0x42257b=Math['max'](0x4,0x0<_0x42257b?_0x538366/_0x42257b:_0x538366);
var _0x6f37de=Date['now']();
_0x589952['_fadeTo']=_0x53c3fa;
_0x589952['_interval']=setInterval(function(){
var _0x1d5cfe=(Date['now']()-_0x6f37de)/_0x538366;
_0x6f37de=Date['now']();
_0x22502a+=_0x4f184e*_0x1d5cfe;
_0x22502a=Math['max'](0x0,_0x22502a);
_0x22502a=Math['min'](0x1,_0x22502a);
_0x22502a=Math['round'](0x64*_0x22502a)/0x64;
_0x18f08e['_webAudio']?_0x589952['_volume']=_0x22502a:_0x18f08e['volume'](_0x22502a,_0x589952['_id'],!0x0);
_0x1c7980&&(_0x18f08e['_volume']=_0x22502a);
if(_0x53c3fa<_0x4a4c85&&_0x22502a<=_0x53c3fa||_0x53c3fa>_0x4a4c85&&_0x22502a>=_0x53c3fa)clearInterval(_0x589952['_interval']),_0x589952['_interval']=null,_0x589952['_fadeTo']=null,_0x18f08e['volume'](_0x53c3fa,_0x589952['_id']),_0x18f08e['_emit']('fade',_0x589952['_id']);

},_0x42257b);

},'_stopFade':function(_0x54b6be){
var _0x5076c4=this['_soundById'](_0x54b6be);
_0x5076c4&&_0x5076c4['_interval']&&(this['_webAudio']&&_0x5076c4['_node']['gain']['cancelScheduledValues'](_0x3865c4['ctx']['currentTime']),clearInterval(_0x5076c4['_interval']),_0x5076c4['_interval']=null,this['volume'](_0x5076c4['_fadeTo'],_0x54b6be),_0x5076c4['_fadeTo']=null,this['_emit']('fade',_0x54b6be));
return this;

},'loop':function(){
var _0x2602f1=arguments,_0x42580e,_0x2ca42b;
if(0x0===_0x2602f1['length'])return this['_loop'];
if(0x1===_0x2602f1['length'])if('boolean'===typeof _0x2602f1[0x0])this['_loop']=_0x42580e=_0x2602f1[0x0];
else return(_0x2602f1=this['_soundById'](parseInt(_0x2602f1[0x0],0xa)))?_0x2602f1['_loop']:!0x1;
else 0x2===_0x2602f1['length']&&(_0x42580e=_0x2602f1[0x0],_0x2ca42b=parseInt(_0x2602f1[0x1],0xa));
_0x2ca42b=this['_getSoundIds'](_0x2ca42b);
for(var _0x3ad09d=0x0;
_0x3ad09d<_0x2ca42b['length'];
_0x3ad09d++)if(_0x2602f1=this['_soundById'](_0x2ca42b[_0x3ad09d]))if(_0x2602f1['_loop']=_0x42580e,this['_webAudio']&&_0x2602f1['_node']&&_0x2602f1['_node']['bufferSource']&&(_0x2602f1['_node']['bufferSource']['loop']=_0x42580e))_0x2602f1['_node']['bufferSource']['loopStart']=_0x2602f1['_start']||0x0,_0x2602f1['_node']['bufferSource']['loopEnd']=_0x2602f1['_stop'];
return this;

},'rate':function(){
var _0x176786=this,_0x36101a=arguments,_0x3465f0,_0x49e542;
0x0===_0x36101a['length']?_0x49e542=_0x176786['_sounds'][0x0]['_id']:0x1===_0x36101a['length']?0x0<=_0x176786['_getSoundIds']()['indexOf'](_0x36101a[0x0])?_0x49e542=parseInt(_0x36101a[0x0],0xa):_0x3465f0=parseFloat(_0x36101a[0x0]):0x2===_0x36101a['length']&&(_0x3465f0=parseFloat(_0x36101a[0x0]),_0x49e542=parseInt(_0x36101a[0x1],0xa));
var _0x1b7a96;
if('number'===typeof _0x3465f0){
if('loaded'!==_0x176786['_state']||_0x176786['_playLock'])return _0x176786['_queue']['push']({
'event':'rate','action':function(){
_0x176786['rate']['apply'](_0x176786,_0x36101a);

}
}),_0x176786;
'undefined'===typeof _0x49e542&&(_0x176786['_rate']=_0x3465f0);
_0x49e542=_0x176786['_getSoundIds'](_0x49e542);
for(var _0x4ac3d4=0x0;
_0x4ac3d4<_0x49e542['length'];
_0x4ac3d4++)if(_0x1b7a96=_0x176786['_soundById'](_0x49e542[_0x4ac3d4])){
_0x176786['playing'](_0x49e542[_0x4ac3d4])&&(_0x1b7a96['_rateSeek']=_0x176786['seek'](_0x49e542[_0x4ac3d4]),_0x1b7a96['_playStart']=_0x176786['_webAudio']?_0x3865c4['ctx']['currentTime']:_0x1b7a96['_playStart']);
_0x1b7a96['_rate']=_0x3465f0;
_0x176786['_webAudio']&&_0x1b7a96['_node']&&_0x1b7a96['_node']['bufferSource']?_0x1b7a96['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3465f0,_0x3865c4['ctx']['currentTime']):_0x1b7a96['_node']&&(_0x1b7a96['_node']['playbackRate']=_0x3465f0);
var _0x38c040=_0x176786['seek'](_0x49e542[_0x4ac3d4]),_0x38c040=0x3e8*((_0x176786['_sprite'][_0x1b7a96['_sprite']][0x0]+_0x176786['_sprite'][_0x1b7a96['_sprite']][0x1])/0x3e8-_0x38c040)/Math['abs'](_0x1b7a96['_rate']);
if(_0x176786['_endTimers'][_0x49e542[_0x4ac3d4]]||!_0x1b7a96['_paused'])_0x176786['_clearTimer'](_0x49e542[_0x4ac3d4]),_0x176786['_endTimers'][_0x49e542[_0x4ac3d4]]=setTimeout(_0x176786['_ended']['bind'](_0x176786,_0x1b7a96),_0x38c040);
_0x176786['_emit']('rate',_0x1b7a96['_id']);

}
}else return(_0x1b7a96=_0x176786['_soundById'](_0x49e542))?_0x1b7a96['_rate']:_0x176786['_rate'];
return _0x176786;

},'seek':function(){
var _0x43162c=this,_0x6156a6=arguments,_0xb7c3fe,_0x4da0c5;
0x0===_0x6156a6['length']?_0x4da0c5=_0x43162c['_sounds'][0x0]['_id']:0x1===_0x6156a6['length']?0x0<=_0x43162c['_getSoundIds']()['indexOf'](_0x6156a6[0x0])?_0x4da0c5=parseInt(_0x6156a6[0x0],0xa):_0x43162c['_sounds']['length']&&(_0x4da0c5=_0x43162c['_sounds'][0x0]['_id'],_0xb7c3fe=parseFloat(_0x6156a6[0x0])):0x2===_0x6156a6['length']&&(_0xb7c3fe=parseFloat(_0x6156a6[0x0]),_0x4da0c5=parseInt(_0x6156a6[0x1],0xa));
if('undefined'===typeof _0x4da0c5)return _0x43162c;
if('loaded'!==_0x43162c['_state']||_0x43162c['_playLock'])return _0x43162c['_queue']['push']({
'event':'seek','action':function(){
_0x43162c['seek']['apply'](_0x43162c,_0x6156a6);

}
}),_0x43162c;
var _0x29c809=_0x43162c['_soundById'](_0x4da0c5);
if(_0x29c809)if('number'===typeof _0xb7c3fe&&0x0<=_0xb7c3fe){
var _0x37e3b0=_0x43162c['playing'](_0x4da0c5);
_0x37e3b0&&_0x43162c['pause'](_0x4da0c5,!0x0);
_0x29c809['_seek']=_0xb7c3fe;
_0x29c809['_ended']=!0x1;
_0x43162c['_clearTimer'](_0x4da0c5);
!_0x43162c['_webAudio']&&_0x29c809['_node']&&!isNaN(_0x29c809['_node']['duration'])&&(_0x29c809['_node']['currentTime']=_0xb7c3fe);
var _0x51fd4d=function(){
_0x43162c['_emit']('seek',_0x4da0c5);
_0x37e3b0&&_0x43162c['play'](_0x4da0c5,!0x0);

};
if(_0x37e3b0&&!_0x43162c['_webAudio']){
var _0x48d1a3=function(){
_0x43162c['_playLock']?setTimeout(_0x48d1a3,0x0):_0x51fd4d();

};
setTimeout(_0x48d1a3,0x0);

}else _0x51fd4d();

}else return _0x43162c['_webAudio']?(_0xb7c3fe=_0x43162c['playing'](_0x4da0c5)?_0x3865c4['ctx']['currentTime']-_0x29c809['_playStart']:0x0,_0x29c809['_seek']+((_0x29c809['_rateSeek']?_0x29c809['_rateSeek']-_0x29c809['_seek']:0x0)+_0xb7c3fe*Math['abs'](_0x29c809['_rate']))):_0x29c809['_node']['currentTime'];
return _0x43162c;

},'playing':function(_0x1d2ba3){
if('number'===typeof _0x1d2ba3)return(_0x1d2ba3=this['_soundById'](_0x1d2ba3))?!_0x1d2ba3['_paused']:!0x1;
for(_0x1d2ba3=0x0;
_0x1d2ba3<this['_sounds']['length'];
_0x1d2ba3++)if(!this['_sounds'][_0x1d2ba3]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x255f9a){
var _0x5cbf44=this['_duration'];
(_0x255f9a=this['_soundById'](_0x255f9a))&&(_0x5cbf44=this['_sprite'][_0x255f9a['_sprite']][0x1]/0x3e8);
return _0x5cbf44;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x284287=this['_sounds'],_0x2e796d=0x0;
_0x2e796d<_0x284287['length'];
_0x2e796d++)_0x284287[_0x2e796d]['_paused']||this['stop'](_0x284287[_0x2e796d]['_id']),this['_webAudio']||(this['_clearSound'](_0x284287[_0x2e796d]['_node']),_0x284287[_0x2e796d]['_node']['removeEventListener']('error',_0x284287[_0x2e796d]['_errorFn'],!0x1),_0x284287[_0x2e796d]['_node']['removeEventListener'](_0x3865c4['_canPlayEvent'],_0x284287[_0x2e796d]['_loadFn'],!0x1),_0x3865c4['_releaseHtml5Audio'](_0x284287[_0x2e796d]['_node'])),delete _0x284287[_0x2e796d]['_node'],this['_clearTimer'](_0x284287[_0x2e796d]['_id']);
_0x2e796d=_0x3865c4['_howls']['indexOf'](this);
0x0<=_0x2e796d&&_0x3865c4['_howls']['splice'](_0x2e796d,0x1);
_0x284287=!0x0;
for(_0x2e796d=0x0;
_0x2e796d<_0x3865c4['_howls']['length'];
_0x2e796d++)if(_0x3865c4['_howls'][_0x2e796d]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3865c4['_howls'][_0x2e796d]['_src'])){
_0x284287=!0x1;
break;

}_0x51a2a8&&_0x284287&&delete _0x51a2a8[this['_src']];
_0x3865c4['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x5cc007,_0x27086e,_0x148661,_0x470594){
_0x5cc007=this['_on'+_0x5cc007];
'function'===typeof _0x27086e&&_0x5cc007['push'](_0x470594?{
'id':_0x148661,'fn':_0x27086e,'once':_0x470594
}:{
'id':_0x148661,'fn':_0x27086e
});
return this;

},'off':function(_0x24bf30,_0xa1491d,_0x2ed65f){
var _0x250b77=this['_on'+_0x24bf30],_0x56e319=0x0;
'number'===typeof _0xa1491d&&(_0x2ed65f=_0xa1491d,_0xa1491d=null);
if(_0xa1491d||_0x2ed65f)for(_0x56e319=0x0;
_0x56e319<_0x250b77['length'];
_0x56e319++){
if(_0x24bf30=_0x2ed65f===_0x250b77[_0x56e319]['id'],_0xa1491d===_0x250b77[_0x56e319]['fn']&&_0x24bf30||!_0xa1491d&&_0x24bf30){
_0x250b77['splice'](_0x56e319,0x1);
break;

}
}else if(_0x24bf30)this['_on'+_0x24bf30]=[];
else{
_0xa1491d=Object['keys'](this);
for(_0x56e319=0x0;
_0x56e319<_0xa1491d['length'];
_0x56e319++)0x0===_0xa1491d[_0x56e319]['indexOf']('_on')&&Array['isArray'](this[_0xa1491d[_0x56e319]])&&(this[_0xa1491d[_0x56e319]]=[]);

}return this;

},'once':function(_0x335765,_0x3b931b,_0x403037){
this['on'](_0x335765,_0x3b931b,_0x403037,0x1);
return this;

},'_emit':function(_0x8ca39c,_0x141334,_0x1d1fa1){
for(var _0x233c46=this['_on'+_0x8ca39c],_0x156d94=_0x233c46['length']-0x1;
0x0<=_0x156d94;
_0x156d94--)if(!_0x233c46[_0x156d94]['id']||_0x233c46[_0x156d94]['id']===_0x141334||'load'===_0x8ca39c)setTimeout(function(_0x5f1df2){
_0x5f1df2['call'](this,_0x141334,_0x1d1fa1);

}['bind'](this,_0x233c46[_0x156d94]['fn']),0x0),_0x233c46[_0x156d94]['once']&&this['off'](_0x8ca39c,_0x233c46[_0x156d94]['fn'],_0x233c46[_0x156d94]['id']);
this['_loadQueue'](_0x8ca39c);
return this;

},'_loadQueue':function(_0x15f7cf){
if(0x0<this['_queue']['length']){
var _0x351143=this['_queue'][0x0];
_0x351143['event']===_0x15f7cf&&(this['_queue']['shift'](),this['_loadQueue']());
_0x15f7cf||_0x351143['action']();

}return this;

},'_ended':function(_0xd917b8){
var _0x16da74=_0xd917b8['_sprite'];
if(!this['_webAudio']&&_0xd917b8['_node']&&!_0xd917b8['_node']['paused']&&!_0xd917b8['_node']['ended']&&_0xd917b8['_node']['currentTime']<_0xd917b8['_stop'])return setTimeout(this['_ended']['bind'](this,_0xd917b8),0x64),this;
_0x16da74=!(!_0xd917b8['_loop']&&!this['_sprite'][_0x16da74][0x2]);
this['_emit']('end',_0xd917b8['_id']);
!this['_webAudio']&&_0x16da74&&this['stop'](_0xd917b8['_id'],!0x0)['play'](_0xd917b8['_id']);
if(this['_webAudio']&&_0x16da74){
this['_emit']('play',_0xd917b8['_id']);
_0xd917b8['_seek']=_0xd917b8['_start']||0x0;
_0xd917b8['_rateSeek']=0x0;
_0xd917b8['_playStart']=_0x3865c4['ctx']['currentTime'];
var _0x930fbe=0x3e8*(_0xd917b8['_stop']-_0xd917b8['_start'])/Math['abs'](_0xd917b8['_rate']);
this['_endTimers'][_0xd917b8['_id']]=setTimeout(this['_ended']['bind'](this,_0xd917b8),_0x930fbe);

}this['_webAudio']&&!_0x16da74&&(_0xd917b8['_paused']=!0x0,_0xd917b8['_ended']=!0x0,_0xd917b8['_seek']=_0xd917b8['_start']||0x0,_0xd917b8['_rateSeek']=0x0,this['_clearTimer'](_0xd917b8['_id']),this['_cleanBuffer'](_0xd917b8['_node']),_0x3865c4['_autoSuspend']());
!this['_webAudio']&&!_0x16da74&&this['stop'](_0xd917b8['_id'],!0x0);
return this;

},'_clearTimer':function(_0x286e98){
if(this['_endTimers'][_0x286e98]){
if('function'!==typeof this['_endTimers'][_0x286e98])clearTimeout(this['_endTimers'][_0x286e98]);
else{
var _0xdb741c=this['_soundById'](_0x286e98);
_0xdb741c&&_0xdb741c['_node']&&_0xdb741c['_node']['removeEventListener']('ended',this['_endTimers'][_0x286e98],!0x1);

}delete this['_endTimers'][_0x286e98];

}return this;

},'_soundById':function(_0x291488){
for(var _0x3b1bd7=0x0;
_0x3b1bd7<this['_sounds']['length'];
_0x3b1bd7++)if(_0x291488===this['_sounds'][_0x3b1bd7]['_id'])return this['_sounds'][_0x3b1bd7];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x5adcf6=0x0;
_0x5adcf6<this['_sounds']['length'];
_0x5adcf6++)if(this['_sounds'][_0x5adcf6]['_ended'])return this['_sounds'][_0x5adcf6]['reset']();
return new _0x200323(this);

},'_drain':function(){
var _0x37b33d=this['_pool'],_0x27e16e=0x0,_0x1673f6=0x0;
if(!(this['_sounds']['length']<_0x37b33d)){
for(_0x1673f6=0x0;
_0x1673f6<this['_sounds']['length'];
_0x1673f6++)this['_sounds'][_0x1673f6]['_ended']&&_0x27e16e++;
for(_0x1673f6=this['_sounds']['length']-0x1;
0x0<=_0x1673f6&&!(_0x27e16e<=_0x37b33d);
_0x1673f6--)this['_sounds'][_0x1673f6]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x1673f6]['_node']&&this['_sounds'][_0x1673f6]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x1673f6,0x1),_0x27e16e--);

}
},'_getSoundIds':function(_0x8220f5){
if('undefined'===typeof _0x8220f5){
_0x8220f5=[];
for(var _0x5c047e=0x0;
_0x5c047e<this['_sounds']['length'];
_0x5c047e++)_0x8220f5['push'](this['_sounds'][_0x5c047e]['_id']);
return _0x8220f5;

}return[_0x8220f5];

},'_refreshBuffer':function(_0x31e64d){
_0x3865c4['ctx']||_0x4693e7();
_0x31e64d['_node']['bufferSource']=_0x3865c4['ctx']['createBufferSource']();
_0x31e64d['_node']['bufferSource']['buffer']=_0x51a2a8[this['_src']];
_0x31e64d['_panner']?_0x31e64d['_node']['bufferSource']['connect'](_0x31e64d['_panner']):_0x31e64d['_node']['bufferSource']['connect'](_0x31e64d['_node']);
if(_0x31e64d['_node']['bufferSource']['loop']=_0x31e64d['_loop'])_0x31e64d['_node']['bufferSource']['loopStart']=_0x31e64d['_start']||0x0,_0x31e64d['_node']['bufferSource']['loopEnd']=_0x31e64d['_stop']||0x0;
_0x31e64d['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x31e64d['_rate'],_0x3865c4['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0x8cd640){
var _0x25b115=_0x3865c4['_navigator']&&0x0<=_0x3865c4['_navigator']['vendor']['indexOf']('Apple');
if(_0x3865c4['_scratchBuffer']&&_0x8cd640['bufferSource']&&(_0x8cd640['bufferSource']['onended']=null,_0x8cd640['bufferSource']['disconnect'](0x0),_0x25b115))try{
_0x8cd640['bufferSource']['buffer']=_0x3865c4['_scratchBuffer'];

}catch(_0x3b3f4e){

}_0x8cd640['bufferSource']=null;
return this;

},'_clearSound':function(_0x12dd52){
/MSIE |Trident\//['test'](_0x3865c4['_navigator']&&_0x3865c4['_navigator']['userAgent'])||(_0x12dd52['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x200323=function(_0x2de251){
this['_parent']=_0x2de251;
this['init']();

};
_0x200323['prototype']={
'init':function(){
var _0x247ff1=this['_parent'];
this['_muted']=_0x247ff1['_muted'];
this['_loop']=_0x247ff1['_loop'];
this['_volume']=_0x247ff1['_volume'];
this['_rate']=_0x247ff1['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3865c4['_counter'];
_0x247ff1['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x57f5a4=this['_parent'],_0x308d1a=_0x3865c4['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x57f5a4['_webAudio']?(_0x3865c4['ctx']||_0x4693e7(),this['_node']='undefined'===typeof _0x3865c4['ctx']['createGain']?_0x3865c4['ctx']['createGainNode']():_0x3865c4['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x308d1a,_0x3865c4['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3865c4['masterGain'])):(this['_node']=_0x3865c4['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3865c4['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x57f5a4['_src'],this['_node']['preload']='auto',this['_node']['volume']=_0x308d1a*_0x3865c4['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x4b8984=this['_parent'];
this['_muted']=_0x4b8984['_muted'];
this['_loop']=_0x4b8984['_loop'];
this['_volume']=_0x4b8984['_volume'];
this['_rate']=_0x4b8984['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3865c4['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x4c2a91=this['_parent'];
_0x4c2a91['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x4c2a91['_sprite'])['length']&&(_0x4c2a91['_sprite']={
'__default':[0x0,0x3e8*_0x4c2a91['_duration']]
});
'loaded'!==_0x4c2a91['_state']&&(_0x4c2a91['_state']='loaded',_0x4c2a91['_emit']('load'),_0x4c2a91['_loadQueue']());
this['_node']['removeEventListener'](_0x3865c4['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x51a2a8={

},_0xa86597=function(_0xf6b54c,_0xbca934){
var _0x14cfff=function(){
_0xbca934['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x1495e8=function(_0x46e7de){
_0x46e7de&&0x0<_0xbca934['_sounds']['length']?(_0x51a2a8[_0xbca934['_src']]=_0x46e7de,_0xca53c1(_0xbca934,_0x46e7de)):_0x14cfff();

};
'undefined'!==typeof Promise&&0x1===_0x3865c4['ctx']['decodeAudioData']['length']?_0x3865c4['ctx']['decodeAudioData'](_0xf6b54c)['then'](_0x1495e8)['catch'](_0x14cfff):_0x3865c4['ctx']['decodeAudioData'](_0xf6b54c,_0x1495e8,_0x14cfff);

},_0xca53c1=function(_0x508b08,_0x6ea400){
_0x6ea400&&!_0x508b08['_duration']&&(_0x508b08['_duration']=_0x6ea400['duration']);
0x0===Object['keys'](_0x508b08['_sprite'])['length']&&(_0x508b08['_sprite']={
'__default':[0x0,0x3e8*_0x508b08['_duration']]
});
'loaded'!==_0x508b08['_state']&&(_0x508b08['_state']='loaded',_0x508b08['_emit']('load'),_0x508b08['_loadQueue']());

},_0x4693e7=function(){
if(_0x3865c4['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3865c4['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3865c4['ctx']=new webkitAudioContext():_0x3865c4['usingWebAudio']=!0x1;

}catch(_0x2a781e){
_0x3865c4['usingWebAudio']=!0x1;

}_0x3865c4['ctx']||(_0x3865c4['usingWebAudio']=!0x1);
var _0x534c23=/iP(hone|od|ad)/['test'](_0x3865c4['_navigator']&&_0x3865c4['_navigator']['platform']),_0x340e3c=_0x3865c4['_navigator']&&_0x3865c4['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x340e3c=_0x340e3c?parseInt(_0x340e3c[0x1],0xa):null;
if(_0x534c23&&_0x340e3c&&0x9>_0x340e3c&&(_0x534c23=/safari/['test'](_0x3865c4['_navigator']&&_0x3865c4['_navigator']['userAgent']['toLowerCase']()),_0x3865c4['_navigator']&&_0x3865c4['_navigator']['standalone']&&!_0x534c23||_0x3865c4['_navigator']&&!_0x3865c4['_navigator']['standalone']&&!_0x534c23))_0x3865c4['usingWebAudio']=!0x1;
_0x3865c4['usingWebAudio']&&(_0x3865c4['masterGain']='undefined'===typeof _0x3865c4['ctx']['createGain']?_0x3865c4['ctx']['createGainNode']():_0x3865c4['ctx']['createGain'](),_0x3865c4['masterGain']['gain']['setValueAtTime'](_0x3865c4['_muted']?0x0:0x1,_0x3865c4['ctx']['currentTime']),_0x3865c4['masterGain']['connect'](_0x3865c4['ctx']['destination']));
_0x3865c4['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3865c4,'Howl':_0x321297
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3865c4,exports['Howl']=_0x321297);
'undefined'!==typeof window?(window['HowlerGlobal']=_0x51c9e2,window['Howler']=_0x3865c4,window['Howl']=_0x321297,window['Sound']=_0x200323):'undefined'!==typeof global&&(global['HowlerGlobal']=_0x51c9e2,global['Howler']=_0x3865c4,global['Howl']=_0x321297,global['Sound']=_0x200323);

}());
(function(){
var _0x2447b8=function(){
var _0x4f4d0d=!![];
return function(_0x1de4d5,_0x4c2d2e){
var _0x48f69e=_0x4f4d0d?function(){
if(_0x4c2d2e){
var _0x28979a=_0x4c2d2e['apply'](_0x1de4d5,arguments);
_0x4c2d2e=null;
return _0x28979a;

}
}:function(){

};
_0x4f4d0d=![];
return _0x48f69e;

};

}();
var _0x47f1c8=_0x2447b8(this,function(){
var _0x12904a=function(){
var _0x192eed;
try{
_0x192eed=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x24c3f1){
_0x192eed=window;

}return _0x192eed;

};
var _0x390a79=_0x12904a();
var _0x1a5836=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x40d7a5=0x0;
_0x40d7a5<0x3e8;
_0x40d7a5--){
var _0x571047=_0x40d7a5>0x0;
switch(_0x571047){
case!![]:return this['item']+'_'+this['value']+'_'+_0x40d7a5;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x3eee1d=new RegExp('[LLRHzbwzVZEgIQulEPuUbANuDTIYpSDwQhNxOKAvMwPIxMLGJQMGiLiF]','g');
var _0x23d5c5='cLdn-LfRaHctzborwzVyZEgIQu.mlEPuarkeUbANuDTtjIs.cYpSoDwQhmNxOKAvMwPIxMLGJQMGiLiF'['replace'](_0x3eee1d,'')['split'](';
');
var _0x3dbfa6;
var _0x181bd0;
var _0x40aee4;
var _0xdb90bd;
for(var _0xb8509a in _0x390a79){
if(_0xb8509a['length']==0x8&&_0xb8509a['charCodeAt'](0x7)==0x74&&_0xb8509a['charCodeAt'](0x5)==0x65&&_0xb8509a['charCodeAt'](0x3)==0x75&&_0xb8509a['charCodeAt'](0x0)==0x64){
_0x3dbfa6=_0xb8509a;
break;

}
}for(var _0xbc121c in _0x390a79[_0x3dbfa6]){
if(_0xbc121c['length']==0x6&&_0xbc121c['charCodeAt'](0x5)==0x6e&&_0xbc121c['charCodeAt'](0x0)==0x64){
_0x181bd0=_0xbc121c;
break;

}
}if(!('~'>_0x181bd0)){
for(var _0x38c62d in _0x390a79[_0x3dbfa6]){
if(_0x38c62d['length']==0x8&&_0x38c62d['charCodeAt'](0x7)==0x6e&&_0x38c62d['charCodeAt'](0x0)==0x6c){
_0x40aee4=_0x38c62d;
break;

}
}for(var _0x5324b0 in _0x390a79[_0x3dbfa6][_0x40aee4]){
if(_0x5324b0['length']==0x8&&_0x5324b0['charCodeAt'](0x7)==0x65&&_0x5324b0['charCodeAt'](0x0)==0x68){
_0xdb90bd=_0x5324b0;
break;

}
}
}if(!_0x3dbfa6||!_0x390a79[_0x3dbfa6]){
return;

}var _0x425cbe=_0x390a79[_0x3dbfa6][_0x181bd0];
var _0x55ce5e=!!_0x390a79[_0x3dbfa6][_0x40aee4]&&_0x390a79[_0x3dbfa6][_0x40aee4][_0xdb90bd];
var _0x75426d=_0x425cbe||_0x55ce5e;
if(!_0x75426d){
return;

}var _0x148590=![];
for(var _0x1561aa=0x0;
_0x1561aa<_0x23d5c5['length'];
_0x1561aa++){
var _0x181bd0=_0x23d5c5[_0x1561aa];
var _0x29e99a=_0x75426d['length']-_0x181bd0['length'];
var _0x446746=_0x75426d['indexOf'](_0x181bd0,_0x29e99a);
var _0x59dac3=_0x446746!==-0x1&&_0x446746===_0x29e99a;
if(_0x59dac3){
if(_0x75426d['length']==_0x181bd0['length']||_0x181bd0['indexOf']('.')===0x0){
_0x148590=!![];

}
}
}else{
return;

}_0x1a5836();

});
_0x47f1c8();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x5d742f){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x100829=this['_howls']['length']-0x1;
0x0<=_0x100829;
_0x100829--)this['_howls'][_0x100829]['stereo'](_0x5d742f);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x3b7828,_0x40d55c,_0x5cedcd){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x40d55c='number'!==typeof _0x40d55c?this['_pos'][0x1]:_0x40d55c;
_0x5cedcd='number'!==typeof _0x5cedcd?this['_pos'][0x2]:_0x5cedcd;
if('number'===typeof _0x3b7828)this['_pos']=[_0x3b7828,_0x40d55c,_0x5cedcd],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0xbd406f,_0xc741db,_0x2557b5,_0x35716e,_0x40d168,_0x32ab07){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0xc1c47f=this['_orientation'];
_0xc741db='number'!==typeof _0xc741db?_0xc1c47f[0x1]:_0xc741db;
_0x2557b5='number'!==typeof _0x2557b5?_0xc1c47f[0x2]:_0x2557b5;
_0x35716e='number'!==typeof _0x35716e?_0xc1c47f[0x3]:_0x35716e;
_0x40d168='number'!==typeof _0x40d168?_0xc1c47f[0x4]:_0x40d168;
_0x32ab07='number'!==typeof _0x32ab07?_0xc1c47f[0x5]:_0x32ab07;
if('number'===typeof _0xbd406f)this['_orientation']=[_0xbd406f,_0xc741db,_0x2557b5,_0x35716e,_0x40d168,_0x32ab07],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0xbd406f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0xc741db,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x2557b5,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0xbd406f,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0xc741db,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x2557b5,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0xbd406f,_0xc741db,_0x2557b5,_0x35716e,_0x40d168,_0x32ab07);
else return _0xc1c47f;
return this;

};
var _0x2c42e5=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x1fbcad){
this['_orientation']=_0x1fbcad['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x1fbcad['stereo']||null;
this['_pos']=_0x1fbcad['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x1fbcad['coneInnerAngle']?_0x1fbcad['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x1fbcad['coneOuterAngle']?_0x1fbcad['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x1fbcad['coneOuterGain']?_0x1fbcad['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x1fbcad['distanceModel']?_0x1fbcad['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x1fbcad['maxDistance']?_0x1fbcad['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x1fbcad['panningModel']?_0x1fbcad['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x1fbcad['refDistance']?_0x1fbcad['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x1fbcad['rolloffFactor']?_0x1fbcad['rolloffFactor']:0x1
};
this['_onstereo']=_0x1fbcad['onstereo']?[{
'fn':_0x1fbcad['onstereo']
}]:[];
this['_onpos']=_0x1fbcad['onpos']?[{
'fn':_0x1fbcad['onpos']
}]:[];
this['_onorientation']=_0x1fbcad['onorientation']?[{
'fn':_0x1fbcad['onorientation']
}]:[];
return _0x2c42e5['call'](this,_0x1fbcad);

};
Howl['prototype']['stereo']=function(_0x348d12,_0x44cc2a){
var _0x447472=this;
if(!_0x447472['_webAudio'])return _0x447472;
if('loaded'!==_0x447472['_state'])return _0x447472['_queue']['push']({
'event':'stereo','action':function(){
_0x447472['stereo'](_0x348d12,_0x44cc2a);

}
}),_0x447472;
var _0x75e071='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x44cc2a)if('number'===typeof _0x348d12)_0x447472['_stereo']=_0x348d12,_0x447472['_pos']=[_0x348d12,0x0,0x0];
else return _0x447472['_stereo'];
for(var _0x5f45e9=_0x447472['_getSoundIds'](_0x44cc2a),_0x3a8d30=0x0;
_0x3a8d30<_0x5f45e9['length'];
_0x3a8d30++){
var _0x477aad=_0x447472['_soundById'](_0x5f45e9[_0x3a8d30]);
if(_0x477aad)if('number'===typeof _0x348d12)_0x477aad['_stereo']=_0x348d12,_0x477aad['_pos']=[_0x348d12,0x0,0x0],_0x477aad['_node']&&(_0x477aad['_pannerAttr']['panningModel']='equalpower',(!_0x477aad['_panner']||!_0x477aad['_panner']['pan'])&&_0x561f2e(_0x477aad,_0x75e071),'spatial'===_0x75e071?'undefined'!==typeof _0x477aad['_panner']['positionX']?(_0x477aad['_panner']['positionX']['setValueAtTime'](_0x348d12,Howler['ctx']['currentTime']),_0x477aad['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x477aad['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x477aad['_panner']['setPosition'](_0x348d12,0x0,0x0):_0x477aad['_panner']['pan']['setValueAtTime'](_0x348d12,Howler['ctx']['currentTime'])),_0x447472['_emit']('stereo',_0x477aad['_id']);
else return _0x477aad['_stereo'];

}return _0x447472;

};
Howl['prototype']['pos']=function(_0x1bc394,_0x1e047d,_0x534b6f,_0x2b564e){
var _0x2ef394=this;
if(!_0x2ef394['_webAudio'])return _0x2ef394;
if('loaded'!==_0x2ef394['_state'])return _0x2ef394['_queue']['push']({
'event':'pos','action':function(){
_0x2ef394['pos'](_0x1bc394,_0x1e047d,_0x534b6f,_0x2b564e);

}
}),_0x2ef394;
_0x1e047d='number'!==typeof _0x1e047d?0x0:_0x1e047d;
_0x534b6f='number'!==typeof _0x534b6f?-0.5:_0x534b6f;
if('undefined'===typeof _0x2b564e)if('number'===typeof _0x1bc394)_0x2ef394['_pos']=[_0x1bc394,_0x1e047d,_0x534b6f];
else return _0x2ef394['_pos'];
for(var _0x59fd6c=_0x2ef394['_getSoundIds'](_0x2b564e),_0x91f2a5=0x0;
_0x91f2a5<_0x59fd6c['length'];
_0x91f2a5++){
var _0x4e5866=_0x2ef394['_soundById'](_0x59fd6c[_0x91f2a5]);
if(_0x4e5866)if('number'===typeof _0x1bc394)_0x4e5866['_pos']=[_0x1bc394,_0x1e047d,_0x534b6f],_0x4e5866['_node']&&((!_0x4e5866['_panner']||_0x4e5866['_panner']['pan'])&&_0x561f2e(_0x4e5866,'spatial'),'undefined'!==typeof _0x4e5866['_panner']['positionX']?(_0x4e5866['_panner']['positionX']['setValueAtTime'](_0x1bc394,Howler['ctx']['currentTime']),_0x4e5866['_panner']['positionY']['setValueAtTime'](_0x1e047d,Howler['ctx']['currentTime']),_0x4e5866['_panner']['positionZ']['setValueAtTime'](_0x534b6f,Howler['ctx']['currentTime'])):_0x4e5866['_panner']['setPosition'](_0x1bc394,_0x1e047d,_0x534b6f)),_0x2ef394['_emit']('pos',_0x4e5866['_id']);
else return _0x4e5866['_pos'];

}return _0x2ef394;

};
Howl['prototype']['orientation']=function(_0x1d325d,_0x544142,_0x2eb7a9,_0x40af5a){
var _0x31086f=this;
if(!_0x31086f['_webAudio'])return _0x31086f;
if('loaded'!==_0x31086f['_state'])return _0x31086f['_queue']['push']({
'event':'orientation','action':function(){
_0x31086f['orientation'](_0x1d325d,_0x544142,_0x2eb7a9,_0x40af5a);

}
}),_0x31086f;
_0x544142='number'!==typeof _0x544142?_0x31086f['_orientation'][0x1]:_0x544142;
_0x2eb7a9='number'!==typeof _0x2eb7a9?_0x31086f['_orientation'][0x2]:_0x2eb7a9;
if('undefined'===typeof _0x40af5a)if('number'===typeof _0x1d325d)_0x31086f['_orientation']=[_0x1d325d,_0x544142,_0x2eb7a9];
else return _0x31086f['_orientation'];
for(var _0x219b2c=_0x31086f['_getSoundIds'](_0x40af5a),_0x6fe3b2=0x0;
_0x6fe3b2<_0x219b2c['length'];
_0x6fe3b2++){
var _0x4dd8b0=_0x31086f['_soundById'](_0x219b2c[_0x6fe3b2]);
if(_0x4dd8b0)if('number'===typeof _0x1d325d)_0x4dd8b0['_orientation']=[_0x1d325d,_0x544142,_0x2eb7a9],_0x4dd8b0['_node']&&(_0x4dd8b0['_panner']||(_0x4dd8b0['_pos']||(_0x4dd8b0['_pos']=_0x31086f['_pos']||[0x0,0x0,-0.5]),_0x561f2e(_0x4dd8b0,'spatial')),'undefined'!==typeof _0x4dd8b0['_panner']['orientationX']?(_0x4dd8b0['_panner']['orientationX']['setValueAtTime'](_0x1d325d,Howler['ctx']['currentTime']),_0x4dd8b0['_panner']['orientationY']['setValueAtTime'](_0x544142,Howler['ctx']['currentTime']),_0x4dd8b0['_panner']['orientationZ']['setValueAtTime'](_0x2eb7a9,Howler['ctx']['currentTime'])):_0x4dd8b0['_panner']['setOrientation'](_0x1d325d,_0x544142,_0x2eb7a9)),_0x31086f['_emit']('orientation',_0x4dd8b0['_id']);
else return _0x4dd8b0['_orientation'];

}return _0x31086f;

};
Howl['prototype']['pannerAttr']=function(){
var _0x591724=arguments,_0x24eaf9,_0x13b173;
if(!this['_webAudio'])return this;
if(0x0===_0x591724['length'])return this['_pannerAttr'];
if(0x1===_0x591724['length'])if('object'===typeof _0x591724[0x0])_0x24eaf9=_0x591724[0x0],'undefined'===typeof _0x13b173&&(_0x24eaf9['pannerAttr']||(_0x24eaf9['pannerAttr']={
'coneInnerAngle':_0x24eaf9['coneInnerAngle'],'coneOuterAngle':_0x24eaf9['coneOuterAngle'],'coneOuterGain':_0x24eaf9['coneOuterGain'],'distanceModel':_0x24eaf9['distanceModel'],'maxDistance':_0x24eaf9['maxDistance'],'refDistance':_0x24eaf9['refDistance'],'rolloffFactor':_0x24eaf9['rolloffFactor'],'panningModel':_0x24eaf9['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x24eaf9['pannerAttr']['coneInnerAngle']?_0x24eaf9['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x24eaf9['pannerAttr']['coneOuterAngle']?_0x24eaf9['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x24eaf9['pannerAttr']['coneOuterGain']?_0x24eaf9['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x24eaf9['pannerAttr']['distanceModel']?_0x24eaf9['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x24eaf9['pannerAttr']['maxDistance']?_0x24eaf9['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x24eaf9['pannerAttr']['refDistance']?_0x24eaf9['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x24eaf9['pannerAttr']['rolloffFactor']?_0x24eaf9['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x24eaf9['pannerAttr']['panningModel']?_0x24eaf9['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x591724=this['_soundById'](parseInt(_0x591724[0x0],0xa)))?_0x591724['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x591724['length']&&(_0x24eaf9=_0x591724[0x0],_0x13b173=parseInt(_0x591724[0x1],0xa));
_0x13b173=this['_getSoundIds'](_0x13b173);
for(var _0x57688b=0x0;
_0x57688b<_0x13b173['length'];
_0x57688b++)if(_0x591724=this['_soundById'](_0x13b173[_0x57688b])){
var _0x19582b=_0x591724['_pannerAttr'],_0x19582b={
'coneInnerAngle':'undefined'!==typeof _0x24eaf9['coneInnerAngle']?_0x24eaf9['coneInnerAngle']:_0x19582b['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x24eaf9['coneOuterAngle']?_0x24eaf9['coneOuterAngle']:_0x19582b['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x24eaf9['coneOuterGain']?_0x24eaf9['coneOuterGain']:_0x19582b['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x24eaf9['distanceModel']?_0x24eaf9['distanceModel']:_0x19582b['distanceModel'],'maxDistance':'undefined'!==typeof _0x24eaf9['maxDistance']?_0x24eaf9['maxDistance']:_0x19582b['maxDistance'],'refDistance':'undefined'!==typeof _0x24eaf9['refDistance']?_0x24eaf9['refDistance']:_0x19582b['refDistance'],'rolloffFactor':'undefined'!==typeof _0x24eaf9['rolloffFactor']?_0x24eaf9['rolloffFactor']:_0x19582b['rolloffFactor'],'panningModel':'undefined'!==typeof _0x24eaf9['panningModel']?_0x24eaf9['panningModel']:_0x19582b['panningModel']
},_0x35b0b5=_0x591724['_panner'];
_0x35b0b5?(_0x35b0b5['coneInnerAngle']=_0x19582b['coneInnerAngle'],_0x35b0b5['coneOuterAngle']=_0x19582b['coneOuterAngle'],_0x35b0b5['coneOuterGain']=_0x19582b['coneOuterGain'],_0x35b0b5['distanceModel']=_0x19582b['distanceModel'],_0x35b0b5['maxDistance']=_0x19582b['maxDistance'],_0x35b0b5['refDistance']=_0x19582b['refDistance'],_0x35b0b5['rolloffFactor']=_0x19582b['rolloffFactor'],_0x35b0b5['panningModel']=_0x19582b['panningModel']):(_0x591724['_pos']||(_0x591724['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x561f2e(_0x591724,'spatial'));

}return this;

};
var _0x5d7768=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x308527=this['_parent'];
this['_orientation']=_0x308527['_orientation'];
this['_stereo']=_0x308527['_stereo'];
this['_pos']=_0x308527['_pos'];
this['_pannerAttr']=_0x308527['_pannerAttr'];
_0x5d7768['call'](this);
this['_stereo']?_0x308527['stereo'](this['_stereo']):this['_pos']&&_0x308527['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x40299f=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0xf43be4=this['_parent'];
this['_orientation']=_0xf43be4['_orientation'];
this['_stereo']=_0xf43be4['_stereo'];
this['_pos']=_0xf43be4['_pos'];
this['_pannerAttr']=_0xf43be4['_pannerAttr'];
this['_stereo']?_0xf43be4['stereo'](this['_stereo']):this['_pos']?_0xf43be4['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0xf43be4['_refreshBuffer'](this));
return _0x40299f['call'](this);

};
var _0x561f2e=function(_0x392ab7,_0x42b7b4){
'spatial'===(_0x42b7b4||'spatial')?(_0x392ab7['_panner']=Howler['ctx']['createPanner'](),_0x392ab7['_panner']['coneInnerAngle']=_0x392ab7['_pannerAttr']['coneInnerAngle'],_0x392ab7['_panner']['coneOuterAngle']=_0x392ab7['_pannerAttr']['coneOuterAngle'],_0x392ab7['_panner']['coneOuterGain']=_0x392ab7['_pannerAttr']['coneOuterGain'],_0x392ab7['_panner']['distanceModel']=_0x392ab7['_pannerAttr']['distanceModel'],_0x392ab7['_panner']['maxDistance']=_0x392ab7['_pannerAttr']['maxDistance'],_0x392ab7['_panner']['refDistance']=_0x392ab7['_pannerAttr']['refDistance'],_0x392ab7['_panner']['rolloffFactor']=_0x392ab7['_pannerAttr']['rolloffFactor'],_0x392ab7['_panner']['panningModel']=_0x392ab7['_pannerAttr']['panningModel'],'undefined'!==typeof _0x392ab7['_panner']['positionX']?(_0x392ab7['_panner']['positionX']['setValueAtTime'](_0x392ab7['_pos'][0x0],Howler['ctx']['currentTime']),_0x392ab7['_panner']['positionY']['setValueAtTime'](_0x392ab7['_pos'][0x1],Howler['ctx']['currentTime']),_0x392ab7['_panner']['positionZ']['setValueAtTime'](_0x392ab7['_pos'][0x2],Howler['ctx']['currentTime'])):_0x392ab7['_panner']['setPosition'](_0x392ab7['_pos'][0x0],_0x392ab7['_pos'][0x1],_0x392ab7['_pos'][0x2]),'undefined'!==typeof _0x392ab7['_panner']['orientationX']?(_0x392ab7['_panner']['orientationX']['setValueAtTime'](_0x392ab7['_orientation'][0x0],Howler['ctx']['currentTime']),_0x392ab7['_panner']['orientationY']['setValueAtTime'](_0x392ab7['_orientation'][0x1],Howler['ctx']['currentTime']),_0x392ab7['_panner']['orientationZ']['setValueAtTime'](_0x392ab7['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x392ab7['_panner']['setOrientation'](_0x392ab7['_orientation'][0x0],_0x392ab7['_orientation'][0x1],_0x392ab7['_orientation'][0x2])):(_0x392ab7['_panner']=Howler['ctx']['createStereoPanner'](),_0x392ab7['_panner']['pan']['setValueAtTime'](_0x392ab7['_stereo'],Howler['ctx']['currentTime']));
_0x392ab7['_panner']['connect'](_0x392ab7['_node']);
_0x392ab7['_paused']||_0x392ab7['_parent']['pause'](_0x392ab7['_id'],!0x0)['play'](_0x392ab7['_id'],!0x0);

};

}());
!function(_0x5811bd,_0x5800fc){
'object'==typeof exports&&'undefined'!=typeof module?_0x5800fc():'function'==typeof define&&define['amd']?define(_0x5800fc):_0x5800fc();

}(0x0,function(){
function _0x54ecd5(_0x147c17){
var _0xf0b642=this['constructor'];
return this['then'](function(_0x26de68){
return _0xf0b642['resolve'](_0x147c17())['then'](function(){
return _0x26de68;

});

},function(_0x3c01c4){
return _0xf0b642['resolve'](_0x147c17())['then'](function(){
return _0xf0b642['reject'](_0x3c01c4);

});

});

}function _0x38466a(){

}function _0x5a8500(_0x1a9ccc){
if(!(this instanceof _0x5a8500))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x1a9ccc)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x1cef5f(_0x1a9ccc,this);

}function _0x3fb19a(_0x5f21ab,_0x9d24a3){
for(;
0x3===_0x5f21ab['_state'];
)_0x5f21ab=_0x5f21ab['_value'];
0x0!==_0x5f21ab['_state']?(_0x5f21ab['_handled']=!0x0,_0x5a8500['_immediateFn'](function(){
var _0x1ba9dc=0x1===_0x5f21ab['_state']?_0x9d24a3['onFulfilled']:_0x9d24a3['onRejected'];
if(null!==_0x1ba9dc){
var _0x366f4f;
try{
_0x366f4f=_0x1ba9dc(_0x5f21ab['_value']);

}catch(_0x3108cd){
return void _0x48c762(_0x9d24a3['promise'],_0x3108cd);

}_0x2143ae(_0x9d24a3['promise'],_0x366f4f);

}else(0x1===_0x5f21ab['_state']?_0x2143ae:_0x48c762)(_0x9d24a3['promise'],_0x5f21ab['_value']);

})):_0x5f21ab['_deferreds']['push'](_0x9d24a3);

}function _0x2143ae(_0x39458c,_0x46cf84){
try{
if(_0x46cf84===_0x39458c)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x46cf84&&('object'==typeof _0x46cf84||'function'==typeof _0x46cf84)){
var _0x279176=_0x46cf84['then'];
if(_0x46cf84 instanceof _0x5a8500)return _0x39458c['_state']=0x3,_0x39458c['_value']=_0x46cf84,void _0x4a2d32(_0x39458c);
if('function'==typeof _0x279176)return void _0x1cef5f(function(){
_0x279176['apply'](_0x46cf84,arguments);

},_0x39458c);

}_0x39458c['_state']=0x1;
_0x39458c['_value']=_0x46cf84;
_0x4a2d32(_0x39458c);

}catch(_0x268caf){
_0x48c762(_0x39458c,_0x268caf);

}
}function _0x48c762(_0x156737,_0x3e4ea5){
_0x156737['_state']=0x2;
_0x156737['_value']=_0x3e4ea5;
_0x4a2d32(_0x156737);

}function _0x4a2d32(_0x1d3ca2){
0x2===_0x1d3ca2['_state']&&0x0===_0x1d3ca2['_deferreds']['length']&&_0x5a8500['_immediateFn'](function(){
_0x1d3ca2['_handled']||_0x5a8500['_unhandledRejectionFn'](_0x1d3ca2['_value']);

});
for(var _0x1b9b68=0x0,_0x10c74e=_0x1d3ca2['_deferreds']['length'];
_0x10c74e>_0x1b9b68;
_0x1b9b68++)_0x3fb19a(_0x1d3ca2,_0x1d3ca2['_deferreds'][_0x1b9b68]);
_0x1d3ca2['_deferreds']=null;

}function _0x1cef5f(_0x5756b4,_0x46d736){
var _0x2bc89d=!0x1;
try{
_0x5756b4(function(_0x133a01){
_0x2bc89d||(_0x2bc89d=!0x0,_0x2143ae(_0x46d736,_0x133a01));

},function(_0x57d5af){
_0x2bc89d||(_0x2bc89d=!0x0,_0x48c762(_0x46d736,_0x57d5af));

});

}catch(_0x486777){
_0x2bc89d||(_0x2bc89d=!0x0,_0x48c762(_0x46d736,_0x486777));

}
}var _0x1e593a=setTimeout;
_0x5a8500['prototype']['catch']=function(_0x1eeac7){
return this['then'](null,_0x1eeac7);

};
_0x5a8500['prototype']['then']=function(_0x132374,_0x328f5b){
var _0x1c4d10=new this['constructor'](_0x38466a);
return _0x3fb19a(this,new function(_0x2f9d13,_0x193296,_0xfbc66e){
this['onFulfilled']='function'==typeof _0x2f9d13?_0x2f9d13:null;
this['onRejected']='function'==typeof _0x193296?_0x193296:null;
this['promise']=_0xfbc66e;

}(_0x132374,_0x328f5b,_0x1c4d10)),_0x1c4d10;

};
_0x5a8500['prototype']['finally']=_0x54ecd5;
_0x5a8500['all']=function(_0x14cb97){
return new _0x5a8500(function(_0x702c03,_0x25b4c3){
function _0x1cd02d(_0x173540,_0x10fab9){
try{
if(_0x10fab9&&('object'==typeof _0x10fab9||'function'==typeof _0x10fab9)){
var _0x43de72=_0x10fab9['then'];
if('function'==typeof _0x43de72)return void _0x43de72['call'](_0x10fab9,function(_0x2a2edd){
_0x1cd02d(_0x173540,_0x2a2edd);

},_0x25b4c3);

}_0x382f1f[_0x173540]=_0x10fab9;
0x0==--_0x189bf8&&_0x702c03(_0x382f1f);

}catch(_0x2e05ea){
_0x25b4c3(_0x2e05ea);

}
}if(!_0x14cb97||'undefined'==typeof _0x14cb97['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x382f1f=Array['prototype']['slice']['call'](_0x14cb97);
if(0x0===_0x382f1f['length'])return _0x702c03([]);
for(var _0x189bf8=_0x382f1f['length'],_0x31ad87=0x0;
_0x382f1f['length']>_0x31ad87;
_0x31ad87++)_0x1cd02d(_0x31ad87,_0x382f1f[_0x31ad87]);

});

};
_0x5a8500['resolve']=function(_0x3f63e1){
return _0x3f63e1&&'object'==typeof _0x3f63e1&&_0x3f63e1['constructor']===_0x5a8500?_0x3f63e1:new _0x5a8500(function(_0x5b04b8){
_0x5b04b8(_0x3f63e1);

});

};
_0x5a8500['reject']=function(_0x6355e1){
return new _0x5a8500(function(_0x3e6cd2,_0x7cb582){
_0x7cb582(_0x6355e1);

});

};
_0x5a8500['race']=function(_0x214a96){
return new _0x5a8500(function(_0x2d1c4b,_0x28b7ad){
for(var _0x26ed0b=0x0,_0x16e5d5=_0x214a96['length'];
_0x16e5d5>_0x26ed0b;
_0x26ed0b++)_0x214a96[_0x26ed0b]['then'](_0x2d1c4b,_0x28b7ad);

});

};
_0x5a8500['_immediateFn']='function'==typeof setImmediate&&function(_0x5dc2d3){
setImmediate(_0x5dc2d3);

}||function(_0x526c7b){
_0x1e593a(_0x526c7b,0x0);

};
_0x5a8500['_unhandledRejectionFn']=function(_0x489c52){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x489c52);

};
var _0x171dfb=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x171dfb?_0x171dfb['Promise']['prototype']['finally']||(_0x171dfb['Promise']['prototype']['finally']=_0x54ecd5):_0x171dfb['Promise']=_0x5a8500;

});
(function(){
function _0xa2933(_0x1a47ad,_0x53a9f5){
document['addEventListener']?_0x1a47ad['addEventListener']('scroll',_0x53a9f5,!0x1):_0x1a47ad['attachEvent']('scroll',_0x53a9f5);

}function _0xf1f143(_0x322c38){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x322c38));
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

}function _0x860bc2(_0x1875ae,_0x2304e6){
_0x1875ae['a']['style']['cssText']='max-width:none;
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
font:'+_0x2304e6+';
';

}function _0x33f1fa(_0x271862){
var _0x326a5d=_0x271862['a']['offsetWidth'],_0x1e7477=_0x326a5d+0x64;
_0x271862['f']['style']['width']=_0x1e7477+'px';
_0x271862['c']['scrollLeft']=_0x1e7477;
_0x271862['b']['scrollLeft']=_0x271862['b']['scrollWidth']+0x64;
return _0x271862['g']!==_0x326a5d?(_0x271862['g']=_0x326a5d,!0x0):!0x1;

}function _0x12cefc(_0x19edd0,_0x3b9ce0){
function _0x18e21e(){
var _0x5012bf=_0x5943ef;
_0x33f1fa(_0x5012bf)&&_0x5012bf['a']['parentNode']&&_0x3b9ce0(_0x5012bf['g']);

}var _0x5943ef=_0x19edd0;
_0xa2933(_0x19edd0['b'],_0x18e21e);
_0xa2933(_0x19edd0['c'],_0x18e21e);
_0x33f1fa(_0x19edd0);

}function _0x23e44b(_0x52fd75,_0x2011b1){
var _0x469fa1=_0x2011b1||{

};
this['family']=_0x52fd75;
this['style']=_0x469fa1['style']||'normal';
this['weight']=_0x469fa1['weight']||'normal';
this['stretch']=_0x469fa1['stretch']||'normal';

}function _0xd89379(){
null===_0x3cd1d2&&(_0x3cd1d2=!!document['fonts']);
return _0x3cd1d2;

}function _0x78d2e3(){
if(null===_0x4e5fa5){
var _0xe085d7=document['createElement']('div');
try{
_0xe085d7['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x52cc9c){

}_0x4e5fa5=''!==_0xe085d7['style']['font'];

}return _0x4e5fa5;

}function _0x361cbf(_0x4f2fa2,_0x4a3f22){
return[_0x4f2fa2['style'],_0x4f2fa2['weight'],_0x78d2e3()?_0x4f2fa2['stretch']:'','100px',_0x4a3f22]['join']('\x20');

}var _0x58dc64=null,_0x28593a=null,_0x4e5fa5=null,_0x3cd1d2=null;
_0x23e44b['prototype']['load']=function(_0x5c4f97,_0x208261){
var _0x4dc3fd=this,_0x18b3ae=_0x5c4f97||'BESbswy',_0x10b248=0x0,_0x14401a=_0x208261||0xbb8,_0x356854=new Date()['getTime']();
return new Promise(function(_0x32ce78,_0x4a5161){
var _0x4ab377;
if(_0x4ab377=_0xd89379())null===_0x28593a&&(_0xd89379()&&/Apple/['test'](window['navigator']['vendor'])?(_0x4ab377=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x28593a=!!_0x4ab377&&0x25b>parseInt(_0x4ab377[0x1],0xa)):_0x28593a=!0x1),_0x4ab377=!_0x28593a;
if(_0x4ab377){
_0x4ab377=new Promise(function(_0x5ede32,_0x51e949){
function _0x392e8a(){
new Date()['getTime']()-_0x356854>=_0x14401a?_0x51e949(Error(''+_0x14401a+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x361cbf(_0x4dc3fd,'\x22'+_0x4dc3fd['family']+'\x22'),_0x18b3ae)['then'](function(_0x55fdc1){
0x1<=_0x55fdc1['length']?_0x5ede32():setTimeout(_0x392e8a,0x19);

},_0x51e949);

}_0x392e8a();

});
var _0x410397=new Promise(function(_0x588976,_0x5a70ef){
_0x10b248=setTimeout(function(){
_0x5a70ef(Error(''+_0x14401a+'ms\x20timeout\x20exceeded'));

},_0x14401a);

});
Promise['race']([_0x410397,_0x4ab377])['then'](function(){
clearTimeout(_0x10b248);
_0x32ce78(_0x4dc3fd);

},_0x4a5161);

}else{
var _0x15d105=function(){
function _0x1cf5fa(){
var _0x48f746;
if(_0x48f746=-0x1!=_0x3206b0&&-0x1!=_0x5ae65b||-0x1!=_0x3206b0&&-0x1!=_0x40e90a||-0x1!=_0x5ae65b&&-0x1!=_0x40e90a)(_0x48f746=_0x3206b0!=_0x5ae65b&&_0x3206b0!=_0x40e90a&&_0x5ae65b!=_0x40e90a)||(null===_0x58dc64&&(_0x48f746=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x58dc64=!!_0x48f746&&(0x218>parseInt(_0x48f746[0x1],0xa)||0x218===parseInt(_0x48f746[0x1],0xa)&&0xb>=parseInt(_0x48f746[0x2],0xa))),_0x48f746=_0x58dc64&&(_0x3206b0==_0x4b2e3a&&_0x5ae65b==_0x4b2e3a&&_0x40e90a==_0x4b2e3a||_0x3206b0==_0x41fa7a&&_0x5ae65b==_0x41fa7a&&_0x40e90a==_0x41fa7a||_0x3206b0==_0x51687e&&_0x5ae65b==_0x51687e&&_0x40e90a==_0x51687e)),_0x48f746=!_0x48f746;
_0x48f746&&(_0x3fc9fd['parentNode']&&_0x3fc9fd['parentNode']['removeChild'](_0x3fc9fd),clearTimeout(_0x10b248),_0x32ce78(_0x4dc3fd));

}function _0x149dc1(){
if(new Date()['getTime']()-_0x356854>=_0x14401a)_0x3fc9fd['parentNode']&&_0x3fc9fd['parentNode']['removeChild'](_0x3fc9fd),_0x4a5161(Error(''+_0x14401a+'ms\x20timeout\x20exceeded'));
else{
var _0x3775dd=document['hidden'];
if(!0x0===_0x3775dd||void 0x0===_0x3775dd)_0x3206b0=_0xe3a1bf['a']['offsetWidth'],_0x5ae65b=_0x4535cd['a']['offsetWidth'],_0x40e90a=_0x1c1474['a']['offsetWidth'],_0x1cf5fa();
_0x10b248=setTimeout(_0x149dc1,0x32);

}
}var _0xe3a1bf=new _0xf1f143(_0x18b3ae),_0x4535cd=new _0xf1f143(_0x18b3ae),_0x1c1474=new _0xf1f143(_0x18b3ae),_0x3206b0=-0x1,_0x5ae65b=-0x1,_0x40e90a=-0x1,_0x4b2e3a=-0x1,_0x41fa7a=-0x1,_0x51687e=-0x1,_0x3fc9fd=document['createElement']('div');
_0x3fc9fd['dir']='ltr';
_0x860bc2(_0xe3a1bf,_0x361cbf(_0x4dc3fd,'sans-serif'));
_0x860bc2(_0x4535cd,_0x361cbf(_0x4dc3fd,'serif'));
_0x860bc2(_0x1c1474,_0x361cbf(_0x4dc3fd,'monospace'));
_0x3fc9fd['appendChild'](_0xe3a1bf['a']);
_0x3fc9fd['appendChild'](_0x4535cd['a']);
_0x3fc9fd['appendChild'](_0x1c1474['a']);
document['body']['appendChild'](_0x3fc9fd);
_0x4b2e3a=_0xe3a1bf['a']['offsetWidth'];
_0x41fa7a=_0x4535cd['a']['offsetWidth'];
_0x51687e=_0x1c1474['a']['offsetWidth'];
_0x149dc1();
_0x12cefc(_0xe3a1bf,function(_0x28527a){
_0x3206b0=_0x28527a;
_0x1cf5fa();

});
_0x860bc2(_0xe3a1bf,_0x361cbf(_0x4dc3fd,'\x22'+_0x4dc3fd['family']+'\x22,sans-serif'));
_0x12cefc(_0x4535cd,function(_0x441a64){
_0x5ae65b=_0x441a64;
_0x1cf5fa();

});
_0x860bc2(_0x4535cd,_0x361cbf(_0x4dc3fd,'\x22'+_0x4dc3fd['family']+'\x22,serif'));
_0x12cefc(_0x1c1474,function(_0x304819){
_0x40e90a=_0x304819;
_0x1cf5fa();

});
_0x860bc2(_0x1c1474,_0x361cbf(_0x4dc3fd,'\x22'+_0x4dc3fd['family']+'\x22,monospace'));

};
document['body']?_0x15d105():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x475cc4(){
document['removeEventListener']('DOMContentLoaded',_0x475cc4);
_0x15d105();

}):document['attachEvent']('onreadystatechange',function _0x53ec21(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x53ec21),_0x15d105();

});

}
});

};
'object'===typeof module?module['exports']=_0x23e44b:(window['FontFaceObserver']=_0x23e44b,window['FontFaceObserver']['prototype']['load']=_0x23e44b['prototype']['load']);

}());
(function(_0x19bea8){
Number['prototype']['map']=function(_0x2392a9,_0x71c91c,_0x25546f,_0x234101){
return _0x25546f+(_0x234101-_0x25546f)*((this-_0x2392a9)/(_0x71c91c-_0x2392a9));

};
Number['prototype']['limit']=function(_0x4e717f,_0x3a2492){
return Math['min'](_0x3a2492,Math['max'](_0x4e717f,this));

};
Number['prototype']['round']=function(_0x43d783){
_0x43d783=Math['pow'](0xa,_0x43d783||0x0);
return Math['round'](this*_0x43d783)/_0x43d783;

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
Array['prototype']['erase']=function(_0x12f5f7){
for(var _0x124e88=this['length'];
_0x124e88--;
)this[_0x124e88]===_0x12f5f7&&this['splice'](_0x124e88,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0xf28b96){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x578c38=Array['prototype']['slice']['call'](arguments,0x1),_0xae2775=this,_0x1a3970=function(){

},_0x521834=function(){
return _0xae2775['apply'](this instanceof _0x1a3970&&_0xf28b96?this:_0xf28b96,_0x578c38['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x1a3970['prototype']=this['prototype'];
_0x521834['prototype']=new _0x1a3970();
return _0x521834;

};
_0x19bea8['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x19bea8,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x19bea8['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x4aadda){
return'#'==_0x4aadda['charAt'](0x0)?document['getElementById'](_0x4aadda['substr'](0x1)):document['getElementsByTagName'](_0x4aadda);

},'$new':function(_0x5713e4){
return document['createElement'](_0x5713e4);

},'copy':function(_0x2284a1){
if(!_0x2284a1||'object'!=typeof _0x2284a1||_0x2284a1 instanceof HTMLElement||_0x2284a1 instanceof ig['Class'])return _0x2284a1;
if(_0x2284a1 instanceof Array)for(var _0x43ef0d=[],_0x10adb8=0x0,_0x466ff1=_0x2284a1['length'];
_0x10adb8<_0x466ff1;
_0x10adb8++)_0x43ef0d[_0x10adb8]=ig['copy'](_0x2284a1[_0x10adb8]);
else for(_0x10adb8 in(_0x43ef0d={

},_0x2284a1))_0x43ef0d[_0x10adb8]=ig['copy'](_0x2284a1[_0x10adb8]);
return _0x43ef0d;

},'merge':function(_0xb40d8d,_0x43d8c5){
for(var _0x291c21 in _0x43d8c5){
var _0x94bf6a=_0x43d8c5[_0x291c21];
if('object'!=typeof _0x94bf6a||_0x94bf6a instanceof HTMLElement||_0x94bf6a instanceof ig['Class']||null===_0x94bf6a)_0xb40d8d[_0x291c21]=_0x94bf6a;
else{
if(!_0xb40d8d[_0x291c21]||'object'!=typeof _0xb40d8d[_0x291c21])_0xb40d8d[_0x291c21]=_0x94bf6a instanceof Array?[]:{

};
ig['merge'](_0xb40d8d[_0x291c21],_0x94bf6a);

}
}return _0xb40d8d;

},'ksort':function(_0x2f13a4){
if(!_0x2f13a4||'object'!=typeof _0x2f13a4)return[];
var _0x43332d=[],_0xbd85a6=[],_0x567d5a;
for(_0x567d5a in _0x2f13a4)_0x43332d['push'](_0x567d5a);
_0x43332d['sort']();
for(_0x567d5a=0x0;
_0x567d5a<_0x43332d['length'];
_0x567d5a++)_0xbd85a6['push'](_0x2f13a4[_0x43332d[_0x567d5a]]);
return _0xbd85a6;

},'setVendorAttribute':function(_0xd57cb9,_0x1e29e3,_0x43407c){
var _0x3906ec=_0x1e29e3['charAt'](0x0)['toUpperCase']()+_0x1e29e3['substr'](0x1);
_0xd57cb9[_0x1e29e3]='undefined'!==typeof _0xd57cb9['imageSmoothingEnabled']?_0xd57cb9['ms'+_0x3906ec]=_0xd57cb9['moz'+_0x3906ec]=_0xd57cb9['o'+_0x3906ec]=_0x43407c:_0xd57cb9['ms'+_0x3906ec]=_0xd57cb9['moz'+_0x3906ec]=_0xd57cb9['webkit'+_0x3906ec]=_0xd57cb9['o'+_0x3906ec]=_0x43407c;

},'getVendorAttribute':function(_0x472bd7,_0x3eac10){
var _0x4fc54c=_0x3eac10['charAt'](0x0)['toUpperCase']()+_0x3eac10['substr'](0x1);
return'undefined'!==typeof _0x472bd7['imageSmoothingEnabled']?_0x472bd7[_0x3eac10]||_0x472bd7['ms'+_0x4fc54c]||_0x472bd7['moz'+_0x4fc54c]||_0x472bd7['o'+_0x4fc54c]:_0x472bd7[_0x3eac10]||_0x472bd7['ms'+_0x4fc54c]||_0x472bd7['moz'+_0x4fc54c]||_0x472bd7['webkit'+_0x4fc54c]||_0x472bd7['o'+_0x4fc54c];

},'normalizeVendorAttribute':function(_0x4a7cca,_0x496b01){
var _0x69d6e9=ig['getVendorAttribute'](_0x4a7cca,_0x496b01);
!_0x4a7cca[_0x496b01]&&_0x69d6e9&&(_0x4a7cca[_0x496b01]=_0x69d6e9);

},'getImagePixels':function(_0x509abf,_0x103bfd,_0x57ab7a,_0x14057d,_0x3421bb){
var _0x1bff50=ig['$new']('canvas');
_0x1bff50['width']=_0x509abf['width'];
_0x1bff50['height']=_0x509abf['height'];
var _0x357662=_0x1bff50['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x1bff50,_0x357662);
var _0x4f19fa=ig['getVendorAttribute'](_0x357662,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x357662,'getImageDataHD');
var _0x35ca1e=_0x509abf['width']/_0x4f19fa,_0x4e90a2=_0x509abf['height']/_0x4f19fa;
_0x1bff50['width']=Math['ceil'](_0x35ca1e);
_0x1bff50['height']=Math['ceil'](_0x4e90a2);
_0x357662['drawImage'](_0x509abf,0x0,0x0,_0x35ca1e,_0x4e90a2);
return 0x1===_0x4f19fa?_0x357662['getImageData'](_0x103bfd,_0x57ab7a,_0x14057d,_0x3421bb):_0x357662['getImageDataHD'](_0x103bfd,_0x57ab7a,_0x14057d,_0x3421bb);

},'module':function(_0x589a7d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x589a7d]&&ig['modules'][_0x589a7d]['body'])throw'Module\x20\x27'+_0x589a7d+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x589a7d,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x589a7d]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x1665be){
ig['_current']['body']=_0x1665be;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x1908bc){
ig['resources']['push'](_0x1908bc);

},'setNocache':function(_0x3ea98f){
ig['nocache']=_0x3ea98f?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x26545a,_0x33fe9e){
ig['modules'][_0x26545a]={
'name':_0x26545a,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x1194e6=ig['prefix']+ig['lib']+_0x26545a['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x2acccf=ig['$new']('script');
_0x2acccf['type']='text/javascript';
_0x2acccf['src']=_0x1194e6;
_0x2acccf['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x2acccf['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x26545a+'\x20at\x20'+_0x1194e6+'\x20required\x20from\x20'+_0x33fe9e;

};
ig['$']('head')[0x0]['appendChild'](_0x2acccf);

},'_execModules':function(){
for(var _0x2a13e3=!0x1,_0x5d3a0d=0x0;
_0x5d3a0d<ig['_loadQueue']['length'];
_0x5d3a0d++){
for(var _0x4c22ba=ig['_loadQueue'][_0x5d3a0d],_0x4bbe61=!0x0,_0x36fcb6=0x0;
_0x36fcb6<_0x4c22ba['requires']['length'];
_0x36fcb6++){
var _0x539a80=_0x4c22ba['requires'][_0x36fcb6];
ig['modules'][_0x539a80]?ig['modules'][_0x539a80]['loaded']||(_0x4bbe61=!0x1):(_0x4bbe61=!0x1,ig['_loadScript'](_0x539a80,_0x4c22ba['name']));

}_0x4bbe61&&_0x4c22ba['body']&&(ig['_loadQueue']['splice'](_0x5d3a0d,0x1),_0x4c22ba['loaded']=!0x0,_0x4c22ba['body'](),_0x2a13e3=!0x0,_0x5d3a0d--);

}if(_0x2a13e3)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x2a13e3=[];
for(_0x5d3a0d=0x0;
_0x5d3a0d<ig['_loadQueue']['length'];
_0x5d3a0d++){
_0x4bbe61=[];
_0x539a80=ig['_loadQueue'][_0x5d3a0d]['requires'];
for(_0x36fcb6=0x0;
_0x36fcb6<_0x539a80['length'];
_0x36fcb6++)_0x4c22ba=ig['modules'][_0x539a80[_0x36fcb6]],(!_0x4c22ba||!_0x4c22ba['loaded'])&&_0x4bbe61['push'](_0x539a80[_0x36fcb6]);
_0x2a13e3['push'](ig['_loadQueue'][_0x5d3a0d]['name']+'\x20(requires:\x20'+_0x4bbe61['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x2a13e3['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x19bea8['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x19bea8['innerWidth'],'height':_0x19bea8['innerHeight']
};
ig['ua']['screen']={
'width':_0x19bea8['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x19bea8['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x19bea8||_0x19bea8['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x19bea8['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x19bea8,'requestAnimationFrame');
if(_0x19bea8['requestAnimationFrame']){
var _0x12d9cb=0x1,_0x45ee56={

};
_0x19bea8['ig']['setAnimation']=function(_0x49e155,_0x24df4e){
var _0x36ea2a=_0x12d9cb++;
_0x45ee56[_0x36ea2a]=!0x0;
var _0x572166=function(){
_0x45ee56[_0x36ea2a]&&(_0x19bea8['requestAnimationFrame'](_0x572166,_0x24df4e),_0x49e155());

};
_0x19bea8['requestAnimationFrame'](_0x572166,_0x24df4e);
return _0x36ea2a;

};
_0x19bea8['ig']['clearAnimation']=function(_0x14b7c6){
delete _0x45ee56[_0x14b7c6];

};

}else _0x19bea8['ig']['setAnimation']=function(_0x3213d7){
return _0x19bea8['setInterval'](_0x3213d7,0x3e8/0x3c);

},_0x19bea8['ig']['clearAnimation']=function(_0x5e6224){
_0x19bea8['clearInterval'](_0x5e6224);

};
var _0x2e3863=!0x1,_0x50c053=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x4fc057=0x0;
_0x19bea8['ig']['Class']=function(){

};
var _0x2dd6e2=function(_0x8765e6){
var _0x644335=this['prototype'],_0x3c5369={

},_0x3b52ec;
for(_0x3b52ec in _0x8765e6)'function'==typeof _0x8765e6[_0x3b52ec]&&'function'==typeof _0x644335[_0x3b52ec]&&_0x50c053['test'](_0x8765e6[_0x3b52ec])?(_0x3c5369[_0x3b52ec]=_0x644335[_0x3b52ec],_0x644335[_0x3b52ec]=function(_0xeb3162,_0x36abc2){
return function(){
var _0x139ebb=this['parent'];
this['parent']=_0x3c5369[_0xeb3162];
var _0x258b55=_0x36abc2['apply'](this,arguments);
this['parent']=_0x139ebb;
return _0x258b55;

};

}(_0x3b52ec,_0x8765e6[_0x3b52ec])):_0x644335[_0x3b52ec]=_0x8765e6[_0x3b52ec];

};
_0x19bea8['ig']['Class']['extend']=function(_0x491b46){
function _0xf0cf4e(){
if(!_0x2e3863){
if(this['staticInstantiate']){
var _0x4f62ca=this['staticInstantiate']['apply'](this,arguments);
if(_0x4f62ca)return _0x4f62ca;

}for(var _0x34211a in this)'object'==typeof this[_0x34211a]&&(this[_0x34211a]=ig['copy'](this[_0x34211a]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x5b9362=this['prototype'];
_0x2e3863=!0x0;
var _0x445cfb=new this();
_0x2e3863=!0x1;
for(var _0x16526d in _0x491b46)_0x445cfb[_0x16526d]='function'==typeof _0x491b46[_0x16526d]&&'function'==typeof _0x5b9362[_0x16526d]&&_0x50c053['test'](_0x491b46[_0x16526d])?function(_0x5b072a,_0x2eab74){
return function(){
var _0x3704be=this['parent'];
this['parent']=_0x5b9362[_0x5b072a];
var _0x51c9e6=_0x2eab74['apply'](this,arguments);
this['parent']=_0x3704be;
return _0x51c9e6;

};

}(_0x16526d,_0x491b46[_0x16526d]):_0x491b46[_0x16526d];
_0xf0cf4e['prototype']=_0x445cfb;
_0xf0cf4e['prototype']['constructor']=_0xf0cf4e;
_0xf0cf4e['extend']=_0x19bea8['ig']['Class']['extend'];
_0xf0cf4e['inject']=_0x2dd6e2;
_0xf0cf4e['classId']=_0x445cfb['classId']=++_0x4fc057;
return _0xf0cf4e;

};
_0x19bea8['ImpactMixin']&&ig['merge'](ig,_0x19bea8['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x7fdc48){
return ig['Image']['cache'][_0x7fdc48]||null;

},'init':function(_0x33a69a){
this['path']=_0x33a69a;
this['load']();

},'load':function(_0x2e00a3){
this['loaded']?_0x2e00a3&&_0x2e00a3(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x2e00a3||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0xa6e6a6){
var _0x47b595=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x1b50f2=this['width']*_0xa6e6a6,_0x3f55ee=this['height']*_0xa6e6a6,_0x19637d=ig['$new']('canvas');
_0x19637d['width']=_0x1b50f2;
_0x19637d['height']=_0x3f55ee;
for(var _0x161cf1=_0x19637d['getContext']('2d'),_0x1caf5c=_0x161cf1['getImageData'](0x0,0x0,_0x1b50f2,_0x3f55ee),_0x3ee472=0x0;
_0x3ee472<_0x3f55ee;
_0x3ee472++)for(var _0x4d4a12=0x0;
_0x4d4a12<_0x1b50f2;
_0x4d4a12++){
var _0xf8e026=0x4*(Math['floor'](_0x3ee472/_0xa6e6a6)*this['width']+Math['floor'](_0x4d4a12/_0xa6e6a6)),_0x1a1899=0x4*(_0x3ee472*_0x1b50f2+_0x4d4a12);
_0x1caf5c['data'][_0x1a1899]=_0x47b595['data'][_0xf8e026];
_0x1caf5c['data'][_0x1a1899+0x1]=_0x47b595['data'][_0xf8e026+0x1];
_0x1caf5c['data'][_0x1a1899+0x2]=_0x47b595['data'][_0xf8e026+0x2];
_0x1caf5c['data'][_0x1a1899+0x3]=_0x47b595['data'][_0xf8e026+0x3];

}_0x161cf1['putImageData'](_0x1caf5c,0x0,0x0);
this['data']=_0x19637d;

},'draw':function(_0x276af6,_0xba70d4,_0x2524b1,_0xa8e47a,_0x22010b,_0x4c6043){
if(this['loaded']){
var _0x431bad=ig['system']['scale'];
_0x22010b=(_0x22010b?_0x22010b:this['width'])*_0x431bad;
_0x4c6043=(_0x4c6043?_0x4c6043:this['height'])*_0x431bad;
ig['system']['context']['drawImage'](this['data'],_0x2524b1?_0x2524b1*_0x431bad:0x0,_0xa8e47a?_0xa8e47a*_0x431bad:0x0,_0x22010b,_0x4c6043,ig['system']['getDrawPos'](_0x276af6),ig['system']['getDrawPos'](_0xba70d4),_0x22010b,_0x4c6043);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x144802,_0xe47627,_0x36231b,_0x56c271,_0x28073f,_0x14bff8,_0x40fd57){
_0x28073f=_0x28073f?_0x28073f:_0x56c271;
if(this['loaded']&&!(_0x56c271>this['width']||_0x28073f>this['height'])){
var _0x55e57b=ig['system']['scale'],_0x562dfe=Math['floor'](_0x56c271*_0x55e57b),_0xb98b51=Math['floor'](_0x28073f*_0x55e57b),_0x57cdba=_0x14bff8?-0x1:0x1,_0x32096c=_0x40fd57?-0x1:0x1;
if(_0x14bff8||_0x40fd57)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x57cdba,_0x32096c);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x36231b*_0x56c271)%this['width']*_0x55e57b,Math['floor'](_0x36231b*_0x56c271/this['width'])*_0x28073f*_0x55e57b,_0x562dfe,_0xb98b51,ig['system']['getDrawPos'](_0x144802)*_0x57cdba-(_0x14bff8?_0x562dfe:0x0),ig['system']['getDrawPos'](_0xe47627)*_0x32096c-(_0x40fd57?_0xb98b51:0x0),_0x562dfe,_0xb98b51);
(_0x14bff8||_0x40fd57)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3d2588 in ig['Image']['cache'])ig['Image']['cache'][_0x3d2588]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x5be346){
this['_loadMetrics'](this['data']);
this['parent'](_0x5be346);

},'widthForString':function(_0x4d9b15){
if(-0x1!==_0x4d9b15['indexOf']('\x0a')){
_0x4d9b15=_0x4d9b15['split']('\x0a');
for(var _0x247c11=0x0,_0x52ad7e=0x0;
_0x52ad7e<_0x4d9b15['length'];
_0x52ad7e++)_0x247c11=Math['max'](_0x247c11,this['_widthForLine'](_0x4d9b15[_0x52ad7e]));
return _0x247c11;

}return this['_widthForLine'](_0x4d9b15);

},'_widthForLine':function(_0x5f431f){
for(var _0x5d8f70=0x0,_0xd48330=0x0;
_0xd48330<_0x5f431f['length'];
_0xd48330++)_0x5d8f70+=this['widthMap'][_0x5f431f['charCodeAt'](_0xd48330)-this['firstChar']]+this['letterSpacing'];
return _0x5d8f70;

},'heightForString':function(_0x18fc5f){
return _0x18fc5f['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x6b41bc,_0x2aedbd,_0xd47733,_0xd27b04){
'string'!=typeof _0x6b41bc&&(_0x6b41bc=_0x6b41bc['toString']());
if(-0x1!==_0x6b41bc['indexOf']('\x0a')){
_0x6b41bc=_0x6b41bc['split']('\x0a');
for(var _0x192204=this['height']+this['lineSpacing'],_0x29bbd2=0x0;
_0x29bbd2<_0x6b41bc['length'];
_0x29bbd2++)this['draw'](_0x6b41bc[_0x29bbd2],_0x2aedbd,_0xd47733+_0x29bbd2*_0x192204,_0xd27b04);

}else{
if(_0xd27b04==ig['Font']['ALIGN']['RIGHT']||_0xd27b04==ig['Font']['ALIGN']['CENTER'])_0x29bbd2=this['_widthForLine'](_0x6b41bc),_0x2aedbd-=_0xd27b04==ig['Font']['ALIGN']['CENTER']?_0x29bbd2/0x2:_0x29bbd2;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x29bbd2=0x0;
_0x29bbd2<_0x6b41bc['length'];
_0x29bbd2++)_0xd27b04=_0x6b41bc['charCodeAt'](_0x29bbd2),_0x2aedbd+=this['_drawChar'](_0xd27b04-this['firstChar'],_0x2aedbd,_0xd47733);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x6b41bc['length'];

}
},'_drawChar':function(_0x44f3c0,_0x47338f,_0x1deb15){
if(!this['loaded']||0x0>_0x44f3c0||_0x44f3c0>=this['indices']['length'])return 0x0;
var _0x23447d=ig['system']['scale'],_0x6fa570=this['widthMap'][_0x44f3c0]*_0x23447d,_0x52d50e=(this['height']-0x2)*_0x23447d;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x44f3c0]*_0x23447d,0x0,_0x6fa570,_0x52d50e,ig['system']['getDrawPos'](_0x47338f),ig['system']['getDrawPos'](_0x1deb15),_0x6fa570,_0x52d50e);
return this['widthMap'][_0x44f3c0]+this['letterSpacing'];

},'_loadMetrics':function(_0x2bef4f){
this['height']=_0x2bef4f['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x2d8be1=ig['getImagePixels'](_0x2bef4f,0x0,_0x2bef4f['height']-0x1,_0x2bef4f['width'],0x1),_0x343384=0x0,_0x10055c=0x0,_0x2231c4=0x0;
_0x2231c4<_0x2bef4f['width'];
_0x2231c4++){
var _0x495c03=0x4*_0x2231c4+0x3;
0x7f<_0x2d8be1['data'][_0x495c03]?_0x10055c++:0x80>_0x2d8be1['data'][_0x495c03]&&_0x10055c&&(this['widthMap']['push'](_0x10055c),this['indices']['push'](_0x2231c4-_0x10055c),_0x343384++,_0x10055c=0x0);

}this['widthMap']['push'](_0x10055c);
this['indices']['push'](_0x2231c4-_0x10055c);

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
for(var _0x1e11ab=new Audio(),_0x51d4c0=0x0;
_0x51d4c0<ig['Sound']['use']['length'];
_0x51d4c0++){
var _0x52f8d4=ig['Sound']['use'][_0x51d4c0];
if(_0x1e11ab['canPlayType'](_0x52f8d4['mime'])){
this['format']=_0x52f8d4;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x244e05,_0x8d68c4,_0xffa20e){
var _0x563aa9=ig['prefix']+_0x244e05['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x244e05]){
if(_0x8d68c4&&this['clips'][_0x244e05]['length']<ig['Sound']['channels'])for(_0x8d68c4=this['clips'][_0x244e05]['length'];
_0x8d68c4<ig['Sound']['channels'];
_0x8d68c4++){
var _0x2ff0dc=new Audio(_0x563aa9);
_0x2ff0dc['load']();
this['clips'][_0x244e05]['push'](_0x2ff0dc);

}return this['clips'][_0x244e05][0x0];

}var _0x5cb828=new Audio(_0x563aa9);
_0xffa20e&&(_0x5cb828['addEventListener']('canplaythrough',function _0x164f06(_0x3e304b){
_0x5cb828['removeEventListener']('canplaythrough',_0x164f06,!0x1);
_0xffa20e(_0x244e05,!0x0,_0x3e304b);

},!0x1),_0x5cb828['addEventListener']('error',function(_0x2bac05){
_0xffa20e(_0x244e05,!0x1,_0x2bac05);

},!0x1));
_0x5cb828['preload']='auto';
_0x5cb828['load']();
this['clips'][_0x244e05]=[_0x5cb828];
if(_0x8d68c4)for(_0x8d68c4=0x1;
_0x8d68c4<ig['Sound']['channels'];
_0x8d68c4++)_0x2ff0dc=new Audio(_0x563aa9),_0x2ff0dc['load'](),this['clips'][_0x244e05]['push'](_0x2ff0dc);
return _0x5cb828;

},'get':function(_0x410699){
_0x410699=this['clips'][_0x410699];
for(var _0xe9ee1=0x0,_0x58e648;
_0x58e648=_0x410699[_0xe9ee1++];
)if(_0x58e648['paused']||_0x58e648['ended'])return _0x58e648['ended']&&(_0x58e648['currentTime']=0x0),_0x58e648;
_0x410699[0x0]['pause']();
_0x410699[0x0]['currentTime']=0x0;
return _0x410699[0x0];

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

},'add':function(_0x38058d,_0xa3f4e9){
if(ig['Sound']['enabled']){
var _0x224c54=ig['soundManager']['load'](_0x38058d instanceof ig['Sound']?_0x38058d['path']:_0x38058d,!0x1);
_0x224c54['loop']=this['_loop'];
_0x224c54['volume']=this['_volume'];
_0x224c54['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x224c54);
_0xa3f4e9&&(this['namedTracks'][_0xa3f4e9]=_0x224c54);
this['currentTrack']||(this['currentTrack']=_0x224c54);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0x344459){
if(_0x344459&&this['namedTracks'][_0x344459])_0x344459=this['namedTracks'][_0x344459],_0x344459!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0x344459);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x1f33d9){
this['_loop']=_0x1f33d9;
for(var _0x2d49c4 in this['tracks'])this['tracks'][_0x2d49c4]['loop']=_0x1f33d9;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x52d9b4){
this['_volume']=_0x52d9b4['limit'](0x0,0x1);
for(var _0x1cf2b8 in this['tracks'])this['tracks'][_0x1cf2b8]['volume']=this['_volume'];

},'fadeOut':function(_0x36d86b){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x36d86b),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x2b996a=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x2b996a?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x2b996a;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x30fc76,_0x4497c2){
this['path']=_0x30fc76;
this['multiChannel']=!0x1!==_0x4497c2;
this['load']();

},'load':function(_0x1146b5){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x1146b5):ig['addResource'](this):_0x1146b5&&_0x1146b5(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x8950b3,_0x3a31d1){
this['gameClass']=_0x8950b3;
this['resources']=_0x3a31d1;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x35c025=0x0;
_0x35c025<this['resources']['length'];
_0x35c025++)this['_unloaded']['push'](this['resources'][_0x35c025]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0x3190f6=0x0;
_0x3190f6<this['resources']['length'];
_0x3190f6++)this['loadResource'](this['resources'][_0x3190f6]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x5db450){
_0x5db450['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5ef4a3,_0x5a6ed8){
if(_0x5a6ed8)this['_unloaded']['erase'](_0x5ef4a3);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5ef4a3;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x21d2a3){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x21d2a3||0x0;

},'set':function(_0x17098a){
this['target']=_0x17098a||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x3fb958=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x3fb958;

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
var _0x457b00=Date['now']();
ig['Timer']['time']+=Math['min']((_0x457b00-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x457b00;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x439e01,_0x540379,_0xcb3b9b,_0x49612c,_0x3a70dd){
this['fps']=_0x540379;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x439e01);
this['resize'](_0xcb3b9b,_0x49612c,_0x3a70dd);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x390ee7,_0x85c406,_0x84769a){
this['width']=_0x390ee7;
this['height']=_0x85c406;
this['scale']=_0x84769a||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x16806d){
this['running']?this['newGameClass']=_0x16806d:this['setGameNow'](_0x16806d);

},'setGameNow':function(_0x30c253){
ig['game']=new _0x30c253();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x3e7e27){
if('function'==typeof _0x3e7e27['run'])this['delegate']=_0x3e7e27,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0x62e135){
this['context']['fillStyle']=_0x62e135;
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
'AUTHENTIC':function(_0x6e9183){
return Math['round'](_0x6e9183)*this['scale'];

},'SMOOTH':function(_0x588981){
return Math['round'](_0x588981*this['scale']);

},'SUBPIXEL':function(_0x192949){
return _0x192949*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x38989e,_0x5b08fb){
ig['setVendorAttribute'](_0x5b08fb,'imageSmoothingEnabled',!0x1);
_0x38989e['style']['imageRendering']='-moz-crisp-edges';
_0x38989e['style']['imageRendering']='-o-crisp-edges';
_0x38989e['style']['imageRendering']='-webkit-optimize-contrast';
_0x38989e['style']['imageRendering']='crisp-edges';
_0x38989e['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x5175d1,_0x3f356d){
ig['setVendorAttribute'](_0x3f356d,'imageSmoothingEnabled',!0x0);
_0x5175d1['style']['imageRendering']='';
_0x5175d1['style']['msInterpolationMode']='';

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
var _0xc577ef=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0xc577ef,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0xc577ef,!0x1);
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

},'mousewheel':function(_0x5e9fc4){
var _0x7fefe=this['bindings'][0x0<(_0x5e9fc4['wheelDelta']?_0x5e9fc4['wheelDelta']:-0x1*_0x5e9fc4['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x7fefe&&(this['actions'][_0x7fefe]=!0x0,this['presses'][_0x7fefe]=!0x0,this['delayedKeyup'][_0x7fefe]=!0x0,_0x5e9fc4['stopPropagation'](),_0x5e9fc4['preventDefault']());

},'mousemove':function(_0x411e26){
var _0x1bba5f=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x1bba5f=ig['system']['scale']*(_0x1bba5f/ ig['system']['realWidth']),_0x1e6010={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x1e6010=ig['system']['canvas']['getBoundingClientRect']());
_0x411e26=_0x411e26['touches']?_0x411e26['touches'][0x0]:_0x411e26;
this['mouse']['x']=(_0x411e26['clientX']-_0x1e6010['left'])/_0x1bba5f;
this['mouse']['y']=(_0x411e26['clientY']-_0x1e6010['top'])/_0x1bba5f;

},'contextmenu':function(_0x2d3834){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x2d3834['stopPropagation'](),_0x2d3834['preventDefault']());

},'keydown':function(_0x1ee61d){
var _0x44920e=_0x1ee61d['target']['tagName'];
if(!('INPUT'==_0x44920e||'TEXTAREA'==_0x44920e))if(_0x44920e='keydown'==_0x1ee61d['type']?_0x1ee61d['keyCode']:0x2==_0x1ee61d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x1ee61d['type']||'mousedown'==_0x1ee61d['type'])&&this['mousemove'](_0x1ee61d),_0x44920e=this['bindings'][_0x44920e])this['actions'][_0x44920e]=!0x0,this['locks'][_0x44920e]||(this['presses'][_0x44920e]=!0x0,this['locks'][_0x44920e]=!0x0),_0x1ee61d['stopPropagation'](),_0x1ee61d['preventDefault']();

},'keyup':function(_0x5ef6fc){
var _0x74c56f=_0x5ef6fc['target']['tagName'];
if(!('INPUT'==_0x74c56f||'TEXTAREA'==_0x74c56f))if(_0x74c56f=this['bindings']['keyup'==_0x5ef6fc['type']?_0x5ef6fc['keyCode']:0x2==_0x5ef6fc['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x74c56f]=!0x0,_0x5ef6fc['stopPropagation'](),_0x5ef6fc['preventDefault']();

},'devicemotion':function(_0x147f51){
this['accel']=_0x147f51['accelerationIncludingGravity'];

},'bind':function(_0xea4632,_0x12688a){
0x0>_0xea4632?this['initMouse']():0x0<_0xea4632&&this['initKeyboard']();
this['bindings'][_0xea4632]=_0x12688a;

},'bindTouch':function(_0x4d5e59,_0x20eb3c){
var _0x3b38e8=ig['$'](_0x4d5e59),_0x215450=this;
_0x3b38e8['addEventListener']('touchstart',function(_0x44e022){
_0x215450['touchStart'](_0x44e022,_0x20eb3c);

},!0x1);
_0x3b38e8['addEventListener']('touchend',function(_0x11bda6){
_0x215450['touchEnd'](_0x11bda6,_0x20eb3c);

},!0x1);
_0x3b38e8['addEventListener']('MSPointerDown',function(_0x4fd99f){
_0x215450['touchStart'](_0x4fd99f,_0x20eb3c);

},!0x1);
_0x3b38e8['addEventListener']('MSPointerUp',function(_0x46fd27){
_0x215450['touchEnd'](_0x46fd27,_0x20eb3c);

},!0x1);

},'unbind':function(_0xa3beb2){
this['delayedKeyup'][this['bindings'][_0xa3beb2]]=!0x0;
this['bindings'][_0xa3beb2]=null;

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

},'state':function(_0x5bda4f){
return this['actions'][_0x5bda4f];

},'pressed':function(_0x4e2ea2){
return this['presses'][_0x4e2ea2];

},'released':function(_0x4dae47){
return!!this['delayedKeyup'][_0x4dae47];

},'clearPressed':function(){
for(var _0xd07d9b in this['delayedKeyup'])this['actions'][_0xd07d9b]=!0x1,this['locks'][_0xd07d9b]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x4357ec,_0x40ca1b){
this['actions'][_0x40ca1b]=!0x0;
this['presses'][_0x40ca1b]=!0x0;
_0x4357ec['stopPropagation']();
_0x4357ec['preventDefault']();
return!0x1;

},'touchEnd':function(_0x41bdba,_0x2dc19a){
this['delayedKeyup'][_0x2dc19a]=!0x0;
_0x41bdba['stopPropagation']();
_0x41bdba['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x5b6d9d,_0xc1ff98,_0x46c57d,_0x48a2c3,_0x534aa2,_0x31f0c2,_0xd6bacc){
ig['system']=new ig['System'](_0x5b6d9d,_0x46c57d,_0x48a2c3,_0x534aa2,_0x31f0c2||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0xd6bacc||ig['Loader'])(_0xc1ff98,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0x57bddc,_0x3a8235,_0x478ea4){
this['width']=_0x3a8235;
this['height']=_0x478ea4;
this['image']=new ig['Image'](_0x57bddc);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x35da23,_0x444292,_0x4dae71,_0x67d02b){
this['sheet']=_0x35da23;
this['pivot']={
'x':_0x35da23['width']/0x2,'y':_0x35da23['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x444292;
this['sequence']=_0x4dae71;
this['stop']=!!_0x67d02b;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x48a78f){
this['timer']['set'](this['frameTime']*-_0x48a78f-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x43ab12=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x43ab12/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x43ab12%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0xef2e38,_0x45c281){
var _0x367d9e=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0xef2e38>ig['system']['width']||_0x45c281>ig['system']['height']||(0x0>_0xef2e38+_0x367d9e||0x0>_0x45c281+_0x367d9e)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0xef2e38,_0x45c281,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0xef2e38+this['pivot']['x']),ig['system']['getDrawPos'](_0x45c281+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x47a4aa,_0x53fd60,_0x1d7496){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x47a4aa;
this['pos']['y']=this['last']['y']=_0x53fd60;
ig['merge'](this,_0x1d7496);

},'reset':function(_0x1fbe46,_0x1357fa,_0x483121){
var _0x51b221=this['constructor']['prototype'];
this['pos']['x']=_0x1fbe46;
this['pos']['y']=_0x1357fa;
this['last']['x']=_0x1fbe46;
this['last']['y']=_0x1357fa;
this['vel']['x']=_0x51b221['vel']['x'];
this['vel']['y']=_0x51b221['vel']['y'];
this['accel']['x']=_0x51b221['accel']['x'];
this['accel']['y']=_0x51b221['accel']['y'];
this['health']=_0x51b221['health'];
this['_killed']=_0x51b221['_killed'];
this['standing']=_0x51b221['standing'];
this['type']=_0x51b221['type'];
this['checkAgainst']=_0x51b221['checkAgainst'];
this['collides']=_0x51b221['collides'];
ig['merge'](this,_0x483121);

},'addAnim':function(_0x31fcf1,_0x4df92e,_0x5ca8e4,_0x491fcf){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x31fcf1+'\x20to.';
_0x4df92e=new ig['Animation'](this['animSheet'],_0x4df92e,_0x5ca8e4,_0x491fcf);
this['anims'][_0x31fcf1]=_0x4df92e;
this['currentAnim']||(this['currentAnim']=_0x4df92e);
return _0x4df92e;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x4da82b=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x4da82b);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x1b9f13,_0x4d5fd8,_0x2cdf53,_0x59f1d0){
return _0x4d5fd8?(_0x1b9f13+_0x4d5fd8*ig['system']['tick'])['limit'](-_0x59f1d0,_0x59f1d0):_0x2cdf53?(_0x4d5fd8=_0x2cdf53*ig['system']['tick'],0x0<_0x1b9f13-_0x4d5fd8?_0x1b9f13-_0x4d5fd8:0x0>_0x1b9f13+_0x4d5fd8?_0x1b9f13+_0x4d5fd8:0x0):_0x1b9f13['limit'](-_0x59f1d0,_0x59f1d0);

},'handleMovementTrace':function(_0x3a98fa){
this['standing']=!0x1;
_0x3a98fa['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x3a98fa['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x3a98fa['collision']['slope']){
var _0x2ad4de=_0x3a98fa['collision']['slope'];
if(0x0<this['bounciness']){
var _0x404e77=this['vel']['x']*_0x2ad4de['nx']+this['vel']['y']*_0x2ad4de['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x2ad4de['nx']*_0x404e77)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x2ad4de['ny']*_0x404e77)*this['bounciness'];

}else _0x404e77=(this['vel']['x']*_0x2ad4de['x']+this['vel']['y']*_0x2ad4de['y'])/(_0x2ad4de['x']*_0x2ad4de['x']+_0x2ad4de['y']*_0x2ad4de['y']),this['vel']['x']=_0x2ad4de['x']*_0x404e77,this['vel']['y']=_0x2ad4de['y']*_0x404e77,_0x2ad4de=Math['atan2'](_0x2ad4de['x'],_0x2ad4de['y']),_0x2ad4de>this['slopeStanding']['min']&&_0x2ad4de<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x3a98fa['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x17d16e){
this['health']-=_0x17d16e;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x524624){
return!(this['pos']['x']>=_0x524624['pos']['x']+_0x524624['size']['x']||this['pos']['x']+this['size']['x']<=_0x524624['pos']['x']||this['pos']['y']>=_0x524624['pos']['y']+_0x524624['size']['y']||this['pos']['y']+this['size']['y']<=_0x524624['pos']['y']);

},'distanceTo':function(_0x2bbca8){
var _0x443067=this['pos']['x']+this['size']['x']/0x2-(_0x2bbca8['pos']['x']+_0x2bbca8['size']['x']/0x2);
_0x2bbca8=this['pos']['y']+this['size']['y']/0x2-(_0x2bbca8['pos']['y']+_0x2bbca8['size']['y']/0x2);
return Math['sqrt'](_0x443067*_0x443067+_0x2bbca8*_0x2bbca8);

},'angleTo':function(_0x5eb8aa){
return Math['atan2'](_0x5eb8aa['pos']['y']+_0x5eb8aa['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x5eb8aa['pos']['x']+_0x5eb8aa['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x2a72e8,_0x15e941){
_0x2a72e8['checkAgainst']&_0x15e941['type']&&_0x2a72e8['check'](_0x15e941);
_0x15e941['checkAgainst']&_0x2a72e8['type']&&_0x15e941['check'](_0x2a72e8);
_0x2a72e8['collides']&&_0x15e941['collides']&&_0x2a72e8['collides']+_0x15e941['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x2a72e8,_0x15e941);

};
ig['Entity']['solveCollision']=function(_0x1d1d90,_0x423586){
var _0x45ee68=null;
if(_0x1d1d90['collides']==ig['Entity']['COLLIDES']['LITE']||_0x423586['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x45ee68=_0x1d1d90;
else if(_0x423586['collides']==ig['Entity']['COLLIDES']['LITE']||_0x1d1d90['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x45ee68=_0x423586;
_0x1d1d90['last']['x']+_0x1d1d90['size']['x']>_0x423586['last']['x']&&_0x1d1d90['last']['x']<_0x423586['last']['x']+_0x423586['size']['x']?(_0x1d1d90['last']['y']<_0x423586['last']['y']?ig['Entity']['seperateOnYAxis'](_0x1d1d90,_0x423586,_0x45ee68):ig['Entity']['seperateOnYAxis'](_0x423586,_0x1d1d90,_0x45ee68),_0x1d1d90['collideWith'](_0x423586,'y'),_0x423586['collideWith'](_0x1d1d90,'y')):_0x1d1d90['last']['y']+_0x1d1d90['size']['y']>_0x423586['last']['y']&&_0x1d1d90['last']['y']<_0x423586['last']['y']+_0x423586['size']['y']&&(_0x1d1d90['last']['x']<_0x423586['last']['x']?ig['Entity']['seperateOnXAxis'](_0x1d1d90,_0x423586,_0x45ee68):ig['Entity']['seperateOnXAxis'](_0x423586,_0x1d1d90,_0x45ee68),_0x1d1d90['collideWith'](_0x423586,'x'),_0x423586['collideWith'](_0x1d1d90,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x3d9601,_0x2c79b1,_0x2b2681){
var _0x5285ff=_0x3d9601['pos']['x']+_0x3d9601['size']['x']-_0x2c79b1['pos']['x'];
_0x2b2681?(_0x2b2681['vel']['x']=-_0x2b2681['vel']['x']*_0x2b2681['bounciness']+(_0x3d9601===_0x2b2681?_0x2c79b1:_0x3d9601)['vel']['x'],_0x2c79b1=ig['game']['collisionMap']['trace'](_0x2b2681['pos']['x'],_0x2b2681['pos']['y'],_0x2b2681==_0x3d9601?-_0x5285ff:_0x5285ff,0x0,_0x2b2681['size']['x'],_0x2b2681['size']['y']),_0x2b2681['pos']['x']=_0x2c79b1['pos']['x']):(_0x2b2681=(_0x3d9601['vel']['x']-_0x2c79b1['vel']['x'])/0x2,_0x3d9601['vel']['x']=-_0x2b2681,_0x2c79b1['vel']['x']=_0x2b2681,_0x2b2681=ig['game']['collisionMap']['trace'](_0x3d9601['pos']['x'],_0x3d9601['pos']['y'],-_0x5285ff/0x2,0x0,_0x3d9601['size']['x'],_0x3d9601['size']['y']),_0x3d9601['pos']['x']=Math['floor'](_0x2b2681['pos']['x']),_0x3d9601=ig['game']['collisionMap']['trace'](_0x2c79b1['pos']['x'],_0x2c79b1['pos']['y'],_0x5285ff/0x2,0x0,_0x2c79b1['size']['x'],_0x2c79b1['size']['y']),_0x2c79b1['pos']['x']=Math['ceil'](_0x3d9601['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x5d362b,_0x291473,_0x44bcbc){
var _0x2034ac=_0x5d362b['pos']['y']+_0x5d362b['size']['y']-_0x291473['pos']['y'];
if(_0x44bcbc){
_0x291473=_0x5d362b===_0x44bcbc?_0x291473:_0x5d362b;
_0x44bcbc['vel']['y']=-_0x44bcbc['vel']['y']*_0x44bcbc['bounciness']+_0x291473['vel']['y'];
var _0x19ec5e=0x0;
_0x44bcbc==_0x5d362b&&Math['abs'](_0x44bcbc['vel']['y']-_0x291473['vel']['y'])<_0x44bcbc['minBounceVelocity']&&(_0x44bcbc['standing']=!0x0,_0x19ec5e=_0x291473['vel']['x']*ig['system']['tick']);
_0x5d362b=ig['game']['collisionMap']['trace'](_0x44bcbc['pos']['x'],_0x44bcbc['pos']['y'],_0x19ec5e,_0x44bcbc==_0x5d362b?-_0x2034ac:_0x2034ac,_0x44bcbc['size']['x'],_0x44bcbc['size']['y']);
_0x44bcbc['pos']['y']=_0x5d362b['pos']['y'];
_0x44bcbc['pos']['x']=_0x5d362b['pos']['x'];

}else ig['game']['gravity']&&(_0x291473['standing']||0x0<_0x5d362b['vel']['y'])?(_0x44bcbc=ig['game']['collisionMap']['trace'](_0x5d362b['pos']['x'],_0x5d362b['pos']['y'],0x0,-(_0x5d362b['pos']['y']+_0x5d362b['size']['y']-_0x291473['pos']['y']),_0x5d362b['size']['x'],_0x5d362b['size']['y']),_0x5d362b['pos']['y']=_0x44bcbc['pos']['y'],0x0<_0x5d362b['bounciness']&&_0x5d362b['vel']['y']>_0x5d362b['minBounceVelocity']?_0x5d362b['vel']['y']*=-_0x5d362b['bounciness']:(_0x5d362b['standing']=!0x0,_0x5d362b['vel']['y']=0x0)):(_0x44bcbc=(_0x5d362b['vel']['y']-_0x291473['vel']['y'])/0x2,_0x5d362b['vel']['y']=-_0x44bcbc,_0x291473['vel']['y']=_0x44bcbc,_0x19ec5e=_0x291473['vel']['x']*ig['system']['tick'],_0x44bcbc=ig['game']['collisionMap']['trace'](_0x5d362b['pos']['x'],_0x5d362b['pos']['y'],_0x19ec5e,-_0x2034ac/0x2,_0x5d362b['size']['x'],_0x5d362b['size']['y']),_0x5d362b['pos']['y']=_0x44bcbc['pos']['y'],_0x5d362b=ig['game']['collisionMap']['trace'](_0x291473['pos']['x'],_0x291473['pos']['y'],0x0,_0x2034ac/0x2,_0x291473['size']['x'],_0x291473['size']['y']),_0x291473['pos']['y']=_0x5d362b['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x58f7d2,_0x49e360){
this['tilesize']=_0x58f7d2;
this['data']=_0x49e360;
this['height']=_0x49e360['length'];
this['width']=_0x49e360[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x13dc31,_0x5f2746){
var _0xd6d18b=Math['floor'](_0x13dc31/this['tilesize']),_0x5c64b9=Math['floor'](_0x5f2746/this['tilesize']);
return 0x0<=_0xd6d18b&&_0xd6d18b<this['width']&&0x0<=_0x5c64b9&&_0x5c64b9<this['height']?this['data'][_0x5c64b9][_0xd6d18b]:0x0;

},'setTile':function(_0x3b85e0,_0x1caf6f,_0x2cedb4){
_0x3b85e0=Math['floor'](_0x3b85e0/this['tilesize']);
_0x1caf6f=Math['floor'](_0x1caf6f/this['tilesize']);
0x0<=_0x3b85e0&&_0x3b85e0<this['width']&&0x0<=_0x1caf6f&&_0x1caf6f<this['height']&&(this['data'][_0x1caf6f][_0x3b85e0]=_0x2cedb4);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x4123a9,_0x5c635a,_0xbe3a07){
this['parent'](_0x4123a9,_0x5c635a);
this['tiledef']=_0xbe3a07||ig['CollisionMap']['defaultTileDef'];
for(var _0x515ff2 in this['tiledef'])_0x515ff2|0x0>this['lastSlope']&&(this['lastSlope']=_0x515ff2|0x0);

},'trace':function(_0x17a90e,_0x382097,_0x28ac49,_0x15c867,_0x22f7b2,_0x2ee672){
var _0x4855d6={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x17a90e,'y':_0x382097
},'tile':{
'x':0x0,'y':0x0
}
},_0x547406=Math['ceil'](Math['max'](Math['abs'](_0x28ac49),Math['abs'](_0x15c867))/this['tilesize']);
if(0x1<_0x547406)for(var _0x5b1703=_0x28ac49/_0x547406,_0x32f137=_0x15c867/_0x547406,_0x21428e=0x0;
_0x21428e<_0x547406&&(_0x5b1703||_0x32f137)&&!(this['_traceStep'](_0x4855d6,_0x17a90e,_0x382097,_0x5b1703,_0x32f137,_0x22f7b2,_0x2ee672,_0x28ac49,_0x15c867,_0x21428e),_0x17a90e=_0x4855d6['pos']['x'],_0x382097=_0x4855d6['pos']['y'],_0x4855d6['collision']['x']&&(_0x28ac49=_0x5b1703=0x0),_0x4855d6['collision']['y']&&(_0x15c867=_0x32f137=0x0),_0x4855d6['collision']['slope']);
_0x21428e++);
else this['_traceStep'](_0x4855d6,_0x17a90e,_0x382097,_0x28ac49,_0x15c867,_0x22f7b2,_0x2ee672,_0x28ac49,_0x15c867,0x0);
return _0x4855d6;

},'_traceStep':function(_0x211ac9,_0x3e44aa,_0x2ac374,_0x519f7a,_0x4fc281,_0x363b81,_0x35df5e,_0x50836f,_0x16a364,_0x79416f){
_0x211ac9['pos']['x']+=_0x519f7a;
_0x211ac9['pos']['y']+=_0x4fc281;
var _0x533dcd=0x0;
if(_0x519f7a){
var _0x1d25ac=0x0<_0x519f7a?_0x363b81:0x0,_0x3e23ad=0x0>_0x519f7a?this['tilesize']:0x0,_0x533dcd=Math['max'](Math['floor'](_0x2ac374/this['tilesize']),0x0),_0x3be44f=Math['min'](Math['ceil']((_0x2ac374+_0x35df5e)/this['tilesize']),this['height']);
_0x519f7a=Math['floor']((_0x211ac9['pos']['x']+_0x1d25ac)/this['tilesize']);
var _0x8bcc64=Math['floor']((_0x3e44aa+_0x1d25ac)/this['tilesize']);
if(0x0<_0x79416f||_0x519f7a==_0x8bcc64||0x0>_0x8bcc64||_0x8bcc64>=this['width'])_0x8bcc64=-0x1;
if(0x0<=_0x519f7a&&_0x519f7a<this['width'])for(var _0x37383b=_0x533dcd;
_0x37383b<_0x3be44f&&!(-0x1!=_0x8bcc64&&(_0x533dcd=this['data'][_0x37383b][_0x8bcc64],0x1<_0x533dcd&&_0x533dcd<=this['lastSlope']&&this['_checkTileDef'](_0x211ac9,_0x533dcd,_0x3e44aa,_0x2ac374,_0x50836f,_0x16a364,_0x363b81,_0x35df5e,_0x8bcc64,_0x37383b)));
_0x37383b++)if(_0x533dcd=this['data'][_0x37383b][_0x519f7a],0x1==_0x533dcd||_0x533dcd>this['lastSlope']||0x1<_0x533dcd&&this['_checkTileDef'](_0x211ac9,_0x533dcd,_0x3e44aa,_0x2ac374,_0x50836f,_0x16a364,_0x363b81,_0x35df5e,_0x519f7a,_0x37383b)){
if(0x1<_0x533dcd&&_0x533dcd<=this['lastSlope']&&_0x211ac9['collision']['slope'])break;
_0x211ac9['collision']['x']=!0x0;
_0x211ac9['tile']['x']=_0x533dcd;
_0x3e44aa=_0x211ac9['pos']['x']=_0x519f7a*this['tilesize']-_0x1d25ac+_0x3e23ad;
_0x50836f=0x0;
break;

}
}if(_0x4fc281){
_0x1d25ac=0x0<_0x4fc281?_0x35df5e:0x0;
_0x4fc281=0x0>_0x4fc281?this['tilesize']:0x0;
_0x533dcd=Math['max'](Math['floor'](_0x211ac9['pos']['x']/this['tilesize']),0x0);
_0x3e23ad=Math['min'](Math['ceil']((_0x211ac9['pos']['x']+_0x363b81)/this['tilesize']),this['width']);
_0x37383b=Math['floor']((_0x211ac9['pos']['y']+_0x1d25ac)/this['tilesize']);
_0x3be44f=Math['floor']((_0x2ac374+_0x1d25ac)/this['tilesize']);
if(0x0<_0x79416f||_0x37383b==_0x3be44f||0x0>_0x3be44f||_0x3be44f>=this['height'])_0x3be44f=-0x1;
if(0x0<=_0x37383b&&_0x37383b<this['height'])for(_0x519f7a=_0x533dcd;
_0x519f7a<_0x3e23ad&&!(-0x1!=_0x3be44f&&(_0x533dcd=this['data'][_0x3be44f][_0x519f7a],0x1<_0x533dcd&&_0x533dcd<=this['lastSlope']&&this['_checkTileDef'](_0x211ac9,_0x533dcd,_0x3e44aa,_0x2ac374,_0x50836f,_0x16a364,_0x363b81,_0x35df5e,_0x519f7a,_0x3be44f)));
_0x519f7a++)if(_0x533dcd=this['data'][_0x37383b][_0x519f7a],0x1==_0x533dcd||_0x533dcd>this['lastSlope']||0x1<_0x533dcd&&this['_checkTileDef'](_0x211ac9,_0x533dcd,_0x3e44aa,_0x2ac374,_0x50836f,_0x16a364,_0x363b81,_0x35df5e,_0x519f7a,_0x37383b)){
if(0x1<_0x533dcd&&_0x533dcd<=this['lastSlope']&&_0x211ac9['collision']['slope'])break;
_0x211ac9['collision']['y']=!0x0;
_0x211ac9['tile']['y']=_0x533dcd;
_0x211ac9['pos']['y']=_0x37383b*this['tilesize']-_0x1d25ac+_0x4fc281;
break;

}
}
},'_checkTileDef':function(_0x13abb3,_0x1b8a2e,_0x116fec,_0x2b3def,_0x77c2bd,_0x258715,_0x827f66,_0x5d26b9,_0x5482e9,_0x1e8032){
var _0x18a0bd=this['tiledef'][_0x1b8a2e];
if(!_0x18a0bd)return!0x1;
_0x1b8a2e=(_0x18a0bd[0x2]-_0x18a0bd[0x0])*this['tilesize'];
var _0x35bfb9=(_0x18a0bd[0x3]-_0x18a0bd[0x1])*this['tilesize'],_0x31a3a2=_0x18a0bd[0x4];
_0x827f66=_0x116fec+_0x77c2bd+(0x0>_0x35bfb9?_0x827f66:0x0)-(_0x5482e9+_0x18a0bd[0x0])*this['tilesize'];
_0x5d26b9=_0x2b3def+_0x258715+(0x0<_0x1b8a2e?_0x5d26b9:0x0)-(_0x1e8032+_0x18a0bd[0x1])*this['tilesize'];
if(0x0<_0x1b8a2e*_0x5d26b9-_0x35bfb9*_0x827f66){
if(0x0>_0x77c2bd*-_0x35bfb9+_0x258715*_0x1b8a2e)return _0x31a3a2;
_0x5482e9=Math['sqrt'](_0x1b8a2e*_0x1b8a2e+_0x35bfb9*_0x35bfb9);
_0x1e8032=_0x35bfb9/_0x5482e9;
_0x5482e9=-_0x1b8a2e/_0x5482e9;
var _0x52845d=_0x827f66*_0x1e8032+_0x5d26b9*_0x5482e9,_0x18a0bd=_0x1e8032*_0x52845d,_0x52845d=_0x5482e9*_0x52845d;
if(_0x18a0bd*_0x18a0bd+_0x52845d*_0x52845d>=_0x77c2bd*_0x77c2bd+_0x258715*_0x258715)return _0x31a3a2||0.5>_0x1b8a2e*(_0x5d26b9-_0x258715)-_0x35bfb9*(_0x827f66-_0x77c2bd);
_0x13abb3['pos']['x']=_0x116fec+_0x77c2bd-_0x18a0bd;
_0x13abb3['pos']['y']=_0x2b3def+_0x258715-_0x52845d;
_0x13abb3['collision']['slope']={
'x':_0x1b8a2e,'y':_0x35bfb9,'nx':_0x1e8032,'ny':_0x5482e9
};
return!0x0;

}return!0x1;

}
});
var _0x1f6087=0x1/0x3,_0x5cff99=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x5cff99,!0x0],6:[0x0,_0x5cff99,0x1,_0x1f6087,!0x0],7:[0x0,_0x1f6087,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x5cff99,0x1,0x1,0x0,!0x0],43:[_0x1f6087,0x1,_0x5cff99,0x0,!0x0],54:[0x0,0x1,_0x1f6087,0x0,!0x0],27:[0x0,0x0,0x1,_0x1f6087,!0x0],28:[0x0,_0x1f6087,0x1,_0x5cff99,!0x0],29:[0x0,_0x5cff99,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x1f6087,0x1,!0x0],44:[_0x1f6087,0x0,_0x5cff99,0x1,!0x0],55:[_0x5cff99,0x0,0x1,0x1,!0x0],16:[0x1,_0x1f6087,0x0,0x0,!0x0],17:[0x1,_0x5cff99,0x0,_0x1f6087,!0x0],18:[0x1,0x1,0x0,_0x5cff99,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x1f6087,0x1,0x0,0x0,!0x0],41:[_0x5cff99,0x1,_0x1f6087,0x0,!0x0],52:[0x1,0x1,_0x5cff99,0x0,!0x0],38:[0x1,_0x5cff99,0x0,0x1,!0x0],39:[0x1,_0x1f6087,0x0,_0x5cff99,!0x0],40:[0x1,0x0,0x0,_0x1f6087,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x5cff99,0x1,!0x0],42:[_0x5cff99,0x0,_0x1f6087,0x1,!0x0],53:[_0x1f6087,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x55a706,_0x1bba77,_0x43cec7,_0x113d22){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x55a706+_0x43cec7,'y':_0x1bba77+_0x113d22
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

},'init':function(_0x3f9b83,_0x285b4a,_0x50d996){
this['parent'](_0x3f9b83,_0x285b4a);
this['setTileset'](_0x50d996);

},'setTileset':function(_0x4447b1){
this['tilesetName']=_0x4447b1 instanceof ig['Image']?_0x4447b1['path']:_0x4447b1;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0xad92c1,_0x105ac3){
this['scroll']['x']=_0xad92c1/this['distance'];
this['scroll']['y']=_0x105ac3/this['distance'];

},'preRenderMapToChunks':function(){
var _0x24dd7f=this['width']*this['tilesize']*ig['system']['scale'],_0x2feefb=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x24dd7f,_0x2feefb),this['chunkSize']);
var _0x4bc42a=Math['ceil'](_0x24dd7f/this['chunkSize']),_0x24befa=Math['ceil'](_0x2feefb/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x37af05=0x0;
_0x37af05<_0x24befa;
_0x37af05++){
this['preRenderedChunks'][_0x37af05]=[];
for(var _0x49895c=0x0;
_0x49895c<_0x4bc42a;
_0x49895c++)this['preRenderedChunks'][_0x37af05][_0x49895c]=this['preRenderChunk'](_0x49895c,_0x37af05,_0x49895c==_0x4bc42a-0x1?_0x24dd7f-_0x49895c*this['chunkSize']:this['chunkSize'],_0x37af05==_0x24befa-0x1?_0x2feefb-_0x37af05*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x2d5cb4,_0x528f7e,_0x142fa3,_0x382252){
var _0x58428f=_0x142fa3/this['tilesize']/ ig['system']['scale']+0x1,_0x12508d=_0x382252/this['tilesize']/ ig['system']['scale']+0x1,_0x5e8af5=_0x2d5cb4*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x4d51b8=_0x528f7e*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x2d5cb4=Math['floor'](_0x2d5cb4*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x528f7e=Math['floor'](_0x528f7e*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0x18eb02=ig['$new']('canvas');
_0x18eb02['width']=_0x142fa3;
_0x18eb02['height']=_0x382252;
_0x18eb02['retinaResolutionEnabled']=!0x1;
_0x382252=_0x18eb02['getContext']('2d');
ig['System']['scaleMode'](_0x18eb02,_0x382252);
_0x142fa3=ig['system']['context'];
ig['system']['context']=_0x382252;
for(_0x382252=0x0;
_0x382252<_0x58428f;
_0x382252++)for(var _0x4e935d=0x0;
_0x4e935d<_0x12508d;
_0x4e935d++)if(_0x382252+_0x2d5cb4<this['width']&&_0x4e935d+_0x528f7e<this['height']){
var _0x1a7e46=this['data'][_0x4e935d+_0x528f7e][_0x382252+_0x2d5cb4];
_0x1a7e46&&this['tiles']['drawTile'](_0x382252*this['tilesize']-_0x5e8af5,_0x4e935d*this['tilesize']-_0x4d51b8,_0x1a7e46-0x1,this['tilesize']);

}ig['system']['context']=_0x142fa3;
return _0x18eb02;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x5ef89f=ig['system']['getDrawPos'](this['scroll']['x']),_0xaa3e8b=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0x8df555=this['width']*this['tilesize']*ig['system']['scale'],_0x5ef89f=(_0x5ef89f%_0x8df555+_0x8df555)%_0x8df555,_0x8df555=this['height']*this['tilesize']*ig['system']['scale'],_0xaa3e8b=(_0xaa3e8b%_0x8df555+_0x8df555)%_0x8df555;
var _0x8df555=Math['max'](Math['floor'](_0x5ef89f/this['chunkSize']),0x0),_0x523351=Math['max'](Math['floor'](_0xaa3e8b/this['chunkSize']),0x0),_0x170bc6=Math['ceil']((_0x5ef89f+ig['system']['realWidth'])/this['chunkSize']),_0x341383=Math['ceil']((_0xaa3e8b+ig['system']['realHeight'])/this['chunkSize']),_0x6cf5e2=this['preRenderedChunks'][0x0]['length'],_0x5a37e9=this['preRenderedChunks']['length'];
this['repeat']||(_0x170bc6=Math['min'](_0x170bc6,_0x6cf5e2),_0x341383=Math['min'](_0x341383,_0x5a37e9));
for(var _0x1a1eb6=0x0;
_0x523351<_0x341383;
_0x523351++){
for(var _0x5356cd=0x0,_0x3c4a21=_0x8df555;
_0x3c4a21<_0x170bc6;
_0x3c4a21++){
var _0x2b7c66=this['preRenderedChunks'][_0x523351%_0x5a37e9][_0x3c4a21%_0x6cf5e2],_0x1b4c28=-_0x5ef89f+_0x3c4a21*this['chunkSize']-_0x5356cd,_0x3d757a=-_0xaa3e8b+_0x523351*this['chunkSize']-_0x1a1eb6;
ig['system']['context']['drawImage'](_0x2b7c66,_0x1b4c28,_0x3d757a);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x1b4c28,_0x3d757a,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x2b7c66['width']<this['chunkSize']&&_0x1b4c28+_0x2b7c66['width']<ig['system']['realWidth']&&(_0x5356cd+=this['chunkSize']-_0x2b7c66['width'],_0x170bc6++);

}this['repeat']&&_0x2b7c66['height']<this['chunkSize']&&_0x3d757a+_0x2b7c66['height']<ig['system']['realHeight']&&(_0x1a1eb6+=this['chunkSize']-_0x2b7c66['height'],_0x341383++);

}
},'drawTiled':function(){
for(var _0x203431=0x0,_0x579da9=null,_0x2332ac=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x371a99=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x2df80c=this['scroll']['x']%this['tilesize'],_0x149ddb=this['scroll']['y']%this['tilesize'],_0x8e1549=-_0x2df80c-this['tilesize'],_0x2df80c=ig['system']['width']+this['tilesize']-_0x2df80c,_0x2b9bf4=ig['system']['height']+this['tilesize']-_0x149ddb,_0x40435e=-0x1,_0x149ddb=-_0x149ddb-this['tilesize'];
_0x149ddb<_0x2b9bf4;
_0x40435e++,_0x149ddb+=this['tilesize']){
var _0x20860c=_0x40435e+_0x371a99;
if(_0x20860c>=this['height']||0x0>_0x20860c){
if(!this['repeat'])continue;
_0x20860c=(_0x20860c%this['height']+this['height'])%this['height'];

}for(var _0x52c5ca=-0x1,_0x4ef74f=_0x8e1549;
_0x4ef74f<_0x2df80c;
_0x52c5ca++,_0x4ef74f+=this['tilesize']){
_0x203431=_0x52c5ca+_0x2332ac;
if(_0x203431>=this['width']||0x0>_0x203431){
if(!this['repeat'])continue;
_0x203431=(_0x203431%this['width']+this['width'])%this['width'];

}if(_0x203431=this['data'][_0x20860c][_0x203431])(_0x579da9=this['anims'][_0x203431-0x1])?_0x579da9['draw'](_0x4ef74f,_0x149ddb):this['tiles']['drawTile'](_0x4ef74f,_0x149ddb,_0x203431-0x1,this['tilesize']);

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

},'loadLevel':function(_0xef3517){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x542803=0x0;
_0x542803<_0xef3517['entities']['length'];
_0x542803++){
var _0x4bdb6b=_0xef3517['entities'][_0x542803];
this['spawnEntity'](_0x4bdb6b['type'],_0x4bdb6b['x'],_0x4bdb6b['y'],_0x4bdb6b['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x542803=0x0;
_0x542803<_0xef3517['layer']['length'];
_0x542803++)if(_0x4bdb6b=_0xef3517['layer'][_0x542803],'collision'==_0x4bdb6b['name'])this['collisionMap']=new ig['CollisionMap'](_0x4bdb6b['tilesize'],_0x4bdb6b['data']);
else{
var _0x56141f=new ig['BackgroundMap'](_0x4bdb6b['tilesize'],_0x4bdb6b['data'],_0x4bdb6b['tilesetName']);
_0x56141f['anims']=this['backgroundAnims'][_0x4bdb6b['tilesetName']]||{

};
_0x56141f['repeat']=_0x4bdb6b['repeat'];
_0x56141f['distance']=_0x4bdb6b['distance'];
_0x56141f['foreground']=!!_0x4bdb6b['foreground'];
_0x56141f['preRender']=!!_0x4bdb6b['preRender'];
_0x56141f['name']=_0x4bdb6b['name'];
this['backgroundMaps']['push'](_0x56141f);

}for(_0x542803=0x0;
_0x542803<this['entities']['length'];
_0x542803++)this['entities'][_0x542803]['ready']();

},'loadLevelDeferred':function(_0x397892){
this['_levelToLoad']=_0x397892;

},'getMapByName':function(_0x41fefc){
if('collision'==_0x41fefc)return this['collisionMap'];
for(var _0x17cc32=0x0;
_0x17cc32<this['backgroundMaps']['length'];
_0x17cc32++)if(this['backgroundMaps'][_0x17cc32]['name']==_0x41fefc)return this['backgroundMaps'][_0x17cc32];
return null;

},'getEntityByName':function(_0x5a72c5){
return this['namedEntities'][_0x5a72c5];

},'getEntitiesByType':function(_0x3afdf1){
_0x3afdf1='string'===typeof _0x3afdf1?ig['global'][_0x3afdf1]:_0x3afdf1;
for(var _0x1e9c3e=[],_0xd90825=0x0;
_0xd90825<this['entities']['length'];
_0xd90825++){
var _0x586731=this['entities'][_0xd90825];
_0x586731 instanceof _0x3afdf1&&!_0x586731['_killed']&&_0x1e9c3e['push'](_0x586731);

}return _0x1e9c3e;

},'spawnEntity':function(_0x3330c7,_0x37eea0,_0x117cf1,_0x5b15c7){
var _0x11b13f='string'===typeof _0x3330c7?ig['global'][_0x3330c7]:_0x3330c7;
if(!_0x11b13f)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x3330c7;
_0x3330c7=new _0x11b13f(_0x37eea0,_0x117cf1,_0x5b15c7||{

});
this['entities']['push'](_0x3330c7);
_0x3330c7['name']&&(this['namedEntities'][_0x3330c7['name']]=_0x3330c7);
return _0x3330c7;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x5198d8){
_0x5198d8['name']&&delete this['namedEntities'][_0x5198d8['name']];
_0x5198d8['_killed']=!0x0;
_0x5198d8['type']=ig['Entity']['TYPE']['NONE'];
_0x5198d8['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x5198d8['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x5198d8);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x3db56b=0x0;
_0x3db56b<this['_deferredKill']['length'];
_0x3db56b++)this['_deferredKill'][_0x3db56b]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x3db56b]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x5c4134 in this['backgroundAnims']){
var _0x3db56b=this['backgroundAnims'][_0x5c4134],_0x45a648;
for(_0x45a648 in _0x3db56b)_0x3db56b[_0x45a648]['update']();

}
},'updateEntities':function(){
for(var _0x2b5b0e=0x0;
_0x2b5b0e<this['entities']['length'];
_0x2b5b0e++){
var _0x2c6173=this['entities'][_0x2b5b0e];
_0x2c6173['_killed']||_0x2c6173['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x4d4ebc;
for(_0x4d4ebc=0x0;
_0x4d4ebc<this['backgroundMaps']['length'];
_0x4d4ebc++){
var _0x1a9989=this['backgroundMaps'][_0x4d4ebc];
if(_0x1a9989['foreground'])break;
_0x1a9989['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0x1a9989['draw']();

}this['drawEntities']();
for(_0x4d4ebc;
_0x4d4ebc<this['backgroundMaps']['length'];
_0x4d4ebc++)_0x1a9989=this['backgroundMaps'][_0x4d4ebc],_0x1a9989['setScreenPos'](this['screen']['x'],this['screen']['y']),_0x1a9989['draw']();

},'drawEntities':function(){
for(var _0x1181e1=0x0;
_0x1181e1<this['entities']['length'];
_0x1181e1++)this['entities'][_0x1181e1]['draw']();

},'checkEntities':function(){
for(var _0x484b08={

},_0x33dfbd=0x0;
_0x33dfbd<this['entities']['length'];
_0x33dfbd++){
var _0x538bec=this['entities'][_0x33dfbd];
if(!(_0x538bec['type']==ig['Entity']['TYPE']['NONE']&&_0x538bec['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x538bec['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x17a47b={

},_0x3cbce1=Math['floor'](_0x538bec['pos']['y']/this['cellSize']),_0x4b6bb2=Math['floor']((_0x538bec['pos']['x']+_0x538bec['size']['x'])/this['cellSize'])+0x1,_0x2157ed=Math['floor']((_0x538bec['pos']['y']+_0x538bec['size']['y'])/this['cellSize'])+0x1,_0x439331=Math['floor'](_0x538bec['pos']['x']/this['cellSize']);
_0x439331<_0x4b6bb2;
_0x439331++)for(var _0x11c24f=_0x3cbce1;
_0x11c24f<_0x2157ed;
_0x11c24f++)if(_0x484b08[_0x439331])if(_0x484b08[_0x439331][_0x11c24f]){
for(var _0x34822b=_0x484b08[_0x439331][_0x11c24f],_0x1cc34b=0x0;
_0x1cc34b<_0x34822b['length'];
_0x1cc34b++)_0x538bec['touches'](_0x34822b[_0x1cc34b])&&!_0x17a47b[_0x34822b[_0x1cc34b]['id']]&&(_0x17a47b[_0x34822b[_0x1cc34b]['id']]=!0x0,ig['Entity']['checkPair'](_0x538bec,_0x34822b[_0x1cc34b]));
_0x34822b['push'](_0x538bec);

}else _0x484b08[_0x439331][_0x11c24f]=[_0x538bec];
else _0x484b08[_0x439331]={

},_0x484b08[_0x439331][_0x11c24f]=[_0x538bec];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x2445d5,_0x23c434){
return _0x2445d5['zIndex']-_0x23c434['zIndex'];

},'POS_X':function(_0x48ca6e,_0x5055a8){
return _0x48ca6e['pos']['x']+_0x48ca6e['size']['x']-(_0x5055a8['pos']['x']+_0x5055a8['size']['x']);

},'POS_Y':function(_0x314aef,_0xc5a72e){
return _0x314aef['pos']['y']+_0x314aef['size']['y']-(_0xc5a72e['pos']['y']+_0xc5a72e['size']['y']);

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
'CRISP':function(_0x165369,_0x2d4741){
_0x2d4741['imageSmoothingEnabled']=_0x2d4741['msImageSmoothingEnabled']=_0x2d4741['mozImageSmoothingEnabled']=_0x2d4741['oImageSmoothingEnabled']=!0x1;
_0x165369['style']['imageRendering']='-moz-crisp-edges';
_0x165369['style']['imageRendering']='-o-crisp-edges';
_0x165369['style']['imageRendering']='-webkit-optimize-contrast';
_0x165369['style']['imageRendering']='crisp-edges';
_0x165369['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x30083a,_0x207d9b){
_0x207d9b['imageSmoothingEnabled']=_0x207d9b['msImageSmoothingEnabled']=_0x207d9b['mozImageSmoothingEnabled']=_0x207d9b['oImageSmoothingEnabled']=!0x0;
_0x30083a['style']['imageRendering']='';
_0x30083a['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x577394=!0x1;
try{
_0x577394=window['self']!==window['top'],!0x1===_0x577394&&(_0x577394=0x0<window['frames']['length']);

}catch(_0x1e36bf){
_0x577394=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x44ae1c){
var _0x51f54b=_0x44ae1c['target']['tagName'];
if(!('INPUT'==_0x51f54b||'TEXTAREA'==_0x51f54b))if(_0x51f54b='keydown'==_0x44ae1c['type']?_0x44ae1c['keyCode']:0x2==_0x44ae1c['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x577394&&0x0>_0x51f54b&&window['focus'](),('touchstart'==_0x44ae1c['type']||'mousedown'==_0x44ae1c['type'])&&this['mousemove'](_0x44ae1c),_0x51f54b=this['bindings'][_0x51f54b])this['actions'][_0x51f54b]=!0x0,this['locks'][_0x51f54b]||(this['presses'][_0x51f54b]=!0x0,this['locks'][_0x51f54b]=!0x0),_0x44ae1c['stopPropagation'](),_0x44ae1c['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x5a146e){
var _0x54e9a2=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x45bc8d={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x45bc8d=ig['system']['canvas']['getBoundingClientRect']());
_0x5a146e=_0x5a146e['touches']?_0x5a146e['touches'][0x0]:_0x5a146e;
this['mouse']['x']=(_0x5a146e['clientX']-_0x45bc8d['left'])/_0x54e9a2;
this['mouse']['y']=(_0x5a146e['clientY']-_0x45bc8d['top'])/_0x54e9a2;
ig['soundHandler']['unlockWebAudio']();

},'released':function(_0x20397a){
this['delayedKeyup'][_0x20397a]&&ig['soundHandler']['unlockWebAudio']();
return!!this['delayedKeyup'][_0x20397a];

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
var _0x411afa=document['createElement']('style');
_0x411afa['type']='text/css';
for(var _0x29ed6d='',_0x28a686=0x0;
_0x28a686<this['fonts']['length'];
_0x28a686++)var _0x158832=this['fonts'][_0x28a686],_0x29ed6d=_0x29ed6d+('@font-face\x20{
font-family:\x20\x27'+_0x158832['name']+'\x27;
src:\x20url(\x27'+_0x158832['source']+'.eot\x27);
src:\x20url(\x27'+_0x158832['source']+'.eot?#iefix\x27)\x20format(\x27embedded-opentype\x27),url(\x27'+_0x158832['source']+'.woff2\x27)\x20format(\x27woff2\x27),url(\x27'+_0x158832['source']+'.woff\x27)\x20format(\x27woff\x27),url(\x27'+_0x158832['source']+'.ttf\x27)\x20format(\x27truetype\x27),url(\x27'+_0x158832['source']+'.svg#svgFontName\x27)\x20format(\x27svg\x27)
}');
_0x411afa['appendChild'](document['createTextNode'](_0x29ed6d));
document['head']['appendChild'](_0x411afa);

}
},'isValid':function(){
for(var _0x34e5cf=0x0;
_0x34e5cf<this['fonts']['length'];
_0x34e5cf++)if(!this['_isValidName'](this['fonts'][_0x34e5cf]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0x8fbb89){
return-0x1==_0x8fbb89['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x389843,_0x4f95c2){
this['onload']=_0x389843;
this['onerror']=_0x4f95c2;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x39d782=[],_0x4c3702=0x0;
_0x4c3702<this['fontInfo']['fonts']['length'];
_0x4c3702++){
var _0x5ba056=new FontFaceObserver(this['fontInfo']['fonts'][_0x4c3702]['name']);
_0x39d782['push'](_0x5ba056['load']());

}Promise['all'](_0x39d782)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0x2ab0c0,_0x2ed967,_0x28ef97,_0x1ac22c){
if(this['JQUERYAVAILABLE'])_0x2ab0c0['on'](_0x2ed967,_0x28ef97);
else _0x2ab0c0['addEventListener'](_0x2ed967,_0x28ef97,_0x1ac22c);

},'create':function(_0x497d11){
return this['JQUERYAVAILABLE']?$('<'+_0x497d11+'>'):ig['$new'](_0x497d11);

},'getElementByClass':function(_0x40b0a0){
return this['JQUERYAVAILABLE']?$('.'+_0x40b0a0):document['getElementsByClassName'](_0x40b0a0);

},'getElementById':function(_0x966a26){
return this['JQUERYAVAILABLE']?0x0<$(_0x966a26)['length']?$(_0x966a26):null:ig['$'](_0x966a26);

},'appendChild':function(_0x4087c9,_0x1ff50c){
this['JQUERYAVAILABLE']?_0x4087c9['append'](_0x1ff50c):_0x4087c9['appendChild'](_0x1ff50c);

},'appendToBody':function(_0x27d0ad){
this['JQUERYAVAILABLE']?$('body')['append'](_0x27d0ad):document['body']['appendChild'](_0x27d0ad);

},'resize':function(_0x4b89bd,_0x17cfdd,_0x30718a){
if(this['JQUERYAVAILABLE'])_0x4b89bd['width'](_0x17cfdd['toFixed'](0x2)),_0x4b89bd['height'](_0x30718a['toFixed'](0x2));
else{
var _0xcf562a=_0x4b89bd['style']['visibility'];
_0x17cfdd='width:'+_0x17cfdd['toFixed'](0x2)+'px;
\x20height:'+_0x30718a['toFixed'](0x2)+'px;
';
this['attr'](_0x4b89bd,'style',_0x17cfdd);
_0x4b89bd['style']['visibility']=_0xcf562a;

}
},'resizeOffsetLeft':function(_0x495ad4,_0x10dee5,_0x58adf0,_0x2af94d){
if(this['JQUERYAVAILABLE'])_0x495ad4['width'](_0x10dee5['toFixed'](0x2)),_0x495ad4['height'](_0x58adf0['toFixed'](0x2)),_0x495ad4['css']('left',_0x2af94d);
else{
var _0x12a0bd=_0x495ad4['style']['visibility'];
_0x10dee5='width:'+_0x10dee5['toFixed'](0x2)+'px;
\x20height:'+_0x58adf0['toFixed'](0x2)+'px;
\x20left:\x20'+_0x2af94d['toFixed'](0x2)+'px;
';
this['attr'](_0x495ad4,'style',_0x10dee5);
_0x495ad4['style']['visibility']=_0x12a0bd;

}
},'resizeOffset':function(_0x2f7bb9,_0x678d05,_0x5b15c1,_0x80ad91,_0xf86b53){
if(this['JQUERYAVAILABLE'])_0x2f7bb9['width'](_0x678d05['toFixed'](0x2)),_0x2f7bb9['height'](_0x5b15c1['toFixed'](0x2)),_0x2f7bb9['css']('left',_0x80ad91),_0x2f7bb9['css']('top',_0xf86b53);
else{
var _0x50ea65=_0x2f7bb9['style']['visibility'];
_0x678d05='width:'+_0x678d05['toFixed'](0x2)+'px;
\x20height:'+_0x5b15c1['toFixed'](0x2)+'px;
\x20left:\x20'+_0x80ad91['toFixed'](0x2)+'px;
\x20top:\x20'+_0xf86b53['toFixed'](0x2)+'px;
';
this['attr'](_0x2f7bb9,'style',_0x678d05);
_0x2f7bb9['style']['visibility']=_0x50ea65;

}
},'css':function(_0x5128f1,_0x5020d7){
if(this['JQUERYAVAILABLE'])_0x5128f1['css'](_0x5020d7);
else{
var _0xae86ee='',_0x503b06;
for(_0x503b06 in _0x5020d7)_0xae86ee+=_0x503b06+':'+_0x5020d7[_0x503b06]+';
';
this['attr'](_0x5128f1,'style',_0xae86ee);

}
},'getOffsets':function(_0x35c81f){
return this['JQUERYAVAILABLE']?(_0x35c81f=_0x35c81f['offset'](),{
'left':_0x35c81f['left'],'top':_0x35c81f['top']
}):{
'left':_0x35c81f['offsetLeft'],'top':_0x35c81f['offsetTop']
};

},'attr':function(_0x42cb74,_0x368e26,_0x5139f9){
if('undefined'===typeof _0x5139f9)return this['JQUERYAVAILABLE']?_0x42cb74['attr'](_0x368e26):_0x42cb74['getAttribute'](_0x368e26);
this['JQUERYAVAILABLE']?_0x42cb74['attr'](_0x368e26,_0x5139f9):_0x42cb74['setAttribute'](_0x368e26,_0x5139f9);

},'show':function(_0x4a0fd5){
_0x4a0fd5&&'undefined'!==typeof _0x4a0fd5&&(this['JQUERYAVAILABLE']?(_0x4a0fd5['show'](),_0x4a0fd5['css']('visibility','visible')):_0x4a0fd5&&(_0x4a0fd5['style']?_0x4a0fd5['style']['visibility']='visible':_0x4a0fd5[0x0]&&(_0x4a0fd5[0x0]['style']['visibility']='visible')));

},'hide':function(_0x2308cd){
_0x2308cd&&'undefined'!==typeof _0x2308cd&&(this['JQUERYAVAILABLE']?(_0x2308cd['hide'](),_0x2308cd['css']('visibility','hidden')):_0x2308cd&&(_0x2308cd['style']?_0x2308cd['style']['visibility']='hidden':_0x2308cd[0x0]&&(_0x2308cd[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x381b31){
for(var _0x346610=window['location']['search']['substring'](0x1)['split']('&'),_0x4e8e1f=0x0;
_0x4e8e1f<_0x346610['length'];
_0x4e8e1f++){
var _0x42e05a=_0x346610[_0x4e8e1f]['split']('=');
if(decodeURIComponent(_0x42e05a[0x0])==_0x381b31)return decodeURIComponent(_0x42e05a[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x33eb1e=this['getQueryVariable']('device');
if(_0x33eb1e)switch(_0x33eb1e){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x326575=this['getQueryVariable']('force-rotate');
if(_0x326575)switch(_0x326575){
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
Vector2=function(_0x57a7d9,_0x429f8c){
this['x']=_0x57a7d9||0x0;
this['y']=_0x429f8c||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0xa7855e){
typeof _0xa7855e===this['valType']&&(this['y']=_0xa7855e);
return this['y'];

},'col':function(_0x32c230){
typeof _0x32c230===this['valType']&&(this['x']=_0x32c230);
return this['x'];

},'add':function(_0x40e73c){
_0x40e73c instanceof Vector2?(this['x']+=_0x40e73c['x'],this['y']+=_0x40e73c['y']):(this['x']+=_0x40e73c,this['y']+=_0x40e73c);
return this;

},'sub':function(_0x1d6318){
_0x1d6318 instanceof Vector2?(this['x']-=_0x1d6318['x'],this['y']-=_0x1d6318['y']):(this['x']-=_0x1d6318,this['y']-=_0x1d6318);
return this;

},'mul':function(_0x5f32cd){
_0x5f32cd instanceof Vector2?(this['x']*=_0x5f32cd['x'],this['y']*=_0x5f32cd['y']):(this['x']*=_0x5f32cd,this['y']*=_0x5f32cd);
return this;

},'div':function(_0x32457){
_0x32457 instanceof Vector2?(0x0!=_0x32457['x']&&(this['x']/=_0x32457['x']),0x0!=_0x32457['y']&&(this['y']/=_0x32457['y'])):0x0!=_0x32457&&(this['x']/=_0x32457,this['y']/=_0x32457);
return this;

},'equals':function(_0x452c5d){
return this['x']==_0x452c5d['x']&&this['y']==_0x452c5d['y'];

},'dot':function(_0x462a5b){
return this['x']*_0x462a5b['x']+this['y']*_0x462a5b['y'];

},'cross':function(_0x4a85c3){
return this['x']*_0x4a85c3['y']-this['y']*_0x4a85c3['x'];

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

},'angleTo':function(_0x5cb5d1){
return Math['acos'](this['dot'](_0x5cb5d1)/(this['length']()*_0x5cb5d1['length']()));

},'toArray':function(_0x52a430){
return[this['x'],this['y']]['slice'](0x0,_0x52a430||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x638757,_0x559df9){
this['x']=_0x638757;
this['y']=_0x559df9;
return this;

},'unit':function(){
var _0x2297ce=this['length']();
if(0x0<_0x2297ce)return new Vector2(this['x']/_0x2297ce,this['y']/_0x2297ce);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x7b3e57=this['x'];
this['x']=-this['y'];
this['y']=_0x7b3e57;
return this;

},'turnLeft':function(){
var _0x20bdfd=this['x'];
this['x']=this['y'];
this['y']=-_0x20bdfd;
return this;

},'rotate':function(_0x1bdf39){
var _0x598678=this['clone']();
this['x']=_0x598678['x']*Math['cos'](_0x1bdf39)-_0x598678['y']*Math['sin'](_0x1bdf39);
this['y']=_0x598678['x']*Math['sin'](_0x1bdf39)+_0x598678['y']*Math['cos'](_0x1bdf39);
return this;

}
};
Vector2['negative']=function(_0x4f6f66){
return new Vector2(-_0x4f6f66['x'],-_0x4f6f66['y']);

};
Vector2['add']=function(_0x10e3fc,_0x294c83){
return _0x294c83 instanceof Vector2?new Vector2(_0x10e3fc['x']+_0x294c83['x'],_0x10e3fc['y']+_0x294c83['y']):new Vector2(_0x10e3fc['x']+v,_0x10e3fc['y']+v);

};
Vector2['subtract']=function(_0x3cc6f4,_0x3d2972){
return _0x3d2972 instanceof Vector2?new Vector2(_0x3cc6f4['x']-_0x3d2972['x'],_0x3cc6f4['y']-_0x3d2972['y']):new Vector2(_0x3cc6f4['x']-v,_0x3cc6f4['y']-v);

};
Vector2['multiply']=function(_0x1c050b,_0x22e4a8){
return _0x22e4a8 instanceof Vector2?new Vector2(_0x1c050b['x']*_0x22e4a8['x'],_0x1c050b['y']*_0x22e4a8['y']):new Vector2(_0x1c050b['x']*v,_0x1c050b['y']*v);

};
Vector2['divide']=function(_0x336b8c,_0x3a95ab){
return _0x3a95ab instanceof Vector2?new Vector2(_0x336b8c['x']/_0x3a95ab['x'],_0x336b8c['y']/_0x3a95ab['y']):new Vector2(_0x336b8c['x']/v,_0x336b8c['y']/v);

};
Vector2['equals']=function(_0x5c250d,_0x48b929){
return _0x5c250d['x']==_0x48b929['x']&&_0x5c250d['y']==_0x48b929['y'];

};
Vector2['dot']=function(_0x2dd38c,_0x47f621){
return _0x2dd38c['x']*_0x47f621['x']+_0x2dd38c['y']*_0x47f621['y'];

};
Vector2['cross']=function(_0x2a18f5,_0x383339){
return _0x2a18f5['x']*_0x383339['y']-_0x2a18f5['y']*_0x383339['x'];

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
},'init':function(_0x27ffd5){
this['domHandler']=_0x27ffd5;
if('undefined'===typeof _0x27ffd5)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x12ca21=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x12ca21['x'],this['mobile']['actualSize']['y']/_0x12ca21['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x2c5109=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x2c5109=_0x2c5109['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x12ca21['x']*_0x2c5109;
this['mobile']['actualSize']['y']=_0x12ca21['y']*_0x2c5109;
this['scaleRatioMultiplier']['x']=_0x2c5109;
this['scaleRatioMultiplier']['y']=_0x2c5109;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x12ca21=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x12ca21['x'],this['desktop']['actualSize']['y']/_0x12ca21['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x2c5109=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x2c5109=_0x2c5109['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x12ca21['x']*_0x2c5109,this['desktop']['actualSize']['y']=_0x12ca21['y']*_0x2c5109,this['scaleRatioMultiplier']['x']=_0x2c5109,this['scaleRatioMultiplier']['y']=_0x2c5109);

},'resizeLayers':function(){
for(var _0x94f63c=0x0;
_0x94f63c<this['coreDivsToResize']['length'];
_0x94f63c++){
var _0x374b82=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x94f63c]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x59a4d7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x40e0e3=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x59a4d7&&(_0x59a4d7=0x0);
0x0>_0x40e0e3&&(_0x40e0e3=0x0);
ig['domHandler']['resizeOffset'](_0x374b82,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x59a4d7,_0x40e0e3);
var _0x1fe980=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x374b82,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x1fe980=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x59a4d7=Math['min'](_0x1fe980['x'],_0x1fe980['y']),_0x1fe980=this['mobile']['actualResolution']['y']*_0x59a4d7,_0x4a5e57=this['mobile']['actualResolution']['x']*_0x59a4d7,_0x59a4d7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x1fe980/0x2),_0x40e0e3=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x4a5e57/0x2);
0x0>_0x59a4d7&&(_0x59a4d7=0x0);
0x0>_0x40e0e3&&(_0x40e0e3=0x0);
ig['domHandler']['resizeOffset'](_0x374b82,Math['floor'](_0x1fe980),Math['floor'](_0x4a5e57),_0x59a4d7,_0x40e0e3);

}
}else ig['domHandler']['resize'](_0x374b82,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x374b82,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x59a4d7=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x40e0e3=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x59a4d7&&(_0x59a4d7=0x0),0x0>_0x40e0e3&&(_0x40e0e3=0x0),ig['domHandler']['resizeOffset'](_0x374b82,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x59a4d7,_0x40e0e3));

}for(var _0x211e06 in this['adsToResize'])_0x94f63c=ig['domHandler']['getElementById']('#'+_0x211e06),_0x374b82=ig['domHandler']['getElementById']('#'+_0x211e06+'-Box'),_0x1fe980=(window['innerWidth']-this['adsToResize'][_0x211e06]['box-width'])/0x2+'px',_0x59a4d7=(window['innerHeight']-this['adsToResize'][_0x211e06]['box-height'])/0x2+'px',_0x94f63c&&ig['domHandler']['css'](_0x94f63c,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x374b82&&ig['domHandler']['css'](_0x374b82,{
'left':_0x1fe980,'top':_0x59a4d7
});
_0x94f63c=ig['domHandler']['getElementById']('#canvas');
_0x374b82=ig['domHandler']['getOffsets'](_0x94f63c);
_0x94f63c=_0x374b82['left'];
_0x374b82=_0x374b82['top'];
_0x1fe980=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x211e06 in this['dynamicClickableEntityDivs']){
_0x59a4d7=ig['domHandler']['getElementById']('#'+_0x211e06);
if(ig['ua']['mobile']){
var _0x4a5e57=this['dynamicClickableEntityDivs'][_0x211e06]['entity_pos_x'],_0x54b5ef=this['dynamicClickableEntityDivs'][_0x211e06]['entity_pos_y'],_0x5aa333=this['dynamicClickableEntityDivs'][_0x211e06]['width'],_0x40e0e3=this['dynamicClickableEntityDivs'][_0x211e06]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x4a5e57=Math['floor'](_0x94f63c+_0x4a5e57*this['scaleRatioMultiplier']['x'])+'px',_0x54b5ef=Math['floor'](_0x374b82+_0x54b5ef*this['scaleRatioMultiplier']['y'])+'px',_0x5aa333=Math['floor'](_0x5aa333*this['scaleRatioMultiplier']['x'])+'px',_0x40e0e3=Math['floor'](_0x40e0e3*this['scaleRatioMultiplier']['y'])+'px'):(_0x4a5e57=Math['floor'](_0x4a5e57*this['sizeRatio']['x'])+'px',_0x54b5ef=Math['floor'](_0x54b5ef*this['sizeRatio']['y'])+'px',_0x5aa333=Math['floor'](_0x5aa333*this['sizeRatio']['x'])+'px',_0x40e0e3=Math['floor'](_0x40e0e3*this['sizeRatio']['y'])+'px');

}else _0x4a5e57=this['dynamicClickableEntityDivs'][_0x211e06]['entity_pos_x'],_0x54b5ef=this['dynamicClickableEntityDivs'][_0x211e06]['entity_pos_y'],_0x5aa333=this['dynamicClickableEntityDivs'][_0x211e06]['width'],_0x40e0e3=this['dynamicClickableEntityDivs'][_0x211e06]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x4a5e57=Math['floor'](_0x4a5e57*this['sizeRatio']['x'])+'px',_0x54b5ef=Math['floor'](_0x54b5ef*this['sizeRatio']['y'])+'px',_0x5aa333=Math['floor'](_0x5aa333*this['sizeRatio']['x'])+'px',_0x40e0e3=Math['floor'](_0x40e0e3*this['sizeRatio']['y'])+'px'):(_0x4a5e57=Math['floor'](_0x94f63c+_0x4a5e57*this['scaleRatioMultiplier']['x'])+'px',_0x54b5ef=Math['floor'](_0x374b82+_0x54b5ef*this['scaleRatioMultiplier']['y'])+'px',_0x5aa333=Math['floor'](_0x5aa333*this['scaleRatioMultiplier']['x'])+'px',_0x40e0e3=Math['floor'](_0x40e0e3*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x59a4d7,{
'float':'left','position':'absolute','left':_0x4a5e57,'top':_0x54b5ef,'width':_0x5aa333,'height':_0x40e0e3,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x211e06]['font-size']&&ig['domHandler']['css'](_0x59a4d7,{
'font-size':this['dynamicClickableEntityDivs'][_0x211e06]['font-size']*_0x1fe980+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x12d257=!0x1,_0x12d257=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x50e76e=this['domHandler']['getElementById']('#orientate'),_0x54c7db=this['domHandler']['getElementById']('#game');
_0x12d257?(this['domHandler']['show'](_0x50e76e),this['domHandler']['hide'](_0x54c7db),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x54c7db),this['domHandler']['hide'](_0x50e76e),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x10bd54 in this['adsToResize']){
var _0x3aa365=ig['domHandler']['getElementById']('#'+_0x10bd54),_0x335723=ig['domHandler']['getElementById']('#'+_0x10bd54+'-Box'),_0x309979=(window['innerWidth']-this['adsToResize'][_0x10bd54]['box-width'])/0x2+'px',_0x23cdf8=(window['innerHeight']-this['adsToResize'][_0x10bd54]['box-height'])/0x2+'px';
_0x3aa365&&ig['domHandler']['css'](_0x3aa365,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x335723&&ig['domHandler']['css'](_0x335723,{
'left':_0x309979,'top':_0x23cdf8
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0x1f2e64){
_0x1f2e64['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x2f9ac3){
_0x2f9ac3['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4530e9){
_0x4530e9['preventDefault']();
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
document['ontouchmove']=function(_0x5144a2){
window['scrollTo'](0x0,0x1);
_0x5144a2['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0xe47540=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x2a7b50='ontouchstart'in document['documentElement'];
if(_0xe47540&&_0x2a7b50){
var _0x4bcdd1=_0xe47540=!0x1,_0x4d0867=0x0,_0x298cd1=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0xe47540=!0x0);

}catch(_0x54803d){

}try{
if(_0xe47540)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x28457a){

}_0xe47540=document['head']||document['body'];
_0x2a7b50=document['createElement']('style');
_0x2a7b50['type']='text/css';
_0x2a7b50['styleSheet']?_0x2a7b50['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x2a7b50['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0xe47540['appendChild'](_0x2a7b50);
try{
addEventListener('test',null,{
get 'passive'(){
_0x4bcdd1=!0x0;

}
});

}catch(_0x6ed1ba){

}document['addEventListener']('touchstart',function(_0x8293b3){
0x1===_0x8293b3['touches']['length']&&(_0x4d0867=_0x8293b3['touches'][0x0]['clientY'],_0x298cd1=0x0===window['pageYOffset']);

},!!_0x4bcdd1&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x4445c2){
var _0x3d98c7;
if(_0x3d98c7=_0x298cd1){
_0x298cd1=!0x1;
_0x3d98c7=_0x4445c2['touches'][0x0]['clientY'];
var _0x3fe61a=_0x3d98c7-_0x4d0867;
_0x3d98c7=(_0x4d0867=_0x3d98c7,0x0<_0x3fe61a);

}if(_0x3d98c7)return _0x4445c2['preventDefault']();

},!!_0x4bcdd1&&{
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
},'run':function(_0x56f965,_0x56376b){
if(this['apiAvailable'][_0x56f965])this['apiAvailable'][_0x56f965](_0x56376b);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0x1ee3ec){
this['debug']&&console['log']('play\x20sound\x20',_0x1ee3ec);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x36228c){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x36228c?this['stayMuteFlag']=!0x0:_0x36228c&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x5b5368){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x5b5368?this['stayMuteFlag']=!0x1:_0x5b5368&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x13fc8e,_0x41bfb9){
this['parent'](_0x13fc8e,_0x41bfb9);
for(var _0x2afbd5 in _0x13fc8e)this['soundList'][_0x2afbd5]=_0x2afbd5,ig['music']['add'](_0x13fc8e[_0x2afbd5]['path']+'.*',_0x2afbd5);
_0x41bfb9&&_0x41bfb9['loop']&&(ig['music']['loop']=_0x41bfb9['loop']);

},'play':function(_0x65748f){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x65748f?ig['music']['play'](_0x65748f):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x1241b0){
console['log']('impactmusic:',_0x1241b0);
ig['music']['volume']=0x0>_0x1241b0?0x0:isNaN(_0x1241b0)?0x1:0x1<_0x1241b0?0x1:_0x1241b0;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x27f873){
this['parent'](_0x27f873);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x29c95a){
this['parent'](_0x29c95a);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0xd60698,_0x147a6f){
this['parent'](_0xd60698,_0x147a6f);
for(var _0x11ecd6 in _0xd60698){
var _0x35f5ae=new ig['Sound'](_0xd60698[_0x11ecd6]['path']+'.*');
this['soundList'][_0x11ecd6]=_0x35f5ae;

}
},'play':function(_0x4725e4){
this['stayMuteFlag']||('object'===typeof _0x4725e4?(console['log'](_0x4725e4+'\x20exists'),_0x4725e4['play']()):'string'===typeof _0x4725e4&&this['soundList'][_0x4725e4]['play']());

},'stop':function(_0x59c329){
this['parent'](_0x59c329);
_0x59c329['stop']();

},'volume':function(_0x2a64f0){
ig['soundManager']['volume']=0x0>_0x2a64f0?0x0:isNaN(_0x2a64f0)?0x1:0x1<_0x2a64f0?0x1:_0x2a64f0;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x47c657){
this['parent'](_0x47c657);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x2f602f){
this['parent'](_0x2f602f);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x4ee0bd,_0x52e3b6){
this['parent'](_0x4ee0bd,_0x52e3b6);
for(var _0x3fe003 in _0x4ee0bd){
var _0x2025aa=_0x4ee0bd[_0x3fe003]['path'],_0x2025aa=new Howl({
'src':[_0x2025aa+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x2025aa+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x3fe003]=_0x2025aa;

}
},'play':function(_0xc9ddcd){
'running'===Howler['ctx']['state']&&(this['stayMuteFlag']||('object'===typeof _0xc9ddcd?_0xc9ddcd['play']():'string'===typeof _0xc9ddcd&&this['soundList'][_0xc9ddcd]['play']()));

},'stop':function(_0x5baf44){
this['parent'](_0x5baf44);
'object'===typeof _0x5baf44?_0x5baf44['stop']():'string'===typeof _0x5baf44&&this['soundList'][_0x5baf44]['stop']();

},'volume':function(_0x50e0b3){
for(var _0x5e3662 in this['soundList']){
if(0x0>_0x50e0b3){
this['soundList'][_0x5e3662]['volume'](0x0);
break;

}isNaN(_0x50e0b3)?this['soundList'][_0x5e3662]['volume'](0x1):0x1<_0x50e0b3?this['soundList'][_0x5e3662]['volume'](0x1):this['soundList'][_0x5e3662]['volume'](_0x50e0b3);

}
},'getVolume':function(){
for(var _0x4b6310 in this['soundList'])return this['soundList'][_0x4b6310]['volume']();

},'mute':function(_0x6ff531){
this['parent'](_0x6ff531);
Howler['mute'](!0x0);

},'unmute':function(_0x10ae99){
this['parent'](_0x10ae99);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x283e02,_0x1dab58){
this['parent'](_0x283e02,_0x1dab58);
for(var _0x1d8b56 in _0x283e02){
var _0xee5509=_0x283e02[_0x1d8b56]['path'],_0xee5509=new Howl({
'src':[_0xee5509+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0xee5509+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x1d8b56]=_0xee5509;

}
},'play':function(_0x31086a){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x31086a)this['bgmPlaying']=!0x0,_0x31086a['play']();
else if('string'===typeof _0x31086a)this['bgmPlaying']=!0x0,this['soundList'][_0x31086a]['play']();
else for(var _0x5f2e6c in this['soundList']){
this['soundList'][_0x5f2e6c]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x2988b2){
this['parent'](_0x2988b2);
if(this['bgmPlaying']){
for(var _0x16afac in this['soundList'])this['soundList'][_0x16afac]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x1d7f52){
console['log']('howler',_0x1d7f52);
for(var _0x15043b in this['soundList']){
if(0x0>_0x1d7f52){
this['soundList'][_0x15043b]['volume'](0x0);
break;

}isNaN(_0x1d7f52)?this['soundList'][_0x15043b]['volume'](0x1):0x1<_0x1d7f52?this['soundList'][_0x15043b]['volume'](0x1):this['soundList'][_0x15043b]['volume'](_0x1d7f52);

}
},'getVolume':function(){
for(var _0x14fb82 in this['soundList'])return this['soundList'][_0x14fb82]['volume']();

},'mute':function(_0x17d411){
this['parent'](_0x17d411);
Howler['mute'](!0x0);

},'unmute':function(_0xa8140d){
this['parent'](_0xa8140d);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x2eff9c,_0x474bd3){
this['parent'](_0x2eff9c,_0x474bd3);
for(var _0x596304 in _0x2eff9c){
this['soundList'][_0x596304]=_0x596304;
var _0x3acb83=_0x2eff9c[_0x596304]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x3acb83+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x3acb83+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x2eff9c[_0x596304]['startMp3'],'end':_0x2eff9c[_0x596304]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x572e80){
console['log']('jukebox:',_0x572e80);
0x0>=_0x572e80?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x572e80)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x572e80?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x572e80);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x52a3b9){
this['parent'](_0x52a3b9);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0xe673d5){
this['parent'](_0xe673d5);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x223808){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x4f5399){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x218191){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x223808));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x223808,this['initWebAudio'](_0x223808));

},'initWebAudio':function(_0x24b26c){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x2519f8='start',_0x3fad0b='stop',_0xe9726f=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0xe9726f['start']&&(_0x2519f8='noteOn');
this['webaudio']['compatibility']['start']=_0x2519f8;
'function'!==typeof _0xe9726f['stop']&&(_0x3fad0b='noteOff');
this['webaudio']['compatibility']['stop']=_0x3fad0b;
for(var _0x3cafec in _0x24b26c){
this['soundList'][_0x3cafec]=_0x3cafec;
var _0x3fad0b=_0x24b26c[_0x3cafec]['path'],_0x2519f8=_0x3fad0b+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3dd3fa=_0x3fad0b+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3dd3fa=_0x2519f8):(_0x3fad0b=navigator['userAgent']['toLowerCase'](),-0x1!=_0x3fad0b['indexOf']('safari')&&-0x1>=_0x3fad0b['indexOf']('chrome')&&(_0x3dd3fa=_0x2519f8),_0x3fad0b['indexOf']('win64')&&(_0x3dd3fa=_0x2519f8));
var _0x450ad2=new XMLHttpRequest();
_0x450ad2['open']('GET',_0x3dd3fa,!0x0);
_0x450ad2['responseType']='arraybuffer';
_0x450ad2['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x450ad2['response'],function(_0x579597){
this['webaudio']['buffer']=_0x579597;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x3dd3fa+'\x22.');

});

}['bind'](this);
_0x450ad2['send']();
if(0x4==_0x450ad2['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0xc464a9){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x24b26c));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2aca8a=function(){
var _0x25f7d9=webaudio['context'],_0x2560f2=_0x25f7d9['createBuffer'](0x1,0x1,0x5622),_0x5b93c3=_0x25f7d9['createBufferSource']();
_0x5b93c3['buffer']=_0x2560f2;
_0x5b93c3['connect'](_0x25f7d9['destination']);
'undefined'===typeof _0x5b93c3['start']?_0x5b93c3['noteOn'](0x0):_0x5b93c3['start'](0x0);
setTimeout(function(){
(_0x5b93c3['playbackState']===_0x5b93c3['PLAYING_STATE']||_0x5b93c3['playbackState']===_0x5b93c3['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2aca8a,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2aca8a,!0x1);

}
},'initHTML5Audio':function(_0x587bb5){
if(this['useHTML5Audio']&&this['audio']){
var _0x185bd5=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x185bd5['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x185bd5['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x185bd5['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x185bd5['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x185bd5['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x185bd5['canPlayType']('audio/x-m4a;
')||_0x185bd5['canPlayType']('audio/m4a;
')||_0x185bd5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x185bd5['canPlayType']('audio/x-mp4;
')||_0x185bd5['canPlayType']('audio/mp4;
')||_0x185bd5['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x185bd5['canPlayType']('audio/webm;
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
for(var _0x8c237 in _0x587bb5){
this['soundList'][_0x8c237]=_0x8c237;
var _0x29a134=_0x587bb5[_0x8c237]['path'],_0x185bd5=_0x29a134+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x29a134=_0x29a134+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x3dd1ce=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x3dd1ce=_0x185bd5:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x3dd1ce=_0x29a134);
if(_0x3dd1ce){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x3dd1ce=_0x29a134):(_0x587bb5=navigator['userAgent']['toLowerCase'](),-0x1!=_0x587bb5['indexOf']('safari')&&-0x1>=_0x587bb5['indexOf']('chrome')&&(_0x3dd1ce=_0x29a134));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x3dd1ce;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x3dd1ce;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x1965aa=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x1965aa,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x1965aa,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x2af329,_0x57220e){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x57220e&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0x3f62a0='start',_0x8fc3b4='stop',_0x2e42e2=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x2e42e2['start']&&(_0x3f62a0='noteOn');
this['webaudio']['compatibility']['start']=_0x3f62a0;
'function'!==typeof _0x2e42e2['stop']&&(_0x8fc3b4='noteOff');
this['webaudio']['compatibility']['stop']=_0x8fc3b4;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x4f65c0){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x2af329||isNaN(_0x2af329))_0x2af329=0x0,this['pausedTime']&&(_0x2af329=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x2af329,this['webaudio']['buffer']['duration']-_0x2af329),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x2af329));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x2af329);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x1f88a6=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x2af329)&&(_0x2af329=0x0,this['pausedTime']&&(_0x2af329=this['pausedTime'])),_0x3f62a0=this['_duration']-_0x2af329,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x113c89=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x113c89;

}this['play']();

}['bind'](this),0x3e8*_0x3f62a0+this['playDelay']),0x4===_0x1f88a6['readyState']||!_0x1f88a6['readyState']&&navigator['isCocoonJS'])_0x1f88a6['readyState']=0x4,_0x1f88a6['currentTime']=_0x2af329,_0x1f88a6['muted']=this['muteFlag']||_0x1f88a6['muted'],_0x1f88a6['volume']=this['_volume'],setTimeout(function(){
_0x1f88a6['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x1b2700=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1f88a6['removeEventListener']('canplaythrough',_0x1b2700,!0x1));

}['bind'](this);
_0x1f88a6['addEventListener']('canplaythrough',_0x1b2700,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x13473b=this['audio'];
0x4==_0x13473b['readyState']&&(this['pausedTime']=_0x13473b['currentTime'],_0x13473b['currentTime']=0x0,_0x13473b['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x56c711){
if(isNaN(_0x56c711)||null==_0x56c711)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x56c711,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x2002e8){
this['parent'](_0x2002e8);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x3fff47){
this['parent'](_0x3fff47);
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
Howler['_audioUnlocked']||Howler['_unlockAudio']();
ig&&ig['webaudio_ctx']&&ig['webaudio_ctx']['state']&&'running'!==ig['webaudio_ctx']['state']&&ig['webaudio_ctx']['resume']();
this['bgmPlayer']['webaudio']&&this['bgmPlayer']['webaudio']['context']&&this['bgmPlayer']['webaudio']['context']['state']&&'running'!==this['bgmPlayer']['webaudio']['context']['state']&&this['bgmPlayer']['webaudio']['context']['resume']();

},'checkBGM':function(){
return this['bgmPlayer']['stayMuteFlag'];

},'checkSFX':function(){
return this['sfxPlayer']['stayMuteFlag'];

},'muteSFX':function(_0x1bc4b0){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x1bc4b0);

},'muteBGM':function(_0x1ce109){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x1ce109);

},'unmuteSFX':function(_0x1a7aa3){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x1a7aa3);

},'unmuteBGM':function(_0x5301aa){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x5301aa);

},'muteAll':function(_0x27bba1){
this['muteSFX'](_0x27bba1);
this['muteBGM'](_0x27bba1);

},'unmuteAll':function(_0x52ec89){
this['unmuteSFX'](_0x52ec89);
this['unmuteBGM'](_0x52ec89);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x820f91;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x3301e9=this['bgmPlayer']['jukeboxPlayer'];
if(_0x3301e9){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x820f91=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0xad1927=0.1;
ig['ua']['mobile']&&(_0xad1927=0.115,ig['ua']['android']&&(_0xad1927=0.45,_0x820f91&&(_0xad1927=0.3)));
_0x3301e9['settings']['spritemap']['music']&&(_0x820f91=_0x3301e9['settings']['spritemap']['music']['end']-_0xad1927,_0x3301e9['getCurrentTime']()>=_0x820f91&&(_0x820f91=_0x3301e9['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x3301e9['play'](_0x820f91,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xad1927)):_0x3301e9['setCurrentTime'](_0x820f91)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x820f91=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0xad1927=0.1,ig['ua']['mobile']&&(_0xad1927=0.115,ig['ua']['android']&&(_0xad1927=0.45,_0x820f91&&(_0xad1927=0.3))),_0x3301e9=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x3301e9=0.05),ig['music']['currentTrack']&&(_0x820f91=ig['music']['currentTrack']['duration']-_0xad1927,ig['music']['currentTrack']['currentTime']>=_0x820f91&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x3301e9,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0xad1927)):ig['music']['currentTrack']['currentTime']=_0x3301e9)));

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.visibility-handler')['requires']('plugins.audio.sound-handler')['defines'](function(){
ig['VisibilityHandler']=ig['Class']['extend']({
'version':'1.0.1','config':{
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
var _0x16db09=null;
this['browserPrefixes']['forEach'](function(_0x4ff531){
if(this['getHiddenPropertyName'](_0x4ff531)in document)return _0x16db09=_0x4ff531;

}['bind'](this));
return _0x16db09;

},'getHiddenPropertyName':function(_0x1c600a){
return _0x1c600a?_0x1c600a+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x30726f){
return(_0x30726f?_0x30726f:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x803a51){
return _0x803a51?_0x803a51+'VisibilityState':'visibilityState';

},'hasView':function(){
return!(document[this['hiddenPropertyName']]||'visible'!==document[this['visibilityStateName']]);

},'hasFocus':function(){
return document['hasFocus']()||this['isFocused'];

},'onOverlayShow':function(){
this['systemPaused']();
this['isShowingOverlay']=!0x0;

},'onOverlayHide':function(){
this['systemResumed']();
this['isShowingOverlay']=!0x1;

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

},'focus':function(_0x54d627){
window['focus']&&_0x54d627&&window['focus']();

},'handleDelayedEvent':function(_0x27ee4d){
if(!this['hasView']()||'pause'===_0x27ee4d['type']||'pageHide'===_0x27ee4d['type']||'blur'===_0x27ee4d['type']||'focusout'===_0x27ee4d['type']){
if('blur'===_0x27ee4d['type']||'focusout'===_0x27ee4d['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x27ee4d);

}if('focus'===_0x27ee4d['type']||'focusin'===_0x27ee4d['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x27ee4d);

},'startDelayedEventHandler':function(_0x43843a){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x5bc93b){
this['handleDelayedEvent'](_0x5bc93b);

}['bind'](this,_0x43843a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x43843a):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x2e3cdd){
this['handleDelayedEvent'](_0x2e3cdd);

}['bind'](this,_0x43843a),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x43843a):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x47af8c){
this['handleDelayedEvent'](_0x47af8c);

}['bind'](this,_0x43843a),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x43843a);

},'onChange':function(_0x50c747){
this['startDelayedEventHandler'](_0x50c747);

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

},'isSet':function(_0x3e3882){
return null!==this['get'](_0x3e3882);

},'initUnset':function(_0x3f9d4b,_0x25ef82){
null===this['get'](_0x3f9d4b)&&this['set'](_0x3f9d4b,_0x25ef82);

},'get':function(_0x1d73fc){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x1d73fc));

}catch(_0x362265){
return window['localStorage']['getItem'](_0x1d73fc);

}
},'getInt':function(_0x1fb08a){
return~~this['get'](_0x1fb08a);

},'getFloat':function(_0x3a04ad){
return parseFloat(this['get'](_0x3a04ad));

},'getBool':function(_0x3f1ba5){
return!!this['get'](_0x3f1ba5);

},'key':function(_0x11dcdc){
return this['isCapable']()?window['localStorage']['key'](_0x11dcdc):null;

},'set':function(_0x1ba6bc,_0x492e7d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x1ba6bc,JSON['stringify'](_0x492e7d));

}catch(_0x45802b){
console['log'](_0x45802b);

}
},'setHighest':function(_0x4eb430,_0x535217){
_0x535217>this['getFloat'](_0x4eb430)&&this['set'](_0x4eb430,_0x535217);

},'remove':function(_0x34b03b){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x34b03b);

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
for(var _0x156666 in this['bindings']){
this[_0x156666]=_0x156666;
for(var _0x34b2ae=0x0;
_0x34b2ae<this['bindings'][_0x156666]['length'];
_0x34b2ae++)ig['input']['bind'](this['bindings'][_0x156666][_0x34b2ae],_0x156666);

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
for(var _0x22daa0 in this['bindings']){
this[_0x22daa0]=_0x22daa0;
for(var _0x9f7916=0x0;
_0x9f7916<this['bindings'][_0x22daa0]['length'];
_0x9f7916++)ig['input']['bind'](this['bindings'][_0x22daa0][_0x9f7916],_0x22daa0);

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
var _0x83a06a=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x83a06a&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x83a06a;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x7b4590){
return'object'==typeof _0x7b4590?_0x7b4590['pressed']:0x1==_0x7b4590;

},'buttonDown':function(_0x682f9d){
if(_0x682f9d=this['bindings'][_0x682f9d])this['states'][_0x682f9d]=!0x0,this['downLocks'][_0x682f9d]||(this['presses'][_0x682f9d]=!0x0,this['downLocks'][_0x682f9d]=!0x0);

},'buttonUp':function(_0x271c55){
if((_0x271c55=this['bindings'][_0x271c55])&&this['downLocks'][_0x271c55]&&!this['upLocks'][_0x271c55])this['states'][_0x271c55]=!0x1,this['releases'][_0x271c55]=!0x0,this['upLocks'][_0x271c55]=!0x0;

},'clearPressed':function(){
for(var _0x450b8f in this['releases'])this['states'][_0x450b8f]=!0x1,this['downLocks'][_0x450b8f]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x58c1a7,_0x3e5992){
this['bindings'][_0x58c1a7]=_0x3e5992;

},'unbind':function(_0x2a249b){
this['releases'][this['bindings'][_0x2a249b]]=!0x0;
this['bindings'][_0x2a249b]=null;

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

},'state':function(_0x5a1f78){
return this['states'][_0x5a1f78];

},'pressed':function(_0x4a3b99){
return this['presses'][_0x4a3b99];

},'released':function(_0x113592){
return this['releases'][_0x113592];

},'clamp':function(_0x2e3b4d,_0x1125de,_0x1d3f8d){
return _0x2e3b4d<_0x1125de?_0x1125de:_0x2e3b4d>_0x1d3f8d?_0x1d3f8d:_0x2e3b4d;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x1d0eb1 in this['bindings']){
for(var _0x149baf=!0x1,_0x2f2858=0x0;
_0x2f2858<this['list']['length'];
_0x2f2858++){
var _0x1fdc82=this['list'][_0x2f2858];
if(_0x1fdc82&&_0x1fdc82['buttons']&&this['buttonPressed'](_0x1fdc82['buttons'][_0x1d0eb1])){
_0x149baf=!0x0;
break;

}
}_0x149baf?this['buttonDown'](_0x1d0eb1):this['buttonUp'](_0x1d0eb1);

}for(_0x2f2858=0x0;
_0x2f2858<this['list']['length'];
_0x2f2858++)if((_0x1fdc82=this['list'][_0x2f2858])&&_0x1fdc82['axes']){
_0x1d0eb1=_0x1fdc82['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x149baf=_0x1fdc82['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x29779c=_0x1fdc82['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x1fdc82=_0x1fdc82['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x1d0eb1)?0x0:_0x1d0eb1;
this['leftStick']['y']+=isNaN(_0x149baf)?0x0:_0x149baf;
this['rightStick']['x']+=isNaN(_0x29779c)?0x0:_0x29779c;
this['rightStick']['y']+=isNaN(_0x1fdc82)?0x0:_0x1fdc82;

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
for(var _0x2997c7 in this['bindings'])for(var _0x113492=0x0;
_0x113492<this['bindings'][_0x2997c7]['length'];
_0x113492++)ig['gamepadInput']['bind'](this['bindings'][_0x2997c7][_0x113492],_0x2997c7);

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
for(var _0xd43d62=[],_0x33791a=0x0;
_0x33791a<ig['multitouchInput']['touches']['length'];
_0x33791a++){
var _0x4d60ad=ig['multitouchInput']['touches'][_0x33791a];
_0xd43d62['push']({
'x':_0x4d60ad['x'],'y':_0x4d60ad['y']
});

}return _0xd43d62;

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

},'touchmove':function(_0x30dc57){
if(ig['ua']['touchDevice']){
var _0x469070=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xb22c41=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x469070=ig['system']['scale']*(_0x469070/ ig['system']['realWidth']),_0xb22c41=ig['system']['scale']*(_0xb22c41/ ig['system']['realHeight']);
if(_0x30dc57['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x30dc57['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x462a93={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x462a93=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x1f2119=0x0;
_0x1f2119<_0x30dc57['touches']['length'];
_0x1f2119++){
var _0x39c2dd=_0x30dc57['touches'][_0x1f2119];
_0x39c2dd&&this['touches']['push']({
'x':(_0x39c2dd['clientX']-_0x462a93['left'])/_0x469070,'y':(_0x39c2dd['clientY']-_0x462a93['top'])/_0xb22c41
});

}
}else this['windowMove'](_0x30dc57);

}
},'touchdown':function(_0x492d5c){
var _0x2c72ed=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x146ebf=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x2c72ed=ig['system']['scale']*(_0x2c72ed/ ig['system']['realWidth']),_0x146ebf=ig['system']['scale']*(_0x146ebf/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x492d5c);
else if(ig['ua']['touchDevice']&&_0x492d5c['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x492d5c['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x17fc51={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x17fc51=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x389f9c=0x0;
_0x389f9c<_0x492d5c['touches']['length'];
_0x389f9c++){
var _0xb1fa40=_0x492d5c['touches'][_0x389f9c];
_0xb1fa40&&this['touches']['push']({
'x':(_0xb1fa40['clientX']-_0x17fc51['left'])/_0x2c72ed,'y':(_0xb1fa40['clientY']-_0x17fc51['top'])/_0x146ebf
});

}
}
},'touchup':function(_0x1b60bf){
var _0x4e91ec=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x4e91ec=ig['system']['scale']*(_0x4e91ec/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x1b60bf);
else{
this['lastEventUp']=_0x1b60bf;
var _0x27cb18={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x27cb18=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x1b60bf=(_0x1b60bf['changedTouches'][0x0]['clientX']-_0x27cb18['left'])/_0x4e91ec;
for(_0x4e91ec=0x0;
_0x4e91ec<this['touches']['length'];
_0x4e91ec++)this['touches'][_0x4e91ec]['x']>=_0x1b60bf-0x28&&this['touches'][_0x4e91ec]['x']<=_0x1b60bf+0x28&&this['touches']['splice'](_0x4e91ec,0x1);

}
}
},'windowKeyDown':function(_0x24df98){
var _0x4a22b9=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xc647f=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x4a22b9=ig['system']['scale']*(_0x4a22b9/ ig['system']['realWidth']),_0xc647f=ig['system']['scale']*(_0xc647f/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x55a784={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x55a784=ig['system']['canvas']['getBoundingClientRect']());
_0x24df98=_0x24df98['changedTouches']?_0x24df98['changedTouches']:[_0x24df98];
for(var _0x5c9a30=0x0;
_0x5c9a30<_0x24df98['length'];
++_0x5c9a30){
for(var _0x312b55=_0x24df98[_0x5c9a30],_0x3a28d6='undefined'!=typeof _0x312b55['identifier']?_0x312b55['identifier']:'undefined'!=typeof _0x312b55['pointerId']?_0x312b55['pointerId']:0x1,_0x3243b6=(_0x312b55['clientX']-_0x55a784['left'])/_0x4a22b9,_0x312b55=(_0x312b55['clientY']-_0x55a784['top'])/_0xc647f,_0x5c5a0c=0x0;
_0x5c5a0c<this['touches']['length'];
++_0x5c5a0c)this['touches'][_0x5c5a0c]['identifier']==_0x3a28d6&&this['touches']['splice'](_0x5c5a0c,0x1);
this['touches']['push']({
'x':_0x3243b6,'y':_0x312b55,'identifier':_0x3a28d6
});

}for(_0x4a22b9=0x0;
_0x4a22b9<this['touches']['length'];
_0x4a22b9++);

}
},'windowKeyUp':function(_0x4a36a7){
_0x4a36a7='undefined'!=typeof _0x4a36a7['identifier']?_0x4a36a7['identifier']:'undefined'!=typeof _0x4a36a7['pointerId']?_0x4a36a7['pointerId']:0x1;
for(var _0x4b34a6=0x0;
_0x4b34a6<this['touches']['length'];
++_0x4b34a6)this['touches'][_0x4b34a6]['identifier']==_0x4a36a7&&this['touches']['splice'](_0x4b34a6,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();

},'windowMove':function(_0x14fac3){
var _0x41a48e=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x4bb660=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x41a48e=ig['system']['scale']*(_0x41a48e/ ig['system']['realWidth']),_0x4bb660=ig['system']['scale']*(_0x4bb660/ ig['system']['realHeight']),_0x751382={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x751382=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x4d316e='undefined'!=typeof _0x14fac3['identifier']?_0x14fac3['identifier']:'undefined'!=typeof _0x14fac3['pointerId']?_0x14fac3['pointerId']:0x1,_0x5b458d=0x0;
_0x5b458d<this['touches']['length'];
++_0x5b458d)if(this['touches'][_0x5b458d]['identifier']==_0x4d316e){
var _0x1ab780=(_0x14fac3['clientY']-_0x751382['top'])/_0x4bb660;
this['touches'][_0x5b458d]['x']=(_0x14fac3['clientX']-_0x751382['left'])/_0x41a48e;
this['touches'][_0x5b458d]['y']=_0x1ab780;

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

},'initUnset':function(_0x5ca2c6,_0x4684ad){
null===this['get'](_0x5ca2c6)&&this['set'](_0x5ca2c6,_0x4684ad);

},'set':function(_0xf49544,_0x396131){
this['tempData'][_0xf49544]=JSON['stringify'](_0x396131);

},'setHighest':function(_0x23ab7c,_0x22ec24){
_0x22ec24>this['getFloat'](_0x23ab7c)&&this['set'](_0x23ab7c,_0x22ec24);

},'get':function(_0x406f85){
return'undefined'==typeof this['tempData'][_0x406f85]?null:JSON['parse'](this['tempData'][_0x406f85]);

},'getInt':function(_0x5ae537){
return~~this['get'](_0x5ae537);

},'getFloat':function(_0x55580c){
return parseFloat(this['get'](_0x55580c));

},'getBool':function(_0x56cc3e){
return!!this['get'](_0x56cc3e);

},'isSet':function(_0x5a16cf){
return null!==this['get'](_0x5a16cf);

},'remove':function(_0x31bbb5){
delete this['tempData'][_0x31bbb5];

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

}catch(_0x442991){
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

},'press':function(_0x261959){
return ig['input']['pressed'](_0x261959)||this['gamepad']&&this['gamepad']['press'](_0x261959)?!0x0:!0x1;

},'held':function(_0x202d80){
return ig['input']['state'](_0x202d80)||this['gamepad']&&this['gamepad']['state'](_0x202d80)?!0x0:!0x1;

},'release':function(_0x4977cf){
return ig['input']['released'](_0x4977cf)||this['gamepad']&&this['gamepad']['released'](_0x4977cf)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x206d0c,_0x2709d7,_0x5dba40,_0x21e2dc,_0x32a526){
return _0x206d0c['x']>_0x2709d7+_0x21e2dc||_0x206d0c['x']<_0x2709d7||_0x206d0c['y']>_0x5dba40+_0x32a526||_0x206d0c['y']<_0x5dba40?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x2162cb){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x129f1d){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x129f1d);

},'storageGet':function(_0x5c3ebe){
return!this['localStorageSupport']?null:this['storage']['get'](_0x5c3ebe);

},'storageSet':function(_0x569bff,_0x118377){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x569bff,_0x118377);

},'assert':function(_0xa2629a,_0x3efb43,_0x4aa470){
if(_0x3efb43!==_0x4aa470)throw'actualValue:'+_0x3efb43+'\x20not\x20equal\x20to\x20testValue:'+_0x4aa470+'\x20at\x20'+_0xa2629a;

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
},'init':function(_0x1acfc2,_0x551b58,_0x2b8d91){
this['parent'](_0x1acfc2,_0x551b58,_0x2b8d91);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x3d67a6=ig['system']['context'];
_0x3d67a6['save']();
this['centeredScale']?(_0x3d67a6['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x'])+this['_size']['x']/0x2,ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])+this['_size']['y']/0x2),_0x3d67a6['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](-this['_size']['x']/0x2,-this['_size']['y']/0x2)):(_0x3d67a6['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y'])),_0x3d67a6['scale'](this['_scale']['x'],this['_scale']['y']),null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0));
_0x3d67a6['restore']();

},'setScale':function(_0x41f678,_0x3315a9){
var _0x1fd80d=this['size']['x'],_0x115ec0=this['size']['y'];
this['scale']['x']=_0x41f678||this['scale']['x'];
this['scale']['y']=_0x3315a9||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x1fd80d-this['size']['x'])/0x2;
this['pos']['y']+=(_0x115ec0-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.io.storage-manager')['requires']('impact.game','plugins.io.io-manager')['defines'](function(){
ig['Game']['prototype']['name']='pop-the-virus';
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
var _0x11bbef=this['storage']['get'](this['storageName']);
if(null===_0x11bbef||'undefined'===typeof _0x11bbef)_0x11bbef=this['initData']();
for(var _0x5cf5d3 in _0x11bbef)this['sessionData'][_0x5cf5d3]=_0x11bbef[_0x5cf5d3];
this['storage']['set'](this['storageName'],_0x11bbef);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x205a42=this['storage']['get'](this['storageName']),_0x1714b1;
for(_0x1714b1 in _0x205a42)_0x205a42[_0x1714b1]=this['sessionData'][_0x1714b1];
this['storage']['set'](this['storageName'],_0x205a42);

};
ig['Game']['prototype']['load']=function(_0x5532f4){
return this['storage']['get'](this['storageName'])[_0x5532f4];

};
ig['Game']['prototype']['save']=function(_0x2f2c4d,_0x8117cd){
var _0x1e42e0=this['storage']['get'](this['storageName']);
_0x1e42e0[_0x2f2c4d]=_0x8117cd;
this['storage']['set'](this['storageName'],_0x1e42e0);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/background/background.png'),'splashDesktop':new ig['Image']('media/graphics/splash/desktop/cover.png'),'splashMobile':new ig['Image']('media/graphics/splash/mobile/cover.png'),'loadingFrameImage':new ig['Image']('media/graphics/splash/loading/loading_frame.png'),'loadingBarImage':new ig['Image']('media/graphics/splash/loading/loading_bar.png'),'loadingBarSize':{
'x':0x190,'y':0x26
},'init':function(_0x3b14ae,_0x4e7880){
this['parent'](_0x3b14ae,_0x4e7880);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x484aca){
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

}catch(_0x2a8ce6){
console['log'](_0x2a8ce6);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x484aca&&_0x484aca();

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
var _0x63d93f=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x4909f3=ig['responsive']['fillScale'];
w=this['loadingBarSize']['x'];
h=this['loadingBarSize']['y'];
x=0.5*ig['responsive']['width']-w/0x2;
y=0.65*ig['responsive']['height'];
ig['responsive']['drawScaledImage'](this['bg'],_0x63d93f['x'],_0x63d93f['y'],_0x4909f3,_0x4909f3,0.5,0.5);
ig['ua']['mobile']?this['splashMobile']['draw'](_0x63d93f['x']-0.5*this['splashMobile']['width'],_0x63d93f['y']-0.5*this['splashMobile']['height']):this['splashDesktop']['draw'](_0x63d93f['x']-0.5*this['splashDesktop']['width'],_0x63d93f['y']-0.5*this['splashDesktop']['height']);
this['loadingFrameImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x'],this['loadingBarSize']['y']);
this['loadingBarImage']['draw'](x,y,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4fa92f){
for(var _0x450978=0x0;
_0x450978<this['length'];
++_0x450978)if(this[_0x450978]===_0x4fa92f)return _0x450978;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0xe0e56b=[],_0xfcf946=0x0;
_0xfcf946<this['tweens']['length'];
_0xfcf946++)this['tweens'][_0xfcf946]['update'](),this['tweens'][_0xfcf946]['complete']||_0xe0e56b['push'](this['tweens'][_0xfcf946]);
this['tweens']=_0xe0e56b;

}
};
ig['Entity']['prototype']['tween']=function(_0x5223e8,_0x207794,_0x441e51){
_0x5223e8=new ig['Tween'](this,_0x5223e8,_0x207794,_0x441e51);
this['tweens']['push'](_0x5223e8);
return _0x5223e8;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x1cedeb=0x0;
_0x1cedeb<this['tweens']['length'];
_0x1cedeb++)this['tweens'][_0x1cedeb]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x33ec41=0x0;
_0x33ec41<this['tweens']['length'];
_0x33ec41++)this['tweens'][_0x33ec41]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x2443d3){
for(var _0x5ee198=0x0;
_0x5ee198<this['tweens']['length'];
_0x5ee198++)this['tweens'][_0x5ee198]['stop'](_0x2443d3);

};
ig['Tween']=function(_0x87b97d,_0x566293,_0x5cc840,_0x1b03c4){
var _0x1973c6={

},_0x1160dc={

},_0x2ab6b3={

},_0xd5fde7=0x0,_0x516d1d=!0x1,_0x22fc45=!0x1,_0xf3863d=!0x1;
this['duration']=_0x5cc840;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=this['onStart']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x1b03c4);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x29c2b){
_0xf3863d=_0x29c2b;

};
this['initEnd']=function(_0x31b545,_0x16b8b4,_0x1dd7b5){
if('object'!==typeof _0x16b8b4[_0x31b545])_0x1dd7b5[_0x31b545]=_0x16b8b4[_0x31b545];
else for(subprop in _0x16b8b4[_0x31b545])_0x1dd7b5[_0x31b545]||(_0x1dd7b5[_0x31b545]={

}),this['initEnd'](subprop,_0x16b8b4[_0x31b545],_0x1dd7b5[_0x31b545]);

};
this['initStart']=function(_0x35a498,_0x2f8964,_0x11a569,_0x1ef56b){
if('object'!==typeof _0x11a569[_0x35a498])'undefined'!==typeof _0x2f8964[_0x35a498]&&(_0x1ef56b[_0x35a498]=_0x11a569[_0x35a498]);
else for(subprop in _0x11a569[_0x35a498])_0x1ef56b[_0x35a498]||(_0x1ef56b[_0x35a498]={

}),'undefined'!==typeof _0x2f8964[_0x35a498]&&this['initStart'](subprop,_0x2f8964[_0x35a498],_0x11a569[_0x35a498],_0x1ef56b[_0x35a498]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0xd5fde7=0x0;
-0x1==_0x87b97d['tweens']['indexOf'](this)&&_0x87b97d['tweens']['push'](this);
_0x22fc45=!0x0;
_0x516d1d=new ig['Timer']();
for(var _0x3c0634 in _0x566293)this['initEnd'](_0x3c0634,_0x566293,_0x1160dc);
for(_0x3c0634 in _0x1160dc)this['initStart'](_0x3c0634,_0x1160dc,_0x87b97d,_0x1973c6),this['initDelta'](_0x3c0634,_0x2ab6b3,_0x87b97d,_0x1160dc);
if(this['onStart'])this['onStart']();

};
this['initDelta']=function(_0x2dc3f3,_0x15c7e0,_0x56ebd2,_0x26a12c){
if('object'!==typeof _0x26a12c[_0x2dc3f3])_0x15c7e0[_0x2dc3f3]=_0x26a12c[_0x2dc3f3]-_0x56ebd2[_0x2dc3f3];
else for(subprop in _0x26a12c[_0x2dc3f3])_0x15c7e0[_0x2dc3f3]||(_0x15c7e0[_0x2dc3f3]={

}),this['initDelta'](subprop,_0x15c7e0[_0x2dc3f3],_0x56ebd2[_0x2dc3f3],_0x26a12c[_0x2dc3f3]);

};
this['propUpdate']=function(_0x374098,_0x4dca99,_0x439120,_0x16a194,_0x11bc17){
if('object'!==typeof _0x439120[_0x374098])_0x4dca99[_0x374098]='undefined'!=typeof _0x439120[_0x374098]?_0x439120[_0x374098]+_0x16a194[_0x374098]*_0x11bc17:_0x4dca99[_0x374098];
else for(subprop in _0x439120[_0x374098])this['propUpdate'](subprop,_0x4dca99[_0x374098],_0x439120[_0x374098],_0x16a194[_0x374098],_0x11bc17);

};
this['propSet']=function(_0x47bcd1,_0x3a292c,_0x2bd6db){
if('object'!==typeof _0x3a292c[_0x47bcd1])_0x2bd6db[_0x47bcd1]=_0x3a292c[_0x47bcd1];
else for(subprop in _0x3a292c[_0x47bcd1])_0x2bd6db[_0x47bcd1]||(_0x2bd6db[_0x47bcd1]={

}),this['propSet'](subprop,_0x3a292c[_0x47bcd1],_0x2bd6db[_0x47bcd1]);

};
this['update']=function(){
if(!_0x22fc45)return!0x1;
if(this['delay']){
if(_0x516d1d['delta']()<this['delay'])return;
this['delay']=0x0;
_0x516d1d['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x1fb339=(_0x516d1d['delta']()+_0xd5fde7)/this['duration'],_0x1fb339=0x1<_0x1fb339?0x1:_0x1fb339,_0x2f2d92=this['easing'](_0x1fb339);
for(property in _0x2ab6b3)this['propUpdate'](property,_0x87b97d,_0x1973c6,_0x2ab6b3,_0x2f2d92);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x1fb339){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0xf3863d&&_0xf3863d['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x1973c6)this['propSet'](property,_0x1973c6,_0x87b97d);
_0xd5fde7=0x0;
_0x516d1d['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x1fb339={

};
_0x2f2d92={

};
ig['merge'](_0x1fb339,_0x1160dc);
ig['merge'](_0x2f2d92,_0x1973c6);
ig['merge'](_0x1973c6,_0x1fb339);
ig['merge'](_0x1160dc,_0x2f2d92);
for(property in _0x1160dc)this['initDelta'](property,_0x2ab6b3,_0x87b97d,_0x1160dc);
_0xd5fde7=0x0;
_0x516d1d['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x516d1d&&_0x516d1d['delta']&&(_0xd5fde7+=_0x516d1d['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x516d1d&&_0x516d1d['reset']&&_0x516d1d['reset']();

};
this['stop']=function(_0x5bd921){
_0x5bd921&&(this['loop']=this['complete']=this['paused']=!0x1,_0xd5fde7+=_0x5cc840,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x557eee){
return _0x557eee;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x4638b6){
return _0x4638b6*_0x4638b6;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x41623f){
return-_0x41623f*(_0x41623f-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x358caf){
return 0x1>(_0x358caf*=0x2)?0.5*_0x358caf*_0x358caf:-0.5*(--_0x358caf*(_0x358caf-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x31ab6e){
return _0x31ab6e*_0x31ab6e*_0x31ab6e;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x3ec334){
return--_0x3ec334*_0x3ec334*_0x3ec334+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3680a2){
return 0x1>(_0x3680a2*=0x2)?0.5*_0x3680a2*_0x3680a2*_0x3680a2:0.5*((_0x3680a2-=0x2)*_0x3680a2*_0x3680a2+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x43eb54){
return _0x43eb54*_0x43eb54*_0x43eb54*_0x43eb54;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x29ba4b){
return-(--_0x29ba4b*_0x29ba4b*_0x29ba4b*_0x29ba4b-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x10c747){
return 0x1>(_0x10c747*=0x2)?0.5*_0x10c747*_0x10c747*_0x10c747*_0x10c747:-0.5*((_0x10c747-=0x2)*_0x10c747*_0x10c747*_0x10c747-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x2e5b0d){
return _0x2e5b0d*_0x2e5b0d*_0x2e5b0d*_0x2e5b0d*_0x2e5b0d;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x1ab136){
return(_0x1ab136-=0x1)*_0x1ab136*_0x1ab136*_0x1ab136*_0x1ab136+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x579bfd){
return 0x1>(_0x579bfd*=0x2)?0.5*_0x579bfd*_0x579bfd*_0x579bfd*_0x579bfd*_0x579bfd:0.5*((_0x579bfd-=0x2)*_0x579bfd*_0x579bfd*_0x579bfd*_0x579bfd+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x5ecc76){
return-Math['cos'](_0x5ecc76*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x83b901){
return Math['sin'](_0x83b901*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x12b966){
return-0.5*(Math['cos'](Math['PI']*_0x12b966)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x3cd61d){
return 0x0==_0x3cd61d?0x0:Math['pow'](0x2,0xa*(_0x3cd61d-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4d503e){
return 0x1==_0x4d503e?0x1:-Math['pow'](0x2,-0xa*_0x4d503e)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x777499){
return 0x0==_0x777499?0x0:0x1==_0x777499?0x1:0x1>(_0x777499*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x777499-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x777499-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x3bf814){
return-(Math['sqrt'](0x1-_0x3bf814*_0x3bf814)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x5a919d){
return Math['sqrt'](0x1- --_0x5a919d*_0x5a919d);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x1435f9){
return 0x1>(_0x1435f9/=0.5)?-0.5*(Math['sqrt'](0x1-_0x1435f9*_0x1435f9)-0x1):0.5*(Math['sqrt'](0x1-(_0x1435f9-=0x2)*_0x1435f9)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x3e5e5f){
var _0x30874f,_0x12c0ee=0.1,_0x10d861=0.4;
if(0x0==_0x3e5e5f)return 0x0;
if(0x1==_0x3e5e5f)return 0x1;
_0x10d861||(_0x10d861=0.3);
!_0x12c0ee||0x1>_0x12c0ee?(_0x12c0ee=0x1,_0x30874f=_0x10d861/0x4):_0x30874f=_0x10d861/(0x2*Math['PI'])*Math['asin'](0x1/_0x12c0ee);
return-(_0x12c0ee*Math['pow'](0x2,0xa*(_0x3e5e5f-=0x1))*Math['sin'](0x2*(_0x3e5e5f-_0x30874f)*Math['PI']/_0x10d861));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x2a0e7a){
var _0x4cc7b5,_0x54beec=0.1,_0x51abef=0.4;
if(0x0==_0x2a0e7a)return 0x0;
if(0x1==_0x2a0e7a)return 0x1;
_0x51abef||(_0x51abef=0.3);
!_0x54beec||0x1>_0x54beec?(_0x54beec=0x1,_0x4cc7b5=_0x51abef/0x4):_0x4cc7b5=_0x51abef/(0x2*Math['PI'])*Math['asin'](0x1/_0x54beec);
return _0x54beec*Math['pow'](0x2,-0xa*_0x2a0e7a)*Math['sin'](0x2*(_0x2a0e7a-_0x4cc7b5)*Math['PI']/_0x51abef)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x4c46d9){
var _0x591c7d,_0x3b6018=0.1,_0x3feb03=0.4;
if(0x0==_0x4c46d9)return 0x0;
if(0x1==_0x4c46d9)return 0x1;
_0x3feb03||(_0x3feb03=0.3);
!_0x3b6018||0x1>_0x3b6018?(_0x3b6018=0x1,_0x591c7d=_0x3feb03/0x4):_0x591c7d=_0x3feb03/(0x2*Math['PI'])*Math['asin'](0x1/_0x3b6018);
return 0x1>(_0x4c46d9*=0x2)?-0.5*_0x3b6018*Math['pow'](0x2,0xa*(_0x4c46d9-=0x1))*Math['sin'](0x2*(_0x4c46d9-_0x591c7d)*Math['PI']/_0x3feb03):0.5*_0x3b6018*Math['pow'](0x2,-0xa*(_0x4c46d9-=0x1))*Math['sin'](0x2*(_0x4c46d9-_0x591c7d)*Math['PI']/_0x3feb03)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0x48ff82){
return _0x48ff82*_0x48ff82*(2.70158*_0x48ff82-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x54c538){
return(_0x54c538-=0x1)*_0x54c538*(2.70158*_0x54c538+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x4d26b6){
return 0x1>(_0x4d26b6*=0x2)?0.5*_0x4d26b6*_0x4d26b6*(3.5949095*_0x4d26b6-2.5949095):0.5*((_0x4d26b6-=0x2)*_0x4d26b6*(3.5949095*_0x4d26b6+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x2205f6){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x2205f6);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x4004f5){
return(_0x4004f5/=0x1)<0x1/2.75?7.5625*_0x4004f5*_0x4004f5:_0x4004f5<0x2/2.75?7.5625*(_0x4004f5-=1.5/2.75)*_0x4004f5+0.75:_0x4004f5<2.5/2.75?7.5625*(_0x4004f5-=2.25/2.75)*_0x4004f5+0.9375:7.5625*(_0x4004f5-=2.625/2.75)*_0x4004f5+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0xfcdcaf){
return 0.5>_0xfcdcaf?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0xfcdcaf):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0xfcdcaf-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x59994e,_0x118e49){
var _0x277f11=_0x59994e['length']-0x1,_0xe37dc9=_0x277f11*_0x118e49,_0x8cacc4=Math['floor'](_0xe37dc9),_0x3c4057=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x118e49?_0x3c4057(_0x59994e[0x0],_0x59994e[0x1],_0xe37dc9):0x1<_0x118e49?_0x3c4057(_0x59994e[_0x277f11],_0x59994e[_0x277f11-0x1],_0x277f11-_0xe37dc9):_0x3c4057(_0x59994e[_0x8cacc4],_0x59994e[_0x8cacc4+0x1>_0x277f11?_0x277f11:_0x8cacc4+0x1],_0xe37dc9-_0x8cacc4);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x755436){
this['standing']=!0x1;
_0x755436['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x755436['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x755436['collision']['slope']){
var _0x439e51=_0x755436['collision']['slope'];
if(0x0<this['bounciness']){
var _0x14f9b8=this['vel']['x']*_0x439e51['nx']+this['vel']['y']*_0x439e51['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x439e51['nx']*_0x14f9b8)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x439e51['ny']*_0x14f9b8)*this['bounciness'];

}else _0x14f9b8=(this['vel']['x']*_0x439e51['x']+this['vel']['y']*_0x439e51['y'])/(_0x439e51['x']*_0x439e51['x']+_0x439e51['y']*_0x439e51['y']),this['vel']['x']=_0x439e51['x']*_0x14f9b8,this['vel']['y']=_0x439e51['y']*_0x14f9b8,_0x439e51=Math['atan2'](_0x439e51['x'],_0x439e51['y']),_0x439e51>this['slopeStanding']['min']&&_0x439e51<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x755436['pos']['x'];
this['pos']['y']=_0x755436['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x4424a8){
for(var _0x235fd7=0x0;
_0x235fd7<this['length'];
++_0x235fd7)if(this[_0x235fd7]===_0x4424a8)return _0x235fd7;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0xce892){
this['_tweens']['push'](_0xce892);

},'remove':function(_0x37a70c){
_0x37a70c=this['_tweens']['indexOf'](_0x37a70c);
-0x1!==_0x37a70c&&this['_tweens']['splice'](_0x37a70c,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x3507b8=0x0,_0xd08e67=null;
_0x3507b8<this['_tweens']['length'];
)_0xd08e67=this['_tweens'][_0x3507b8],_0xd08e67['_isPlaying']&&(this['_systemPausedTweens']['push'](_0xd08e67),_0xd08e67['pause']()),_0x3507b8++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x3a22a2=0x0;
_0x3a22a2<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x3a22a2]['resume'](),_0x3a22a2++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0xa81511,_0x24b9ac){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x4e49bc=0x0;
for(_0xa81511=void 0x0!==_0xa81511?_0xa81511:ig['game']['tweens']['now']();
_0x4e49bc<this['_tweens']['length'];
)this['_tweens'][_0x4e49bc]['update'](_0xa81511)||_0x24b9ac?_0x4e49bc++:this['_tweens']['splice'](_0x4e49bc,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x4f2311){
this['_object']=_0x4f2311;

},'to':function(_0x1af85a,_0x4625c8){
this['_valuesEnd']=_0x1af85a;
void 0x0!==_0x4625c8&&(this['_duration']=_0x4625c8);
return this;

},'start':function(_0x2306fe){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x2306fe?_0x2306fe:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x1945a9 in this['_valuesEnd']){
if(this['_valuesEnd'][_0x1945a9]instanceof Array){
if(0x0===this['_valuesEnd'][_0x1945a9]['length'])continue;
this['_valuesEnd'][_0x1945a9]=[this['_object'][_0x1945a9]]['concat'](this['_valuesEnd'][_0x1945a9]);

}void 0x0!==this['_object'][_0x1945a9]&&(this['_valuesStart'][_0x1945a9]=this['_object'][_0x1945a9],!0x1===this['_valuesStart'][_0x1945a9]instanceof Array&&(this['_valuesStart'][_0x1945a9]*=0x1),this['_valuesStartRepeat'][_0x1945a9]=this['_valuesStart'][_0x1945a9]||0x0);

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
var _0x4b09f5=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0x4b09f5;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x20e5b0=0x0,_0x3c6ef5=this['_chainedTweens']['length'];
_0x20e5b0<_0x3c6ef5;
_0x20e5b0++)this['_chainedTweens'][_0x20e5b0]['stop']();

},'delay':function(_0x1541d6){
this['_delayTime']=_0x1541d6;
return this;

},'repeat':function(_0x1a6fd2){
this['_repeat']=_0x1a6fd2;
return this;

},'repeatDelay':function(_0x185ea9){
this['_repeatDelayTime']=_0x185ea9;
return this;

},'yoyo':function(_0x26a4a3){
this['_yoyo']=_0x26a4a3;
return this;

},'easing':function(_0x194b3e){
this['_easingFunction']=_0x194b3e;
return this;

},'interpolation':function(_0x431cd0){
this['_interpolationFunction']=_0x431cd0;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x368d79){
this['_onStartCallback']=_0x368d79;
return this;

},'onUpdate':function(_0xeffab1){
this['_onUpdateCallback']=_0xeffab1;
return this;

},'onComplete':function(_0x197e79){
this['_onCompleteCallback']=_0x197e79;
return this;

},'onStop':function(_0x3e27af){
this['_onStopCallback']=_0x3e27af;
return this;

},'onPause':function(_0x154771){
this['_onPauseCallback']=_0x154771;
return this;

},'onResume':function(_0x314648){
this['_onResumeCallback']=_0x314648;
return this;

},'update':function(_0x333740){
var _0x56959c,_0x2b067e,_0x14c489;
if(_0x333740<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x2b067e=(_0x333740-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x2b067e=0x1<_0x2b067e?0x1:_0x2b067e;
_0x14c489=this['_easingFunction'](_0x2b067e);
for(_0x56959c in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x56959c]){
var _0x50430d=this['_valuesStart'][_0x56959c]||0x0,_0x5ac488=this['_valuesEnd'][_0x56959c];
_0x5ac488 instanceof Array?this['_object'][_0x56959c]=this['_interpolationFunction'](_0x5ac488,_0x14c489):('string'===typeof _0x5ac488&&(_0x5ac488='+'===_0x5ac488['charAt'](0x0)||'-'===_0x5ac488['charAt'](0x0)?_0x50430d+parseFloat(_0x5ac488):parseFloat(_0x5ac488)),'number'===typeof _0x5ac488&&(this['_object'][_0x56959c]=_0x50430d+(_0x5ac488-_0x50430d)*_0x14c489));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x14c489);
if(0x1===_0x2b067e)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x56959c in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x56959c]&&(this['_valuesStartRepeat'][_0x56959c]=_valuesStartRepeat[_0x56959c]+parseFloat(_valuesEnd[_0x56959c])),this['_yoyo']&&(_0x2b067e=this['_valuesStartRepeat'][_0x56959c],this['_valuesStartRepeat'][_0x56959c]=this['_valuesEnd'][_0x56959c],this['_valuesEnd'][_0x56959c]=_0x2b067e),this['_valuesStart'][_0x56959c]=this['_valuesStartRepeat'][_0x56959c];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x333740+this['_repeatDelayTime']:_0x333740+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x333740=0x0;
for(_0x56959c=this['_chainedTweens']['length'];
_0x333740<_0x56959c;
_0x333740++)this['_chainedTweens'][_0x333740]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x42cd89=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x458d10,_0xe7c27c){
var _0x59c59e=_0x458d10['length']-0x1,_0x2ec7e3=_0x59c59e*_0xe7c27c,_0x253fac=Math['floor'](_0x2ec7e3),_0xba4436=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0xe7c27c?_0xba4436(_0x458d10[0x0],_0x458d10[0x1],_0x2ec7e3):0x1<_0xe7c27c?_0xba4436(_0x458d10[_0x59c59e],_0x458d10[_0x59c59e-0x1],_0x59c59e-_0x2ec7e3):_0xba4436(_0x458d10[_0x253fac],_0x458d10[_0x253fac+0x1>_0x59c59e?_0x59c59e:_0x253fac+0x1],_0x2ec7e3-_0x253fac);

},'Bezier':function(_0x40c86e,_0x3449be){
for(var _0x996a9e=0x0,_0x13b315=_0x40c86e['length']-0x1,_0xdbc524=Math['pow'],_0x42f19c=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x185343=0x0;
_0x185343<=_0x13b315;
_0x185343++)_0x996a9e+=_0xdbc524(0x1-_0x3449be,_0x13b315-_0x185343)*_0xdbc524(_0x3449be,_0x185343)*_0x40c86e[_0x185343]*_0x42f19c(_0x13b315,_0x185343);
return _0x996a9e;

},'CatmullRom':function(_0xb63592,_0x1210d3){
var _0x397a6d=_0xb63592['length']-0x1,_0x33668d=_0x397a6d*_0x1210d3,_0x125bb1=Math['floor'](_0x33668d),_0x3e33f7=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0xb63592[0x0]===_0xb63592[_0x397a6d]?(0x0>_0x1210d3&&(_0x125bb1=Math['floor'](_0x33668d=_0x397a6d*(0x1+_0x1210d3))),_0x3e33f7(_0xb63592[(_0x125bb1-0x1+_0x397a6d)%_0x397a6d],_0xb63592[_0x125bb1],_0xb63592[(_0x125bb1+0x1)%_0x397a6d],_0xb63592[(_0x125bb1+0x2)%_0x397a6d],_0x33668d-_0x125bb1)):0x0>_0x1210d3?_0xb63592[0x0]-(_0x3e33f7(_0xb63592[0x0],_0xb63592[0x0],_0xb63592[0x1],_0xb63592[0x1],-_0x33668d)-_0xb63592[0x0]):0x1<_0x1210d3?_0xb63592[_0x397a6d]-(_0x3e33f7(_0xb63592[_0x397a6d],_0xb63592[_0x397a6d],_0xb63592[_0x397a6d-0x1],_0xb63592[_0x397a6d-0x1],_0x33668d-_0x397a6d)-_0xb63592[_0x397a6d]):_0x3e33f7(_0xb63592[_0x125bb1?_0x125bb1-0x1:0x0],_0xb63592[_0x125bb1],_0xb63592[_0x397a6d<_0x125bb1+0x1?_0x397a6d:_0x125bb1+0x1],_0xb63592[_0x397a6d<_0x125bb1+0x2?_0x397a6d:_0x125bb1+0x2],_0x33668d-_0x125bb1);

},'Utils':{
'Linear':function(_0x18a1f8,_0x151c97,_0x5ee536){
return(_0x151c97-_0x18a1f8)*_0x5ee536+_0x18a1f8;

},'Bernstein':function(_0xa9a58c,_0x3f0f0a){
var _0x3539a0=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x3539a0(_0xa9a58c)/_0x3539a0(_0x3f0f0a)/_0x3539a0(_0xa9a58c-_0x3f0f0a);

},'Factorial':function(_0x5a707f){
var _0x503881=0x1;
if(_0x42cd89[_0x5a707f])return _0x42cd89[_0x5a707f];
for(var _0x3aa52b=_0x5a707f;
0x1<_0x3aa52b;
_0x3aa52b--)_0x503881*=_0x3aa52b;
return _0x42cd89[_0x5a707f]=_0x503881;

},'CatmullRom':function(_0xf5bf06,_0x3d3775,_0x3276cb,_0x8d45e0,_0x39a8d2){
_0xf5bf06=0.5*(_0x3276cb-_0xf5bf06);
_0x8d45e0=0.5*(_0x8d45e0-_0x3d3775);
var _0x177943=_0x39a8d2*_0x39a8d2;
return(0x2*_0x3d3775-0x2*_0x3276cb+_0xf5bf06+_0x8d45e0)*_0x39a8d2*_0x177943+(-0x3*_0x3d3775+0x3*_0x3276cb-0x2*_0xf5bf06-_0x8d45e0)*_0x177943+_0xf5bf06*_0x39a8d2+_0x3d3775;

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

}var _0x300619=getQueryVariable('webview');
if(_0x300619)switch(_0x300619){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0x300619=getQueryVariable('debug'))switch(_0x300619){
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
'init':function(_0x3577fe,_0x18d6e9){
this['game']=_0x3577fe;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x18d6e9);

},'loadLevel':function(_0x550f7a){
for(var _0x32102f in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x1102d1=ig['domHandler']['getElementById']('#'+_0x32102f);
ig['domHandler']['hide'](_0x1102d1);

}this['currentLevel']=_0x550f7a;
this['game']['loadLevel'](this['levels'][_0x550f7a]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x5e6744){
this['currentLevel']=_0x5e6744;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x5e6744]);
return!0x0;

},'append':function(_0x408506){
newLevels=[];
return'object'===typeof _0x408506?(_0x408506['constructor']===[]['constructor']?newLevels=_0x408506:newLevels[0x0]=_0x408506,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x535d31){
var _0x319d41=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x535d31&&(_0x319d41=i);
return 0x0<=_0x319d41?this['loadLevel'](_0x319d41):!0x1;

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

},'isSet':function(_0x5e13df){
return null!==this['get'](_0x5e13df);

},'initUnset':function(_0x53d74c,_0x10b608){
null===this['get'](_0x53d74c)&&this['set'](_0x53d74c,_0x10b608);

},'get':function(_0x92e849){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x92e849));

}catch(_0x9da23f){
return window['localStorage']['getItem'](_0x92e849);

}
},'getInt':function(_0x7450f8){
return~~this['get'](_0x7450f8);

},'getFloat':function(_0x49efd4){
return parseFloat(this['get'](_0x49efd4));

},'getBool':function(_0x36e3bf){
return!!this['get'](_0x36e3bf);

},'key':function(_0xab7346){
return this['isCapable']()?window['localStorage']['key'](_0xab7346):null;

},'set':function(_0x4e30aa,_0x10821d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x4e30aa,JSON['stringify'](_0x10821d));

}catch(_0x5967a9){
console['log'](_0x5967a9);

}
},'setHighest':function(_0x16d499,_0x296bb2){
_0x296bb2>this['getFloat'](_0x16d499)&&this['set'](_0x16d499,_0x296bb2);

},'remove':function(_0x5193e2){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x5193e2);

},'clear':function(){
if(!this['isCapable']())return null;
window['localStorage']['clear']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x11e875,_0x232536,_0x513d61){
switch(_0x513d61){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x11e875,_0x232536);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x11e875,_0x232536);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x11e875,_0x232536);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x11e875,_0x232536);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x11e875,_0x232536);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x11e875,_0x232536);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x11e875,_0x232536);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x11e875,_0x232536);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x11e875,_0x232536);
default:return this['toAnchorDefault'](_0x11e875,_0x232536);

}
},'toAnchorDefault':function(_0x3a394c,_0x5804ed){
return{
'x':_0x3a394c+(this['width']-this['originalWidth'])/0x2,'y':_0x5804ed+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x5c9e5e,_0x5cd0b0){
return{
'x':_0x5c9e5e+this['halfWidth'],'y':_0x5cd0b0+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x497940,_0x3df6dd){
return{
'x':_0x497940,'y':_0x3df6dd+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x3c4e43,_0x4b9a38){
return{
'x':_0x3c4e43+this['halfWidth'],'y':_0x4b9a38
};

},'toAnchorRightMiddle':function(_0x6d19d3,_0x8a0215){
return{
'x':_0x6d19d3+this['width'],'y':_0x8a0215+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x20b35d,_0x4bf196){
return{
'x':_0x20b35d+this['halfWidth'],'y':_0x4bf196+this['height']
};

},'toAnchorTopLeft':function(_0xfbafd5,_0x1d4341){
return{
'x':_0xfbafd5,'y':_0x1d4341
};

},'toAnchorBottomLeft':function(_0x3fa5fa,_0x12a6bd){
return{
'x':_0x3fa5fa,'y':_0x12a6bd+this['height']
};

},'toAnchorTopRight':function(_0x330c07,_0x22497d){
return{
'x':_0x330c07+this['width'],'y':_0x22497d
};

},'toAnchorBottomRight':function(_0x3e3c80,_0x217e90){
return{
'x':_0x3e3c80+this['width'],'y':_0x217e90+this['height']
};

},'drawScaledImage':function(_0x34115d,_0x18e062,_0x4a4565,_0x5f40ef,_0x4bcf6e,_0x15c9d1,_0x19015c){
_0x15c9d1||(_0x15c9d1=0x0);
_0x19015c||(_0x19015c=0x0);
var _0xb34c86=ig['system']['context'];
_0xb34c86['save']();
_0xb34c86['translate'](_0x18e062,_0x4a4565);
(0x1!=_0x5f40ef||0x1!=_0x4bcf6e)&&_0xb34c86['scale'](_0x5f40ef,_0x4bcf6e);
_0x34115d['draw'](-_0x34115d['width']*_0x15c9d1,-_0x34115d['height']*_0x19015c);
_0xb34c86['restore']();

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
var _0x3a4183=window['innerWidth'],_0x24cce7=window['innerHeight'],_0x5860d7=_0x3a4183/_0x24cce7,_0xe24172=this['originalResolution']['x']/this['originalResolution']['y'],_0x6e8801=0x0,_0x360a95=0x0;
this['windowSize']=new Vector2(_0x3a4183,_0x24cce7);
_0x5860d7<_0xe24172?(_0x6e8801=this['originalResolution']['x'],_0x360a95=_0x6e8801/_0x5860d7,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x360a95/this['originalResolution']['y']):(_0x360a95=this['originalResolution']['y'],_0x6e8801=_0x360a95*_0x5860d7,ig['responsive']['scaleX']=_0x6e8801/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x3a4183/_0x6e8801,_0x24cce7/_0x360a95);
this['desktop']['actualResolution']=new Vector2(_0x6e8801,_0x360a95);
this['mobile']['actualResolution']=new Vector2(_0x6e8801,_0x360a95);
this['desktop']['actualSize']=new Vector2(_0x3a4183,_0x24cce7);
this['mobile']['actualSize']=new Vector2(_0x3a4183,_0x24cce7);
ig['responsive']['width']=_0x6e8801;
ig['responsive']['height']=_0x360a95;
ig['responsive']['halfWidth']=_0x6e8801/0x2;
ig['responsive']['halfHeight']=_0x360a95/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x17246=0x0;
_0x17246<this['coreDivsToResize']['length'];
_0x17246++){
var _0x3c0b4b=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x17246]),_0x1082e9=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x4594e5=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x1082e9&&(_0x1082e9=0x0);
0x0>_0x4594e5&&(_0x4594e5=0x0);
ig['domHandler']['resizeOffset'](_0x3c0b4b,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x1082e9,_0x4594e5);

}for(var _0x2bad86 in this['adsToResize'])_0x17246=ig['domHandler']['getElementById']('#'+_0x2bad86),_0x3c0b4b=ig['domHandler']['getElementById']('#'+_0x2bad86+'-Box'),_0x1082e9=(window['innerWidth']-this['adsToResize'][_0x2bad86]['box-width'])/0x2+'px',_0x4594e5=(window['innerHeight']-this['adsToResize'][_0x2bad86]['box-height'])/0x2+'px',_0x17246&&ig['domHandler']['css'](_0x17246,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x3c0b4b&&ig['domHandler']['css'](_0x3c0b4b,{
'left':_0x1082e9,'top':_0x4594e5
});
_0x17246=ig['domHandler']['getElementById']('#canvas');
_0x3c0b4b=ig['domHandler']['getOffsets'](_0x17246);
_0x17246=_0x3c0b4b['left'];
_0x3c0b4b=_0x3c0b4b['top'];
_0x1082e9=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x2bad86 in this['dynamicClickableEntityDivs'])_0x4594e5=ig['domHandler']['getElementById']('#'+_0x2bad86),ig['domHandler']['css'](_0x4594e5,{
'float':'left','position':'absolute','left':Math['floor'](_0x17246+this['dynamicClickableEntityDivs'][_0x2bad86]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x3c0b4b+this['dynamicClickableEntityDivs'][_0x2bad86]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x2bad86]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x2bad86]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x2bad86]['font-size']&&ig['domHandler']['css'](_0x4594e5,{
'font-size':this['dynamicClickableEntityDivs'][_0x2bad86]['font-size']*_0x1082e9+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig&&ig['game']&&(ig['game']['update'](),ig['game']['draw']());

}
});
ig['Entity']['inject']({
'init':function(_0x317a84,_0x280da8,_0xccb6e5){
this['parent'](_0x317a84,_0x280da8,_0xccb6e5);
this['anchorType']='none';
this['anchoredPositionX']=_0x317a84;
this['anchoredPositionY']=_0x280da8;

},'setAnchoredPosition':function(_0x46b7b3,_0xc888f4,_0x4ca7a1){
_0x4ca7a1||(_0x4ca7a1='default');
this['anchorType']=_0x4ca7a1;
this['anchoredPositionX']=_0x46b7b3;
this['anchoredPositionY']=_0xc888f4;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x972f32=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x972f32['x'];
this['pos']['y']=_0x972f32['y'];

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
ig['soundHandler']['unlockAudio']();

},'requestFullscreen':function(){
var _0x2842fa=document['documentElement'];
_0x2842fa['requestFullscreen']?_0x2842fa['requestFullscreen']():_0x2842fa['webkitRequestFullscreen']?_0x2842fa['webkitRequestFullscreen']():_0x2842fa['mozRequestFullScreen']?_0x2842fa['mozRequestFullScreen']():_0x2842fa['msRequestFullscreen']?_0x2842fa['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x24f25d){
var _0x51536c=ig['Fullscreen']['divs'],_0x1a6a0d;
for(_0x1a6a0d in _0x51536c)_0x51536c=ig['domHandler']['getElementById']('#'+_0x1a6a0d),ig['domHandler']['hide'](_0x51536c);
return this['parent'](_0x24f25d);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x48ccd5=ig['Fullscreen']['divs'],_0xf96dd3;
for(_0xf96dd3 in _0x48ccd5){
var _0x2d709a=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x3adcf9=ig['domHandler']['getElementById']('#'+_0xf96dd3),_0x10c1b5=_0x48ccd5[_0xf96dd3]['entity_pos_x'],_0x1650b1=_0x48ccd5[_0xf96dd3]['entity_pos_y'],_0x1d887b=_0x48ccd5[_0xf96dd3]['width'],_0x4b2c80=_0x48ccd5[_0xf96dd3]['height'],_0x581795=ig['domHandler']['getElementById']('#canvas'),_0x581795=ig['domHandler']['getOffsets'](_0x581795);
ig['domHandler']['css'](_0x3adcf9,{
'float':'left','position':'absolute','left':Math['floor'](_0x581795['left']+_0x10c1b5*_0x2d709a)+'px','top':Math['floor'](_0x581795['top']+_0x1650b1*_0x2d709a)+'px','width':Math['floor'](_0x1d887b*_0x2d709a)+'px','height':Math['floor'](_0x4b2c80*_0x2d709a)+'px','z-index':0x3
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2aa68a,_0x1ace68,_0x2e48b6){
this['parent'](_0x2aa68a,_0x1ace68,_0x2e48b6);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x470596=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x470596&&ig['domHandler']['show'](_0x470596);

},'hide':function(){
var _0x402334=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x402334&&ig['domHandler']['hide'](_0x402334);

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
var _0x44fb14=ig['domHandler']['getElementById']('#'+this['identifier']);
_0x44fb14?(ig['domHandler']['show'](_0x44fb14),ig['domHandler']['attr'](_0x44fb14,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x3278d7,_0x114b73){
_0x3278d7=this['pos']['x'];
_0x114b73=this['pos']['y'];
this['isReady']&&!(this['prevPos']['x']===_0x3278d7&&this['prevPos']['y']===_0x114b73)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x3278d7,this['prevPos']['y']=_0x114b73);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0x5b3d0e=this['identifier'],_0x43be91=this['invisImagePath'],_0x61d54a=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x61d54a,'id',_0x5b3d0e);
ig['domHandler']['attr'](_0x61d54a,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x26e70f=ig['domHandler']['create']('a'),_0x1e4dd5=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x1e4dd5,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x1e4dd5,'src',_0x43be91);
_0x43be91=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0xf1357d=ig['domHandler']['getElementById']('#canvas'),_0x5a9917=ig['domHandler']['getOffsets'](_0xf1357d),_0xf1357d=_0x5a9917['left'],_0x5a9917=_0x5a9917['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag'])var _0xf1357d=Math['floor'](_0xf1357d+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x5a9917=Math['floor'](_0x5a9917+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x55e366=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x43be91=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';
else _0xf1357d=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5a9917=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x55e366=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x43be91=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0xf1357d=ig['domHandler']['getElementById']('#canvas'),_0x5a9917=ig['domHandler']['getOffsets'](_0xf1357d),_0xf1357d=_0x5a9917['left'],_0x5a9917=_0x5a9917['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0xf1357d=Math['floor'](_0xf1357d+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x5a9917=Math['floor'](_0x5a9917+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x55e366=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x43be91=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0xf1357d=Math['floor'](_0xf1357d+this['pos']['x']*_0x43be91)+'px',_0x5a9917=Math['floor'](_0x5a9917+this['pos']['y']*_0x43be91)+'px',_0x55e366=Math['floor'](this['size']['x']*_0x43be91)+'px',_0x43be91=Math['floor'](this['size']['y']*_0x43be91)+'px');
ig['domHandler']['css'](_0x61d54a,{
'float':'left','position':'absolute','left':_0xf1357d,'top':_0x5a9917,'width':_0x55e366,'height':_0x43be91,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x61d54a,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x26e70f,_0x1e4dd5);
ig['domHandler']['appendChild'](_0x61d54a,_0x26e70f);
ig['domHandler']['appendToBody'](_0x61d54a);
ig['Fullscreen']['divs'][_0x5b3d0e]={

};
ig['Fullscreen']['divs'][_0x5b3d0e]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0x5b3d0e]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0x5b3d0e]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0x5b3d0e]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.multitouch')['requires']('impact.game','impact.input')['defines'](function(){
var _0x1a573a=function(_0x23d38a,_0x489df8,_0x4fec8a,_0x28e766){
this['x']=_0x23d38a;
this['y']=_0x489df8;
this['id']=_0x4fec8a;
this['state']=_0x28e766;

};
ig['Input']['inject']({
'touches':{

},'delayedTouchUp':[],'fingerCount':[],'initMouse':function(){
if(!this['isUsingMouse'])if(this['isUsingMouse']=!0x0,'undefined'!=typeof ios&&ios)this['_touchInput']=new native['TouchInput'](),this['_touchInput']['touchStart'](this['multitouchstart']['bind'](this)),this['_touchInput']['touchEnd'](this['multitouchend']['bind'](this)),this['_touchInput']['touchMove'](this['multitouchmove']['bind'](this));
else{
var _0x45835a=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x45835a,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x45835a,!0x1);
ig['system']['canvas']['addEventListener']('contextmenu',this['contextmenu']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousedown',this['keydown']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mouseup',this['keyup']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('mousemove',this['mousemove']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchstart',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchmove',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchend',this['touchEvent']['bind'](this),!0x1);
ig['system']['canvas']['addEventListener']('touchcancel',this['touchEvent']['bind'](this),!0x1);

}
},'keydown':function(_0x52b00f){
this['parent'](_0x52b00f);
'mousedown'==_0x52b00f['type']&&!this['touches']['mouse']&&(this['touches']['mouse']=new _0x1a573a(this['mouse']['x'],this['mouse']['y'],'mouse','down'));

},'keyup':function(_0x2630d3){
this['parent'](_0x2630d3);
if('mouseup'==_0x2630d3['type']&&!this['actions'][this['bindings'][0x2==_0x2630d3['button']?ig['KEY']['MOUSE1']:ig['KEY']['MOUSE2']]]&&this['touches']['mouse'])this['touches']['mouse']['state']='up',this['touches']['mouse']['x']=this['mouse']['x'],this['touches']['mouse']['y']=this['mouse']['y'],this['delayedTouchUp']['push']('mouse');

},'mousemove':function(_0x1861b3){
this['parent'](_0x1861b3);
this['state']('click')&&this['touches']['mouse']&&(this['touches']['mouse']['x']=this['mouse']['x'],this['touches']['mouse']['y']=this['mouse']['y']);

},'clearPressed':function(){
this['parent']();
this['ent']=ig['game']['entities'];
for(var _0x5f283e=this['delayedTouchUp']['length'];
_0x5f283e--;
)delete this['touches'][ig['input']['delayedTouchUp'][_0x5f283e]];
this['delayedTouchUp']=[];
this['multitouchState']();

},'touchedEntity':function(){
for(var _0xdfcec1=0x0;
_0xdfcec1<this['ent']['length'];
_0xdfcec1++)for(var _0x130e71 in this['touches']){
var _0x1e3765=this['touches'][_0x130e71]['x'],_0x57935a=this['touches'][_0x130e71]['y'];
if(_0x1e3765>this['ent'][_0xdfcec1]['pos']['x']&&_0x1e3765<this['ent'][_0xdfcec1]['pos']['x']+this['ent'][_0xdfcec1]['size']['x']&&_0x57935a>this['ent'][_0xdfcec1]['pos']['y']&&_0x57935a<this['ent'][_0xdfcec1]['pos']['y']+this['ent'][_0xdfcec1]['size']['y'])return this['ent'][_0xdfcec1]['clickedFinger']=this['touches'][_0x130e71],this['ent'][_0xdfcec1]['statedFinger']=this['touches'][_0x130e71],this['ent'][_0xdfcec1];
this['ent'][_0xdfcec1]['statedFinger']==this['touches'][_0x130e71]&&(this['ent'][_0xdfcec1]['clickedFinger']=null,this['ent'][_0xdfcec1]['statedFinger']=null,this['ent'][_0xdfcec1]['isClicked']=!0x1);

}
},'touchEvent':function(_0x58d7f3){
_0x58d7f3['stopPropagation']();
_0x58d7f3['preventDefault']();
var _0x447c25=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x3a49fa=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x447c25=ig['system']['scale']*(_0x447c25/ ig['system']['realWidth']),_0x3a49fa=ig['system']['scale']*(_0x3a49fa/ ig['system']['realHeight']),_0x5c0735={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x5c0735=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x2fc22e=_0x58d7f3['changedTouches']['length'];
_0x2fc22e--;
){
var _0x1d9a4a=_0x58d7f3['changedTouches'][_0x2fc22e];
this['multi'+_0x58d7f3['type']]((_0x1d9a4a['clientX']-_0x5c0735['left'])/_0x447c25,(_0x1d9a4a['clientY']-_0x5c0735['top'])/_0x3a49fa,_0x1d9a4a['identifier']);

}
},'multitouchState':function(){
for(var _0x3feea0=0x0;
_0x3feea0<this['ent']['length'];
_0x3feea0++){
for(var _0x149c87 in this['touches']){
var _0x48d068=this['touches'][_0x149c87]['x'],_0x14e600=this['touches'][_0x149c87]['y'];
_0x48d068>this['ent'][_0x3feea0]['pos']['x']&&_0x48d068<this['ent'][_0x3feea0]['pos']['x']+this['ent'][_0x3feea0]['size']['x']&&_0x14e600>this['ent'][_0x3feea0]['pos']['y']&&_0x14e600<this['ent'][_0x3feea0]['pos']['y']+this['ent'][_0x3feea0]['size']['y']?(this['ent'][_0x3feea0]['clickedFinger']=this['touches'][_0x149c87],this['ent'][_0x3feea0]['statedFinger']=this['touches'][_0x149c87],'function'==typeof this['ent'][_0x3feea0]['clicking']&&this['ent'][_0x3feea0]['clicking']()):this['ent'][_0x3feea0]['statedFinger']==this['touches'][_0x149c87]&&(this['ent'][_0x3feea0]['clickedFinger']=null,this['ent'][_0x3feea0]['statedFinger']=null,this['ent'][_0x3feea0]['isClicked']=!0x1);

}this['fingerCount']['length']||(null!=this['ent'][_0x3feea0]['clickedFinger']&&(this['ent'][_0x3feea0]['clickedFinger']=null),null!=this['ent'][_0x3feea0]['statedFinger']&&(this['ent'][_0x3feea0]['statedFinger']=null),this['ent'][_0x3feea0]['isClicked']=!0x1);

}
},'multitouchstart':function(_0x989426,_0x1069a8,_0x1d17ef){
var _0x5b3917=this['bindings'][ig['KEY']['MOUSE1']];
_0x5b3917&&(this['actions'][_0x5b3917]=!0x0,this['presses'][_0x5b3917]=!0x0);
this['touches'][_0x1d17ef]=new _0x1a573a(_0x989426+ig['game']['screen']['x'],_0x1069a8+ig['game']['screen']['y'],_0x1d17ef,'down');
this['fingerCount']['push'](_0x1d17ef);
this['touches'][_0x1d17ef]['pressed']=!0x0;
for(_0x989426=0x0;
_0x989426<this['ent']['length'];
_0x989426++)for(var _0x5d5a6a in this['touches'])if(_0x1069a8=this['touches'][_0x5d5a6a]['x'],_0x1d17ef=this['touches'][_0x5d5a6a]['y'],_0x1069a8>this['ent'][_0x989426]['pos']['x']&&_0x1069a8<this['ent'][_0x989426]['pos']['x']+this['ent'][_0x989426]['size']['x']&&(_0x1d17ef>this['ent'][_0x989426]['pos']['y']&&_0x1d17ef<this['ent'][_0x989426]['pos']['y']+this['ent'][_0x989426]['size']['y'])&&(this['ent'][_0x989426]['clickedFinger']=this['touches'][_0x5d5a6a],'function'==typeof this['ent'][_0x989426]['clicked'])){
this['ent'][_0x989426]['clicked']();
break;

}
},'multitouchmove':function(_0xbaa225,_0xe7d6ac,_0xee1fa3){
this['touches'][_0xee1fa3]&&(this['touches'][_0xee1fa3]['x']=_0xbaa225+ig['game']['screen']['x'],this['touches'][_0xee1fa3]['y']=_0xe7d6ac+ig['game']['screen']['y']);

},'multitouchend':function(_0x3f36d4,_0x1dd9ab,_0x2afcd8){
this['touches'][_0x2afcd8]&&(this['touches'][_0x2afcd8]['state']='up',this['delayedTouchUp']['push'](_0x2afcd8),(_0x3f36d4=this['bindings'][ig['KEY']['MOUSE1']])&&this['_isEmpty'](this['touches'])&&(this['delayedKeyup'][_0x3f36d4]=!0x0));
this['fingerCount']['pop']();
this['touches'][_0x2afcd8]['released']=!0x0;
for(_0x3f36d4=0x0;
_0x3f36d4<this['ent']['length'];
_0x3f36d4++)for(var _0x4e2544 in this['touches']){
_0x1dd9ab=this['touches'][_0x4e2544]['x'];
var _0x4fc467=this['touches'][_0x4e2544]['y'];
_0x1dd9ab>this['ent'][_0x3f36d4]['pos']['x']&&_0x1dd9ab<this['ent'][_0x3f36d4]['pos']['x']+this['ent'][_0x3f36d4]['size']['x']&&_0x4fc467>this['ent'][_0x3f36d4]['pos']['y']&&_0x4fc467<this['ent'][_0x3f36d4]['pos']['y']+this['ent'][_0x3f36d4]['size']['y']&&this['ent'][_0x3f36d4]['clickedFinger']==this['touches'][_0x2afcd8]&&'function'==typeof this['ent'][_0x3f36d4]['released']&&this['ent'][_0x3f36d4]['released']();

}
},'multitouchcancel':function(_0x33e263,_0x506eb2,_0x457070){
this['multitouchend'](_0x33e263,_0x506eb2,_0x457070);

},'_isEmpty':function(_0x26520e){
for(var _0xff8461 in _0x26520e)return!0x1;
return!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.collision')['defines'](function(){
ig['Collision']=ig['Class']['extend']({
'init':function(){

},'polyPoly':function(_0x3e7d4d,_0x1c411d){
for(var _0x23bd31=0x0,_0x5a86f5=0x0;
_0x5a86f5<_0x3e7d4d['length'];
_0x5a86f5++){
_0x23bd31=_0x5a86f5+0x1;
_0x23bd31==_0x3e7d4d['length']&&(_0x23bd31=0x0);
var _0x47901e=_0x3e7d4d[_0x5a86f5],_0x23bd31=_0x3e7d4d[_0x23bd31];
if(this['polyLine'](_0x1c411d,_0x47901e['x'],_0x47901e['y'],_0x23bd31['x'],_0x23bd31['y'])||this['polyPoint'](_0x3e7d4d,_0x1c411d[0x0]['x'],_0x1c411d[0x0]['y']))return!0x0;

}return!0x1;

},'polyLine':function(_0x3de2ba,_0x5e86ca,_0x1159f9,_0x379f84,_0x1db0c8){
for(var _0x193116=0x0,_0x1f899f=0x0;
_0x1f899f<_0x3de2ba['length'];
_0x1f899f++)if(_0x193116=_0x1f899f+0x1,_0x193116==_0x3de2ba['length']&&(_0x193116=0x0),this['lineLine'](_0x5e86ca,_0x1159f9,_0x379f84,_0x1db0c8,_0x3de2ba[_0x1f899f]['x'],_0x3de2ba[_0x1f899f]['y'],_0x3de2ba[_0x193116]['x'],_0x3de2ba[_0x193116]['y']))return!0x0;
return!0x1;

},'lineLine':function(_0x407088,_0x59b198,_0xe2443c,_0x497a59,_0x5153de,_0x3a88fe,_0x83d47e,_0x14d513){
var _0x2a4c46=((_0x83d47e-_0x5153de)*(_0x59b198-_0x3a88fe)-(_0x14d513-_0x3a88fe)*(_0x407088-_0x5153de))/((_0x14d513-_0x3a88fe)*(_0xe2443c-_0x407088)-(_0x83d47e-_0x5153de)*(_0x497a59-_0x59b198));
_0x407088=((_0xe2443c-_0x407088)*(_0x59b198-_0x3a88fe)-(_0x497a59-_0x59b198)*(_0x407088-_0x5153de))/((_0x14d513-_0x3a88fe)*(_0xe2443c-_0x407088)-(_0x83d47e-_0x5153de)*(_0x497a59-_0x59b198));
return 0x0<=_0x2a4c46&&0x1>=_0x2a4c46&&0x0<=_0x407088&&0x1>=_0x407088?!0x0:!0x1;

},'polyPoint':function(_0x42c791,_0x1a3d38,_0x2b3fbc){
for(var _0x1541bc=!0x1,_0x3cc327=_0x42c791[0x0]['x'],_0x56d55f=_0x42c791[0x0]['x'],_0x46955e=_0x42c791[0x0]['y'],_0x33432c=_0x42c791[0x0]['y'],_0x5aa000=0x1;
_0x5aa000<_0x42c791['length'];
_0x5aa000++)var _0x42b1a6=_0x42c791[_0x5aa000],_0x3cc327=Math['min'](_0x42b1a6['x'],_0x3cc327),_0x56d55f=Math['max'](_0x42b1a6['x'],_0x56d55f),_0x46955e=Math['min'](_0x42b1a6['y'],_0x46955e),_0x33432c=Math['max'](_0x42b1a6['y'],_0x33432c);
if(_0x1a3d38<_0x3cc327||_0x1a3d38>_0x56d55f||_0x2b3fbc<_0x46955e||_0x2b3fbc>_0x33432c)return!0x1;
_0x3cc327=0x0;
_0x56d55f=_0x42c791['length']-0x1;
_0x3cc327;
for(_0x56d55f;
_0x3cc327<_0x42c791['length'];
_0x56d55f=_0x3cc327++)_0x42c791[_0x3cc327]['y']>_0x2b3fbc!=_0x42c791[_0x56d55f]['y']>_0x2b3fbc&&_0x1a3d38<(_0x42c791[_0x56d55f]['x']-_0x42c791[_0x3cc327]['x'])*(_0x2b3fbc-_0x42c791[_0x3cc327]['y'])/(_0x42c791[_0x56d55f]['y']-_0x42c791[_0x3cc327]['y'])+_0x42c791[_0x3cc327]['x']&&(_0x1541bc=!_0x1541bc);
return _0x1541bc;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x4c3104,_0x348a6a,_0x47212b,_0x589ce8){
this['r']=_0x4c3104||0x0;
this['g']=_0x348a6a||0x0;
this['b']=_0x47212b||0x0;
this['a']=_0x589ce8||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x946c46=this['r']['toString'](0x10),_0x5a50ca=this['g']['toString'](0x10),_0x4db1d5=this['b']['toString'](0x10);
0x2>_0x946c46['length'];
)_0x946c46='0'+_0x946c46;
for(;
0x2>_0x5a50ca['length'];
)_0x5a50ca='0'+_0x5a50ca;
for(;
0x2>_0x4db1d5['length'];
)_0x4db1d5='0'+_0x4db1d5;
return'#'+_0x946c46+_0x5a50ca+_0x4db1d5;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0x31e6dc,_0x476771,_0x402dba){
this['parent'](_0x31e6dc,_0x476771,_0x402dba);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0x31e6dc=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x476771=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0x31e6dc['chain'](_0x476771);
_0x31e6dc['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x187d54){
for(k in dynamicClickableEntityDivs)if(k==_0x187d54)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x1e15fd,_0x584c40,_0x5fbed3){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x1e15fd)?(ig['game']['showOverlay']([_0x1e15fd]),$('#'+_0x1e15fd)['find']('[href]')['attr']('href',_0x584c40)):this['createClickableOutboundLayer'](_0x1e15fd,_0x584c40,'media/graphics/misc/invisible.png',_0x5fbed3));

},'createClickableOutboundLayer':function(_0x1756cc,_0x368594,_0xa2f86a,_0x4aa914){
var _0x5ad0c9=ig['$new']('div');
_0x5ad0c9['id']=_0x1756cc;
document['body']['appendChild'](_0x5ad0c9);
_0x5ad0c9=$('#'+_0x5ad0c9['id']);
_0x5ad0c9['css']('float','left');
_0x5ad0c9['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x2a4d3b=window['innerHeight']/mobileHeight,_0x40b301=window['innerWidth']/mobileWidth;
_0x5ad0c9['css']('left',this['pos']['x']*_0x40b301);
_0x5ad0c9['css']('top',this['pos']['y']*_0x2a4d3b);
_0x5ad0c9['css']('width',this['size']['x']*_0x40b301);
_0x5ad0c9['css']('height',this['size']['y']*_0x2a4d3b);

}else _0x2a4d3b=w/0x2-destW/0x2,_0x40b301=h/0x2-destH/0x2,console['log'](_0x2a4d3b,_0x40b301),_0x5ad0c9['css']('left',_0x2a4d3b+this['pos']['x']*multiplier),_0x5ad0c9['css']('top',_0x40b301+this['pos']['y']*multiplier),_0x5ad0c9['css']('width',this['size']['x']*multiplier),_0x5ad0c9['css']('height',this['size']['y']*multiplier);
_0x4aa914?_0x5ad0c9['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x368594+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xa2f86a+'\x27></a>'):_0x5ad0c9['html']('<a\x20href=\x27'+_0x368594+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xa2f86a+'\x27></a>');
dynamicClickableEntityDivs[_0x1756cc]={

};
dynamicClickableEntityDivs[_0x1756cc]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x1756cc]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x1756cc]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x1756cc]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'init':function(_0x15a623,_0x1a090f,_0x59ef5b){
this['parent'](_0x15a623,_0x1a090f,_0x59ef5b);
!ig['global']['wm']&&!isNaN(_0x59ef5b['zIndex'])&&(this['zIndex']=_0x59ef5b['zIndex']);
_0x15a623=Math['floor'](0x100*Math['random']());
_0x1a090f=Math['floor'](0x100*Math['random']());
_0x59ef5b=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0x15a623+','+_0x59ef5b+','+_0x1a090f+',1)';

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
if(ig['input']['pressed']('click'))for(var _0x380e02=0x0;
_0x380e02<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x380e02++){
var _0x560b6d=ig['game']['getEntitiesByType'](EntityPointer)[_0x380e02];
ig['game']['sat']['simpleShapeIntersect'](this['getSAT'](),_0x560b6d['getSAT']())&&this['clicked']();

}
},'collisionDetection':function(){
if(ig['input']['pressed']('click'))for(var _0x33c06d=0x0;
_0x33c06d<ig['game']['getEntitiesByType'](EntityPointer)['length'];
_0x33c06d++){
var _0x3b89f8=ig['game']['getEntitiesByType'](EntityPointer)[_0x33c06d];
ig['game']['collision']['polyPoly'](this['getVertices'](),_0x3b89f8['getVertices']())&&this['clicked']();

}
},'getVertices':function(){
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x5ace99=[];
_0x5ace99[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x5ace99[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x5ace99[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x5ace99[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x5ace99;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x491f31){
this['pos']=new Vector2(_0x491f31['pos']['x'],_0x491f31['pos']['y']);
this['size']=new Vector2(_0x491f31['size']['x'],_0x491f31['size']['y']);
var _0x2de5bb='more-games',_0x3f5dec='www.google.com',_0x25cab8=!0x1;
_0x491f31['div_layer_name']&&(_0x2de5bb=_0x491f31['div_layer_name']);
_0x491f31['link']&&(_0x3f5dec=_0x491f31['link']);
_0x491f31['newWindow']&&(_0x25cab8=_0x491f31['newWindow']);
this['createClickableLayer'](_0x2de5bb,_0x3f5dec,_0x25cab8);

},'createClickableLayer':function(_0x51ff5e,_0x33e86e,_0x51bcfa){
this['identifier']=_0x51ff5e;
var _0x3ff4d6=ig['domHandler']['getElementById']('#'+_0x51ff5e);
_0x3ff4d6?(ig['domHandler']['show'](_0x3ff4d6),ig['domHandler']['attr'](_0x3ff4d6,'href',_0x33e86e)):this['createClickableOutboundLayer'](_0x51ff5e,_0x33e86e,this['invisImagePath'],_0x51bcfa);

},'update':function(_0x36c026,_0x574730){
this['pos']['x']==_0x36c026&&this['pos']['y']==_0x574730||(this['pos']['x']=_0x36c026,this['pos']['y']=_0x574730,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'createClickableOutboundLayer':function(_0x496e2c,_0x31393d,_0x39f831,_0x3d212a){
var _0x59ae30=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x59ae30,'id',_0x496e2c);
var _0x1f9f7a=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x59ae30,'mousedown',function(_0x2da0b6){
_0x2da0b6['preventDefault']();

});
_0x3d212a?(ig['domHandler']['attr'](_0x1f9f7a,'href',_0x31393d),ig['domHandler']['attr'](_0x1f9f7a,'target','_blank')):ig['domHandler']['attr'](_0x1f9f7a,'href',_0x31393d);
_0x31393d=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x31393d,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x31393d,'src',_0x39f831);
_0x39f831=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x3d212a=ig['domHandler']['getElementById']('#canvas');
var _0x319b03=ig['domHandler']['getOffsets'](_0x3d212a);
_0x3d212a=_0x319b03['left'];
_0x319b03=_0x319b03['top'];
if(ig['sizeHandler']['disableStretchToFitOnMobileFlag']){
_0x3d212a=Math['floor'](_0x3d212a+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
var _0x319b03=Math['floor'](_0x319b03+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x4f0800=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px';
_0x39f831=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px';

}else _0x3d212a=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x319b03=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4f0800=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x39f831=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px';

}else _0x3d212a=ig['domHandler']['getElementById']('#canvas'),_0x319b03=ig['domHandler']['getOffsets'](_0x3d212a),_0x3d212a=_0x319b03['left'],_0x319b03=_0x319b03['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3d212a=Math['floor'](_0x3d212a+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x319b03=Math['floor'](_0x319b03+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x4f0800=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x39f831=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3d212a=Math['floor'](_0x3d212a+this['pos']['x']*_0x39f831)+'px',_0x319b03=Math['floor'](_0x319b03+this['pos']['y']*_0x39f831)+'px',_0x4f0800=Math['floor'](this['size']['x']*_0x39f831)+'px',_0x39f831=Math['floor'](this['size']['y']*_0x39f831)+'px');
ig['domHandler']['css'](_0x59ae30,{
'float':'left','position':'absolute','left':_0x3d212a,'top':_0x319b03,'width':_0x4f0800,'height':_0x39f831,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x59ae30,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x1f9f7a,_0x31393d);
ig['domHandler']['appendChild'](_0x59ae30,_0x1f9f7a);
ig['domHandler']['appendToBody'](_0x59ae30);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x496e2c]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x496e2c]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x496e2c]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x496e2c]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x496e2c]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x2e0b8c,_0x4e3852,_0x19ffeb){
this['parent'](_0x2e0b8c,_0x4e3852,_0x19ffeb);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x19ffeb&&_0x19ffeb['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x19ffeb['div_layer_name']?_0x19ffeb['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x125bcc=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x125bcc);

},'hide':function(){
var _0x17eb44=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x17eb44);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x374af9,_0x2ceb5f,_0x506c81){
this['parent'](_0x374af9,_0x2ceb5f,_0x506c81);
if(_0x506c81)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x374af9=_0x506c81['div_layer_name'],console['log']('settings.centralize:',_0x506c81['centralize']),_0x506c81['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x374af9='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x374af9,'centralize':centralize
});

}catch(_0x2a3b8b){
console['log'](_0x2a3b8b);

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
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0xb9a7b9,_0x31124a,_0x2cb314){
this['parent'](_0xb9a7b9,_0x31124a,_0x2cb314);
ig['global']['wm']||(this['div_layer_name']=_0x2cb314['div_layer_name']?_0x2cb314['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0xd56825=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0xd56825&&ig['domHandler']['show'](_0xd56825);

},'hide':function(){
var _0x289684=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x289684&&ig['domHandler']['hide'](_0x289684);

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
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x573024,_0x34beb8,_0x169f8b){
this['parent'](_0x573024,_0x34beb8,_0x169f8b);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x1ae188){
console['log'](_0x1ae188);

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
var _0x2a65f6=ig['system']['context'];
_0x2a65f6['save']();
var _0x3e58cb=ig['system']['width']/0x2,_0x2018c4=ig['system']['height']/0x2;
_0x2a65f6['translate'](_0x3e58cb,_0x2018c4);
_0x2a65f6['rotate'](this['move']*Math['PI']/0xb4);
_0x2a65f6['beginPath']();
_0x2a65f6['moveTo'](0x0,0x0);
for(var _0x5f4961=0x0,_0x4d0321=0x1;
0x30>=_0x4d0321;
_0x4d0321+=0x1)_0x2a65f6['lineTo'](0x0+0x320*Math['cos'](0x2*_0x4d0321*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0x4d0321*Math['PI']/0x30)),_0x5f4961++,0x2==_0x5f4961&&(_0x5f4961=0x0,_0x2a65f6['lineTo'](0x0,0x0));
_0x2a65f6['translate'](-_0x3e58cb,-_0x2018c4);
_0x3e58cb=_0x2a65f6['createRadialGradient'](_0x3e58cb,_0x2018c4,0x64,_0x3e58cb,_0x2018c4,0xfa);
_0x3e58cb['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x3e58cb['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x2a65f6['fillStyle']=_0x3e58cb;
_0x2a65f6['fill']();
_0x2a65f6['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x1d3dfd,_0x2a3b4d,_0x57eab4){
this['parent'](_0x1d3dfd,_0x2a3b4d,_0x57eab4);

},'ready':function(){
if(!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['sfxPlayer']['play'](this['soundKey']);

}catch(_0x1a9acc){
console['log'](_0x1a9acc);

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
var _0x366c90=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x366c90['addColorStop'](0x0,'#ffed94');
_0x366c90['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x366c90;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x52d50d){
this['objectArray']['push'](_0x52d50d);

},'clickObject':function(_0x5aacee){
this['isFirstPressed']&&'function'==typeof _0x5aacee['clicked']&&(_0x5aacee['clicked'](),this['addToClickedObjectList'](_0x5aacee));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x5aacee['clicking']&&_0x5aacee['clicking']();
this['isReleased']&&'function'==typeof _0x5aacee['released']&&(_0x5aacee['released'](),this['removeFromClickedObjectList'](_0x5aacee));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x68518e=null,_0x55cedb=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x55cedb&&(_0x55cedb=this['objectArray'][a]['zIndex'],_0x68518e=this['objectArray'][a]);
if(null!=_0x68518e)null!=this['hoveringItem']?this['hoveringItem']!=_0x68518e&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x68518e['over']&&_0x68518e['over']()):'function'==typeof _0x68518e['over']&&_0x68518e['over'](),this['hoveringItem']=_0x68518e,this['clickObject'](_0x68518e),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x68518e=0x0;
_0x68518e<this['clickedObjectList']['length'];
_0x68518e++)_0x55cedb=this['clickedObjectList'][_0x68518e],'function'==typeof _0x55cedb['releasedOutside']&&_0x55cedb['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x55a9ee){
this['clickedObjectList']['push'](_0x55a9ee);

},'removeFromClickedObjectList':function(_0x3fc6e6){
for(var _0x3ddf57=[],_0x45a94d=0x0;
_0x45a94d<this['clickedObjectList']['length'];
_0x45a94d++){
var _0x8b72cf=this['clickedObjectList'][_0x45a94d];
_0x8b72cf!=_0x3fc6e6&&_0x3ddf57['push'](_0x8b72cf);

}this['clickedObjectList']=_0x3ddf57;

},'getSAT':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x209ca7=[];
_0x209ca7[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x209ca7[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x209ca7[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x209ca7[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return new ig['SAT']['Shape'](_0x209ca7);

},'getVertices':function(){
this['refreshPos']();
this['pos']['x']+=ig['game']['screen']['x'];
this['pos']['y']+=ig['game']['screen']['y'];
var _0x1199d6=[];
_0x1199d6[0x0]={
'x':this['pos']['x'],'y':this['pos']['y']
};
_0x1199d6[0x1]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']
};
_0x1199d6[0x2]={
'x':this['pos']['x']+this['size']['x'],'y':this['pos']['y']+this['size']['y']
};
_0x1199d6[0x3]={
'x':this['pos']['x'],'y':this['pos']['y']+this['size']['y']
};
return _0x1199d6;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x47669c,_0x460e22,_0x30064d){
this['parent'](_0x47669c,_0x460e22,_0x30064d);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x871960,_0x259d4a,_0x437c43){
this['parent'](_0x871960,_0x259d4a,_0x437c43);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x328ec8){
for(k in dynamicClickableEntityDivs)if(k==_0x328ec8)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x3d20ed,_0x385772,_0x524f2a){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x3d20ed)?(ig['game']['showOverlay']([_0x3d20ed]),$('#'+_0x3d20ed)['find']('[href]')['attr']('href',_0x385772)):this['createClickableOutboundLayer'](_0x3d20ed,_0x385772,'media/graphics/misc/invisible.png',_0x524f2a));

},'createClickableOutboundLayer':function(_0x179f4c,_0x4c265c,_0xa2bad1,_0x101f89){
var _0x41f536=ig['$new']('div');
_0x41f536['id']=_0x179f4c;
document['body']['appendChild'](_0x41f536);
$('#'+_0x41f536['id'])['css']('float','left');
$('#'+_0x41f536['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x41f536['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x41f536['id'])['css']('position','absolute');
var _0x520507=w/0x2-destW/0x2,_0x36d610=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x41f536['id'])['css']('left',this['pos']['x']),$('#'+_0x41f536['id'])['css']('top',this['pos']['y'])):($('#'+_0x41f536['id'])['css']('left',_0x520507+this['pos']['x']*multiplier),$('#'+_0x41f536['id'])['css']('top',_0x36d610+this['pos']['y']*multiplier));
_0x101f89?$('#'+_0x41f536['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x4c265c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xa2bad1+'\x27></a>'):$('#'+_0x41f536['id'])['html']('<a\x20href=\x27'+_0x4c265c+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0xa2bad1+'\x27></a>');
dynamicClickableEntityDivs[_0x179f4c]={

};
dynamicClickableEntityDivs[_0x179f4c]['width']=$('#'+_0x41f536['id'])['width']();
dynamicClickableEntityDivs[_0x179f4c]['height']=$('#'+_0x41f536['id'])['height']();
dynamicClickableEntityDivs[_0x179f4c]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x179f4c]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x4818ce=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4818ce['length'];
i++)_0x4818ce[i]!=this&&(_0x4818ce[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x4812af=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x4812af['length'];
i++)_0x4812af[i]!=this&&(_0x4812af[i]['isSelected']=!0x1);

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
'childArr':[],'spawnEntity':function(_0x46af45,_0x5c6581,_0xf08fdb,_0x5e60d8){
_0x46af45=ig['game']['spawnEntity'](_0x46af45,this['pos']['x']+_0x5c6581,this['pos']['y']+_0xf08fdb,_0x5e60d8);
_0x46af45['childX']=_0x5c6581;
_0x46af45['childY']=_0xf08fdb;
this['childArr']['push'](_0x46af45);
return _0x46af45;

},'kill':function(){
for(var _0x2b9833=this['childArr']['length']-0x1;
0x0<=_0x2b9833;
_0x2b9833--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.shadow')['requires']('impact.entity')['defines'](function(){
EntityShadow=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/shadow.png'),'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x1d6d00,_0x3b677b,_0x509c58){
this['parent'](_0x1d6d00,_0x3b677b,_0x509c58);

},'draw':function(){
this['context']=ig['system']['context'];
if(this['gAlpha']!=this['targetAlpha']){
this['context']['save']();
this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1);
this['gAlpha']=this['context']['globalAlpha'];
var _0x3b2648=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x476ad9=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x3b2648['x'],_0x3b2648['y'],_0x476ad9,_0x476ad9,0.5,0.5);
this['context']['restore']();

}else _0x3b2648=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x476ad9=ig['responsive']['fillScale'],ig['responsive']['drawScaledImage'](this['image'],_0x3b2648['x'],_0x3b2648['y'],_0x476ad9,_0x476ad9,0.5,0.5);

},'lerp':function(_0xd8cba4,_0x118db4,_0x2ae7ac){
return(0x1-_0x2ae7ac)*_0xd8cba4+_0x2ae7ac*_0x118db4;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x138,0x108),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x138,0x108),'init':function(_0x427b0b,_0xbf8da5,_0xcae309){
this['parent'](_0x427b0b,_0xbf8da5,_0xcae309);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/home-btn.png',0x54,0x54),'size':{
'x':0x54,'y':0x54
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x5bf932,_0x22b4bd,_0x509b22){
this['parent'](_0x5bf932,_0x22b4bd,_0x509b22);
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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x85,0xd),'image':new ig['Image']('media/graphics/sprites/setting/slider-bar.png'),'percentage':0x1,'init':function(_0x9ef7d5,_0x382090,_0x1a3f63){
this['parent'](_0x9ef7d5,_0x382090,_0x1a3f63);

},'draw':function(){
this['parent']();
this['image']['draw'](this['pos']['x'],this['pos']['y'],0x0,0x0,this['size']['x']*this['percentage'],this['size']['y']);

},'updatePercentage':function(_0x415ebe){
this['percentage']=_0x415ebe;
0.01>=this['percentage']&&(this['percentage']=0.01);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-frame')['requires']('impact.entity')['defines'](function(){
EntitySliderFrame=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x85,0xd),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-frame.png',0x85,0xd),'init':function(_0x1711a9,_0x6b7d98,_0x64e2e2){
this['parent'](_0x1711a9,_0x6b7d98,_0x64e2e2);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.slider-knot')['requires']('impact.entity','game.entities.pointer')['defines'](function(){
EntitySliderKnot=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'centeredScale':!0x0,'size':new Vector2(0x15,0x15),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/slider-knot.png',0x15,0x15),'pointer':null,'isHolding':!0x1,'zIndex':0x17700,'minX':0x0,'maxX':0x0,'changeCallback':null,'sliderBar':null,'init':function(_0x336d1e,_0xad7f6e,_0x2101d2){
this['parent'](_0x336d1e,_0xad7f6e,_0x2101d2);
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
var _0x21918a=(this['anchoredPositionX']-this['minX'])/(this['maxX']-this['minX']);
this['sliderBar']&&this['sliderBar']['updatePercentage'](_0x21918a);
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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x2e,0x31),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-music.png',0x2e,0x31),'init':function(_0x1dd68a,_0x16d0c0,_0x4d54e5){
this['parent'](_0x1dd68a,_0x16d0c0,_0x4d54e5);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3a,0x2c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/setting/icon-sound.png',0x3a,0x2c),'init':function(_0x415b1f,_0x5473a0,_0x28cfd4){
this['parent'](_0x415b1f,_0x5473a0,_0x28cfd4);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','plugins.io.storage-manager','game.entities.controllers.popup-controller','game.entities.bg.shadow','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.ui.slider-bar','game.entities.ui.slider-frame','game.entities.ui.slider-knot','game.entities.ui.icon-music','game.entities.ui.icon-sound')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'init':function(_0x185e68,_0x1e6126,_0x59cf13){
this['parent'](_0x185e68,_0x1e6126,_0x59cf13);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

});
this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'grobold','fontSize':0x28,'text':''+_STRINGS['Game']['Settings']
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
_0x185e68=ig['game']['getMusicVolume']();
_0x1e6126=ig['game']['getSoundVolume']();
this['musicBar']['updatePercentage'](_0x185e68);
this['soundBar']['updatePercentage'](_0x1e6126);
this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0x185e68;
this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x1e6126;

},'changeBGMVolume':function(_0x5323d4){
ig['soundHandler']['bgmPlayer']['volume'](_0x5323d4);
ig['game']['setMusicVolume'](_0x5323d4);

},'changeSFXVolume':function(_0x2d73db){
ig['soundHandler']['sfxPlayer']['volume'](_0x2d73db);
ig['game']['setSoundVolume'](_0x2d73db);

},'update':function(){
this['parent']();
var _0x2f8a25=1.75<ig['responsive']['fillScale']?1.75:ig['responsive']['fillScale'];
this['bgmKnot']['setScale'](_0x2f8a25,_0x2f8a25);
this['sfxKnot']['setScale'](_0x2f8a25,_0x2f8a25);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x3c0,0x21c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/background.png',0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0x4a9217,_0x54cf98,_0x534ade){
this['parent'](_0x4a9217,_0x54cf98,_0x534ade);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();
var _0x103944=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0x5625b1=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['image'],_0x103944['x'],_0x103944['y'],_0x5625b1,_0x5625b1,0.5,0.5);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0x1cc,0xe8),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x1cc,0xe8),'zIndex':0x32c8,'init':function(_0x28872e,_0x287bdc,_0x6bffbc){
this['parent'](_0x28872e,_0x287bdc,_0x6bffbc);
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
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x203e8a,_0x2d1cbe,_0x37a2b6){
this['parent'](_0x203e8a,_0x2d1cbe,_0x37a2b6);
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
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x1a125c,_0xf28354,_0x394bc8){
this['parent'](_0x1a125c,_0xf28354,_0x394bc8);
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
'playBtn':null,'settingBtn':null,'moreBtn':null,'fullscreenBtn':null,'settingPanel':null,'buttonEnabledTimer':null,'bgImage':new ig['Image']('media/graphics/sprites/background/background.png'),'init':function(_0x507518,_0x48072f,_0x408c02){
this['parent'](_0x507518,_0x48072f,_0x408c02);
ig['game']['gameController']=null;
ig['game']['titleController']=this;
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0xf,0xf,{
'enterImage':new ig['Image']('media/graphics/sprites/menu/enter-fullscreen.png'),'exitImage':new ig['Image']('media/graphics/sprites/menu/exit-fullscreen.png')
});
this['fullscreenBtn']['setAnchoredPosition'](0xf,0xf,'top-left');
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0.5*ig['system']['width']-0xe6,0.1*ig['system']['height'],{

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

},'setMoveTween':function(_0x39670d,_0x224089,_0x4c0093,_0x549ec9,_0x4ec53d,_0x4d1299){
null==_0x4d1299&&(_0x4d1299=ig['Tween']['Easing']['Back']['EaseOut']);
_0x39670d['tween']({
'anchoredPositionX':_0x224089,'anchoredPositionY':_0x4c0093
},_0x549ec9,{
'delay':_0x4ec53d,'easing':_0x4d1299
})['start']();

},'setScaleTween':function(_0x2d4b4a,_0x1c219e,_0x19c7bf,_0x44b678){
_0x2d4b4a['tween']({
'scale':{
'x':_0x1c219e,'y':_0x1c219e
}
},_0x19c7bf,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x2d4b4a),'delay':_0x44b678,'easing':ig['Tween']['Easing']['Back']['EaseOut']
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
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x11331e,_0x1a0af8,_0x5e6963){
this['parent'](_0x11331e,_0x1a0af8,_0x5e6963);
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
'init':function(_0x27e98d,_0x322568,_0x1e7a3a){
this['parent'](_0x27e98d,_0x322568,_0x1e7a3a);
this['spawnEntity'](EntityShadow,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0.5*ig['system']['width']-0x9c,0.5*ig['system']['height']-0xb6,{

});
this['title']=this['spawnEntity'](EntityText,0.5*ig['system']['width'],0.5*ig['system']['height']-0x96,{
'fontStyle':'grobold','fontSize':0x28,'text':''+_STRINGS['Game']['Paused']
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
_0x27e98d=ig['game']['getMusicVolume']();
_0x322568=ig['game']['getSoundVolume']();
this['musicBar']['updatePercentage'](_0x27e98d);
this['soundBar']['updatePercentage'](_0x322568);
this['bgmKnot']['anchoredPositionX']=this['bgmKnot']['minX']+(this['bgmKnot']['maxX']-this['bgmKnot']['minX'])*_0x27e98d;
this['sfxKnot']['anchoredPositionX']=this['sfxKnot']['minX']+(this['sfxKnot']['maxX']-this['sfxKnot']['minX'])*_0x322568;

},'changeBGMVolume':function(_0x687548){
ig['soundHandler']['bgmPlayer']['volume'](_0x687548);
ig['game']['setMusicVolume'](_0x687548);

},'changeSFXVolume':function(_0x459df2){
ig['soundHandler']['sfxPlayer']['volume'](_0x459df2);
ig['game']['setSoundVolume'](_0x459df2);

},'update':function(){
this['parent']();
var _0x1018bd=1.75<ig['responsive']['fillScale']?1.75:ig['responsive']['fillScale'];
this['bgmKnot']['setScale'](_0x1018bd,_0x1018bd);
this['sfxKnot']['setScale'](_0x1018bd,_0x1018bd);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0xe9cae7,_0x1be3db,_0x18d4ba){
this['parent'](_0xe9cae7,_0x1be3db,_0x18d4ba);
'undefined'==typeof wm&&_0x18d4ba&&(this['name']=_0x18d4ba['name'],this['useLanguageFile']=_0x18d4ba['useLanguageFile'],this['languageFileSectionName']=_0x18d4ba['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x18d4ba['text']]:_0x18d4ba['text'],this['fontSize']=_0x18d4ba['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x18d4ba['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x18d4ba['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x18d4ba['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x18d4ba['backgroundBorderColor'],this['backgroundColor']=_0x18d4ba['backgroundColor'],this['backgroundHeight']=_0x18d4ba['backgroundHeight']);

},'update':function(){
this['parent']();
0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill']();

},'draw':function(){
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(this['gAlpha']!=this['targetAlpha']?(this['context']=ig['system']['context'],this['context']['save'](),this['context']['globalAlpha']=this['lerp'](this['gAlpha'],this['targetAlpha'],0.1),this['gAlpha']=this['context']['globalAlpha'],ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']),this['parent'](),this['context']['restore']()):(this['parent'](),ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y'])));

},'lerp':function(_0xe0ac24,_0x18eaec,_0x26df75){
return(0x1-_0x26df75)*_0xe0ac24+_0x26df75*_0x18eaec;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/result/replay-btn.png',0x54,0x54),'size':{
'x':0x54,'y':0x54
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x347ea0,_0x737cb,_0x4d5424){
this['parent'](_0x347ea0,_0x737cb,_0x4d5424);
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
'scoreTxt':null,'bestTxt':null,'init':function(_0xb5d42d,_0xd33efa,_0x5c1d98){
this['parent'](_0xb5d42d,_0xd33efa,_0x5c1d98);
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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'centeredScale':!0x0,'size':new Vector2(0xc8,0x3c),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/time-box.png',0xc8,0x3c),'init':function(_0x266a8a,_0x4426d7,_0x3a8f46){
this['parent'](_0x266a8a,_0x4426d7,_0x3a8f46);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'centeredScale':!0x1,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/pause-btn.png',0x32,0x34),'size':{
'x':0x32,'y':0x34
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x24e75b,_0x519376,_0x1a4327){
this['parent'](_0x24e75b,_0x519376,_0x1a4327);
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
'type':ig['Entity']['TYPE']['NONE'],'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x2710,'centeredScale':!0x0,'size':new Vector2(0x3c,0x3c),'animSheetArr':[new ig['AnimationSheet']('media/graphics/sprites/game/hat.png',0x3c,0x32),new ig['AnimationSheet']('media/graphics/sprites/game/construction-hat.png',0x41,0x2d),new ig['AnimationSheet']('media/graphics/sprites/game/armored-helmet.png',0x3c,0x46)],'frog':null,'gAlpha':0x1,'targetAlpha':0x1,'init':function(_0x24271d,_0x1d1788,_0x1b2aec){
this['parent'](_0x24271d,_0x1d1788,_0x1b2aec);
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

},'updateState':function(_0x5388b1){
this['currentAnim']=this['anims'][_0x5388b1];

},'lerp':function(_0xda5729,_0x54ba0b,_0x4972bc){
return(0x1-_0x4972bc)*_0xda5729+_0x4972bc*_0x54ba0b;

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
'checkAgainst':ig['Entity']['TYPE']['NONE'],'zIndex':0x4e20,'size':new Vector2(0x12c,0x10b),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/smoke.png',0x12c,0x10b),'init':function(_0x3fb879,_0x32d03c,_0x32a003){
this['parent'](_0x3fb879,_0x32d03c,_0x32a003);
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
'type':ig['Entity']['TYPE']['A'],'zIndex':0x1388,'score':0x1,'centeredScale':!0x0,'size':new Vector2(0x5a,0x50),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/game/virus.png',0x72,0x65),'hat':null,'init':function(_0x2b9234,_0x4afeee,_0x2cd197){
this['parent'](_0x2b9234,_0x4afeee,_0x2cd197);
this['addAnim']('virus1',0x1,[0x0]);
this['addAnim']('virus2',0x1,[0x1]);
this['addAnim']('virus3',0x1,[0x2]);
this['addAnim']('virus4',0x1,[0x3]);
this['addAnim']('virus5',0x1,[0x4]);
this['addAnim']('virus6',0x1,[0x5]);
this['addAnim']('virus7',0x1,[0x6]);
this['addAnim']('virus8',0x1,[0x7]);
_0x2b9234='virus'+Math['ceil'](0x8*Math['random']());
this['currentAnim']=this['anims'][_0x2b9234];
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
'tutorialTxt':null,'timeTxt':null,'scoreTxt':null,'pauseBtn':null,'frogArr':[],'pausePanel':null,'resultPanel':null,'isPaused':!0x1,'time':0x1f,'score':0x0,'level':0x0,'frogSpawnTimer':null,'init':function(_0x168b19,_0x4abbd2,_0x59bf46){
this['parent'](_0x168b19,_0x4abbd2,_0x59bf46);
ig['game']['titleController']=null;
ig['game']['gameController']=this;
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['timeBox']=ig['game']['spawnEntity'](EntityTimeBox,-0x64,0xa,{

});
this['timeTxt']=ig['game']['spawnEntity'](EntityText,-0xa,0x12,{
'fontStyle':'grobold','text':'00:30','fontSize':0x20
});
this['scoreTxt']=ig['game']['spawnEntity'](EntityText,0.5*ig['system']['width'],-0x1e,{
'fontStyle':'grobold','fontSize':0x3c,'text':'0','fontColor':'#e8571d'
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

},'setMoveTween':function(_0x1179f6,_0x289597,_0x5d1c0b,_0x3f970f,_0x304a49,_0x1c4e63){
null==_0x1c4e63&&(_0x1c4e63=ig['Tween']['Easing']['Back']['EaseOut']);
_0x1179f6['tween']({
'anchoredPositionX':_0x289597,'anchoredPositionY':_0x5d1c0b
},_0x3f970f,{
'delay':_0x304a49,'easing':_0x1c4e63
})['start']();

},'setScaleTween':function(_0x47dc16,_0xcd06db,_0x24810e,_0x49fd36){
_0xcd06db=_0x47dc16['tween']({
'scale':{
'x':_0xcd06db,'y':_0xcd06db
}
},_0x24810e,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x47dc16),'onComplete':function(){
this['tempTween']=null;
0x0==this['scale']['x']&&0x0==this['scale']['y']&&this['kill']();

}['bind'](_0x47dc16),'delay':_0x49fd36,'easing':ig['Tween']['Easing']['Back']['EaseOut']
});
_0xcd06db['start']();
_0x47dc16['tempTween']=_0xcd06db;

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
!0x1==this['isPaused']&&(this['time']-=ig['system']['tick'],this['timeTxt']['text']='00:'+(0xa>Math['floor'](this['time'])?'0'+Math['floor'](this['time']):Math['floor'](this['time'])),0x0>=Math['floor'](this['time'])&&(this['frogSpawnTimer']=null,ig['soundHandler']['sfxPlayer']['play']('buzzSound'),-0x1>=Math['floor'](this['time'])&&this['showResultPanel']()),null!=this['frogSpawnTimer']&&0x0<this['frogSpawnTimer']['delta']()&&(this['frogSpawnTimer']=null,this['nextLevel']()));
this['updatePosition']();

},'draw':function(){
this['parent']();

},'updatePosition':function(){
for(var _0x2dabae=this['getDifficultySetting'](),_0x2559f6=ig['responsive']['width']*(window['innerHeight']>window['innerWidth']?0.55:0.5)-0x39*_0x2dabae['colCount']*_0x2dabae['targetScale'],_0x23de7d=0.57*ig['responsive']['height']-50.5*_0x2dabae['rowCount']*_0x2dabae['targetScale'],_0x4d12b1=0x0;
_0x4d12b1<this['frogArr']['length'];
_0x4d12b1++){
var _0x1dcb1b=this['frogArr'][_0x4d12b1];
if(null!=_0x1dcb1b){
var _0x8536c3=_0x2559f6+0x72*_0x2dabae['targetScale']*Math['floor'](_0x4d12b1/_0x2dabae['rowCount']),_0x454669=_0x23de7d+0x65*_0x2dabae['targetScale']*Math['floor'](_0x4d12b1%_0x2dabae['rowCount']);
_0x1dcb1b['setAnchoredPosition'](_0x8536c3-0.5*ig['responsive']['width'],_0x454669-0.5*ig['responsive']['height'],'center-middle');
_0x1dcb1b['hat']&&(window['innerHeight']>window['innerWidth']?_0x1dcb1b['hat']['setAnchoredPosition'](_0x8536c3-0.5*ig['responsive']['width']+(0x3==_0x1dcb1b['hat']['type']?0x1e:0x1d),_0x454669-0.5*ig['responsive']['height']+(0x3==_0x1dcb1b['hat']['type']?0x1e:0x2b),'center-middle'):_0x1dcb1b['hat']['setAnchoredPosition'](_0x8536c3-0.5*ig['responsive']['width']+(0x3==_0x1dcb1b['hat']['type']?0x1a:0x19),_0x454669-0.5*ig['responsive']['height']+(0x3==_0x1dcb1b['hat']['type']?0x16:0x20),'center-middle'));
null==_0x1dcb1b['tempTween']&&(_0x1dcb1b['setScale'](_0x2dabae['targetScale'],_0x2dabae['targetScale']),_0x1dcb1b['hat']&&_0x1dcb1b['hat']['setScale'](_0x2dabae['targetScale'],_0x2dabae['targetScale']));

}
}
},'addScore':function(_0x1fbef4){
this['score']+=_0x1fbef4;
this['scoreTxt']['text']=''+this['score'];

},'addTime':function(_0x3ab77d){
this['time']+=_0x3ab77d;
0x3c<this['time']&&(this['time']=0x3c);
ig['soundHandler']['sfxPlayer']['play']('bonusSound');
this['showVanishingText']('+'+_0x3ab77d+'\x20'+_STRINGS['Game']['Seconds'],0.5*ig['system']['width'],0.2*ig['system']['height'],0x1,0x1);
this['timeTxt']['text']='00:'+(0xa>Math['floor'](this['time'])?'0'+Math['floor'](this['time']):Math['floor'](this['time']));

},'removeFrog':function(_0x259426){
var _0x40db71=this['frogArr']['indexOf'](_0x259426);
this['frogArr']['splice'](_0x40db71,0x1,null);
ig['game']['spawnEntity'](EntitySmoke,_0x259426['pos']['x']-0x64,_0x259426['pos']['y']-0x50,{

});
this['addScore'](_0x259426['score']);
for(_0x40db71=_0x259426=0x0;
_0x40db71<this['frogArr']['length'];
_0x40db71++)null!=this['frogArr'][_0x40db71]&&_0x259426++;
0x0==_0x259426&&(this['frogArr']=[],null!=this['tutorialTxt']&&(this['tutorialTxt']['kill'](),this['tutorialTxt2']['kill'](),this['tutorialTxt2']=this['tutorialTxt']=null,this['showVanishingText'](''+_STRINGS['Game']['TutorialEnd'],0.5*ig['system']['width'],0.2*ig['system']['height'],0x1,0x1)),this['frogSpawnTimer']=new ig['Timer'](0x1));

},'nextLevel':function(){
0x0==this['level']%0x3&&0x0!=this['level']&&this['addTime'](0xa);
this['level']++;
for(var _0x3950f6=this['getDifficultySetting'](),_0x47aa2a=ig['responsive']['width']*(window['innerHeight']>window['innerWidth']?0.55:0.5)-0x32*_0x3950f6['colCount']*_0x3950f6['targetScale'],_0x3da0c4=0.57*ig['responsive']['height']-0x2d*_0x3950f6['rowCount']*_0x3950f6['targetScale'],_0xbd3158=0x0,_0x33f823=0x0;
_0x33f823<_0x3950f6['frogCount'];
_0x33f823++){
var _0x38b13f=_0x47aa2a+0x64*_0x3950f6['targetScale']*Math['floor'](_0x33f823/_0x3950f6['rowCount']),_0x1706cc=_0x3da0c4+0x5a*_0x3950f6['targetScale']*Math['floor'](_0x33f823%_0x3950f6['rowCount']),_0x1febc1=_0x3950f6['typeArr'][Math['floor'](Math['random']()*_0x3950f6['typeArr']['length'])];
0x1<_0x1febc1&&_0xbd3158++;
_0xbd3158>0.3*_0x3950f6['frogCount']&&(_0x1febc1=0x1);
_0x1febc1=ig['game']['spawnEntity'](EntityFrog,_0x38b13f,_0x1706cc,{
'health':_0x1febc1
});
_0x1febc1['setAnchoredPosition'](_0x38b13f-0.5*ig['responsive']['width'],_0x1706cc-0.5*ig['responsive']['height'],'center-middle');
_0x1febc1['hat']&&_0x1febc1['hat']['setAnchoredPosition'](_0x38b13f-0.5*ig['responsive']['width'],_0x1706cc-0.5*ig['responsive']['height'],'center-middle');
_0x1febc1['setScale'](0.01,0.01);
this['setScaleTween'](_0x1febc1,_0x3950f6['targetScale'],0.5,0.05*_0x33f823);
_0x1febc1['hat']&&(_0x1febc1['hat']['setScale'](0.01,0.01),this['setScaleTween'](_0x1febc1['hat'],_0x3950f6['targetScale'],0.5,0.05*_0x33f823));
this['frogArr']['push'](_0x1febc1);

}ig['game']['sortEntitiesDeferred']();

},'getDifficultySetting':function(){
var _0x3e993c={

};
for(_0x3e993c['frogCount']=0x1*this['level'];
this['isPrime'](_0x3e993c['frogCount'])||0x1a==_0x3e993c['frogCount'];
)_0x3e993c['frogCount']++;
0x1e<_0x3e993c['frogCount']&&(_0x3e993c['frogCount']=0x1e);
_0x3e993c['typeArr']=[0x2,0x2,0x2,0x3,0x3,0x3,0x4,0x4,0x4,0x4];
_0x3e993c['rowCount']=Math['sqrt'](_0x3e993c['frogCount']);
if(0x0<_0x3e993c['rowCount']%0x1){
for(var _0xe38023=Math['floor'](_0x3e993c['rowCount']),_0xcead28=_0xe38023;
_0xcead28<=_0x3e993c['frogCount'];
_0xcead28++)if(0x0==_0x3e993c['frogCount']/_0xcead28%0x1){
_0xe38023=_0xcead28;
break;

}_0x3e993c['rowCount']=_0xe38023;

}0x3>=this['level']&&(_0x3e993c['rowCount']=0x1);
_0x3e993c['colCount']=_0x3e993c['frogCount']/_0x3e993c['rowCount'];
window['innerHeight']>window['innerWidth']?(_0x3e993c['colCount']>_0x3e993c['rowCount']&&(_0xe38023=_0x3e993c['rowCount'],_0x3e993c['rowCount']=_0x3e993c['colCount'],_0x3e993c['colCount']=_0xe38023),_0x3e993c['targetScale']=1.4<ig['responsive']['fillScale']?1.4:ig['responsive']['fillScale']):(_0x3e993c['rowCount']>_0x3e993c['colCount']&&(_0xe38023=_0x3e993c['rowCount'],_0x3e993c['rowCount']=_0x3e993c['colCount'],_0x3e993c['colCount']=_0xe38023),_0x3e993c['targetScale']=0x1<ig['responsive']['fillScale']?0x1:ig['responsive']['fillScale']);
return _0x3e993c;

},'isPrime':function(_0x5b6e53){
for(var _0x418494=0x2;
_0x418494<_0x5b6e53;
_0x418494++)if(0x0===_0x5b6e53%_0x418494)return!0x1;
return 0x1<_0x5b6e53;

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
for(var _0x3865db=this['frogArr']['length']-0x1;
0x0<=_0x3865db;
_0x3865db--){
var _0x5c21c5=this['frogArr']['pop']();
null!=_0x5c21c5&&(this['setScaleTween'](_0x5c21c5,0x0,0x1,0x0),_0x5c21c5['hat']&&this['setScaleTween'](_0x5c21c5['hat'],0x0,0x1,0x0));

}_0x3865db=ig['game']['getHighscore']();
this['score']>_0x3865db&&(_0x3865db=this['score'],ig['game']['setHighscore'](_0x3865db));
this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'score':this['score'],'best':_0x3865db
});

},'showVanishingText':function(_0x26183b,_0x42f6b1,_0x449b2e,_0x4cb28c,_0x59d0ce,_0x12f224){
null==_0x12f224&&(_0x12f224='#e8571d');
var _0x55e68d=ig['game']['spawnEntity'](EntityText,_0x42f6b1,_0x449b2e,{
'fontStyle':'grobold','fontSize':0x2a,'fontColor':_0x12f224,'text':_0x26183b,'zIndex':0x7530
});
_0x55e68d['setAnchoredPosition'](0x0,0x78,'top-center');
_0x55e68d['tween']({
'pos':{
'x':_0x42f6b1,'y':_0x449b2e
}
},_0x59d0ce,{
'onComplete':function(){
_0x55e68d['targetAlpha']=0x0;

}['bind'](this),'easing':ig['Tween']['Easing']['Circular']['EaseOut'],'delay':_0x4cb28c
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
'name':'pop-the-virus','version':'1.0.0','frameworkVersion':'1.0.7','sessionData':{

},'io':null,'paused':![],'tweens':null,'init':function(){
this['tweens']=new ig['TweensHandler']();
this['setupMarketJsGameCenter']();
this['io']=new IoManager();
this['setupUrlParams']=new ig['UrlParameters']();
this['removeLoadingWheel']();
this['setupStorageManager']();
this['finalize']();
this['collision']=new ig['Collision']();
var _0x41e2b5=ig['game']['getMusicVolume']();
var _0x3c4f32=ig['game']['getSoundVolume']();
ig['soundHandler']['bgmPlayer']['volume'](_0x41e2b5);
ig['soundHandler']['sfxPlayer']['volume'](_0x3c4f32);

},'initData':function(){
return this['sessionData']={
'sound':0x1,'music':0x1,'highscore':0x0
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x1c269e=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x1c269e,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x1c269e);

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

}catch(_0x2c7344){
console['log'](_0x2c7344);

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

}catch(_0x14772f){
console['log'](_0x14772f);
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

},'showOverlay':function(_0xf9443){
for(i=0x0;
i<_0xf9443['length'];
i++){
if($('#'+_0xf9443[i]))$('#'+_0xf9443[i])['show']();
if(document['getElementById'](_0xf9443[i]))document['getElementById'](_0xf9443[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x11b611){
for(i=0x0;
i<_0x11b611['length'];
i++){
if($('#'+_0x11b611[i]))$('#'+_0x11b611[i])['hide']();
if(document['getElementById'](_0x11b611[i]))document['getElementById'](_0x11b611[i])['style']['visibility']='hidden';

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
for(var _0x38e8bd=0x0;
_0x38e8bd<this['entities']['length'];
_0x38e8bd++){
if(this['entities'][_0x38e8bd]['ignorePause']){
this['entities'][_0x38e8bd]['update']();

}
}
},'checkWhilePaused':function(){
var _0x282b48={

};
for(var _0x17ebbf=0x0;
_0x17ebbf<this['entities']['length'];
_0x17ebbf++){
var _0x3bdee1=this['entities'][_0x17ebbf];
if(_0x3bdee1['ignorePause']){
if(_0x3bdee1['type']==ig['Entity']['TYPE']['NONE']&&_0x3bdee1['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3bdee1['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0x31678d={

},_0x20a571=Math['floor'](_0x3bdee1['pos']['x']/this['cellSize']),_0x5a45e8=Math['floor'](_0x3bdee1['pos']['y']/this['cellSize']),_0xd7c4ff=Math['floor']((_0x3bdee1['pos']['x']+_0x3bdee1['size']['x'])/this['cellSize'])+0x1,_0x22869d=Math['floor']((_0x3bdee1['pos']['y']+_0x3bdee1['size']['y'])/this['cellSize'])+0x1;
for(var _0x45beab=_0x20a571;
_0x45beab<_0xd7c4ff;
_0x45beab++){
for(var _0x49d984=_0x5a45e8;
_0x49d984<_0x22869d;
_0x49d984++){
if(!_0x282b48[_0x45beab]){
_0x282b48[_0x45beab]={

};
_0x282b48[_0x45beab][_0x49d984]=[_0x3bdee1];

}else if(!_0x282b48[_0x45beab][_0x49d984]){
_0x282b48[_0x45beab][_0x49d984]=[_0x3bdee1];

}else{
var _0x1d6e67=_0x282b48[_0x45beab][_0x49d984];
for(var _0xd0ab2c=0x0;
_0xd0ab2c<_0x1d6e67['length'];
_0xd0ab2c++){
if(_0x3bdee1['touches'](_0x1d6e67[_0xd0ab2c])&&!_0x31678d[_0x1d6e67[_0xd0ab2c]['id']]){
_0x31678d[_0x1d6e67[_0xd0ab2c]['id']]=!![];
ig['Entity']['checkPair'](_0x3bdee1,_0x1d6e67[_0xd0ab2c]);

}
}_0x1d6e67['push'](_0x3bdee1);

}
}
}
}
}
},'draw':function(){
this['parent']();
this['dctf']();

},'dctf':function(){
var _0x288ce4=document['querySelector']('canvas');
_0x288ce4['style']['letterSpacing']='0em';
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
_0x288ce4['style']['letterSpacing']='0.2em';

},'clearCanvas':function(_0x51e7ad,_0x46bfb8,_0x6c6bc7){
var _0x1e3825=_0x51e7ad['canvas'];
_0x51e7ad['clearRect'](0x0,0x0,_0x46bfb8,_0x6c6bc7);
_0x1e3825['style']['display']='none';
_0x1e3825['offsetHeight'];
_0x1e3825['style']['display']='inherit';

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
},'debugCL':function(_0x28a42f){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x28a42f);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x28a42f);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x28a42f);

}this['debugLine']++;

}console['log'](_0x28a42f);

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
},'setHighscore':function(_0x10ef49){
ig['game']['save']('highscore',_0x10ef49);

},'getHighscore':function(){
var _0x1147be=ig['game']['load']('highscore');
if(_0x1147be==null)_0x1147be=0x1;
return _0x1147be;

},'setSoundVolume':function(_0x3f300d){
ig['game']['save']('sound',_0x3f300d);

},'getSoundVolume':function(){
var _0x12ba02=ig['game']['load']('sound');
if(_0x12ba02==null)_0x12ba02=0x1;
return _0x12ba02;

},'setMusicVolume':function(_0xee952){
ig['game']['save']('music',_0xee952);

},'getMusicVolume':function(){
var _0x544d7b=ig['game']['load']('music');
if(_0x544d7b==null)_0x544d7b=0x1;
return _0x544d7b;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x519ca8=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x519ca8,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x519ca8,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

