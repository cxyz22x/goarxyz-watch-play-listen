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
'Settings':'SETTINGS','Pause':'PAUSED','Win':'You\x20Win!','Lose':'You\x20Lose!','HowToPlay':'HOW\x20TO\x20PLAY','Tutorial1':'Move\x20your\x20turtle\x20by','Tutorial2':'dragging\x20it\x20around','Tutorial3':'Keep\x20the\x20ball\x20from','Tutorial4':'falling\x20to\x20the\x20ground','Tutorial5':'Add\x20spin\x20by\x20dragging','Tutorial6':'sideways\x20after\x20hitting','Tutorial7':'First\x20to\x20score\x2010\x20wins'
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
var _0xcbdc41=_SETTINGS['Ad']['Mobile']['Preroll']['Rotation']['Weight'],_0x3b3710=_0xcbdc41['MobileAdInGamePreroll'],_0x31122e=_0x3b3710+_0xcbdc41['MobileAdInGamePreroll2'],_0xcbdc41=_0x31122e+_0xcbdc41['MobileAdInGamePreroll3'],_0x33df0a=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x33df0a);
_0x33df0a<=_0x3b3710?this['selectedOverlayName']='MobileAdInGamePreroll':_0x33df0a<=_0x31122e?this['selectedOverlayName']='MobileAdInGamePreroll2':_0x33df0a<=_0xcbdc41&&(this['selectedOverlayName']='MobileAdInGamePreroll3');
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

},'Timer':function(_0x3ccd6c){
var _0x26514b=_0x3ccd6c,_0x2723b5=setInterval(function(){
MobileAdInGamePreroll['boxContents']['header']['text'](MobileAdInGamePreroll['ready_in']+_0x26514b+'...');
MobileAdInGamePreroll['boxContents']['footer']['text'](MobileAdInGamePreroll['loading']);
_0x26514b--;
0x0>_0x26514b&&(clearInterval(_0x2723b5),MobileAdInGamePreroll['boxContents']['close']['css']('left',MobileAdInGamePreroll['boxContents']['body']['width']()-0x17),MobileAdInGamePreroll['boxContents']['close']['show'](),MobileAdInGamePreroll['boxContents']['header']['html'](MobileAdInGamePreroll['close']),MobileAdInGamePreroll['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
var MobileAdInGameHeader={
'ad_duration':_SETTINGS['Ad']['Mobile']['Header']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Header']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Header']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Enabled']){
var _0x536eb7=_SETTINGS['Ad']['Mobile']['Header']['Rotation']['Weight'],_0x46e02e=_0x536eb7['MobileAdInGameHeader'],_0x4f023b=_0x46e02e+_0x536eb7['MobileAdInGameHeader2'],_0x536eb7=_0x4f023b+_0x536eb7['MobileAdInGameHeader3'],_0xd3b0e3=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0xd3b0e3);
_0xd3b0e3<=_0x46e02e?this['selectedOverlayName']='MobileAdInGameHeader':_0xd3b0e3<=_0x4f023b?this['selectedOverlayName']='MobileAdInGameHeader2':_0xd3b0e3<=_0x536eb7&&(this['selectedOverlayName']='MobileAdInGameHeader3');
console['log']('Ad\x20rotating\x20header\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameHeader',console['log']('Ad\x20rotating\x20header\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',0x0);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x28de25){
var _0x3a1bb8=setInterval(function(){
_0x28de25--;
0x0>_0x28de25&&(MobileAdInGameHeader['div']['hide'](),clearInterval(_0x3a1bb8));

},0x3e8);

}
};
var MobileAdInGameFooter={
'ad_duration':_SETTINGS['Ad']['Mobile']['Footer']['Duration'],'ad_width':_SETTINGS['Ad']['Mobile']['Footer']['Width'],'ad_height':_SETTINGS['Ad']['Mobile']['Footer']['Height'],'Initialize':function(){
if(_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Enabled']){
var _0x31dcb6=_SETTINGS['Ad']['Mobile']['Footer']['Rotation']['Weight'],_0x3abe45=_0x31dcb6['MobileAdInGameFooter'],_0x1c99f0=_0x3abe45+_0x31dcb6['MobileAdInGameFooter2'],_0x31dcb6=_0x1c99f0+_0x31dcb6['MobileAdInGameFooter3'],_0x490402=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x490402);
_0x490402<=_0x3abe45?this['selectedOverlayName']='MobileAdInGameFooter':_0x490402<=_0x1c99f0?this['selectedOverlayName']='MobileAdInGameFooter2':_0x490402<=_0x31dcb6&&(this['selectedOverlayName']='MobileAdInGameFooter3');
console['log']('Ad\x20rotating\x20footer\x20enabled');

}else this['selectedOverlayName']='MobileAdInGameFooter',console['log']('Ad\x20rotating\x20footer\x20disabled');
this['div']=$('#'+this['selectedOverlayName']);
this['game']=$('#game');
this['div']['width'](this['ad_width']);
this['div']['height'](this['ad_height']);
this['div']['css']('left',this['game']['position']()['left']+(this['game']['width']()-this['div']['width']())/0x2);
this['div']['css']('top',this['game']['height']()-this['div']['height']()-0x5);
this['div']['show'](this['Timer'](this['ad_duration']));

},'Timer':function(_0x5b5ffc){
var _0x32f5e6=setInterval(function(){
_0x5b5ffc--;
0x0>_0x5b5ffc&&(MobileAdInGameFooter['div']['hide'](),clearInterval(_0x32f5e6));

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
var _0x52c226=_SETTINGS['Ad']['Mobile']['End']['Rotation']['Weight'],_0x3b1812=_0x52c226['MobileAdInGameEnd'],_0x497010=_0x3b1812+_0x52c226['MobileAdInGameEnd2'],_0x52c226=_0x497010+_0x52c226['MobileAdInGameEnd3'],_0x3708f9=Math['floor'](0x64*Math['random']());
console['log']('seed:\x20',_0x3708f9);
_0x3708f9<=_0x3b1812?this['selectedOverlayName']='MobileAdInGameEnd':_0x3708f9<=_0x497010?this['selectedOverlayName']='MobileAdInGameEnd2':_0x3708f9<=_0x52c226&&(this['selectedOverlayName']='MobileAdInGameEnd3');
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

},'Timer':function(_0x3ef158){
var _0x58e3a8=_0x3ef158,_0x1f8c8e=setInterval(function(){
MobileAdInGameEnd['boxContents']['header']['text'](MobileAdInGameEnd['ready_in']+_0x58e3a8+'...');
MobileAdInGameEnd['boxContents']['footer']['text'](MobileAdInGameEnd['loading']);
_0x58e3a8--;
0x0>_0x58e3a8&&(clearInterval(_0x1f8c8e),MobileAdInGameEnd['boxContents']['close']['css']('left',MobileAdInGameEnd['boxContents']['body']['width']()-0x17),MobileAdInGameEnd['boxContents']['close']['show'](),MobileAdInGameEnd['boxContents']['header']['html'](MobileAdInGameEnd['close']),MobileAdInGameEnd['boxContents']['footer']['text'](''));

},0x3e8);

},'Close':function(){
this['boxContents']['close']['hide']();
this['overlay']['hide']();

}
};
!function(_0x52b971,_0x291ef0){
'object'==typeof module&&'object'==typeof module['exports']?module['exports']=_0x52b971['document']?_0x291ef0(_0x52b971,!0x0):function(_0x1b1a5f){
if(!_0x1b1a5f['document'])throw Error('jQuery\x20requires\x20a\x20window\x20with\x20a\x20document');
return _0x291ef0(_0x1b1a5f);

}:_0x291ef0(_0x52b971);

}('undefined'!=typeof window?window:this,function(_0x3a827d,_0x528cd7){
function _0x3b6d29(_0x4289c0,_0x59b616){
_0x59b616=_0x59b616||_0xa4437c;
var _0x83f56f=_0x59b616['createElement']('script');
_0x83f56f['text']=_0x4289c0;
_0x59b616['head']['appendChild'](_0x83f56f)['parentNode']['removeChild'](_0x83f56f);

}function _0x2c9ed1(_0x44495a){
var _0x42248e=!!_0x44495a&&'length'in _0x44495a&&_0x44495a['length'],_0x534c51=_0x327343['type'](_0x44495a);
return'function'!==_0x534c51&&!_0x327343['isWindow'](_0x44495a)&&('array'===_0x534c51||0x0===_0x42248e||'number'==typeof _0x42248e&&0x0<_0x42248e&&_0x42248e-0x1 in _0x44495a);

}function _0x24b6ae(_0x554d62,_0x1f84d0){
return _0x554d62['nodeName']&&_0x554d62['nodeName']['toLowerCase']()===_0x1f84d0['toLowerCase']();

}function _0x3029c9(_0x5f16b1,_0x16fa43,_0x43ce85){
return _0x327343['isFunction'](_0x16fa43)?_0x327343['grep'](_0x5f16b1,function(_0x3e7173,_0x42a3bc){
return!!_0x16fa43['call'](_0x3e7173,_0x42a3bc,_0x3e7173)!==_0x43ce85;

}):_0x16fa43['nodeType']?_0x327343['grep'](_0x5f16b1,function(_0x3a34de){
return _0x3a34de===_0x16fa43!==_0x43ce85;

}):'string'!=typeof _0x16fa43?_0x327343['grep'](_0x5f16b1,function(_0x5b56ca){
return-0x1<_0x54a8fe['call'](_0x16fa43,_0x5b56ca)!==_0x43ce85;

}):_0x2cf5f1['test'](_0x16fa43)?_0x327343['filter'](_0x16fa43,_0x5f16b1,_0x43ce85):(_0x16fa43=_0x327343['filter'](_0x16fa43,_0x5f16b1),_0x327343['grep'](_0x5f16b1,function(_0x3fde0f){
return-0x1<_0x54a8fe['call'](_0x16fa43,_0x3fde0f)!==_0x43ce85&&0x1===_0x3fde0f['nodeType'];

}));

}function _0x5da31b(_0x4de309,_0x4f57cd){
for(;
(_0x4de309=_0x4de309[_0x4f57cd])&&0x1!==_0x4de309['nodeType'];
);
return _0x4de309;

}function _0x15e60e(_0x47e834){
return _0x47e834;

}function _0xc765e0(_0x1b2717){
throw _0x1b2717;

}function _0x33f6af(_0x43f6b0,_0x5ec2d6,_0x3da527,_0xf806bc){
var _0xe0643;
try{
_0x43f6b0&&_0x327343['isFunction'](_0xe0643=_0x43f6b0['promise'])?_0xe0643['call'](_0x43f6b0)['done'](_0x5ec2d6)['fail'](_0x3da527):_0x43f6b0&&_0x327343['isFunction'](_0xe0643=_0x43f6b0['then'])?_0xe0643['call'](_0x43f6b0,_0x5ec2d6,_0x3da527):_0x5ec2d6['apply'](void 0x0,[_0x43f6b0]['slice'](_0xf806bc));

}catch(_0x135635){
_0x3da527['apply'](void 0x0,[_0x135635]);

}
}function _0xd587e6(){
_0xa4437c['removeEventListener']('DOMContentLoaded',_0xd587e6);
_0x3a827d['removeEventListener']('load',_0xd587e6);
_0x327343['ready']();

}function _0xf3afe5(){
this['expando']=_0x327343['expando']+_0xf3afe5['uid']++;

}function _0x18f7e8(_0x10475b,_0x300d4c,_0x13dbef){
var _0x1cb185;
if(void 0x0===_0x13dbef&&0x1===_0x10475b['nodeType'])if(_0x1cb185='data-'+_0x300d4c['replace'](_0x14eb2c,'-$&')['toLowerCase'](),_0x13dbef=_0x10475b['getAttribute'](_0x1cb185),'string'==typeof _0x13dbef){
try{
_0x13dbef='true'===_0x13dbef||'false'!==_0x13dbef&&('null'===_0x13dbef?null:_0x13dbef===+_0x13dbef+''?+_0x13dbef:_0x332bc8['test'](_0x13dbef)?JSON['parse'](_0x13dbef):_0x13dbef);

}catch(_0x268e41){

}_0x1bfc94['set'](_0x10475b,_0x300d4c,_0x13dbef);

}else _0x13dbef=void 0x0;
return _0x13dbef;

}function _0x372a83(_0x52301b,_0x2b34b6,_0x1a7257,_0x25a006){
var _0x19886e,_0x243872=0x1,_0x2c1a37=0x14,_0x5de2d5=_0x25a006?function(){
return _0x25a006['cur']();

}:function(){
return _0x327343['css'](_0x52301b,_0x2b34b6,'');

},_0x49a1af=_0x5de2d5(),_0x572b32=_0x1a7257&&_0x1a7257[0x3]||(_0x327343['cssNumber'][_0x2b34b6]?'':'px'),_0x33bdd0=(_0x327343['cssNumber'][_0x2b34b6]||'px'!==_0x572b32&&+_0x49a1af)&&_0x4cedce['exec'](_0x327343['css'](_0x52301b,_0x2b34b6));
if(_0x33bdd0&&_0x33bdd0[0x3]!==_0x572b32){
_0x572b32=_0x572b32||_0x33bdd0[0x3];
_0x1a7257=_0x1a7257||[];
_0x33bdd0=+_0x49a1af||0x1;
do _0x243872=_0x243872||'.5',_0x33bdd0/=_0x243872,_0x327343['style'](_0x52301b,_0x2b34b6,_0x33bdd0+_0x572b32);
while(_0x243872!==(_0x243872=_0x5de2d5()/_0x49a1af)&&0x1!==_0x243872&&--_0x2c1a37);

}return _0x1a7257&&(_0x33bdd0=+_0x33bdd0||+_0x49a1af||0x0,_0x19886e=_0x1a7257[0x1]?_0x33bdd0+(_0x1a7257[0x1]+0x1)*_0x1a7257[0x2]:+_0x1a7257[0x2],_0x25a006&&(_0x25a006['unit']=_0x572b32,_0x25a006['start']=_0x33bdd0,_0x25a006['end']=_0x19886e)),_0x19886e;

}function _0x488ed3(_0x3aab40,_0x6510fa){
for(var _0x11a7e1,_0x515158,_0x257240=[],_0x1e6ffd=0x0,_0x537274=_0x3aab40['length'];
_0x1e6ffd<_0x537274;
_0x1e6ffd++)if(_0x515158=_0x3aab40[_0x1e6ffd],_0x515158['style'])if(_0x11a7e1=_0x515158['style']['display'],_0x6510fa){
if('none'===_0x11a7e1&&(_0x257240[_0x1e6ffd]=_0x14ec45['get'](_0x515158,'display')||null,_0x257240[_0x1e6ffd]||(_0x515158['style']['display']='')),''===_0x515158['style']['display']&&_0x157f61(_0x515158)){
_0x11a7e1=_0x257240;
var _0x5ed5e2=_0x1e6ffd,_0x444a4c,_0x59bdcb=void 0x0;
_0x444a4c=_0x515158['ownerDocument'];
var _0x1bcd53=_0x515158['nodeName'];
_0x444a4c=(_0x515158=_0x2c4e2a[_0x1bcd53])?_0x515158:(_0x59bdcb=_0x444a4c['body']['appendChild'](_0x444a4c['createElement'](_0x1bcd53)),_0x515158=_0x327343['css'](_0x59bdcb,'display'),_0x59bdcb['parentNode']['removeChild'](_0x59bdcb),'none'===_0x515158&&(_0x515158='block'),_0x2c4e2a[_0x1bcd53]=_0x515158,_0x515158);
_0x11a7e1[_0x5ed5e2]=_0x444a4c;

}
}else'none'!==_0x11a7e1&&(_0x257240[_0x1e6ffd]='none',_0x14ec45['set'](_0x515158,'display',_0x11a7e1));
for(_0x1e6ffd=0x0;
_0x1e6ffd<_0x537274;
_0x1e6ffd++)null!=_0x257240[_0x1e6ffd]&&(_0x3aab40[_0x1e6ffd]['style']['display']=_0x257240[_0x1e6ffd]);
return _0x3aab40;

}function _0x195555(_0x31e672,_0x2a1361){
var _0x42f995;
return _0x42f995='undefined'!=typeof _0x31e672['getElementsByTagName']?_0x31e672['getElementsByTagName'](_0x2a1361||'*'):'undefined'!=typeof _0x31e672['querySelectorAll']?_0x31e672['querySelectorAll'](_0x2a1361||'*'):[],void 0x0===_0x2a1361||_0x2a1361&&_0x24b6ae(_0x31e672,_0x2a1361)?_0x327343['merge']([_0x31e672],_0x42f995):_0x42f995;

}function _0x1c74c1(_0x3d822e,_0x18ca5b){
for(var _0x3c693a=0x0,_0x142f03=_0x3d822e['length'];
_0x3c693a<_0x142f03;
_0x3c693a++)_0x14ec45['set'](_0x3d822e[_0x3c693a],'globalEval',!_0x18ca5b||_0x14ec45['get'](_0x18ca5b[_0x3c693a],'globalEval'));

}function _0x4ee587(_0x16231c,_0x20ec5f,_0x34941e,_0x5eb652,_0xeb7c51){
for(var _0x2ea90e,_0x53fe3f,_0xf8b6cc,_0x5a6e44,_0x3dda23=_0x20ec5f['createDocumentFragment'](),_0x223774=[],_0x3fa01f=0x0,_0x148566=_0x16231c['length'];
_0x3fa01f<_0x148566;
_0x3fa01f++)if(_0x2ea90e=_0x16231c[_0x3fa01f],_0x2ea90e||0x0===_0x2ea90e)if('object'===_0x327343['type'](_0x2ea90e))_0x327343['merge'](_0x223774,_0x2ea90e['nodeType']?[_0x2ea90e]:_0x2ea90e);
else if(_0x2391c8['test'](_0x2ea90e)){
_0x53fe3f=_0x53fe3f||_0x3dda23['appendChild'](_0x20ec5f['createElement']('div'));
_0xf8b6cc=(_0x8b68fc['exec'](_0x2ea90e)||['',''])[0x1]['toLowerCase']();
_0xf8b6cc=_0x1e4881[_0xf8b6cc]||_0x1e4881['_default'];
_0x53fe3f['innerHTML']=_0xf8b6cc[0x1]+_0x327343['htmlPrefilter'](_0x2ea90e)+_0xf8b6cc[0x2];
for(_0xf8b6cc=_0xf8b6cc[0x0];
_0xf8b6cc--;
)_0x53fe3f=_0x53fe3f['lastChild'];
_0x327343['merge'](_0x223774,_0x53fe3f['childNodes']);
_0x53fe3f=_0x3dda23['firstChild'];
_0x53fe3f['textContent']='';

}else _0x223774['push'](_0x20ec5f['createTextNode'](_0x2ea90e));
_0x3dda23['textContent']='';
for(_0x3fa01f=0x0;
_0x2ea90e=_0x223774[_0x3fa01f++];
)if(_0x5eb652&&-0x1<_0x327343['inArray'](_0x2ea90e,_0x5eb652))_0xeb7c51&&_0xeb7c51['push'](_0x2ea90e);
else if(_0x5a6e44=_0x327343['contains'](_0x2ea90e['ownerDocument'],_0x2ea90e),_0x53fe3f=_0x195555(_0x3dda23['appendChild'](_0x2ea90e),'script'),_0x5a6e44&&_0x1c74c1(_0x53fe3f),_0x34941e)for(_0xf8b6cc=0x0;
_0x2ea90e=_0x53fe3f[_0xf8b6cc++];
)_0x53fee1['test'](_0x2ea90e['type']||'')&&_0x34941e['push'](_0x2ea90e);
return _0x3dda23;

}function _0x366c1e(){
return!0x0;

}function _0x2f89bc(){
return!0x1;

}function _0x4b5748(){
try{
return _0xa4437c['activeElement'];

}catch(_0x153a25){

}
}function _0x9d09c5(_0x2e2e5e,_0x593c86,_0x163e59,_0x2ecfef,_0x1275ec,_0x200e1b){
var _0x8493d,_0x45d4ed;
if('object'==typeof _0x593c86){
'string'!=typeof _0x163e59&&(_0x2ecfef=_0x2ecfef||_0x163e59,_0x163e59=void 0x0);
for(_0x45d4ed in _0x593c86)_0x9d09c5(_0x2e2e5e,_0x45d4ed,_0x163e59,_0x2ecfef,_0x593c86[_0x45d4ed],_0x200e1b);
return _0x2e2e5e;

}if(null==_0x2ecfef&&null==_0x1275ec?(_0x1275ec=_0x163e59,_0x2ecfef=_0x163e59=void 0x0):null==_0x1275ec&&('string'==typeof _0x163e59?(_0x1275ec=_0x2ecfef,_0x2ecfef=void 0x0):(_0x1275ec=_0x2ecfef,_0x2ecfef=_0x163e59,_0x163e59=void 0x0)),!0x1===_0x1275ec)_0x1275ec=_0x2f89bc;
else if(!_0x1275ec)return _0x2e2e5e;
return 0x1===_0x200e1b&&(_0x8493d=_0x1275ec,_0x1275ec=function(_0x51f040){
return _0x327343()['off'](_0x51f040),_0x8493d['apply'](this,arguments);

},_0x1275ec['guid']=_0x8493d['guid']||(_0x8493d['guid']=_0x327343['guid']++)),_0x2e2e5e['each'](function(){
_0x327343['event']['add'](this,_0x593c86,_0x1275ec,_0x2ecfef,_0x163e59);

});

}function _0x47b63f(_0x4d1869,_0x765b62){
return _0x24b6ae(_0x4d1869,'table')&&_0x24b6ae(0xb!==_0x765b62['nodeType']?_0x765b62:_0x765b62['firstChild'],'tr')?_0x327343('>tbody',_0x4d1869)[0x0]||_0x4d1869:_0x4d1869;

}function _0x534a32(_0x29d642){
return _0x29d642['type']=(null!==_0x29d642['getAttribute']('type'))+'/'+_0x29d642['type'],_0x29d642;

}function _0x451ea2(_0x42a35f){
var _0x217e60=_0x4ab1da['exec'](_0x42a35f['type']);
return _0x217e60?_0x42a35f['type']=_0x217e60[0x1]:_0x42a35f['removeAttribute']('type'),_0x42a35f;

}function _0x1b3c45(_0x3902a7,_0x5d7848){
var _0x1fc877,_0x49cb3b,_0x5c6c39,_0x1f6874,_0x2d9fb8,_0x4358ed;
if(0x1===_0x5d7848['nodeType']){
if(_0x14ec45['hasData'](_0x3902a7)&&(_0x1fc877=_0x14ec45['access'](_0x3902a7),_0x49cb3b=_0x14ec45['set'](_0x5d7848,_0x1fc877),_0x4358ed=_0x1fc877['events']))for(_0x5c6c39 in(delete _0x49cb3b['handle'],_0x49cb3b['events']={

},_0x4358ed)){
_0x1fc877=0x0;
for(_0x49cb3b=_0x4358ed[_0x5c6c39]['length'];
_0x1fc877<_0x49cb3b;
_0x1fc877++)_0x327343['event']['add'](_0x5d7848,_0x5c6c39,_0x4358ed[_0x5c6c39][_0x1fc877]);

}_0x1bfc94['hasData'](_0x3902a7)&&(_0x1f6874=_0x1bfc94['access'](_0x3902a7),_0x2d9fb8=_0x327343['extend']({

},_0x1f6874),_0x1bfc94['set'](_0x5d7848,_0x2d9fb8));

}
}function _0x1b6b37(_0x1ee601,_0x5a166c,_0x58529c,_0x3521fd){
_0x5a166c=_0x13a454['apply']([],_0x5a166c);
var _0xeb258a,_0x4ba271,_0x36b483,_0x348f51,_0xd66cdf=0x0,_0x44a3e3=_0x1ee601['length'],_0x198146=_0x44a3e3-0x1,_0x48d355=_0x5a166c[0x0],_0x5d8e5a=_0x327343['isFunction'](_0x48d355);
if(_0x5d8e5a||0x1<_0x44a3e3&&'string'==typeof _0x48d355&&!_0x1eff9e['checkClone']&&_0xad7a3['test'](_0x48d355))return _0x1ee601['each'](function(_0x244ca3){
var _0x20b24f=_0x1ee601['eq'](_0x244ca3);
_0x5d8e5a&&(_0x5a166c[0x0]=_0x48d355['call'](this,_0x244ca3,_0x20b24f['html']()));
_0x1b6b37(_0x20b24f,_0x5a166c,_0x58529c,_0x3521fd);

});
if(_0x44a3e3&&(_0xeb258a=_0x4ee587(_0x5a166c,_0x1ee601[0x0]['ownerDocument'],!0x1,_0x1ee601,_0x3521fd),_0x4ba271=_0xeb258a['firstChild'],0x1===_0xeb258a['childNodes']['length']&&(_0xeb258a=_0x4ba271),_0x4ba271||_0x3521fd)){
_0x4ba271=_0x327343['map'](_0x195555(_0xeb258a,'script'),_0x534a32);
for(_0x36b483=_0x4ba271['length'];
_0xd66cdf<_0x44a3e3;
_0xd66cdf++)_0x348f51=_0xeb258a,_0xd66cdf!==_0x198146&&(_0x348f51=_0x327343['clone'](_0x348f51,!0x0,!0x0),_0x36b483&&_0x327343['merge'](_0x4ba271,_0x195555(_0x348f51,'script'))),_0x58529c['call'](_0x1ee601[_0xd66cdf],_0x348f51,_0xd66cdf);
if(_0x36b483){
_0xeb258a=_0x4ba271[_0x4ba271['length']-0x1]['ownerDocument'];
_0x327343['map'](_0x4ba271,_0x451ea2);
for(_0xd66cdf=0x0;
_0xd66cdf<_0x36b483;
_0xd66cdf++)_0x348f51=_0x4ba271[_0xd66cdf],_0x53fee1['test'](_0x348f51['type']||'')&&!_0x14ec45['access'](_0x348f51,'globalEval')&&_0x327343['contains'](_0xeb258a,_0x348f51)&&(_0x348f51['src']?_0x327343['_evalUrl']&&_0x327343['_evalUrl'](_0x348f51['src']):_0x3b6d29(_0x348f51['textContent']['replace'](_0x2daba8,''),_0xeb258a));

}
}return _0x1ee601;

}function _0x4c7823(_0x4f1ee0,_0x17b506,_0x2ef3be){
for(var _0x238d36=_0x17b506?_0x327343['filter'](_0x17b506,_0x4f1ee0):_0x4f1ee0,_0x423953=0x0;
null!=(_0x17b506=_0x238d36[_0x423953]);
_0x423953++)_0x2ef3be||0x1!==_0x17b506['nodeType']||_0x327343['cleanData'](_0x195555(_0x17b506)),_0x17b506['parentNode']&&(_0x2ef3be&&_0x327343['contains'](_0x17b506['ownerDocument'],_0x17b506)&&_0x1c74c1(_0x195555(_0x17b506,'script')),_0x17b506['parentNode']['removeChild'](_0x17b506));
return _0x4f1ee0;

}function _0x3f3c13(_0x4c8c95,_0x30478e,_0x245ccc){
var _0xc72932,_0x558531,_0x3e2ee6,_0x50a05c,_0x4a196c=_0x4c8c95['style'];
return _0x245ccc=_0x245ccc||_0x1c17c2(_0x4c8c95),_0x245ccc&&(_0x50a05c=_0x245ccc['getPropertyValue'](_0x30478e)||_0x245ccc[_0x30478e],''!==_0x50a05c||_0x327343['contains'](_0x4c8c95['ownerDocument'],_0x4c8c95)||(_0x50a05c=_0x327343['style'](_0x4c8c95,_0x30478e)),!_0x1eff9e['pixelMarginRight']()&&_0x1c300e['test'](_0x50a05c)&&_0x479498['test'](_0x30478e)&&(_0xc72932=_0x4a196c['width'],_0x558531=_0x4a196c['minWidth'],_0x3e2ee6=_0x4a196c['maxWidth'],_0x4a196c['minWidth']=_0x4a196c['maxWidth']=_0x4a196c['width']=_0x50a05c,_0x50a05c=_0x245ccc['width'],_0x4a196c['width']=_0xc72932,_0x4a196c['minWidth']=_0x558531,_0x4a196c['maxWidth']=_0x3e2ee6)),void 0x0!==_0x50a05c?_0x50a05c+'':_0x50a05c;

}function _0x475869(_0x51bf08,_0x19a299){
return{
'get':function(){
return _0x51bf08()?void delete this['get']:(this['get']=_0x19a299)['apply'](this,arguments);

}
};

}function _0x2f95c7(_0x360446){
var _0x161730=_0x327343['cssProps'][_0x360446];
if(!_0x161730){
var _0x161730=_0x327343['cssProps'],_0x216cb1;
_0x2d38ba:if(_0x216cb1=_0x360446,!(_0x216cb1 in _0x48c706)){
for(var _0x3f0f0a=_0x216cb1[0x0]['toUpperCase']()+_0x216cb1['slice'](0x1),_0x2c11d6=_0x38ca5b['length'];
_0x2c11d6--;
)if(_0x216cb1=_0x38ca5b[_0x2c11d6]+_0x3f0f0a,_0x216cb1 in _0x48c706)break _0x2d38ba;
_0x216cb1=void 0x0;

}_0x161730=_0x161730[_0x360446]=_0x216cb1||_0x360446;

}return _0x161730;

}function _0x2c6585(_0x39d32b,_0x7e7e1a,_0x19ff39){
return(_0x39d32b=_0x4cedce['exec'](_0x7e7e1a))?Math['max'](0x0,_0x39d32b[0x2]-(_0x19ff39||0x0))+(_0x39d32b[0x3]||'px'):_0x7e7e1a;

}function _0xde2b37(_0x4125e5,_0x4f890b,_0x3fe5a,_0x2b33c2,_0x4f2f6e){
var _0xba5bb0=0x0;
for(_0x4f890b=_0x3fe5a===(_0x2b33c2?'border':'content')?0x4:'width'===_0x4f890b?0x1:0x0;
0x4>_0x4f890b;
_0x4f890b+=0x2)'margin'===_0x3fe5a&&(_0xba5bb0+=_0x327343['css'](_0x4125e5,_0x3fe5a+_0x1d0982[_0x4f890b],!0x0,_0x4f2f6e)),_0x2b33c2?('content'===_0x3fe5a&&(_0xba5bb0-=_0x327343['css'](_0x4125e5,'padding'+_0x1d0982[_0x4f890b],!0x0,_0x4f2f6e)),'margin'!==_0x3fe5a&&(_0xba5bb0-=_0x327343['css'](_0x4125e5,'border'+_0x1d0982[_0x4f890b]+'Width',!0x0,_0x4f2f6e))):(_0xba5bb0+=_0x327343['css'](_0x4125e5,'padding'+_0x1d0982[_0x4f890b],!0x0,_0x4f2f6e),'padding'!==_0x3fe5a&&(_0xba5bb0+=_0x327343['css'](_0x4125e5,'border'+_0x1d0982[_0x4f890b]+'Width',!0x0,_0x4f2f6e)));
return _0xba5bb0;

}function _0x32b2ec(_0x3a0047,_0x50dbf3,_0x5b8505){
var _0x35dd37,_0xd1edc8=_0x1c17c2(_0x3a0047),_0x1de9ea=_0x3f3c13(_0x3a0047,_0x50dbf3,_0xd1edc8),_0x7c9262='border-box'===_0x327343['css'](_0x3a0047,'boxSizing',!0x1,_0xd1edc8);
return _0x1c300e['test'](_0x1de9ea)?_0x1de9ea:(_0x35dd37=_0x7c9262&&(_0x1eff9e['boxSizingReliable']()||_0x1de9ea===_0x3a0047['style'][_0x50dbf3]),'auto'===_0x1de9ea&&(_0x1de9ea=_0x3a0047['offset'+_0x50dbf3[0x0]['toUpperCase']()+_0x50dbf3['slice'](0x1)]),_0x1de9ea=parseFloat(_0x1de9ea)||0x0,_0x1de9ea+_0xde2b37(_0x3a0047,_0x50dbf3,_0x5b8505||(_0x7c9262?'border':'content'),_0x35dd37,_0xd1edc8)+'px');

}function _0x459756(_0x2ca922,_0x1355b6,_0x1b7ac7,_0x43b6d1,_0x2ec331){
return new _0x459756['prototype']['init'](_0x2ca922,_0x1355b6,_0x1b7ac7,_0x43b6d1,_0x2ec331);

}function _0x23c346(){
_0x1c2ec4&&(!0x1===_0xa4437c['hidden']&&_0x3a827d['requestAnimationFrame']?_0x3a827d['requestAnimationFrame'](_0x23c346):_0x3a827d['setTimeout'](_0x23c346,_0x327343['fx']['interval']),_0x327343['fx']['tick']());

}function _0x500e87(){
return _0x3a827d['setTimeout'](function(){
_0x512908=void 0x0;

}),_0x512908=_0x327343['now']();

}function _0x409ce2(_0x15531e,_0x4561b0){
var _0x2c5967,_0x431dc8=0x0,_0x3de922={
'height':_0x15531e
};
for(_0x4561b0=_0x4561b0?0x1:0x0;
0x4>_0x431dc8;
_0x431dc8+=0x2-_0x4561b0)_0x2c5967=_0x1d0982[_0x431dc8],_0x3de922['margin'+_0x2c5967]=_0x3de922['padding'+_0x2c5967]=_0x15531e;
return _0x4561b0&&(_0x3de922['opacity']=_0x3de922['width']=_0x15531e),_0x3de922;

}function _0x21b96d(_0x2a5edd,_0x115dfc,_0x5a354a){
for(var _0x2ceae6,_0x1f1652=(_0x472da4['tweeners'][_0x115dfc]||[])['concat'](_0x472da4['tweeners']['*']),_0x1d254d=0x0,_0x565916=_0x1f1652['length'];
_0x1d254d<_0x565916;
_0x1d254d++)if(_0x2ceae6=_0x1f1652[_0x1d254d]['call'](_0x5a354a,_0x115dfc,_0x2a5edd))return _0x2ceae6;

}function _0x472da4(_0x3c6ff4,_0x1788d3,_0x278df3){
var _0x22e623,_0x41fe16,_0x8b6baf=0x0,_0x77240=_0x472da4['prefilters']['length'],_0x27885d=_0x327343['Deferred']()['always'](function(){
delete _0x39ae10['elem'];

}),_0x39ae10=function(){
if(_0x41fe16)return!0x1;
for(var _0x1bbae8=_0x512908||_0x500e87(),_0x1bbae8=Math['max'](0x0,_0x4a8b71['startTime']+_0x4a8b71['duration']-_0x1bbae8),_0x5af5dc=0x1-(_0x1bbae8/_0x4a8b71['duration']||0x0),_0xeb63d7=0x0,_0x35b0f4=_0x4a8b71['tweens']['length'];
_0xeb63d7<_0x35b0f4;
_0xeb63d7++)_0x4a8b71['tweens'][_0xeb63d7]['run'](_0x5af5dc);
return _0x27885d['notifyWith'](_0x3c6ff4,[_0x4a8b71,_0x5af5dc,_0x1bbae8]),0x1>_0x5af5dc&&_0x35b0f4?_0x1bbae8:(_0x35b0f4||_0x27885d['notifyWith'](_0x3c6ff4,[_0x4a8b71,0x1,0x0]),_0x27885d['resolveWith'](_0x3c6ff4,[_0x4a8b71]),!0x1);

},_0x4a8b71=_0x27885d['promise']({
'elem':_0x3c6ff4,'props':_0x327343['extend']({

},_0x1788d3),'opts':_0x327343['extend'](!0x0,{
'specialEasing':{

},'easing':_0x327343['easing']['_default']
},_0x278df3),'originalProperties':_0x1788d3,'originalOptions':_0x278df3,'startTime':_0x512908||_0x500e87(),'duration':_0x278df3['duration'],'tweens':[],'createTween':function(_0x2d0113,_0x153f52){
var _0x1eddbe=_0x327343['Tween'](_0x3c6ff4,_0x4a8b71['opts'],_0x2d0113,_0x153f52,_0x4a8b71['opts']['specialEasing'][_0x2d0113]||_0x4a8b71['opts']['easing']);
return _0x4a8b71['tweens']['push'](_0x1eddbe),_0x1eddbe;

},'stop':function(_0x3d249b){
var _0x3d15ee=0x0,_0x3fffc3=_0x3d249b?_0x4a8b71['tweens']['length']:0x0;
if(_0x41fe16)return this;
for(_0x41fe16=!0x0;
_0x3d15ee<_0x3fffc3;
_0x3d15ee++)_0x4a8b71['tweens'][_0x3d15ee]['run'](0x1);
return _0x3d249b?(_0x27885d['notifyWith'](_0x3c6ff4,[_0x4a8b71,0x1,0x0]),_0x27885d['resolveWith'](_0x3c6ff4,[_0x4a8b71,_0x3d249b])):_0x27885d['rejectWith'](_0x3c6ff4,[_0x4a8b71,_0x3d249b]),this;

}
});
_0x1788d3=_0x4a8b71['props'];
_0x278df3=_0x4a8b71['opts']['specialEasing'];
var _0x54197a,_0x2d1e42,_0x1544a0,_0x3b6ec4;
for(_0x22e623 in _0x1788d3)if(_0x54197a=_0x327343['camelCase'](_0x22e623),_0x2d1e42=_0x278df3[_0x54197a],_0x1544a0=_0x1788d3[_0x22e623],Array['isArray'](_0x1544a0)&&(_0x2d1e42=_0x1544a0[0x1],_0x1544a0=_0x1788d3[_0x22e623]=_0x1544a0[0x0]),_0x22e623!==_0x54197a&&(_0x1788d3[_0x54197a]=_0x1544a0,delete _0x1788d3[_0x22e623]),_0x3b6ec4=_0x327343['cssHooks'][_0x54197a],_0x3b6ec4&&'expand'in _0x3b6ec4)for(_0x22e623 in(_0x1544a0=_0x3b6ec4['expand'](_0x1544a0),delete _0x1788d3[_0x54197a],_0x1544a0))_0x22e623 in _0x1788d3||(_0x1788d3[_0x22e623]=_0x1544a0[_0x22e623],_0x278df3[_0x22e623]=_0x2d1e42);
else _0x278df3[_0x54197a]=_0x2d1e42;
for(;
_0x8b6baf<_0x77240;
_0x8b6baf++)if(_0x22e623=_0x472da4['prefilters'][_0x8b6baf]['call'](_0x4a8b71,_0x3c6ff4,_0x1788d3,_0x4a8b71['opts']))return _0x327343['isFunction'](_0x22e623['stop'])&&(_0x327343['_queueHooks'](_0x4a8b71['elem'],_0x4a8b71['opts']['queue'])['stop']=_0x327343['proxy'](_0x22e623['stop'],_0x22e623)),_0x22e623;
return _0x327343['map'](_0x1788d3,_0x21b96d,_0x4a8b71),_0x327343['isFunction'](_0x4a8b71['opts']['start'])&&_0x4a8b71['opts']['start']['call'](_0x3c6ff4,_0x4a8b71),_0x4a8b71['progress'](_0x4a8b71['opts']['progress'])['done'](_0x4a8b71['opts']['done'],_0x4a8b71['opts']['complete'])['fail'](_0x4a8b71['opts']['fail'])['always'](_0x4a8b71['opts']['always']),_0x327343['fx']['timer'](_0x327343['extend'](_0x39ae10,{
'elem':_0x3c6ff4,'anim':_0x4a8b71,'queue':_0x4a8b71['opts']['queue']
})),_0x4a8b71;

}function _0x24c84c(_0x307b28){
return(_0x307b28['match'](_0x3e71db)||[])['join']('\x20');

}function _0x3f72a3(_0x1d4517){
return _0x1d4517['getAttribute']&&_0x1d4517['getAttribute']('class')||'';

}function _0x1a67bc(_0x454be8,_0x438701,_0x2d3dd7,_0x57d7bc){
var _0x532532;
if(Array['isArray'](_0x438701))_0x327343['each'](_0x438701,function(_0x33e18c,_0xa4bf6f){
_0x2d3dd7||_0x230593['test'](_0x454be8)?_0x57d7bc(_0x454be8,_0xa4bf6f):_0x1a67bc(_0x454be8+'['+('object'==typeof _0xa4bf6f&&null!=_0xa4bf6f?_0x33e18c:'')+']',_0xa4bf6f,_0x2d3dd7,_0x57d7bc);

});
else if(_0x2d3dd7||'object'!==_0x327343['type'](_0x438701))_0x57d7bc(_0x454be8,_0x438701);
else for(_0x532532 in _0x438701)_0x1a67bc(_0x454be8+'['+_0x532532+']',_0x438701[_0x532532],_0x2d3dd7,_0x57d7bc);

}function _0x4d5891(_0x4c4af5){
return function(_0x246e47,_0x58b0b6){
'string'!=typeof _0x246e47&&(_0x58b0b6=_0x246e47,_0x246e47='*');
var _0x26ecb2,_0x13f5e1=0x0,_0xd8cb59=_0x246e47['toLowerCase']()['match'](_0x3e71db)||[];
if(_0x327343['isFunction'](_0x58b0b6))for(;
_0x26ecb2=_0xd8cb59[_0x13f5e1++];
)'+'===_0x26ecb2[0x0]?(_0x26ecb2=_0x26ecb2['slice'](0x1)||'*',(_0x4c4af5[_0x26ecb2]=_0x4c4af5[_0x26ecb2]||[])['unshift'](_0x58b0b6)):(_0x4c4af5[_0x26ecb2]=_0x4c4af5[_0x26ecb2]||[])['push'](_0x58b0b6);

};

}function _0x28ec27(_0x4ef273,_0x38ecc3,_0xd7c3b,_0x94e4fd){
function _0xb3845a(_0x1cdb33){
var _0x15d585;
return _0xb6a9d8[_0x1cdb33]=!0x0,_0x327343['each'](_0x4ef273[_0x1cdb33]||[],function(_0x477edd,_0x1105ee){
var _0x50881e=_0x1105ee(_0x38ecc3,_0xd7c3b,_0x94e4fd);
return'string'!=typeof _0x50881e||_0x1ecb49||_0xb6a9d8[_0x50881e]?_0x1ecb49?!(_0x15d585=_0x50881e):void 0x0:(_0x38ecc3['dataTypes']['unshift'](_0x50881e),_0xb3845a(_0x50881e),!0x1);

}),_0x15d585;

}var _0xb6a9d8={

},_0x1ecb49=_0x4ef273===_0x2b65df;
return _0xb3845a(_0x38ecc3['dataTypes'][0x0])||!_0xb6a9d8['*']&&_0xb3845a('*');

}function _0x4caa75(_0x2d7725,_0x141552){
var _0x48dba,_0x2ab1bc,_0x2f75e1=_0x327343['ajaxSettings']['flatOptions']||{

};
for(_0x48dba in _0x141552)void 0x0!==_0x141552[_0x48dba]&&((_0x2f75e1[_0x48dba]?_0x2d7725:_0x2ab1bc||(_0x2ab1bc={

}))[_0x48dba]=_0x141552[_0x48dba]);
return _0x2ab1bc&&_0x327343['extend'](!0x0,_0x2d7725,_0x2ab1bc),_0x2d7725;

}var _0x2c993a=[],_0xa4437c=_0x3a827d['document'],_0x118522=Object['getPrototypeOf'],_0x224423=_0x2c993a['slice'],_0x13a454=_0x2c993a['concat'],_0x22a232=_0x2c993a['push'],_0x54a8fe=_0x2c993a['indexOf'],_0x383adb={

},_0x30256e=_0x383adb['toString'],_0x5c43b0=_0x383adb['hasOwnProperty'],_0x122fc0=_0x5c43b0['toString'],_0xc5aa2b=_0x122fc0['call'](Object),_0x1eff9e={

},_0x327343=function(_0xc2e385,_0x44f6c3){
return new _0x327343['fn']['init'](_0xc2e385,_0x44f6c3);

},_0x2fd81c=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,_0x646d6a=/^-ms-/,_0x418b48=/-([a-z])/g,_0x4d9562=function(_0x2e9f15,_0x163738){
return _0x163738['toUpperCase']();

};
_0x327343['fn']=_0x327343['prototype']={
'jquery':'3.2.1','constructor':_0x327343,'length':0x0,'toArray':function(){
return _0x224423['call'](this);

},'get':function(_0x195047){
return null==_0x195047?_0x224423['call'](this):0x0>_0x195047?this[_0x195047+this['length']]:this[_0x195047];

},'pushStack':function(_0x8359d1){
_0x8359d1=_0x327343['merge'](this['constructor'](),_0x8359d1);
return _0x8359d1['prevObject']=this,_0x8359d1;

},'each':function(_0x1805da){
return _0x327343['each'](this,_0x1805da);

},'map':function(_0x35b3db){
return this['pushStack'](_0x327343['map'](this,function(_0x31aaef,_0x1ccc70){
return _0x35b3db['call'](_0x31aaef,_0x1ccc70,_0x31aaef);

}));

},'slice':function(){
return this['pushStack'](_0x224423['apply'](this,arguments));

},'first':function(){
return this['eq'](0x0);

},'last':function(){
return this['eq'](-0x1);

},'eq':function(_0x52dbe3){
var _0x549929=this['length'];
_0x52dbe3=+_0x52dbe3+(0x0>_0x52dbe3?_0x549929:0x0);
return this['pushStack'](0x0<=_0x52dbe3&&_0x52dbe3<_0x549929?[this[_0x52dbe3]]:[]);

},'end':function(){
return this['prevObject']||this['constructor']();

},'push':_0x22a232,'sort':_0x2c993a['sort'],'splice':_0x2c993a['splice']
};
_0x327343['extend']=_0x327343['fn']['extend']=function(){
var _0x1d9731,_0x36b9cd,_0x307f66,_0x509ef6,_0x3d27de,_0x1b599c,_0x42dbbd=arguments[0x0]||{

},_0x26e949=0x1,_0x45a437=arguments['length'],_0x438fc3=!0x1;
'boolean'==typeof _0x42dbbd&&(_0x438fc3=_0x42dbbd,_0x42dbbd=arguments[_0x26e949]||{

},_0x26e949++);
'object'==typeof _0x42dbbd||_0x327343['isFunction'](_0x42dbbd)||(_0x42dbbd={

});
for(_0x26e949===_0x45a437&&(_0x42dbbd=this,_0x26e949--);
_0x26e949<_0x45a437;
_0x26e949++)if(null!=(_0x1d9731=arguments[_0x26e949]))for(_0x36b9cd in _0x1d9731)_0x307f66=_0x42dbbd[_0x36b9cd],_0x509ef6=_0x1d9731[_0x36b9cd],_0x42dbbd!==_0x509ef6&&(_0x438fc3&&_0x509ef6&&(_0x327343['isPlainObject'](_0x509ef6)||(_0x3d27de=Array['isArray'](_0x509ef6)))?(_0x3d27de?(_0x3d27de=!0x1,_0x1b599c=_0x307f66&&Array['isArray'](_0x307f66)?_0x307f66:[]):_0x1b599c=_0x307f66&&_0x327343['isPlainObject'](_0x307f66)?_0x307f66:{

},_0x42dbbd[_0x36b9cd]=_0x327343['extend'](_0x438fc3,_0x1b599c,_0x509ef6)):void 0x0!==_0x509ef6&&(_0x42dbbd[_0x36b9cd]=_0x509ef6));
return _0x42dbbd;

};
_0x327343['extend']({
'expando':'jQuery'+('3.2.1'+Math['random']())['replace'](/\D/g,''),'isReady':!0x0,'error':function(_0x18cb92){
throw Error(_0x18cb92);

},'noop':function(){

},'isFunction':function(_0x5d722c){
return'function'===_0x327343['type'](_0x5d722c);

},'isWindow':function(_0x337bd9){
return null!=_0x337bd9&&_0x337bd9===_0x337bd9['window'];

},'isNumeric':function(_0x5a708a){
var _0x35563f=_0x327343['type'](_0x5a708a);
return('number'===_0x35563f||'string'===_0x35563f)&&!isNaN(_0x5a708a-parseFloat(_0x5a708a));

},'isPlainObject':function(_0x41fbbe){
var _0x5c7866,_0x441514;
return!(!_0x41fbbe||'[object\x20Object]'!==_0x30256e['call'](_0x41fbbe))&&(!(_0x5c7866=_0x118522(_0x41fbbe))||(_0x441514=_0x5c43b0['call'](_0x5c7866,'constructor')&&_0x5c7866['constructor'],'function'==typeof _0x441514&&_0x122fc0['call'](_0x441514)===_0xc5aa2b));

},'isEmptyObject':function(_0x2469a4){
for(var _0x53bf84 in _0x2469a4)return!0x1;
return!0x0;

},'type':function(_0x2b748d){
return null==_0x2b748d?_0x2b748d+'':'object'==typeof _0x2b748d||'function'==typeof _0x2b748d?_0x383adb[_0x30256e['call'](_0x2b748d)]||'object':typeof _0x2b748d;

},'globalEval':function(_0x45adc5){
_0x3b6d29(_0x45adc5);

},'camelCase':function(_0x35683e){
return _0x35683e['replace'](_0x646d6a,'ms-')['replace'](_0x418b48,_0x4d9562);

},'each':function(_0x58285f,_0xf0cf2){
var _0x4bb007,_0x1ca975=0x0;
if(_0x2c9ed1(_0x58285f))for(_0x4bb007=_0x58285f['length'];
_0x1ca975<_0x4bb007&&!0x1!==_0xf0cf2['call'](_0x58285f[_0x1ca975],_0x1ca975,_0x58285f[_0x1ca975]);
_0x1ca975++);
else for(_0x1ca975 in _0x58285f)if(!0x1===_0xf0cf2['call'](_0x58285f[_0x1ca975],_0x1ca975,_0x58285f[_0x1ca975]))break;
return _0x58285f;

},'trim':function(_0x3ac4fb){
return null==_0x3ac4fb?'':(_0x3ac4fb+'')['replace'](_0x2fd81c,'');

},'makeArray':function(_0x357ca6,_0x20e03a){
var _0x5e6575=_0x20e03a||[];
return null!=_0x357ca6&&(_0x2c9ed1(Object(_0x357ca6))?_0x327343['merge'](_0x5e6575,'string'==typeof _0x357ca6?[_0x357ca6]:_0x357ca6):_0x22a232['call'](_0x5e6575,_0x357ca6)),_0x5e6575;

},'inArray':function(_0xd0cd71,_0x57ec20,_0x5ba739){
return null==_0x57ec20?-0x1:_0x54a8fe['call'](_0x57ec20,_0xd0cd71,_0x5ba739);

},'merge':function(_0x5ef772,_0x391092){
for(var _0x3b84d6=+_0x391092['length'],_0x22d0da=0x0,_0x3b74da=_0x5ef772['length'];
_0x22d0da<_0x3b84d6;
_0x22d0da++)_0x5ef772[_0x3b74da++]=_0x391092[_0x22d0da];
return _0x5ef772['length']=_0x3b74da,_0x5ef772;

},'grep':function(_0x57d3f1,_0x13ee9d,_0x15e711){
for(var _0x209dc7=[],_0x4db1dc=0x0,_0x284c52=_0x57d3f1['length'],_0x1d24b0=!_0x15e711;
_0x4db1dc<_0x284c52;
_0x4db1dc++)_0x15e711=!_0x13ee9d(_0x57d3f1[_0x4db1dc],_0x4db1dc),_0x15e711!==_0x1d24b0&&_0x209dc7['push'](_0x57d3f1[_0x4db1dc]);
return _0x209dc7;

},'map':function(_0x595a03,_0x20cd4a,_0x257d2c){
var _0x3cb782,_0x6c2314,_0x348beb=0x0,_0x1bd6cd=[];
if(_0x2c9ed1(_0x595a03))for(_0x3cb782=_0x595a03['length'];
_0x348beb<_0x3cb782;
_0x348beb++)_0x6c2314=_0x20cd4a(_0x595a03[_0x348beb],_0x348beb,_0x257d2c),null!=_0x6c2314&&_0x1bd6cd['push'](_0x6c2314);
else for(_0x348beb in _0x595a03)_0x6c2314=_0x20cd4a(_0x595a03[_0x348beb],_0x348beb,_0x257d2c),null!=_0x6c2314&&_0x1bd6cd['push'](_0x6c2314);
return _0x13a454['apply']([],_0x1bd6cd);

},'guid':0x1,'proxy':function(_0x5599a7,_0x141fee){
var _0xc8cdb9,_0x1cdf72,_0x37ee0a;
if('string'==typeof _0x141fee&&(_0xc8cdb9=_0x5599a7[_0x141fee],_0x141fee=_0x5599a7,_0x5599a7=_0xc8cdb9),_0x327343['isFunction'](_0x5599a7))return _0x1cdf72=_0x224423['call'](arguments,0x2),_0x37ee0a=function(){
return _0x5599a7['apply'](_0x141fee||this,_0x1cdf72['concat'](_0x224423['call'](arguments)));

},_0x37ee0a['guid']=_0x5599a7['guid']=_0x5599a7['guid']||_0x327343['guid']++,_0x37ee0a;

},'now':Date['now'],'support':_0x1eff9e
});
'function'==typeof Symbol&&(_0x327343['fn'][Symbol['iterator']]=_0x2c993a[Symbol['iterator']]);
_0x327343['each']('Boolean\x20Number\x20String\x20Function\x20Array\x20Date\x20RegExp\x20Object\x20Error\x20Symbol'['split']('\x20'),function(_0xb241b2,_0x59838f){
_0x383adb['[object\x20'+_0x59838f+']']=_0x59838f['toLowerCase']();

});
var _0xba2072,_0x49fcb4=_0x3a827d,_0x249af1=function(_0x3a4dcc,_0x2acee6,_0x11fecc,_0x12b2b0){
var _0x362fc3,_0x37c071,_0x4b30b2,_0x198976,_0x504ae4,_0x5cf35a=_0x2acee6&&_0x2acee6['ownerDocument'],_0xf7e002=_0x2acee6?_0x2acee6['nodeType']:0x9;
if(_0x11fecc=_0x11fecc||[],'string'!=typeof _0x3a4dcc||!_0x3a4dcc||0x1!==_0xf7e002&&0x9!==_0xf7e002&&0xb!==_0xf7e002)return _0x11fecc;
if(!_0x12b2b0&&((_0x2acee6?_0x2acee6['ownerDocument']||_0x2acee6:_0xc880a2)!==_0x48f3ad&&_0xb2b5b5(_0x2acee6),_0x2acee6=_0x2acee6||_0x48f3ad,_0x46e421)){
if(0xb!==_0xf7e002&&(_0x198976=_0x16716e['exec'](_0x3a4dcc)))if(_0x362fc3=_0x198976[0x1])if(0x9===_0xf7e002){
if(!(_0x37c071=_0x2acee6['getElementById'](_0x362fc3)))return _0x11fecc;
if(_0x37c071['id']===_0x362fc3)return _0x11fecc['push'](_0x37c071),_0x11fecc;

}else{
if(_0x5cf35a&&(_0x37c071=_0x5cf35a['getElementById'](_0x362fc3))&&_0x15de28(_0x2acee6,_0x37c071)&&_0x37c071['id']===_0x362fc3)return _0x11fecc['push'](_0x37c071),_0x11fecc;

}else{
if(_0x198976[0x2])return _0x5e34cc['apply'](_0x11fecc,_0x2acee6['getElementsByTagName'](_0x3a4dcc)),_0x11fecc;
if((_0x362fc3=_0x198976[0x3])&&_0x343ce['getElementsByClassName']&&_0x2acee6['getElementsByClassName'])return _0x5e34cc['apply'](_0x11fecc,_0x2acee6['getElementsByClassName'](_0x362fc3)),_0x11fecc;

}if(_0x343ce['qsa']&&!_0x2aeb70[_0x3a4dcc+'\x20']&&(!_0x24dc64||!_0x24dc64['test'](_0x3a4dcc))){
if(0x1!==_0xf7e002)_0x5cf35a=_0x2acee6,_0x504ae4=_0x3a4dcc;
else if('object'!==_0x2acee6['nodeName']['toLowerCase']()){
(_0x4b30b2=_0x2acee6['getAttribute']('id'))?_0x4b30b2=_0x4b30b2['replace'](_0x4974bf,_0x486555):_0x2acee6['setAttribute']('id',_0x4b30b2=_0x41f474);
_0x37c071=_0x31b36a(_0x3a4dcc);
for(_0x362fc3=_0x37c071['length'];
_0x362fc3--;
)_0x37c071[_0x362fc3]='#'+_0x4b30b2+'\x20'+_0x514cab(_0x37c071[_0x362fc3]);
_0x504ae4=_0x37c071['join'](',');
_0x5cf35a=_0x2b3ec3['test'](_0x3a4dcc)&&_0x1ac797(_0x2acee6['parentNode'])||_0x2acee6;

}if(_0x504ae4)try{
return _0x5e34cc['apply'](_0x11fecc,_0x5cf35a['querySelectorAll'](_0x504ae4)),_0x11fecc;

}catch(_0x11c5d3){

}finally{
_0x4b30b2===_0x41f474&&_0x2acee6['removeAttribute']('id');

}
}
}return _0x530216(_0x3a4dcc['replace'](_0x3849e8,'$1'),_0x2acee6,_0x11fecc,_0x12b2b0);

},_0x757fab=function(){
function _0x49cec9(_0x47b0e9,_0x3cd7fc){
return _0x3037ed['push'](_0x47b0e9+'\x20')>_0x2c4939['cacheLength']&&delete _0x49cec9[_0x3037ed['shift']()],_0x49cec9[_0x47b0e9+'\x20']=_0x3cd7fc;

}var _0x3037ed=[];
return _0x49cec9;

},_0x52230f=function(_0x4f1b78){
return _0x4f1b78[_0x41f474]=!0x0,_0x4f1b78;

},_0x4a9786=function(_0xf033e0){
var _0x31ffdb=_0x48f3ad['createElement']('fieldset');
try{
return!!_0xf033e0(_0x31ffdb);

}catch(_0x339709){
return!0x1;

}finally{
_0x31ffdb['parentNode']&&_0x31ffdb['parentNode']['removeChild'](_0x31ffdb);

}
},_0x105a2a=function(_0x25705b,_0xe6894c){
for(var _0x1108cd=_0x25705b['split']('|'),_0x3bd8dc=_0x1108cd['length'];
_0x3bd8dc--;
)_0x2c4939['attrHandle'][_0x1108cd[_0x3bd8dc]]=_0xe6894c;

},_0x28dc2c=function(_0x21a591,_0x30ee8d){
var _0x402d31=_0x30ee8d&&_0x21a591,_0x3c5efc=_0x402d31&&0x1===_0x21a591['nodeType']&&0x1===_0x30ee8d['nodeType']&&_0x21a591['sourceIndex']-_0x30ee8d['sourceIndex'];
if(_0x3c5efc)return _0x3c5efc;
if(_0x402d31)for(;
_0x402d31=_0x402d31['nextSibling'];
)if(_0x402d31===_0x30ee8d)return-0x1;
return _0x21a591?0x1:-0x1;

},_0x5ea44d=function(_0x5e32b8){
return function(_0x117abc){
return'input'===_0x117abc['nodeName']['toLowerCase']()&&_0x117abc['type']===_0x5e32b8;

};

},_0x1bf746=function(_0x35f254){
return function(_0x54b268){
var _0x5abb59=_0x54b268['nodeName']['toLowerCase']();
return('input'===_0x5abb59||'button'===_0x5abb59)&&_0x54b268['type']===_0x35f254;

};

},_0x41b2fc=function(_0x847e43){
return function(_0x1f160f){
return'form'in _0x1f160f?_0x1f160f['parentNode']&&!0x1===_0x1f160f['disabled']?'label'in _0x1f160f?'label'in _0x1f160f['parentNode']?_0x1f160f['parentNode']['disabled']===_0x847e43:_0x1f160f['disabled']===_0x847e43:_0x1f160f['isDisabled']===_0x847e43||_0x1f160f['isDisabled']!==!_0x847e43&&_0x4f2106(_0x1f160f)===_0x847e43:_0x1f160f['disabled']===_0x847e43:'label'in _0x1f160f&&_0x1f160f['disabled']===_0x847e43;

};

},_0x6b0786=function(_0x115685){
return _0x52230f(function(_0x6de46){
return _0x6de46=+_0x6de46,_0x52230f(function(_0x210af8,_0x6f197e){
for(var _0xf61fd7,_0x52a8ee=_0x115685([],_0x210af8['length'],_0x6de46),_0x1c45e8=_0x52a8ee['length'];
_0x1c45e8--;
)_0x210af8[_0xf61fd7=_0x52a8ee[_0x1c45e8]]&&(_0x210af8[_0xf61fd7]=!(_0x6f197e[_0xf61fd7]=_0x210af8[_0xf61fd7]));

});

});

},_0x1ac797=function(_0x164a9e){
return _0x164a9e&&'undefined'!=typeof _0x164a9e['getElementsByTagName']&&_0x164a9e;

},_0x14da33=function(){

},_0x514cab=function(_0x496d39){
for(var _0x1c6585=0x0,_0x4ebfd4=_0x496d39['length'],_0x65dc22='';
_0x1c6585<_0x4ebfd4;
_0x1c6585++)_0x65dc22+=_0x496d39[_0x1c6585]['value'];
return _0x65dc22;

},_0x3bb2e0=function(_0x3fee9c,_0x401607,_0x4d4a7f){
var _0x31b40a=_0x401607['dir'],_0x580e00=_0x401607['next'],_0x18a31f=_0x580e00||_0x31b40a,_0x3d3d56=_0x4d4a7f&&'parentNode'===_0x18a31f,_0x1c3bac=_0x321014++;
return _0x401607['first']?function(_0x4a49f7,_0x347bd3,_0x175678){
for(;
_0x4a49f7=_0x4a49f7[_0x31b40a];
)if(0x1===_0x4a49f7['nodeType']||_0x3d3d56)return _0x3fee9c(_0x4a49f7,_0x347bd3,_0x175678);
return!0x1;

}:function(_0x1d3432,_0x4856bb,_0x5bd2fa){
var _0x5b4c67,_0x438319,_0x133bb3,_0x32714b=[_0x19b84a,_0x1c3bac];
if(_0x5bd2fa)for(;
_0x1d3432=_0x1d3432[_0x31b40a];
){
if((0x1===_0x1d3432['nodeType']||_0x3d3d56)&&_0x3fee9c(_0x1d3432,_0x4856bb,_0x5bd2fa))return!0x0;

}else for(;
_0x1d3432=_0x1d3432[_0x31b40a];
)if(0x1===_0x1d3432['nodeType']||_0x3d3d56)if(_0x133bb3=_0x1d3432[_0x41f474]||(_0x1d3432[_0x41f474]={

}),_0x438319=_0x133bb3[_0x1d3432['uniqueID']]||(_0x133bb3[_0x1d3432['uniqueID']]={

}),_0x580e00&&_0x580e00===_0x1d3432['nodeName']['toLowerCase']())_0x1d3432=_0x1d3432[_0x31b40a]||_0x1d3432;
else{
if((_0x5b4c67=_0x438319[_0x18a31f])&&_0x5b4c67[0x0]===_0x19b84a&&_0x5b4c67[0x1]===_0x1c3bac)return _0x32714b[0x2]=_0x5b4c67[0x2];
if(_0x438319[_0x18a31f]=_0x32714b,_0x32714b[0x2]=_0x3fee9c(_0x1d3432,_0x4856bb,_0x5bd2fa))return!0x0;

}return!0x1;

};

},_0x4d12cb=function(_0x48c5aa){
return 0x1<_0x48c5aa['length']?function(_0xb88f25,_0x2eeaa6,_0x2c58e2){
for(var _0xcde8b6=_0x48c5aa['length'];
_0xcde8b6--;
)if(!_0x48c5aa[_0xcde8b6](_0xb88f25,_0x2eeaa6,_0x2c58e2))return!0x1;
return!0x0;

}:_0x48c5aa[0x0];

},_0x3de320=function(_0x8e06cc,_0x380ec3,_0x5bbdc9,_0x4396eb,_0xbec3b1){
for(var _0x6c8c64,_0x11db69=[],_0x2b6775=0x0,_0x4afe5d=_0x8e06cc['length'],_0x255e1e=null!=_0x380ec3;
_0x2b6775<_0x4afe5d;
_0x2b6775++)(_0x6c8c64=_0x8e06cc[_0x2b6775])&&(_0x5bbdc9&&!_0x5bbdc9(_0x6c8c64,_0x4396eb,_0xbec3b1)||(_0x11db69['push'](_0x6c8c64),_0x255e1e&&_0x380ec3['push'](_0x2b6775)));
return _0x11db69;

},_0x4baa70=function(_0x20e03f,_0xbad0fa,_0x45b195,_0x4d7270,_0x3d774d,_0x2a2b10){
return _0x4d7270&&!_0x4d7270[_0x41f474]&&(_0x4d7270=_0x4baa70(_0x4d7270)),_0x3d774d&&!_0x3d774d[_0x41f474]&&(_0x3d774d=_0x4baa70(_0x3d774d,_0x2a2b10)),_0x52230f(function(_0x41b5f9,_0x568d79,_0xe8112a,_0x4dd1a3){
var _0x50bb95,_0x42718f,_0x4ef457=[],_0xf416e8=[],_0x10ed6d=_0x568d79['length'],_0x2bf264;
if(!(_0x2bf264=_0x41b5f9)){
_0x2bf264=_0xbad0fa||'*';
for(var _0x3900d4=_0xe8112a['nodeType']?[_0xe8112a]:_0xe8112a,_0x2c064e=[],_0x247c45=0x0,_0x3ae062=_0x3900d4['length'];
_0x247c45<_0x3ae062;
_0x247c45++)_0x249af1(_0x2bf264,_0x3900d4[_0x247c45],_0x2c064e);
_0x2bf264=_0x2c064e;

}_0x2bf264=!_0x20e03f||!_0x41b5f9&&_0xbad0fa?_0x2bf264:_0x3de320(_0x2bf264,_0x4ef457,_0x20e03f,_0xe8112a,_0x4dd1a3);
_0x3900d4=_0x45b195?_0x3d774d||(_0x41b5f9?_0x20e03f:_0x10ed6d||_0x4d7270)?[]:_0x568d79:_0x2bf264;
if(_0x45b195&&_0x45b195(_0x2bf264,_0x3900d4,_0xe8112a,_0x4dd1a3),_0x4d7270){
_0x50bb95=_0x3de320(_0x3900d4,_0xf416e8);
_0x4d7270(_0x50bb95,[],_0xe8112a,_0x4dd1a3);
for(_0xe8112a=_0x50bb95['length'];
_0xe8112a--;
)(_0x42718f=_0x50bb95[_0xe8112a])&&(_0x3900d4[_0xf416e8[_0xe8112a]]=!(_0x2bf264[_0xf416e8[_0xe8112a]]=_0x42718f));

}if(_0x41b5f9){
if(_0x3d774d||_0x20e03f){
if(_0x3d774d){
_0x50bb95=[];
for(_0xe8112a=_0x3900d4['length'];
_0xe8112a--;
)(_0x42718f=_0x3900d4[_0xe8112a])&&_0x50bb95['push'](_0x2bf264[_0xe8112a]=_0x42718f);
_0x3d774d(null,_0x3900d4=[],_0x50bb95,_0x4dd1a3);

}for(_0xe8112a=_0x3900d4['length'];
_0xe8112a--;
)(_0x42718f=_0x3900d4[_0xe8112a])&&-0x1<(_0x50bb95=_0x3d774d?_0x580c76(_0x41b5f9,_0x42718f):_0x4ef457[_0xe8112a])&&(_0x41b5f9[_0x50bb95]=!(_0x568d79[_0x50bb95]=_0x42718f));

}
}else _0x3900d4=_0x3de320(_0x3900d4===_0x568d79?_0x3900d4['splice'](_0x10ed6d,_0x3900d4['length']):_0x3900d4),_0x3d774d?_0x3d774d(null,_0x568d79,_0x3900d4,_0x4dd1a3):_0x5e34cc['apply'](_0x568d79,_0x3900d4);

});

},_0x1a7672=function(_0x111513){
var _0x3f690b,_0x115cb8,_0x37aa45,_0x4d0933=_0x111513['length'],_0x35ddc2=_0x2c4939['relative'][_0x111513[0x0]['type']];
_0x115cb8=_0x35ddc2||_0x2c4939['relative']['\x20'];
for(var _0x25ed4d=_0x35ddc2?0x1:0x0,_0x1e2de5=_0x3bb2e0(function(_0x4e2a34){
return _0x4e2a34===_0x3f690b;

},_0x115cb8,!0x0),_0x2f62cb=_0x3bb2e0(function(_0x382cd2){
return-0x1<_0x580c76(_0x3f690b,_0x382cd2);

},_0x115cb8,!0x0),_0x144cf3=[function(_0x1e7835,_0x2fb238,_0x56df80){
_0x1e7835=!_0x35ddc2&&(_0x56df80||_0x2fb238!==_0x4480d8)||((_0x3f690b=_0x2fb238)['nodeType']?_0x1e2de5(_0x1e7835,_0x2fb238,_0x56df80):_0x2f62cb(_0x1e7835,_0x2fb238,_0x56df80));
return _0x3f690b=null,_0x1e7835;

}];
_0x25ed4d<_0x4d0933;
_0x25ed4d++)if(_0x115cb8=_0x2c4939['relative'][_0x111513[_0x25ed4d]['type']])_0x144cf3=[_0x3bb2e0(_0x4d12cb(_0x144cf3),_0x115cb8)];
else{
if(_0x115cb8=_0x2c4939['filter'][_0x111513[_0x25ed4d]['type']]['apply'](null,_0x111513[_0x25ed4d]['matches']),_0x115cb8[_0x41f474]){
for(_0x37aa45=++_0x25ed4d;
_0x37aa45<_0x4d0933&&!_0x2c4939['relative'][_0x111513[_0x37aa45]['type']];
_0x37aa45++);
return _0x4baa70(0x1<_0x25ed4d&&_0x4d12cb(_0x144cf3),0x1<_0x25ed4d&&_0x514cab(_0x111513['slice'](0x0,_0x25ed4d-0x1)['concat']({
'value':'\x20'===_0x111513[_0x25ed4d-0x2]['type']?'*':''
}))['replace'](_0x3849e8,'$1'),_0x115cb8,_0x25ed4d<_0x37aa45&&_0x1a7672(_0x111513['slice'](_0x25ed4d,_0x37aa45)),_0x37aa45<_0x4d0933&&_0x1a7672(_0x111513=_0x111513['slice'](_0x37aa45)),_0x37aa45<_0x4d0933&&_0x514cab(_0x111513));

}_0x144cf3['push'](_0x115cb8);

}return _0x4d12cb(_0x144cf3);

},_0x266a4c,_0x343ce,_0x2c4939,_0x443522,_0x55ceca,_0x31b36a,_0x4b89bf,_0x530216,_0x4480d8,_0x8b3adb,_0x45029e,_0xb2b5b5,_0x48f3ad,_0x162248,_0x46e421,_0x24dc64,_0x6bd95e,_0x40e30d,_0x15de28,_0x41f474='sizzle'+0x1*new Date(),_0xc880a2=_0x49fcb4['document'],_0x19b84a=0x0,_0x321014=0x0,_0x247390=_0x757fab(),_0x191aca=_0x757fab(),_0x2aeb70=_0x757fab(),_0x198418=function(_0x2f1936,_0x38e70e){
return _0x2f1936===_0x38e70e&&(_0x45029e=!0x0),0x0;

},_0x2b9988={

}['hasOwnProperty'],_0x3c059d=[],_0x2aeb90=_0x3c059d['pop'],_0xeefa7d=_0x3c059d['push'],_0x5e34cc=_0x3c059d['push'],_0x45082f=_0x3c059d['slice'],_0x580c76=function(_0x38a91b,_0x3efbc0){
for(var _0xc3b777=0x0,_0x407aa1=_0x38a91b['length'];
_0xc3b777<_0x407aa1;
_0xc3b777++)if(_0x38a91b[_0xc3b777]===_0x3efbc0)return _0xc3b777;
return-0x1;

},_0x1d3b3f=/[\x20\t\r\n\f]+/g,_0x3849e8=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,_0x53ce35=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,_0x64693d=/^[\x20\t\r\n\f]*([>+~]|[\x20\t\r\n\f])[\x20\t\r\n\f]*/,_0x5b4e28=/=[\x20\t\r\n\f]*([^\]'"]*?)[\x20\t\r\n\f]*\]/g,_0x4376dc=RegExp(':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),_0x13ab16=/^(?:\\.|[\w-]|[^\x00-\xa0])+$/,_0x189fcd={
'ID':/^#((?:\\.|[\w-]|[^\x00-\xa0])+)/,'CLASS':/^\.((?:\\.|[\w-]|[^\x00-\xa0])+)/,'TAG':/^((?:\\.|[\w-]|[^\x00-\xa0])+|[*])/,'ATTR':RegExp('^\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c]'),'PSEUDO':RegExp('^:((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)'),'CHILD':RegExp('^:(only|first|last|nth|nth-last)-(child|of-type)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*(even|odd|(([+-]|)(\x5cd*)n|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:([+-]|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(\x5cd+)|))[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)','i'),'bool':RegExp('^(?:checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)$','i'),'needsContext':RegExp('^[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\x5c([\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:-\x5cd)?\x5cd*)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c)|)(?=[^-]|$)','i')
},_0x16935a=/^(?:input|select|textarea|button)$/i,_0x4e3eb5=/^h\d$/i,_0x532eb1=/^[^{
]+\{
\s*\[native \w/,_0x16716e=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,_0x2b3ec3=/[+~]/,_0x359399=/\\([\da-f]{
1,6
}[\x20\t\r\n\f]?|([\x20\t\r\n\f])|.)/ig,_0x9e28f=function(_0x44e592,_0x4fd5eb,_0x4e626a){
_0x44e592='0x'+_0x4fd5eb-0x10000;
return _0x44e592!==_0x44e592||_0x4e626a?_0x4fd5eb:0x0>_0x44e592?String['fromCharCode'](_0x44e592+0x10000):String['fromCharCode'](_0x44e592>>0xa|0xd800,0x3ff&_0x44e592|0xdc00);

},_0x4974bf=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,_0x486555=function(_0x1d5f10,_0x43935c){
return _0x43935c?' '===_0x1d5f10?'�':_0x1d5f10['slice'](0x0,-0x1)+'\x5c'+_0x1d5f10['charCodeAt'](_0x1d5f10['length']-0x1)['toString'](0x10)+'\x20':'\x5c'+_0x1d5f10;

},_0x2e1ca8=function(){
_0xb2b5b5();

},_0x4f2106=_0x3bb2e0(function(_0x1c9f20){
return!0x0===_0x1c9f20['disabled']&&('form'in _0x1c9f20||'label'in _0x1c9f20);

},{
'dir':'parentNode','next':'legend'
});
try{
_0x5e34cc['apply'](_0x3c059d=_0x45082f['call'](_0xc880a2['childNodes']),_0xc880a2['childNodes']),_0x3c059d[_0xc880a2['childNodes']['length']]['nodeType'];

}catch(_0x2a1874){
_0x5e34cc={
'apply':_0x3c059d['length']?function(_0x13d75e,_0x9beed6){
_0xeefa7d['apply'](_0x13d75e,_0x45082f['call'](_0x9beed6));

}:function(_0x73ec6b,_0x396712){
for(var _0x4b8414=_0x73ec6b['length'],_0x431a0d=0x0;
_0x73ec6b[_0x4b8414++]=_0x396712[_0x431a0d++];
);
_0x73ec6b['length']=_0x4b8414-0x1;

}
};

}_0x343ce=_0x249af1['support']={

};
_0x55ceca=_0x249af1['isXML']=function(_0x49d710){
_0x49d710=_0x49d710&&(_0x49d710['ownerDocument']||_0x49d710)['documentElement'];
return!!_0x49d710&&'HTML'!==_0x49d710['nodeName'];

};
_0xb2b5b5=_0x249af1['setDocument']=function(_0x11aed3){
var _0x657492,_0x598fe0;
_0x11aed3=_0x11aed3?_0x11aed3['ownerDocument']||_0x11aed3:_0xc880a2;
return _0x11aed3!==_0x48f3ad&&0x9===_0x11aed3['nodeType']&&_0x11aed3['documentElement']?(_0x48f3ad=_0x11aed3,_0x162248=_0x48f3ad['documentElement'],_0x46e421=!_0x55ceca(_0x48f3ad),_0xc880a2!==_0x48f3ad&&(_0x598fe0=_0x48f3ad['defaultView'])&&_0x598fe0['top']!==_0x598fe0&&(_0x598fe0['addEventListener']?_0x598fe0['addEventListener']('unload',_0x2e1ca8,!0x1):_0x598fe0['attachEvent']&&_0x598fe0['attachEvent']('onunload',_0x2e1ca8)),_0x343ce['attributes']=_0x4a9786(function(_0x20230d){
return _0x20230d['className']='i',!_0x20230d['getAttribute']('className');

}),_0x343ce['getElementsByTagName']=_0x4a9786(function(_0x111dfd){
return _0x111dfd['appendChild'](_0x48f3ad['createComment']('')),!_0x111dfd['getElementsByTagName']('*')['length'];

}),_0x343ce['getElementsByClassName']=_0x532eb1['test'](_0x48f3ad['getElementsByClassName']),_0x343ce['getById']=_0x4a9786(function(_0xabf78){
return _0x162248['appendChild'](_0xabf78)['id']=_0x41f474,!_0x48f3ad['getElementsByName']||!_0x48f3ad['getElementsByName'](_0x41f474)['length'];

}),_0x343ce['getById']?(_0x2c4939['filter']['ID']=function(_0x228ca2){
var _0x7318de=_0x228ca2['replace'](_0x359399,_0x9e28f);
return function(_0x386067){
return _0x386067['getAttribute']('id')===_0x7318de;

};

},_0x2c4939['find']['ID']=function(_0xf59eea,_0x7b66cf){
if('undefined'!=typeof _0x7b66cf['getElementById']&&_0x46e421){
var _0x5812e6=_0x7b66cf['getElementById'](_0xf59eea);
return _0x5812e6?[_0x5812e6]:[];

}
}):(_0x2c4939['filter']['ID']=function(_0x36b2e6){
var _0x39f2f7=_0x36b2e6['replace'](_0x359399,_0x9e28f);
return function(_0x1eea0d){
return(_0x1eea0d='undefined'!=typeof _0x1eea0d['getAttributeNode']&&_0x1eea0d['getAttributeNode']('id'))&&_0x1eea0d['value']===_0x39f2f7;

};

},_0x2c4939['find']['ID']=function(_0x5baea2,_0x32c9af){
if('undefined'!=typeof _0x32c9af['getElementById']&&_0x46e421){
var _0x10adbe,_0x48156e,_0x37ec55,_0x24185b=_0x32c9af['getElementById'](_0x5baea2);
if(_0x24185b){
if(_0x10adbe=_0x24185b['getAttributeNode']('id'),_0x10adbe&&_0x10adbe['value']===_0x5baea2)return[_0x24185b];
_0x37ec55=_0x32c9af['getElementsByName'](_0x5baea2);
for(_0x48156e=0x0;
_0x24185b=_0x37ec55[_0x48156e++];
)if(_0x10adbe=_0x24185b['getAttributeNode']('id'),_0x10adbe&&_0x10adbe['value']===_0x5baea2)return[_0x24185b];

}return[];

}
}),_0x2c4939['find']['TAG']=_0x343ce['getElementsByTagName']?function(_0x332a1d,_0x450468){
return'undefined'!=typeof _0x450468['getElementsByTagName']?_0x450468['getElementsByTagName'](_0x332a1d):_0x343ce['qsa']?_0x450468['querySelectorAll'](_0x332a1d):void 0x0;

}:function(_0xa86a30,_0x28dc84){
var _0x122df6,_0x53c0ae=[],_0x4524ba=0x0,_0x439c9f=_0x28dc84['getElementsByTagName'](_0xa86a30);
if('*'===_0xa86a30){
for(;
_0x122df6=_0x439c9f[_0x4524ba++];
)0x1===_0x122df6['nodeType']&&_0x53c0ae['push'](_0x122df6);
return _0x53c0ae;

}return _0x439c9f;

},_0x2c4939['find']['CLASS']=_0x343ce['getElementsByClassName']&&function(_0x363a80,_0x456e4e){
if('undefined'!=typeof _0x456e4e['getElementsByClassName']&&_0x46e421)return _0x456e4e['getElementsByClassName'](_0x363a80);

},_0x6bd95e=[],_0x24dc64=[],(_0x343ce['qsa']=_0x532eb1['test'](_0x48f3ad['querySelectorAll']))&&(_0x4a9786(function(_0x4e0e59){
_0x162248['appendChild'](_0x4e0e59)['innerHTML']='<a\x20id=\x27'+_0x41f474+'\x27></a><select\x20id=\x27'+_0x41f474+'-\x0d\x5c\x27\x20msallowcapture=\x27\x27><option\x20selected=\x27\x27></option></select>';
_0x4e0e59['querySelectorAll']('[msallowcapture^=\x27\x27]')['length']&&_0x24dc64['push']('[*^$]=[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27\x27|\x22\x22)');
_0x4e0e59['querySelectorAll']('[selected]')['length']||_0x24dc64['push']('\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:value|checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped)');
_0x4e0e59['querySelectorAll']('[id~='+_0x41f474+'-]')['length']||_0x24dc64['push']('~=');
_0x4e0e59['querySelectorAll'](':checked')['length']||_0x24dc64['push'](':checked');
_0x4e0e59['querySelectorAll']('a#'+_0x41f474+'+*')['length']||_0x24dc64['push']('.#.+[+~]');

}),_0x4a9786(function(_0xaee1bf){
_0xaee1bf['innerHTML']='<a\x20href=\x27\x27\x20disabled=\x27disabled\x27></a><select\x20disabled=\x27disabled\x27><option/></select>';
var _0x12cef5=_0x48f3ad['createElement']('input');
_0x12cef5['setAttribute']('type','hidden');
_0xaee1bf['appendChild'](_0x12cef5)['setAttribute']('name','D');
_0xaee1bf['querySelectorAll']('[name=d]')['length']&&_0x24dc64['push']('name[\x5cx20\x5ct\x5cr\x5cn\x5cf]*[*^$|!~]?=');
0x2!==_0xaee1bf['querySelectorAll'](':enabled')['length']&&_0x24dc64['push'](':enabled',':disabled');
_0x162248['appendChild'](_0xaee1bf)['disabled']=!0x0;
0x2!==_0xaee1bf['querySelectorAll'](':disabled')['length']&&_0x24dc64['push'](':enabled',':disabled');
_0xaee1bf['querySelectorAll']('*,:x');
_0x24dc64['push'](',.*:');

})),(_0x343ce['matchesSelector']=_0x532eb1['test'](_0x40e30d=_0x162248['matches']||_0x162248['webkitMatchesSelector']||_0x162248['mozMatchesSelector']||_0x162248['oMatchesSelector']||_0x162248['msMatchesSelector']))&&_0x4a9786(function(_0x687ab6){
_0x343ce['disconnectedMatch']=_0x40e30d['call'](_0x687ab6,'*');
_0x40e30d['call'](_0x687ab6,'[s!=\x27\x27]:x');
_0x6bd95e['push']('!=',':((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:\x5c(((\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22)|((?:\x5c\x5c.|[^\x5c\x5c()[\x5c]]|\x5c[[\x5cx20\x5ct\x5cr\x5cn\x5cf]*((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+)(?:[\x5cx20\x5ct\x5cr\x5cn\x5cf]*([*^$|!~]?=)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*(?:\x27((?:\x5c\x5c.|[^\x5c\x5c\x27])*)\x27|\x22((?:\x5c\x5c.|[^\x5c\x5c\x22])*)\x22|((?:\x5c\x5c.|[\x5cw-]|[^ -\x5cxa0])+))|)[\x5cx20\x5ct\x5cr\x5cn\x5cf]*\x5c])*)|.*)\x5c)|)');

}),_0x24dc64=_0x24dc64['length']&&RegExp(_0x24dc64['join']('|')),_0x6bd95e=_0x6bd95e['length']&&RegExp(_0x6bd95e['join']('|')),_0x657492=_0x532eb1['test'](_0x162248['compareDocumentPosition']),_0x15de28=_0x657492||_0x532eb1['test'](_0x162248['contains'])?function(_0x2e246f,_0x55af4b){
var _0x1f3173=0x9===_0x2e246f['nodeType']?_0x2e246f['documentElement']:_0x2e246f,_0x5b6cd2=_0x55af4b&&_0x55af4b['parentNode'];
return _0x2e246f===_0x5b6cd2||!(!_0x5b6cd2||0x1!==_0x5b6cd2['nodeType']||!(_0x1f3173['contains']?_0x1f3173['contains'](_0x5b6cd2):_0x2e246f['compareDocumentPosition']&&0x10&_0x2e246f['compareDocumentPosition'](_0x5b6cd2)));

}:function(_0x42eb4f,_0x41d0ca){
if(_0x41d0ca)for(;
_0x41d0ca=_0x41d0ca['parentNode'];
)if(_0x41d0ca===_0x42eb4f)return!0x0;
return!0x1;

},_0x198418=_0x657492?function(_0x564718,_0x1d53a6){
if(_0x564718===_0x1d53a6)return _0x45029e=!0x0,0x0;
var _0x121a7d=!_0x564718['compareDocumentPosition']-!_0x1d53a6['compareDocumentPosition'];
return _0x121a7d?_0x121a7d:(_0x121a7d=(_0x564718['ownerDocument']||_0x564718)===(_0x1d53a6['ownerDocument']||_0x1d53a6)?_0x564718['compareDocumentPosition'](_0x1d53a6):0x1,0x1&_0x121a7d||!_0x343ce['sortDetached']&&_0x1d53a6['compareDocumentPosition'](_0x564718)===_0x121a7d?_0x564718===_0x48f3ad||_0x564718['ownerDocument']===_0xc880a2&&_0x15de28(_0xc880a2,_0x564718)?-0x1:_0x1d53a6===_0x48f3ad||_0x1d53a6['ownerDocument']===_0xc880a2&&_0x15de28(_0xc880a2,_0x1d53a6)?0x1:_0x8b3adb?_0x580c76(_0x8b3adb,_0x564718)-_0x580c76(_0x8b3adb,_0x1d53a6):0x0:0x4&_0x121a7d?-0x1:0x1);

}:function(_0x1c3fdf,_0x1fe8bd){
if(_0x1c3fdf===_0x1fe8bd)return _0x45029e=!0x0,0x0;
var _0x53d61b,_0x128265=0x0;
_0x53d61b=_0x1c3fdf['parentNode'];
var _0x168970=_0x1fe8bd['parentNode'],_0x4d3df5=[_0x1c3fdf],_0x25af13=[_0x1fe8bd];
if(!_0x53d61b||!_0x168970)return _0x1c3fdf===_0x48f3ad?-0x1:_0x1fe8bd===_0x48f3ad?0x1:_0x53d61b?-0x1:_0x168970?0x1:_0x8b3adb?_0x580c76(_0x8b3adb,_0x1c3fdf)-_0x580c76(_0x8b3adb,_0x1fe8bd):0x0;
if(_0x53d61b===_0x168970)return _0x28dc2c(_0x1c3fdf,_0x1fe8bd);
for(_0x53d61b=_0x1c3fdf;
_0x53d61b=_0x53d61b['parentNode'];
)_0x4d3df5['unshift'](_0x53d61b);
for(_0x53d61b=_0x1fe8bd;
_0x53d61b=_0x53d61b['parentNode'];
)_0x25af13['unshift'](_0x53d61b);
for(;
_0x4d3df5[_0x128265]===_0x25af13[_0x128265];
)_0x128265++;
return _0x128265?_0x28dc2c(_0x4d3df5[_0x128265],_0x25af13[_0x128265]):_0x4d3df5[_0x128265]===_0xc880a2?-0x1:_0x25af13[_0x128265]===_0xc880a2?0x1:0x0;

},_0x48f3ad):_0x48f3ad;

};
_0x249af1['matches']=function(_0x13205e,_0x1dbca1){
return _0x249af1(_0x13205e,null,null,_0x1dbca1);

};
_0x249af1['matchesSelector']=function(_0x43f2ba,_0x570f8d){
if((_0x43f2ba['ownerDocument']||_0x43f2ba)!==_0x48f3ad&&_0xb2b5b5(_0x43f2ba),_0x570f8d=_0x570f8d['replace'](_0x5b4e28,'=\x27$1\x27]'),_0x343ce['matchesSelector']&&_0x46e421&&!_0x2aeb70[_0x570f8d+'\x20']&&(!_0x6bd95e||!_0x6bd95e['test'](_0x570f8d))&&(!_0x24dc64||!_0x24dc64['test'](_0x570f8d)))try{
var _0x9a3ff0=_0x40e30d['call'](_0x43f2ba,_0x570f8d);
if(_0x9a3ff0||_0x343ce['disconnectedMatch']||_0x43f2ba['document']&&0xb!==_0x43f2ba['document']['nodeType'])return _0x9a3ff0;

}catch(_0x24cd83){

}return 0x0<_0x249af1(_0x570f8d,_0x48f3ad,null,[_0x43f2ba])['length'];

};
_0x249af1['contains']=function(_0x51694d,_0x18d0e0){
return(_0x51694d['ownerDocument']||_0x51694d)!==_0x48f3ad&&_0xb2b5b5(_0x51694d),_0x15de28(_0x51694d,_0x18d0e0);

};
_0x249af1['attr']=function(_0xfa15c1,_0x710b2){
(_0xfa15c1['ownerDocument']||_0xfa15c1)!==_0x48f3ad&&_0xb2b5b5(_0xfa15c1);
var _0x58bf1e=_0x2c4939['attrHandle'][_0x710b2['toLowerCase']()],_0x58bf1e=_0x58bf1e&&_0x2b9988['call'](_0x2c4939['attrHandle'],_0x710b2['toLowerCase']())?_0x58bf1e(_0xfa15c1,_0x710b2,!_0x46e421):void 0x0;
return void 0x0!==_0x58bf1e?_0x58bf1e:_0x343ce['attributes']||!_0x46e421?_0xfa15c1['getAttribute'](_0x710b2):(_0x58bf1e=_0xfa15c1['getAttributeNode'](_0x710b2))&&_0x58bf1e['specified']?_0x58bf1e['value']:null;

};
_0x249af1['escape']=function(_0x43ccd8){
return(_0x43ccd8+'')['replace'](_0x4974bf,_0x486555);

};
_0x249af1['error']=function(_0x5525ce){
throw Error('Syntax\x20error,\x20unrecognized\x20expression:\x20'+_0x5525ce);

};
_0x249af1['uniqueSort']=function(_0x1f2d9f){
var _0x359205,_0x3af95f=[],_0x8fd9dd=0x0,_0x227375=0x0;
if(_0x45029e=!_0x343ce['detectDuplicates'],_0x8b3adb=!_0x343ce['sortStable']&&_0x1f2d9f['slice'](0x0),_0x1f2d9f['sort'](_0x198418),_0x45029e){
for(;
_0x359205=_0x1f2d9f[_0x227375++];
)_0x359205===_0x1f2d9f[_0x227375]&&(_0x8fd9dd=_0x3af95f['push'](_0x227375));
for(;
_0x8fd9dd--;
)_0x1f2d9f['splice'](_0x3af95f[_0x8fd9dd],0x1);

}return _0x8b3adb=null,_0x1f2d9f;

};
_0x443522=_0x249af1['getText']=function(_0x473ee7){
var _0x4ecc38,_0x479654='',_0x43db21=0x0;
if(_0x4ecc38=_0x473ee7['nodeType'])if(0x1===_0x4ecc38||0x9===_0x4ecc38||0xb===_0x4ecc38){
if('string'==typeof _0x473ee7['textContent'])return _0x473ee7['textContent'];
for(_0x473ee7=_0x473ee7['firstChild'];
_0x473ee7;
_0x473ee7=_0x473ee7['nextSibling'])_0x479654+=_0x443522(_0x473ee7);

}else{
if(0x3===_0x4ecc38||0x4===_0x4ecc38)return _0x473ee7['nodeValue'];

}else for(;
_0x4ecc38=_0x473ee7[_0x43db21++];
)_0x479654+=_0x443522(_0x4ecc38);
return _0x479654;

};
_0x2c4939=_0x249af1['selectors']={
'cacheLength':0x32,'createPseudo':_0x52230f,'match':_0x189fcd,'attrHandle':{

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
'ATTR':function(_0x3ddabd){
return _0x3ddabd[0x1]=_0x3ddabd[0x1]['replace'](_0x359399,_0x9e28f),_0x3ddabd[0x3]=(_0x3ddabd[0x3]||_0x3ddabd[0x4]||_0x3ddabd[0x5]||'')['replace'](_0x359399,_0x9e28f),'~='===_0x3ddabd[0x2]&&(_0x3ddabd[0x3]='\x20'+_0x3ddabd[0x3]+'\x20'),_0x3ddabd['slice'](0x0,0x4);

},'CHILD':function(_0x4b0fb8){
return _0x4b0fb8[0x1]=_0x4b0fb8[0x1]['toLowerCase'](),'nth'===_0x4b0fb8[0x1]['slice'](0x0,0x3)?(_0x4b0fb8[0x3]||_0x249af1['error'](_0x4b0fb8[0x0]),_0x4b0fb8[0x4]=+(_0x4b0fb8[0x4]?_0x4b0fb8[0x5]+(_0x4b0fb8[0x6]||0x1):0x2*('even'===_0x4b0fb8[0x3]||'odd'===_0x4b0fb8[0x3])),_0x4b0fb8[0x5]=+(_0x4b0fb8[0x7]+_0x4b0fb8[0x8]||'odd'===_0x4b0fb8[0x3])):_0x4b0fb8[0x3]&&_0x249af1['error'](_0x4b0fb8[0x0]),_0x4b0fb8;

},'PSEUDO':function(_0x1be279){
var _0xfd8cb5,_0x326cf2=!_0x1be279[0x6]&&_0x1be279[0x2];
return _0x189fcd['CHILD']['test'](_0x1be279[0x0])?null:(_0x1be279[0x3]?_0x1be279[0x2]=_0x1be279[0x4]||_0x1be279[0x5]||'':_0x326cf2&&_0x4376dc['test'](_0x326cf2)&&(_0xfd8cb5=_0x31b36a(_0x326cf2,!0x0))&&(_0xfd8cb5=_0x326cf2['indexOf'](')',_0x326cf2['length']-_0xfd8cb5)-_0x326cf2['length'])&&(_0x1be279[0x0]=_0x1be279[0x0]['slice'](0x0,_0xfd8cb5),_0x1be279[0x2]=_0x326cf2['slice'](0x0,_0xfd8cb5)),_0x1be279['slice'](0x0,0x3));

}
},'filter':{
'TAG':function(_0x44c707){
var _0x40b612=_0x44c707['replace'](_0x359399,_0x9e28f)['toLowerCase']();
return'*'===_0x44c707?function(){
return!0x0;

}:function(_0x34490f){
return _0x34490f['nodeName']&&_0x34490f['nodeName']['toLowerCase']()===_0x40b612;

};

},'CLASS':function(_0x19a1be){
var _0x571d78=_0x247390[_0x19a1be+'\x20'];
return _0x571d78||(_0x571d78=RegExp('(^|[\x5cx20\x5ct\x5cr\x5cn\x5cf])'+_0x19a1be+'([\x5cx20\x5ct\x5cr\x5cn\x5cf]|$)'))&&_0x247390(_0x19a1be,function(_0x1cbf0f){
return _0x571d78['test']('string'==typeof _0x1cbf0f['className']&&_0x1cbf0f['className']||'undefined'!=typeof _0x1cbf0f['getAttribute']&&_0x1cbf0f['getAttribute']('class')||'');

});

},'ATTR':function(_0x409bcd,_0x38cebe,_0x28779f){
return function(_0x36965c){
_0x36965c=_0x249af1['attr'](_0x36965c,_0x409bcd);
return null==_0x36965c?'!='===_0x38cebe:!_0x38cebe||(_0x36965c+='','='===_0x38cebe?_0x36965c===_0x28779f:'!='===_0x38cebe?_0x36965c!==_0x28779f:'^='===_0x38cebe?_0x28779f&&0x0===_0x36965c['indexOf'](_0x28779f):'*='===_0x38cebe?_0x28779f&&-0x1<_0x36965c['indexOf'](_0x28779f):'$='===_0x38cebe?_0x28779f&&_0x36965c['slice'](-_0x28779f['length'])===_0x28779f:'~='===_0x38cebe?-0x1<('\x20'+_0x36965c['replace'](_0x1d3b3f,'\x20')+'\x20')['indexOf'](_0x28779f):'|='===_0x38cebe&&(_0x36965c===_0x28779f||_0x36965c['slice'](0x0,_0x28779f['length']+0x1)===_0x28779f+'-'));

};

},'CHILD':function(_0x23dd24,_0x5f54ab,_0x515738,_0x1624f1,_0x1dbf8e){
var _0x49aeb0='nth'!==_0x23dd24['slice'](0x0,0x3),_0x5e332f='last'!==_0x23dd24['slice'](-0x4),_0x507d24='of-type'===_0x5f54ab;
return 0x1===_0x1624f1&&0x0===_0x1dbf8e?function(_0xbec1bc){
return!!_0xbec1bc['parentNode'];

}:function(_0xfdb2c9,_0x4d255f,_0x1ff8ba){
var _0x5be55d,_0x4ce787,_0x3a35bb,_0x573cdc,_0x3b07fd,_0x45310f;
_0x4d255f=_0x49aeb0!==_0x5e332f?'nextSibling':'previousSibling';
var _0x25d7a9=_0xfdb2c9['parentNode'],_0x427ae4=_0x507d24&&_0xfdb2c9['nodeName']['toLowerCase']();
_0x1ff8ba=!_0x1ff8ba&&!_0x507d24;
var _0x3aea93=!0x1;
if(_0x25d7a9){
if(_0x49aeb0){
for(;
_0x4d255f;
){
for(_0x573cdc=_0xfdb2c9;
_0x573cdc=_0x573cdc[_0x4d255f];
)if(_0x507d24?_0x573cdc['nodeName']['toLowerCase']()===_0x427ae4:0x1===_0x573cdc['nodeType'])return!0x1;
_0x45310f=_0x4d255f='only'===_0x23dd24&&!_0x45310f&&'nextSibling';

}return!0x0;

}if(_0x45310f=[_0x5e332f?_0x25d7a9['firstChild']:_0x25d7a9['lastChild']],_0x5e332f&&_0x1ff8ba){
_0x573cdc=_0x25d7a9;
_0x3a35bb=_0x573cdc[_0x41f474]||(_0x573cdc[_0x41f474]={

});
_0x4ce787=_0x3a35bb[_0x573cdc['uniqueID']]||(_0x3a35bb[_0x573cdc['uniqueID']]={

});
_0x5be55d=_0x4ce787[_0x23dd24]||[];
_0x3aea93=(_0x3b07fd=_0x5be55d[0x0]===_0x19b84a&&_0x5be55d[0x1])&&_0x5be55d[0x2];
for(_0x573cdc=_0x3b07fd&&_0x25d7a9['childNodes'][_0x3b07fd];
_0x573cdc=++_0x3b07fd&&_0x573cdc&&_0x573cdc[_0x4d255f]||(_0x3aea93=_0x3b07fd=0x0)||_0x45310f['pop']();
)if(0x1===_0x573cdc['nodeType']&&++_0x3aea93&&_0x573cdc===_0xfdb2c9){
_0x4ce787[_0x23dd24]=[_0x19b84a,_0x3b07fd,_0x3aea93];
break;

}
}else if(_0x1ff8ba&&(_0x573cdc=_0xfdb2c9,_0x3a35bb=_0x573cdc[_0x41f474]||(_0x573cdc[_0x41f474]={

}),_0x4ce787=_0x3a35bb[_0x573cdc['uniqueID']]||(_0x3a35bb[_0x573cdc['uniqueID']]={

}),_0x5be55d=_0x4ce787[_0x23dd24]||[],_0x3b07fd=_0x5be55d[0x0]===_0x19b84a&&_0x5be55d[0x1],_0x3aea93=_0x3b07fd),!0x1===_0x3aea93)for(;
(_0x573cdc=++_0x3b07fd&&_0x573cdc&&_0x573cdc[_0x4d255f]||(_0x3aea93=_0x3b07fd=0x0)||_0x45310f['pop']())&&(!(_0x507d24?_0x573cdc['nodeName']['toLowerCase']()===_0x427ae4:0x1===_0x573cdc['nodeType'])||!++_0x3aea93||!(_0x1ff8ba&&(_0x3a35bb=_0x573cdc[_0x41f474]||(_0x573cdc[_0x41f474]={

}),_0x4ce787=_0x3a35bb[_0x573cdc['uniqueID']]||(_0x3a35bb[_0x573cdc['uniqueID']]={

}),_0x4ce787[_0x23dd24]=[_0x19b84a,_0x3aea93]),_0x573cdc===_0xfdb2c9));
);
return _0x3aea93-=_0x1dbf8e,_0x3aea93===_0x1624f1||0x0===_0x3aea93%_0x1624f1&&0x0<=_0x3aea93/_0x1624f1;

}
};

},'PSEUDO':function(_0x58e5e3,_0x461fca){
var _0x49cc4d,_0x4cfea0=_0x2c4939['pseudos'][_0x58e5e3]||_0x2c4939['setFilters'][_0x58e5e3['toLowerCase']()]||_0x249af1['error']('unsupported\x20pseudo:\x20'+_0x58e5e3);
return _0x4cfea0[_0x41f474]?_0x4cfea0(_0x461fca):0x1<_0x4cfea0['length']?(_0x49cc4d=[_0x58e5e3,_0x58e5e3,'',_0x461fca],_0x2c4939['setFilters']['hasOwnProperty'](_0x58e5e3['toLowerCase']())?_0x52230f(function(_0x249756,_0x1041e3){
for(var _0x2a1a82,_0x55cb97=_0x4cfea0(_0x249756,_0x461fca),_0x54cb29=_0x55cb97['length'];
_0x54cb29--;
)_0x2a1a82=_0x580c76(_0x249756,_0x55cb97[_0x54cb29]),_0x249756[_0x2a1a82]=!(_0x1041e3[_0x2a1a82]=_0x55cb97[_0x54cb29]);

}):function(_0x52eb87){
return _0x4cfea0(_0x52eb87,0x0,_0x49cc4d);

}):_0x4cfea0;

}
},'pseudos':{
'not':_0x52230f(function(_0xd25a83){
var _0x230ce0=[],_0x2d3468=[],_0x3c3952=_0x4b89bf(_0xd25a83['replace'](_0x3849e8,'$1'));
return _0x3c3952[_0x41f474]?_0x52230f(function(_0x54c295,_0x54d24b,_0xd519b7,_0x841d6f){
var _0x149c2b;
_0xd519b7=_0x3c3952(_0x54c295,null,_0x841d6f,[]);
for(_0x841d6f=_0x54c295['length'];
_0x841d6f--;
)(_0x149c2b=_0xd519b7[_0x841d6f])&&(_0x54c295[_0x841d6f]=!(_0x54d24b[_0x841d6f]=_0x149c2b));

}):function(_0x74fc86,_0x2cc0f0,_0x44bd88){
return _0x230ce0[0x0]=_0x74fc86,_0x3c3952(_0x230ce0,null,_0x44bd88,_0x2d3468),_0x230ce0[0x0]=null,!_0x2d3468['pop']();

};

}),'has':_0x52230f(function(_0x29b162){
return function(_0x4dbbee){
return 0x0<_0x249af1(_0x29b162,_0x4dbbee)['length'];

};

}),'contains':_0x52230f(function(_0x39c59e){
return _0x39c59e=_0x39c59e['replace'](_0x359399,_0x9e28f),function(_0xc88bce){
return-0x1<(_0xc88bce['textContent']||_0xc88bce['innerText']||_0x443522(_0xc88bce))['indexOf'](_0x39c59e);

};

}),'lang':_0x52230f(function(_0x3bd844){
return _0x13ab16['test'](_0x3bd844||'')||_0x249af1['error']('unsupported\x20lang:\x20'+_0x3bd844),_0x3bd844=_0x3bd844['replace'](_0x359399,_0x9e28f)['toLowerCase'](),function(_0x4e2164){
var _0x162035;
do if(_0x162035=_0x46e421?_0x4e2164['lang']:_0x4e2164['getAttribute']('xml:lang')||_0x4e2164['getAttribute']('lang'))return _0x162035=_0x162035['toLowerCase'](),_0x162035===_0x3bd844||0x0===_0x162035['indexOf'](_0x3bd844+'-');
while((_0x4e2164=_0x4e2164['parentNode'])&&0x1===_0x4e2164['nodeType']);
return!0x1;

};

}),'target':function(_0x51b073){
var _0x20d0ef=_0x49fcb4['location']&&_0x49fcb4['location']['hash'];
return _0x20d0ef&&_0x20d0ef['slice'](0x1)===_0x51b073['id'];

},'root':function(_0xac9fb){
return _0xac9fb===_0x162248;

},'focus':function(_0x4491a0){
return _0x4491a0===_0x48f3ad['activeElement']&&(!_0x48f3ad['hasFocus']||_0x48f3ad['hasFocus']())&&!(!_0x4491a0['type']&&!_0x4491a0['href']&&!~_0x4491a0['tabIndex']);

},'enabled':_0x41b2fc(!0x1),'disabled':_0x41b2fc(!0x0),'checked':function(_0x551f97){
var _0x1cc422=_0x551f97['nodeName']['toLowerCase']();
return'input'===_0x1cc422&&!!_0x551f97['checked']||'option'===_0x1cc422&&!!_0x551f97['selected'];

},'selected':function(_0x4c77d1){
return _0x4c77d1['parentNode']&&_0x4c77d1['parentNode']['selectedIndex'],!0x0===_0x4c77d1['selected'];

},'empty':function(_0x408efd){
for(_0x408efd=_0x408efd['firstChild'];
_0x408efd;
_0x408efd=_0x408efd['nextSibling'])if(0x6>_0x408efd['nodeType'])return!0x1;
return!0x0;

},'parent':function(_0x60e4f5){
return!_0x2c4939['pseudos']['empty'](_0x60e4f5);

},'header':function(_0x442f0f){
return _0x4e3eb5['test'](_0x442f0f['nodeName']);

},'input':function(_0xb03cb1){
return _0x16935a['test'](_0xb03cb1['nodeName']);

},'button':function(_0x14fb23){
var _0x3c88ff=_0x14fb23['nodeName']['toLowerCase']();
return'input'===_0x3c88ff&&'button'===_0x14fb23['type']||'button'===_0x3c88ff;

},'text':function(_0x43eb02){
var _0x5b94ef;
return'input'===_0x43eb02['nodeName']['toLowerCase']()&&'text'===_0x43eb02['type']&&(null==(_0x5b94ef=_0x43eb02['getAttribute']('type'))||'text'===_0x5b94ef['toLowerCase']());

},'first':_0x6b0786(function(){
return[0x0];

}),'last':_0x6b0786(function(_0x2f2d37,_0x46dd37){
return[_0x46dd37-0x1];

}),'eq':_0x6b0786(function(_0x2e7fa1,_0x540b59,_0x186fae){
return[0x0>_0x186fae?_0x186fae+_0x540b59:_0x186fae];

}),'even':_0x6b0786(function(_0x541f77,_0x3392a5){
for(var _0x21fc21=0x0;
_0x21fc21<_0x3392a5;
_0x21fc21+=0x2)_0x541f77['push'](_0x21fc21);
return _0x541f77;

}),'odd':_0x6b0786(function(_0x10122d,_0x57bb02){
for(var _0x476302=0x1;
_0x476302<_0x57bb02;
_0x476302+=0x2)_0x10122d['push'](_0x476302);
return _0x10122d;

}),'lt':_0x6b0786(function(_0x2355be,_0x47c100,_0x5f0984){
for(_0x47c100=0x0>_0x5f0984?_0x5f0984+_0x47c100:_0x5f0984;
0x0<=--_0x47c100;
)_0x2355be['push'](_0x47c100);
return _0x2355be;

}),'gt':_0x6b0786(function(_0x24d99a,_0x394e09,_0x3cbc6d){
for(_0x3cbc6d=0x0>_0x3cbc6d?_0x3cbc6d+_0x394e09:_0x3cbc6d;
++_0x3cbc6d<_0x394e09;
)_0x24d99a['push'](_0x3cbc6d);
return _0x24d99a;

})
}
};
_0x2c4939['pseudos']['nth']=_0x2c4939['pseudos']['eq'];
for(_0x266a4c in{
'radio':!0x0,'checkbox':!0x0,'file':!0x0,'password':!0x0,'image':!0x0
})_0x2c4939['pseudos'][_0x266a4c]=_0x5ea44d(_0x266a4c);
for(_0x266a4c in{
'submit':!0x0,'reset':!0x0
})_0x2c4939['pseudos'][_0x266a4c]=_0x1bf746(_0x266a4c);
_0x14da33['prototype']=_0x2c4939['filters']=_0x2c4939['pseudos'];
_0x2c4939['setFilters']=new _0x14da33();
_0x31b36a=_0x249af1['tokenize']=function(_0x2dd47b,_0x29298a){
var _0x56be64,_0x4b8447,_0x3bb114,_0xc70240,_0x2eb9c1,_0x506373,_0x3d50e7;
if(_0x2eb9c1=_0x191aca[_0x2dd47b+'\x20'])return _0x29298a?0x0:_0x2eb9c1['slice'](0x0);
_0x2eb9c1=_0x2dd47b;
_0x506373=[];
for(_0x3d50e7=_0x2c4939['preFilter'];
_0x2eb9c1;
){
_0x56be64&&!(_0x4b8447=_0x53ce35['exec'](_0x2eb9c1))||(_0x4b8447&&(_0x2eb9c1=_0x2eb9c1['slice'](_0x4b8447[0x0]['length'])||_0x2eb9c1),_0x506373['push'](_0x3bb114=[]));
_0x56be64=!0x1;
(_0x4b8447=_0x64693d['exec'](_0x2eb9c1))&&(_0x56be64=_0x4b8447['shift'](),_0x3bb114['push']({
'value':_0x56be64,'type':_0x4b8447[0x0]['replace'](_0x3849e8,'\x20')
}),_0x2eb9c1=_0x2eb9c1['slice'](_0x56be64['length']));
for(_0xc70240 in _0x2c4939['filter'])!(_0x4b8447=_0x189fcd[_0xc70240]['exec'](_0x2eb9c1))||_0x3d50e7[_0xc70240]&&!(_0x4b8447=_0x3d50e7[_0xc70240](_0x4b8447))||(_0x56be64=_0x4b8447['shift'](),_0x3bb114['push']({
'value':_0x56be64,'type':_0xc70240,'matches':_0x4b8447
}),_0x2eb9c1=_0x2eb9c1['slice'](_0x56be64['length']));
if(!_0x56be64)break;

}return _0x29298a?_0x2eb9c1['length']:_0x2eb9c1?_0x249af1['error'](_0x2dd47b):_0x191aca(_0x2dd47b,_0x506373)['slice'](0x0);

};
_0xba2072=(_0x4b89bf=_0x249af1['compile']=function(_0x527e41,_0x3a04c){
var _0x1d8000,_0x93541b=[],_0x13b2e7=[],_0x3cfb51=_0x2aeb70[_0x527e41+'\x20'];
if(!_0x3cfb51){
_0x3a04c||(_0x3a04c=_0x31b36a(_0x527e41));
for(_0x1d8000=_0x3a04c['length'];
_0x1d8000--;
)_0x3cfb51=_0x1a7672(_0x3a04c[_0x1d8000]),_0x3cfb51[_0x41f474]?_0x93541b['push'](_0x3cfb51):_0x13b2e7['push'](_0x3cfb51);
_0x1d8000=_0x2aeb70;
var _0x31ba18=0x0<_0x93541b['length'],_0x1a2fd3=0x0<_0x13b2e7['length'],_0x3cfb51=function(_0x4bb23c,_0x3c73b7,_0x57f72c,_0x1ec7f0,_0x35a584){
var _0x2c257f,_0x572966,_0x501bde,_0x272d95=0x0,_0x3b2c39='0',_0x51481a=_0x4bb23c&&[],_0x31e779=[],_0x1696ea=_0x4480d8,_0xdeefcd=_0x4bb23c||_0x1a2fd3&&_0x2c4939['find']['TAG']('*',_0x35a584),_0x3ed148=_0x19b84a+=null==_0x1696ea?0x1:Math['random']()||0.1,_0x1b4710=_0xdeefcd['length'];
for(_0x35a584&&(_0x4480d8=_0x3c73b7===_0x48f3ad||_0x3c73b7||_0x35a584);
_0x3b2c39!==_0x1b4710&&null!=(_0x2c257f=_0xdeefcd[_0x3b2c39]);
_0x3b2c39++){
if(_0x1a2fd3&&_0x2c257f){
_0x572966=0x0;
for(_0x3c73b7||_0x2c257f['ownerDocument']===_0x48f3ad||(_0xb2b5b5(_0x2c257f),_0x57f72c=!_0x46e421);
_0x501bde=_0x13b2e7[_0x572966++];
)if(_0x501bde(_0x2c257f,_0x3c73b7||_0x48f3ad,_0x57f72c)){
_0x1ec7f0['push'](_0x2c257f);
break;

}_0x35a584&&(_0x19b84a=_0x3ed148);

}_0x31ba18&&((_0x2c257f=!_0x501bde&&_0x2c257f)&&_0x272d95--,_0x4bb23c&&_0x51481a['push'](_0x2c257f));

}if(_0x272d95+=_0x3b2c39,_0x31ba18&&_0x3b2c39!==_0x272d95){
for(_0x572966=0x0;
_0x501bde=_0x93541b[_0x572966++];
)_0x501bde(_0x51481a,_0x31e779,_0x3c73b7,_0x57f72c);
if(_0x4bb23c){
if(0x0<_0x272d95)for(;
_0x3b2c39--;
)_0x51481a[_0x3b2c39]||_0x31e779[_0x3b2c39]||(_0x31e779[_0x3b2c39]=_0x2aeb90['call'](_0x1ec7f0));
_0x31e779=_0x3de320(_0x31e779);

}_0x5e34cc['apply'](_0x1ec7f0,_0x31e779);
_0x35a584&&!_0x4bb23c&&0x0<_0x31e779['length']&&0x1<_0x272d95+_0x93541b['length']&&_0x249af1['uniqueSort'](_0x1ec7f0);

}return _0x35a584&&(_0x19b84a=_0x3ed148,_0x4480d8=_0x1696ea),_0x51481a;

},_0x3cfb51=_0x31ba18?_0x52230f(_0x3cfb51):_0x3cfb51,_0x3cfb51=_0x1d8000(_0x527e41,_0x3cfb51);
_0x3cfb51['selector']=_0x527e41;

}return _0x3cfb51;

},_0x530216=_0x249af1['select']=function(_0x5702f2,_0x4dd8dc,_0x175558,_0x4f5de7){
var _0x9ba734,_0x313a68,_0x2f883f,_0x39e60c,_0x4dea6b,_0x52f714='function'==typeof _0x5702f2&&_0x5702f2,_0x521c33=!_0x4f5de7&&_0x31b36a(_0x5702f2=_0x52f714['selector']||_0x5702f2);
if(_0x175558=_0x175558||[],0x1===_0x521c33['length']){
if(_0x313a68=_0x521c33[0x0]=_0x521c33[0x0]['slice'](0x0),0x2<_0x313a68['length']&&'ID'===(_0x2f883f=_0x313a68[0x0])['type']&&0x9===_0x4dd8dc['nodeType']&&_0x46e421&&_0x2c4939['relative'][_0x313a68[0x1]['type']]){
if(_0x4dd8dc=(_0x2c4939['find']['ID'](_0x2f883f['matches'][0x0]['replace'](_0x359399,_0x9e28f),_0x4dd8dc)||[])[0x0],!_0x4dd8dc)return _0x175558;
_0x52f714&&(_0x4dd8dc=_0x4dd8dc['parentNode']);
_0x5702f2=_0x5702f2['slice'](_0x313a68['shift']()['value']['length']);

}for(_0x9ba734=_0x189fcd['needsContext']['test'](_0x5702f2)?0x0:_0x313a68['length'];
_0x9ba734--&&!(_0x2f883f=_0x313a68[_0x9ba734],_0x2c4939['relative'][_0x39e60c=_0x2f883f['type']]);
)if((_0x4dea6b=_0x2c4939['find'][_0x39e60c])&&(_0x4f5de7=_0x4dea6b(_0x2f883f['matches'][0x0]['replace'](_0x359399,_0x9e28f),_0x2b3ec3['test'](_0x313a68[0x0]['type'])&&_0x1ac797(_0x4dd8dc['parentNode'])||_0x4dd8dc))){
if(_0x313a68['splice'](_0x9ba734,0x1),_0x5702f2=_0x4f5de7['length']&&_0x514cab(_0x313a68),!_0x5702f2)return _0x5e34cc['apply'](_0x175558,_0x4f5de7),_0x175558;
break;

}
}return(_0x52f714||_0x4b89bf(_0x5702f2,_0x521c33))(_0x4f5de7,_0x4dd8dc,!_0x46e421,_0x175558,!_0x4dd8dc||_0x2b3ec3['test'](_0x5702f2)&&_0x1ac797(_0x4dd8dc['parentNode'])||_0x4dd8dc),_0x175558;

},_0x343ce['sortStable']=_0x41f474['split']('')['sort'](_0x198418)['join']('')===_0x41f474,_0x343ce['detectDuplicates']=!!_0x45029e,_0xb2b5b5(),_0x343ce['sortDetached']=_0x4a9786(function(_0x2e3029){
return 0x1&_0x2e3029['compareDocumentPosition'](_0x48f3ad['createElement']('fieldset'));

}),_0x4a9786(function(_0x44dc25){
return _0x44dc25['innerHTML']='<a\x20href=\x27#\x27></a>','#'===_0x44dc25['firstChild']['getAttribute']('href');

})||_0x105a2a('type|href|height|width',function(_0x443acb,_0x4a5d8c,_0x438264){
if(!_0x438264)return _0x443acb['getAttribute'](_0x4a5d8c,'type'===_0x4a5d8c['toLowerCase']()?0x1:0x2);

}),_0x343ce['attributes']&&_0x4a9786(function(_0x312da1){
return _0x312da1['innerHTML']='<input/>',_0x312da1['firstChild']['setAttribute']('value',''),''===_0x312da1['firstChild']['getAttribute']('value');

})||_0x105a2a('value',function(_0x264c4e,_0x169d18,_0x1cd400){
if(!_0x1cd400&&'input'===_0x264c4e['nodeName']['toLowerCase']())return _0x264c4e['defaultValue'];

}),_0x4a9786(function(_0x51f3fc){
return null==_0x51f3fc['getAttribute']('disabled');

})||_0x105a2a('checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped',function(_0x1a3931,_0x5295f8,_0x24abfe){
var _0xb46a2d;
if(!_0x24abfe)return!0x0===_0x1a3931[_0x5295f8]?_0x5295f8['toLowerCase']():(_0xb46a2d=_0x1a3931['getAttributeNode'](_0x5295f8))&&_0xb46a2d['specified']?_0xb46a2d['value']:null;

}),_0x249af1);
_0x327343['find']=_0xba2072;
_0x327343['expr']=_0xba2072['selectors'];
_0x327343['expr'][':']=_0x327343['expr']['pseudos'];
_0x327343['uniqueSort']=_0x327343['unique']=_0xba2072['uniqueSort'];
_0x327343['text']=_0xba2072['getText'];
_0x327343['isXMLDoc']=_0xba2072['isXML'];
_0x327343['contains']=_0xba2072['contains'];
_0x327343['escapeSelector']=_0xba2072['escape'];
var _0x1e2fc9=function(_0x57984e,_0x400711,_0x4c197f){
for(var _0x7310b=[],_0xbebc3b=void 0x0!==_0x4c197f;
(_0x57984e=_0x57984e[_0x400711])&&0x9!==_0x57984e['nodeType'];
)if(0x1===_0x57984e['nodeType']){
if(_0xbebc3b&&_0x327343(_0x57984e)['is'](_0x4c197f))break;
_0x7310b['push'](_0x57984e);

}return _0x7310b;

},_0x50282c=function(_0x452326,_0x36c9c4){
for(var _0x13d8ba=[];
_0x452326;
_0x452326=_0x452326['nextSibling'])0x1===_0x452326['nodeType']&&_0x452326!==_0x36c9c4&&_0x13d8ba['push'](_0x452326);
return _0x13d8ba;

},_0x351ac5=_0x327343['expr']['match']['needsContext'],_0x2f93d6=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i,_0x2cf5f1=/^.[^:#\[\.,]*$/;
_0x327343['filter']=function(_0x3a45be,_0x43fc3f,_0x5c27c7){
var _0x3bbf62=_0x43fc3f[0x0];
return _0x5c27c7&&(_0x3a45be=':not('+_0x3a45be+')'),0x1===_0x43fc3f['length']&&0x1===_0x3bbf62['nodeType']?_0x327343['find']['matchesSelector'](_0x3bbf62,_0x3a45be)?[_0x3bbf62]:[]:_0x327343['find']['matches'](_0x3a45be,_0x327343['grep'](_0x43fc3f,function(_0x1d0d89){
return 0x1===_0x1d0d89['nodeType'];

}));

};
_0x327343['fn']['extend']({
'find':function(_0x190e9e){
var _0x463a0f,_0x509df7,_0xbd901b=this['length'],_0x15d030=this;
if('string'!=typeof _0x190e9e)return this['pushStack'](_0x327343(_0x190e9e)['filter'](function(){
for(_0x463a0f=0x0;
_0x463a0f<_0xbd901b;
_0x463a0f++)if(_0x327343['contains'](_0x15d030[_0x463a0f],this))return!0x0;

}));
_0x509df7=this['pushStack']([]);
for(_0x463a0f=0x0;
_0x463a0f<_0xbd901b;
_0x463a0f++)_0x327343['find'](_0x190e9e,_0x15d030[_0x463a0f],_0x509df7);
return 0x1<_0xbd901b?_0x327343['uniqueSort'](_0x509df7):_0x509df7;

},'filter':function(_0x2114a7){
return this['pushStack'](_0x3029c9(this,_0x2114a7||[],!0x1));

},'not':function(_0x59f490){
return this['pushStack'](_0x3029c9(this,_0x59f490||[],!0x0));

},'is':function(_0x44f0d4){
return!!_0x3029c9(this,'string'==typeof _0x44f0d4&&_0x351ac5['test'](_0x44f0d4)?_0x327343(_0x44f0d4):_0x44f0d4||[],!0x1)['length'];

}
});
var _0x4b7383,_0x208acb=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
(_0x327343['fn']['init']=function(_0x2c7e94,_0x58e2e6,_0x2c10ca){
var _0x5bfe14,_0xecfbae;
if(!_0x2c7e94)return this;
if(_0x2c10ca=_0x2c10ca||_0x4b7383,'string'==typeof _0x2c7e94){
if(_0x5bfe14='<'===_0x2c7e94[0x0]&&'>'===_0x2c7e94[_0x2c7e94['length']-0x1]&&0x3<=_0x2c7e94['length']?[null,_0x2c7e94,null]:_0x208acb['exec'](_0x2c7e94),!_0x5bfe14||!_0x5bfe14[0x1]&&_0x58e2e6)return!_0x58e2e6||_0x58e2e6['jquery']?(_0x58e2e6||_0x2c10ca)['find'](_0x2c7e94):this['constructor'](_0x58e2e6)['find'](_0x2c7e94);
if(_0x5bfe14[0x1]){
if(_0x58e2e6=_0x58e2e6 instanceof _0x327343?_0x58e2e6[0x0]:_0x58e2e6,_0x327343['merge'](this,_0x327343['parseHTML'](_0x5bfe14[0x1],_0x58e2e6&&_0x58e2e6['nodeType']?_0x58e2e6['ownerDocument']||_0x58e2e6:_0xa4437c,!0x0)),_0x2f93d6['test'](_0x5bfe14[0x1])&&_0x327343['isPlainObject'](_0x58e2e6))for(_0x5bfe14 in _0x58e2e6)_0x327343['isFunction'](this[_0x5bfe14])?this[_0x5bfe14](_0x58e2e6[_0x5bfe14]):this['attr'](_0x5bfe14,_0x58e2e6[_0x5bfe14]);
return this;

}return _0xecfbae=_0xa4437c['getElementById'](_0x5bfe14[0x2]),_0xecfbae&&(this[0x0]=_0xecfbae,this['length']=0x1),this;

}return _0x2c7e94['nodeType']?(this[0x0]=_0x2c7e94,this['length']=0x1,this):_0x327343['isFunction'](_0x2c7e94)?void 0x0!==_0x2c10ca['ready']?_0x2c10ca['ready'](_0x2c7e94):_0x2c7e94(_0x327343):_0x327343['makeArray'](_0x2c7e94,this);

})['prototype']=_0x327343['fn'];
_0x4b7383=_0x327343(_0xa4437c);
var _0x482420=/^(?:parents|prev(?:Until|All))/,_0x22e038={
'children':!0x0,'contents':!0x0,'next':!0x0,'prev':!0x0
};
_0x327343['fn']['extend']({
'has':function(_0x3bf17a){
var _0x55286a=_0x327343(_0x3bf17a,this),_0x1ad27b=_0x55286a['length'];
return this['filter'](function(){
for(var _0x5e931f=0x0;
_0x5e931f<_0x1ad27b;
_0x5e931f++)if(_0x327343['contains'](this,_0x55286a[_0x5e931f]))return!0x0;

});

},'closest':function(_0x2bb736,_0x46e4a1){
var _0x42b05b,_0x4c48f0=0x0,_0x2615cd=this['length'],_0x31beb0=[],_0xbe5bcb='string'!=typeof _0x2bb736&&_0x327343(_0x2bb736);
if(!_0x351ac5['test'](_0x2bb736))for(;
_0x4c48f0<_0x2615cd;
_0x4c48f0++)for(_0x42b05b=this[_0x4c48f0];
_0x42b05b&&_0x42b05b!==_0x46e4a1;
_0x42b05b=_0x42b05b['parentNode'])if(0xb>_0x42b05b['nodeType']&&(_0xbe5bcb?-0x1<_0xbe5bcb['index'](_0x42b05b):0x1===_0x42b05b['nodeType']&&_0x327343['find']['matchesSelector'](_0x42b05b,_0x2bb736))){
_0x31beb0['push'](_0x42b05b);
break;

}return this['pushStack'](0x1<_0x31beb0['length']?_0x327343['uniqueSort'](_0x31beb0):_0x31beb0);

},'index':function(_0x3ab8d8){
return _0x3ab8d8?'string'==typeof _0x3ab8d8?_0x54a8fe['call'](_0x327343(_0x3ab8d8),this[0x0]):_0x54a8fe['call'](this,_0x3ab8d8['jquery']?_0x3ab8d8[0x0]:_0x3ab8d8):this[0x0]&&this[0x0]['parentNode']?this['first']()['prevAll']()['length']:-0x1;

},'add':function(_0x1bc74d,_0x59f89a){
return this['pushStack'](_0x327343['uniqueSort'](_0x327343['merge'](this['get'](),_0x327343(_0x1bc74d,_0x59f89a))));

},'addBack':function(_0x2a7b5a){
return this['add'](null==_0x2a7b5a?this['prevObject']:this['prevObject']['filter'](_0x2a7b5a));

}
});
_0x327343['each']({
'parent':function(_0x5a95f6){
return(_0x5a95f6=_0x5a95f6['parentNode'])&&0xb!==_0x5a95f6['nodeType']?_0x5a95f6:null;

},'parents':function(_0x106c35){
return _0x1e2fc9(_0x106c35,'parentNode');

},'parentsUntil':function(_0x18660d,_0x4d39e5,_0x79f1e4){
return _0x1e2fc9(_0x18660d,'parentNode',_0x79f1e4);

},'next':function(_0x39b760){
return _0x5da31b(_0x39b760,'nextSibling');

},'prev':function(_0x352868){
return _0x5da31b(_0x352868,'previousSibling');

},'nextAll':function(_0x122f8d){
return _0x1e2fc9(_0x122f8d,'nextSibling');

},'prevAll':function(_0x5ea20a){
return _0x1e2fc9(_0x5ea20a,'previousSibling');

},'nextUntil':function(_0xc5d5f1,_0x8c3692,_0x1a7c9f){
return _0x1e2fc9(_0xc5d5f1,'nextSibling',_0x1a7c9f);

},'prevUntil':function(_0x1fabe2,_0x1812c4,_0x10a981){
return _0x1e2fc9(_0x1fabe2,'previousSibling',_0x10a981);

},'siblings':function(_0x2677b6){
return _0x50282c((_0x2677b6['parentNode']||{

})['firstChild'],_0x2677b6);

},'children':function(_0x43ce7a){
return _0x50282c(_0x43ce7a['firstChild']);

},'contents':function(_0x52374a){
return _0x24b6ae(_0x52374a,'iframe')?_0x52374a['contentDocument']:(_0x24b6ae(_0x52374a,'template')&&(_0x52374a=_0x52374a['content']||_0x52374a),_0x327343['merge']([],_0x52374a['childNodes']));

}
},function(_0x31ede5,_0x324b05){
_0x327343['fn'][_0x31ede5]=function(_0x156ae2,_0x3b067d){
var _0x47d8b1=_0x327343['map'](this,_0x324b05,_0x156ae2);
return'Until'!==_0x31ede5['slice'](-0x5)&&(_0x3b067d=_0x156ae2),_0x3b067d&&'string'==typeof _0x3b067d&&(_0x47d8b1=_0x327343['filter'](_0x3b067d,_0x47d8b1)),0x1<this['length']&&(_0x22e038[_0x31ede5]||_0x327343['uniqueSort'](_0x47d8b1),_0x482420['test'](_0x31ede5)&&_0x47d8b1['reverse']()),this['pushStack'](_0x47d8b1);

};

});
var _0x3e71db=/[^\x20\t\r\n\f]+/g;
_0x327343['Callbacks']=function(_0x20e8d0){
var _0x4ffa3f;
if('string'==typeof _0x20e8d0){
var _0x321159={

};
_0x4ffa3f=(_0x327343['each'](_0x20e8d0['match'](_0x3e71db)||[],function(_0x2b5072,_0x5b8b37){
_0x321159[_0x5b8b37]=!0x0;

}),_0x321159);

}else _0x4ffa3f=_0x327343['extend']({

},_0x20e8d0);
_0x20e8d0=_0x4ffa3f;
var _0x4ff4ad,_0x429af4,_0xd15aad,_0x1c49ca,_0x441dba=[],_0x120531=[],_0x3c5fad=-0x1,_0x4b9b67=function(){
_0x1c49ca=_0x1c49ca||_0x20e8d0['once'];
for(_0xd15aad=_0x4ff4ad=!0x0;
_0x120531['length'];
_0x3c5fad=-0x1)for(_0x429af4=_0x120531['shift']();
++_0x3c5fad<_0x441dba['length'];
)!0x1===_0x441dba[_0x3c5fad]['apply'](_0x429af4[0x0],_0x429af4[0x1])&&_0x20e8d0['stopOnFalse']&&(_0x3c5fad=_0x441dba['length'],_0x429af4=!0x1);
_0x20e8d0['memory']||(_0x429af4=!0x1);
_0x4ff4ad=!0x1;
_0x1c49ca&&(_0x441dba=_0x429af4?[]:'');

},_0x230064={
'add':function(){
return _0x441dba&&(_0x429af4&&!_0x4ff4ad&&(_0x3c5fad=_0x441dba['length']-0x1,_0x120531['push'](_0x429af4)),function _0x74b200(_0x999319){
_0x327343['each'](_0x999319,function(_0x45aa07,_0x2a26e9){
_0x327343['isFunction'](_0x2a26e9)?_0x20e8d0['unique']&&_0x230064['has'](_0x2a26e9)||_0x441dba['push'](_0x2a26e9):_0x2a26e9&&_0x2a26e9['length']&&'string'!==_0x327343['type'](_0x2a26e9)&&_0x74b200(_0x2a26e9);

});

}(arguments),_0x429af4&&!_0x4ff4ad&&_0x4b9b67()),this;

},'remove':function(){
return _0x327343['each'](arguments,function(_0xfdf77b,_0x9588bb){
for(var _0x46b2c5;
-0x1<(_0x46b2c5=_0x327343['inArray'](_0x9588bb,_0x441dba,_0x46b2c5));
)_0x441dba['splice'](_0x46b2c5,0x1),_0x46b2c5<=_0x3c5fad&&_0x3c5fad--;

}),this;

},'has':function(_0x5e4926){
return _0x5e4926?-0x1<_0x327343['inArray'](_0x5e4926,_0x441dba):0x0<_0x441dba['length'];

},'empty':function(){
return _0x441dba&&(_0x441dba=[]),this;

},'disable':function(){
return _0x1c49ca=_0x120531=[],_0x441dba=_0x429af4='',this;

},'disabled':function(){
return!_0x441dba;

},'lock':function(){
return _0x1c49ca=_0x120531=[],_0x429af4||_0x4ff4ad||(_0x441dba=_0x429af4=''),this;

},'locked':function(){
return!!_0x1c49ca;

},'fireWith':function(_0x2230e0,_0x123194){
return _0x1c49ca||(_0x123194=_0x123194||[],_0x123194=[_0x2230e0,_0x123194['slice']?_0x123194['slice']():_0x123194],_0x120531['push'](_0x123194),_0x4ff4ad||_0x4b9b67()),this;

},'fire':function(){
return _0x230064['fireWith'](this,arguments),this;

},'fired':function(){
return!!_0xd15aad;

}
};
return _0x230064;

};
_0x327343['extend']({
'Deferred':function(_0x4e5014){
var _0x1c0194=[['notify','progress',_0x327343['Callbacks']('memory'),_0x327343['Callbacks']('memory'),0x2],['resolve','done',_0x327343['Callbacks']('once\x20memory'),_0x327343['Callbacks']('once\x20memory'),0x0,'resolved'],['reject','fail',_0x327343['Callbacks']('once\x20memory'),_0x327343['Callbacks']('once\x20memory'),0x1,'rejected']],_0x306b64='pending',_0x1ec906={
'state':function(){
return _0x306b64;

},'always':function(){
return _0x30ad5f['done'](arguments)['fail'](arguments),this;

},'catch':function(_0x270651){
return _0x1ec906['then'](null,_0x270651);

},'pipe':function(){
var _0x1aa5c8=arguments;
return _0x327343['Deferred'](function(_0x3b4675){
_0x327343['each'](_0x1c0194,function(_0x5338b5,_0x29b74e){
var _0x2e728a=_0x327343['isFunction'](_0x1aa5c8[_0x29b74e[0x4]])&&_0x1aa5c8[_0x29b74e[0x4]];
_0x30ad5f[_0x29b74e[0x1]](function(){
var _0x4dec3c=_0x2e728a&&_0x2e728a['apply'](this,arguments);
_0x4dec3c&&_0x327343['isFunction'](_0x4dec3c['promise'])?_0x4dec3c['promise']()['progress'](_0x3b4675['notify'])['done'](_0x3b4675['resolve'])['fail'](_0x3b4675['reject']):_0x3b4675[_0x29b74e[0x0]+'With'](this,_0x2e728a?[_0x4dec3c]:arguments);

});

});
_0x1aa5c8=null;

})['promise']();

},'then':function(_0x497947,_0x384721,_0x479f40){
function _0x1c492a(_0x4014bc,_0x58e2b6,_0x58bb29,_0x3da829){
return function(){
var _0x4318ad=this,_0x137265=arguments,_0x288820=function(){
var _0x3457e5,_0x2bc8f1;
if(!(_0x4014bc<_0x385e83)){
if(_0x3457e5=_0x58bb29['apply'](_0x4318ad,_0x137265),_0x3457e5===_0x58e2b6['promise']())throw new TypeError('Thenable\x20self-resolution');
_0x2bc8f1=_0x3457e5&&('object'==typeof _0x3457e5||'function'==typeof _0x3457e5)&&_0x3457e5['then'];
_0x327343['isFunction'](_0x2bc8f1)?_0x3da829?_0x2bc8f1['call'](_0x3457e5,_0x1c492a(_0x385e83,_0x58e2b6,_0x15e60e,_0x3da829),_0x1c492a(_0x385e83,_0x58e2b6,_0xc765e0,_0x3da829)):(_0x385e83++,_0x2bc8f1['call'](_0x3457e5,_0x1c492a(_0x385e83,_0x58e2b6,_0x15e60e,_0x3da829),_0x1c492a(_0x385e83,_0x58e2b6,_0xc765e0,_0x3da829),_0x1c492a(_0x385e83,_0x58e2b6,_0x15e60e,_0x58e2b6['notifyWith']))):(_0x58bb29!==_0x15e60e&&(_0x4318ad=void 0x0,_0x137265=[_0x3457e5]),(_0x3da829||_0x58e2b6['resolveWith'])(_0x4318ad,_0x137265));

}
},_0x15f4af=_0x3da829?_0x288820:function(){
try{
_0x288820();

}catch(_0x231199){
_0x327343['Deferred']['exceptionHook']&&_0x327343['Deferred']['exceptionHook'](_0x231199,_0x15f4af['stackTrace']),_0x4014bc+0x1>=_0x385e83&&(_0x58bb29!==_0xc765e0&&(_0x4318ad=void 0x0,_0x137265=[_0x231199]),_0x58e2b6['rejectWith'](_0x4318ad,_0x137265));

}
};
_0x4014bc?_0x15f4af():(_0x327343['Deferred']['getStackHook']&&(_0x15f4af['stackTrace']=_0x327343['Deferred']['getStackHook']()),_0x3a827d['setTimeout'](_0x15f4af));

};

}var _0x385e83=0x0;
return _0x327343['Deferred'](function(_0x4e8c03){
_0x1c0194[0x0][0x3]['add'](_0x1c492a(0x0,_0x4e8c03,_0x327343['isFunction'](_0x479f40)?_0x479f40:_0x15e60e,_0x4e8c03['notifyWith']));
_0x1c0194[0x1][0x3]['add'](_0x1c492a(0x0,_0x4e8c03,_0x327343['isFunction'](_0x497947)?_0x497947:_0x15e60e));
_0x1c0194[0x2][0x3]['add'](_0x1c492a(0x0,_0x4e8c03,_0x327343['isFunction'](_0x384721)?_0x384721:_0xc765e0));

})['promise']();

},'promise':function(_0x1e7f7f){
return null!=_0x1e7f7f?_0x327343['extend'](_0x1e7f7f,_0x1ec906):_0x1ec906;

}
},_0x30ad5f={

};
return _0x327343['each'](_0x1c0194,function(_0x412098,_0x16c099){
var _0x390901=_0x16c099[0x2],_0xfb5029=_0x16c099[0x5];
_0x1ec906[_0x16c099[0x1]]=_0x390901['add'];
_0xfb5029&&_0x390901['add'](function(){
_0x306b64=_0xfb5029;

},_0x1c0194[0x3-_0x412098][0x2]['disable'],_0x1c0194[0x0][0x2]['lock']);
_0x390901['add'](_0x16c099[0x3]['fire']);
_0x30ad5f[_0x16c099[0x0]]=function(){
return _0x30ad5f[_0x16c099[0x0]+'With'](this===_0x30ad5f?void 0x0:this,arguments),this;

};
_0x30ad5f[_0x16c099[0x0]+'With']=_0x390901['fireWith'];

}),_0x1ec906['promise'](_0x30ad5f),_0x4e5014&&_0x4e5014['call'](_0x30ad5f,_0x30ad5f),_0x30ad5f;

},'when':function(_0x129ac8){
var _0x41111f=arguments['length'],_0x14d2b2=_0x41111f,_0xb3b79a=Array(_0x14d2b2),_0x62da77=_0x224423['call'](arguments),_0x4e7121=_0x327343['Deferred'](),_0x24f192=function(_0x4199d6){
return function(_0x2b0053){
_0xb3b79a[_0x4199d6]=this;
_0x62da77[_0x4199d6]=0x1<arguments['length']?_0x224423['call'](arguments):_0x2b0053;
--_0x41111f||_0x4e7121['resolveWith'](_0xb3b79a,_0x62da77);

};

};
if(0x1>=_0x41111f&&(_0x33f6af(_0x129ac8,_0x4e7121['done'](_0x24f192(_0x14d2b2))['resolve'],_0x4e7121['reject'],!_0x41111f),'pending'===_0x4e7121['state']()||_0x327343['isFunction'](_0x62da77[_0x14d2b2]&&_0x62da77[_0x14d2b2]['then'])))return _0x4e7121['then']();
for(;
_0x14d2b2--;
)_0x33f6af(_0x62da77[_0x14d2b2],_0x24f192(_0x14d2b2),_0x4e7121['reject']);
return _0x4e7121['promise']();

}
});
var _0x33cc8e=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
_0x327343['Deferred']['exceptionHook']=function(_0x4c416d,_0x5924eb){
_0x3a827d['console']&&_0x3a827d['console']['warn']&&_0x4c416d&&_0x33cc8e['test'](_0x4c416d['name'])&&_0x3a827d['console']['warn']('jQuery.Deferred\x20exception:\x20'+_0x4c416d['message'],_0x4c416d['stack'],_0x5924eb);

};
_0x327343['readyException']=function(_0x1ccc04){
_0x3a827d['setTimeout'](function(){
throw _0x1ccc04;

});

};
var _0x3ccdc0=_0x327343['Deferred']();
_0x327343['fn']['ready']=function(_0x3c4366){
return _0x3ccdc0['then'](_0x3c4366)['catch'](function(_0x28b2d2){
_0x327343['readyException'](_0x28b2d2);

}),this;

};
_0x327343['extend']({
'isReady':!0x1,'readyWait':0x1,'ready':function(_0xfe9abf){
(!0x0===_0xfe9abf?--_0x327343['readyWait']:_0x327343['isReady'])||(_0x327343['isReady']=!0x0,!0x0!==_0xfe9abf&&0x0<--_0x327343['readyWait']||_0x3ccdc0['resolveWith'](_0xa4437c,[_0x327343]));

}
});
_0x327343['ready']['then']=_0x3ccdc0['then'];
'complete'===_0xa4437c['readyState']||'loading'!==_0xa4437c['readyState']&&!_0xa4437c['documentElement']['doScroll']?_0x3a827d['setTimeout'](_0x327343['ready']):(_0xa4437c['addEventListener']('DOMContentLoaded',_0xd587e6),_0x3a827d['addEventListener']('load',_0xd587e6));
var _0x3471a6=function(_0x30d729,_0xa8ae54,_0xd37613,_0x18395b,_0x4d69f1,_0x12b7d8,_0xbadb6c){
var _0x2925f3=0x0,_0x11726c=_0x30d729['length'],_0x360fa0=null==_0xd37613;
if('object'===_0x327343['type'](_0xd37613))for(_0x2925f3 in(_0x4d69f1=!0x0,_0xd37613))_0x3471a6(_0x30d729,_0xa8ae54,_0x2925f3,_0xd37613[_0x2925f3],!0x0,_0x12b7d8,_0xbadb6c);
else if(void 0x0!==_0x18395b&&(_0x4d69f1=!0x0,_0x327343['isFunction'](_0x18395b)||(_0xbadb6c=!0x0),_0x360fa0&&(_0xbadb6c?(_0xa8ae54['call'](_0x30d729,_0x18395b),_0xa8ae54=null):(_0x360fa0=_0xa8ae54,_0xa8ae54=function(_0x1a0d9e,_0x5bd837,_0x3e9e35){
return _0x360fa0['call'](_0x327343(_0x1a0d9e),_0x3e9e35);

})),_0xa8ae54))for(;
_0x2925f3<_0x11726c;
_0x2925f3++)_0xa8ae54(_0x30d729[_0x2925f3],_0xd37613,_0xbadb6c?_0x18395b:_0x18395b['call'](_0x30d729[_0x2925f3],_0x2925f3,_0xa8ae54(_0x30d729[_0x2925f3],_0xd37613)));
return _0x4d69f1?_0x30d729:_0x360fa0?_0xa8ae54['call'](_0x30d729):_0x11726c?_0xa8ae54(_0x30d729[0x0],_0xd37613):_0x12b7d8;

},_0xb383f1=function(_0x555c34){
return 0x1===_0x555c34['nodeType']||0x9===_0x555c34['nodeType']||!+_0x555c34['nodeType'];

};
_0xf3afe5['uid']=0x1;
_0xf3afe5['prototype']={
'cache':function(_0x1c3f4e){
var _0x1d00af=_0x1c3f4e[this['expando']];
return _0x1d00af||(_0x1d00af={

},_0xb383f1(_0x1c3f4e)&&(_0x1c3f4e['nodeType']?_0x1c3f4e[this['expando']]=_0x1d00af:Object['defineProperty'](_0x1c3f4e,this['expando'],{
'value':_0x1d00af,'configurable':!0x0
}))),_0x1d00af;

},'set':function(_0x287a67,_0x17a0c8,_0x54e438){
var _0x5b59b0;
_0x287a67=this['cache'](_0x287a67);
if('string'==typeof _0x17a0c8)_0x287a67[_0x327343['camelCase'](_0x17a0c8)]=_0x54e438;
else for(_0x5b59b0 in _0x17a0c8)_0x287a67[_0x327343['camelCase'](_0x5b59b0)]=_0x17a0c8[_0x5b59b0];
return _0x287a67;

},'get':function(_0x10cffe,_0x319f8e){
return void 0x0===_0x319f8e?this['cache'](_0x10cffe):_0x10cffe[this['expando']]&&_0x10cffe[this['expando']][_0x327343['camelCase'](_0x319f8e)];

},'access':function(_0x145307,_0x30167e,_0xba253){
return void 0x0===_0x30167e||_0x30167e&&'string'==typeof _0x30167e&&void 0x0===_0xba253?this['get'](_0x145307,_0x30167e):(this['set'](_0x145307,_0x30167e,_0xba253),void 0x0!==_0xba253?_0xba253:_0x30167e);

},'remove':function(_0x113b81,_0x684d3f){
var _0x244f36,_0x7caa27=_0x113b81[this['expando']];
if(void 0x0!==_0x7caa27){
if(void 0x0!==_0x684d3f){
Array['isArray'](_0x684d3f)?_0x684d3f=_0x684d3f['map'](_0x327343['camelCase']):(_0x684d3f=_0x327343['camelCase'](_0x684d3f),_0x684d3f=_0x684d3f in _0x7caa27?[_0x684d3f]:_0x684d3f['match'](_0x3e71db)||[]);
for(_0x244f36=_0x684d3f['length'];
_0x244f36--;
)delete _0x7caa27[_0x684d3f[_0x244f36]];

}(void 0x0===_0x684d3f||_0x327343['isEmptyObject'](_0x7caa27))&&(_0x113b81['nodeType']?_0x113b81[this['expando']]=void 0x0:delete _0x113b81[this['expando']]);

}
},'hasData':function(_0x3f6582){
_0x3f6582=_0x3f6582[this['expando']];
return void 0x0!==_0x3f6582&&!_0x327343['isEmptyObject'](_0x3f6582);

}
};
var _0x14ec45=new _0xf3afe5(),_0x1bfc94=new _0xf3afe5(),_0x332bc8=/^(?:\{
[\w\W]*\
}|\[[\w\W]*\])$/,_0x14eb2c=/[A-Z]/g;
_0x327343['extend']({
'hasData':function(_0x4c8181){
return _0x1bfc94['hasData'](_0x4c8181)||_0x14ec45['hasData'](_0x4c8181);

},'data':function(_0x4aa5f3,_0x47ab52,_0x3a5a3e){
return _0x1bfc94['access'](_0x4aa5f3,_0x47ab52,_0x3a5a3e);

},'removeData':function(_0x116c74,_0x4e80f7){
_0x1bfc94['remove'](_0x116c74,_0x4e80f7);

},'_data':function(_0x123972,_0x473831,_0x3ad28d){
return _0x14ec45['access'](_0x123972,_0x473831,_0x3ad28d);

},'_removeData':function(_0x2a85fb,_0x262eb3){
_0x14ec45['remove'](_0x2a85fb,_0x262eb3);

}
});
_0x327343['fn']['extend']({
'data':function(_0x317529,_0x2cecc9){
var _0x201a78,_0x3da345,_0x4d9e92,_0xb274ec=this[0x0],_0x2e77e2=_0xb274ec&&_0xb274ec['attributes'];
if(void 0x0===_0x317529){
if(this['length']&&(_0x4d9e92=_0x1bfc94['get'](_0xb274ec),0x1===_0xb274ec['nodeType']&&!_0x14ec45['get'](_0xb274ec,'hasDataAttrs'))){
for(_0x201a78=_0x2e77e2['length'];
_0x201a78--;
)_0x2e77e2[_0x201a78]&&(_0x3da345=_0x2e77e2[_0x201a78]['name'],0x0===_0x3da345['indexOf']('data-')&&(_0x3da345=_0x327343['camelCase'](_0x3da345['slice'](0x5)),_0x18f7e8(_0xb274ec,_0x3da345,_0x4d9e92[_0x3da345])));
_0x14ec45['set'](_0xb274ec,'hasDataAttrs',!0x0);

}return _0x4d9e92;

}return'object'==typeof _0x317529?this['each'](function(){
_0x1bfc94['set'](this,_0x317529);

}):_0x3471a6(this,function(_0x51a5e6){
var _0x2bf569;
if(_0xb274ec&&void 0x0===_0x51a5e6){
if((_0x2bf569=_0x1bfc94['get'](_0xb274ec,_0x317529),void 0x0!==_0x2bf569)||(_0x2bf569=_0x18f7e8(_0xb274ec,_0x317529),void 0x0!==_0x2bf569))return _0x2bf569;

}else this['each'](function(){
_0x1bfc94['set'](this,_0x317529,_0x51a5e6);

});

},null,_0x2cecc9,0x1<arguments['length'],null,!0x0);

},'removeData':function(_0x4e073a){
return this['each'](function(){
_0x1bfc94['remove'](this,_0x4e073a);

});

}
});
_0x327343['extend']({
'queue':function(_0x3895d1,_0x539400,_0x49e4be){
var _0x417ac5;
if(_0x3895d1)return _0x539400=(_0x539400||'fx')+'queue',_0x417ac5=_0x14ec45['get'](_0x3895d1,_0x539400),_0x49e4be&&(!_0x417ac5||Array['isArray'](_0x49e4be)?_0x417ac5=_0x14ec45['access'](_0x3895d1,_0x539400,_0x327343['makeArray'](_0x49e4be)):_0x417ac5['push'](_0x49e4be)),_0x417ac5||[];

},'dequeue':function(_0xf30e81,_0x45a0e3){
_0x45a0e3=_0x45a0e3||'fx';
var _0xb5ff=_0x327343['queue'](_0xf30e81,_0x45a0e3),_0x4bd9db=_0xb5ff['length'],_0x726ef8=_0xb5ff['shift'](),_0x32a63c=_0x327343['_queueHooks'](_0xf30e81,_0x45a0e3),_0x283851=function(){
_0x327343['dequeue'](_0xf30e81,_0x45a0e3);

};
'inprogress'===_0x726ef8&&(_0x726ef8=_0xb5ff['shift'](),_0x4bd9db--);
_0x726ef8&&('fx'===_0x45a0e3&&_0xb5ff['unshift']('inprogress'),delete _0x32a63c['stop'],_0x726ef8['call'](_0xf30e81,_0x283851,_0x32a63c));
!_0x4bd9db&&_0x32a63c&&_0x32a63c['empty']['fire']();

},'_queueHooks':function(_0x1469d4,_0x29f0b9){
var _0x33899e=_0x29f0b9+'queueHooks';
return _0x14ec45['get'](_0x1469d4,_0x33899e)||_0x14ec45['access'](_0x1469d4,_0x33899e,{
'empty':_0x327343['Callbacks']('once\x20memory')['add'](function(){
_0x14ec45['remove'](_0x1469d4,[_0x29f0b9+'queue',_0x33899e]);

})
});

}
});
_0x327343['fn']['extend']({
'queue':function(_0x50185a,_0x390f51){
var _0xf2d8=0x2;
return'string'!=typeof _0x50185a&&(_0x390f51=_0x50185a,_0x50185a='fx',_0xf2d8--),arguments['length']<_0xf2d8?_0x327343['queue'](this[0x0],_0x50185a):void 0x0===_0x390f51?this:this['each'](function(){
var _0x51187c=_0x327343['queue'](this,_0x50185a,_0x390f51);
_0x327343['_queueHooks'](this,_0x50185a);
'fx'===_0x50185a&&'inprogress'!==_0x51187c[0x0]&&_0x327343['dequeue'](this,_0x50185a);

});

},'dequeue':function(_0xa3efa7){
return this['each'](function(){
_0x327343['dequeue'](this,_0xa3efa7);

});

},'clearQueue':function(_0x35f10c){
return this['queue'](_0x35f10c||'fx',[]);

},'promise':function(_0x41e988,_0x130c41){
var _0x475339,_0x41bdaf=0x1,_0x5be79e=_0x327343['Deferred'](),_0x3af7b8=this,_0x21e708=this['length'],_0x5f590d=function(){
--_0x41bdaf||_0x5be79e['resolveWith'](_0x3af7b8,[_0x3af7b8]);

};
'string'!=typeof _0x41e988&&(_0x130c41=_0x41e988,_0x41e988=void 0x0);
for(_0x41e988=_0x41e988||'fx';
_0x21e708--;
)(_0x475339=_0x14ec45['get'](_0x3af7b8[_0x21e708],_0x41e988+'queueHooks'))&&_0x475339['empty']&&(_0x41bdaf++,_0x475339['empty']['add'](_0x5f590d));
return _0x5f590d(),_0x5be79e['promise'](_0x130c41);

}
});
var _0x2a526a=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/['source'],_0x4cedce=RegExp('^(?:([+-])=|)('+_0x2a526a+')([a-z%]*)$','i'),_0x1d0982=['Top','Right','Bottom','Left'],_0x157f61=function(_0x40d27c,_0x1d4fe8){
return _0x40d27c=_0x1d4fe8||_0x40d27c,'none'===_0x40d27c['style']['display']||''===_0x40d27c['style']['display']&&_0x327343['contains'](_0x40d27c['ownerDocument'],_0x40d27c)&&'none'===_0x327343['css'](_0x40d27c,'display');

},_0x2e1d7c=function(_0x4a13c6,_0x4398b5,_0x47caa4,_0x38d5eb){
var _0x246956,_0xd5554={

};
for(_0x246956 in _0x4398b5)_0xd5554[_0x246956]=_0x4a13c6['style'][_0x246956],_0x4a13c6['style'][_0x246956]=_0x4398b5[_0x246956];
_0x47caa4=_0x47caa4['apply'](_0x4a13c6,_0x38d5eb||[]);
for(_0x246956 in _0x4398b5)_0x4a13c6['style'][_0x246956]=_0xd5554[_0x246956];
return _0x47caa4;

},_0x2c4e2a={

};
_0x327343['fn']['extend']({
'show':function(){
return _0x488ed3(this,!0x0);

},'hide':function(){
return _0x488ed3(this);

},'toggle':function(_0x1d6416){
return'boolean'==typeof _0x1d6416?_0x1d6416?this['show']():this['hide']():this['each'](function(){
_0x157f61(this)?_0x327343(this)['show']():_0x327343(this)['hide']();

});

}
});
var _0x28ba18=/^(?:checkbox|radio)$/i,_0x8b68fc=/<([a-z][^\/\0>\x20\t\r\n\f]+)/i,_0x53fee1=/^$|\/(?:java|ecma)script/i,_0x1e4881={
'option':[0x1,'<select\x20multiple=\x27multiple\x27>','</select>'],'thead':[0x1,'<table>','</table>'],'col':[0x2,'<table><colgroup>','</colgroup></table>'],'tr':[0x2,'<table><tbody>','</tbody></table>'],'td':[0x3,'<table><tbody><tr>','</tr></tbody></table>'],'_default':[0x0,'','']
};
_0x1e4881['optgroup']=_0x1e4881['option'];
_0x1e4881['tbody']=_0x1e4881['tfoot']=_0x1e4881['colgroup']=_0x1e4881['caption']=_0x1e4881['thead'];
_0x1e4881['th']=_0x1e4881['td'];
var _0x2391c8=/<|&#?\w+;
/,_0x43da05=_0xa4437c['createDocumentFragment']()['appendChild'](_0xa4437c['createElement']('div')),_0x3350b5=_0xa4437c['createElement']('input');
_0x3350b5['setAttribute']('type','radio');
_0x3350b5['setAttribute']('checked','checked');
_0x3350b5['setAttribute']('name','t');
_0x43da05['appendChild'](_0x3350b5);
_0x1eff9e['checkClone']=_0x43da05['cloneNode'](!0x0)['cloneNode'](!0x0)['lastChild']['checked'];
_0x43da05['innerHTML']='<textarea>x</textarea>';
_0x1eff9e['noCloneChecked']=!!_0x43da05['cloneNode'](!0x0)['lastChild']['defaultValue'];
!0x0;
var _0x5c9f27=_0xa4437c['documentElement'],_0xe524b0=/^key/,_0x33d93c=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,_0x33a0d8=/^([^.]*)(?:\.(.+)|)/;
_0x327343['event']={
'global':{

},'add':function(_0x7f0154,_0x48ee01,_0x18b14d,_0x5227e0,_0x49f7ec){
var _0x112640,_0x5a25fb,_0x565c2e,_0x31f37b,_0x1f4a81,_0x36f51e,_0x452ef3,_0x46726a,_0x51dd52,_0x356869;
if(_0x1f4a81=_0x14ec45['get'](_0x7f0154)){
_0x18b14d['handler']&&(_0x112640=_0x18b14d,_0x18b14d=_0x112640['handler'],_0x49f7ec=_0x112640['selector']);
_0x49f7ec&&_0x327343['find']['matchesSelector'](_0x5c9f27,_0x49f7ec);
_0x18b14d['guid']||(_0x18b14d['guid']=_0x327343['guid']++);
(_0x31f37b=_0x1f4a81['events'])||(_0x31f37b=_0x1f4a81['events']={

});
(_0x5a25fb=_0x1f4a81['handle'])||(_0x5a25fb=_0x1f4a81['handle']=function(_0x57408a){
return'undefined'!=typeof _0x327343&&_0x327343['event']['triggered']!==_0x57408a['type']?_0x327343['event']['dispatch']['apply'](_0x7f0154,arguments):void 0x0;

});
_0x48ee01=(_0x48ee01||'')['match'](_0x3e71db)||[''];
for(_0x1f4a81=_0x48ee01['length'];
_0x1f4a81--;
)_0x565c2e=_0x33a0d8['exec'](_0x48ee01[_0x1f4a81])||[],_0x51dd52=_0x356869=_0x565c2e[0x1],_0x565c2e=(_0x565c2e[0x2]||'')['split']('.')['sort'](),_0x51dd52&&(_0x452ef3=_0x327343['event']['special'][_0x51dd52]||{

},_0x51dd52=(_0x49f7ec?_0x452ef3['delegateType']:_0x452ef3['bindType'])||_0x51dd52,_0x452ef3=_0x327343['event']['special'][_0x51dd52]||{

},_0x36f51e=_0x327343['extend']({
'type':_0x51dd52,'origType':_0x356869,'data':_0x5227e0,'handler':_0x18b14d,'guid':_0x18b14d['guid'],'selector':_0x49f7ec,'needsContext':_0x49f7ec&&_0x327343['expr']['match']['needsContext']['test'](_0x49f7ec),'namespace':_0x565c2e['join']('.')
},_0x112640),(_0x46726a=_0x31f37b[_0x51dd52])||(_0x46726a=_0x31f37b[_0x51dd52]=[],_0x46726a['delegateCount']=0x0,_0x452ef3['setup']&&!0x1!==_0x452ef3['setup']['call'](_0x7f0154,_0x5227e0,_0x565c2e,_0x5a25fb)||_0x7f0154['addEventListener']&&_0x7f0154['addEventListener'](_0x51dd52,_0x5a25fb)),_0x452ef3['add']&&(_0x452ef3['add']['call'](_0x7f0154,_0x36f51e),_0x36f51e['handler']['guid']||(_0x36f51e['handler']['guid']=_0x18b14d['guid'])),_0x49f7ec?_0x46726a['splice'](_0x46726a['delegateCount']++,0x0,_0x36f51e):_0x46726a['push'](_0x36f51e),_0x327343['event']['global'][_0x51dd52]=!0x0);

}
},'remove':function(_0x5b63a8,_0x47bcda,_0x509865,_0x46280a,_0x3975c6){
var _0x506f25,_0x30dd61,_0x503c44,_0x25ac46,_0x147754,_0x3f3080,_0x5c63fb,_0x100978,_0x1eedc3,_0x12446e,_0x2298dc,_0x53ce01=_0x14ec45['hasData'](_0x5b63a8)&&_0x14ec45['get'](_0x5b63a8);
if(_0x53ce01&&(_0x25ac46=_0x53ce01['events'])){
_0x47bcda=(_0x47bcda||'')['match'](_0x3e71db)||[''];
for(_0x147754=_0x47bcda['length'];
_0x147754--;
)if(_0x503c44=_0x33a0d8['exec'](_0x47bcda[_0x147754])||[],_0x1eedc3=_0x2298dc=_0x503c44[0x1],_0x12446e=(_0x503c44[0x2]||'')['split']('.')['sort'](),_0x1eedc3){
_0x5c63fb=_0x327343['event']['special'][_0x1eedc3]||{

};
_0x1eedc3=(_0x46280a?_0x5c63fb['delegateType']:_0x5c63fb['bindType'])||_0x1eedc3;
_0x100978=_0x25ac46[_0x1eedc3]||[];
_0x503c44=_0x503c44[0x2]&&RegExp('(^|\x5c.)'+_0x12446e['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)');
for(_0x30dd61=_0x506f25=_0x100978['length'];
_0x506f25--;
)_0x3f3080=_0x100978[_0x506f25],!_0x3975c6&&_0x2298dc!==_0x3f3080['origType']||_0x509865&&_0x509865['guid']!==_0x3f3080['guid']||_0x503c44&&!_0x503c44['test'](_0x3f3080['namespace'])||_0x46280a&&_0x46280a!==_0x3f3080['selector']&&('**'!==_0x46280a||!_0x3f3080['selector'])||(_0x100978['splice'](_0x506f25,0x1),_0x3f3080['selector']&&_0x100978['delegateCount']--,_0x5c63fb['remove']&&_0x5c63fb['remove']['call'](_0x5b63a8,_0x3f3080));
_0x30dd61&&!_0x100978['length']&&(_0x5c63fb['teardown']&&!0x1!==_0x5c63fb['teardown']['call'](_0x5b63a8,_0x12446e,_0x53ce01['handle'])||_0x327343['removeEvent'](_0x5b63a8,_0x1eedc3,_0x53ce01['handle']),delete _0x25ac46[_0x1eedc3]);

}else for(_0x1eedc3 in _0x25ac46)_0x327343['event']['remove'](_0x5b63a8,_0x1eedc3+_0x47bcda[_0x147754],_0x509865,_0x46280a,!0x0);
_0x327343['isEmptyObject'](_0x25ac46)&&_0x14ec45['remove'](_0x5b63a8,'handle\x20events');

}
},'dispatch':function(_0x6e619d){
var _0x33aacc=_0x327343['event']['fix'](_0x6e619d),_0x333114,_0x4093e8,_0x4cbc62,_0x33f156,_0x33b602,_0x31639a,_0x838db2=Array(arguments['length']);
_0x4093e8=(_0x14ec45['get'](this,'events')||{

})[_0x33aacc['type']]||[];
var _0x575fc6=_0x327343['event']['special'][_0x33aacc['type']]||{

};
_0x838db2[0x0]=_0x33aacc;
for(_0x333114=0x1;
_0x333114<arguments['length'];
_0x333114++)_0x838db2[_0x333114]=arguments[_0x333114];
if(_0x33aacc['delegateTarget']=this,!_0x575fc6['preDispatch']||!0x1!==_0x575fc6['preDispatch']['call'](this,_0x33aacc)){
_0x31639a=_0x327343['event']['handlers']['call'](this,_0x33aacc,_0x4093e8);
for(_0x333114=0x0;
(_0x33f156=_0x31639a[_0x333114++])&&!_0x33aacc['isPropagationStopped']();
){
_0x33aacc['currentTarget']=_0x33f156['elem'];
for(_0x4093e8=0x0;
(_0x33b602=_0x33f156['handlers'][_0x4093e8++])&&!_0x33aacc['isImmediatePropagationStopped']();
)_0x33aacc['rnamespace']&&!_0x33aacc['rnamespace']['test'](_0x33b602['namespace'])||(_0x33aacc['handleObj']=_0x33b602,_0x33aacc['data']=_0x33b602['data'],_0x4cbc62=((_0x327343['event']['special'][_0x33b602['origType']]||{

})['handle']||_0x33b602['handler'])['apply'](_0x33f156['elem'],_0x838db2),void 0x0!==_0x4cbc62&&!0x1===(_0x33aacc['result']=_0x4cbc62)&&(_0x33aacc['preventDefault'](),_0x33aacc['stopPropagation']()));

}return _0x575fc6['postDispatch']&&_0x575fc6['postDispatch']['call'](this,_0x33aacc),_0x33aacc['result'];

}
},'handlers':function(_0x488da7,_0x3a8127){
var _0x2276c6,_0x122de3,_0xfba54a,_0x2d671c,_0x3fb98a,_0x15eaf6=[],_0x165971=_0x3a8127['delegateCount'],_0x2756dc=_0x488da7['target'];
if(_0x165971&&_0x2756dc['nodeType']&&!('click'===_0x488da7['type']&&0x1<=_0x488da7['button']))for(;
_0x2756dc!==this;
_0x2756dc=_0x2756dc['parentNode']||this)if(0x1===_0x2756dc['nodeType']&&('click'!==_0x488da7['type']||!0x0!==_0x2756dc['disabled'])){
_0x2d671c=[];
_0x3fb98a={

};
for(_0x2276c6=0x0;
_0x2276c6<_0x165971;
_0x2276c6++)_0x122de3=_0x3a8127[_0x2276c6],_0xfba54a=_0x122de3['selector']+'\x20',void 0x0===_0x3fb98a[_0xfba54a]&&(_0x3fb98a[_0xfba54a]=_0x122de3['needsContext']?-0x1<_0x327343(_0xfba54a,this)['index'](_0x2756dc):_0x327343['find'](_0xfba54a,this,null,[_0x2756dc])['length']),_0x3fb98a[_0xfba54a]&&_0x2d671c['push'](_0x122de3);
_0x2d671c['length']&&_0x15eaf6['push']({
'elem':_0x2756dc,'handlers':_0x2d671c
});

}return _0x2756dc=this,_0x165971<_0x3a8127['length']&&_0x15eaf6['push']({
'elem':_0x2756dc,'handlers':_0x3a8127['slice'](_0x165971)
}),_0x15eaf6;

},'addProp':function(_0x34a410,_0x65651c){
Object['defineProperty'](_0x327343['Event']['prototype'],_0x34a410,{
'enumerable':!0x0,'configurable':!0x0,'get':_0x327343['isFunction'](_0x65651c)?function(){
if(this['originalEvent'])return _0x65651c(this['originalEvent']);

}:function(){
if(this['originalEvent'])return this['originalEvent'][_0x34a410];

},'set':function(_0x214bbd){
Object['defineProperty'](this,_0x34a410,{
'enumerable':!0x0,'configurable':!0x0,'writable':!0x0,'value':_0x214bbd
});

}
});

},'fix':function(_0x58f60f){
return _0x58f60f[_0x327343['expando']]?_0x58f60f:new _0x327343['Event'](_0x58f60f);

},'special':{
'load':{
'noBubble':!0x0
},'focus':{
'trigger':function(){
if(this!==_0x4b5748()&&this['focus'])return this['focus'](),!0x1;

},'delegateType':'focusin'
},'blur':{
'trigger':function(){
if(this===_0x4b5748()&&this['blur'])return this['blur'](),!0x1;

},'delegateType':'focusout'
},'click':{
'trigger':function(){
if('checkbox'===this['type']&&this['click']&&_0x24b6ae(this,'input'))return this['click'](),!0x1;

},'_default':function(_0x1dfcb2){
return _0x24b6ae(_0x1dfcb2['target'],'a');

}
},'beforeunload':{
'postDispatch':function(_0x4dda9b){
void 0x0!==_0x4dda9b['result']&&_0x4dda9b['originalEvent']&&(_0x4dda9b['originalEvent']['returnValue']=_0x4dda9b['result']);

}
}
}
};
_0x327343['removeEvent']=function(_0x4b283b,_0x1b38a0,_0x4022fa){
_0x4b283b['removeEventListener']&&_0x4b283b['removeEventListener'](_0x1b38a0,_0x4022fa);

};
_0x327343['Event']=function(_0x2b26fe,_0x1f70f5){
return this instanceof _0x327343['Event']?(_0x2b26fe&&_0x2b26fe['type']?(this['originalEvent']=_0x2b26fe,this['type']=_0x2b26fe['type'],this['isDefaultPrevented']=_0x2b26fe['defaultPrevented']||void 0x0===_0x2b26fe['defaultPrevented']&&!0x1===_0x2b26fe['returnValue']?_0x366c1e:_0x2f89bc,this['target']=_0x2b26fe['target']&&0x3===_0x2b26fe['target']['nodeType']?_0x2b26fe['target']['parentNode']:_0x2b26fe['target'],this['currentTarget']=_0x2b26fe['currentTarget'],this['relatedTarget']=_0x2b26fe['relatedTarget']):this['type']=_0x2b26fe,_0x1f70f5&&_0x327343['extend'](this,_0x1f70f5),this['timeStamp']=_0x2b26fe&&_0x2b26fe['timeStamp']||_0x327343['now'](),void(this[_0x327343['expando']]=!0x0)):new _0x327343['Event'](_0x2b26fe,_0x1f70f5);

};
_0x327343['Event']['prototype']={
'constructor':_0x327343['Event'],'isDefaultPrevented':_0x2f89bc,'isPropagationStopped':_0x2f89bc,'isImmediatePropagationStopped':_0x2f89bc,'isSimulated':!0x1,'preventDefault':function(){
var _0x5ee2da=this['originalEvent'];
this['isDefaultPrevented']=_0x366c1e;
_0x5ee2da&&!this['isSimulated']&&_0x5ee2da['preventDefault']();

},'stopPropagation':function(){
var _0xebea25=this['originalEvent'];
this['isPropagationStopped']=_0x366c1e;
_0xebea25&&!this['isSimulated']&&_0xebea25['stopPropagation']();

},'stopImmediatePropagation':function(){
var _0x56fc87=this['originalEvent'];
this['isImmediatePropagationStopped']=_0x366c1e;
_0x56fc87&&!this['isSimulated']&&_0x56fc87['stopImmediatePropagation']();
this['stopPropagation']();

}
};
_0x327343['each']({
'altKey':!0x0,'bubbles':!0x0,'cancelable':!0x0,'changedTouches':!0x0,'ctrlKey':!0x0,'detail':!0x0,'eventPhase':!0x0,'metaKey':!0x0,'pageX':!0x0,'pageY':!0x0,'shiftKey':!0x0,'view':!0x0,'char':!0x0,'charCode':!0x0,'key':!0x0,'keyCode':!0x0,'button':!0x0,'buttons':!0x0,'clientX':!0x0,'clientY':!0x0,'offsetX':!0x0,'offsetY':!0x0,'pointerId':!0x0,'pointerType':!0x0,'screenX':!0x0,'screenY':!0x0,'targetTouches':!0x0,'toElement':!0x0,'touches':!0x0,'which':function(_0x37cbcc){
var _0x4881d6=_0x37cbcc['button'];
return null==_0x37cbcc['which']&&_0xe524b0['test'](_0x37cbcc['type'])?null!=_0x37cbcc['charCode']?_0x37cbcc['charCode']:_0x37cbcc['keyCode']:!_0x37cbcc['which']&&void 0x0!==_0x4881d6&&_0x33d93c['test'](_0x37cbcc['type'])?0x1&_0x4881d6?0x1:0x2&_0x4881d6?0x3:0x4&_0x4881d6?0x2:0x0:_0x37cbcc['which'];

}
},_0x327343['event']['addProp']);
_0x327343['each']({
'mouseenter':'mouseover','mouseleave':'mouseout','pointerenter':'pointerover','pointerleave':'pointerout'
},function(_0x401301,_0x517999){
_0x327343['event']['special'][_0x401301]={
'delegateType':_0x517999,'bindType':_0x517999,'handle':function(_0x7c755b){
var _0x467a75,_0x35195e=_0x7c755b['relatedTarget'],_0x308b63=_0x7c755b['handleObj'];
return _0x35195e&&(_0x35195e===this||_0x327343['contains'](this,_0x35195e))||(_0x7c755b['type']=_0x308b63['origType'],_0x467a75=_0x308b63['handler']['apply'](this,arguments),_0x7c755b['type']=_0x517999),_0x467a75;

}
};

});
_0x327343['fn']['extend']({
'on':function(_0xf12b4,_0x29a23c,_0x33a5ff,_0x2c4409){
return _0x9d09c5(this,_0xf12b4,_0x29a23c,_0x33a5ff,_0x2c4409);

},'one':function(_0x47a319,_0x4335f9,_0x555b52,_0x12c1b9){
return _0x9d09c5(this,_0x47a319,_0x4335f9,_0x555b52,_0x12c1b9,0x1);

},'off':function(_0x56c222,_0x3e50a5,_0x3b9ae3){
var _0x3545a2,_0x46bba8;
if(_0x56c222&&_0x56c222['preventDefault']&&_0x56c222['handleObj'])return _0x3545a2=_0x56c222['handleObj'],_0x327343(_0x56c222['delegateTarget'])['off'](_0x3545a2['namespace']?_0x3545a2['origType']+'.'+_0x3545a2['namespace']:_0x3545a2['origType'],_0x3545a2['selector'],_0x3545a2['handler']),this;
if('object'==typeof _0x56c222){
for(_0x46bba8 in _0x56c222)this['off'](_0x46bba8,_0x3e50a5,_0x56c222[_0x46bba8]);
return this;

}return!0x1!==_0x3e50a5&&'function'!=typeof _0x3e50a5||(_0x3b9ae3=_0x3e50a5,_0x3e50a5=void 0x0),!0x1===_0x3b9ae3&&(_0x3b9ae3=_0x2f89bc),this['each'](function(){
_0x327343['event']['remove'](this,_0x56c222,_0x3b9ae3,_0x3e50a5);

});

}
});
var _0x2390fb=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,_0x27e087=/<script|<style|<link/i,_0xad7a3=/checked\s*(?:[^=]|=\s*.checked.)/i,_0x4ab1da=/^true\/(.*)/,_0x2daba8=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
_0x327343['extend']({
'htmlPrefilter':function(_0x489004){
return _0x489004['replace'](_0x2390fb,'<$1></$2>');

},'clone':function(_0x37e329,_0x589169,_0x3ea883){
var _0x98818c,_0x57f59b,_0x2c4a82,_0x4dfae3,_0x417af6=_0x37e329['cloneNode'](!0x0),_0x26f08c=_0x327343['contains'](_0x37e329['ownerDocument'],_0x37e329);
if(!_0x1eff9e['noCloneChecked']&&!(0x1!==_0x37e329['nodeType']&&0xb!==_0x37e329['nodeType']||_0x327343['isXMLDoc'](_0x37e329))){
_0x4dfae3=_0x195555(_0x417af6);
_0x2c4a82=_0x195555(_0x37e329);
_0x98818c=0x0;
for(_0x57f59b=_0x2c4a82['length'];
_0x98818c<_0x57f59b;
_0x98818c++){
var _0x2f025e=_0x2c4a82[_0x98818c],_0x2df02c=_0x4dfae3[_0x98818c],_0x4f194b=_0x2df02c['nodeName']['toLowerCase']();
'input'===_0x4f194b&&_0x28ba18['test'](_0x2f025e['type'])?_0x2df02c['checked']=_0x2f025e['checked']:'input'!==_0x4f194b&&'textarea'!==_0x4f194b||(_0x2df02c['defaultValue']=_0x2f025e['defaultValue']);

}
}if(_0x589169)if(_0x3ea883){
_0x2c4a82=_0x2c4a82||_0x195555(_0x37e329);
_0x4dfae3=_0x4dfae3||_0x195555(_0x417af6);
_0x98818c=0x0;
for(_0x57f59b=_0x2c4a82['length'];
_0x98818c<_0x57f59b;
_0x98818c++)_0x1b3c45(_0x2c4a82[_0x98818c],_0x4dfae3[_0x98818c]);

}else _0x1b3c45(_0x37e329,_0x417af6);
return _0x4dfae3=_0x195555(_0x417af6,'script'),0x0<_0x4dfae3['length']&&_0x1c74c1(_0x4dfae3,!_0x26f08c&&_0x195555(_0x37e329,'script')),_0x417af6;

},'cleanData':function(_0x4076fe){
for(var _0x1bced9,_0x116d4f,_0x1c900d,_0x5ab697=_0x327343['event']['special'],_0x1dfae8=0x0;
void 0x0!==(_0x116d4f=_0x4076fe[_0x1dfae8]);
_0x1dfae8++)if(_0xb383f1(_0x116d4f)){
if(_0x1bced9=_0x116d4f[_0x14ec45['expando']]){
if(_0x1bced9['events'])for(_0x1c900d in _0x1bced9['events'])_0x5ab697[_0x1c900d]?_0x327343['event']['remove'](_0x116d4f,_0x1c900d):_0x327343['removeEvent'](_0x116d4f,_0x1c900d,_0x1bced9['handle']);
_0x116d4f[_0x14ec45['expando']]=void 0x0;

}_0x116d4f[_0x1bfc94['expando']]&&(_0x116d4f[_0x1bfc94['expando']]=void 0x0);

}
}
});
_0x327343['fn']['extend']({
'detach':function(_0x827f49){
return _0x4c7823(this,_0x827f49,!0x0);

},'remove':function(_0x7e70fe){
return _0x4c7823(this,_0x7e70fe);

},'text':function(_0x6c8ff2){
return _0x3471a6(this,function(_0x3258a9){
return void 0x0===_0x3258a9?_0x327343['text'](this):this['empty']()['each'](function(){
0x1!==this['nodeType']&&0xb!==this['nodeType']&&0x9!==this['nodeType']||(this['textContent']=_0x3258a9);

});

},null,_0x6c8ff2,arguments['length']);

},'append':function(){
return _0x1b6b37(this,arguments,function(_0x308631){
(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType'])&&_0x47b63f(this,_0x308631)['appendChild'](_0x308631);

});

},'prepend':function(){
return _0x1b6b37(this,arguments,function(_0x479cb4){
if(0x1===this['nodeType']||0xb===this['nodeType']||0x9===this['nodeType']){
var _0x51085a=_0x47b63f(this,_0x479cb4);
_0x51085a['insertBefore'](_0x479cb4,_0x51085a['firstChild']);

}
});

},'before':function(){
return _0x1b6b37(this,arguments,function(_0x5fc739){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5fc739,this);

});

},'after':function(){
return _0x1b6b37(this,arguments,function(_0x5d70dc){
this['parentNode']&&this['parentNode']['insertBefore'](_0x5d70dc,this['nextSibling']);

});

},'empty':function(){
for(var _0x20cd8c,_0x9b5f1a=0x0;
null!=(_0x20cd8c=this[_0x9b5f1a]);
_0x9b5f1a++)0x1===_0x20cd8c['nodeType']&&(_0x327343['cleanData'](_0x195555(_0x20cd8c,!0x1)),_0x20cd8c['textContent']='');
return this;

},'clone':function(_0x3eeb2b,_0x3e4690){
return _0x3eeb2b=null!=_0x3eeb2b&&_0x3eeb2b,_0x3e4690=null==_0x3e4690?_0x3eeb2b:_0x3e4690,this['map'](function(){
return _0x327343['clone'](this,_0x3eeb2b,_0x3e4690);

});

},'html':function(_0x9e9427){
return _0x3471a6(this,function(_0x2bd432){
var _0x4b881a=this[0x0]||{

},_0xea0b37=0x0,_0x15a33d=this['length'];
if(void 0x0===_0x2bd432&&0x1===_0x4b881a['nodeType'])return _0x4b881a['innerHTML'];
if('string'==typeof _0x2bd432&&!_0x27e087['test'](_0x2bd432)&&!_0x1e4881[(_0x8b68fc['exec'](_0x2bd432)||['',''])[0x1]['toLowerCase']()]){
_0x2bd432=_0x327343['htmlPrefilter'](_0x2bd432);
try{
for(;
_0xea0b37<_0x15a33d;
_0xea0b37++)_0x4b881a=this[_0xea0b37]||{

},0x1===_0x4b881a['nodeType']&&(_0x327343['cleanData'](_0x195555(_0x4b881a,!0x1)),_0x4b881a['innerHTML']=_0x2bd432);
_0x4b881a=0x0;

}catch(_0x51394e){

}
}_0x4b881a&&this['empty']()['append'](_0x2bd432);

},null,_0x9e9427,arguments['length']);

},'replaceWith':function(){
var _0x4c6acc=[];
return _0x1b6b37(this,arguments,function(_0x5904fc){
var _0x1a8fe7=this['parentNode'];
0x0>_0x327343['inArray'](this,_0x4c6acc)&&(_0x327343['cleanData'](_0x195555(this)),_0x1a8fe7&&_0x1a8fe7['replaceChild'](_0x5904fc,this));

},_0x4c6acc);

}
});
_0x327343['each']({
'appendTo':'append','prependTo':'prepend','insertBefore':'before','insertAfter':'after','replaceAll':'replaceWith'
},function(_0x35e6c3,_0x5b8074){
_0x327343['fn'][_0x35e6c3]=function(_0x2b32ea){
for(var _0x42b265=[],_0x1a043c=_0x327343(_0x2b32ea),_0x296333=_0x1a043c['length']-0x1,_0x25f4d6=0x0;
_0x25f4d6<=_0x296333;
_0x25f4d6++)_0x2b32ea=_0x25f4d6===_0x296333?this:this['clone'](!0x0),_0x327343(_0x1a043c[_0x25f4d6])[_0x5b8074](_0x2b32ea),_0x22a232['apply'](_0x42b265,_0x2b32ea['get']());
return this['pushStack'](_0x42b265);

};

});
var _0x479498=/^margin/,_0x1c300e=RegExp('^('+_0x2a526a+')(?!px)[a-z%]+$','i'),_0x1c17c2=function(_0x279edc){
var _0x162fb7=_0x279edc['ownerDocument']['defaultView'];
return _0x162fb7&&_0x162fb7['opener']||(_0x162fb7=_0x3a827d),_0x162fb7['getComputedStyle'](_0x279edc);

},_0x59a9c8=function(){
if(_0x5aea83){
_0x5aea83['style']['cssText']='box-sizing:border-box;
position:relative;
display:block;
margin:auto;
border:1px;
padding:1px;
top:1%;
width:50%';
_0x5aea83['innerHTML']='';
_0x5c9f27['appendChild'](_0x20a233);
var _0x363791=_0x3a827d['getComputedStyle'](_0x5aea83);
_0x2a0fe1='1%'!==_0x363791['top'];
_0x490ce3='2px'===_0x363791['marginLeft'];
_0x1bc3dc='4px'===_0x363791['width'];
_0x5aea83['style']['marginRight']='50%';
_0x23271a='4px'===_0x363791['marginRight'];
_0x5c9f27['removeChild'](_0x20a233);
_0x5aea83=null;

}
},_0x2a0fe1,_0x1bc3dc,_0x23271a,_0x490ce3,_0x20a233=_0xa4437c['createElement']('div'),_0x5aea83=_0xa4437c['createElement']('div');
_0x5aea83['style']&&(_0x5aea83['style']['backgroundClip']='content-box',_0x5aea83['cloneNode'](!0x0)['style']['backgroundClip']='',_0x1eff9e['clearCloneStyle']='content-box'===_0x5aea83['style']['backgroundClip'],_0x20a233['style']['cssText']='border:0;
width:8px;
height:0;
top:0;
left:-9999px;
padding:0;
margin-top:1px;
position:absolute',_0x20a233['appendChild'](_0x5aea83),_0x327343['extend'](_0x1eff9e,{
'pixelPosition':function(){
return _0x59a9c8(),_0x2a0fe1;

},'boxSizingReliable':function(){
return _0x59a9c8(),_0x1bc3dc;

},'pixelMarginRight':function(){
return _0x59a9c8(),_0x23271a;

},'reliableMarginLeft':function(){
return _0x59a9c8(),_0x490ce3;

}
}));
!0x0;
var _0x2b885d=/^(none|table(?!-c[ea]).+)/,_0x40c8e9=/^--/,_0x5c01a0={
'position':'absolute','visibility':'hidden','display':'block'
},_0x412c9d={
'letterSpacing':'0','fontWeight':'400'
},_0x38ca5b=['Webkit','Moz','ms'],_0x48c706=_0xa4437c['createElement']('div')['style'];
_0x327343['extend']({
'cssHooks':{
'opacity':{
'get':function(_0x723197,_0x238820){
if(_0x238820){
var _0x518a23=_0x3f3c13(_0x723197,'opacity');
return''===_0x518a23?'1':_0x518a23;

}
}
}
},'cssNumber':{
'animationIterationCount':!0x0,'columnCount':!0x0,'fillOpacity':!0x0,'flexGrow':!0x0,'flexShrink':!0x0,'fontWeight':!0x0,'lineHeight':!0x0,'opacity':!0x0,'order':!0x0,'orphans':!0x0,'widows':!0x0,'zIndex':!0x0,'zoom':!0x0
},'cssProps':{
'float':'cssFloat'
},'style':function(_0x24e466,_0x5b9133,_0x3d130c,_0xd9fe37){
if(_0x24e466&&0x3!==_0x24e466['nodeType']&&0x8!==_0x24e466['nodeType']&&_0x24e466['style']){
var _0x382c7a,_0x517455,_0x1b7855,_0x5dd55f=_0x327343['camelCase'](_0x5b9133),_0x9b3b5=_0x40c8e9['test'](_0x5b9133),_0x2f3036=_0x24e466['style'];
return _0x9b3b5||(_0x5b9133=_0x2f95c7(_0x5dd55f)),_0x1b7855=_0x327343['cssHooks'][_0x5b9133]||_0x327343['cssHooks'][_0x5dd55f],void 0x0===_0x3d130c?_0x1b7855&&'get'in _0x1b7855&&void 0x0!==(_0x382c7a=_0x1b7855['get'](_0x24e466,!0x1,_0xd9fe37))?_0x382c7a:_0x2f3036[_0x5b9133]:(_0x517455=typeof _0x3d130c,'string'===_0x517455&&(_0x382c7a=_0x4cedce['exec'](_0x3d130c))&&_0x382c7a[0x1]&&(_0x3d130c=_0x372a83(_0x24e466,_0x5b9133,_0x382c7a),_0x517455='number'),null!=_0x3d130c&&_0x3d130c===_0x3d130c&&('number'===_0x517455&&(_0x3d130c+=_0x382c7a&&_0x382c7a[0x3]||(_0x327343['cssNumber'][_0x5dd55f]?'':'px')),_0x1eff9e['clearCloneStyle']||''!==_0x3d130c||0x0!==_0x5b9133['indexOf']('background')||(_0x2f3036[_0x5b9133]='inherit'),_0x1b7855&&'set'in _0x1b7855&&void 0x0===(_0x3d130c=_0x1b7855['set'](_0x24e466,_0x3d130c,_0xd9fe37))||(_0x9b3b5?_0x2f3036['setProperty'](_0x5b9133,_0x3d130c):_0x2f3036[_0x5b9133]=_0x3d130c)),void 0x0);

}
},'css':function(_0x1eb708,_0x1aa278,_0x1884a1,_0x5cbf19){
var _0x27c86d,_0x275383,_0x144ac5,_0x2ae67e=_0x327343['camelCase'](_0x1aa278);
return _0x40c8e9['test'](_0x1aa278)||(_0x1aa278=_0x2f95c7(_0x2ae67e)),_0x144ac5=_0x327343['cssHooks'][_0x1aa278]||_0x327343['cssHooks'][_0x2ae67e],_0x144ac5&&'get'in _0x144ac5&&(_0x27c86d=_0x144ac5['get'](_0x1eb708,!0x0,_0x1884a1)),void 0x0===_0x27c86d&&(_0x27c86d=_0x3f3c13(_0x1eb708,_0x1aa278,_0x5cbf19)),'normal'===_0x27c86d&&_0x1aa278 in _0x412c9d&&(_0x27c86d=_0x412c9d[_0x1aa278]),''===_0x1884a1||_0x1884a1?(_0x275383=parseFloat(_0x27c86d),!0x0===_0x1884a1||isFinite(_0x275383)?_0x275383||0x0:_0x27c86d):_0x27c86d;

}
});
_0x327343['each'](['height','width'],function(_0x21c791,_0x5f29b7){
_0x327343['cssHooks'][_0x5f29b7]={
'get':function(_0x345722,_0x173485,_0x3086b8){
if(_0x173485)return!_0x2b885d['test'](_0x327343['css'](_0x345722,'display'))||_0x345722['getClientRects']()['length']&&_0x345722['getBoundingClientRect']()['width']?_0x32b2ec(_0x345722,_0x5f29b7,_0x3086b8):_0x2e1d7c(_0x345722,_0x5c01a0,function(){
return _0x32b2ec(_0x345722,_0x5f29b7,_0x3086b8);

});

},'set':function(_0x1735e8,_0x3dab06,_0x12495e){
var _0x59bef1,_0x2505c8=_0x12495e&&_0x1c17c2(_0x1735e8);
_0x12495e=_0x12495e&&_0xde2b37(_0x1735e8,_0x5f29b7,_0x12495e,'border-box'===_0x327343['css'](_0x1735e8,'boxSizing',!0x1,_0x2505c8),_0x2505c8);
return _0x12495e&&(_0x59bef1=_0x4cedce['exec'](_0x3dab06))&&'px'!==(_0x59bef1[0x3]||'px')&&(_0x1735e8['style'][_0x5f29b7]=_0x3dab06,_0x3dab06=_0x327343['css'](_0x1735e8,_0x5f29b7)),_0x2c6585(_0x1735e8,_0x3dab06,_0x12495e);

}
};

});
_0x327343['cssHooks']['marginLeft']=_0x475869(_0x1eff9e['reliableMarginLeft'],function(_0x5b9bc9,_0x575f34){
if(_0x575f34)return(parseFloat(_0x3f3c13(_0x5b9bc9,'marginLeft'))||_0x5b9bc9['getBoundingClientRect']()['left']-_0x2e1d7c(_0x5b9bc9,{
'marginLeft':0x0
},function(){
return _0x5b9bc9['getBoundingClientRect']()['left'];

}))+'px';

});
_0x327343['each']({
'margin':'','padding':'','border':'Width'
},function(_0x2a99ee,_0x528e07){
_0x327343['cssHooks'][_0x2a99ee+_0x528e07]={
'expand':function(_0xa35148){
var _0x30b1d3=0x0,_0x24fccc={

};
for(_0xa35148='string'==typeof _0xa35148?_0xa35148['split']('\x20'):[_0xa35148];
0x4>_0x30b1d3;
_0x30b1d3++)_0x24fccc[_0x2a99ee+_0x1d0982[_0x30b1d3]+_0x528e07]=_0xa35148[_0x30b1d3]||_0xa35148[_0x30b1d3-0x2]||_0xa35148[0x0];
return _0x24fccc;

}
};
_0x479498['test'](_0x2a99ee)||(_0x327343['cssHooks'][_0x2a99ee+_0x528e07]['set']=_0x2c6585);

});
_0x327343['fn']['extend']({
'css':function(_0x4081f2,_0x1b9cea){
return _0x3471a6(this,function(_0x5b8fd9,_0x456b3e,_0x3eb731){
var _0x3d8c2c,_0x53c902={

},_0x1286aa=0x0;
if(Array['isArray'](_0x456b3e)){
_0x3eb731=_0x1c17c2(_0x5b8fd9);
for(_0x3d8c2c=_0x456b3e['length'];
_0x1286aa<_0x3d8c2c;
_0x1286aa++)_0x53c902[_0x456b3e[_0x1286aa]]=_0x327343['css'](_0x5b8fd9,_0x456b3e[_0x1286aa],!0x1,_0x3eb731);
return _0x53c902;

}return void 0x0!==_0x3eb731?_0x327343['style'](_0x5b8fd9,_0x456b3e,_0x3eb731):_0x327343['css'](_0x5b8fd9,_0x456b3e);

},_0x4081f2,_0x1b9cea,0x1<arguments['length']);

}
});
_0x327343['Tween']=_0x459756;
_0x459756['prototype']={
'constructor':_0x459756,'init':function(_0x2f3d23,_0xd0f6b7,_0x14b085,_0x3cc609,_0x3db803,_0x2a3624){
this['elem']=_0x2f3d23;
this['prop']=_0x14b085;
this['easing']=_0x3db803||_0x327343['easing']['_default'];
this['options']=_0xd0f6b7;
this['start']=this['now']=this['cur']();
this['end']=_0x3cc609;
this['unit']=_0x2a3624||(_0x327343['cssNumber'][_0x14b085]?'':'px');

},'cur':function(){
var _0x37873a=_0x459756['propHooks'][this['prop']];
return _0x37873a&&_0x37873a['get']?_0x37873a['get'](this):_0x459756['propHooks']['_default']['get'](this);

},'run':function(_0x360217){
var _0x59d09d,_0x18b27c=_0x459756['propHooks'][this['prop']];
return this['options']['duration']?this['pos']=_0x59d09d=_0x327343['easing'][this['easing']](_0x360217,this['options']['duration']*_0x360217,0x0,0x1,this['options']['duration']):this['pos']=_0x59d09d=_0x360217,this['now']=(this['end']-this['start'])*_0x59d09d+this['start'],this['options']['step']&&this['options']['step']['call'](this['elem'],this['now'],this),_0x18b27c&&_0x18b27c['set']?_0x18b27c['set'](this):_0x459756['propHooks']['_default']['set'](this),this;

}
};
_0x459756['prototype']['init']['prototype']=_0x459756['prototype'];
_0x459756['propHooks']={
'_default':{
'get':function(_0x24e428){
var _0x1bf389;
return 0x1!==_0x24e428['elem']['nodeType']||null!=_0x24e428['elem'][_0x24e428['prop']]&&null==_0x24e428['elem']['style'][_0x24e428['prop']]?_0x24e428['elem'][_0x24e428['prop']]:(_0x1bf389=_0x327343['css'](_0x24e428['elem'],_0x24e428['prop'],''),_0x1bf389&&'auto'!==_0x1bf389?_0x1bf389:0x0);

},'set':function(_0x5acb20){
_0x327343['fx']['step'][_0x5acb20['prop']]?_0x327343['fx']['step'][_0x5acb20['prop']](_0x5acb20):0x1!==_0x5acb20['elem']['nodeType']||null==_0x5acb20['elem']['style'][_0x327343['cssProps'][_0x5acb20['prop']]]&&!_0x327343['cssHooks'][_0x5acb20['prop']]?_0x5acb20['elem'][_0x5acb20['prop']]=_0x5acb20['now']:_0x327343['style'](_0x5acb20['elem'],_0x5acb20['prop'],_0x5acb20['now']+_0x5acb20['unit']);

}
}
};
_0x459756['propHooks']['scrollTop']=_0x459756['propHooks']['scrollLeft']={
'set':function(_0x481de9){
_0x481de9['elem']['nodeType']&&_0x481de9['elem']['parentNode']&&(_0x481de9['elem'][_0x481de9['prop']]=_0x481de9['now']);

}
};
_0x327343['easing']={
'linear':function(_0x17d17e){
return _0x17d17e;

},'swing':function(_0x54e8df){
return 0.5-Math['cos'](_0x54e8df*Math['PI'])/0x2;

},'_default':'swing'
};
_0x327343['fx']=_0x459756['prototype']['init'];
_0x327343['fx']['step']={

};
var _0x512908,_0x1c2ec4,_0x3669be=/^(?:toggle|show|hide)$/,_0x2754f0=/queueHooks$/;
_0x327343['Animation']=_0x327343['extend'](_0x472da4,{
'tweeners':{
'*':[function(_0x44e1f4,_0x2272b1){
var _0x32640e=this['createTween'](_0x44e1f4,_0x2272b1);
return _0x372a83(_0x32640e['elem'],_0x44e1f4,_0x4cedce['exec'](_0x2272b1),_0x32640e),_0x32640e;

}]
},'tweener':function(_0x35f1ee,_0x95d87d){
_0x327343['isFunction'](_0x35f1ee)?(_0x95d87d=_0x35f1ee,_0x35f1ee=['*']):_0x35f1ee=_0x35f1ee['match'](_0x3e71db);
for(var _0x274665,_0x356457=0x0,_0x87fc3d=_0x35f1ee['length'];
_0x356457<_0x87fc3d;
_0x356457++)_0x274665=_0x35f1ee[_0x356457],_0x472da4['tweeners'][_0x274665]=_0x472da4['tweeners'][_0x274665]||[],_0x472da4['tweeners'][_0x274665]['unshift'](_0x95d87d);

},'prefilters':[function(_0x4f5914,_0x4c7458,_0x157cee){
var _0x3ffc3d,_0x36a29e,_0x498b76,_0x542798,_0x318aa0,_0x38823d,_0x4c5437,_0x283c0e,_0x1307b1='width'in _0x4c7458||'height'in _0x4c7458,_0x2a47c4=this,_0x488f8d={

},_0x32f5ad=_0x4f5914['style'],_0x44217d=_0x4f5914['nodeType']&&_0x157f61(_0x4f5914),_0x40988f=_0x14ec45['get'](_0x4f5914,'fxshow');
_0x157cee['queue']||(_0x542798=_0x327343['_queueHooks'](_0x4f5914,'fx'),null==_0x542798['unqueued']&&(_0x542798['unqueued']=0x0,_0x318aa0=_0x542798['empty']['fire'],_0x542798['empty']['fire']=function(){
_0x542798['unqueued']||_0x318aa0();

}),_0x542798['unqueued']++,_0x2a47c4['always'](function(){
_0x2a47c4['always'](function(){
_0x542798['unqueued']--;
_0x327343['queue'](_0x4f5914,'fx')['length']||_0x542798['empty']['fire']();

});

}));
for(_0x3ffc3d in _0x4c7458)if(_0x36a29e=_0x4c7458[_0x3ffc3d],_0x3669be['test'](_0x36a29e)){
if(delete _0x4c7458[_0x3ffc3d],_0x498b76=_0x498b76||'toggle'===_0x36a29e,_0x36a29e===(_0x44217d?'hide':'show')){
if('show'!==_0x36a29e||!_0x40988f||void 0x0===_0x40988f[_0x3ffc3d])continue;
_0x44217d=!0x0;

}_0x488f8d[_0x3ffc3d]=_0x40988f&&_0x40988f[_0x3ffc3d]||_0x327343['style'](_0x4f5914,_0x3ffc3d);

}if(_0x38823d=!_0x327343['isEmptyObject'](_0x4c7458),_0x38823d||!_0x327343['isEmptyObject'](_0x488f8d))for(_0x3ffc3d in(_0x1307b1&&0x1===_0x4f5914['nodeType']&&(_0x157cee['overflow']=[_0x32f5ad['overflow'],_0x32f5ad['overflowX'],_0x32f5ad['overflowY']],_0x4c5437=_0x40988f&&_0x40988f['display'],null==_0x4c5437&&(_0x4c5437=_0x14ec45['get'](_0x4f5914,'display')),_0x283c0e=_0x327343['css'](_0x4f5914,'display'),'none'===_0x283c0e&&(_0x4c5437?_0x283c0e=_0x4c5437:(_0x488ed3([_0x4f5914],!0x0),_0x4c5437=_0x4f5914['style']['display']||_0x4c5437,_0x283c0e=_0x327343['css'](_0x4f5914,'display'),_0x488ed3([_0x4f5914]))),('inline'===_0x283c0e||'inline-block'===_0x283c0e&&null!=_0x4c5437)&&'none'===_0x327343['css'](_0x4f5914,'float')&&(_0x38823d||(_0x2a47c4['done'](function(){
_0x32f5ad['display']=_0x4c5437;

}),null==_0x4c5437&&(_0x283c0e=_0x32f5ad['display'],_0x4c5437='none'===_0x283c0e?'':_0x283c0e)),_0x32f5ad['display']='inline-block')),_0x157cee['overflow']&&(_0x32f5ad['overflow']='hidden',_0x2a47c4['always'](function(){
_0x32f5ad['overflow']=_0x157cee['overflow'][0x0];
_0x32f5ad['overflowX']=_0x157cee['overflow'][0x1];
_0x32f5ad['overflowY']=_0x157cee['overflow'][0x2];

})),_0x38823d=!0x1,_0x488f8d))_0x38823d||(_0x40988f?'hidden'in _0x40988f&&(_0x44217d=_0x40988f['hidden']):_0x40988f=_0x14ec45['access'](_0x4f5914,'fxshow',{
'display':_0x4c5437
}),_0x498b76&&(_0x40988f['hidden']=!_0x44217d),_0x44217d&&_0x488ed3([_0x4f5914],!0x0),_0x2a47c4['done'](function(){
_0x44217d||_0x488ed3([_0x4f5914]);
_0x14ec45['remove'](_0x4f5914,'fxshow');
for(_0x3ffc3d in _0x488f8d)_0x327343['style'](_0x4f5914,_0x3ffc3d,_0x488f8d[_0x3ffc3d]);

})),_0x38823d=_0x21b96d(_0x44217d?_0x40988f[_0x3ffc3d]:0x0,_0x3ffc3d,_0x2a47c4),_0x3ffc3d in _0x40988f||(_0x40988f[_0x3ffc3d]=_0x38823d['start'],_0x44217d&&(_0x38823d['end']=_0x38823d['start'],_0x38823d['start']=0x0));

}],'prefilter':function(_0x49f28d,_0x275f9a){
_0x275f9a?_0x472da4['prefilters']['unshift'](_0x49f28d):_0x472da4['prefilters']['push'](_0x49f28d);

}
});
_0x327343['speed']=function(_0x30d204,_0x398a72,_0x412547){
var _0x34366d=_0x30d204&&'object'==typeof _0x30d204?_0x327343['extend']({

},_0x30d204):{
'complete':_0x412547||!_0x412547&&_0x398a72||_0x327343['isFunction'](_0x30d204)&&_0x30d204,'duration':_0x30d204,'easing':_0x412547&&_0x398a72||_0x398a72&&!_0x327343['isFunction'](_0x398a72)&&_0x398a72
};
return _0x327343['fx']['off']?_0x34366d['duration']=0x0:'number'!=typeof _0x34366d['duration']&&(_0x34366d['duration']in _0x327343['fx']['speeds']?_0x34366d['duration']=_0x327343['fx']['speeds'][_0x34366d['duration']]:_0x34366d['duration']=_0x327343['fx']['speeds']['_default']),null!=_0x34366d['queue']&&!0x0!==_0x34366d['queue']||(_0x34366d['queue']='fx'),_0x34366d['old']=_0x34366d['complete'],_0x34366d['complete']=function(){
_0x327343['isFunction'](_0x34366d['old'])&&_0x34366d['old']['call'](this);
_0x34366d['queue']&&_0x327343['dequeue'](this,_0x34366d['queue']);

},_0x34366d;

};
_0x327343['fn']['extend']({
'fadeTo':function(_0x358f68,_0x43cd04,_0xc92e5f,_0x37fedc){
return this['filter'](_0x157f61)['css']('opacity',0x0)['show']()['end']()['animate']({
'opacity':_0x43cd04
},_0x358f68,_0xc92e5f,_0x37fedc);

},'animate':function(_0x237e17,_0xc1efde,_0x4b772d,_0x823e5b){
var _0x7961f9=_0x327343['isEmptyObject'](_0x237e17),_0x1d6dda=_0x327343['speed'](_0xc1efde,_0x4b772d,_0x823e5b);
_0xc1efde=function(){
var _0x2c70ae=_0x472da4(this,_0x327343['extend']({

},_0x237e17),_0x1d6dda);
(_0x7961f9||_0x14ec45['get'](this,'finish'))&&_0x2c70ae['stop'](!0x0);

};
return _0xc1efde['finish']=_0xc1efde,_0x7961f9||!0x1===_0x1d6dda['queue']?this['each'](_0xc1efde):this['queue'](_0x1d6dda['queue'],_0xc1efde);

},'stop':function(_0x14c40a,_0x453ece,_0x53ddb2){
var _0x30b9ba=function(_0x4124d2){
var _0x211ffe=_0x4124d2['stop'];
delete _0x4124d2['stop'];
_0x211ffe(_0x53ddb2);

};
return'string'!=typeof _0x14c40a&&(_0x53ddb2=_0x453ece,_0x453ece=_0x14c40a,_0x14c40a=void 0x0),_0x453ece&&!0x1!==_0x14c40a&&this['queue'](_0x14c40a||'fx',[]),this['each'](function(){
var _0x29a25d=!0x0,_0x11f827=null!=_0x14c40a&&_0x14c40a+'queueHooks',_0x6b1df9=_0x327343['timers'],_0x414e26=_0x14ec45['get'](this);
if(_0x11f827)_0x414e26[_0x11f827]&&_0x414e26[_0x11f827]['stop']&&_0x30b9ba(_0x414e26[_0x11f827]);
else for(_0x11f827 in _0x414e26)_0x414e26[_0x11f827]&&_0x414e26[_0x11f827]['stop']&&_0x2754f0['test'](_0x11f827)&&_0x30b9ba(_0x414e26[_0x11f827]);
for(_0x11f827=_0x6b1df9['length'];
_0x11f827--;
)_0x6b1df9[_0x11f827]['elem']!==this||null!=_0x14c40a&&_0x6b1df9[_0x11f827]['queue']!==_0x14c40a||(_0x6b1df9[_0x11f827]['anim']['stop'](_0x53ddb2),_0x29a25d=!0x1,_0x6b1df9['splice'](_0x11f827,0x1));
!_0x29a25d&&_0x53ddb2||_0x327343['dequeue'](this,_0x14c40a);

});

},'finish':function(_0x4f40e8){
return!0x1!==_0x4f40e8&&(_0x4f40e8=_0x4f40e8||'fx'),this['each'](function(){
var _0x5cace1,_0x424c52=_0x14ec45['get'](this),_0x4d74aa=_0x424c52[_0x4f40e8+'queue'];
_0x5cace1=_0x424c52[_0x4f40e8+'queueHooks'];
var _0x2f1fdd=_0x327343['timers'],_0x423f8b=_0x4d74aa?_0x4d74aa['length']:0x0;
_0x424c52['finish']=!0x0;
_0x327343['queue'](this,_0x4f40e8,[]);
_0x5cace1&&_0x5cace1['stop']&&_0x5cace1['stop']['call'](this,!0x0);
for(_0x5cace1=_0x2f1fdd['length'];
_0x5cace1--;
)_0x2f1fdd[_0x5cace1]['elem']===this&&_0x2f1fdd[_0x5cace1]['queue']===_0x4f40e8&&(_0x2f1fdd[_0x5cace1]['anim']['stop'](!0x0),_0x2f1fdd['splice'](_0x5cace1,0x1));
for(_0x5cace1=0x0;
_0x5cace1<_0x423f8b;
_0x5cace1++)_0x4d74aa[_0x5cace1]&&_0x4d74aa[_0x5cace1]['finish']&&_0x4d74aa[_0x5cace1]['finish']['call'](this);
delete _0x424c52['finish'];

});

}
});
_0x327343['each'](['toggle','show','hide'],function(_0x4fb9a8,_0x3ccff7){
var _0x25cfd2=_0x327343['fn'][_0x3ccff7];
_0x327343['fn'][_0x3ccff7]=function(_0x43828c,_0x100bf5,_0x3d751c){
return null==_0x43828c||'boolean'==typeof _0x43828c?_0x25cfd2['apply'](this,arguments):this['animate'](_0x409ce2(_0x3ccff7,!0x0),_0x43828c,_0x100bf5,_0x3d751c);

};

});
_0x327343['each']({
'slideDown':_0x409ce2('show'),'slideUp':_0x409ce2('hide'),'slideToggle':_0x409ce2('toggle'),'fadeIn':{
'opacity':'show'
},'fadeOut':{
'opacity':'hide'
},'fadeToggle':{
'opacity':'toggle'
}
},function(_0x549e46,_0x191c30){
_0x327343['fn'][_0x549e46]=function(_0x3904f1,_0x80919d,_0x5dcc52){
return this['animate'](_0x191c30,_0x3904f1,_0x80919d,_0x5dcc52);

};

});
_0x327343['timers']=[];
_0x327343['fx']['tick']=function(){
var _0x9c170,_0x4d6367=0x0,_0x115869=_0x327343['timers'];
for(_0x512908=_0x327343['now']();
_0x4d6367<_0x115869['length'];
_0x4d6367++)_0x9c170=_0x115869[_0x4d6367],_0x9c170()||_0x115869[_0x4d6367]!==_0x9c170||_0x115869['splice'](_0x4d6367--,0x1);
_0x115869['length']||_0x327343['fx']['stop']();
_0x512908=void 0x0;

};
_0x327343['fx']['timer']=function(_0x196d5c){
_0x327343['timers']['push'](_0x196d5c);
_0x327343['fx']['start']();

};
_0x327343['fx']['interval']=0xd;
_0x327343['fx']['start']=function(){
_0x1c2ec4||(_0x1c2ec4=!0x0,_0x23c346());

};
_0x327343['fx']['stop']=function(){
_0x1c2ec4=null;

};
_0x327343['fx']['speeds']={
'slow':0x258,'fast':0xc8,'_default':0x190
};
_0x327343['fn']['delay']=function(_0x245628,_0x3bdc94){
return _0x245628=_0x327343['fx']?_0x327343['fx']['speeds'][_0x245628]||_0x245628:_0x245628,_0x3bdc94=_0x3bdc94||'fx',this['queue'](_0x3bdc94,function(_0x54e933,_0x31b2bf){
var _0x27ba79=_0x3a827d['setTimeout'](_0x54e933,_0x245628);
_0x31b2bf['stop']=function(){
_0x3a827d['clearTimeout'](_0x27ba79);

};

});

};
var _0x58a261=_0xa4437c['createElement']('input'),_0x5c1e6d=_0xa4437c['createElement']('select')['appendChild'](_0xa4437c['createElement']('option'));
_0x58a261['type']='checkbox';
_0x1eff9e['checkOn']=''!==_0x58a261['value'];
_0x1eff9e['optSelected']=_0x5c1e6d['selected'];
_0x58a261=_0xa4437c['createElement']('input');
_0x58a261['value']='t';
_0x58a261['type']='radio';
_0x1eff9e['radioValue']='t'===_0x58a261['value'];
var _0x494d,_0x477b73=_0x327343['expr']['attrHandle'];
_0x327343['fn']['extend']({
'attr':function(_0x152df3,_0x405842){
return _0x3471a6(this,_0x327343['attr'],_0x152df3,_0x405842,0x1<arguments['length']);

},'removeAttr':function(_0x55972f){
return this['each'](function(){
_0x327343['removeAttr'](this,_0x55972f);

});

}
});
_0x327343['extend']({
'attr':function(_0x3e82e1,_0x4fdf77,_0x46934a){
var _0xa088cf,_0x369c8d,_0x3b8c44=_0x3e82e1['nodeType'];
if(0x3!==_0x3b8c44&&0x8!==_0x3b8c44&&0x2!==_0x3b8c44)return'undefined'==typeof _0x3e82e1['getAttribute']?_0x327343['prop'](_0x3e82e1,_0x4fdf77,_0x46934a):(0x1===_0x3b8c44&&_0x327343['isXMLDoc'](_0x3e82e1)||(_0x369c8d=_0x327343['attrHooks'][_0x4fdf77['toLowerCase']()]||(_0x327343['expr']['match']['bool']['test'](_0x4fdf77)?_0x494d:void 0x0)),void 0x0!==_0x46934a?null===_0x46934a?void _0x327343['removeAttr'](_0x3e82e1,_0x4fdf77):_0x369c8d&&'set'in _0x369c8d&&void 0x0!==(_0xa088cf=_0x369c8d['set'](_0x3e82e1,_0x46934a,_0x4fdf77))?_0xa088cf:(_0x3e82e1['setAttribute'](_0x4fdf77,_0x46934a+''),_0x46934a):_0x369c8d&&'get'in _0x369c8d&&null!==(_0xa088cf=_0x369c8d['get'](_0x3e82e1,_0x4fdf77))?_0xa088cf:(_0xa088cf=_0x327343['find']['attr'](_0x3e82e1,_0x4fdf77),null==_0xa088cf?void 0x0:_0xa088cf));

},'attrHooks':{
'type':{
'set':function(_0x5a73e5,_0x5602c8){
if(!_0x1eff9e['radioValue']&&'radio'===_0x5602c8&&_0x24b6ae(_0x5a73e5,'input')){
var _0x314123=_0x5a73e5['value'];
return _0x5a73e5['setAttribute']('type',_0x5602c8),_0x314123&&(_0x5a73e5['value']=_0x314123),_0x5602c8;

}
}
}
},'removeAttr':function(_0x7d3ce5,_0x1bd100){
var _0x40940d,_0x18d8db=0x0,_0x14a06c=_0x1bd100&&_0x1bd100['match'](_0x3e71db);
if(_0x14a06c&&0x1===_0x7d3ce5['nodeType'])for(;
_0x40940d=_0x14a06c[_0x18d8db++];
)_0x7d3ce5['removeAttribute'](_0x40940d);

}
});
_0x494d={
'set':function(_0x517395,_0x3eac72,_0x3a77c8){
return!0x1===_0x3eac72?_0x327343['removeAttr'](_0x517395,_0x3a77c8):_0x517395['setAttribute'](_0x3a77c8,_0x3a77c8),_0x3a77c8;

}
};
_0x327343['each'](_0x327343['expr']['match']['bool']['source']['match'](/\w+/g),function(_0x32aabe,_0xee5534){
var _0x31e13c=_0x477b73[_0xee5534]||_0x327343['find']['attr'];
_0x477b73[_0xee5534]=function(_0x25e225,_0x59aad8,_0x120e0e){
var _0x3daddd,_0x4a07b0,_0x130fd4=_0x59aad8['toLowerCase']();
return _0x120e0e||(_0x4a07b0=_0x477b73[_0x130fd4],_0x477b73[_0x130fd4]=_0x3daddd,_0x3daddd=null!=_0x31e13c(_0x25e225,_0x59aad8,_0x120e0e)?_0x130fd4:null,_0x477b73[_0x130fd4]=_0x4a07b0),_0x3daddd;

};

});
var _0x5e2841=/^(?:input|select|textarea|button)$/i,_0x28ba07=/^(?:a|area)$/i;
_0x327343['fn']['extend']({
'prop':function(_0x426438,_0x297e2a){
return _0x3471a6(this,_0x327343['prop'],_0x426438,_0x297e2a,0x1<arguments['length']);

},'removeProp':function(_0x64be3d){
return this['each'](function(){
delete this[_0x327343['propFix'][_0x64be3d]||_0x64be3d];

});

}
});
_0x327343['extend']({
'prop':function(_0xbaa4d7,_0x5becfb,_0x5ebbce){
var _0x4279dc,_0x3a3058,_0x5b99c0=_0xbaa4d7['nodeType'];
if(0x3!==_0x5b99c0&&0x8!==_0x5b99c0&&0x2!==_0x5b99c0)return 0x1===_0x5b99c0&&_0x327343['isXMLDoc'](_0xbaa4d7)||(_0x5becfb=_0x327343['propFix'][_0x5becfb]||_0x5becfb,_0x3a3058=_0x327343['propHooks'][_0x5becfb]),void 0x0!==_0x5ebbce?_0x3a3058&&'set'in _0x3a3058&&void 0x0!==(_0x4279dc=_0x3a3058['set'](_0xbaa4d7,_0x5ebbce,_0x5becfb))?_0x4279dc:_0xbaa4d7[_0x5becfb]=_0x5ebbce:_0x3a3058&&'get'in _0x3a3058&&null!==(_0x4279dc=_0x3a3058['get'](_0xbaa4d7,_0x5becfb))?_0x4279dc:_0xbaa4d7[_0x5becfb];

},'propHooks':{
'tabIndex':{
'get':function(_0x349947){
var _0x86c9fb=_0x327343['find']['attr'](_0x349947,'tabindex');
return _0x86c9fb?parseInt(_0x86c9fb,0xa):_0x5e2841['test'](_0x349947['nodeName'])||_0x28ba07['test'](_0x349947['nodeName'])&&_0x349947['href']?0x0:-0x1;

}
}
},'propFix':{
'for':'htmlFor','class':'className'
}
});
_0x1eff9e['optSelected']||(_0x327343['propHooks']['selected']={
'get':function(_0x4dfc42){
_0x4dfc42=_0x4dfc42['parentNode'];
return _0x4dfc42&&_0x4dfc42['parentNode']&&_0x4dfc42['parentNode']['selectedIndex'],null;

},'set':function(_0x3d5262){
_0x3d5262=_0x3d5262['parentNode'];
_0x3d5262&&(_0x3d5262['selectedIndex'],_0x3d5262['parentNode']&&_0x3d5262['parentNode']['selectedIndex']);

}
});
_0x327343['each']('tabIndex\x20readOnly\x20maxLength\x20cellSpacing\x20cellPadding\x20rowSpan\x20colSpan\x20useMap\x20frameBorder\x20contentEditable'['split']('\x20'),function(){
_0x327343['propFix'][this['toLowerCase']()]=this;

});
_0x327343['fn']['extend']({
'addClass':function(_0x278de1){
var _0x44f16c,_0x2b5e71,_0x41b4b7,_0x564b57,_0x4e04e4,_0x2c47a7,_0x5ec9da=0x0;
if(_0x327343['isFunction'](_0x278de1))return this['each'](function(_0xf8e8d){
_0x327343(this)['addClass'](_0x278de1['call'](this,_0xf8e8d,_0x3f72a3(this)));

});
if('string'==typeof _0x278de1&&_0x278de1)for(_0x44f16c=_0x278de1['match'](_0x3e71db)||[];
_0x2b5e71=this[_0x5ec9da++];
)if(_0x564b57=_0x3f72a3(_0x2b5e71),_0x41b4b7=0x1===_0x2b5e71['nodeType']&&'\x20'+_0x24c84c(_0x564b57)+'\x20'){
for(_0x2c47a7=0x0;
_0x4e04e4=_0x44f16c[_0x2c47a7++];
)0x0>_0x41b4b7['indexOf']('\x20'+_0x4e04e4+'\x20')&&(_0x41b4b7+=_0x4e04e4+'\x20');
_0x41b4b7=_0x24c84c(_0x41b4b7);
_0x564b57!==_0x41b4b7&&_0x2b5e71['setAttribute']('class',_0x41b4b7);

}return this;

},'removeClass':function(_0x3ee76f){
var _0x1268bd,_0x4bbe09,_0x2c5551,_0x5a9296,_0x35f937,_0xc7186,_0x29d534=0x0;
if(_0x327343['isFunction'](_0x3ee76f))return this['each'](function(_0x5b7e9c){
_0x327343(this)['removeClass'](_0x3ee76f['call'](this,_0x5b7e9c,_0x3f72a3(this)));

});
if(!arguments['length'])return this['attr']('class','');
if('string'==typeof _0x3ee76f&&_0x3ee76f)for(_0x1268bd=_0x3ee76f['match'](_0x3e71db)||[];
_0x4bbe09=this[_0x29d534++];
)if(_0x5a9296=_0x3f72a3(_0x4bbe09),_0x2c5551=0x1===_0x4bbe09['nodeType']&&'\x20'+_0x24c84c(_0x5a9296)+'\x20'){
for(_0xc7186=0x0;
_0x35f937=_0x1268bd[_0xc7186++];
)for(;
-0x1<_0x2c5551['indexOf']('\x20'+_0x35f937+'\x20');
)_0x2c5551=_0x2c5551['replace']('\x20'+_0x35f937+'\x20','\x20');
_0x2c5551=_0x24c84c(_0x2c5551);
_0x5a9296!==_0x2c5551&&_0x4bbe09['setAttribute']('class',_0x2c5551);

}return this;

},'toggleClass':function(_0x4a0537,_0x1a0e12){
var _0x5a2af4=typeof _0x4a0537;
return'boolean'==typeof _0x1a0e12&&'string'===_0x5a2af4?_0x1a0e12?this['addClass'](_0x4a0537):this['removeClass'](_0x4a0537):_0x327343['isFunction'](_0x4a0537)?this['each'](function(_0x26ab99){
_0x327343(this)['toggleClass'](_0x4a0537['call'](this,_0x26ab99,_0x3f72a3(this),_0x1a0e12),_0x1a0e12);

}):this['each'](function(){
var _0x255e30,_0x192268,_0x4dfa9d,_0x13cdf7;
if('string'===_0x5a2af4){
_0x192268=0x0;
_0x4dfa9d=_0x327343(this);
for(_0x13cdf7=_0x4a0537['match'](_0x3e71db)||[];
_0x255e30=_0x13cdf7[_0x192268++];
)_0x4dfa9d['hasClass'](_0x255e30)?_0x4dfa9d['removeClass'](_0x255e30):_0x4dfa9d['addClass'](_0x255e30);

}else void 0x0!==_0x4a0537&&'boolean'!==_0x5a2af4||(_0x255e30=_0x3f72a3(this),_0x255e30&&_0x14ec45['set'](this,'__className__',_0x255e30),this['setAttribute']&&this['setAttribute']('class',_0x255e30||!0x1===_0x4a0537?'':_0x14ec45['get'](this,'__className__')||''));

});

},'hasClass':function(_0x121484){
var _0x21e490,_0x1dee4b=0x0;
for(_0x121484='\x20'+_0x121484+'\x20';
_0x21e490=this[_0x1dee4b++];
)if(0x1===_0x21e490['nodeType']&&-0x1<('\x20'+_0x24c84c(_0x3f72a3(_0x21e490))+'\x20')['indexOf'](_0x121484))return!0x0;
return!0x1;

}
});
var _0x18970a=/\r/g;
_0x327343['fn']['extend']({
'val':function(_0x10191c){
var _0x7643d6,_0x1055aa,_0x4029d9,_0x4efb3d=this[0x0];
if(arguments['length'])return _0x4029d9=_0x327343['isFunction'](_0x10191c),this['each'](function(_0x2abf9a){
var _0x4f9b6a;
0x1===this['nodeType']&&(_0x4f9b6a=_0x4029d9?_0x10191c['call'](this,_0x2abf9a,_0x327343(this)['val']()):_0x10191c,null==_0x4f9b6a?_0x4f9b6a='':'number'==typeof _0x4f9b6a?_0x4f9b6a+='':Array['isArray'](_0x4f9b6a)&&(_0x4f9b6a=_0x327343['map'](_0x4f9b6a,function(_0xf8876e){
return null==_0xf8876e?'':_0xf8876e+'';

})),_0x7643d6=_0x327343['valHooks'][this['type']]||_0x327343['valHooks'][this['nodeName']['toLowerCase']()],_0x7643d6&&'set'in _0x7643d6&&void 0x0!==_0x7643d6['set'](this,_0x4f9b6a,'value')||(this['value']=_0x4f9b6a));

});
if(_0x4efb3d)return _0x7643d6=_0x327343['valHooks'][_0x4efb3d['type']]||_0x327343['valHooks'][_0x4efb3d['nodeName']['toLowerCase']()],_0x7643d6&&'get'in _0x7643d6&&void 0x0!==(_0x1055aa=_0x7643d6['get'](_0x4efb3d,'value'))?_0x1055aa:(_0x1055aa=_0x4efb3d['value'],'string'==typeof _0x1055aa?_0x1055aa['replace'](_0x18970a,''):null==_0x1055aa?'':_0x1055aa);

}
});
_0x327343['extend']({
'valHooks':{
'option':{
'get':function(_0x46ac33){
var _0x4009d6=_0x327343['find']['attr'](_0x46ac33,'value');
return null!=_0x4009d6?_0x4009d6:_0x24c84c(_0x327343['text'](_0x46ac33));

}
},'select':{
'get':function(_0xeb0f27){
var _0x1a78c7,_0x1da068,_0x33d62e=_0xeb0f27['options'],_0x942d89=_0xeb0f27['selectedIndex'],_0xa1cd73='select-one'===_0xeb0f27['type'],_0xc39f4e=_0xa1cd73?null:[],_0x264d84=_0xa1cd73?_0x942d89+0x1:_0x33d62e['length'];
for(_0x1da068=0x0>_0x942d89?_0x264d84:_0xa1cd73?_0x942d89:0x0;
_0x1da068<_0x264d84;
_0x1da068++)if(_0x1a78c7=_0x33d62e[_0x1da068],(_0x1a78c7['selected']||_0x1da068===_0x942d89)&&!_0x1a78c7['disabled']&&(!_0x1a78c7['parentNode']['disabled']||!_0x24b6ae(_0x1a78c7['parentNode'],'optgroup'))){
if(_0xeb0f27=_0x327343(_0x1a78c7)['val'](),_0xa1cd73)return _0xeb0f27;
_0xc39f4e['push'](_0xeb0f27);

}return _0xc39f4e;

},'set':function(_0x3c110f,_0xbe211d){
for(var _0x11118f,_0x5a1966,_0x1dd865=_0x3c110f['options'],_0x36dc96=_0x327343['makeArray'](_0xbe211d),_0x2ea249=_0x1dd865['length'];
_0x2ea249--;
)_0x5a1966=_0x1dd865[_0x2ea249],(_0x5a1966['selected']=-0x1<_0x327343['inArray'](_0x327343['valHooks']['option']['get'](_0x5a1966),_0x36dc96))&&(_0x11118f=!0x0);
return _0x11118f||(_0x3c110f['selectedIndex']=-0x1),_0x36dc96;

}
}
}
});
_0x327343['each'](['radio','checkbox'],function(){
_0x327343['valHooks'][this]={
'set':function(_0xe22a37,_0x544c62){
if(Array['isArray'](_0x544c62))return _0xe22a37['checked']=-0x1<_0x327343['inArray'](_0x327343(_0xe22a37)['val'](),_0x544c62);

}
};
_0x1eff9e['checkOn']||(_0x327343['valHooks'][this]['get']=function(_0x304850){
return null===_0x304850['getAttribute']('value')?'on':_0x304850['value'];

});

});
var _0x3f8577=/^(?:focusinfocus|focusoutblur)$/;
_0x327343['extend'](_0x327343['event'],{
'trigger':function(_0x3b4968,_0x48d6f7,_0x456274,_0x360f6b){
var _0x451fc9,_0x47bdca,_0x5cbf03,_0x19edb8,_0xa7d2b5,_0x2b5169,_0x10af2c,_0x33218c=[_0x456274||_0xa4437c],_0x1070b8=_0x5c43b0['call'](_0x3b4968,'type')?_0x3b4968['type']:_0x3b4968;
_0x451fc9=_0x5c43b0['call'](_0x3b4968,'namespace')?_0x3b4968['namespace']['split']('.'):[];
if(_0x47bdca=_0x5cbf03=_0x456274=_0x456274||_0xa4437c,0x3!==_0x456274['nodeType']&&0x8!==_0x456274['nodeType']&&!_0x3f8577['test'](_0x1070b8+_0x327343['event']['triggered'])&&(-0x1<_0x1070b8['indexOf']('.')&&(_0x451fc9=_0x1070b8['split']('.'),_0x1070b8=_0x451fc9['shift'](),_0x451fc9['sort']()),_0xa7d2b5=0x0>_0x1070b8['indexOf'](':')&&'on'+_0x1070b8,_0x3b4968=_0x3b4968[_0x327343['expando']]?_0x3b4968:new _0x327343['Event'](_0x1070b8,'object'==typeof _0x3b4968&&_0x3b4968),_0x3b4968['isTrigger']=_0x360f6b?0x2:0x3,_0x3b4968['namespace']=_0x451fc9['join']('.'),_0x3b4968['rnamespace']=_0x3b4968['namespace']?RegExp('(^|\x5c.)'+_0x451fc9['join']('\x5c.(?:.*\x5c.|)')+'(\x5c.|$)'):null,_0x3b4968['result']=void 0x0,_0x3b4968['target']||(_0x3b4968['target']=_0x456274),_0x48d6f7=null==_0x48d6f7?[_0x3b4968]:_0x327343['makeArray'](_0x48d6f7,[_0x3b4968]),_0x10af2c=_0x327343['event']['special'][_0x1070b8]||{

},_0x360f6b||!_0x10af2c['trigger']||!0x1!==_0x10af2c['trigger']['apply'](_0x456274,_0x48d6f7))){
if(!_0x360f6b&&!_0x10af2c['noBubble']&&!_0x327343['isWindow'](_0x456274)){
_0x19edb8=_0x10af2c['delegateType']||_0x1070b8;
for(_0x3f8577['test'](_0x19edb8+_0x1070b8)||(_0x47bdca=_0x47bdca['parentNode']);
_0x47bdca;
_0x47bdca=_0x47bdca['parentNode'])_0x33218c['push'](_0x47bdca),_0x5cbf03=_0x47bdca;
_0x5cbf03===(_0x456274['ownerDocument']||_0xa4437c)&&_0x33218c['push'](_0x5cbf03['defaultView']||_0x5cbf03['parentWindow']||_0x3a827d);

}for(_0x451fc9=0x0;
(_0x47bdca=_0x33218c[_0x451fc9++])&&!_0x3b4968['isPropagationStopped']();
)_0x3b4968['type']=0x1<_0x451fc9?_0x19edb8:_0x10af2c['bindType']||_0x1070b8,(_0x2b5169=(_0x14ec45['get'](_0x47bdca,'events')||{

})[_0x3b4968['type']]&&_0x14ec45['get'](_0x47bdca,'handle'))&&_0x2b5169['apply'](_0x47bdca,_0x48d6f7),(_0x2b5169=_0xa7d2b5&&_0x47bdca[_0xa7d2b5])&&_0x2b5169['apply']&&_0xb383f1(_0x47bdca)&&(_0x3b4968['result']=_0x2b5169['apply'](_0x47bdca,_0x48d6f7),!0x1===_0x3b4968['result']&&_0x3b4968['preventDefault']());
return _0x3b4968['type']=_0x1070b8,_0x360f6b||_0x3b4968['isDefaultPrevented']()||_0x10af2c['_default']&&!0x1!==_0x10af2c['_default']['apply'](_0x33218c['pop'](),_0x48d6f7)||!_0xb383f1(_0x456274)||_0xa7d2b5&&_0x327343['isFunction'](_0x456274[_0x1070b8])&&!_0x327343['isWindow'](_0x456274)&&(_0x5cbf03=_0x456274[_0xa7d2b5],_0x5cbf03&&(_0x456274[_0xa7d2b5]=null),_0x327343['event']['triggered']=_0x1070b8,_0x456274[_0x1070b8](),_0x327343['event']['triggered']=void 0x0,_0x5cbf03&&(_0x456274[_0xa7d2b5]=_0x5cbf03)),_0x3b4968['result'];

}
},'simulate':function(_0x69b2a7,_0x584902,_0x467772){
_0x69b2a7=_0x327343['extend'](new _0x327343['Event'](),_0x467772,{
'type':_0x69b2a7,'isSimulated':!0x0
});
_0x327343['event']['trigger'](_0x69b2a7,null,_0x584902);

}
});
_0x327343['fn']['extend']({
'trigger':function(_0x1ec664,_0x33cf14){
return this['each'](function(){
_0x327343['event']['trigger'](_0x1ec664,_0x33cf14,this);

});

},'triggerHandler':function(_0x386dc4,_0xd2a6ba){
var _0x3da41b=this[0x0];
if(_0x3da41b)return _0x327343['event']['trigger'](_0x386dc4,_0xd2a6ba,_0x3da41b,!0x0);

}
});
_0x327343['each']('blur\x20focus\x20focusin\x20focusout\x20resize\x20scroll\x20click\x20dblclick\x20mousedown\x20mouseup\x20mousemove\x20mouseover\x20mouseout\x20mouseenter\x20mouseleave\x20change\x20select\x20submit\x20keydown\x20keypress\x20keyup\x20contextmenu'['split']('\x20'),function(_0x42fd87,_0x4da11d){
_0x327343['fn'][_0x4da11d]=function(_0x4a4d03,_0x28b710){
return 0x0<arguments['length']?this['on'](_0x4da11d,null,_0x4a4d03,_0x28b710):this['trigger'](_0x4da11d);

};

});
_0x327343['fn']['extend']({
'hover':function(_0x2e863f,_0x12d91c){
return this['mouseenter'](_0x2e863f)['mouseleave'](_0x12d91c||_0x2e863f);

}
});
_0x1eff9e['focusin']='onfocusin'in _0x3a827d;
_0x1eff9e['focusin']||_0x327343['each']({
'focus':'focusin','blur':'focusout'
},function(_0x95914e,_0x5d3661){
var _0x4c4b0b=function(_0xeba304){
_0x327343['event']['simulate'](_0x5d3661,_0xeba304['target'],_0x327343['event']['fix'](_0xeba304));

};
_0x327343['event']['special'][_0x5d3661]={
'setup':function(){
var _0x604995=this['ownerDocument']||this,_0x3cd1f5=_0x14ec45['access'](_0x604995,_0x5d3661);
_0x3cd1f5||_0x604995['addEventListener'](_0x95914e,_0x4c4b0b,!0x0);
_0x14ec45['access'](_0x604995,_0x5d3661,(_0x3cd1f5||0x0)+0x1);

},'teardown':function(){
var _0x2e3d30=this['ownerDocument']||this,_0x42a514=_0x14ec45['access'](_0x2e3d30,_0x5d3661)-0x1;
_0x42a514?_0x14ec45['access'](_0x2e3d30,_0x5d3661,_0x42a514):(_0x2e3d30['removeEventListener'](_0x95914e,_0x4c4b0b,!0x0),_0x14ec45['remove'](_0x2e3d30,_0x5d3661));

}
};

});
var _0x274fc6=_0x3a827d['location'],_0x3ef7e5=_0x327343['now'](),_0x36aa70=/\?/;
_0x327343['parseXML']=function(_0x38f339){
var _0x5230e7;
if(!_0x38f339||'string'!=typeof _0x38f339)return null;
try{
_0x5230e7=new _0x3a827d['DOMParser']()['parseFromString'](_0x38f339,'text/xml');

}catch(_0x2521e2){
_0x5230e7=void 0x0;

}return _0x5230e7&&!_0x5230e7['getElementsByTagName']('parsererror')['length']||_0x327343['error']('Invalid\x20XML:\x20'+_0x38f339),_0x5230e7;

};
var _0x230593=/\[\]$/,_0x5407b5=/\r?\n/g,_0x1def5d=/^(?:submit|button|image|reset|file)$/i,_0x2f8e71=/^(?:input|select|textarea|keygen)/i;
_0x327343['param']=function(_0x5932bb,_0xe9b927){
var _0x4ff9a6,_0x9089e6=[],_0xf44c04=function(_0x11dfce,_0x26b8ea){
var _0x4b3657=_0x327343['isFunction'](_0x26b8ea)?_0x26b8ea():_0x26b8ea;
_0x9089e6[_0x9089e6['length']]=encodeURIComponent(_0x11dfce)+'='+encodeURIComponent(null==_0x4b3657?'':_0x4b3657);

};
if(Array['isArray'](_0x5932bb)||_0x5932bb['jquery']&&!_0x327343['isPlainObject'](_0x5932bb))_0x327343['each'](_0x5932bb,function(){
_0xf44c04(this['name'],this['value']);

});
else for(_0x4ff9a6 in _0x5932bb)_0x1a67bc(_0x4ff9a6,_0x5932bb[_0x4ff9a6],_0xe9b927,_0xf44c04);
return _0x9089e6['join']('&');

};
_0x327343['fn']['extend']({
'serialize':function(){
return _0x327343['param'](this['serializeArray']());

},'serializeArray':function(){
return this['map'](function(){
var _0x18f565=_0x327343['prop'](this,'elements');
return _0x18f565?_0x327343['makeArray'](_0x18f565):this;

})['filter'](function(){
var _0xbb80c0=this['type'];
return this['name']&&!_0x327343(this)['is'](':disabled')&&_0x2f8e71['test'](this['nodeName'])&&!_0x1def5d['test'](_0xbb80c0)&&(this['checked']||!_0x28ba18['test'](_0xbb80c0));

})['map'](function(_0x249dd6,_0x15a54b){
var _0x253941=_0x327343(this)['val']();
return null==_0x253941?null:Array['isArray'](_0x253941)?_0x327343['map'](_0x253941,function(_0x1f8bb4){
return{
'name':_0x15a54b['name'],'value':_0x1f8bb4['replace'](_0x5407b5,'\x0d\x0a')
};

}):{
'name':_0x15a54b['name'],'value':_0x253941['replace'](_0x5407b5,'\x0d\x0a')
};

})['get']();

}
});
var _0x257c0a=/%20/g,_0x3cb555=/#.*$/,_0x403cbf=/([?&])_=[^&]*/,_0x2e3e27=/^(.*?):[ \t]*([^\r\n]*)$/gm,_0x404d6d=/^(?:GET|HEAD)$/,_0x285a2d=/^\/\//,_0x33fe96={

},_0x2b65df={

},_0x54ba43='*/'['concat']('*'),_0x3bcdc0=_0xa4437c['createElement']('a');
_0x3bcdc0['href']=_0x274fc6['href'];
_0x327343['extend']({
'active':0x0,'lastModified':{

},'etag':{

},'ajaxSettings':{
'url':_0x274fc6['href'],'type':'GET','isLocal':/^(?:about|app|app-storage|.+-extension|file|res|widget):$/['test'](_0x274fc6['protocol']),'global':!0x0,'processData':!0x0,'async':!0x0,'contentType':'application/x-www-form-urlencoded;
\x20charset=UTF-8','accepts':{
'*':_0x54ba43,'text':'text/plain','html':'text/html','xml':'application/xml,\x20text/xml','json':'application/json,\x20text/javascript'
},'contents':{
'xml':/\bxml\b/,'html':/\bhtml/,'json':/\bjson\b/
},'responseFields':{
'xml':'responseXML','text':'responseText','json':'responseJSON'
},'converters':{
'*\x20text':String,'text\x20html':!0x0,'text\x20json':JSON['parse'],'text\x20xml':_0x327343['parseXML']
},'flatOptions':{
'url':!0x0,'context':!0x0
}
},'ajaxSetup':function(_0x30f0f9,_0x3fca3d){
return _0x3fca3d?_0x4caa75(_0x4caa75(_0x30f0f9,_0x327343['ajaxSettings']),_0x3fca3d):_0x4caa75(_0x327343['ajaxSettings'],_0x30f0f9);

},'ajaxPrefilter':_0x4d5891(_0x33fe96),'ajaxTransport':_0x4d5891(_0x2b65df),'ajax':function(_0x34efce,_0x356b77){
function _0x273e8b(_0x7f51ca,_0xc7f373,_0x83bee6,_0x3d72d9){
var _0x124cc6,_0x4b77ea,_0x222cf5,_0x2f80b1,_0x1dff26=_0xc7f373;
if(!_0x4b53cc){
_0x4b53cc=!0x0;
_0x1ed2db&&_0x3a827d['clearTimeout'](_0x1ed2db);
_0x4d357c=void 0x0;
_0x177a1c=_0x3d72d9||'';
_0x18a43e['readyState']=0x0<_0x7f51ca?0x4:0x0;
_0x3d72d9=0xc8<=_0x7f51ca&&0x12c>_0x7f51ca||0x130===_0x7f51ca;
if(_0x83bee6){
_0x222cf5=_0x541a44;
for(var _0x515eb7=_0x18a43e,_0x3ba7d5,_0xa09db4,_0x39ee62,_0x2aa07d,_0x299438=_0x222cf5['contents'],_0x34782e=_0x222cf5['dataTypes'];
'*'===_0x34782e[0x0];
)_0x34782e['shift'](),void 0x0===_0x3ba7d5&&(_0x3ba7d5=_0x222cf5['mimeType']||_0x515eb7['getResponseHeader']('Content-Type'));
if(_0x3ba7d5)for(_0xa09db4 in _0x299438)if(_0x299438[_0xa09db4]&&_0x299438[_0xa09db4]['test'](_0x3ba7d5)){
_0x34782e['unshift'](_0xa09db4);
break;

}if(_0x34782e[0x0]in _0x83bee6)_0x39ee62=_0x34782e[0x0];
else{
for(_0xa09db4 in _0x83bee6){
if(!_0x34782e[0x0]||_0x222cf5['converters'][_0xa09db4+'\x20'+_0x34782e[0x0]]){
_0x39ee62=_0xa09db4;
break;

}_0x2aa07d||(_0x2aa07d=_0xa09db4);

}_0x39ee62=_0x39ee62||_0x2aa07d;

}_0x222cf5=_0x83bee6=_0x39ee62?(_0x39ee62!==_0x34782e[0x0]&&_0x34782e['unshift'](_0x39ee62),_0x83bee6[_0x39ee62]):void 0x0;

}var _0x4732d8;
_0x5a9069:{
_0x83bee6=_0x541a44;
_0x3ba7d5=_0x222cf5;
_0xa09db4=_0x18a43e;
_0x39ee62=_0x3d72d9;
var _0x2ce039,_0x3ba7ec,_0x52ce07;
_0x222cf5={

};
_0x515eb7=_0x83bee6['dataTypes']['slice']();
if(_0x515eb7[0x1])for(_0x2ce039 in _0x83bee6['converters'])_0x222cf5[_0x2ce039['toLowerCase']()]=_0x83bee6['converters'][_0x2ce039];
for(_0x2aa07d=_0x515eb7['shift']();
_0x2aa07d;
)if(_0x83bee6['responseFields'][_0x2aa07d]&&(_0xa09db4[_0x83bee6['responseFields'][_0x2aa07d]]=_0x3ba7d5),!_0x52ce07&&_0x39ee62&&_0x83bee6['dataFilter']&&(_0x3ba7d5=_0x83bee6['dataFilter'](_0x3ba7d5,_0x83bee6['dataType'])),_0x52ce07=_0x2aa07d,_0x2aa07d=_0x515eb7['shift']())if('*'===_0x2aa07d)_0x2aa07d=_0x52ce07;
else if('*'!==_0x52ce07&&_0x52ce07!==_0x2aa07d){
if(_0x2ce039=_0x222cf5[_0x52ce07+'\x20'+_0x2aa07d]||_0x222cf5['*\x20'+_0x2aa07d],!_0x2ce039)for(_0x4732d8 in _0x222cf5)if(_0x3ba7ec=_0x4732d8['split']('\x20'),_0x3ba7ec[0x1]===_0x2aa07d&&(_0x2ce039=_0x222cf5[_0x52ce07+'\x20'+_0x3ba7ec[0x0]]||_0x222cf5['*\x20'+_0x3ba7ec[0x0]])){
!0x0===_0x2ce039?_0x2ce039=_0x222cf5[_0x4732d8]:!0x0!==_0x222cf5[_0x4732d8]&&(_0x2aa07d=_0x3ba7ec[0x0],_0x515eb7['unshift'](_0x3ba7ec[0x1]));
break;

}if(!0x0!==_0x2ce039)if(_0x2ce039&&_0x83bee6['throws'])_0x3ba7d5=_0x2ce039(_0x3ba7d5);
else try{
_0x3ba7d5=_0x2ce039(_0x3ba7d5);

}catch(_0x553ed4){
_0x4732d8={
'state':'parsererror','error':_0x2ce039?_0x553ed4:'No\x20conversion\x20from\x20'+_0x52ce07+'\x20to\x20'+_0x2aa07d
};
break _0x5a9069;

}
}_0x4732d8={
'state':'success','data':_0x3ba7d5
};

}_0x222cf5=_0x4732d8;
_0x3d72d9?(_0x541a44['ifModified']&&(_0x2f80b1=_0x18a43e['getResponseHeader']('Last-Modified'),_0x2f80b1&&(_0x327343['lastModified'][_0x1f2110]=_0x2f80b1),_0x2f80b1=_0x18a43e['getResponseHeader']('etag'),_0x2f80b1&&(_0x327343['etag'][_0x1f2110]=_0x2f80b1)),0xcc===_0x7f51ca||'HEAD'===_0x541a44['type']?_0x1dff26='nocontent':0x130===_0x7f51ca?_0x1dff26='notmodified':(_0x1dff26=_0x222cf5['state'],_0x124cc6=_0x222cf5['data'],_0x4b77ea=_0x222cf5['error'],_0x3d72d9=!_0x4b77ea)):(_0x4b77ea=_0x1dff26,!_0x7f51ca&&_0x1dff26||(_0x1dff26='error',0x0>_0x7f51ca&&(_0x7f51ca=0x0)));
_0x18a43e['status']=_0x7f51ca;
_0x18a43e['statusText']=(_0xc7f373||_0x1dff26)+'';
_0x3d72d9?_0x472a56['resolveWith'](_0x11fc96,[_0x124cc6,_0x1dff26,_0x18a43e]):_0x472a56['rejectWith'](_0x11fc96,[_0x18a43e,_0x1dff26,_0x4b77ea]);
_0x18a43e['statusCode'](_0x5e4c18);
_0x5e4c18=void 0x0;
_0x5d7a9a&&_0x20e828['trigger'](_0x3d72d9?'ajaxSuccess':'ajaxError',[_0x18a43e,_0x541a44,_0x3d72d9?_0x124cc6:_0x4b77ea]);
_0x42665c['fireWith'](_0x11fc96,[_0x18a43e,_0x1dff26]);
_0x5d7a9a&&(_0x20e828['trigger']('ajaxComplete',[_0x18a43e,_0x541a44]),--_0x327343['active']||_0x327343['event']['trigger']('ajaxStop'));

}
}'object'==typeof _0x34efce&&(_0x356b77=_0x34efce,_0x34efce=void 0x0);
_0x356b77=_0x356b77||{

};
var _0x4d357c,_0x1f2110,_0x177a1c,_0x49990d,_0x1ed2db,_0x368d24,_0x4b53cc,_0x5d7a9a,_0x3f9515,_0x3bf989,_0x541a44=_0x327343['ajaxSetup']({

},_0x356b77),_0x11fc96=_0x541a44['context']||_0x541a44,_0x20e828=_0x541a44['context']&&(_0x11fc96['nodeType']||_0x11fc96['jquery'])?_0x327343(_0x11fc96):_0x327343['event'],_0x472a56=_0x327343['Deferred'](),_0x42665c=_0x327343['Callbacks']('once\x20memory'),_0x5e4c18=_0x541a44['statusCode']||{

},_0x2b5c24={

},_0x36e7ed={

},_0x20e3bf='canceled',_0x18a43e={
'readyState':0x0,'getResponseHeader':function(_0x16dc05){
var _0x2fb05f;
if(_0x4b53cc){
if(!_0x49990d)for(_0x49990d={

};
_0x2fb05f=_0x2e3e27['exec'](_0x177a1c);
)_0x49990d[_0x2fb05f[0x1]['toLowerCase']()]=_0x2fb05f[0x2];
_0x2fb05f=_0x49990d[_0x16dc05['toLowerCase']()];

}return null==_0x2fb05f?null:_0x2fb05f;

},'getAllResponseHeaders':function(){
return _0x4b53cc?_0x177a1c:null;

},'setRequestHeader':function(_0x258eef,_0x1d1893){
return null==_0x4b53cc&&(_0x258eef=_0x36e7ed[_0x258eef['toLowerCase']()]=_0x36e7ed[_0x258eef['toLowerCase']()]||_0x258eef,_0x2b5c24[_0x258eef]=_0x1d1893),this;

},'overrideMimeType':function(_0x38d8c5){
return null==_0x4b53cc&&(_0x541a44['mimeType']=_0x38d8c5),this;

},'statusCode':function(_0xf251cc){
var _0x9ce827;
if(_0xf251cc)if(_0x4b53cc)_0x18a43e['always'](_0xf251cc[_0x18a43e['status']]);
else for(_0x9ce827 in _0xf251cc)_0x5e4c18[_0x9ce827]=[_0x5e4c18[_0x9ce827],_0xf251cc[_0x9ce827]];
return this;

},'abort':function(_0xfbed80){
_0xfbed80=_0xfbed80||_0x20e3bf;
return _0x4d357c&&_0x4d357c['abort'](_0xfbed80),_0x273e8b(0x0,_0xfbed80),this;

}
};
if(_0x472a56['promise'](_0x18a43e),_0x541a44['url']=((_0x34efce||_0x541a44['url']||_0x274fc6['href'])+'')['replace'](_0x285a2d,_0x274fc6['protocol']+'//'),_0x541a44['type']=_0x356b77['method']||_0x356b77['type']||_0x541a44['method']||_0x541a44['type'],_0x541a44['dataTypes']=(_0x541a44['dataType']||'*')['toLowerCase']()['match'](_0x3e71db)||[''],null==_0x541a44['crossDomain']){
_0x368d24=_0xa4437c['createElement']('a');
try{
_0x368d24['href']=_0x541a44['url'],_0x368d24['href']=_0x368d24['href'],_0x541a44['crossDomain']=_0x3bcdc0['protocol']+'//'+_0x3bcdc0['host']!=_0x368d24['protocol']+'//'+_0x368d24['host'];

}catch(_0x306193){
_0x541a44['crossDomain']=!0x0;

}
}if(_0x541a44['data']&&_0x541a44['processData']&&'string'!=typeof _0x541a44['data']&&(_0x541a44['data']=_0x327343['param'](_0x541a44['data'],_0x541a44['traditional'])),_0x28ec27(_0x33fe96,_0x541a44,_0x356b77,_0x18a43e),_0x4b53cc)return _0x18a43e;
(_0x5d7a9a=_0x327343['event']&&_0x541a44['global'])&&0x0===_0x327343['active']++&&_0x327343['event']['trigger']('ajaxStart');
_0x541a44['type']=_0x541a44['type']['toUpperCase']();
_0x541a44['hasContent']=!_0x404d6d['test'](_0x541a44['type']);
_0x1f2110=_0x541a44['url']['replace'](_0x3cb555,'');
_0x541a44['hasContent']?_0x541a44['data']&&_0x541a44['processData']&&0x0===(_0x541a44['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&(_0x541a44['data']=_0x541a44['data']['replace'](_0x257c0a,'+')):(_0x3bf989=_0x541a44['url']['slice'](_0x1f2110['length']),_0x541a44['data']&&(_0x1f2110+=(_0x36aa70['test'](_0x1f2110)?'&':'?')+_0x541a44['data'],delete _0x541a44['data']),!0x1===_0x541a44['cache']&&(_0x1f2110=_0x1f2110['replace'](_0x403cbf,'$1'),_0x3bf989=(_0x36aa70['test'](_0x1f2110)?'&':'?')+'_='+_0x3ef7e5++ +_0x3bf989),_0x541a44['url']=_0x1f2110+_0x3bf989);
_0x541a44['ifModified']&&(_0x327343['lastModified'][_0x1f2110]&&_0x18a43e['setRequestHeader']('If-Modified-Since',_0x327343['lastModified'][_0x1f2110]),_0x327343['etag'][_0x1f2110]&&_0x18a43e['setRequestHeader']('If-None-Match',_0x327343['etag'][_0x1f2110]));
(_0x541a44['data']&&_0x541a44['hasContent']&&!0x1!==_0x541a44['contentType']||_0x356b77['contentType'])&&_0x18a43e['setRequestHeader']('Content-Type',_0x541a44['contentType']);
_0x18a43e['setRequestHeader']('Accept',_0x541a44['dataTypes'][0x0]&&_0x541a44['accepts'][_0x541a44['dataTypes'][0x0]]?_0x541a44['accepts'][_0x541a44['dataTypes'][0x0]]+('*'!==_0x541a44['dataTypes'][0x0]?',\x20'+_0x54ba43+';
\x20q=0.01':''):_0x541a44['accepts']['*']);
for(_0x3f9515 in _0x541a44['headers'])_0x18a43e['setRequestHeader'](_0x3f9515,_0x541a44['headers'][_0x3f9515]);
if(_0x541a44['beforeSend']&&(!0x1===_0x541a44['beforeSend']['call'](_0x11fc96,_0x18a43e,_0x541a44)||_0x4b53cc))return _0x18a43e['abort']();
if(_0x20e3bf='abort',_0x42665c['add'](_0x541a44['complete']),_0x18a43e['done'](_0x541a44['success']),_0x18a43e['fail'](_0x541a44['error']),_0x4d357c=_0x28ec27(_0x2b65df,_0x541a44,_0x356b77,_0x18a43e)){
if(_0x18a43e['readyState']=0x1,_0x5d7a9a&&_0x20e828['trigger']('ajaxSend',[_0x18a43e,_0x541a44]),_0x4b53cc)return _0x18a43e;
_0x541a44['async']&&0x0<_0x541a44['timeout']&&(_0x1ed2db=_0x3a827d['setTimeout'](function(){
_0x18a43e['abort']('timeout');

},_0x541a44['timeout']));
try{
_0x4b53cc=!0x1,_0x4d357c['send'](_0x2b5c24,_0x273e8b);

}catch(_0x375e88){
if(_0x4b53cc)throw _0x375e88;
_0x273e8b(-0x1,_0x375e88);

}
}else _0x273e8b(-0x1,'No\x20Transport');
return _0x18a43e;

},'getJSON':function(_0x1bfa87,_0x25f64d,_0x20a2c5){
return _0x327343['get'](_0x1bfa87,_0x25f64d,_0x20a2c5,'json');

},'getScript':function(_0x4e42f3,_0x17a5ce){
return _0x327343['get'](_0x4e42f3,void 0x0,_0x17a5ce,'script');

}
});
_0x327343['each'](['get','post'],function(_0x30ebf5,_0xf88a3a){
_0x327343[_0xf88a3a]=function(_0xcfc40,_0x4e3644,_0x43614d,_0x158c93){
return _0x327343['isFunction'](_0x4e3644)&&(_0x158c93=_0x158c93||_0x43614d,_0x43614d=_0x4e3644,_0x4e3644=void 0x0),_0x327343['ajax'](_0x327343['extend']({
'url':_0xcfc40,'type':_0xf88a3a,'dataType':_0x158c93,'data':_0x4e3644,'success':_0x43614d
},_0x327343['isPlainObject'](_0xcfc40)&&_0xcfc40));

};

});
_0x327343['_evalUrl']=function(_0x4531c2){
return _0x327343['ajax']({
'url':_0x4531c2,'type':'GET','dataType':'script','cache':!0x0,'async':!0x1,'global':!0x1,'throws':!0x0
});

};
_0x327343['fn']['extend']({
'wrapAll':function(_0x56306c){
var _0x2987fa;
return this[0x0]&&(_0x327343['isFunction'](_0x56306c)&&(_0x56306c=_0x56306c['call'](this[0x0])),_0x2987fa=_0x327343(_0x56306c,this[0x0]['ownerDocument'])['eq'](0x0)['clone'](!0x0),this[0x0]['parentNode']&&_0x2987fa['insertBefore'](this[0x0]),_0x2987fa['map'](function(){
for(var _0x17a115=this;
_0x17a115['firstElementChild'];
)_0x17a115=_0x17a115['firstElementChild'];
return _0x17a115;

})['append'](this)),this;

},'wrapInner':function(_0x20f561){
return _0x327343['isFunction'](_0x20f561)?this['each'](function(_0x20d3e0){
_0x327343(this)['wrapInner'](_0x20f561['call'](this,_0x20d3e0));

}):this['each'](function(){
var _0x459dd9=_0x327343(this),_0x6503ee=_0x459dd9['contents']();
_0x6503ee['length']?_0x6503ee['wrapAll'](_0x20f561):_0x459dd9['append'](_0x20f561);

});

},'wrap':function(_0x2979ef){
var _0x672e09=_0x327343['isFunction'](_0x2979ef);
return this['each'](function(_0x1c99c7){
_0x327343(this)['wrapAll'](_0x672e09?_0x2979ef['call'](this,_0x1c99c7):_0x2979ef);

});

},'unwrap':function(_0x5aaf4b){
return this['parent'](_0x5aaf4b)['not']('body')['each'](function(){
_0x327343(this)['replaceWith'](this['childNodes']);

}),this;

}
});
_0x327343['expr']['pseudos']['hidden']=function(_0x410d80){
return!_0x327343['expr']['pseudos']['visible'](_0x410d80);

};
_0x327343['expr']['pseudos']['visible']=function(_0x37b325){
return!(!_0x37b325['offsetWidth']&&!_0x37b325['offsetHeight']&&!_0x37b325['getClientRects']()['length']);

};
_0x327343['ajaxSettings']['xhr']=function(){
try{
return new _0x3a827d['XMLHttpRequest']();

}catch(_0x5112e4){

}
};
var _0x40e527={
'0':0xc8,1223:0xcc
},_0x2615ac=_0x327343['ajaxSettings']['xhr']();
_0x1eff9e['cors']=!!_0x2615ac&&'withCredentials'in _0x2615ac;
_0x1eff9e['ajax']=_0x2615ac=!!_0x2615ac;
_0x327343['ajaxTransport'](function(_0x4c6ecc){
var _0x54a336,_0x3499d3;
if(_0x1eff9e['cors']||_0x2615ac&&!_0x4c6ecc['crossDomain'])return{
'send':function(_0x547361,_0x2c1fcf){
var _0x6f7869,_0x3fbccf=_0x4c6ecc['xhr']();
if(_0x3fbccf['open'](_0x4c6ecc['type'],_0x4c6ecc['url'],_0x4c6ecc['async'],_0x4c6ecc['username'],_0x4c6ecc['password']),_0x4c6ecc['xhrFields'])for(_0x6f7869 in _0x4c6ecc['xhrFields'])_0x3fbccf[_0x6f7869]=_0x4c6ecc['xhrFields'][_0x6f7869];
_0x4c6ecc['mimeType']&&_0x3fbccf['overrideMimeType']&&_0x3fbccf['overrideMimeType'](_0x4c6ecc['mimeType']);
_0x4c6ecc['crossDomain']||_0x547361['X-Requested-With']||(_0x547361['X-Requested-With']='XMLHttpRequest');
for(_0x6f7869 in _0x547361)_0x3fbccf['setRequestHeader'](_0x6f7869,_0x547361[_0x6f7869]);
_0x54a336=function(_0x60d07e){
return function(){
_0x54a336&&(_0x54a336=_0x3499d3=_0x3fbccf['onload']=_0x3fbccf['onerror']=_0x3fbccf['onabort']=_0x3fbccf['onreadystatechange']=null,'abort'===_0x60d07e?_0x3fbccf['abort']():'error'===_0x60d07e?'number'!=typeof _0x3fbccf['status']?_0x2c1fcf(0x0,'error'):_0x2c1fcf(_0x3fbccf['status'],_0x3fbccf['statusText']):_0x2c1fcf(_0x40e527[_0x3fbccf['status']]||_0x3fbccf['status'],_0x3fbccf['statusText'],'text'!==(_0x3fbccf['responseType']||'text')||'string'!=typeof _0x3fbccf['responseText']?{
'binary':_0x3fbccf['response']
}:{
'text':_0x3fbccf['responseText']
},_0x3fbccf['getAllResponseHeaders']()));

};

};
_0x3fbccf['onload']=_0x54a336();
_0x3499d3=_0x3fbccf['onerror']=_0x54a336('error');
void 0x0!==_0x3fbccf['onabort']?_0x3fbccf['onabort']=_0x3499d3:_0x3fbccf['onreadystatechange']=function(){
0x4===_0x3fbccf['readyState']&&_0x3a827d['setTimeout'](function(){
_0x54a336&&_0x3499d3();

});

};
_0x54a336=_0x54a336('abort');
try{
_0x3fbccf['send'](_0x4c6ecc['hasContent']&&_0x4c6ecc['data']||null);

}catch(_0x30b7d6){
if(_0x54a336)throw _0x30b7d6;

}
},'abort':function(){
_0x54a336&&_0x54a336();

}
};

});
_0x327343['ajaxPrefilter'](function(_0x2f6f99){
_0x2f6f99['crossDomain']&&(_0x2f6f99['contents']['script']=!0x1);

});
_0x327343['ajaxSetup']({
'accepts':{
'script':'text/javascript,\x20application/javascript,\x20application/ecmascript,\x20application/x-ecmascript'
},'contents':{
'script':/\b(?:java|ecma)script\b/
},'converters':{
'text\x20script':function(_0x46d572){
return _0x327343['globalEval'](_0x46d572),_0x46d572;

}
}
});
_0x327343['ajaxPrefilter']('script',function(_0x31ddb5){
void 0x0===_0x31ddb5['cache']&&(_0x31ddb5['cache']=!0x1);
_0x31ddb5['crossDomain']&&(_0x31ddb5['type']='GET');

});
_0x327343['ajaxTransport']('script',function(_0xfa308){
if(_0xfa308['crossDomain']){
var _0x4f18a5,_0x211407;
return{
'send':function(_0x2eea7b,_0x4ca53f){
_0x4f18a5=_0x327343('<script>')['prop']({
'charset':_0xfa308['scriptCharset'],'src':_0xfa308['url']
})['on']('load\x20error',_0x211407=function(_0x1bebee){
_0x4f18a5['remove']();
_0x211407=null;
_0x1bebee&&_0x4ca53f('error'===_0x1bebee['type']?0x194:0xc8,_0x1bebee['type']);

});
_0xa4437c['head']['appendChild'](_0x4f18a5[0x0]);

},'abort':function(){
_0x211407&&_0x211407();

}
};

}
});
var _0x5865b1=[],_0x21ec93=/(=)\?(?=&|$)|\?\?/;
_0x327343['ajaxSetup']({
'jsonp':'callback','jsonpCallback':function(){
var _0xb43dd7=_0x5865b1['pop']()||_0x327343['expando']+'_'+_0x3ef7e5++;
return this[_0xb43dd7]=!0x0,_0xb43dd7;

}
});
_0x327343['ajaxPrefilter']('json\x20jsonp',function(_0x231cd2,_0x3f1237,_0x42d377){
var _0x5d35b1,_0x57872d,_0xc03254,_0x318428=!0x1!==_0x231cd2['jsonp']&&(_0x21ec93['test'](_0x231cd2['url'])?'url':'string'==typeof _0x231cd2['data']&&0x0===(_0x231cd2['contentType']||'')['indexOf']('application/x-www-form-urlencoded')&&_0x21ec93['test'](_0x231cd2['data'])&&'data');
if(_0x318428||'jsonp'===_0x231cd2['dataTypes'][0x0])return _0x5d35b1=_0x231cd2['jsonpCallback']=_0x327343['isFunction'](_0x231cd2['jsonpCallback'])?_0x231cd2['jsonpCallback']():_0x231cd2['jsonpCallback'],_0x318428?_0x231cd2[_0x318428]=_0x231cd2[_0x318428]['replace'](_0x21ec93,'$1'+_0x5d35b1):!0x1!==_0x231cd2['jsonp']&&(_0x231cd2['url']+=(_0x36aa70['test'](_0x231cd2['url'])?'&':'?')+_0x231cd2['jsonp']+'='+_0x5d35b1),_0x231cd2['converters']['script\x20json']=function(){
return _0xc03254||_0x327343['error'](_0x5d35b1+'\x20was\x20not\x20called'),_0xc03254[0x0];

},_0x231cd2['dataTypes'][0x0]='json',_0x57872d=_0x3a827d[_0x5d35b1],_0x3a827d[_0x5d35b1]=function(){
_0xc03254=arguments;

},_0x42d377['always'](function(){
void 0x0===_0x57872d?_0x327343(_0x3a827d)['removeProp'](_0x5d35b1):_0x3a827d[_0x5d35b1]=_0x57872d;
_0x231cd2[_0x5d35b1]&&(_0x231cd2['jsonpCallback']=_0x3f1237['jsonpCallback'],_0x5865b1['push'](_0x5d35b1));
_0xc03254&&_0x327343['isFunction'](_0x57872d)&&_0x57872d(_0xc03254[0x0]);
_0xc03254=_0x57872d=void 0x0;

}),'script';

});
var _0x44d3b5=_0x1eff9e,_0xbcf996,_0x4369cf=_0xa4437c['implementation']['createHTMLDocument']('')['body'];
_0xbcf996=(_0x4369cf['innerHTML']='<form></form><form></form>',0x2===_0x4369cf['childNodes']['length']);
_0x44d3b5['createHTMLDocument']=_0xbcf996;
_0x327343['parseHTML']=function(_0x4cc640,_0xb665e9,_0x32615c){
if('string'!=typeof _0x4cc640)return[];
'boolean'==typeof _0xb665e9&&(_0x32615c=_0xb665e9,_0xb665e9=!0x1);
var _0x3959a4,_0x520fbe,_0x588c97;
return _0xb665e9||(_0x1eff9e['createHTMLDocument']?(_0xb665e9=_0xa4437c['implementation']['createHTMLDocument'](''),_0x3959a4=_0xb665e9['createElement']('base'),_0x3959a4['href']=_0xa4437c['location']['href'],_0xb665e9['head']['appendChild'](_0x3959a4)):_0xb665e9=_0xa4437c),_0x520fbe=_0x2f93d6['exec'](_0x4cc640),_0x588c97=!_0x32615c&&[],_0x520fbe?[_0xb665e9['createElement'](_0x520fbe[0x1])]:(_0x520fbe=_0x4ee587([_0x4cc640],_0xb665e9,_0x588c97),_0x588c97&&_0x588c97['length']&&_0x327343(_0x588c97)['remove'](),_0x327343['merge']([],_0x520fbe['childNodes']));

};
_0x327343['fn']['load']=function(_0x101039,_0x4a1cca,_0x5a46bc){
var _0x14807d,_0x77e636,_0x89828b,_0x42931d=this,_0x79779c=_0x101039['indexOf']('\x20');
return-0x1<_0x79779c&&(_0x14807d=_0x24c84c(_0x101039['slice'](_0x79779c)),_0x101039=_0x101039['slice'](0x0,_0x79779c)),_0x327343['isFunction'](_0x4a1cca)?(_0x5a46bc=_0x4a1cca,_0x4a1cca=void 0x0):_0x4a1cca&&'object'==typeof _0x4a1cca&&(_0x77e636='POST'),0x0<_0x42931d['length']&&_0x327343['ajax']({
'url':_0x101039,'type':_0x77e636||'GET','dataType':'html','data':_0x4a1cca
})['done'](function(_0x2ebe4e){
_0x89828b=arguments;
_0x42931d['html'](_0x14807d?_0x327343('<div>')['append'](_0x327343['parseHTML'](_0x2ebe4e))['find'](_0x14807d):_0x2ebe4e);

})['always'](_0x5a46bc&&function(_0x1b2533,_0x3c25ea){
_0x42931d['each'](function(){
_0x5a46bc['apply'](this,_0x89828b||[_0x1b2533['responseText'],_0x3c25ea,_0x1b2533]);

});

}),this;

};
_0x327343['each']('ajaxStart\x20ajaxStop\x20ajaxComplete\x20ajaxError\x20ajaxSuccess\x20ajaxSend'['split']('\x20'),function(_0x4e506b,_0x180041){
_0x327343['fn'][_0x180041]=function(_0xf13b15){
return this['on'](_0x180041,_0xf13b15);

};

});
_0x327343['expr']['pseudos']['animated']=function(_0x1473dc){
return _0x327343['grep'](_0x327343['timers'],function(_0x45a091){
return _0x1473dc===_0x45a091['elem'];

})['length'];

};
_0x327343['offset']={
'setOffset':function(_0x5e45dc,_0x30edd3,_0x1caa3c){
var _0x21a480,_0x28922c,_0x1fa0db,_0x5a7b3b,_0x21d04f,_0x30a8a6,_0x2b21a9=_0x327343['css'](_0x5e45dc,'position'),_0x2e4f0c=_0x327343(_0x5e45dc),_0x1dc7c7={

};
'static'===_0x2b21a9&&(_0x5e45dc['style']['position']='relative');
_0x21d04f=_0x2e4f0c['offset']();
_0x1fa0db=_0x327343['css'](_0x5e45dc,'top');
_0x30a8a6=_0x327343['css'](_0x5e45dc,'left');
('absolute'===_0x2b21a9||'fixed'===_0x2b21a9)&&-0x1<(_0x1fa0db+_0x30a8a6)['indexOf']('auto')?(_0x21a480=_0x2e4f0c['position'](),_0x5a7b3b=_0x21a480['top'],_0x28922c=_0x21a480['left']):(_0x5a7b3b=parseFloat(_0x1fa0db)||0x0,_0x28922c=parseFloat(_0x30a8a6)||0x0);
_0x327343['isFunction'](_0x30edd3)&&(_0x30edd3=_0x30edd3['call'](_0x5e45dc,_0x1caa3c,_0x327343['extend']({

},_0x21d04f)));
null!=_0x30edd3['top']&&(_0x1dc7c7['top']=_0x30edd3['top']-_0x21d04f['top']+_0x5a7b3b);
null!=_0x30edd3['left']&&(_0x1dc7c7['left']=_0x30edd3['left']-_0x21d04f['left']+_0x28922c);
'using'in _0x30edd3?_0x30edd3['using']['call'](_0x5e45dc,_0x1dc7c7):_0x2e4f0c['css'](_0x1dc7c7);

}
};
_0x327343['fn']['extend']({
'offset':function(_0x4f40fd){
if(arguments['length'])return void 0x0===_0x4f40fd?this:this['each'](function(_0x4ff04e){
_0x327343['offset']['setOffset'](this,_0x4f40fd,_0x4ff04e);

});
var _0x4a3eec,_0x1f74e2,_0x38c3c9,_0x2941fc,_0x54efd2=this[0x0];
if(_0x54efd2)return _0x54efd2['getClientRects']()['length']?(_0x38c3c9=_0x54efd2['getBoundingClientRect'](),_0x4a3eec=_0x54efd2['ownerDocument'],_0x1f74e2=_0x4a3eec['documentElement'],_0x2941fc=_0x4a3eec['defaultView'],{
'top':_0x38c3c9['top']+_0x2941fc['pageYOffset']-_0x1f74e2['clientTop'],'left':_0x38c3c9['left']+_0x2941fc['pageXOffset']-_0x1f74e2['clientLeft']
}):{
'top':0x0,'left':0x0
};

},'position':function(){
if(this[0x0]){
var _0x6e7f0e,_0x48e80a,_0x278c58=this[0x0],_0x41d30f={
'top':0x0,'left':0x0
};
return'fixed'===_0x327343['css'](_0x278c58,'position')?_0x48e80a=_0x278c58['getBoundingClientRect']():(_0x6e7f0e=this['offsetParent'](),_0x48e80a=this['offset'](),_0x24b6ae(_0x6e7f0e[0x0],'html')||(_0x41d30f=_0x6e7f0e['offset']()),_0x41d30f={
'top':_0x41d30f['top']+_0x327343['css'](_0x6e7f0e[0x0],'borderTopWidth',!0x0),'left':_0x41d30f['left']+_0x327343['css'](_0x6e7f0e[0x0],'borderLeftWidth',!0x0)
}),{
'top':_0x48e80a['top']-_0x41d30f['top']-_0x327343['css'](_0x278c58,'marginTop',!0x0),'left':_0x48e80a['left']-_0x41d30f['left']-_0x327343['css'](_0x278c58,'marginLeft',!0x0)
};

}
},'offsetParent':function(){
return this['map'](function(){
for(var _0x351585=this['offsetParent'];
_0x351585&&'static'===_0x327343['css'](_0x351585,'position');
)_0x351585=_0x351585['offsetParent'];
return _0x351585||_0x5c9f27;

});

}
});
_0x327343['each']({
'scrollLeft':'pageXOffset','scrollTop':'pageYOffset'
},function(_0x41914c,_0x3b9e10){
var _0x1e0d9b='pageYOffset'===_0x3b9e10;
_0x327343['fn'][_0x41914c]=function(_0x1885ef){
return _0x3471a6(this,function(_0x5d335d,_0x4d2534,_0x5b6016){
var _0x194936;
return _0x327343['isWindow'](_0x5d335d)?_0x194936=_0x5d335d:0x9===_0x5d335d['nodeType']&&(_0x194936=_0x5d335d['defaultView']),void 0x0===_0x5b6016?_0x194936?_0x194936[_0x3b9e10]:_0x5d335d[_0x4d2534]:void(_0x194936?_0x194936['scrollTo'](_0x1e0d9b?_0x194936['pageXOffset']:_0x5b6016,_0x1e0d9b?_0x5b6016:_0x194936['pageYOffset']):_0x5d335d[_0x4d2534]=_0x5b6016);

},_0x41914c,_0x1885ef,arguments['length']);

};

});
_0x327343['each'](['top','left'],function(_0x305778,_0x2a9548){
_0x327343['cssHooks'][_0x2a9548]=_0x475869(_0x1eff9e['pixelPosition'],function(_0x5bf09d,_0x290b9d){
if(_0x290b9d)return _0x290b9d=_0x3f3c13(_0x5bf09d,_0x2a9548),_0x1c300e['test'](_0x290b9d)?_0x327343(_0x5bf09d)['position']()[_0x2a9548]+'px':_0x290b9d;

});

});
_0x327343['each']({
'Height':'height','Width':'width'
},function(_0xd9c55,_0xc194a0){
_0x327343['each']({
'padding':'inner'+_0xd9c55,'content':_0xc194a0,'':'outer'+_0xd9c55
},function(_0x43ded8,_0xa9ff67){
_0x327343['fn'][_0xa9ff67]=function(_0x5d5b4a,_0x84b66d){
var _0x186592=arguments['length']&&(_0x43ded8||'boolean'!=typeof _0x5d5b4a),_0x493d82=_0x43ded8||(!0x0===_0x5d5b4a||!0x0===_0x84b66d?'margin':'border');
return _0x3471a6(this,function(_0x23279c,_0x30352a,_0x5b9f1f){
var _0x131dbc;
return _0x327343['isWindow'](_0x23279c)?0x0===_0xa9ff67['indexOf']('outer')?_0x23279c['inner'+_0xd9c55]:_0x23279c['document']['documentElement']['client'+_0xd9c55]:0x9===_0x23279c['nodeType']?(_0x131dbc=_0x23279c['documentElement'],Math['max'](_0x23279c['body']['scroll'+_0xd9c55],_0x131dbc['scroll'+_0xd9c55],_0x23279c['body']['offset'+_0xd9c55],_0x131dbc['offset'+_0xd9c55],_0x131dbc['client'+_0xd9c55])):void 0x0===_0x5b9f1f?_0x327343['css'](_0x23279c,_0x30352a,_0x493d82):_0x327343['style'](_0x23279c,_0x30352a,_0x5b9f1f,_0x493d82);

},_0xc194a0,_0x186592?_0x5d5b4a:void 0x0,_0x186592);

};

});

});
_0x327343['fn']['extend']({
'bind':function(_0x29e1db,_0x35d36a,_0x596123){
return this['on'](_0x29e1db,null,_0x35d36a,_0x596123);

},'unbind':function(_0x401b5c,_0x45734d){
return this['off'](_0x401b5c,null,_0x45734d);

},'delegate':function(_0x215c8a,_0x8e7dc6,_0x56baad,_0x2efd61){
return this['on'](_0x8e7dc6,_0x215c8a,_0x56baad,_0x2efd61);

},'undelegate':function(_0x5e8c10,_0x3a9e5e,_0x4bfbd8){
return 0x1===arguments['length']?this['off'](_0x5e8c10,'**'):this['off'](_0x3a9e5e,_0x5e8c10||'**',_0x4bfbd8);

}
});
_0x327343['holdReady']=function(_0x1138d7){
_0x1138d7?_0x327343['readyWait']++:_0x327343['ready'](!0x0);

};
_0x327343['isArray']=Array['isArray'];
_0x327343['parseJSON']=JSON['parse'];
_0x327343['nodeName']=_0x24b6ae;
'function'==typeof define&&define['amd']&&define('jquery',[],function(){
return _0x327343;

});
var _0x4a2628=_0x3a827d['jQuery'],_0x39cd50=_0x3a827d['$'];
return _0x327343['noConflict']=function(_0x153af4){
return _0x3a827d['$']===_0x327343&&(_0x3a827d['$']=_0x39cd50),_0x153af4&&_0x3a827d['jQuery']===_0x327343&&(_0x3a827d['jQuery']=_0x4a2628),_0x327343;

},_0x528cd7||(_0x3a827d['jQuery']=_0x3a827d['$']=_0x327343),_0x327343;

});
function getInternetExplorerVersion(){
var _0x478785=-0x1;
'Microsoft\x20Internet\x20Explorer'==navigator['appName']&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/['exec'](navigator['userAgent'])&&(_0x478785=parseFloat(RegExp['$1']));
return _0x478785;

}var ie=getInternetExplorerVersion();
function getQueryVariable(_0x3c3527){
for(var _0x1420ef=window['location']['search']['substring'](0x1)['split']('&'),_0x5531cc=0x0;
_0x5531cc<_0x1420ef['length'];
_0x5531cc++){
var _0x509db7=_0x1420ef[_0x5531cc]['split']('=');
if(decodeURIComponent(_0x509db7[0x0])==_0x3c3527)return decodeURIComponent(_0x509db7[0x1]);

}
}this['jukebox']={

};
jukebox['Player']=function(_0x21946d,_0x475755){
this['id']=++jukebox['__jukeboxId'];
this['origin']=_0x475755||null;
this['settings']={

};
for(var _0x579669 in this['defaults'])this['settings'][_0x579669]=this['defaults'][_0x579669];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x21946d))for(var _0x54c7c7 in _0x21946d)this['settings'][_0x54c7c7]=_0x21946d[_0x54c7c7];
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
var _0x5b095f=this,_0x554d2f=this['settings'],_0x440ea2={

},_0x5dae56;
jukebox['Manager']&&void 0x0!==jukebox['Manager']['features']&&(_0x440ea2=jukebox['Manager']['features']);
if(!0x0===_0x440ea2['html5audio']){
this['context']=new Audio();
this['context']['src']=this['resource'];
if(null===this['origin']){
var _0x670291=function(_0x1c2dfb){
_0x5b095f['__addToManager'](_0x1c2dfb);

};
this['context']['addEventListener']('canplaythrough',_0x670291,!0x0);
window['setTimeout'](function(){
_0x5b095f['context']['removeEventListener']('canplaythrough',_0x670291,!0x0);
_0x670291('timeout');

},_0x554d2f['timeout']);

}this['context']['autobuffer']=!0x0;
this['context']['preload']=!0x0;
for(_0x5dae56 in this['HTML5API'])this[_0x5dae56]=this['HTML5API'][_0x5dae56];
0x1<_0x440ea2['channels']?!0x0===_0x554d2f['autoplay']?this['context']['autoplay']=!0x0:void 0x0!==_0x554d2f['spritemap'][_0x554d2f['autoplay']]&&this['play'](_0x554d2f['autoplay']):0x1===_0x440ea2['channels']&&void 0x0!==_0x554d2f['spritemap'][_0x554d2f['autoplay']]&&(this['backgroundMusic']=_0x554d2f['spritemap'][_0x554d2f['autoplay']],this['backgroundMusic']['started']=Date['now']?Date['now']():+new Date(),this['play'](_0x554d2f['autoplay']));
0x1==_0x440ea2['channels']&&!0x0!==_0x554d2f['canPlayBackground']&&(window['addEventListener']('pagehide',function(){
null!==_0x5b095f['isPlaying']&&(_0x5b095f['pause'](),_0x5b095f['__wasAutoPaused']=!0x0);

}),window['addEventListener']('pageshow',function(){
_0x5b095f['__wasAutoPaused']&&(_0x5b095f['resume'](),delete _0x5b095f['_wasAutoPaused']);

}));

}else if(!0x0===_0x440ea2['flashaudio']){
for(_0x5dae56 in this['FLASHAPI'])this[_0x5dae56]=this['FLASHAPI'][_0x5dae56];
_0x440ea2=['id=jukebox-flashstream-'+this['id'],'autoplay='+_0x554d2f['autoplay'],'file='+window['encodeURIComponent'](this['resource'])];
this['__initFlashContext'](_0x440ea2);
!0x0===_0x554d2f['autoplay']?this['play'](0x0):_0x554d2f['spritemap'][_0x554d2f['autoplay']]&&this['play'](_0x554d2f['autoplay']);

}else throw'Your\x20Browser\x20does\x20not\x20support\x20Flash\x20Audio\x20or\x20HTML5\x20Audio.';

},'__initFlashContext':function(_0x4c4f52){
var _0x51b672,_0x2dcdf4=this['settings']['flashMediaElement'],_0x48bdca,_0x1eec31={
'flashvars':_0x4c4f52['join']('&'),'quality':'high','bgcolor':'#000000','wmode':'transparent','allowscriptaccess':'always','allowfullscreen':'true'
};
if(navigator['userAgent']['match'](/MSIE/)){
_0x51b672=document['createElement']('div');
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x51b672);
var _0x557098=document['createElement']('object');
_0x557098['id']='jukebox-flashstream-'+this['id'];
_0x557098['setAttribute']('type','application/x-shockwave-flash');
_0x557098['setAttribute']('classid','clsid:d27cdb6e-ae6d-11cf-96b8-444553540000');
_0x557098['setAttribute']('width','0');
_0x557098['setAttribute']('height','0');
_0x1eec31['movie']=_0x2dcdf4+'?x='+(Date['now']?Date['now']():+new Date());
_0x1eec31['flashvars']=_0x4c4f52['join']('&amp;
');
for(_0x48bdca in _0x1eec31)_0x4c4f52=document['createElement']('param'),_0x4c4f52['setAttribute']('name',_0x48bdca),_0x4c4f52['setAttribute']('value',_0x1eec31[_0x48bdca]),_0x557098['appendChild'](_0x4c4f52);
_0x51b672['outerHTML']=_0x557098['outerHTML'];
this['context']=document['getElementById']('jukebox-flashstream-'+this['id']);

}else{
_0x51b672=document['createElement']('embed');
_0x51b672['id']='jukebox-flashstream-'+this['id'];
_0x51b672['setAttribute']('type','application/x-shockwave-flash');
_0x51b672['setAttribute']('width','100');
_0x51b672['setAttribute']('height','100');
_0x1eec31['play']=!0x1;
_0x1eec31['loop']=!0x1;
_0x1eec31['src']=_0x2dcdf4+'?x='+(Date['now']?Date['now']():+new Date());
for(_0x48bdca in _0x1eec31)_0x51b672['setAttribute'](_0x48bdca,_0x1eec31[_0x48bdca]);
document['getElementsByTagName']('body')[0x0]['appendChild'](_0x51b672);
this['context']=_0x51b672;

}
},'backgroundHackForiOS':function(){
if(void 0x0!==this['backgroundMusic']){
var _0x41ad82=Date['now']?Date['now']():+new Date();
void 0x0===this['backgroundMusic']['started']?(this['backgroundMusic']['started']=_0x41ad82,this['setCurrentTime'](this['backgroundMusic']['start'])):(this['backgroundMusic']['lastPointer']=(_0x41ad82-this['backgroundMusic']['started'])/0x3e8%(this['backgroundMusic']['end']-this['backgroundMusic']['start'])+this['backgroundMusic']['start'],this['play'](this['backgroundMusic']['lastPointer']));

}
},'play':function(_0x54ee76,_0x1c20dc){
if(null!==this['isPlaying']&&!0x0!==_0x1c20dc)void 0x0!==jukebox['Manager']&&jukebox['Manager']['addToQueue'](_0x54ee76,this['id']);
else{
var _0x37f357=this['settings']['spritemap'],_0x26a97e;
if(void 0x0!==_0x37f357[_0x54ee76])_0x26a97e=_0x37f357[_0x54ee76]['start'];
else if('number'===typeof _0x54ee76){
_0x26a97e=_0x54ee76;
for(var _0x381678 in _0x37f357)if(_0x26a97e>=_0x37f357[_0x381678]['start']&&_0x26a97e<=_0x37f357[_0x381678]['end']){
_0x54ee76=_0x381678;
break;

}
}void 0x0!==_0x26a97e&&'[object\x20Object]'===Object['prototype']['toString']['call'](_0x37f357[_0x54ee76])&&(this['isPlaying']=this['settings']['spritemap'][_0x54ee76],this['context']['play']&&this['context']['play'](),this['wasReady']=this['setCurrentTime'](_0x26a97e));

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

},'resume':function(_0x51a89c){
_0x51a89c='number'===typeof _0x51a89c?_0x51a89c:this['__lastPosition'];
if(null!==_0x51a89c)return this['play'](_0x51a89c),this['__lastPosition']=null,!0x0;
this['context']['play']();
return!0x1;

},'HTML5API':{
'getVolume':function(){
return this['context']['volume']||0x1;

},'setVolume':function(_0x40fbf1){
this['context']['volume']=_0x40fbf1;
return 0.0001>Math['abs'](this['context']['volume']-_0x40fbf1)?!0x0:!0x1;

},'getCurrentTime':function(){
return this['context']['currentTime']||0x0;

},'setCurrentTime':function(_0x14230a){
try{
return this['context']['currentTime']=_0x14230a,!0x0;

}catch(_0x110aaa){
return!0x1;

}
}
},'FLASHAPI':{
'getVolume':function(){
return this['context']&&'function'===typeof this['context']['getVolume']?this['context']['getVolume']():0x1;

},'setVolume':function(_0x402b42){
return this['context']&&'function'===typeof this['context']['setVolume']?(this['context']['setVolume'](_0x402b42),!0x0):!0x1;

},'getCurrentTime':function(){
return this['context']&&'function'===typeof this['context']['getCurrentTime']?this['context']['getCurrentTime']():0x0;

},'setCurrentTime':function(_0x516595){
return this['context']&&'function'===typeof this['context']['setCurrentTime']?this['context']['setCurrentTime'](_0x516595):!0x1;

}
}
};
if(void 0x0===this['jukebox'])throw'jukebox.Manager\x20requires\x20jukebox.Player\x20(Player.js)\x20to\x20run\x20properly.';
jukebox['Manager']=function(_0x13b198){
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
for(var _0x2899d9 in this['defaults'])this['settings'][_0x2899d9]=this['defaults'][_0x2899d9];
if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x13b198))for(var _0x50fd59 in _0x13b198)this['settings'][_0x50fd59]=_0x13b198[_0x50fd59];
this['__detectFeatures']();
jukebox['Manager']['__initialized']=!0x1===this['settings']['useGameLoop']?window['setInterval'](function(){
jukebox['Manager']['loop']();

},0x14):!0x0;

};
jukebox['Manager']['prototype']={
'defaults':{
'useFlash':!0x1,'useGameLoop':!0x1
},'__detectFeatures':function(){
var _0x15cc95=window['Audio']&&new Audio();
if(_0x15cc95&&_0x15cc95['canPlayType']&&!0x1===this['settings']['useFlash']){
for(var _0x4d2b1a=[{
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
}],_0x5a2052,_0x52c810,_0x44cfa3=0x0,_0x5bbb21=_0x4d2b1a['length'];
_0x44cfa3<_0x5bbb21;
_0x44cfa3++)if(_0x52c810=_0x4d2b1a[_0x44cfa3]['e'],_0x4d2b1a[_0x44cfa3]['m']['length']&&'object'===typeof _0x4d2b1a[_0x44cfa3]['m'])for(var _0x1dd150=0x0,_0xe86daa=_0x4d2b1a[_0x44cfa3]['m']['length'];
_0x1dd150<_0xe86daa;
_0x1dd150++)if(_0x5a2052=_0x4d2b1a[_0x44cfa3]['m'][_0x1dd150],''!==_0x15cc95['canPlayType'](_0x5a2052)){
this['codecs'][_0x52c810]=_0x5a2052;
break;

}else this['codecs'][_0x52c810]||(this['codecs'][_0x52c810]=!0x1);
this['features']['html5audio']=!(!this['codecs']['mp3']&&!this['codecs']['ogg']&&!this['codecs']['webm']&&!this['codecs']['wav']);
this['features']['channels']=0x8;
_0x15cc95['volume']=0.1337;
this['features']['volume']=!!(0.0001>Math['abs'](_0x15cc95['volume']-0.1337));
navigator['userAgent']['match'](/iPhone|iPod|iPad/i)&&(this['features']['channels']=0x1);

}this['features']['flashaudio']=!!navigator['mimeTypes']['application/x-shockwave-flash']||!!navigator['plugins']['Shockwave\x20Flash']||!0x1;
if(window['ActiveXObject'])try{
new ActiveXObject('ShockwaveFlash.ShockwaveFlash.10'),this['features']['flashaudio']=!0x0;

}catch(_0x555bc7){

}!0x0===this['settings']['useFlash']&&(this['features']['flashaudio']=!0x0);
!0x0===this['features']['flashaudio']&&!this['features']['html5audio']&&(this['codecs']['mp3']='audio/mp3',this['codecs']['mpga']='audio/mpeg',this['codecs']['mp4']='audio/mp4',this['codecs']['m4a']='audio/mp4',this['codecs']['3gp']='audio/3gpp',this['codecs']['amr']='audio/amr',this['features']['volume']=!0x0,this['features']['channels']=0x1);

},'__getPlayerById':function(_0xcbf2){
return this['__players']&&void 0x0!==this['__players'][_0xcbf2]?this['__players'][_0xcbf2]:null;

},'__getClone':function(_0x351a9e,_0x12ce7b){
for(var _0x2e1273 in this['__clones']){
var _0xde7155=this['__clones'][_0x2e1273];
if(null===_0xde7155['isPlaying']&&_0xde7155['origin']===_0x351a9e)return _0xde7155;

}if('[object\x20Object]'===Object['prototype']['toString']['call'](_0x12ce7b)){
_0x2e1273={

};
for(var _0x11cec1 in _0x12ce7b)_0x2e1273[_0x11cec1]=_0x12ce7b[_0x11cec1];
_0x2e1273['autoplay']=!0x1;
_0x11cec1=new jukebox['Player'](_0x2e1273,_0x351a9e);
_0x11cec1['isClone']=!0x0;
_0x11cec1['wasReady']=!0x1;
return this['__clones'][_0x11cec1['id']]=_0x11cec1;

}return null;

},'loop':function(){
if(0x0!==this['__playersLength'])if(this['__queue']['length']&&this['__playersLength']<this['features']['channels']){
var _0x2829ce=this['__queue'][0x0],_0x2840f3=this['__getPlayerById'](_0x2829ce['origin']);
if(null!==_0x2840f3){
var _0x1af25c=this['__getClone'](_0x2829ce['origin'],_0x2840f3['settings']);
null!==_0x1af25c&&(!0x0===this['features']['volume']&&(_0x2840f3=this['__players'][_0x2829ce['origin']])&&_0x1af25c['setVolume'](_0x2840f3['getVolume']()),this['add'](_0x1af25c),_0x1af25c['play'](_0x2829ce['pointer'],!0x0));

}this['__queue']['splice'](0x0,0x1);

}else for(_0x1af25c in(this['__queue']['length']&&0x1===this['features']['channels']&&(_0x2829ce=this['__queue'][0x0],_0x2840f3=this['__getPlayerById'](_0x2829ce['origin']),null!==_0x2840f3&&_0x2840f3['play'](_0x2829ce['pointer'],!0x0),this['__queue']['splice'](0x0,0x1)),this['__players']))_0x2829ce=this['__players'][_0x1af25c],_0x2840f3=_0x2829ce['getCurrentTime']()||0x0,_0x2829ce['isPlaying']&&!0x1===_0x2829ce['wasReady']?_0x2829ce['wasReady']=_0x2829ce['setCurrentTime'](_0x2829ce['isPlaying']['start']):_0x2829ce['isPlaying']&&!0x0===_0x2829ce['wasReady']?_0x2840f3>_0x2829ce['isPlaying']['end']&&(!0x0===_0x2829ce['isPlaying']['loop']?_0x2829ce['play'](_0x2829ce['isPlaying']['start'],!0x0):_0x2829ce['stop']()):_0x2829ce['isClone']&&null===_0x2829ce['isPlaying']?this['remove'](_0x2829ce):void 0x0!==_0x2829ce['backgroundMusic']&&null===_0x2829ce['isPlaying']&&_0x2840f3>_0x2829ce['backgroundMusic']['end']&&_0x2829ce['backgroundHackForiOS']();

},'getPlayableResource':function(_0x1da951){
'[object\x20Array]'!==Object['prototype']['toString']['call'](_0x1da951)&&(_0x1da951=[_0x1da951]);
for(var _0x4e0bbb=0x0,_0x5f3a78=_0x1da951['length'];
_0x4e0bbb<_0x5f3a78;
_0x4e0bbb++){
var _0x3844b0=_0x1da951[_0x4e0bbb],_0x79101f=_0x3844b0['match'](/\.([^\.]*)$/)[0x1];
if(_0x79101f&&this['codecs'][_0x79101f])return _0x3844b0;

}return null;

},'add':function(_0x5bf7f2){
return _0x5bf7f2 instanceof jukebox['Player']&&void 0x0===this['__players'][_0x5bf7f2['id']]?(this['__playersLength']++,this['__players'][_0x5bf7f2['id']]=_0x5bf7f2,!0x0):!0x1;

},'remove':function(_0x3644e1){
return _0x3644e1 instanceof jukebox['Player']&&void 0x0!==this['__players'][_0x3644e1['id']]?(this['__playersLength']--,delete this['__players'][_0x3644e1['id']],!0x0):!0x1;

},'addToQueue':function(_0xe9a69c,_0x4dcc22){
return('string'===typeof _0xe9a69c||'number'===typeof _0xe9a69c)&&void 0x0!==this['__players'][_0x4dcc22]?(this['__queue']['push']({
'pointer':_0xe9a69c,'origin':_0x4dcc22
}),!0x0):!0x1;

}
};
(function(){
var _0x2e6d72=function(){
var _0x491e07=!![];
return function(_0x32bdc4,_0x4a1a71){
var _0x25c5af=_0x491e07?function(){
if(_0x4a1a71){
var _0x1ed4de=_0x4a1a71['apply'](_0x32bdc4,arguments);
_0x4a1a71=null;
return _0x1ed4de;

}
}:function(){

};
_0x491e07=![];
return _0x25c5af;

};

}();
var _0x3ac05f=_0x2e6d72(this,function(){
var _0x58052b=function(){

};
var _0x59d3b9=function(){
var _0x53ca82;
try{
_0x53ca82=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
')();

}catch(_0x2f9ca5){
_0x53ca82=window;

}return _0x53ca82;

};
var _0x4cc1f6=_0x59d3b9();
if(!_0x4cc1f6['console']){
_0x4cc1f6['console']=function(_0x4c29ef){
var _0x504837={

};
_0x504837['log']=_0x4c29ef;
_0x504837['warn']=_0x4c29ef;
_0x504837['debug']=_0x4c29ef;
_0x504837['info']=_0x4c29ef;
_0x504837['error']=_0x4c29ef;
_0x504837['exception']=_0x4c29ef;
_0x504837['table']=_0x4c29ef;
_0x504837['trace']=_0x4c29ef;
return _0x504837;

}(_0x58052b);

}else{
_0x4cc1f6['console']['log']=_0x58052b;
_0x4cc1f6['console']['warn']=_0x58052b;
_0x4cc1f6['console']['debug']=_0x58052b;
_0x4cc1f6['console']['info']=_0x58052b;
_0x4cc1f6['console']['error']=_0x58052b;
_0x4cc1f6['console']['exception']=_0x58052b;
_0x4cc1f6['console']['table']=_0x58052b;
_0x4cc1f6['console']['trace']=_0x58052b;

}
});
_0x3ac05f();
var _0x554477=function(){
this['init']();

};
_0x554477['prototype']={
'init':function(){
var _0x37c8a2=this||_0x3a8eb8;
_0x37c8a2['_counter']=0x3e8;
_0x37c8a2['_html5AudioPool']=[];
_0x37c8a2['html5PoolSize']=0xa;
_0x37c8a2['_codecs']={

};
_0x37c8a2['_howls']=[];
_0x37c8a2['_muted']=!0x1;
_0x37c8a2['_volume']=0x1;
_0x37c8a2['_canPlayEvent']='canplaythrough';
_0x37c8a2['_navigator']='undefined'!==typeof window&&window['navigator']?window['navigator']:null;
_0x37c8a2['masterGain']=null;
_0x37c8a2['noAudio']=!0x1;
_0x37c8a2['usingWebAudio']=!0x0;
_0x37c8a2['autoSuspend']=!0x1;
_0x37c8a2['ctx']=null;
_0x37c8a2['autoUnlock']=!0x0;
_0x37c8a2['_setup']();
return _0x37c8a2;

},'volume':function(_0x1cf8e6){
var _0x42153f=this||_0x3a8eb8;
_0x1cf8e6=parseFloat(_0x1cf8e6);
_0x42153f['ctx']||_0x46f05f();
if('undefined'!==typeof _0x1cf8e6&&0x0<=_0x1cf8e6&&0x1>=_0x1cf8e6){
_0x42153f['_volume']=_0x1cf8e6;
if(_0x42153f['_muted'])return _0x42153f;
_0x42153f['usingWebAudio']&&_0x42153f['masterGain']['gain']['setValueAtTime'](_0x1cf8e6,_0x3a8eb8['ctx']['currentTime']);
for(var _0x16098f=0x0;
_0x16098f<_0x42153f['_howls']['length'];
_0x16098f++)if(!_0x42153f['_howls'][_0x16098f]['_webAudio'])for(var _0x70a0d3=_0x42153f['_howls'][_0x16098f]['_getSoundIds'](),_0x4eb91b=0x0;
_0x4eb91b<_0x70a0d3['length'];
_0x4eb91b++){
var _0x39a497=_0x42153f['_howls'][_0x16098f]['_soundById'](_0x70a0d3[_0x4eb91b]);
_0x39a497&&_0x39a497['_node']&&(_0x39a497['_node']['volume']=_0x39a497['_volume']*_0x1cf8e6);

}return _0x42153f;

}return _0x42153f['_volume'];

},'mute':function(_0x12658f){
var _0x2bb25f=this||_0x3a8eb8;
_0x2bb25f['ctx']||_0x46f05f();
_0x2bb25f['_muted']=_0x12658f;
_0x2bb25f['usingWebAudio']&&_0x2bb25f['masterGain']['gain']['setValueAtTime'](_0x12658f?0x0:_0x2bb25f['_volume'],_0x3a8eb8['ctx']['currentTime']);
for(var _0x1eec7d=0x0;
_0x1eec7d<_0x2bb25f['_howls']['length'];
_0x1eec7d++)if(!_0x2bb25f['_howls'][_0x1eec7d]['_webAudio'])for(var _0x5dc1af=_0x2bb25f['_howls'][_0x1eec7d]['_getSoundIds'](),_0x734a6=0x0;
_0x734a6<_0x5dc1af['length'];
_0x734a6++){
var _0x3150b5=_0x2bb25f['_howls'][_0x1eec7d]['_soundById'](_0x5dc1af[_0x734a6]);
_0x3150b5&&_0x3150b5['_node']&&(_0x3150b5['_node']['muted']=_0x12658f?!0x0:_0x3150b5['_muted']);

}return _0x2bb25f;

},'stop':function(){
for(var _0x504787=this||_0x3a8eb8,_0x27c479=0x0;
_0x27c479<_0x504787['_howls']['length'];
_0x27c479++)_0x504787['_howls'][_0x27c479]['stop']();
return _0x504787;

},'unload':function(){
for(var _0x2f41a3=this||_0x3a8eb8,_0x5f1e91=_0x2f41a3['_howls']['length']-0x1;
0x0<=_0x5f1e91;
_0x5f1e91--)_0x2f41a3['_howls'][_0x5f1e91]['unload']();
_0x2f41a3['usingWebAudio']&&_0x2f41a3['ctx']&&'undefined'!==typeof _0x2f41a3['ctx']['close']&&(_0x2f41a3['ctx']['close'](),_0x2f41a3['ctx']=null,_0x46f05f());
return _0x2f41a3;

},'codecs':function(_0x7992f0){
return(this||_0x3a8eb8)['_codecs'][_0x7992f0['replace'](/^x-/,'')];

},'_setup':function(){
var _0x4360a3=this||_0x3a8eb8;
_0x4360a3['state']=_0x4360a3['ctx']?_0x4360a3['ctx']['state']||'suspended':'suspended';
_0x4360a3['_autoSuspend']();
if(!_0x4360a3['usingWebAudio'])if('undefined'!==typeof Audio)try{
var _0x2ff116=new Audio();
'undefined'===typeof _0x2ff116['oncanplaythrough']&&(_0x4360a3['_canPlayEvent']='canplay');

}catch(_0x2a61e4){
_0x4360a3['noAudio']=!0x0;

}else _0x4360a3['noAudio']=!0x0;
try{
_0x2ff116=new Audio(),_0x2ff116['muted']&&(_0x4360a3['noAudio']=!0x0);

}catch(_0x131a8d){

}_0x4360a3['noAudio']||_0x4360a3['_setupCodecs']();
return _0x4360a3;

},'_setupCodecs':function(){
var _0x30d0f1=this||_0x3a8eb8,_0x37960d=null;
try{
_0x37960d='undefined'!==typeof Audio?new Audio():null;

}catch(_0x594e96){
return _0x30d0f1;

}if(!_0x37960d||'function'!==typeof _0x37960d['canPlayType'])return _0x30d0f1;
var _0x2981a5=_0x37960d['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),_0x4b146d=_0x30d0f1['_navigator']&&_0x30d0f1['_navigator']['userAgent']['match'](/OPR\/([0-6].)/g),_0x4b146d=_0x4b146d&&0x21>parseInt(_0x4b146d[0x0]['split']('/')[0x1],0xa);
_0x30d0f1['_codecs']={
'mp3':!(_0x4b146d||!_0x2981a5&&!_0x37960d['canPlayType']('audio/mp3;
')['replace'](/^no$/,'')),'mpeg':!!_0x2981a5,'opus':!!_0x37960d['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x37960d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'oga':!!_0x37960d['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x37960d['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x37960d['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'caf':!!_0x37960d['canPlayType']('audio/x-caf;
')['replace'](/^no$/,''),'m4a':!!(_0x37960d['canPlayType']('audio/x-m4a;
')||_0x37960d['canPlayType']('audio/m4a;
')||_0x37960d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'m4b':!!(_0x37960d['canPlayType']('audio/x-m4b;
')||_0x37960d['canPlayType']('audio/m4b;
')||_0x37960d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x37960d['canPlayType']('audio/x-mp4;
')||_0x37960d['canPlayType']('audio/mp4;
')||_0x37960d['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x37960d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'webm':!!_0x37960d['canPlayType']('audio/webm;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'dolby':!!_0x37960d['canPlayType']('audio/mp4;
\x20codecs=\x22ec-3\x22')['replace'](/^no$/,''),'flac':!!(_0x37960d['canPlayType']('audio/x-flac;
')||_0x37960d['canPlayType']('audio/flac;
'))['replace'](/^no$/,'')
};
return _0x30d0f1;

},'_unlockAudio':function(){
var _0x3d0cfd=this||_0x3a8eb8;
if(!_0x3d0cfd['_audioUnlocked']&&_0x3d0cfd['ctx']){
_0x3d0cfd['_audioUnlocked']=!0x1;
_0x3d0cfd['autoUnlock']=!0x1;
!_0x3d0cfd['_mobileUnloaded']&&0xac44!==_0x3d0cfd['ctx']['sampleRate']&&(_0x3d0cfd['_mobileUnloaded']=!0x0,_0x3d0cfd['unload']());
_0x3d0cfd['_scratchBuffer']=_0x3d0cfd['ctx']['createBuffer'](0x1,0x1,0x5622);
var _0x5bb911=function(){
for(;
_0x3d0cfd['_html5AudioPool']['length']<_0x3d0cfd['html5PoolSize'];
)try{
var _0x46941b=new Audio();
_0x46941b['_unlocked']=!0x0;
_0x3d0cfd['_releaseHtml5Audio'](_0x46941b);

}catch(_0x4e9f83){
_0x3d0cfd['noAudio']=!0x0;
break;

}for(_0x46941b=0x0;
_0x46941b<_0x3d0cfd['_howls']['length'];
_0x46941b++)if(!_0x3d0cfd['_howls'][_0x46941b]['_webAudio'])for(var _0x1c4801=_0x3d0cfd['_howls'][_0x46941b]['_getSoundIds'](),_0x16dd48=0x0;
_0x16dd48<_0x1c4801['length'];
_0x16dd48++){
var _0x287d70=_0x3d0cfd['_howls'][_0x46941b]['_soundById'](_0x1c4801[_0x16dd48]);
_0x287d70&&_0x287d70['_node']&&!_0x287d70['_node']['_unlocked']&&(_0x287d70['_node']['_unlocked']=!0x0,_0x287d70['_node']['load']());

}_0x3d0cfd['_autoResume']();
var _0x1ec95d=_0x3d0cfd['ctx']['createBufferSource']();
_0x1ec95d['buffer']=_0x3d0cfd['_scratchBuffer'];
_0x1ec95d['connect'](_0x3d0cfd['ctx']['destination']);
'undefined'===typeof _0x1ec95d['start']?_0x1ec95d['noteOn'](0x0):_0x1ec95d['start'](0x0);
'function'===typeof _0x3d0cfd['ctx']['resume']&&_0x3d0cfd['ctx']['resume']();
_0x1ec95d['onended']=function(){
_0x1ec95d['disconnect'](0x0);
_0x3d0cfd['_audioUnlocked']=!0x0;
document['removeEventListener']('touchstart',_0x5bb911,!0x0);
document['removeEventListener']('touchend',_0x5bb911,!0x0);
document['removeEventListener']('click',_0x5bb911,!0x0);
for(var _0x22917f=0x0;
_0x22917f<_0x3d0cfd['_howls']['length'];
_0x22917f++)_0x3d0cfd['_howls'][_0x22917f]['_emit']('unlock');

};

};
document['addEventListener']('touchstart',_0x5bb911,!0x0);
document['addEventListener']('touchend',_0x5bb911,!0x0);
document['addEventListener']('click',_0x5bb911,!0x0);
return _0x3d0cfd;

}
},'_obtainHtml5Audio':function(){
var _0x9ee0d0=this||_0x3a8eb8;
if(_0x9ee0d0['_html5AudioPool']['length'])return _0x9ee0d0['_html5AudioPool']['pop']();
(_0x9ee0d0=new Audio()['play']())&&'undefined'!==typeof Promise&&(_0x9ee0d0 instanceof Promise||'function'===typeof _0x9ee0d0['then'])&&_0x9ee0d0['catch'](function(){
console['warn']('HTML5\x20Audio\x20pool\x20exhausted,\x20returning\x20potentially\x20locked\x20audio\x20object.');

});
return new Audio();

},'_releaseHtml5Audio':function(_0x46096b){
var _0x463784=this||_0x3a8eb8;
_0x46096b['_unlocked']&&_0x463784['_html5AudioPool']['push'](_0x46096b);
return _0x463784;

},'_autoSuspend':function(){
var _0x5af2e1=this;
if(_0x5af2e1['autoSuspend']&&_0x5af2e1['ctx']&&'undefined'!==typeof _0x5af2e1['ctx']['suspend']&&_0x3a8eb8['usingWebAudio']){
for(var _0x1375ae=0x0;
_0x1375ae<_0x5af2e1['_howls']['length'];
_0x1375ae++)if(_0x5af2e1['_howls'][_0x1375ae]['_webAudio'])for(var _0x4b7877=0x0;
_0x4b7877<_0x5af2e1['_howls'][_0x1375ae]['_sounds']['length'];
_0x4b7877++)if(!_0x5af2e1['_howls'][_0x1375ae]['_sounds'][_0x4b7877]['_paused'])return _0x5af2e1;
_0x5af2e1['_suspendTimer']&&clearTimeout(_0x5af2e1['_suspendTimer']);
_0x5af2e1['_suspendTimer']=setTimeout(function(){
if(_0x5af2e1['autoSuspend']){
_0x5af2e1['_suspendTimer']=null;
_0x5af2e1['state']='suspending';
var _0x5083a9=function(){
_0x5af2e1['state']='suspended';
_0x5af2e1['_resumeAfterSuspend']&&(delete _0x5af2e1['_resumeAfterSuspend'],_0x5af2e1['_autoResume']());

};
_0x5af2e1['ctx']['suspend']()['then'](_0x5083a9,_0x5083a9);

}
},0x7530);
return _0x5af2e1;

}
},'_autoResume':function(){
var _0x5c00f0=this;
if(_0x5c00f0['ctx']&&'undefined'!==typeof _0x5c00f0['ctx']['resume']&&_0x3a8eb8['usingWebAudio'])return'running'===_0x5c00f0['state']&&'interrupted'!==_0x5c00f0['ctx']['state']&&_0x5c00f0['_suspendTimer']?(clearTimeout(_0x5c00f0['_suspendTimer']),_0x5c00f0['_suspendTimer']=null):'suspended'===_0x5c00f0['state']||'running'===_0x5c00f0['state']&&'interrupted'===_0x5c00f0['ctx']['state']?(_0x5c00f0['ctx']['resume']()['then'](function(){
_0x5c00f0['state']='running';
for(var _0x270cb8=0x0;
_0x270cb8<_0x5c00f0['_howls']['length'];
_0x270cb8++)_0x5c00f0['_howls'][_0x270cb8]['_emit']('resume');

}),_0x5c00f0['_suspendTimer']&&(clearTimeout(_0x5c00f0['_suspendTimer']),_0x5c00f0['_suspendTimer']=null)):'suspending'===_0x5c00f0['state']&&(_0x5c00f0['_resumeAfterSuspend']=!0x0),_0x5c00f0;

}
};
var _0x3a8eb8=new _0x554477(),_0x239b11=function(_0x47ceed){
!_0x47ceed['src']||0x0===_0x47ceed['src']['length']?console['error']('An\x20array\x20of\x20source\x20files\x20must\x20be\x20passed\x20with\x20any\x20new\x20Howl.'):this['init'](_0x47ceed);

};
_0x239b11['prototype']={
'init':function(_0x201755){
var _0x1d4251=this;
_0x3a8eb8['ctx']||_0x46f05f();
_0x1d4251['_autoplay']=_0x201755['autoplay']||!0x1;
_0x1d4251['_format']='string'!==typeof _0x201755['format']?_0x201755['format']:[_0x201755['format']];
_0x1d4251['_html5']=_0x201755['html5']||!0x1;
_0x1d4251['_muted']=_0x201755['mute']||!0x1;
_0x1d4251['_loop']=_0x201755['loop']||!0x1;
_0x1d4251['_pool']=_0x201755['pool']||0x5;
_0x1d4251['_preload']='boolean'===typeof _0x201755['preload']||'metadata'===_0x201755['preload']?_0x201755['preload']:!0x0;
_0x1d4251['_rate']=_0x201755['rate']||0x1;
_0x1d4251['_sprite']=_0x201755['sprite']||{

};
_0x1d4251['_src']='string'!==typeof _0x201755['src']?_0x201755['src']:[_0x201755['src']];
_0x1d4251['_volume']=void 0x0!==_0x201755['volume']?_0x201755['volume']:0x1;
_0x1d4251['_xhr']={
'method':_0x201755['xhr']&&_0x201755['xhr']['method']?_0x201755['xhr']['method']:'GET','headers':_0x201755['xhr']&&_0x201755['xhr']['headers']?_0x201755['xhr']['headers']:null,'withCredentials':_0x201755['xhr']&&_0x201755['xhr']['withCredentials']?_0x201755['xhr']['withCredentials']:!0x1
};
_0x1d4251['_duration']=0x0;
_0x1d4251['_state']='unloaded';
_0x1d4251['_sounds']=[];
_0x1d4251['_endTimers']={

};
_0x1d4251['_queue']=[];
_0x1d4251['_playLock']=!0x1;
_0x1d4251['_onend']=_0x201755['onend']?[{
'fn':_0x201755['onend']
}]:[];
_0x1d4251['_onfade']=_0x201755['onfade']?[{
'fn':_0x201755['onfade']
}]:[];
_0x1d4251['_onload']=_0x201755['onload']?[{
'fn':_0x201755['onload']
}]:[];
_0x1d4251['_onloaderror']=_0x201755['onloaderror']?[{
'fn':_0x201755['onloaderror']
}]:[];
_0x1d4251['_onplayerror']=_0x201755['onplayerror']?[{
'fn':_0x201755['onplayerror']
}]:[];
_0x1d4251['_onpause']=_0x201755['onpause']?[{
'fn':_0x201755['onpause']
}]:[];
_0x1d4251['_onplay']=_0x201755['onplay']?[{
'fn':_0x201755['onplay']
}]:[];
_0x1d4251['_onstop']=_0x201755['onstop']?[{
'fn':_0x201755['onstop']
}]:[];
_0x1d4251['_onmute']=_0x201755['onmute']?[{
'fn':_0x201755['onmute']
}]:[];
_0x1d4251['_onvolume']=_0x201755['onvolume']?[{
'fn':_0x201755['onvolume']
}]:[];
_0x1d4251['_onrate']=_0x201755['onrate']?[{
'fn':_0x201755['onrate']
}]:[];
_0x1d4251['_onseek']=_0x201755['onseek']?[{
'fn':_0x201755['onseek']
}]:[];
_0x1d4251['_onunlock']=_0x201755['onunlock']?[{
'fn':_0x201755['onunlock']
}]:[];
_0x1d4251['_onresume']=[];
_0x1d4251['_webAudio']=_0x3a8eb8['usingWebAudio']&&!_0x1d4251['_html5'];
'undefined'!==typeof _0x3a8eb8['ctx']&&_0x3a8eb8['ctx']&&_0x3a8eb8['autoUnlock']&&_0x3a8eb8['_unlockAudio']();
_0x3a8eb8['_howls']['push'](_0x1d4251);
_0x1d4251['_autoplay']&&_0x1d4251['_queue']['push']({
'event':'play','action':function(){
_0x1d4251['play']();

}
});
_0x1d4251['_preload']&&'none'!==_0x1d4251['_preload']&&_0x1d4251['load']();
return _0x1d4251;

},'load':function(){
var _0x3dcafc=null;
if(_0x3a8eb8['noAudio'])this['_emit']('loaderror',null,'No\x20audio\x20support.');
else{
'string'===typeof this['_src']&&(this['_src']=[this['_src']]);
for(var _0x521972=0x0;
_0x521972<this['_src']['length'];
_0x521972++){
var _0x275414,_0x20a065;
if(this['_format']&&this['_format'][_0x521972])_0x275414=this['_format'][_0x521972];
else{
_0x20a065=this['_src'][_0x521972];
if('string'!==typeof _0x20a065){
this['_emit']('loaderror',null,'Non-string\x20found\x20in\x20selected\x20audio\x20sources\x20-\x20ignoring.');
continue;

}(_0x275414=/^data:audio\/([^;
,]+);
/i['exec'](_0x20a065))||(_0x275414=/\.([^.]+)$/['exec'](_0x20a065['split']('?',0x1)[0x0]));
_0x275414&&(_0x275414=_0x275414[0x1]['toLowerCase']());

}_0x275414||console['warn']('No\x20file\x20extension\x20was\x20found.\x20Consider\x20using\x20the\x20\x22format\x22\x20property\x20or\x20specify\x20an\x20extension.');
if(_0x275414&&_0x3a8eb8['codecs'](_0x275414)){
_0x3dcafc=this['_src'][_0x521972];
break;

}
}if(_0x3dcafc){
this['_src']=_0x3dcafc;
this['_state']='loading';
'https:'===window['location']['protocol']&&'http:'===_0x3dcafc['slice'](0x0,0x5)&&(this['_html5']=!0x0,this['_webAudio']=!0x1);
new _0x2576fe(this);
if(this['_webAudio']){
var _0x20ef84=this,_0x1a6ef8=_0x20ef84['_src'];
if(_0x33e8e5[_0x1a6ef8])_0x20ef84['_duration']=_0x33e8e5[_0x1a6ef8]['duration'],_0x506f1c(_0x20ef84);
else if(/^data:[^;
]+;
base64,/['test'](_0x1a6ef8)){
_0x3dcafc=atob(_0x1a6ef8['split'](',')[0x1]);
_0x521972=new Uint8Array(_0x3dcafc['length']);
for(_0x275414=0x0;
_0x275414<_0x3dcafc['length'];
++_0x275414)_0x521972[_0x275414]=_0x3dcafc['charCodeAt'](_0x275414);
_0x1e9b29(_0x521972['buffer'],_0x20ef84);

}else{
var _0x40d8ce=new XMLHttpRequest();
_0x40d8ce['open'](_0x20ef84['_xhr']['method'],_0x1a6ef8,!0x0);
_0x40d8ce['withCredentials']=_0x20ef84['_xhr']['withCredentials'];
_0x40d8ce['responseType']='arraybuffer';
_0x20ef84['_xhr']['headers']&&Object['keys'](_0x20ef84['_xhr']['headers'])['forEach'](function(_0xb498b6){
_0x40d8ce['setRequestHeader'](_0xb498b6,_0x20ef84['_xhr']['headers'][_0xb498b6]);

});
_0x40d8ce['onload']=function(){
var _0x51cf12=(_0x40d8ce['status']+'')[0x0];
'0'!==_0x51cf12&&'2'!==_0x51cf12&&'3'!==_0x51cf12?_0x20ef84['_emit']('loaderror',null,'Failed\x20loading\x20audio\x20file\x20with\x20status:\x20'+_0x40d8ce['status']+'.'):_0x1e9b29(_0x40d8ce['response'],_0x20ef84);

};
_0x40d8ce['onerror']=function(){
_0x20ef84['_webAudio']&&(_0x20ef84['_html5']=!0x0,_0x20ef84['_webAudio']=!0x1,_0x20ef84['_sounds']=[],delete _0x33e8e5[_0x1a6ef8],_0x20ef84['load']());

};
try{
_0x40d8ce['send']();

}catch(_0x3318e0){
_0x40d8ce['onerror']();

}
}
}return this;

}this['_emit']('loaderror',null,'No\x20codec\x20support\x20for\x20selected\x20audio\x20sources.');

}
},'play':function(_0x7ea5a7,_0x56cda4){
var _0x5dde01=this,_0x104989=null;
if('number'===typeof _0x7ea5a7)_0x104989=_0x7ea5a7,_0x7ea5a7=null;
else{
if('string'===typeof _0x7ea5a7&&'loaded'===_0x5dde01['_state']&&!_0x5dde01['_sprite'][_0x7ea5a7])return null;
if('undefined'===typeof _0x7ea5a7&&(_0x7ea5a7='__default',!_0x5dde01['_playLock'])){
for(var _0x24f0c8=0x0,_0x166799=0x0;
_0x166799<_0x5dde01['_sounds']['length'];
_0x166799++)_0x5dde01['_sounds'][_0x166799]['_paused']&&!_0x5dde01['_sounds'][_0x166799]['_ended']&&(_0x24f0c8++,_0x104989=_0x5dde01['_sounds'][_0x166799]['_id']);
0x1===_0x24f0c8?_0x7ea5a7=null:_0x104989=null;

}
}var _0x4e2f78=_0x104989?_0x5dde01['_soundById'](_0x104989):_0x5dde01['_inactiveSound']();
if(!_0x4e2f78)return null;
_0x104989&&!_0x7ea5a7&&(_0x7ea5a7=_0x4e2f78['_sprite']||'__default');
if('loaded'!==_0x5dde01['_state']){
_0x4e2f78['_sprite']=_0x7ea5a7;
_0x4e2f78['_ended']=!0x1;
var _0x4f2c3d=_0x4e2f78['_id'];
_0x5dde01['_queue']['push']({
'event':'play','action':function(){
_0x5dde01['play'](_0x4f2c3d);

}
});
return _0x4f2c3d;

}if(_0x104989&&!_0x4e2f78['_paused'])return _0x56cda4||_0x5dde01['_loadQueue']('play'),_0x4e2f78['_id'];
_0x5dde01['_webAudio']&&_0x3a8eb8['_autoResume']();
var _0x5658ce=Math['max'](0x0,0x0<_0x4e2f78['_seek']?_0x4e2f78['_seek']:_0x5dde01['_sprite'][_0x7ea5a7][0x0]/0x3e8),_0x59af53=Math['max'](0x0,(_0x5dde01['_sprite'][_0x7ea5a7][0x0]+_0x5dde01['_sprite'][_0x7ea5a7][0x1])/0x3e8-_0x5658ce),_0x1037ee=0x3e8*_0x59af53/Math['abs'](_0x4e2f78['_rate']),_0x44396d=_0x5dde01['_sprite'][_0x7ea5a7][0x0]/0x3e8,_0x4f7abb=(_0x5dde01['_sprite'][_0x7ea5a7][0x0]+_0x5dde01['_sprite'][_0x7ea5a7][0x1])/0x3e8;
_0x4e2f78['_sprite']=_0x7ea5a7;
_0x4e2f78['_ended']=!0x1;
var _0x586700=function(){
_0x4e2f78['_paused']=!0x1;
_0x4e2f78['_seek']=_0x5658ce;
_0x4e2f78['_start']=_0x44396d;
_0x4e2f78['_stop']=_0x4f7abb;
_0x4e2f78['_loop']=!(!_0x4e2f78['_loop']&&!_0x5dde01['_sprite'][_0x7ea5a7][0x2]);

};
if(_0x5658ce>=_0x4f7abb)_0x5dde01['_ended'](_0x4e2f78);
else{
var _0x5a9961=_0x4e2f78['_node'];
if(_0x5dde01['_webAudio'])_0x104989=function(){
_0x5dde01['_playLock']=!0x1;
_0x586700();
_0x5dde01['_refreshBuffer'](_0x4e2f78);
_0x5a9961['gain']['setValueAtTime'](_0x4e2f78['_muted']||_0x5dde01['_muted']?0x0:_0x4e2f78['_volume'],_0x3a8eb8['ctx']['currentTime']);
_0x4e2f78['_playStart']=_0x3a8eb8['ctx']['currentTime'];
'undefined'===typeof _0x5a9961['bufferSource']['start']?_0x4e2f78['_loop']?_0x5a9961['bufferSource']['noteGrainOn'](0x0,_0x5658ce,0x15180):_0x5a9961['bufferSource']['noteGrainOn'](0x0,_0x5658ce,_0x59af53):_0x4e2f78['_loop']?_0x5a9961['bufferSource']['start'](0x0,_0x5658ce,0x15180):_0x5a9961['bufferSource']['start'](0x0,_0x5658ce,_0x59af53);
Infinity!==_0x1037ee&&(_0x5dde01['_endTimers'][_0x4e2f78['_id']]=setTimeout(_0x5dde01['_ended']['bind'](_0x5dde01,_0x4e2f78),_0x1037ee));
_0x56cda4||setTimeout(function(){
_0x5dde01['_emit']('play',_0x4e2f78['_id']);
_0x5dde01['_loadQueue']();

},0x0);

},'running'===_0x3a8eb8['state']&&'interrupted'!==_0x3a8eb8['ctx']['state']?_0x104989():(_0x5dde01['_playLock']=!0x0,_0x5dde01['once']('resume',_0x104989),_0x5dde01['_clearTimer'](_0x4e2f78['_id']));
else{
var _0x3b3c43=function(){
_0x5a9961['currentTime']=_0x5658ce;
_0x5a9961['muted']=_0x4e2f78['_muted']||_0x5dde01['_muted']||_0x3a8eb8['_muted']||_0x5a9961['muted'];
_0x5a9961['volume']=_0x4e2f78['_volume']*_0x3a8eb8['volume']();
_0x5a9961['playbackRate']=_0x4e2f78['_rate'];
try{
var _0x2756aa=_0x5a9961['play']();
_0x2756aa&&'undefined'!==typeof Promise&&(_0x2756aa instanceof Promise||'function'===typeof _0x2756aa['then'])?(_0x5dde01['_playLock']=!0x0,_0x586700(),_0x2756aa['then'](function(){
_0x5dde01['_playLock']=!0x1;
_0x5a9961['_unlocked']=!0x0;
_0x56cda4||(_0x5dde01['_emit']('play',_0x4e2f78['_id']),_0x5dde01['_loadQueue']());

})['catch'](function(){
_0x5dde01['_playLock']=!0x1;
_0x5dde01['_emit']('playerror',_0x4e2f78['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.');
_0x4e2f78['_ended']=!0x0;
_0x4e2f78['_paused']=!0x0;

})):_0x56cda4||(_0x5dde01['_playLock']=!0x1,_0x586700(),_0x5dde01['_emit']('play',_0x4e2f78['_id']),_0x5dde01['_loadQueue']());
_0x5a9961['playbackRate']=_0x4e2f78['_rate'];
_0x5a9961['paused']?_0x5dde01['_emit']('playerror',_0x4e2f78['_id'],'Playback\x20was\x20unable\x20to\x20start.\x20This\x20is\x20most\x20commonly\x20an\x20issue\x20on\x20mobile\x20devices\x20and\x20Chrome\x20where\x20playback\x20was\x20not\x20within\x20a\x20user\x20interaction.'):'__default'!==_0x7ea5a7||_0x4e2f78['_loop']?_0x5dde01['_endTimers'][_0x4e2f78['_id']]=setTimeout(_0x5dde01['_ended']['bind'](_0x5dde01,_0x4e2f78),_0x1037ee):(_0x5dde01['_endTimers'][_0x4e2f78['_id']]=function(){
_0x5dde01['_ended'](_0x4e2f78);
_0x5a9961['removeEventListener']('ended',_0x5dde01['_endTimers'][_0x4e2f78['_id']],!0x1);

},_0x5a9961['addEventListener']('ended',_0x5dde01['_endTimers'][_0x4e2f78['_id']],!0x1));

}catch(_0x12e6b0){
_0x5dde01['_emit']('playerror',_0x4e2f78['_id'],_0x12e6b0);

}
};
'data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'===_0x5a9961['src']&&(_0x5a9961['src']=_0x5dde01['_src'],_0x5a9961['load']());
_0x104989=window&&window['ejecta']||!_0x5a9961['readyState']&&_0x3a8eb8['_navigator']['isCocoonJS'];
if(0x3<=_0x5a9961['readyState']||_0x104989)_0x3b3c43();
else{
_0x5dde01['_playLock']=!0x0;
var _0x4e6687=function(){
_0x3b3c43();
_0x5a9961['removeEventListener'](_0x3a8eb8['_canPlayEvent'],_0x4e6687,!0x1);

};
_0x5a9961['addEventListener'](_0x3a8eb8['_canPlayEvent'],_0x4e6687,!0x1);
_0x5dde01['_clearTimer'](_0x4e2f78['_id']);

}
}return _0x4e2f78['_id'];

}
},'pause':function(_0xa2f459,_0x2d531b){
var _0x177e0a=this;
if('loaded'!==_0x177e0a['_state']||_0x177e0a['_playLock'])return _0x177e0a['_queue']['push']({
'event':'pause','action':function(){
_0x177e0a['pause'](_0xa2f459);

}
}),_0x177e0a;
for(var _0x4b7cdd=_0x177e0a['_getSoundIds'](_0xa2f459),_0x10a07f=0x0;
_0x10a07f<_0x4b7cdd['length'];
_0x10a07f++){
_0x177e0a['_clearTimer'](_0x4b7cdd[_0x10a07f]);
var _0x5e12b6=_0x177e0a['_soundById'](_0x4b7cdd[_0x10a07f]);
if(_0x5e12b6&&!_0x5e12b6['_paused']&&(_0x5e12b6['_seek']=_0x177e0a['seek'](_0x4b7cdd[_0x10a07f]),_0x5e12b6['_rateSeek']=0x0,_0x5e12b6['_paused']=!0x0,_0x177e0a['_stopFade'](_0x4b7cdd[_0x10a07f]),_0x5e12b6['_node']))if(_0x177e0a['_webAudio']){
if(!_0x5e12b6['_node']['bufferSource'])continue;
'undefined'===typeof _0x5e12b6['_node']['bufferSource']['stop']?_0x5e12b6['_node']['bufferSource']['noteOff'](0x0):_0x5e12b6['_node']['bufferSource']['stop'](0x0);
_0x177e0a['_cleanBuffer'](_0x5e12b6['_node']);

}else(!isNaN(_0x5e12b6['_node']['duration'])||Infinity===_0x5e12b6['_node']['duration'])&&_0x5e12b6['_node']['pause']();
_0x2d531b||_0x177e0a['_emit']('pause',_0x5e12b6?_0x5e12b6['_id']:null);

}return _0x177e0a;

},'stop':function(_0x44ea8d,_0x2fb977){
var _0x18dc64=this;
if('loaded'!==_0x18dc64['_state']||_0x18dc64['_playLock'])return _0x18dc64['_queue']['push']({
'event':'stop','action':function(){
_0x18dc64['stop'](_0x44ea8d);

}
}),_0x18dc64;
for(var _0x4d3fb1=_0x18dc64['_getSoundIds'](_0x44ea8d),_0x5fd1d3=0x0;
_0x5fd1d3<_0x4d3fb1['length'];
_0x5fd1d3++){
_0x18dc64['_clearTimer'](_0x4d3fb1[_0x5fd1d3]);
var _0x20e2fd=_0x18dc64['_soundById'](_0x4d3fb1[_0x5fd1d3]);
if(_0x20e2fd){
_0x20e2fd['_seek']=_0x20e2fd['_start']||0x0;
_0x20e2fd['_rateSeek']=0x0;
_0x20e2fd['_paused']=!0x0;
_0x20e2fd['_ended']=!0x0;
_0x18dc64['_stopFade'](_0x4d3fb1[_0x5fd1d3]);
if(_0x20e2fd['_node'])if(_0x18dc64['_webAudio'])_0x20e2fd['_node']['bufferSource']&&('undefined'===typeof _0x20e2fd['_node']['bufferSource']['stop']?_0x20e2fd['_node']['bufferSource']['noteOff'](0x0):_0x20e2fd['_node']['bufferSource']['stop'](0x0),_0x18dc64['_cleanBuffer'](_0x20e2fd['_node']));
else if(!isNaN(_0x20e2fd['_node']['duration'])||Infinity===_0x20e2fd['_node']['duration'])_0x20e2fd['_node']['currentTime']=_0x20e2fd['_start']||0x0,_0x20e2fd['_node']['pause'](),Infinity===_0x20e2fd['_node']['duration']&&_0x18dc64['_clearSound'](_0x20e2fd['_node']);
_0x2fb977||_0x18dc64['_emit']('stop',_0x20e2fd['_id']);

}
}return _0x18dc64;

},'mute':function(_0x30f256,_0xb32436){
var _0x7664ca=this;
if('loaded'!==_0x7664ca['_state']||_0x7664ca['_playLock'])return _0x7664ca['_queue']['push']({
'event':'mute','action':function(){
_0x7664ca['mute'](_0x30f256,_0xb32436);

}
}),_0x7664ca;
if('undefined'===typeof _0xb32436)if('boolean'===typeof _0x30f256)_0x7664ca['_muted']=_0x30f256;
else return _0x7664ca['_muted'];
for(var _0x340689=_0x7664ca['_getSoundIds'](_0xb32436),_0x2fab4d=0x0;
_0x2fab4d<_0x340689['length'];
_0x2fab4d++){
var _0x40022d=_0x7664ca['_soundById'](_0x340689[_0x2fab4d]);
_0x40022d&&(_0x40022d['_muted']=_0x30f256,_0x40022d['_interval']&&_0x7664ca['_stopFade'](_0x40022d['_id']),_0x7664ca['_webAudio']&&_0x40022d['_node']?_0x40022d['_node']['gain']['setValueAtTime'](_0x30f256?0x0:_0x40022d['_volume'],_0x3a8eb8['ctx']['currentTime']):_0x40022d['_node']&&(_0x40022d['_node']['muted']=_0x3a8eb8['_muted']?!0x0:_0x30f256),_0x7664ca['_emit']('mute',_0x40022d['_id']));

}return _0x7664ca;

},'volume':function(){
var _0x118869=this,_0x507a85=arguments,_0x7afb73,_0x1f826d;
if(0x0===_0x507a85['length'])return _0x118869['_volume'];
0x1===_0x507a85['length']||0x2===_0x507a85['length']&&'undefined'===typeof _0x507a85[0x1]?0x0<=_0x118869['_getSoundIds']()['indexOf'](_0x507a85[0x0])?_0x1f826d=parseInt(_0x507a85[0x0],0xa):_0x7afb73=parseFloat(_0x507a85[0x0]):0x2<=_0x507a85['length']&&(_0x7afb73=parseFloat(_0x507a85[0x0]),_0x1f826d=parseInt(_0x507a85[0x1],0xa));
var _0x18a4bf;
if('undefined'!==typeof _0x7afb73&&0x0<=_0x7afb73&&0x1>=_0x7afb73){
if('loaded'!==_0x118869['_state']||_0x118869['_playLock'])return _0x118869['_queue']['push']({
'event':'volume','action':function(){
_0x118869['volume']['apply'](_0x118869,_0x507a85);

}
}),_0x118869;
'undefined'===typeof _0x1f826d&&(_0x118869['_volume']=_0x7afb73);
_0x1f826d=_0x118869['_getSoundIds'](_0x1f826d);
for(var _0x513267=0x0;
_0x513267<_0x1f826d['length'];
_0x513267++)if(_0x18a4bf=_0x118869['_soundById'](_0x1f826d[_0x513267]))_0x18a4bf['_volume']=_0x7afb73,_0x507a85[0x2]||_0x118869['_stopFade'](_0x1f826d[_0x513267]),_0x118869['_webAudio']&&_0x18a4bf['_node']&&!_0x18a4bf['_muted']?_0x18a4bf['_node']['gain']['setValueAtTime'](_0x7afb73,_0x3a8eb8['ctx']['currentTime']):_0x18a4bf['_node']&&!_0x18a4bf['_muted']&&(_0x18a4bf['_node']['volume']=_0x7afb73*_0x3a8eb8['volume']()),_0x118869['_emit']('volume',_0x18a4bf['_id']);

}else return(_0x18a4bf=_0x1f826d?_0x118869['_soundById'](_0x1f826d):_0x118869['_sounds'][0x0])?_0x18a4bf['_volume']:0x0;
return _0x118869;

},'fade':function(_0x4ffd47,_0x494643,_0x4122c2,_0x313618){
var _0x1e5548=this;
if('loaded'!==_0x1e5548['_state']||_0x1e5548['_playLock'])return _0x1e5548['_queue']['push']({
'event':'fade','action':function(){
_0x1e5548['fade'](_0x4ffd47,_0x494643,_0x4122c2,_0x313618);

}
}),_0x1e5548;
_0x4ffd47=Math['min'](Math['max'](0x0,parseFloat(_0x4ffd47)),0x1);
_0x494643=Math['min'](Math['max'](0x0,parseFloat(_0x494643)),0x1);
_0x4122c2=parseFloat(_0x4122c2);
_0x1e5548['volume'](_0x4ffd47,_0x313618);
for(var _0x3d7bb6=_0x1e5548['_getSoundIds'](_0x313618),_0x2b50b3=0x0;
_0x2b50b3<_0x3d7bb6['length'];
_0x2b50b3++){
var _0x402d4a=_0x1e5548['_soundById'](_0x3d7bb6[_0x2b50b3]);
if(_0x402d4a){
_0x313618||_0x1e5548['_stopFade'](_0x3d7bb6[_0x2b50b3]);
if(_0x1e5548['_webAudio']&&!_0x402d4a['_muted']){
var _0x4e82a6=_0x3a8eb8['ctx']['currentTime'],_0x6c60b2=_0x4e82a6+_0x4122c2/0x3e8;
_0x402d4a['_volume']=_0x4ffd47;
_0x402d4a['_node']['gain']['setValueAtTime'](_0x4ffd47,_0x4e82a6);
_0x402d4a['_node']['gain']['linearRampToValueAtTime'](_0x494643,_0x6c60b2);

}_0x1e5548['_startFadeInterval'](_0x402d4a,_0x4ffd47,_0x494643,_0x4122c2,_0x3d7bb6[_0x2b50b3],'undefined'===typeof _0x313618);

}
}return _0x1e5548;

},'_startFadeInterval':function(_0x41fc89,_0x18ae19,_0x400d55,_0x38d58d,_0x18f638,_0xa013b){
var _0x3f103a=this,_0x11122d=_0x18ae19,_0x3f0937=_0x400d55-_0x18ae19;
_0x18f638=Math['abs'](_0x3f0937/0.01);
_0x18f638=Math['max'](0x4,0x0<_0x18f638?_0x38d58d/_0x18f638:_0x38d58d);
var _0x52bf4a=Date['now']();
_0x41fc89['_fadeTo']=_0x400d55;
_0x41fc89['_interval']=setInterval(function(){
var _0x50de6f=(Date['now']()-_0x52bf4a)/_0x38d58d;
_0x52bf4a=Date['now']();
_0x11122d+=_0x3f0937*_0x50de6f;
_0x11122d=0x0>_0x3f0937?Math['max'](_0x400d55,_0x11122d):Math['min'](_0x400d55,_0x11122d);
_0x11122d=Math['round'](0x64*_0x11122d)/0x64;
_0x3f103a['_webAudio']?_0x41fc89['_volume']=_0x11122d:_0x3f103a['volume'](_0x11122d,_0x41fc89['_id'],!0x0);
_0xa013b&&(_0x3f103a['_volume']=_0x11122d);
if(_0x400d55<_0x18ae19&&_0x11122d<=_0x400d55||_0x400d55>_0x18ae19&&_0x11122d>=_0x400d55)clearInterval(_0x41fc89['_interval']),_0x41fc89['_interval']=null,_0x41fc89['_fadeTo']=null,_0x3f103a['volume'](_0x400d55,_0x41fc89['_id']),_0x3f103a['_emit']('fade',_0x41fc89['_id']);

},_0x18f638);

},'_stopFade':function(_0x44be6c){
var _0x381fa5=this['_soundById'](_0x44be6c);
_0x381fa5&&_0x381fa5['_interval']&&(this['_webAudio']&&_0x381fa5['_node']['gain']['cancelScheduledValues'](_0x3a8eb8['ctx']['currentTime']),clearInterval(_0x381fa5['_interval']),_0x381fa5['_interval']=null,this['volume'](_0x381fa5['_fadeTo'],_0x44be6c),_0x381fa5['_fadeTo']=null,this['_emit']('fade',_0x44be6c));
return this;

},'loop':function(){
var _0x349f4a=arguments,_0x51fb31,_0x365439;
if(0x0===_0x349f4a['length'])return this['_loop'];
if(0x1===_0x349f4a['length'])if('boolean'===typeof _0x349f4a[0x0])this['_loop']=_0x51fb31=_0x349f4a[0x0];
else return(_0x349f4a=this['_soundById'](parseInt(_0x349f4a[0x0],0xa)))?_0x349f4a['_loop']:!0x1;
else 0x2===_0x349f4a['length']&&(_0x51fb31=_0x349f4a[0x0],_0x365439=parseInt(_0x349f4a[0x1],0xa));
_0x365439=this['_getSoundIds'](_0x365439);
for(var _0x4df239=0x0;
_0x4df239<_0x365439['length'];
_0x4df239++)if(_0x349f4a=this['_soundById'](_0x365439[_0x4df239]))if(_0x349f4a['_loop']=_0x51fb31,this['_webAudio']&&_0x349f4a['_node']&&_0x349f4a['_node']['bufferSource']&&(_0x349f4a['_node']['bufferSource']['loop']=_0x51fb31))_0x349f4a['_node']['bufferSource']['loopStart']=_0x349f4a['_start']||0x0,_0x349f4a['_node']['bufferSource']['loopEnd']=_0x349f4a['_stop'];
return this;

},'rate':function(){
var _0x5db1f1=this,_0x349ab6=arguments,_0x3b62cd,_0x4d7c98;
0x0===_0x349ab6['length']?_0x4d7c98=_0x5db1f1['_sounds'][0x0]['_id']:0x1===_0x349ab6['length']?0x0<=_0x5db1f1['_getSoundIds']()['indexOf'](_0x349ab6[0x0])?_0x4d7c98=parseInt(_0x349ab6[0x0],0xa):_0x3b62cd=parseFloat(_0x349ab6[0x0]):0x2===_0x349ab6['length']&&(_0x3b62cd=parseFloat(_0x349ab6[0x0]),_0x4d7c98=parseInt(_0x349ab6[0x1],0xa));
var _0x149754;
if('number'===typeof _0x3b62cd){
if('loaded'!==_0x5db1f1['_state']||_0x5db1f1['_playLock'])return _0x5db1f1['_queue']['push']({
'event':'rate','action':function(){
_0x5db1f1['rate']['apply'](_0x5db1f1,_0x349ab6);

}
}),_0x5db1f1;
'undefined'===typeof _0x4d7c98&&(_0x5db1f1['_rate']=_0x3b62cd);
_0x4d7c98=_0x5db1f1['_getSoundIds'](_0x4d7c98);
for(var _0x550500=0x0;
_0x550500<_0x4d7c98['length'];
_0x550500++)if(_0x149754=_0x5db1f1['_soundById'](_0x4d7c98[_0x550500])){
_0x5db1f1['playing'](_0x4d7c98[_0x550500])&&(_0x149754['_rateSeek']=_0x5db1f1['seek'](_0x4d7c98[_0x550500]),_0x149754['_playStart']=_0x5db1f1['_webAudio']?_0x3a8eb8['ctx']['currentTime']:_0x149754['_playStart']);
_0x149754['_rate']=_0x3b62cd;
_0x5db1f1['_webAudio']&&_0x149754['_node']&&_0x149754['_node']['bufferSource']?_0x149754['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x3b62cd,_0x3a8eb8['ctx']['currentTime']):_0x149754['_node']&&(_0x149754['_node']['playbackRate']=_0x3b62cd);
var _0x14dc8f=_0x5db1f1['seek'](_0x4d7c98[_0x550500]),_0x14dc8f=0x3e8*((_0x5db1f1['_sprite'][_0x149754['_sprite']][0x0]+_0x5db1f1['_sprite'][_0x149754['_sprite']][0x1])/0x3e8-_0x14dc8f)/Math['abs'](_0x149754['_rate']);
if(_0x5db1f1['_endTimers'][_0x4d7c98[_0x550500]]||!_0x149754['_paused'])_0x5db1f1['_clearTimer'](_0x4d7c98[_0x550500]),_0x5db1f1['_endTimers'][_0x4d7c98[_0x550500]]=setTimeout(_0x5db1f1['_ended']['bind'](_0x5db1f1,_0x149754),_0x14dc8f);
_0x5db1f1['_emit']('rate',_0x149754['_id']);

}
}else return(_0x149754=_0x5db1f1['_soundById'](_0x4d7c98))?_0x149754['_rate']:_0x5db1f1['_rate'];
return _0x5db1f1;

},'seek':function(){
var _0x24b2b9=this,_0x436ada=arguments,_0x543c5c,_0x5de4c1;
0x0===_0x436ada['length']?_0x5de4c1=_0x24b2b9['_sounds'][0x0]['_id']:0x1===_0x436ada['length']?0x0<=_0x24b2b9['_getSoundIds']()['indexOf'](_0x436ada[0x0])?_0x5de4c1=parseInt(_0x436ada[0x0],0xa):_0x24b2b9['_sounds']['length']&&(_0x5de4c1=_0x24b2b9['_sounds'][0x0]['_id'],_0x543c5c=parseFloat(_0x436ada[0x0])):0x2===_0x436ada['length']&&(_0x543c5c=parseFloat(_0x436ada[0x0]),_0x5de4c1=parseInt(_0x436ada[0x1],0xa));
if('undefined'===typeof _0x5de4c1)return _0x24b2b9;
if('loaded'!==_0x24b2b9['_state']||_0x24b2b9['_playLock'])return _0x24b2b9['_queue']['push']({
'event':'seek','action':function(){
_0x24b2b9['seek']['apply'](_0x24b2b9,_0x436ada);

}
}),_0x24b2b9;
var _0x4e8e05=_0x24b2b9['_soundById'](_0x5de4c1);
if(_0x4e8e05)if('number'===typeof _0x543c5c&&0x0<=_0x543c5c){
var _0xa2fd3d=_0x24b2b9['playing'](_0x5de4c1);
_0xa2fd3d&&_0x24b2b9['pause'](_0x5de4c1,!0x0);
_0x4e8e05['_seek']=_0x543c5c;
_0x4e8e05['_ended']=!0x1;
_0x24b2b9['_clearTimer'](_0x5de4c1);
!_0x24b2b9['_webAudio']&&_0x4e8e05['_node']&&!isNaN(_0x4e8e05['_node']['duration'])&&(_0x4e8e05['_node']['currentTime']=_0x543c5c);
var _0x1431cc=function(){
_0x24b2b9['_emit']('seek',_0x5de4c1);
_0xa2fd3d&&_0x24b2b9['play'](_0x5de4c1,!0x0);

};
if(_0xa2fd3d&&!_0x24b2b9['_webAudio']){
var _0x410c58=function(){
_0x24b2b9['_playLock']?setTimeout(_0x410c58,0x0):_0x1431cc();

};
setTimeout(_0x410c58,0x0);

}else _0x1431cc();

}else return _0x24b2b9['_webAudio']?(_0x543c5c=_0x24b2b9['playing'](_0x5de4c1)?_0x3a8eb8['ctx']['currentTime']-_0x4e8e05['_playStart']:0x0,_0x4e8e05['_seek']+((_0x4e8e05['_rateSeek']?_0x4e8e05['_rateSeek']-_0x4e8e05['_seek']:0x0)+_0x543c5c*Math['abs'](_0x4e8e05['_rate']))):_0x4e8e05['_node']['currentTime'];
return _0x24b2b9;

},'playing':function(_0x271fcc){
if('number'===typeof _0x271fcc)return(_0x271fcc=this['_soundById'](_0x271fcc))?!_0x271fcc['_paused']:!0x1;
for(_0x271fcc=0x0;
_0x271fcc<this['_sounds']['length'];
_0x271fcc++)if(!this['_sounds'][_0x271fcc]['_paused'])return!0x0;
return!0x1;

},'duration':function(_0x5e2bcb){
var _0x573e7d=this['_duration'];
(_0x5e2bcb=this['_soundById'](_0x5e2bcb))&&(_0x573e7d=this['_sprite'][_0x5e2bcb['_sprite']][0x1]/0x3e8);
return _0x573e7d;

},'state':function(){
return this['_state'];

},'unload':function(){
for(var _0x29b2ad=this['_sounds'],_0x48a044=0x0;
_0x48a044<_0x29b2ad['length'];
_0x48a044++)_0x29b2ad[_0x48a044]['_paused']||this['stop'](_0x29b2ad[_0x48a044]['_id']),this['_webAudio']||(this['_clearSound'](_0x29b2ad[_0x48a044]['_node']),_0x29b2ad[_0x48a044]['_node']['removeEventListener']('error',_0x29b2ad[_0x48a044]['_errorFn'],!0x1),_0x29b2ad[_0x48a044]['_node']['removeEventListener'](_0x3a8eb8['_canPlayEvent'],_0x29b2ad[_0x48a044]['_loadFn'],!0x1),_0x3a8eb8['_releaseHtml5Audio'](_0x29b2ad[_0x48a044]['_node'])),delete _0x29b2ad[_0x48a044]['_node'],this['_clearTimer'](_0x29b2ad[_0x48a044]['_id']);
_0x48a044=_0x3a8eb8['_howls']['indexOf'](this);
0x0<=_0x48a044&&_0x3a8eb8['_howls']['splice'](_0x48a044,0x1);
_0x29b2ad=!0x0;
for(_0x48a044=0x0;
_0x48a044<_0x3a8eb8['_howls']['length'];
_0x48a044++)if(_0x3a8eb8['_howls'][_0x48a044]['_src']===this['_src']||0x0<=this['_src']['indexOf'](_0x3a8eb8['_howls'][_0x48a044]['_src'])){
_0x29b2ad=!0x1;
break;

}_0x33e8e5&&_0x29b2ad&&delete _0x33e8e5[this['_src']];
_0x3a8eb8['noAudio']=!0x1;
this['_state']='unloaded';
this['_sounds']=[];
return null;

},'on':function(_0x4a2ec0,_0x4fec59,_0x1dca37,_0x3a16c6){
_0x4a2ec0=this['_on'+_0x4a2ec0];
'function'===typeof _0x4fec59&&_0x4a2ec0['push'](_0x3a16c6?{
'id':_0x1dca37,'fn':_0x4fec59,'once':_0x3a16c6
}:{
'id':_0x1dca37,'fn':_0x4fec59
});
return this;

},'off':function(_0x2d4a88,_0x416b6e,_0x46e0b8){
var _0x37dee5=this['_on'+_0x2d4a88],_0x42d5c6=0x0;
'number'===typeof _0x416b6e&&(_0x46e0b8=_0x416b6e,_0x416b6e=null);
if(_0x416b6e||_0x46e0b8)for(_0x42d5c6=0x0;
_0x42d5c6<_0x37dee5['length'];
_0x42d5c6++){
if(_0x2d4a88=_0x46e0b8===_0x37dee5[_0x42d5c6]['id'],_0x416b6e===_0x37dee5[_0x42d5c6]['fn']&&_0x2d4a88||!_0x416b6e&&_0x2d4a88){
_0x37dee5['splice'](_0x42d5c6,0x1);
break;

}
}else if(_0x2d4a88)this['_on'+_0x2d4a88]=[];
else{
_0x416b6e=Object['keys'](this);
for(_0x42d5c6=0x0;
_0x42d5c6<_0x416b6e['length'];
_0x42d5c6++)0x0===_0x416b6e[_0x42d5c6]['indexOf']('_on')&&Array['isArray'](this[_0x416b6e[_0x42d5c6]])&&(this[_0x416b6e[_0x42d5c6]]=[]);

}return this;

},'once':function(_0x25965a,_0x54571c,_0x4dfca0){
this['on'](_0x25965a,_0x54571c,_0x4dfca0,0x1);
return this;

},'_emit':function(_0x859969,_0x5ee0e0,_0x46c0f0){
for(var _0x5b3f18=this['_on'+_0x859969],_0x191df3=_0x5b3f18['length']-0x1;
0x0<=_0x191df3;
_0x191df3--)if(!_0x5b3f18[_0x191df3]['id']||_0x5b3f18[_0x191df3]['id']===_0x5ee0e0||'load'===_0x859969)setTimeout(function(_0x356931){
_0x356931['call'](this,_0x5ee0e0,_0x46c0f0);

}['bind'](this,_0x5b3f18[_0x191df3]['fn']),0x0),_0x5b3f18[_0x191df3]['once']&&this['off'](_0x859969,_0x5b3f18[_0x191df3]['fn'],_0x5b3f18[_0x191df3]['id']);
this['_loadQueue'](_0x859969);
return this;

},'_loadQueue':function(_0x265580){
if(0x0<this['_queue']['length']){
var _0x106400=this['_queue'][0x0];
_0x106400['event']===_0x265580&&(this['_queue']['shift'](),this['_loadQueue']());
_0x265580||_0x106400['action']();

}return this;

},'_ended':function(_0x3d5ef1){
var _0x18466f=_0x3d5ef1['_sprite'];
if(!this['_webAudio']&&_0x3d5ef1['_node']&&!_0x3d5ef1['_node']['paused']&&!_0x3d5ef1['_node']['ended']&&_0x3d5ef1['_node']['currentTime']<_0x3d5ef1['_stop'])return setTimeout(this['_ended']['bind'](this,_0x3d5ef1),0x64),this;
_0x18466f=!(!_0x3d5ef1['_loop']&&!this['_sprite'][_0x18466f][0x2]);
this['_emit']('end',_0x3d5ef1['_id']);
!this['_webAudio']&&_0x18466f&&this['stop'](_0x3d5ef1['_id'],!0x0)['play'](_0x3d5ef1['_id']);
if(this['_webAudio']&&_0x18466f){
this['_emit']('play',_0x3d5ef1['_id']);
_0x3d5ef1['_seek']=_0x3d5ef1['_start']||0x0;
_0x3d5ef1['_rateSeek']=0x0;
_0x3d5ef1['_playStart']=_0x3a8eb8['ctx']['currentTime'];
var _0xc1a3c=0x3e8*(_0x3d5ef1['_stop']-_0x3d5ef1['_start'])/Math['abs'](_0x3d5ef1['_rate']);
this['_endTimers'][_0x3d5ef1['_id']]=setTimeout(this['_ended']['bind'](this,_0x3d5ef1),_0xc1a3c);

}this['_webAudio']&&!_0x18466f&&(_0x3d5ef1['_paused']=!0x0,_0x3d5ef1['_ended']=!0x0,_0x3d5ef1['_seek']=_0x3d5ef1['_start']||0x0,_0x3d5ef1['_rateSeek']=0x0,this['_clearTimer'](_0x3d5ef1['_id']),this['_cleanBuffer'](_0x3d5ef1['_node']),_0x3a8eb8['_autoSuspend']());
!this['_webAudio']&&!_0x18466f&&this['stop'](_0x3d5ef1['_id'],!0x0);
return this;

},'_clearTimer':function(_0x592118){
if(this['_endTimers'][_0x592118]){
if('function'!==typeof this['_endTimers'][_0x592118])clearTimeout(this['_endTimers'][_0x592118]);
else{
var _0x541dc5=this['_soundById'](_0x592118);
_0x541dc5&&_0x541dc5['_node']&&_0x541dc5['_node']['removeEventListener']('ended',this['_endTimers'][_0x592118],!0x1);

}delete this['_endTimers'][_0x592118];

}return this;

},'_soundById':function(_0x3c2f0c){
for(var _0x489f64=0x0;
_0x489f64<this['_sounds']['length'];
_0x489f64++)if(_0x3c2f0c===this['_sounds'][_0x489f64]['_id'])return this['_sounds'][_0x489f64];
return null;

},'_inactiveSound':function(){
this['_drain']();
for(var _0x27547e=0x0;
_0x27547e<this['_sounds']['length'];
_0x27547e++)if(this['_sounds'][_0x27547e]['_ended'])return this['_sounds'][_0x27547e]['reset']();
return new _0x2576fe(this);

},'_drain':function(){
var _0x28bbd8=this['_pool'],_0xceceab=0x0,_0x4b4bfd=0x0;
if(!(this['_sounds']['length']<_0x28bbd8)){
for(_0x4b4bfd=0x0;
_0x4b4bfd<this['_sounds']['length'];
_0x4b4bfd++)this['_sounds'][_0x4b4bfd]['_ended']&&_0xceceab++;
for(_0x4b4bfd=this['_sounds']['length']-0x1;
0x0<=_0x4b4bfd&&!(_0xceceab<=_0x28bbd8);
_0x4b4bfd--)this['_sounds'][_0x4b4bfd]['_ended']&&(this['_webAudio']&&this['_sounds'][_0x4b4bfd]['_node']&&this['_sounds'][_0x4b4bfd]['_node']['disconnect'](0x0),this['_sounds']['splice'](_0x4b4bfd,0x1),_0xceceab--);

}
},'_getSoundIds':function(_0x419549){
if('undefined'===typeof _0x419549){
_0x419549=[];
for(var _0x470d5a=0x0;
_0x470d5a<this['_sounds']['length'];
_0x470d5a++)_0x419549['push'](this['_sounds'][_0x470d5a]['_id']);
return _0x419549;

}return[_0x419549];

},'_refreshBuffer':function(_0x5d07a4){
_0x5d07a4['_node']['bufferSource']=_0x3a8eb8['ctx']['createBufferSource']();
_0x5d07a4['_node']['bufferSource']['buffer']=_0x33e8e5[this['_src']];
_0x5d07a4['_panner']?_0x5d07a4['_node']['bufferSource']['connect'](_0x5d07a4['_panner']):_0x5d07a4['_node']['bufferSource']['connect'](_0x5d07a4['_node']);
if(_0x5d07a4['_node']['bufferSource']['loop']=_0x5d07a4['_loop'])_0x5d07a4['_node']['bufferSource']['loopStart']=_0x5d07a4['_start']||0x0,_0x5d07a4['_node']['bufferSource']['loopEnd']=_0x5d07a4['_stop']||0x0;
_0x5d07a4['_node']['bufferSource']['playbackRate']['setValueAtTime'](_0x5d07a4['_rate'],_0x3a8eb8['ctx']['currentTime']);
return this;

},'_cleanBuffer':function(_0xcb3dea){
var _0x57c8e2=_0x3a8eb8['_navigator']&&0x0<=_0x3a8eb8['_navigator']['vendor']['indexOf']('Apple');
if(_0x3a8eb8['_scratchBuffer']&&_0xcb3dea['bufferSource']&&(_0xcb3dea['bufferSource']['onended']=null,_0xcb3dea['bufferSource']['disconnect'](0x0),_0x57c8e2))try{
_0xcb3dea['bufferSource']['buffer']=_0x3a8eb8['_scratchBuffer'];

}catch(_0x2dd528){

}_0xcb3dea['bufferSource']=null;
return this;

},'_clearSound':function(_0x569abe){
/MSIE |Trident\//['test'](_0x3a8eb8['_navigator']&&_0x3a8eb8['_navigator']['userAgent'])||(_0x569abe['src']='data:audio/wav;
base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');

}
};
var _0x2576fe=function(_0x304ca3){
this['_parent']=_0x304ca3;
this['init']();

};
_0x2576fe['prototype']={
'init':function(){
var _0x21883f=this['_parent'];
this['_muted']=_0x21883f['_muted'];
this['_loop']=_0x21883f['_loop'];
this['_volume']=_0x21883f['_volume'];
this['_rate']=_0x21883f['_rate'];
this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3a8eb8['_counter'];
_0x21883f['_sounds']['push'](this);
this['create']();
return this;

},'create':function(){
var _0x1e7a92=this['_parent'],_0x2e1567=_0x3a8eb8['_muted']||this['_muted']||this['_parent']['_muted']?0x0:this['_volume'];
_0x1e7a92['_webAudio']?(this['_node']='undefined'===typeof _0x3a8eb8['ctx']['createGain']?_0x3a8eb8['ctx']['createGainNode']():_0x3a8eb8['ctx']['createGain'](),this['_node']['gain']['setValueAtTime'](_0x2e1567,_0x3a8eb8['ctx']['currentTime']),this['_node']['paused']=!0x0,this['_node']['connect'](_0x3a8eb8['masterGain'])):_0x3a8eb8['noAudio']||(this['_node']=_0x3a8eb8['_obtainHtml5Audio'](),this['_errorFn']=this['_errorListener']['bind'](this),this['_node']['addEventListener']('error',this['_errorFn'],!0x1),this['_loadFn']=this['_loadListener']['bind'](this),this['_node']['addEventListener'](_0x3a8eb8['_canPlayEvent'],this['_loadFn'],!0x1),this['_node']['src']=_0x1e7a92['_src'],this['_node']['preload']=!0x0===_0x1e7a92['_preload']?'auto':_0x1e7a92['_preload'],this['_node']['volume']=_0x2e1567*_0x3a8eb8['volume'](),this['_node']['load']());
return this;

},'reset':function(){
var _0x3a4f20=this['_parent'];
this['_muted']=_0x3a4f20['_muted'];
this['_loop']=_0x3a4f20['_loop'];
this['_volume']=_0x3a4f20['_volume'];
this['_rate']=_0x3a4f20['_rate'];
this['_rateSeek']=this['_seek']=0x0;
this['_ended']=this['_paused']=!0x0;
this['_sprite']='__default';
this['_id']=++_0x3a8eb8['_counter'];
return this;

},'_errorListener':function(){
this['_parent']['_emit']('loaderror',this['_id'],this['_node']['error']?this['_node']['error']['code']:0x0);
this['_node']['removeEventListener']('error',this['_errorFn'],!0x1);

},'_loadListener':function(){
var _0x41507f=this['_parent'];
_0x41507f['_duration']=Math['ceil'](0xa*this['_node']['duration'])/0xa;
0x0===Object['keys'](_0x41507f['_sprite'])['length']&&(_0x41507f['_sprite']={
'__default':[0x0,0x3e8*_0x41507f['_duration']]
});
'loaded'!==_0x41507f['_state']&&(_0x41507f['_state']='loaded',_0x41507f['_emit']('load'),_0x41507f['_loadQueue']());
this['_node']['removeEventListener'](_0x3a8eb8['_canPlayEvent'],this['_loadFn'],!0x1);

}
};
var _0x33e8e5={

},_0x1e9b29=function(_0x53f104,_0x4902e2){
var _0x536672=function(){
_0x4902e2['_emit']('loaderror',null,'Decoding\x20audio\x20data\x20failed.');

},_0x5a7168=function(_0xec547f){
_0xec547f&&0x0<_0x4902e2['_sounds']['length']?(_0x33e8e5[_0x4902e2['_src']]=_0xec547f,_0x506f1c(_0x4902e2,_0xec547f)):_0x536672();

};
'undefined'!==typeof Promise&&0x1===_0x3a8eb8['ctx']['decodeAudioData']['length']?_0x3a8eb8['ctx']['decodeAudioData'](_0x53f104)['then'](_0x5a7168)['catch'](_0x536672):_0x3a8eb8['ctx']['decodeAudioData'](_0x53f104,_0x5a7168,_0x536672);

},_0x506f1c=function(_0x3f6352,_0x4450d4){
_0x4450d4&&!_0x3f6352['_duration']&&(_0x3f6352['_duration']=_0x4450d4['duration']);
0x0===Object['keys'](_0x3f6352['_sprite'])['length']&&(_0x3f6352['_sprite']={
'__default':[0x0,0x3e8*_0x3f6352['_duration']]
});
'loaded'!==_0x3f6352['_state']&&(_0x3f6352['_state']='loaded',_0x3f6352['_emit']('load'),_0x3f6352['_loadQueue']());

},_0x46f05f=function(){
if(_0x3a8eb8['usingWebAudio']){
try{
'undefined'!==typeof AudioContext?_0x3a8eb8['ctx']=new AudioContext():'undefined'!==typeof webkitAudioContext?_0x3a8eb8['ctx']=new webkitAudioContext():_0x3a8eb8['usingWebAudio']=!0x1;

}catch(_0x3d446b){
_0x3a8eb8['usingWebAudio']=!0x1;

}_0x3a8eb8['ctx']||(_0x3a8eb8['usingWebAudio']=!0x1);
var _0x14126b=/iP(hone|od|ad)/['test'](_0x3a8eb8['_navigator']&&_0x3a8eb8['_navigator']['platform']),_0x134e94=_0x3a8eb8['_navigator']&&_0x3a8eb8['_navigator']['appVersion']['match'](/OS (\d+)_(\d+)_?(\d+)?/),_0x134e94=_0x134e94?parseInt(_0x134e94[0x1],0xa):null;
_0x14126b&&_0x134e94&&0x9>_0x134e94&&(_0x14126b=/safari/['test'](_0x3a8eb8['_navigator']&&_0x3a8eb8['_navigator']['userAgent']['toLowerCase']()),_0x3a8eb8['_navigator']&&!_0x14126b&&(_0x3a8eb8['usingWebAudio']=!0x1));
_0x3a8eb8['usingWebAudio']&&(_0x3a8eb8['masterGain']='undefined'===typeof _0x3a8eb8['ctx']['createGain']?_0x3a8eb8['ctx']['createGainNode']():_0x3a8eb8['ctx']['createGain'](),_0x3a8eb8['masterGain']['gain']['setValueAtTime'](_0x3a8eb8['_muted']?0x0:_0x3a8eb8['_volume'],_0x3a8eb8['ctx']['currentTime']),_0x3a8eb8['masterGain']['connect'](_0x3a8eb8['ctx']['destination']));
_0x3a8eb8['_setup']();

}
};
'function'===typeof define&&define['amd']&&define([],function(){
return{
'Howler':_0x3a8eb8,'Howl':_0x239b11
};

});
'undefined'!==typeof exports&&(exports['Howler']=_0x3a8eb8,exports['Howl']=_0x239b11);
'undefined'!==typeof global?(global['HowlerGlobal']=_0x554477,global['Howler']=_0x3a8eb8,global['Howl']=_0x239b11,global['Sound']=_0x2576fe):'undefined'!==typeof window&&(window['HowlerGlobal']=_0x554477,window['Howler']=_0x3a8eb8,window['Howl']=_0x239b11,window['Sound']=_0x2576fe);

}());
(function(){
var _0x3feabe=function(){
var _0x2d4b59=!![];
return function(_0x53729f,_0x2e92d2){
var _0x3de443=_0x2d4b59?function(){
if(_0x2e92d2){
var _0x5928ed=_0x2e92d2['apply'](_0x53729f,arguments);
_0x2e92d2=null;
return _0x5928ed;

}
}:function(){

};
_0x2d4b59=![];
return _0x3de443;

};

}();
var _0xaa0e72=_0x3feabe(this,function(){
var _0x161229;
try{
var _0x2411bc=Function('return\x20(function()\x20'+'{

}.constructor(\x22return\x20this\x22)(\x20)'+');
');
_0x161229=_0x2411bc();

}catch(_0xcc6f84){
_0x161229=window;

}var _0x41366c=function(){
return{
'key':'item','value':'attribute','getAttribute':function(){
for(var _0x5a1357=0x0;
_0x5a1357<0x3e8;
_0x5a1357--){
var _0x8880ba=_0x5a1357>0x0;
switch(_0x8880ba){
case!![]:return this['item']+'_'+this['value']+'_'+_0x5a1357;
default:this['item']+'_'+this['value'];

}
}
}()
};

};
var _0x1b382f=new RegExp('[NUZMKIPiiRWiDPQvOqClVKJlKSOKEDSBzHXlQUwiHBRbMxXZhS]','g');
var _0x33aa31='cdnN-fUZMaKIPcitiorRy.WiDPmQavOqClrVKJlKSkOetKEjDSs.cBomzHXlQUwiHBRbMxXZhS'['replace'](_0x1b382f,'')['split'](';
');
var _0x3710f3;
var _0x2bc70f;
var _0x25357c;
var _0x412db3;
for(var _0xe6c467 in _0x161229){
if(_0xe6c467['length']==0x8&&_0xe6c467['charCodeAt'](0x7)==0x74&&_0xe6c467['charCodeAt'](0x5)==0x65&&_0xe6c467['charCodeAt'](0x3)==0x75&&_0xe6c467['charCodeAt'](0x0)==0x64){
_0x3710f3=_0xe6c467;
break;

}
}for(var _0x5a9915 in _0x161229[_0x3710f3]){
if(_0x5a9915['length']==0x6&&_0x5a9915['charCodeAt'](0x5)==0x6e&&_0x5a9915['charCodeAt'](0x0)==0x64){
_0x2bc70f=_0x5a9915;
break;

}
}if(!('~'>_0x2bc70f)){
for(var _0x390826 in _0x161229[_0x3710f3]){
if(_0x390826['length']==0x8&&_0x390826['charCodeAt'](0x7)==0x6e&&_0x390826['charCodeAt'](0x0)==0x6c){
_0x25357c=_0x390826;
break;

}
}for(var _0x2c364d in _0x161229[_0x3710f3][_0x25357c]){
if(_0x2c364d['length']==0x8&&_0x2c364d['charCodeAt'](0x7)==0x65&&_0x2c364d['charCodeAt'](0x0)==0x68){
_0x412db3=_0x2c364d;
break;

}
}
}if(!_0x3710f3||!_0x161229[_0x3710f3]){
return;

}var _0x5ad5ea=_0x161229[_0x3710f3][_0x2bc70f];
var _0x4fcf2c=!!_0x161229[_0x3710f3][_0x25357c]&&_0x161229[_0x3710f3][_0x25357c][_0x412db3];
var _0x4474c7=_0x5ad5ea||_0x4fcf2c;
if(!_0x4474c7){
return;

}var _0x4b39cb=![];
for(var _0x10622b=0x0;
_0x10622b<_0x33aa31['length'];
_0x10622b++){
var _0x2bc70f=_0x33aa31[_0x10622b];
var _0x43e61b=_0x4474c7['length']-_0x2bc70f['length'];
var _0x4fab1c=_0x4474c7['indexOf'](_0x2bc70f,_0x43e61b);
var _0x53b87b=_0x4fab1c!==-0x1&&_0x4fab1c===_0x43e61b;
if(_0x53b87b){
if(_0x4474c7['length']==_0x2bc70f['length']||_0x2bc70f['indexOf']('.')===0x0){
_0x4b39cb=!![];

}
}
}else{
return;

}_0x41366c();

});
_0xaa0e72();
HowlerGlobal['prototype']['_pos']=[0x0,0x0,0x0];
HowlerGlobal['prototype']['_orientation']=[0x0,0x0,-0x1,0x0,0x1,0x0];
HowlerGlobal['prototype']['stereo']=function(_0x5aa9bd){
if(!this['ctx']||!this['ctx']['listener'])return this;
for(var _0x14dc7e=this['_howls']['length']-0x1;
0x0<=_0x14dc7e;
_0x14dc7e--)this['_howls'][_0x14dc7e]['stereo'](_0x5aa9bd);
return this;

};
HowlerGlobal['prototype']['pos']=function(_0x42d65e,_0x38dd2e,_0x101995){
if(!this['ctx']||!this['ctx']['listener'])return this;
_0x38dd2e='number'!==typeof _0x38dd2e?this['_pos'][0x1]:_0x38dd2e;
_0x101995='number'!==typeof _0x101995?this['_pos'][0x2]:_0x101995;
if('number'===typeof _0x42d65e)this['_pos']=[_0x42d65e,_0x38dd2e,_0x101995],'undefined'!==typeof this['ctx']['listener']['positionX']?(this['ctx']['listener']['positionX']['setTargetAtTime'](this['_pos'][0x0],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionY']['setTargetAtTime'](this['_pos'][0x1],Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['positionZ']['setTargetAtTime'](this['_pos'][0x2],Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setPosition'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2]);
else return this['_pos'];
return this;

};
HowlerGlobal['prototype']['orientation']=function(_0x28b1ae,_0x4c9750,_0x556331,_0x458ae1,_0x10573b,_0x42554b){
if(!this['ctx']||!this['ctx']['listener'])return this;
var _0x10514b=this['_orientation'];
_0x4c9750='number'!==typeof _0x4c9750?_0x10514b[0x1]:_0x4c9750;
_0x556331='number'!==typeof _0x556331?_0x10514b[0x2]:_0x556331;
_0x458ae1='number'!==typeof _0x458ae1?_0x10514b[0x3]:_0x458ae1;
_0x10573b='number'!==typeof _0x10573b?_0x10514b[0x4]:_0x10573b;
_0x42554b='number'!==typeof _0x42554b?_0x10514b[0x5]:_0x42554b;
if('number'===typeof _0x28b1ae)this['_orientation']=[_0x28b1ae,_0x4c9750,_0x556331,_0x458ae1,_0x10573b,_0x42554b],'undefined'!==typeof this['ctx']['listener']['forwardX']?(this['ctx']['listener']['forwardX']['setTargetAtTime'](_0x28b1ae,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardY']['setTargetAtTime'](_0x4c9750,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['forwardZ']['setTargetAtTime'](_0x556331,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upX']['setTargetAtTime'](_0x458ae1,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upY']['setTargetAtTime'](_0x10573b,Howler['ctx']['currentTime'],0.1),this['ctx']['listener']['upZ']['setTargetAtTime'](_0x42554b,Howler['ctx']['currentTime'],0.1)):this['ctx']['listener']['setOrientation'](_0x28b1ae,_0x4c9750,_0x556331,_0x458ae1,_0x10573b,_0x42554b);
else return _0x10514b;
return this;

};
var _0x17ee17=Howl['prototype']['init'];
Howl['prototype']['init']=function(_0x246bc6){
this['_orientation']=_0x246bc6['orientation']||[0x1,0x0,0x0];
this['_stereo']=_0x246bc6['stereo']||null;
this['_pos']=_0x246bc6['pos']||null;
this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x246bc6['coneInnerAngle']?_0x246bc6['coneInnerAngle']:0x168,'coneOuterAngle':'undefined'!==typeof _0x246bc6['coneOuterAngle']?_0x246bc6['coneOuterAngle']:0x168,'coneOuterGain':'undefined'!==typeof _0x246bc6['coneOuterGain']?_0x246bc6['coneOuterGain']:0x0,'distanceModel':'undefined'!==typeof _0x246bc6['distanceModel']?_0x246bc6['distanceModel']:'inverse','maxDistance':'undefined'!==typeof _0x246bc6['maxDistance']?_0x246bc6['maxDistance']:0x2710,'panningModel':'undefined'!==typeof _0x246bc6['panningModel']?_0x246bc6['panningModel']:'HRTF','refDistance':'undefined'!==typeof _0x246bc6['refDistance']?_0x246bc6['refDistance']:0x1,'rolloffFactor':'undefined'!==typeof _0x246bc6['rolloffFactor']?_0x246bc6['rolloffFactor']:0x1
};
this['_onstereo']=_0x246bc6['onstereo']?[{
'fn':_0x246bc6['onstereo']
}]:[];
this['_onpos']=_0x246bc6['onpos']?[{
'fn':_0x246bc6['onpos']
}]:[];
this['_onorientation']=_0x246bc6['onorientation']?[{
'fn':_0x246bc6['onorientation']
}]:[];
return _0x17ee17['call'](this,_0x246bc6);

};
Howl['prototype']['stereo']=function(_0x2d943a,_0x4efc92){
var _0x23e56d=this;
if(!_0x23e56d['_webAudio'])return _0x23e56d;
if('loaded'!==_0x23e56d['_state'])return _0x23e56d['_queue']['push']({
'event':'stereo','action':function(){
_0x23e56d['stereo'](_0x2d943a,_0x4efc92);

}
}),_0x23e56d;
var _0x218d90='undefined'===typeof Howler['ctx']['createStereoPanner']?'spatial':'stereo';
if('undefined'===typeof _0x4efc92)if('number'===typeof _0x2d943a)_0x23e56d['_stereo']=_0x2d943a,_0x23e56d['_pos']=[_0x2d943a,0x0,0x0];
else return _0x23e56d['_stereo'];
for(var _0x193085=_0x23e56d['_getSoundIds'](_0x4efc92),_0x5a19ec=0x0;
_0x5a19ec<_0x193085['length'];
_0x5a19ec++){
var _0x2a1439=_0x23e56d['_soundById'](_0x193085[_0x5a19ec]);
if(_0x2a1439)if('number'===typeof _0x2d943a)_0x2a1439['_stereo']=_0x2d943a,_0x2a1439['_pos']=[_0x2d943a,0x0,0x0],_0x2a1439['_node']&&(_0x2a1439['_pannerAttr']['panningModel']='equalpower',(!_0x2a1439['_panner']||!_0x2a1439['_panner']['pan'])&&_0x52e95b(_0x2a1439,_0x218d90),'spatial'===_0x218d90?'undefined'!==typeof _0x2a1439['_panner']['positionX']?(_0x2a1439['_panner']['positionX']['setValueAtTime'](_0x2d943a,Howler['ctx']['currentTime']),_0x2a1439['_panner']['positionY']['setValueAtTime'](0x0,Howler['ctx']['currentTime']),_0x2a1439['_panner']['positionZ']['setValueAtTime'](0x0,Howler['ctx']['currentTime'])):_0x2a1439['_panner']['setPosition'](_0x2d943a,0x0,0x0):_0x2a1439['_panner']['pan']['setValueAtTime'](_0x2d943a,Howler['ctx']['currentTime'])),_0x23e56d['_emit']('stereo',_0x2a1439['_id']);
else return _0x2a1439['_stereo'];

}return _0x23e56d;

};
Howl['prototype']['pos']=function(_0x50dc16,_0xa03482,_0x3854ee,_0x35d4fb){
var _0x94be11=this;
if(!_0x94be11['_webAudio'])return _0x94be11;
if('loaded'!==_0x94be11['_state'])return _0x94be11['_queue']['push']({
'event':'pos','action':function(){
_0x94be11['pos'](_0x50dc16,_0xa03482,_0x3854ee,_0x35d4fb);

}
}),_0x94be11;
_0xa03482='number'!==typeof _0xa03482?0x0:_0xa03482;
_0x3854ee='number'!==typeof _0x3854ee?-0.5:_0x3854ee;
if('undefined'===typeof _0x35d4fb)if('number'===typeof _0x50dc16)_0x94be11['_pos']=[_0x50dc16,_0xa03482,_0x3854ee];
else return _0x94be11['_pos'];
for(var _0xf81746=_0x94be11['_getSoundIds'](_0x35d4fb),_0x1dddc5=0x0;
_0x1dddc5<_0xf81746['length'];
_0x1dddc5++){
var _0x5d6abd=_0x94be11['_soundById'](_0xf81746[_0x1dddc5]);
if(_0x5d6abd)if('number'===typeof _0x50dc16)_0x5d6abd['_pos']=[_0x50dc16,_0xa03482,_0x3854ee],_0x5d6abd['_node']&&((!_0x5d6abd['_panner']||_0x5d6abd['_panner']['pan'])&&_0x52e95b(_0x5d6abd,'spatial'),'undefined'!==typeof _0x5d6abd['_panner']['positionX']?(_0x5d6abd['_panner']['positionX']['setValueAtTime'](_0x50dc16,Howler['ctx']['currentTime']),_0x5d6abd['_panner']['positionY']['setValueAtTime'](_0xa03482,Howler['ctx']['currentTime']),_0x5d6abd['_panner']['positionZ']['setValueAtTime'](_0x3854ee,Howler['ctx']['currentTime'])):_0x5d6abd['_panner']['setPosition'](_0x50dc16,_0xa03482,_0x3854ee)),_0x94be11['_emit']('pos',_0x5d6abd['_id']);
else return _0x5d6abd['_pos'];

}return _0x94be11;

};
Howl['prototype']['orientation']=function(_0x2ef0e2,_0x97a60f,_0x2e6120,_0x5697d4){
var _0x482665=this;
if(!_0x482665['_webAudio'])return _0x482665;
if('loaded'!==_0x482665['_state'])return _0x482665['_queue']['push']({
'event':'orientation','action':function(){
_0x482665['orientation'](_0x2ef0e2,_0x97a60f,_0x2e6120,_0x5697d4);

}
}),_0x482665;
_0x97a60f='number'!==typeof _0x97a60f?_0x482665['_orientation'][0x1]:_0x97a60f;
_0x2e6120='number'!==typeof _0x2e6120?_0x482665['_orientation'][0x2]:_0x2e6120;
if('undefined'===typeof _0x5697d4)if('number'===typeof _0x2ef0e2)_0x482665['_orientation']=[_0x2ef0e2,_0x97a60f,_0x2e6120];
else return _0x482665['_orientation'];
for(var _0x3f2504=_0x482665['_getSoundIds'](_0x5697d4),_0x43a4ef=0x0;
_0x43a4ef<_0x3f2504['length'];
_0x43a4ef++){
var _0x51b62f=_0x482665['_soundById'](_0x3f2504[_0x43a4ef]);
if(_0x51b62f)if('number'===typeof _0x2ef0e2)_0x51b62f['_orientation']=[_0x2ef0e2,_0x97a60f,_0x2e6120],_0x51b62f['_node']&&(_0x51b62f['_panner']||(_0x51b62f['_pos']||(_0x51b62f['_pos']=_0x482665['_pos']||[0x0,0x0,-0.5]),_0x52e95b(_0x51b62f,'spatial')),'undefined'!==typeof _0x51b62f['_panner']['orientationX']?(_0x51b62f['_panner']['orientationX']['setValueAtTime'](_0x2ef0e2,Howler['ctx']['currentTime']),_0x51b62f['_panner']['orientationY']['setValueAtTime'](_0x97a60f,Howler['ctx']['currentTime']),_0x51b62f['_panner']['orientationZ']['setValueAtTime'](_0x2e6120,Howler['ctx']['currentTime'])):_0x51b62f['_panner']['setOrientation'](_0x2ef0e2,_0x97a60f,_0x2e6120)),_0x482665['_emit']('orientation',_0x51b62f['_id']);
else return _0x51b62f['_orientation'];

}return _0x482665;

};
Howl['prototype']['pannerAttr']=function(){
var _0x30c917=arguments,_0x4a0b02,_0x25e6b2;
if(!this['_webAudio'])return this;
if(0x0===_0x30c917['length'])return this['_pannerAttr'];
if(0x1===_0x30c917['length'])if('object'===typeof _0x30c917[0x0])_0x4a0b02=_0x30c917[0x0],'undefined'===typeof _0x25e6b2&&(_0x4a0b02['pannerAttr']||(_0x4a0b02['pannerAttr']={
'coneInnerAngle':_0x4a0b02['coneInnerAngle'],'coneOuterAngle':_0x4a0b02['coneOuterAngle'],'coneOuterGain':_0x4a0b02['coneOuterGain'],'distanceModel':_0x4a0b02['distanceModel'],'maxDistance':_0x4a0b02['maxDistance'],'refDistance':_0x4a0b02['refDistance'],'rolloffFactor':_0x4a0b02['rolloffFactor'],'panningModel':_0x4a0b02['panningModel']
}),this['_pannerAttr']={
'coneInnerAngle':'undefined'!==typeof _0x4a0b02['pannerAttr']['coneInnerAngle']?_0x4a0b02['pannerAttr']['coneInnerAngle']:this['_coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4a0b02['pannerAttr']['coneOuterAngle']?_0x4a0b02['pannerAttr']['coneOuterAngle']:this['_coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4a0b02['pannerAttr']['coneOuterGain']?_0x4a0b02['pannerAttr']['coneOuterGain']:this['_coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4a0b02['pannerAttr']['distanceModel']?_0x4a0b02['pannerAttr']['distanceModel']:this['_distanceModel'],'maxDistance':'undefined'!==typeof _0x4a0b02['pannerAttr']['maxDistance']?_0x4a0b02['pannerAttr']['maxDistance']:this['_maxDistance'],'refDistance':'undefined'!==typeof _0x4a0b02['pannerAttr']['refDistance']?_0x4a0b02['pannerAttr']['refDistance']:this['_refDistance'],'rolloffFactor':'undefined'!==typeof _0x4a0b02['pannerAttr']['rolloffFactor']?_0x4a0b02['pannerAttr']['rolloffFactor']:this['_rolloffFactor'],'panningModel':'undefined'!==typeof _0x4a0b02['pannerAttr']['panningModel']?_0x4a0b02['pannerAttr']['panningModel']:this['_panningModel']
});
else return(_0x30c917=this['_soundById'](parseInt(_0x30c917[0x0],0xa)))?_0x30c917['_pannerAttr']:this['_pannerAttr'];
else 0x2===_0x30c917['length']&&(_0x4a0b02=_0x30c917[0x0],_0x25e6b2=parseInt(_0x30c917[0x1],0xa));
_0x25e6b2=this['_getSoundIds'](_0x25e6b2);
for(var _0x11b54d=0x0;
_0x11b54d<_0x25e6b2['length'];
_0x11b54d++)if(_0x30c917=this['_soundById'](_0x25e6b2[_0x11b54d])){
var _0x2d299a=_0x30c917['_pannerAttr'],_0x2d299a={
'coneInnerAngle':'undefined'!==typeof _0x4a0b02['coneInnerAngle']?_0x4a0b02['coneInnerAngle']:_0x2d299a['coneInnerAngle'],'coneOuterAngle':'undefined'!==typeof _0x4a0b02['coneOuterAngle']?_0x4a0b02['coneOuterAngle']:_0x2d299a['coneOuterAngle'],'coneOuterGain':'undefined'!==typeof _0x4a0b02['coneOuterGain']?_0x4a0b02['coneOuterGain']:_0x2d299a['coneOuterGain'],'distanceModel':'undefined'!==typeof _0x4a0b02['distanceModel']?_0x4a0b02['distanceModel']:_0x2d299a['distanceModel'],'maxDistance':'undefined'!==typeof _0x4a0b02['maxDistance']?_0x4a0b02['maxDistance']:_0x2d299a['maxDistance'],'refDistance':'undefined'!==typeof _0x4a0b02['refDistance']?_0x4a0b02['refDistance']:_0x2d299a['refDistance'],'rolloffFactor':'undefined'!==typeof _0x4a0b02['rolloffFactor']?_0x4a0b02['rolloffFactor']:_0x2d299a['rolloffFactor'],'panningModel':'undefined'!==typeof _0x4a0b02['panningModel']?_0x4a0b02['panningModel']:_0x2d299a['panningModel']
},_0x4682a2=_0x30c917['_panner'];
_0x4682a2?(_0x4682a2['coneInnerAngle']=_0x2d299a['coneInnerAngle'],_0x4682a2['coneOuterAngle']=_0x2d299a['coneOuterAngle'],_0x4682a2['coneOuterGain']=_0x2d299a['coneOuterGain'],_0x4682a2['distanceModel']=_0x2d299a['distanceModel'],_0x4682a2['maxDistance']=_0x2d299a['maxDistance'],_0x4682a2['refDistance']=_0x2d299a['refDistance'],_0x4682a2['rolloffFactor']=_0x2d299a['rolloffFactor'],_0x4682a2['panningModel']=_0x2d299a['panningModel']):(_0x30c917['_pos']||(_0x30c917['_pos']=this['_pos']||[0x0,0x0,-0.5]),_0x52e95b(_0x30c917,'spatial'));

}return this;

};
var _0xdae0f=Sound['prototype']['init'];
Sound['prototype']['init']=function(){
var _0x25f651=this['_parent'];
this['_orientation']=_0x25f651['_orientation'];
this['_stereo']=_0x25f651['_stereo'];
this['_pos']=_0x25f651['_pos'];
this['_pannerAttr']=_0x25f651['_pannerAttr'];
_0xdae0f['call'](this);
this['_stereo']?_0x25f651['stereo'](this['_stereo']):this['_pos']&&_0x25f651['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']);

};
var _0x2092b7=Sound['prototype']['reset'];
Sound['prototype']['reset']=function(){
var _0x43e8c8=this['_parent'];
this['_orientation']=_0x43e8c8['_orientation'];
this['_stereo']=_0x43e8c8['_stereo'];
this['_pos']=_0x43e8c8['_pos'];
this['_pannerAttr']=_0x43e8c8['_pannerAttr'];
this['_stereo']?_0x43e8c8['stereo'](this['_stereo']):this['_pos']?_0x43e8c8['pos'](this['_pos'][0x0],this['_pos'][0x1],this['_pos'][0x2],this['_id']):this['_panner']&&(this['_panner']['disconnect'](0x0),this['_panner']=void 0x0,_0x43e8c8['_refreshBuffer'](this));
return _0x2092b7['call'](this);

};
var _0x52e95b=function(_0x4918fc,_0x2b6122){
'spatial'===(_0x2b6122||'spatial')?(_0x4918fc['_panner']=Howler['ctx']['createPanner'](),_0x4918fc['_panner']['coneInnerAngle']=_0x4918fc['_pannerAttr']['coneInnerAngle'],_0x4918fc['_panner']['coneOuterAngle']=_0x4918fc['_pannerAttr']['coneOuterAngle'],_0x4918fc['_panner']['coneOuterGain']=_0x4918fc['_pannerAttr']['coneOuterGain'],_0x4918fc['_panner']['distanceModel']=_0x4918fc['_pannerAttr']['distanceModel'],_0x4918fc['_panner']['maxDistance']=_0x4918fc['_pannerAttr']['maxDistance'],_0x4918fc['_panner']['refDistance']=_0x4918fc['_pannerAttr']['refDistance'],_0x4918fc['_panner']['rolloffFactor']=_0x4918fc['_pannerAttr']['rolloffFactor'],_0x4918fc['_panner']['panningModel']=_0x4918fc['_pannerAttr']['panningModel'],'undefined'!==typeof _0x4918fc['_panner']['positionX']?(_0x4918fc['_panner']['positionX']['setValueAtTime'](_0x4918fc['_pos'][0x0],Howler['ctx']['currentTime']),_0x4918fc['_panner']['positionY']['setValueAtTime'](_0x4918fc['_pos'][0x1],Howler['ctx']['currentTime']),_0x4918fc['_panner']['positionZ']['setValueAtTime'](_0x4918fc['_pos'][0x2],Howler['ctx']['currentTime'])):_0x4918fc['_panner']['setPosition'](_0x4918fc['_pos'][0x0],_0x4918fc['_pos'][0x1],_0x4918fc['_pos'][0x2]),'undefined'!==typeof _0x4918fc['_panner']['orientationX']?(_0x4918fc['_panner']['orientationX']['setValueAtTime'](_0x4918fc['_orientation'][0x0],Howler['ctx']['currentTime']),_0x4918fc['_panner']['orientationY']['setValueAtTime'](_0x4918fc['_orientation'][0x1],Howler['ctx']['currentTime']),_0x4918fc['_panner']['orientationZ']['setValueAtTime'](_0x4918fc['_orientation'][0x2],Howler['ctx']['currentTime'])):_0x4918fc['_panner']['setOrientation'](_0x4918fc['_orientation'][0x0],_0x4918fc['_orientation'][0x1],_0x4918fc['_orientation'][0x2])):(_0x4918fc['_panner']=Howler['ctx']['createStereoPanner'](),_0x4918fc['_panner']['pan']['setValueAtTime'](_0x4918fc['_stereo'],Howler['ctx']['currentTime']));
_0x4918fc['_panner']['connect'](_0x4918fc['_node']);
_0x4918fc['_paused']||_0x4918fc['_parent']['pause'](_0x4918fc['_id'],!0x0)['play'](_0x4918fc['_id'],!0x0);

};

}());
!function(_0x20a395,_0x1c4d6e){
'object'==typeof exports&&'undefined'!=typeof module?_0x1c4d6e():'function'==typeof define&&define['amd']?define(_0x1c4d6e):_0x1c4d6e();

}(0x0,function(){
function _0x100ca0(_0x327c61){
var _0x4f8bd7=this['constructor'];
return this['then'](function(_0x264f84){
return _0x4f8bd7['resolve'](_0x327c61())['then'](function(){
return _0x264f84;

});

},function(_0x331857){
return _0x4f8bd7['resolve'](_0x327c61())['then'](function(){
return _0x4f8bd7['reject'](_0x331857);

});

});

}function _0x5e66ea(){

}function _0x4bb364(_0x5bcd9b){
if(!(this instanceof _0x4bb364))throw new TypeError('Promises\x20must\x20be\x20constructed\x20via\x20new');
if('function'!=typeof _0x5bcd9b)throw new TypeError('not\x20a\x20function');
this['_state']=0x0;
this['_handled']=!0x1;
this['_value']=void 0x0;
this['_deferreds']=[];
_0x46ed47(_0x5bcd9b,this);

}function _0x55c7db(_0x158935,_0x256a9b){
for(;
0x3===_0x158935['_state'];
)_0x158935=_0x158935['_value'];
0x0!==_0x158935['_state']?(_0x158935['_handled']=!0x0,_0x4bb364['_immediateFn'](function(){
var _0x3af425=0x1===_0x158935['_state']?_0x256a9b['onFulfilled']:_0x256a9b['onRejected'];
if(null!==_0x3af425){
var _0x39c4e7;
try{
_0x39c4e7=_0x3af425(_0x158935['_value']);

}catch(_0x5dbe24){
return void _0x426b99(_0x256a9b['promise'],_0x5dbe24);

}_0x5993f7(_0x256a9b['promise'],_0x39c4e7);

}else(0x1===_0x158935['_state']?_0x5993f7:_0x426b99)(_0x256a9b['promise'],_0x158935['_value']);

})):_0x158935['_deferreds']['push'](_0x256a9b);

}function _0x5993f7(_0x3cf624,_0x2ab552){
try{
if(_0x2ab552===_0x3cf624)throw new TypeError('A\x20promise\x20cannot\x20be\x20resolved\x20with\x20itself.');
if(_0x2ab552&&('object'==typeof _0x2ab552||'function'==typeof _0x2ab552)){
var _0xa28649=_0x2ab552['then'];
if(_0x2ab552 instanceof _0x4bb364)return _0x3cf624['_state']=0x3,_0x3cf624['_value']=_0x2ab552,void _0x15ace0(_0x3cf624);
if('function'==typeof _0xa28649)return void _0x46ed47(function(){
_0xa28649['apply'](_0x2ab552,arguments);

},_0x3cf624);

}_0x3cf624['_state']=0x1;
_0x3cf624['_value']=_0x2ab552;
_0x15ace0(_0x3cf624);

}catch(_0x5bc274){
_0x426b99(_0x3cf624,_0x5bc274);

}
}function _0x426b99(_0x2b052e,_0x11db23){
_0x2b052e['_state']=0x2;
_0x2b052e['_value']=_0x11db23;
_0x15ace0(_0x2b052e);

}function _0x15ace0(_0x47396b){
0x2===_0x47396b['_state']&&0x0===_0x47396b['_deferreds']['length']&&_0x4bb364['_immediateFn'](function(){
_0x47396b['_handled']||_0x4bb364['_unhandledRejectionFn'](_0x47396b['_value']);

});
for(var _0x22b3fb=0x0,_0x3c9908=_0x47396b['_deferreds']['length'];
_0x3c9908>_0x22b3fb;
_0x22b3fb++)_0x55c7db(_0x47396b,_0x47396b['_deferreds'][_0x22b3fb]);
_0x47396b['_deferreds']=null;

}function _0x46ed47(_0x2a847f,_0xd83a0e){
var _0x1d184c=!0x1;
try{
_0x2a847f(function(_0x2d3237){
_0x1d184c||(_0x1d184c=!0x0,_0x5993f7(_0xd83a0e,_0x2d3237));

},function(_0x3a8ba3){
_0x1d184c||(_0x1d184c=!0x0,_0x426b99(_0xd83a0e,_0x3a8ba3));

});

}catch(_0x1147b1){
_0x1d184c||(_0x1d184c=!0x0,_0x426b99(_0xd83a0e,_0x1147b1));

}
}var _0xd096fc=setTimeout;
_0x4bb364['prototype']['catch']=function(_0x53599c){
return this['then'](null,_0x53599c);

};
_0x4bb364['prototype']['then']=function(_0x4c76d9,_0x221562){
var _0x3c411f=new this['constructor'](_0x5e66ea);
return _0x55c7db(this,new function(_0x5c672c,_0x24c559,_0x18be03){
this['onFulfilled']='function'==typeof _0x5c672c?_0x5c672c:null;
this['onRejected']='function'==typeof _0x24c559?_0x24c559:null;
this['promise']=_0x18be03;

}(_0x4c76d9,_0x221562,_0x3c411f)),_0x3c411f;

};
_0x4bb364['prototype']['finally']=_0x100ca0;
_0x4bb364['all']=function(_0x37ac9f){
return new _0x4bb364(function(_0x181614,_0x25e7dc){
function _0x4be5ab(_0x2803fe,_0x36afe6){
try{
if(_0x36afe6&&('object'==typeof _0x36afe6||'function'==typeof _0x36afe6)){
var _0x333194=_0x36afe6['then'];
if('function'==typeof _0x333194)return void _0x333194['call'](_0x36afe6,function(_0x15cd42){
_0x4be5ab(_0x2803fe,_0x15cd42);

},_0x25e7dc);

}_0x44bd18[_0x2803fe]=_0x36afe6;
0x0==--_0x3d7c95&&_0x181614(_0x44bd18);

}catch(_0x50f590){
_0x25e7dc(_0x50f590);

}
}if(!_0x37ac9f||'undefined'==typeof _0x37ac9f['length'])throw new TypeError('Promise.all\x20accepts\x20an\x20array');
var _0x44bd18=Array['prototype']['slice']['call'](_0x37ac9f);
if(0x0===_0x44bd18['length'])return _0x181614([]);
for(var _0x3d7c95=_0x44bd18['length'],_0x14b39e=0x0;
_0x44bd18['length']>_0x14b39e;
_0x14b39e++)_0x4be5ab(_0x14b39e,_0x44bd18[_0x14b39e]);

});

};
_0x4bb364['resolve']=function(_0x2dfa37){
return _0x2dfa37&&'object'==typeof _0x2dfa37&&_0x2dfa37['constructor']===_0x4bb364?_0x2dfa37:new _0x4bb364(function(_0x4cd747){
_0x4cd747(_0x2dfa37);

});

};
_0x4bb364['reject']=function(_0x19c83c){
return new _0x4bb364(function(_0x39d7cc,_0x226f54){
_0x226f54(_0x19c83c);

});

};
_0x4bb364['race']=function(_0x453311){
return new _0x4bb364(function(_0x5dcb1d,_0x4bdf23){
for(var _0xa1abee=0x0,_0x5501ea=_0x453311['length'];
_0x5501ea>_0xa1abee;
_0xa1abee++)_0x453311[_0xa1abee]['then'](_0x5dcb1d,_0x4bdf23);

});

};
_0x4bb364['_immediateFn']='function'==typeof setImmediate&&function(_0x279a18){
setImmediate(_0x279a18);

}||function(_0x92830f){
_0xd096fc(_0x92830f,0x0);

};
_0x4bb364['_unhandledRejectionFn']=function(_0x3a6420){
void 0x0!==console&&console&&console['warn']('Possible\x20Unhandled\x20Promise\x20Rejection:',_0x3a6420);

};
var _0x142358=function(){
if('undefined'!=typeof self)return self;
if('undefined'!=typeof window)return window;
if('undefined'!=typeof global)return global;
throw Error('unable\x20to\x20locate\x20global\x20object');

}();
'Promise'in _0x142358?_0x142358['Promise']['prototype']['finally']||(_0x142358['Promise']['prototype']['finally']=_0x100ca0):_0x142358['Promise']=_0x4bb364;

});
(function(){
function _0x328cbd(_0x2a4cd8,_0x26d323){
document['addEventListener']?_0x2a4cd8['addEventListener']('scroll',_0x26d323,!0x1):_0x2a4cd8['attachEvent']('scroll',_0x26d323);

}function _0x57b57a(_0x2bdfae){
this['a']=document['createElement']('div');
this['a']['setAttribute']('aria-hidden','true');
this['a']['appendChild'](document['createTextNode'](_0x2bdfae));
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

}function _0x3d2ffc(_0x12774f,_0xe46ac8){
_0x12774f['a']['style']['cssText']='max-width:none;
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
font:'+_0xe46ac8+';
';

}function _0x208b3d(_0x4b2914){
var _0x5854f7=_0x4b2914['a']['offsetWidth'],_0x2e5820=_0x5854f7+0x64;
_0x4b2914['f']['style']['width']=_0x2e5820+'px';
_0x4b2914['c']['scrollLeft']=_0x2e5820;
_0x4b2914['b']['scrollLeft']=_0x4b2914['b']['scrollWidth']+0x64;
return _0x4b2914['g']!==_0x5854f7?(_0x4b2914['g']=_0x5854f7,!0x0):!0x1;

}function _0x277978(_0x2d6cb2,_0x59f118){
function _0x19a846(){
var _0x42af6c=_0x496401;
_0x208b3d(_0x42af6c)&&_0x42af6c['a']['parentNode']&&_0x59f118(_0x42af6c['g']);

}var _0x496401=_0x2d6cb2;
_0x328cbd(_0x2d6cb2['b'],_0x19a846);
_0x328cbd(_0x2d6cb2['c'],_0x19a846);
_0x208b3d(_0x2d6cb2);

}function _0x39b6a9(_0x115664,_0x5a22a8){
var _0x165ad6=_0x5a22a8||{

};
this['family']=_0x115664;
this['style']=_0x165ad6['style']||'normal';
this['weight']=_0x165ad6['weight']||'normal';
this['stretch']=_0x165ad6['stretch']||'normal';

}function _0x2582f1(){
null===_0x10f21e&&(_0x10f21e=!!document['fonts']);
return _0x10f21e;

}function _0x354a4d(){
if(null===_0x33edb0){
var _0x10d5e8=document['createElement']('div');
try{
_0x10d5e8['style']['font']='condensed\x20100px\x20sans-serif';

}catch(_0x16ca7c){

}_0x33edb0=''!==_0x10d5e8['style']['font'];

}return _0x33edb0;

}function _0x14c4c1(_0x442321,_0x3a93e8){
return[_0x442321['style'],_0x442321['weight'],_0x354a4d()?_0x442321['stretch']:'','100px',_0x3a93e8]['join']('\x20');

}var _0x665a5a=null,_0x443a67=null,_0x33edb0=null,_0x10f21e=null;
_0x39b6a9['prototype']['load']=function(_0x2f6e61,_0x2ccffb){
var _0x257194=this,_0xe1b086=_0x2f6e61||'BESbswy',_0x4cfdd5=0x0,_0x533ceb=_0x2ccffb||0xbb8,_0x62ca54=new Date()['getTime']();
return new Promise(function(_0x1137b0,_0x5d660b){
var _0x8d8ef6;
if(_0x8d8ef6=_0x2582f1())null===_0x443a67&&(_0x2582f1()&&/Apple/['test'](window['navigator']['vendor'])?(_0x8d8ef6=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x443a67=!!_0x8d8ef6&&0x25b>parseInt(_0x8d8ef6[0x1],0xa)):_0x443a67=!0x1),_0x8d8ef6=!_0x443a67;
if(_0x8d8ef6){
_0x8d8ef6=new Promise(function(_0x4186a9,_0x8bfc7d){
function _0x367ba5(){
new Date()['getTime']()-_0x62ca54>=_0x533ceb?_0x8bfc7d(Error(''+_0x533ceb+'ms\x20timeout\x20exceeded')):document['fonts']['load'](_0x14c4c1(_0x257194,'\x22'+_0x257194['family']+'\x22'),_0xe1b086)['then'](function(_0x4f2393){
0x1<=_0x4f2393['length']?_0x4186a9():setTimeout(_0x367ba5,0x19);

},_0x8bfc7d);

}_0x367ba5();

});
var _0x3a78d0=new Promise(function(_0x11845c,_0x51d386){
_0x4cfdd5=setTimeout(function(){
_0x51d386(Error(''+_0x533ceb+'ms\x20timeout\x20exceeded'));

},_0x533ceb);

});
Promise['race']([_0x3a78d0,_0x8d8ef6])['then'](function(){
clearTimeout(_0x4cfdd5);
_0x1137b0(_0x257194);

},_0x5d660b);

}else{
var _0x164504=function(){
function _0x1fbcf2(){
var _0x130142;
if(_0x130142=-0x1!=_0x213dd4&&-0x1!=_0x1aa820||-0x1!=_0x213dd4&&-0x1!=_0xd73ec8||-0x1!=_0x1aa820&&-0x1!=_0xd73ec8)(_0x130142=_0x213dd4!=_0x1aa820&&_0x213dd4!=_0xd73ec8&&_0x1aa820!=_0xd73ec8)||(null===_0x665a5a&&(_0x130142=/AppleWebKit\/([0-9]+)(?:\.([0-9]+))/['exec'](window['navigator']['userAgent']),_0x665a5a=!!_0x130142&&(0x218>parseInt(_0x130142[0x1],0xa)||0x218===parseInt(_0x130142[0x1],0xa)&&0xb>=parseInt(_0x130142[0x2],0xa))),_0x130142=_0x665a5a&&(_0x213dd4==_0x2907a2&&_0x1aa820==_0x2907a2&&_0xd73ec8==_0x2907a2||_0x213dd4==_0x4e19a0&&_0x1aa820==_0x4e19a0&&_0xd73ec8==_0x4e19a0||_0x213dd4==_0x590d51&&_0x1aa820==_0x590d51&&_0xd73ec8==_0x590d51)),_0x130142=!_0x130142;
_0x130142&&(_0x5edbcc['parentNode']&&_0x5edbcc['parentNode']['removeChild'](_0x5edbcc),clearTimeout(_0x4cfdd5),_0x1137b0(_0x257194));

}function _0x3a8d6c(){
if(new Date()['getTime']()-_0x62ca54>=_0x533ceb)_0x5edbcc['parentNode']&&_0x5edbcc['parentNode']['removeChild'](_0x5edbcc),_0x5d660b(Error(''+_0x533ceb+'ms\x20timeout\x20exceeded'));
else{
var _0xc7adc4=document['hidden'];
if(!0x0===_0xc7adc4||void 0x0===_0xc7adc4)_0x213dd4=_0xc29d67['a']['offsetWidth'],_0x1aa820=_0x246898['a']['offsetWidth'],_0xd73ec8=_0xe706e6['a']['offsetWidth'],_0x1fbcf2();
_0x4cfdd5=setTimeout(_0x3a8d6c,0x32);

}
}var _0xc29d67=new _0x57b57a(_0xe1b086),_0x246898=new _0x57b57a(_0xe1b086),_0xe706e6=new _0x57b57a(_0xe1b086),_0x213dd4=-0x1,_0x1aa820=-0x1,_0xd73ec8=-0x1,_0x2907a2=-0x1,_0x4e19a0=-0x1,_0x590d51=-0x1,_0x5edbcc=document['createElement']('div');
_0x5edbcc['dir']='ltr';
_0x3d2ffc(_0xc29d67,_0x14c4c1(_0x257194,'sans-serif'));
_0x3d2ffc(_0x246898,_0x14c4c1(_0x257194,'serif'));
_0x3d2ffc(_0xe706e6,_0x14c4c1(_0x257194,'monospace'));
_0x5edbcc['appendChild'](_0xc29d67['a']);
_0x5edbcc['appendChild'](_0x246898['a']);
_0x5edbcc['appendChild'](_0xe706e6['a']);
document['body']['appendChild'](_0x5edbcc);
_0x2907a2=_0xc29d67['a']['offsetWidth'];
_0x4e19a0=_0x246898['a']['offsetWidth'];
_0x590d51=_0xe706e6['a']['offsetWidth'];
_0x3a8d6c();
_0x277978(_0xc29d67,function(_0x339018){
_0x213dd4=_0x339018;
_0x1fbcf2();

});
_0x3d2ffc(_0xc29d67,_0x14c4c1(_0x257194,'\x22'+_0x257194['family']+'\x22,sans-serif'));
_0x277978(_0x246898,function(_0x52ecd9){
_0x1aa820=_0x52ecd9;
_0x1fbcf2();

});
_0x3d2ffc(_0x246898,_0x14c4c1(_0x257194,'\x22'+_0x257194['family']+'\x22,serif'));
_0x277978(_0xe706e6,function(_0x27b245){
_0xd73ec8=_0x27b245;
_0x1fbcf2();

});
_0x3d2ffc(_0xe706e6,_0x14c4c1(_0x257194,'\x22'+_0x257194['family']+'\x22,monospace'));

};
document['body']?_0x164504():document['addEventListener']?document['addEventListener']('DOMContentLoaded',function _0x3e4769(){
document['removeEventListener']('DOMContentLoaded',_0x3e4769);
_0x164504();

}):document['attachEvent']('onreadystatechange',function _0x122f42(){
if('interactive'==document['readyState']||'complete'==document['readyState'])document['detachEvent']('onreadystatechange',_0x122f42),_0x164504();

});

}
});

};
'object'===typeof module?module['exports']=_0x39b6a9:(window['FontFaceObserver']=_0x39b6a9,window['FontFaceObserver']['prototype']['load']=_0x39b6a9['prototype']['load']);

}());
(function(_0x319805){
Number['prototype']['map']=function(_0x11f438,_0x2fe3ea,_0x5e368d,_0x19e275){
return _0x5e368d+(_0x19e275-_0x5e368d)*((this-_0x11f438)/(_0x2fe3ea-_0x11f438));

};
Number['prototype']['limit']=function(_0xed05f3,_0x3fb47e){
return Math['min'](_0x3fb47e,Math['max'](_0xed05f3,this));

};
Number['prototype']['round']=function(_0x24c4ea){
_0x24c4ea=Math['pow'](0xa,_0x24c4ea||0x0);
return Math['round'](this*_0x24c4ea)/_0x24c4ea;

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
Array['prototype']['erase']=function(_0x556bd9){
for(var _0x459fbe=this['length'];
_0x459fbe--;
)this[_0x459fbe]===_0x556bd9&&this['splice'](_0x459fbe,0x1);
return this;

};
Array['prototype']['random']=function(){
return this[Math['floor'](Math['random']()*this['length'])];

};
Function['prototype']['bind']=Function['prototype']['bind']||function(_0x1d382b){
if('function'!==typeof this)throw new TypeError('Function.prototype.bind\x20-\x20what\x20is\x20trying\x20to\x20be\x20bound\x20is\x20not\x20callable');
var _0x151584=Array['prototype']['slice']['call'](arguments,0x1),_0x3c5e4c=this,_0x28896f=function(){

},_0x30033c=function(){
return _0x3c5e4c['apply'](this instanceof _0x28896f&&_0x1d382b?this:_0x1d382b,_0x151584['concat'](Array['prototype']['slice']['call'](arguments)));

};
_0x28896f['prototype']=this['prototype'];
_0x30033c['prototype']=new _0x28896f();
return _0x30033c;

};
_0x319805['ig']={
'game':null,'debug':null,'version':'1.23','global':_0x319805,'modules':{

},'resources':[],'ready':!0x1,'baked':!0x1,'nocache':'','ua':{

},'prefix':_0x319805['ImpactPrefix']||'','lib':'lib/','_current':null,'_loadQueue':[],'_waitForOnload':0x0,'$':function(_0x374df3){
return'#'==_0x374df3['charAt'](0x0)?document['getElementById'](_0x374df3['substr'](0x1)):document['getElementsByTagName'](_0x374df3);

},'$new':function(_0x10b227){
return document['createElement'](_0x10b227);

},'copy':function(_0x2f3896){
if(!_0x2f3896||'object'!=typeof _0x2f3896||_0x2f3896 instanceof HTMLElement||_0x2f3896 instanceof ig['Class'])return _0x2f3896;
if(_0x2f3896 instanceof Array)for(var _0x549467=[],_0x130bf4=0x0,_0xa8bcf3=_0x2f3896['length'];
_0x130bf4<_0xa8bcf3;
_0x130bf4++)_0x549467[_0x130bf4]=ig['copy'](_0x2f3896[_0x130bf4]);
else for(_0x130bf4 in(_0x549467={

},_0x2f3896))_0x549467[_0x130bf4]=ig['copy'](_0x2f3896[_0x130bf4]);
return _0x549467;

},'merge':function(_0x40accd,_0x551cae){
for(var _0x249586 in _0x551cae){
var _0x4d185f=_0x551cae[_0x249586];
if('object'!=typeof _0x4d185f||_0x4d185f instanceof HTMLElement||_0x4d185f instanceof ig['Class']||null===_0x4d185f)_0x40accd[_0x249586]=_0x4d185f;
else{
if(!_0x40accd[_0x249586]||'object'!=typeof _0x40accd[_0x249586])_0x40accd[_0x249586]=_0x4d185f instanceof Array?[]:{

};
ig['merge'](_0x40accd[_0x249586],_0x4d185f);

}
}return _0x40accd;

},'ksort':function(_0x423fdc){
if(!_0x423fdc||'object'!=typeof _0x423fdc)return[];
var _0x55c0e6=[],_0x3d9726=[],_0x184d0e;
for(_0x184d0e in _0x423fdc)_0x55c0e6['push'](_0x184d0e);
_0x55c0e6['sort']();
for(_0x184d0e=0x0;
_0x184d0e<_0x55c0e6['length'];
_0x184d0e++)_0x3d9726['push'](_0x423fdc[_0x55c0e6[_0x184d0e]]);
return _0x3d9726;

},'setVendorAttribute':function(_0x818317,_0x366803,_0xfba7c9){
var _0x27d301=_0x366803['charAt'](0x0)['toUpperCase']()+_0x366803['substr'](0x1);
_0x818317[_0x366803]='undefined'!==typeof _0x818317['imageSmoothingEnabled']?_0x818317['ms'+_0x27d301]=_0x818317['moz'+_0x27d301]=_0x818317['o'+_0x27d301]=_0xfba7c9:_0x818317['ms'+_0x27d301]=_0x818317['moz'+_0x27d301]=_0x818317['webkit'+_0x27d301]=_0x818317['o'+_0x27d301]=_0xfba7c9;

},'getVendorAttribute':function(_0x59b814,_0x2a786a){
var _0x37262b=_0x2a786a['charAt'](0x0)['toUpperCase']()+_0x2a786a['substr'](0x1);
return'undefined'!==typeof _0x59b814['imageSmoothingEnabled']?_0x59b814[_0x2a786a]||_0x59b814['ms'+_0x37262b]||_0x59b814['moz'+_0x37262b]||_0x59b814['o'+_0x37262b]:_0x59b814[_0x2a786a]||_0x59b814['ms'+_0x37262b]||_0x59b814['moz'+_0x37262b]||_0x59b814['webkit'+_0x37262b]||_0x59b814['o'+_0x37262b];

},'normalizeVendorAttribute':function(_0x4e356a,_0xd6f47d){
var _0x4ffe34=ig['getVendorAttribute'](_0x4e356a,_0xd6f47d);
!_0x4e356a[_0xd6f47d]&&_0x4ffe34&&(_0x4e356a[_0xd6f47d]=_0x4ffe34);

},'getImagePixels':function(_0x497d85,_0x3b3179,_0x57619e,_0x145acb,_0x392b97){
var _0x3cb977=ig['$new']('canvas');
_0x3cb977['width']=_0x497d85['width'];
_0x3cb977['height']=_0x497d85['height'];
var _0x488d47=_0x3cb977['getContext']('2d');
ig['System']['SCALE']['CRISP'](_0x3cb977,_0x488d47);
var _0x3ddd7f=ig['getVendorAttribute'](_0x488d47,'backingStorePixelRatio')||0x1;
ig['normalizeVendorAttribute'](_0x488d47,'getImageDataHD');
var _0x1658a3=_0x497d85['width']/_0x3ddd7f,_0x421201=_0x497d85['height']/_0x3ddd7f;
_0x3cb977['width']=Math['ceil'](_0x1658a3);
_0x3cb977['height']=Math['ceil'](_0x421201);
_0x488d47['drawImage'](_0x497d85,0x0,0x0,_0x1658a3,_0x421201);
return 0x1===_0x3ddd7f?_0x488d47['getImageData'](_0x3b3179,_0x57619e,_0x145acb,_0x392b97):_0x488d47['getImageDataHD'](_0x3b3179,_0x57619e,_0x145acb,_0x392b97);

},'module':function(_0x15933d){
if(ig['_current'])throw'Module\x20\x27'+ig['_current']['name']+'\x27\x20defines\x20nothing';
if(ig['modules'][_0x15933d]&&ig['modules'][_0x15933d]['body'])throw'Module\x20\x27'+_0x15933d+'\x27\x20is\x20already\x20defined';
ig['_current']={
'name':_0x15933d,'requires':[],'loaded':!0x1,'body':null
};
ig['modules'][_0x15933d]=ig['_current'];
ig['_loadQueue']['push'](ig['_current']);
return ig;

},'requires':function(){
ig['_current']['requires']=Array['prototype']['slice']['call'](arguments);
return ig;

},'defines':function(_0x296d69){
ig['_current']['body']=_0x296d69;
ig['_current']=null;
ig['_initDOMReady']();

},'addResource':function(_0x250e22){
ig['resources']['push'](_0x250e22);

},'setNocache':function(_0x618be1){
ig['nocache']=_0x618be1?'?'+Date['now']():'';

},'log':function(){

},'assert':function(){

},'show':function(){

},'mark':function(){

},'_loadScript':function(_0x10163b,_0x176e3d){
ig['modules'][_0x10163b]={
'name':_0x10163b,'requires':[],'loaded':!0x1,'body':null
};
ig['_waitForOnload']++;
var _0x50eeb0=ig['prefix']+ig['lib']+_0x10163b['replace'](/\./g,'/')+'.js'+ig['nocache'],_0x1043ad=ig['$new']('script');
_0x1043ad['type']='text/javascript';
_0x1043ad['src']=_0x50eeb0;
_0x1043ad['onload']=function(){
ig['_waitForOnload']--;
ig['_execModules']();

};
_0x1043ad['onerror']=function(){
throw'Failed\x20to\x20load\x20module\x20'+_0x10163b+'\x20at\x20'+_0x50eeb0+'\x20required\x20from\x20'+_0x176e3d;

};
ig['$']('head')[0x0]['appendChild'](_0x1043ad);

},'_execModules':function(){
for(var _0x48feb5=!0x1,_0x438151=0x0;
_0x438151<ig['_loadQueue']['length'];
_0x438151++){
for(var _0x1a3511=ig['_loadQueue'][_0x438151],_0x40ecc8=!0x0,_0x2b95fa=0x0;
_0x2b95fa<_0x1a3511['requires']['length'];
_0x2b95fa++){
var _0x57b85c=_0x1a3511['requires'][_0x2b95fa];
ig['modules'][_0x57b85c]?ig['modules'][_0x57b85c]['loaded']||(_0x40ecc8=!0x1):(_0x40ecc8=!0x1,ig['_loadScript'](_0x57b85c,_0x1a3511['name']));

}_0x40ecc8&&_0x1a3511['body']&&(ig['_loadQueue']['splice'](_0x438151,0x1),_0x1a3511['loaded']=!0x0,_0x1a3511['body'](),_0x48feb5=!0x0,_0x438151--);

}if(_0x48feb5)ig['_execModules']();
else if(!ig['baked']&&0x0==ig['_waitForOnload']&&0x0!=ig['_loadQueue']['length']){
_0x48feb5=[];
for(_0x438151=0x0;
_0x438151<ig['_loadQueue']['length'];
_0x438151++){
_0x40ecc8=[];
_0x57b85c=ig['_loadQueue'][_0x438151]['requires'];
for(_0x2b95fa=0x0;
_0x2b95fa<_0x57b85c['length'];
_0x2b95fa++)_0x1a3511=ig['modules'][_0x57b85c[_0x2b95fa]],(!_0x1a3511||!_0x1a3511['loaded'])&&_0x40ecc8['push'](_0x57b85c[_0x2b95fa]);
_0x48feb5['push'](ig['_loadQueue'][_0x438151]['name']+'\x20(requires:\x20'+_0x40ecc8['join'](',\x20')+')');

}throw'Unresolved\x20(or\x20circular?)\x20dependencies.\x20Most\x20likely\x20there\x27s\x20a\x20name/path\x20mismatch\x20for\x20one\x20of\x20the\x20listed\x20modules\x20or\x20a\x20previous\x20syntax\x20error\x20prevents\x20a\x20module\x20from\x20loading:\x0a'+_0x48feb5['join']('\x0a');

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
ig['ua']['pixelRatio']=_0x319805['devicePixelRatio']||0x1;
ig['ua']['viewport']={
'width':_0x319805['innerWidth'],'height':_0x319805['innerHeight']
};
ig['ua']['screen']={
'width':_0x319805['screen']['availWidth']*ig['ua']['pixelRatio'],'height':_0x319805['screen']['availHeight']*ig['ua']['pixelRatio']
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
ig['ua']['touchDevice']='ontouchstart'in _0x319805||_0x319805['navigator']['msMaxTouchPoints'];
ig['ua']['mobile']=ig['ua']['iOS']||ig['ua']['android']||ig['ua']['iOS6']||ig['ua']['winPhone']||ig['ua']['Kindle']||/mobile/i['test'](navigator['userAgent']);

},'_initDOMReady':function(){
ig['modules']['dom.ready']?ig['_execModules']():(ig['_boot'](),ig['modules']['dom.ready']={
'requires':[],'loaded':!0x1,'body':null
},ig['_waitForOnload']++,'complete'===document['readyState']?ig['_DOMReady']():(document['addEventListener']('DOMContentLoaded',ig['_DOMReady'],!0x1),_0x319805['addEventListener']('load',ig['_DOMReady'],!0x1)));

}
};
ig['normalizeVendorAttribute'](_0x319805,'requestAnimationFrame');
if(_0x319805['requestAnimationFrame']){
var _0x32b91b=0x1,_0x145fea={

};
_0x319805['ig']['setAnimation']=function(_0x17abaf,_0x36077a){
var _0x5a0fc4=_0x32b91b++;
_0x145fea[_0x5a0fc4]=!0x0;
var _0x1cfda5=function(){
_0x145fea[_0x5a0fc4]&&(_0x319805['requestAnimationFrame'](_0x1cfda5,_0x36077a),_0x17abaf());

};
_0x319805['requestAnimationFrame'](_0x1cfda5,_0x36077a);
return _0x5a0fc4;

};
_0x319805['ig']['clearAnimation']=function(_0x3720da){
delete _0x145fea[_0x3720da];

};

}else _0x319805['ig']['setAnimation']=function(_0x4cd5fb){
return _0x319805['setInterval'](_0x4cd5fb,0x3e8/0x3c);

},_0x319805['ig']['clearAnimation']=function(_0x557c4b){
_0x319805['clearInterval'](_0x557c4b);

};
var _0x47b81a=!0x1,_0x3f04d0=/xyz/['test'](function(){
xyz;

})?/\bparent\b/:/.*/,_0x5d5c62=0x0;
_0x319805['ig']['Class']=function(){

};
var _0x417a2c=function(_0x4e30ac){
var _0x200fa1=this['prototype'],_0x3074c6={

},_0x574632;
for(_0x574632 in _0x4e30ac)'function'==typeof _0x4e30ac[_0x574632]&&'function'==typeof _0x200fa1[_0x574632]&&_0x3f04d0['test'](_0x4e30ac[_0x574632])?(_0x3074c6[_0x574632]=_0x200fa1[_0x574632],_0x200fa1[_0x574632]=function(_0x31805a,_0x2410b1){
return function(){
var _0x5ed1eb=this['parent'];
this['parent']=_0x3074c6[_0x31805a];
var _0x450d36=_0x2410b1['apply'](this,arguments);
this['parent']=_0x5ed1eb;
return _0x450d36;

};

}(_0x574632,_0x4e30ac[_0x574632])):_0x200fa1[_0x574632]=_0x4e30ac[_0x574632];

};
_0x319805['ig']['Class']['extend']=function(_0x5e035a){
function _0x5050c4(){
if(!_0x47b81a){
if(this['staticInstantiate']){
var _0x276a37=this['staticInstantiate']['apply'](this,arguments);
if(_0x276a37)return _0x276a37;

}for(var _0x29aa04 in this)'object'==typeof this[_0x29aa04]&&(this[_0x29aa04]=ig['copy'](this[_0x29aa04]));
this['init']&&this['init']['apply'](this,arguments);

}return this;

}var _0x9f6da4=this['prototype'];
_0x47b81a=!0x0;
var _0x180763=new this();
_0x47b81a=!0x1;
for(var _0x2aadd7 in _0x5e035a)_0x180763[_0x2aadd7]='function'==typeof _0x5e035a[_0x2aadd7]&&'function'==typeof _0x9f6da4[_0x2aadd7]&&_0x3f04d0['test'](_0x5e035a[_0x2aadd7])?function(_0x52ca27,_0x18b388){
return function(){
var _0x189be9=this['parent'];
this['parent']=_0x9f6da4[_0x52ca27];
var _0x469736=_0x18b388['apply'](this,arguments);
this['parent']=_0x189be9;
return _0x469736;

};

}(_0x2aadd7,_0x5e035a[_0x2aadd7]):_0x5e035a[_0x2aadd7];
_0x5050c4['prototype']=_0x180763;
_0x5050c4['prototype']['constructor']=_0x5050c4;
_0x5050c4['extend']=_0x319805['ig']['Class']['extend'];
_0x5050c4['inject']=_0x417a2c;
_0x5050c4['classId']=_0x180763['classId']=++_0x5d5c62;
return _0x5050c4;

};
_0x319805['ImpactMixin']&&ig['merge'](ig,_0x319805['ImpactMixin']);

}(window));
ig['baked']=!0x0;
ig['module']('impact.image')['defines'](function(){
ig['Image']=ig['Class']['extend']({
'data':null,'width':0x0,'height':0x0,'loaded':!0x1,'failed':!0x1,'loadCallback':null,'path':'','staticInstantiate':function(_0x2d115e){
return ig['Image']['cache'][_0x2d115e]||null;

},'init':function(_0x61718){
this['path']=_0x61718;
this['load']();

},'load':function(_0x23b7ce){
this['loaded']?_0x23b7ce&&_0x23b7ce(this['path'],!0x0):(!this['loaded']&&ig['ready']?(this['loadCallback']=_0x23b7ce||null,this['data']=new Image(),this['data']['onload']=this['onload']['bind'](this),this['data']['onerror']=this['onerror']['bind'](this),this['data']['src']=ig['prefix']+this['path']+ig['nocache']):ig['addResource'](this),ig['Image']['cache'][this['path']]=this);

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

},'resize':function(_0x12e3d9){
var _0x11be4c=ig['getImagePixels'](this['data'],0x0,0x0,this['width'],this['height']),_0x133518=this['width']*_0x12e3d9,_0x2465e6=this['height']*_0x12e3d9,_0x2c36e9=ig['$new']('canvas');
_0x2c36e9['width']=_0x133518;
_0x2c36e9['height']=_0x2465e6;
for(var _0xd34432=_0x2c36e9['getContext']('2d'),_0x4f5da3=_0xd34432['getImageData'](0x0,0x0,_0x133518,_0x2465e6),_0x2c437f=0x0;
_0x2c437f<_0x2465e6;
_0x2c437f++)for(var _0x299898=0x0;
_0x299898<_0x133518;
_0x299898++){
var _0x5b1c80=0x4*(Math['floor'](_0x2c437f/_0x12e3d9)*this['width']+Math['floor'](_0x299898/_0x12e3d9)),_0x202969=0x4*(_0x2c437f*_0x133518+_0x299898);
_0x4f5da3['data'][_0x202969]=_0x11be4c['data'][_0x5b1c80];
_0x4f5da3['data'][_0x202969+0x1]=_0x11be4c['data'][_0x5b1c80+0x1];
_0x4f5da3['data'][_0x202969+0x2]=_0x11be4c['data'][_0x5b1c80+0x2];
_0x4f5da3['data'][_0x202969+0x3]=_0x11be4c['data'][_0x5b1c80+0x3];

}_0xd34432['putImageData'](_0x4f5da3,0x0,0x0);
this['data']=_0x2c36e9;

},'draw':function(_0x15eb16,_0x36fdec,_0x433511,_0x313546,_0x5a1444,_0x4d5f49){
if(this['loaded']){
var _0x130612=ig['system']['scale'];
_0x5a1444=(_0x5a1444?_0x5a1444:this['width'])*_0x130612;
_0x4d5f49=(_0x4d5f49?_0x4d5f49:this['height'])*_0x130612;
ig['system']['context']['drawImage'](this['data'],_0x433511?_0x433511*_0x130612:0x0,_0x313546?_0x313546*_0x130612:0x0,_0x5a1444,_0x4d5f49,ig['system']['getDrawPos'](_0x15eb16),ig['system']['getDrawPos'](_0x36fdec),_0x5a1444,_0x4d5f49);
ig['Image']['drawCount']++;

}
},'drawTile':function(_0x114143,_0x2d1648,_0x21fe46,_0x8af629,_0x468d1e,_0x19b8a5,_0x2a7e72){
_0x468d1e=_0x468d1e?_0x468d1e:_0x8af629;
if(this['loaded']&&!(_0x8af629>this['width']||_0x468d1e>this['height'])){
var _0x3e15b2=ig['system']['scale'],_0x2e944a=Math['floor'](_0x8af629*_0x3e15b2),_0x2e311c=Math['floor'](_0x468d1e*_0x3e15b2),_0x1448ce=_0x19b8a5?-0x1:0x1,_0x5c22ea=_0x2a7e72?-0x1:0x1;
if(_0x19b8a5||_0x2a7e72)ig['system']['context']['save'](),ig['system']['context']['scale'](_0x1448ce,_0x5c22ea);
ig['system']['context']['drawImage'](this['data'],Math['floor'](_0x21fe46*_0x8af629)%this['width']*_0x3e15b2,Math['floor'](_0x21fe46*_0x8af629/this['width'])*_0x468d1e*_0x3e15b2,_0x2e944a,_0x2e311c,ig['system']['getDrawPos'](_0x114143)*_0x1448ce-(_0x19b8a5?_0x2e944a:0x0),ig['system']['getDrawPos'](_0x2d1648)*_0x5c22ea-(_0x2a7e72?_0x2e311c:0x0),_0x2e944a,_0x2e311c);
(_0x19b8a5||_0x2a7e72)&&ig['system']['context']['restore']();
ig['Image']['drawCount']++;

}
}
});
ig['Image']['drawCount']=0x0;
ig['Image']['cache']={

};
ig['Image']['reloadCache']=function(){
for(var _0x3bb390 in ig['Image']['cache'])ig['Image']['cache'][_0x3bb390]['reload']();

};

});
ig['baked']=!0x0;
ig['module']('impact.font')['requires']('impact.image')['defines'](function(){
ig['Font']=ig['Image']['extend']({
'widthMap':[],'indices':[],'firstChar':0x20,'alpha':0x1,'letterSpacing':0x1,'lineSpacing':0x0,'onload':function(_0x4ccca8){
this['_loadMetrics'](this['data']);
this['parent'](_0x4ccca8);

},'widthForString':function(_0x331c06){
if(-0x1!==_0x331c06['indexOf']('\x0a')){
_0x331c06=_0x331c06['split']('\x0a');
for(var _0xbb07c4=0x0,_0x5d3c99=0x0;
_0x5d3c99<_0x331c06['length'];
_0x5d3c99++)_0xbb07c4=Math['max'](_0xbb07c4,this['_widthForLine'](_0x331c06[_0x5d3c99]));
return _0xbb07c4;

}return this['_widthForLine'](_0x331c06);

},'_widthForLine':function(_0x4cd142){
for(var _0x52954d=0x0,_0xebe18f=0x0;
_0xebe18f<_0x4cd142['length'];
_0xebe18f++)_0x52954d+=this['widthMap'][_0x4cd142['charCodeAt'](_0xebe18f)-this['firstChar']]+this['letterSpacing'];
return _0x52954d;

},'heightForString':function(_0x3ff946){
return _0x3ff946['split']('\x0a')['length']*(this['height']+this['lineSpacing']);

},'draw':function(_0x115f31,_0x5a89b1,_0x2e26b1,_0x38f70a){
'string'!=typeof _0x115f31&&(_0x115f31=_0x115f31['toString']());
if(-0x1!==_0x115f31['indexOf']('\x0a')){
_0x115f31=_0x115f31['split']('\x0a');
for(var _0x49db8f=this['height']+this['lineSpacing'],_0x2e4df7=0x0;
_0x2e4df7<_0x115f31['length'];
_0x2e4df7++)this['draw'](_0x115f31[_0x2e4df7],_0x5a89b1,_0x2e26b1+_0x2e4df7*_0x49db8f,_0x38f70a);

}else{
if(_0x38f70a==ig['Font']['ALIGN']['RIGHT']||_0x38f70a==ig['Font']['ALIGN']['CENTER'])_0x2e4df7=this['_widthForLine'](_0x115f31),_0x5a89b1-=_0x38f70a==ig['Font']['ALIGN']['CENTER']?_0x2e4df7/0x2:_0x2e4df7;
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']);
for(_0x2e4df7=0x0;
_0x2e4df7<_0x115f31['length'];
_0x2e4df7++)_0x38f70a=_0x115f31['charCodeAt'](_0x2e4df7),_0x5a89b1+=this['_drawChar'](_0x38f70a-this['firstChar'],_0x5a89b1,_0x2e26b1);
0x1!==this['alpha']&&(ig['system']['context']['globalAlpha']=0x1);
ig['Image']['drawCount']+=_0x115f31['length'];

}
},'_drawChar':function(_0x4fe35f,_0x123ed4,_0xf5ddde){
if(!this['loaded']||0x0>_0x4fe35f||_0x4fe35f>=this['indices']['length'])return 0x0;
var _0x105c2a=ig['system']['scale'],_0x5171a1=this['widthMap'][_0x4fe35f]*_0x105c2a,_0x25b9b7=(this['height']-0x2)*_0x105c2a;
ig['system']['context']['drawImage'](this['data'],this['indices'][_0x4fe35f]*_0x105c2a,0x0,_0x5171a1,_0x25b9b7,ig['system']['getDrawPos'](_0x123ed4),ig['system']['getDrawPos'](_0xf5ddde),_0x5171a1,_0x25b9b7);
return this['widthMap'][_0x4fe35f]+this['letterSpacing'];

},'_loadMetrics':function(_0x4942b7){
this['height']=_0x4942b7['height']-0x1;
this['widthMap']=[];
this['indices']=[];
for(var _0x42abc3=ig['getImagePixels'](_0x4942b7,0x0,_0x4942b7['height']-0x1,_0x4942b7['width'],0x1),_0x5c8383=0x0,_0x3c2328=0x0,_0xf55310=0x0;
_0xf55310<_0x4942b7['width'];
_0xf55310++){
var _0x2b0e94=0x4*_0xf55310+0x3;
0x7f<_0x42abc3['data'][_0x2b0e94]?_0x3c2328++:0x80>_0x42abc3['data'][_0x2b0e94]&&_0x3c2328&&(this['widthMap']['push'](_0x3c2328),this['indices']['push'](_0xf55310-_0x3c2328),_0x5c8383++,_0x3c2328=0x0);

}this['widthMap']['push'](_0x3c2328);
this['indices']['push'](_0xf55310-_0x3c2328);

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
for(var _0x3fe00d=new Audio(),_0x340ff3=0x0;
_0x340ff3<ig['Sound']['use']['length'];
_0x340ff3++){
var _0x2ffcb7=ig['Sound']['use'][_0x340ff3];
if(_0x3fe00d['canPlayType'](_0x2ffcb7['mime'])){
this['format']=_0x2ffcb7;
break;

}
}this['format']||(ig['Sound']['enabled']=!0x1);

}
},'load':function(_0x25a016,_0x2ee569,_0x354aa5){
var _0x381642=ig['prefix']+_0x25a016['replace'](/[^\.]+$/,this['format']['ext'])+ig['nocache'];
if(this['clips'][_0x25a016]){
if(_0x2ee569&&this['clips'][_0x25a016]['length']<ig['Sound']['channels'])for(_0x2ee569=this['clips'][_0x25a016]['length'];
_0x2ee569<ig['Sound']['channels'];
_0x2ee569++){
var _0x2cafeb=new Audio(_0x381642);
_0x2cafeb['load']();
this['clips'][_0x25a016]['push'](_0x2cafeb);

}return this['clips'][_0x25a016][0x0];

}var _0x2cb3a4=new Audio(_0x381642);
_0x354aa5&&(_0x2cb3a4['addEventListener']('canplaythrough',function _0x54766b(_0x3add43){
_0x2cb3a4['removeEventListener']('canplaythrough',_0x54766b,!0x1);
_0x354aa5(_0x25a016,!0x0,_0x3add43);

},!0x1),_0x2cb3a4['addEventListener']('error',function(_0x22a7e8){
_0x354aa5(_0x25a016,!0x1,_0x22a7e8);

},!0x1));
_0x2cb3a4['preload']='auto';
_0x2cb3a4['load']();
this['clips'][_0x25a016]=[_0x2cb3a4];
if(_0x2ee569)for(_0x2ee569=0x1;
_0x2ee569<ig['Sound']['channels'];
_0x2ee569++)_0x2cafeb=new Audio(_0x381642),_0x2cafeb['load'](),this['clips'][_0x25a016]['push'](_0x2cafeb);
return _0x2cb3a4;

},'get':function(_0x25962c){
_0x25962c=this['clips'][_0x25962c];
for(var _0x1b5696=0x0,_0x3f7ff4;
_0x3f7ff4=_0x25962c[_0x1b5696++];
)if(_0x3f7ff4['paused']||_0x3f7ff4['ended'])return _0x3f7ff4['ended']&&(_0x3f7ff4['currentTime']=0x0),_0x3f7ff4;
_0x25962c[0x0]['pause']();
_0x25962c[0x0]['currentTime']=0x0;
return _0x25962c[0x0];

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

},'add':function(_0x3f88aa,_0x14592b){
if(ig['Sound']['enabled']){
var _0x39200b=ig['soundManager']['load'](_0x3f88aa instanceof ig['Sound']?_0x3f88aa['path']:_0x3f88aa,!0x1);
_0x39200b['loop']=this['_loop'];
_0x39200b['volume']=this['_volume'];
_0x39200b['addEventListener']('ended',this['_endedCallbackBound'],!0x1);
this['tracks']['push'](_0x39200b);
_0x14592b&&(this['namedTracks'][_0x14592b]=_0x39200b);
this['currentTrack']||(this['currentTrack']=_0x39200b);

}
},'next':function(){
this['tracks']['length']&&(this['stop'](),this['currentIndex']=this['random']?Math['floor'](Math['random']()*this['tracks']['length']):(this['currentIndex']+0x1)%this['tracks']['length'],this['currentTrack']=this['tracks'][this['currentIndex']],this['play']());

},'pause':function(){
this['currentTrack']&&this['currentTrack']['pause']();

},'stop':function(){
this['currentTrack']&&(this['currentTrack']['pause'](),this['currentTrack']['currentTime']=0x0);

},'play':function(_0xb69a5a){
if(_0xb69a5a&&this['namedTracks'][_0xb69a5a])_0xb69a5a=this['namedTracks'][_0xb69a5a],_0xb69a5a!=this['currentTrack']&&(this['stop'](),this['currentTrack']=_0xb69a5a);
else if(!this['currentTrack'])return;
this['currentTrack']['play']();

},'getLooping':function(){
return this['_loop'];

},'setLooping':function(_0x464ca9){
this['_loop']=_0x464ca9;
for(var _0x2d622e in this['tracks'])this['tracks'][_0x2d622e]['loop']=_0x464ca9;

},'getVolume':function(){
return this['_volume'];

},'setVolume':function(_0x3f57ea){
this['_volume']=_0x3f57ea['limit'](0x0,0x1);
for(var _0x5e85ee in this['tracks'])this['tracks'][_0x5e85ee]['volume']=this['_volume'];

},'fadeOut':function(_0x3fde7c){
this['currentTrack']&&(clearInterval(this['_fadeInterval']),this['fadeTimer']=new ig['Timer'](_0x3fde7c),this['_fadeInterval']=setInterval(this['_fadeStep']['bind'](this),0x32));

},'_fadeStep':function(){
var _0x3cd788=this['fadeTimer']['delta']()['map'](-this['fadeTimer']['target'],0x0,0x1,0x0)['limit'](0x0,0x1)*this['_volume'];
0.01>=_0x3cd788?(this['stop'](),this['currentTrack']['volume']=this['_volume'],clearInterval(this['_fadeInterval'])):this['currentTrack']['volume']=_0x3cd788;

},'_endedCallback':function(){
this['_loop']?this['play']():this['next']();

}
});
ig['Sound']=ig['Class']['extend']({
'path':'','volume':0x1,'currentClip':null,'multiChannel':!0x0,'init':function(_0x34c72f,_0x83f028){
this['path']=_0x34c72f;
this['multiChannel']=!0x1!==_0x83f028;
this['load']();

},'load':function(_0x18652d){
ig['Sound']['enabled']?ig['ready']?ig['soundManager']['load'](this['path'],this['multiChannel'],_0x18652d):ig['addResource'](this):_0x18652d&&_0x18652d(this['path'],!0x0);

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
'resources':[],'gameClass':null,'status':0x0,'done':!0x1,'_unloaded':[],'_drawStatus':0x0,'_intervalId':0x0,'_loadCallbackBound':null,'init':function(_0x2f3fb4,_0x194247){
this['gameClass']=_0x2f3fb4;
this['resources']=_0x194247;
this['_loadCallbackBound']=this['_loadCallback']['bind'](this);
for(var _0x2354d5=0x0;
_0x2354d5<this['resources']['length'];
_0x2354d5++)this['_unloaded']['push'](this['resources'][_0x2354d5]['path']);

},'load':function(){
ig['system']['clear']('#000');
if(this['resources']['length']){
for(var _0xede40e=0x0;
_0xede40e<this['resources']['length'];
_0xede40e++)this['loadResource'](this['resources'][_0xede40e]);
this['_intervalId']=setInterval(this['draw']['bind'](this),0x10);

}else this['end']();

},'loadResource':function(_0x492f6f){
_0x492f6f['load'](this['_loadCallbackBound']);

},'end':function(){
this['done']||(this['done']=!0x0,clearInterval(this['_intervalId']));

},'draw':function(){

},'_loadCallback':function(_0x5ebe58,_0x29a33a){
if(_0x29a33a)this['_unloaded']['erase'](_0x5ebe58);
else throw'Failed\x20to\x20load\x20resource:\x20'+_0x5ebe58;
this['status']=0x1-this['_unloaded']['length']/this['resources']['length'];
0x0==this['_unloaded']['length']&&setTimeout(this['end']['bind'](this),0xfa);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.timer')['defines'](function(){
ig['Timer']=ig['Class']['extend']({
'target':0x0,'base':0x0,'last':0x0,'pausedAt':0x0,'init':function(_0x4be3fd){
this['last']=this['base']=ig['Timer']['time'];
this['target']=_0x4be3fd||0x0;

},'set':function(_0x2eaaac){
this['target']=_0x2eaaac||0x0;
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'reset':function(){
this['base']=ig['Timer']['time'];
this['pausedAt']=0x0;

},'tick':function(){
var _0x10fcbf=ig['Timer']['time']-this['last'];
this['last']=ig['Timer']['time'];
return this['pausedAt']?0x0:_0x10fcbf;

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
var _0x17b0d1=Date['now']();
ig['Timer']['time']+=Math['min']((_0x17b0d1-ig['Timer']['_last'])/0x3e8,ig['Timer']['maxStep'])*ig['Timer']['timeScale'];
ig['Timer']['_last']=_0x17b0d1;

};

});
ig['baked']=!0x0;
ig['module']('impact.system')['requires']('impact.timer','impact.image')['defines'](function(){
ig['System']=ig['Class']['extend']({
'fps':0x1e,'width':0x140,'height':0xf0,'realWidth':0x140,'realHeight':0xf0,'scale':0x1,'tick':0x0,'animationId':0x0,'newGameClass':null,'running':!0x1,'delegate':null,'clock':null,'canvas':null,'context':null,'init':function(_0x58d15c,_0x159253,_0x1e9169,_0x176f29,_0x8d60a){
this['fps']=_0x159253;
this['clock']=new ig['Timer']();
this['canvas']=ig['$'](_0x58d15c);
this['resize'](_0x1e9169,_0x176f29,_0x8d60a);
this['context']=this['canvas']['getContext']('2d');
this['getDrawPos']=ig['System']['drawMode'];
0x1!=this['scale']&&(ig['System']['scaleMode']=ig['System']['SCALE']['CRISP']);
ig['System']['scaleMode'](this['canvas'],this['context']);

},'resize':function(_0x28412e,_0x4d989a,_0x1e7420){
this['width']=_0x28412e;
this['height']=_0x4d989a;
this['scale']=_0x1e7420||this['scale'];
this['realWidth']=this['width']*this['scale'];
this['realHeight']=this['height']*this['scale'];
this['canvas']['width']=this['realWidth'];
this['canvas']['height']=this['realHeight'];

},'setGame':function(_0x2cf775){
this['running']?this['newGameClass']=_0x2cf775:this['setGameNow'](_0x2cf775);

},'setGameNow':function(_0x3e3318){
ig['game']=new _0x3e3318();
ig['system']['setDelegate'](ig['game']);

},'setDelegate':function(_0x5af0d8){
if('function'==typeof _0x5af0d8['run'])this['delegate']=_0x5af0d8,this['startRunLoop']();
else throw'System.setDelegate:\x20No\x20run()\x20function\x20in\x20object';

},'stopRunLoop':function(){
ig['clearAnimation'](this['animationId']);
this['running']=!0x1;

},'startRunLoop':function(){
this['stopRunLoop']();
this['animationId']=ig['setAnimation'](this['run']['bind'](this),this['canvas']);
this['running']=!0x0;

},'clear':function(_0xb565e){
this['context']['fillStyle']=_0xb565e;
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
'AUTHENTIC':function(_0xb85a2f){
return Math['round'](_0xb85a2f)*this['scale'];

},'SMOOTH':function(_0x1e9aa4){
return Math['round'](_0x1e9aa4*this['scale']);

},'SUBPIXEL':function(_0x3ddeb9){
return _0x3ddeb9*this['scale'];

}
};
ig['System']['drawMode']=ig['System']['DRAW']['SMOOTH'];
ig['System']['SCALE']={
'CRISP':function(_0x5632d8,_0xd394d9){
ig['setVendorAttribute'](_0xd394d9,'imageSmoothingEnabled',!0x1);
_0x5632d8['style']['imageRendering']='-moz-crisp-edges';
_0x5632d8['style']['imageRendering']='-o-crisp-edges';
_0x5632d8['style']['imageRendering']='-webkit-optimize-contrast';
_0x5632d8['style']['imageRendering']='crisp-edges';
_0x5632d8['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x566d19,_0x58b11d){
ig['setVendorAttribute'](_0x58b11d,'imageSmoothingEnabled',!0x0);
_0x566d19['style']['imageRendering']='';
_0x566d19['style']['msInterpolationMode']='';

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
var _0x9bfa99=this['mousewheel']['bind'](this);
ig['system']['canvas']['addEventListener']('mousewheel',_0x9bfa99,!0x1);
ig['system']['canvas']['addEventListener']('DOMMouseScroll',_0x9bfa99,!0x1);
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

},'mousewheel':function(_0xee61cb){
var _0x5aff3f=this['bindings'][0x0<(_0xee61cb['wheelDelta']?_0xee61cb['wheelDelta']:-0x1*_0xee61cb['detail'])?ig['KEY']['MWHEEL_UP']:ig['KEY']['MWHEEL_DOWN']];
_0x5aff3f&&(this['actions'][_0x5aff3f]=!0x0,this['presses'][_0x5aff3f]=!0x0,this['delayedKeyup'][_0x5aff3f]=!0x0,_0xee61cb['stopPropagation'](),_0xee61cb['preventDefault']());

},'mousemove':function(_0x553a24){
var _0x416257=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x416257=ig['system']['scale']*(_0x416257/ ig['system']['realWidth']),_0x36189c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x36189c=ig['system']['canvas']['getBoundingClientRect']());
_0x553a24=_0x553a24['touches']?_0x553a24['touches'][0x0]:_0x553a24;
this['mouse']['x']=(_0x553a24['clientX']-_0x36189c['left'])/_0x416257;
this['mouse']['y']=(_0x553a24['clientY']-_0x36189c['top'])/_0x416257;

},'contextmenu':function(_0x20de5e){
this['bindings'][ig['KEY']['MOUSE2']]&&(_0x20de5e['stopPropagation'](),_0x20de5e['preventDefault']());

},'keydown':function(_0x25c255){
var _0x49e07d=_0x25c255['target']['tagName'];
if(!('INPUT'==_0x49e07d||'TEXTAREA'==_0x49e07d))if(_0x49e07d='keydown'==_0x25c255['type']?_0x25c255['keyCode']:0x2==_0x25c255['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],('touchstart'==_0x25c255['type']||'mousedown'==_0x25c255['type'])&&this['mousemove'](_0x25c255),_0x49e07d=this['bindings'][_0x49e07d])this['actions'][_0x49e07d]=!0x0,this['locks'][_0x49e07d]||(this['presses'][_0x49e07d]=!0x0,this['locks'][_0x49e07d]=!0x0),_0x25c255['stopPropagation'](),_0x25c255['preventDefault']();

},'keyup':function(_0x111309){
var _0x2903df=_0x111309['target']['tagName'];
if(!('INPUT'==_0x2903df||'TEXTAREA'==_0x2903df))if(_0x2903df=this['bindings']['keyup'==_0x111309['type']?_0x111309['keyCode']:0x2==_0x111309['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']])this['delayedKeyup'][_0x2903df]=!0x0,_0x111309['stopPropagation'](),_0x111309['preventDefault']();

},'devicemotion':function(_0x508fbe){
this['accel']=_0x508fbe['accelerationIncludingGravity'];

},'bind':function(_0x3804c8,_0x51d832){
0x0>_0x3804c8?this['initMouse']():0x0<_0x3804c8&&this['initKeyboard']();
this['bindings'][_0x3804c8]=_0x51d832;

},'bindTouch':function(_0x1a9b54,_0x160422){
var _0x2a2c22=ig['$'](_0x1a9b54),_0x311dee=this;
_0x2a2c22['addEventListener']('touchstart',function(_0x3b1de1){
_0x311dee['touchStart'](_0x3b1de1,_0x160422);

},!0x1);
_0x2a2c22['addEventListener']('touchend',function(_0x363f81){
_0x311dee['touchEnd'](_0x363f81,_0x160422);

},!0x1);
_0x2a2c22['addEventListener']('MSPointerDown',function(_0x241520){
_0x311dee['touchStart'](_0x241520,_0x160422);

},!0x1);
_0x2a2c22['addEventListener']('MSPointerUp',function(_0x4a8da1){
_0x311dee['touchEnd'](_0x4a8da1,_0x160422);

},!0x1);

},'unbind':function(_0x2e0afb){
this['delayedKeyup'][this['bindings'][_0x2e0afb]]=!0x0;
this['bindings'][_0x2e0afb]=null;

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

},'state':function(_0x2dfd59){
return this['actions'][_0x2dfd59];

},'pressed':function(_0x225175){
return this['presses'][_0x225175];

},'released':function(_0x26d45e){
return!!this['delayedKeyup'][_0x26d45e];

},'clearPressed':function(){
for(var _0xffb048 in this['delayedKeyup'])this['actions'][_0xffb048]=!0x1,this['locks'][_0xffb048]=!0x1;
this['delayedKeyup']={

};
this['presses']={

};

},'touchStart':function(_0x2f5d5b,_0x243874){
this['actions'][_0x243874]=!0x0;
this['presses'][_0x243874]=!0x0;
_0x2f5d5b['stopPropagation']();
_0x2f5d5b['preventDefault']();
return!0x1;

},'touchEnd':function(_0x5bd1bc,_0x25bb1f){
this['delayedKeyup'][_0x25bb1f]=!0x0;
_0x5bd1bc['stopPropagation']();
_0x5bd1bc['preventDefault']();
return!0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('impact.impact')['requires']('dom.ready','impact.loader','impact.system','impact.input','impact.sound')['defines'](function(){
ig['main']=function(_0x352f58,_0x55ede3,_0x41de78,_0x43f349,_0x297287,_0x365369,_0x22d46c){
ig['system']=new ig['System'](_0x352f58,_0x41de78,_0x43f349,_0x297287,_0x365369||0x1);
ig['input']=new ig['Input']();
ig['soundManager']=new ig['SoundManager']();
ig['music']=new ig['Music']();
ig['ready']=!0x0;
new(_0x22d46c||ig['Loader'])(_0x55ede3,ig['resources'])['load']();

};

});
ig['baked']=!0x0;
ig['module']('impact.animation')['requires']('impact.timer','impact.image')['defines'](function(){
ig['AnimationSheet']=ig['Class']['extend']({
'width':0x8,'height':0x8,'image':null,'init':function(_0xa7e2f1,_0x5d8025,_0x4de60e){
this['width']=_0x5d8025;
this['height']=_0x4de60e;
this['image']=new ig['Image'](_0xa7e2f1);

}
});
ig['Animation']=ig['Class']['extend']({
'sheet':null,'timer':null,'sequence':[],'flip':{
'x':!0x1,'y':!0x1
},'pivot':{
'x':0x0,'y':0x0
},'frame':0x0,'tile':0x0,'loopCount':0x0,'alpha':0x1,'angle':0x0,'init':function(_0x2eb57c,_0x331e6d,_0x2b0045,_0x40f197){
this['sheet']=_0x2eb57c;
this['pivot']={
'x':_0x2eb57c['width']/0x2,'y':_0x2eb57c['height']/0x2
};
this['timer']=new ig['Timer']();
this['frameTime']=_0x331e6d;
this['sequence']=_0x2b0045;
this['stop']=!!_0x40f197;
this['tile']=this['sequence'][0x0];

},'rewind':function(){
this['timer']['set']();
this['frame']=this['loopCount']=0x0;
this['tile']=this['sequence'][0x0];
return this;

},'gotoFrame':function(_0x6da99d){
this['timer']['set'](this['frameTime']*-_0x6da99d-0.0001);
this['update']();

},'gotoRandomFrame':function(){
this['gotoFrame'](Math['floor'](Math['random']()*this['sequence']['length']));

},'update':function(){
var _0x5e5f2b=Math['floor'](this['timer']['delta']()/this['frameTime']);
this['loopCount']=Math['floor'](_0x5e5f2b/this['sequence']['length']);
this['frame']=this['stop']&&0x0<this['loopCount']?this['sequence']['length']-0x1:_0x5e5f2b%this['sequence']['length'];
this['tile']=this['sequence'][this['frame']];

},'draw':function(_0x18323,_0xf386be){
var _0x5a012c=Math['max'](this['sheet']['width'],this['sheet']['height']);
_0x18323>ig['system']['width']||_0xf386be>ig['system']['height']||(0x0>_0x18323+_0x5a012c||0x0>_0xf386be+_0x5a012c)||(0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=this['alpha']),0x0==this['angle']?this['sheet']['image']['drawTile'](_0x18323,_0xf386be,this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']):(ig['system']['context']['save'](),ig['system']['context']['translate'](ig['system']['getDrawPos'](_0x18323+this['pivot']['x']),ig['system']['getDrawPos'](_0xf386be+this['pivot']['y'])),ig['system']['context']['rotate'](this['angle']),this['sheet']['image']['drawTile'](-this['pivot']['x'],-this['pivot']['y'],this['tile'],this['sheet']['width'],this['sheet']['height'],this['flip']['x'],this['flip']['y']),ig['system']['context']['restore']()),0x1!=this['alpha']&&(ig['system']['context']['globalAlpha']=0x1));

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
},'init':function(_0x8b91ea,_0x4b449f,_0x569440){
this['id']=++ig['Entity']['_lastId'];
this['pos']['x']=this['last']['x']=_0x8b91ea;
this['pos']['y']=this['last']['y']=_0x4b449f;
ig['merge'](this,_0x569440);

},'reset':function(_0x991380,_0x40ce58,_0x4c775f){
var _0x47741d=this['constructor']['prototype'];
this['pos']['x']=_0x991380;
this['pos']['y']=_0x40ce58;
this['last']['x']=_0x991380;
this['last']['y']=_0x40ce58;
this['vel']['x']=_0x47741d['vel']['x'];
this['vel']['y']=_0x47741d['vel']['y'];
this['accel']['x']=_0x47741d['accel']['x'];
this['accel']['y']=_0x47741d['accel']['y'];
this['health']=_0x47741d['health'];
this['_killed']=_0x47741d['_killed'];
this['standing']=_0x47741d['standing'];
this['type']=_0x47741d['type'];
this['checkAgainst']=_0x47741d['checkAgainst'];
this['collides']=_0x47741d['collides'];
ig['merge'](this,_0x4c775f);

},'addAnim':function(_0x428a09,_0x27914f,_0x1a8dc5,_0x2257ea){
if(!this['animSheet'])throw'No\x20animSheet\x20to\x20add\x20the\x20animation\x20'+_0x428a09+'\x20to.';
_0x27914f=new ig['Animation'](this['animSheet'],_0x27914f,_0x1a8dc5,_0x2257ea);
this['anims'][_0x428a09]=_0x27914f;
this['currentAnim']||(this['currentAnim']=_0x27914f);
return _0x27914f;

},'update':function(){
this['last']['x']=this['pos']['x'];
this['last']['y']=this['pos']['y'];
this['vel']['y']+=ig['game']['gravity']*ig['system']['tick']*this['gravityFactor'];
this['vel']['x']=this['getNewVelocity'](this['vel']['x'],this['accel']['x'],this['friction']['x'],this['maxVel']['x']);
this['vel']['y']=this['getNewVelocity'](this['vel']['y'],this['accel']['y'],this['friction']['y'],this['maxVel']['y']);
var _0x27131f=ig['game']['collisionMap']['trace'](this['pos']['x'],this['pos']['y'],this['vel']['x']*ig['system']['tick'],this['vel']['y']*ig['system']['tick'],this['size']['x'],this['size']['y']);
this['handleMovementTrace'](_0x27131f);
this['currentAnim']&&this['currentAnim']['update']();

},'getNewVelocity':function(_0x5226de,_0x57d95a,_0x29e4e2,_0x2f4a9b){
return _0x57d95a?(_0x5226de+_0x57d95a*ig['system']['tick'])['limit'](-_0x2f4a9b,_0x2f4a9b):_0x29e4e2?(_0x57d95a=_0x29e4e2*ig['system']['tick'],0x0<_0x5226de-_0x57d95a?_0x5226de-_0x57d95a:0x0>_0x5226de+_0x57d95a?_0x5226de+_0x57d95a:0x0):_0x5226de['limit'](-_0x2f4a9b,_0x2f4a9b);

},'handleMovementTrace':function(_0x384f1c){
this['standing']=!0x1;
_0x384f1c['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x384f1c['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x384f1c['collision']['slope']){
var _0x161158=_0x384f1c['collision']['slope'];
if(0x0<this['bounciness']){
var _0x9e2fe2=this['vel']['x']*_0x161158['nx']+this['vel']['y']*_0x161158['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x161158['nx']*_0x9e2fe2)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x161158['ny']*_0x9e2fe2)*this['bounciness'];

}else _0x9e2fe2=(this['vel']['x']*_0x161158['x']+this['vel']['y']*_0x161158['y'])/(_0x161158['x']*_0x161158['x']+_0x161158['y']*_0x161158['y']),this['vel']['x']=_0x161158['x']*_0x9e2fe2,this['vel']['y']=_0x161158['y']*_0x9e2fe2,_0x161158=Math['atan2'](_0x161158['x'],_0x161158['y']),_0x161158>this['slopeStanding']['min']&&_0x161158<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']=_0x384f1c['pos'];

},'draw':function(){
this['currentAnim']&&this['currentAnim']['draw'](this['pos']['x']-this['offset']['x']-ig['game']['_rscreen']['x'],this['pos']['y']-this['offset']['y']-ig['game']['_rscreen']['y']);

},'kill':function(){
ig['game']['removeEntity'](this);

},'receiveDamage':function(_0x30222c){
this['health']-=_0x30222c;
0x0>=this['health']&&this['kill']();

},'touches':function(_0x14951b){
return!(this['pos']['x']>=_0x14951b['pos']['x']+_0x14951b['size']['x']||this['pos']['x']+this['size']['x']<=_0x14951b['pos']['x']||this['pos']['y']>=_0x14951b['pos']['y']+_0x14951b['size']['y']||this['pos']['y']+this['size']['y']<=_0x14951b['pos']['y']);

},'distanceTo':function(_0x28bb31){
var _0x2a8545=this['pos']['x']+this['size']['x']/0x2-(_0x28bb31['pos']['x']+_0x28bb31['size']['x']/0x2);
_0x28bb31=this['pos']['y']+this['size']['y']/0x2-(_0x28bb31['pos']['y']+_0x28bb31['size']['y']/0x2);
return Math['sqrt'](_0x2a8545*_0x2a8545+_0x28bb31*_0x28bb31);

},'angleTo':function(_0x5402fa){
return Math['atan2'](_0x5402fa['pos']['y']+_0x5402fa['size']['y']/0x2-(this['pos']['y']+this['size']['y']/0x2),_0x5402fa['pos']['x']+_0x5402fa['size']['x']/0x2-(this['pos']['x']+this['size']['x']/0x2));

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
ig['Entity']['checkPair']=function(_0x5c1465,_0x8294bd){
_0x5c1465['checkAgainst']&_0x8294bd['type']&&_0x5c1465['check'](_0x8294bd);
_0x8294bd['checkAgainst']&_0x5c1465['type']&&_0x8294bd['check'](_0x5c1465);
_0x5c1465['collides']&&_0x8294bd['collides']&&_0x5c1465['collides']+_0x8294bd['collides']>ig['Entity']['COLLIDES']['ACTIVE']&&ig['Entity']['solveCollision'](_0x5c1465,_0x8294bd);

};
ig['Entity']['solveCollision']=function(_0x37cc44,_0xd4b29e){
var _0x4ea14f=null;
if(_0x37cc44['collides']==ig['Entity']['COLLIDES']['LITE']||_0xd4b29e['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4ea14f=_0x37cc44;
else if(_0xd4b29e['collides']==ig['Entity']['COLLIDES']['LITE']||_0x37cc44['collides']==ig['Entity']['COLLIDES']['FIXED'])_0x4ea14f=_0xd4b29e;
_0x37cc44['last']['x']+_0x37cc44['size']['x']>_0xd4b29e['last']['x']&&_0x37cc44['last']['x']<_0xd4b29e['last']['x']+_0xd4b29e['size']['x']?(_0x37cc44['last']['y']<_0xd4b29e['last']['y']?ig['Entity']['seperateOnYAxis'](_0x37cc44,_0xd4b29e,_0x4ea14f):ig['Entity']['seperateOnYAxis'](_0xd4b29e,_0x37cc44,_0x4ea14f),_0x37cc44['collideWith'](_0xd4b29e,'y'),_0xd4b29e['collideWith'](_0x37cc44,'y')):_0x37cc44['last']['y']+_0x37cc44['size']['y']>_0xd4b29e['last']['y']&&_0x37cc44['last']['y']<_0xd4b29e['last']['y']+_0xd4b29e['size']['y']&&(_0x37cc44['last']['x']<_0xd4b29e['last']['x']?ig['Entity']['seperateOnXAxis'](_0x37cc44,_0xd4b29e,_0x4ea14f):ig['Entity']['seperateOnXAxis'](_0xd4b29e,_0x37cc44,_0x4ea14f),_0x37cc44['collideWith'](_0xd4b29e,'x'),_0xd4b29e['collideWith'](_0x37cc44,'x'));

};
ig['Entity']['seperateOnXAxis']=function(_0x5eec3d,_0x20f8a8,_0x41063e){
var _0x434dff=_0x5eec3d['pos']['x']+_0x5eec3d['size']['x']-_0x20f8a8['pos']['x'];
_0x41063e?(_0x41063e['vel']['x']=-_0x41063e['vel']['x']*_0x41063e['bounciness']+(_0x5eec3d===_0x41063e?_0x20f8a8:_0x5eec3d)['vel']['x'],_0x20f8a8=ig['game']['collisionMap']['trace'](_0x41063e['pos']['x'],_0x41063e['pos']['y'],_0x41063e==_0x5eec3d?-_0x434dff:_0x434dff,0x0,_0x41063e['size']['x'],_0x41063e['size']['y']),_0x41063e['pos']['x']=_0x20f8a8['pos']['x']):(_0x41063e=(_0x5eec3d['vel']['x']-_0x20f8a8['vel']['x'])/0x2,_0x5eec3d['vel']['x']=-_0x41063e,_0x20f8a8['vel']['x']=_0x41063e,_0x41063e=ig['game']['collisionMap']['trace'](_0x5eec3d['pos']['x'],_0x5eec3d['pos']['y'],-_0x434dff/0x2,0x0,_0x5eec3d['size']['x'],_0x5eec3d['size']['y']),_0x5eec3d['pos']['x']=Math['floor'](_0x41063e['pos']['x']),_0x5eec3d=ig['game']['collisionMap']['trace'](_0x20f8a8['pos']['x'],_0x20f8a8['pos']['y'],_0x434dff/0x2,0x0,_0x20f8a8['size']['x'],_0x20f8a8['size']['y']),_0x20f8a8['pos']['x']=Math['ceil'](_0x5eec3d['pos']['x']));

};
ig['Entity']['seperateOnYAxis']=function(_0x222c66,_0x1e367d,_0x49099e){
var _0x515a04=_0x222c66['pos']['y']+_0x222c66['size']['y']-_0x1e367d['pos']['y'];
if(_0x49099e){
_0x1e367d=_0x222c66===_0x49099e?_0x1e367d:_0x222c66;
_0x49099e['vel']['y']=-_0x49099e['vel']['y']*_0x49099e['bounciness']+_0x1e367d['vel']['y'];
var _0x1c94fa=0x0;
_0x49099e==_0x222c66&&Math['abs'](_0x49099e['vel']['y']-_0x1e367d['vel']['y'])<_0x49099e['minBounceVelocity']&&(_0x49099e['standing']=!0x0,_0x1c94fa=_0x1e367d['vel']['x']*ig['system']['tick']);
_0x222c66=ig['game']['collisionMap']['trace'](_0x49099e['pos']['x'],_0x49099e['pos']['y'],_0x1c94fa,_0x49099e==_0x222c66?-_0x515a04:_0x515a04,_0x49099e['size']['x'],_0x49099e['size']['y']);
_0x49099e['pos']['y']=_0x222c66['pos']['y'];
_0x49099e['pos']['x']=_0x222c66['pos']['x'];

}else ig['game']['gravity']&&(_0x1e367d['standing']||0x0<_0x222c66['vel']['y'])?(_0x49099e=ig['game']['collisionMap']['trace'](_0x222c66['pos']['x'],_0x222c66['pos']['y'],0x0,-(_0x222c66['pos']['y']+_0x222c66['size']['y']-_0x1e367d['pos']['y']),_0x222c66['size']['x'],_0x222c66['size']['y']),_0x222c66['pos']['y']=_0x49099e['pos']['y'],0x0<_0x222c66['bounciness']&&_0x222c66['vel']['y']>_0x222c66['minBounceVelocity']?_0x222c66['vel']['y']*=-_0x222c66['bounciness']:(_0x222c66['standing']=!0x0,_0x222c66['vel']['y']=0x0)):(_0x49099e=(_0x222c66['vel']['y']-_0x1e367d['vel']['y'])/0x2,_0x222c66['vel']['y']=-_0x49099e,_0x1e367d['vel']['y']=_0x49099e,_0x1c94fa=_0x1e367d['vel']['x']*ig['system']['tick'],_0x49099e=ig['game']['collisionMap']['trace'](_0x222c66['pos']['x'],_0x222c66['pos']['y'],_0x1c94fa,-_0x515a04/0x2,_0x222c66['size']['x'],_0x222c66['size']['y']),_0x222c66['pos']['y']=_0x49099e['pos']['y'],_0x222c66=ig['game']['collisionMap']['trace'](_0x1e367d['pos']['x'],_0x1e367d['pos']['y'],0x0,_0x515a04/0x2,_0x1e367d['size']['x'],_0x1e367d['size']['y']),_0x1e367d['pos']['y']=_0x222c66['pos']['y']);

};

});
ig['baked']=!0x0;
ig['module']('impact.map')['defines'](function(){
ig['Map']=ig['Class']['extend']({
'tilesize':0x8,'width':0x1,'height':0x1,'data':[[]],'name':null,'init':function(_0x1b2bbf,_0x302fd9){
this['tilesize']=_0x1b2bbf;
this['data']=_0x302fd9;
this['height']=_0x302fd9['length'];
this['width']=_0x302fd9[0x0]['length'];
this['pxWidth']=this['width']*this['tilesize'];
this['pxHeight']=this['height']*this['tilesize'];

},'getTile':function(_0x249d3c,_0x1d8375){
var _0x4dc62b=Math['floor'](_0x249d3c/this['tilesize']),_0x5db6c7=Math['floor'](_0x1d8375/this['tilesize']);
return 0x0<=_0x4dc62b&&_0x4dc62b<this['width']&&0x0<=_0x5db6c7&&_0x5db6c7<this['height']?this['data'][_0x5db6c7][_0x4dc62b]:0x0;

},'setTile':function(_0x5613a3,_0x1b0964,_0x98dfab){
_0x5613a3=Math['floor'](_0x5613a3/this['tilesize']);
_0x1b0964=Math['floor'](_0x1b0964/this['tilesize']);
0x0<=_0x5613a3&&_0x5613a3<this['width']&&0x0<=_0x1b0964&&_0x1b0964<this['height']&&(this['data'][_0x1b0964][_0x5613a3]=_0x98dfab);

}
});

});
ig['baked']=!0x0;
ig['module']('impact.collision-map')['requires']('impact.map')['defines'](function(){
ig['CollisionMap']=ig['Map']['extend']({
'lastSlope':0x1,'tiledef':null,'init':function(_0x3c3e6d,_0x1fdaf0,_0x11b4f9){
this['parent'](_0x3c3e6d,_0x1fdaf0);
this['tiledef']=_0x11b4f9||ig['CollisionMap']['defaultTileDef'];
for(var _0x16fc6d in this['tiledef'])_0x16fc6d|0x0>this['lastSlope']&&(this['lastSlope']=_0x16fc6d|0x0);

},'trace':function(_0x10748c,_0x153b17,_0x1f1300,_0x43eb24,_0xf3d35,_0x3eb1dc){
var _0x4261f4={
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x10748c,'y':_0x153b17
},'tile':{
'x':0x0,'y':0x0
}
},_0x1deb29=Math['ceil'](Math['max'](Math['abs'](_0x1f1300),Math['abs'](_0x43eb24))/this['tilesize']);
if(0x1<_0x1deb29)for(var _0x447c32=_0x1f1300/_0x1deb29,_0x3863e5=_0x43eb24/_0x1deb29,_0x22e23f=0x0;
_0x22e23f<_0x1deb29&&(_0x447c32||_0x3863e5)&&!(this['_traceStep'](_0x4261f4,_0x10748c,_0x153b17,_0x447c32,_0x3863e5,_0xf3d35,_0x3eb1dc,_0x1f1300,_0x43eb24,_0x22e23f),_0x10748c=_0x4261f4['pos']['x'],_0x153b17=_0x4261f4['pos']['y'],_0x4261f4['collision']['x']&&(_0x1f1300=_0x447c32=0x0),_0x4261f4['collision']['y']&&(_0x43eb24=_0x3863e5=0x0),_0x4261f4['collision']['slope']);
_0x22e23f++);
else this['_traceStep'](_0x4261f4,_0x10748c,_0x153b17,_0x1f1300,_0x43eb24,_0xf3d35,_0x3eb1dc,_0x1f1300,_0x43eb24,0x0);
return _0x4261f4;

},'_traceStep':function(_0xfa24a0,_0x2e58d6,_0x1e2709,_0x368f41,_0xf16539,_0x45862c,_0x54e54e,_0x185d1a,_0x1fa573,_0x3521bd){
_0xfa24a0['pos']['x']+=_0x368f41;
_0xfa24a0['pos']['y']+=_0xf16539;
var _0x49a794=0x0;
if(_0x368f41){
var _0x266b7f=0x0<_0x368f41?_0x45862c:0x0,_0x24c031=0x0>_0x368f41?this['tilesize']:0x0,_0x49a794=Math['max'](Math['floor'](_0x1e2709/this['tilesize']),0x0),_0x10d39c=Math['min'](Math['ceil']((_0x1e2709+_0x54e54e)/this['tilesize']),this['height']);
_0x368f41=Math['floor']((_0xfa24a0['pos']['x']+_0x266b7f)/this['tilesize']);
var _0x1306b6=Math['floor']((_0x2e58d6+_0x266b7f)/this['tilesize']);
if(0x0<_0x3521bd||_0x368f41==_0x1306b6||0x0>_0x1306b6||_0x1306b6>=this['width'])_0x1306b6=-0x1;
if(0x0<=_0x368f41&&_0x368f41<this['width'])for(var _0x1e8f3a=_0x49a794;
_0x1e8f3a<_0x10d39c&&!(-0x1!=_0x1306b6&&(_0x49a794=this['data'][_0x1e8f3a][_0x1306b6],0x1<_0x49a794&&_0x49a794<=this['lastSlope']&&this['_checkTileDef'](_0xfa24a0,_0x49a794,_0x2e58d6,_0x1e2709,_0x185d1a,_0x1fa573,_0x45862c,_0x54e54e,_0x1306b6,_0x1e8f3a)));
_0x1e8f3a++)if(_0x49a794=this['data'][_0x1e8f3a][_0x368f41],0x1==_0x49a794||_0x49a794>this['lastSlope']||0x1<_0x49a794&&this['_checkTileDef'](_0xfa24a0,_0x49a794,_0x2e58d6,_0x1e2709,_0x185d1a,_0x1fa573,_0x45862c,_0x54e54e,_0x368f41,_0x1e8f3a)){
if(0x1<_0x49a794&&_0x49a794<=this['lastSlope']&&_0xfa24a0['collision']['slope'])break;
_0xfa24a0['collision']['x']=!0x0;
_0xfa24a0['tile']['x']=_0x49a794;
_0x2e58d6=_0xfa24a0['pos']['x']=_0x368f41*this['tilesize']-_0x266b7f+_0x24c031;
_0x185d1a=0x0;
break;

}
}if(_0xf16539){
_0x266b7f=0x0<_0xf16539?_0x54e54e:0x0;
_0xf16539=0x0>_0xf16539?this['tilesize']:0x0;
_0x49a794=Math['max'](Math['floor'](_0xfa24a0['pos']['x']/this['tilesize']),0x0);
_0x24c031=Math['min'](Math['ceil']((_0xfa24a0['pos']['x']+_0x45862c)/this['tilesize']),this['width']);
_0x1e8f3a=Math['floor']((_0xfa24a0['pos']['y']+_0x266b7f)/this['tilesize']);
_0x10d39c=Math['floor']((_0x1e2709+_0x266b7f)/this['tilesize']);
if(0x0<_0x3521bd||_0x1e8f3a==_0x10d39c||0x0>_0x10d39c||_0x10d39c>=this['height'])_0x10d39c=-0x1;
if(0x0<=_0x1e8f3a&&_0x1e8f3a<this['height'])for(_0x368f41=_0x49a794;
_0x368f41<_0x24c031&&!(-0x1!=_0x10d39c&&(_0x49a794=this['data'][_0x10d39c][_0x368f41],0x1<_0x49a794&&_0x49a794<=this['lastSlope']&&this['_checkTileDef'](_0xfa24a0,_0x49a794,_0x2e58d6,_0x1e2709,_0x185d1a,_0x1fa573,_0x45862c,_0x54e54e,_0x368f41,_0x10d39c)));
_0x368f41++)if(_0x49a794=this['data'][_0x1e8f3a][_0x368f41],0x1==_0x49a794||_0x49a794>this['lastSlope']||0x1<_0x49a794&&this['_checkTileDef'](_0xfa24a0,_0x49a794,_0x2e58d6,_0x1e2709,_0x185d1a,_0x1fa573,_0x45862c,_0x54e54e,_0x368f41,_0x1e8f3a)){
if(0x1<_0x49a794&&_0x49a794<=this['lastSlope']&&_0xfa24a0['collision']['slope'])break;
_0xfa24a0['collision']['y']=!0x0;
_0xfa24a0['tile']['y']=_0x49a794;
_0xfa24a0['pos']['y']=_0x1e8f3a*this['tilesize']-_0x266b7f+_0xf16539;
break;

}
}
},'_checkTileDef':function(_0x53ff57,_0x522f8b,_0x39e0f7,_0x56c341,_0x497631,_0x33c543,_0x5f5264,_0x2e6118,_0x438fbc,_0x779161){
var _0x5e1fb8=this['tiledef'][_0x522f8b];
if(!_0x5e1fb8)return!0x1;
_0x522f8b=(_0x5e1fb8[0x2]-_0x5e1fb8[0x0])*this['tilesize'];
var _0x22870b=(_0x5e1fb8[0x3]-_0x5e1fb8[0x1])*this['tilesize'],_0x1f476e=_0x5e1fb8[0x4];
_0x5f5264=_0x39e0f7+_0x497631+(0x0>_0x22870b?_0x5f5264:0x0)-(_0x438fbc+_0x5e1fb8[0x0])*this['tilesize'];
_0x2e6118=_0x56c341+_0x33c543+(0x0<_0x522f8b?_0x2e6118:0x0)-(_0x779161+_0x5e1fb8[0x1])*this['tilesize'];
if(0x0<_0x522f8b*_0x2e6118-_0x22870b*_0x5f5264){
if(0x0>_0x497631*-_0x22870b+_0x33c543*_0x522f8b)return _0x1f476e;
_0x438fbc=Math['sqrt'](_0x522f8b*_0x522f8b+_0x22870b*_0x22870b);
_0x779161=_0x22870b/_0x438fbc;
_0x438fbc=-_0x522f8b/_0x438fbc;
var _0x28fc40=_0x5f5264*_0x779161+_0x2e6118*_0x438fbc,_0x5e1fb8=_0x779161*_0x28fc40,_0x28fc40=_0x438fbc*_0x28fc40;
if(_0x5e1fb8*_0x5e1fb8+_0x28fc40*_0x28fc40>=_0x497631*_0x497631+_0x33c543*_0x33c543)return _0x1f476e||0.5>_0x522f8b*(_0x2e6118-_0x33c543)-_0x22870b*(_0x5f5264-_0x497631);
_0x53ff57['pos']['x']=_0x39e0f7+_0x497631-_0x5e1fb8;
_0x53ff57['pos']['y']=_0x56c341+_0x33c543-_0x28fc40;
_0x53ff57['collision']['slope']={
'x':_0x522f8b,'y':_0x22870b,'nx':_0x779161,'ny':_0x438fbc
};
return!0x0;

}return!0x1;

}
});
var _0x3f3134=0x1/0x3,_0x13e8bc=0x2/0x3;
ig['CollisionMap']['defaultTileDef']={
5:[0x0,0x1,0x1,_0x13e8bc,!0x0],6:[0x0,_0x13e8bc,0x1,_0x3f3134,!0x0],7:[0x0,_0x3f3134,0x1,0x0,!0x0],3:[0x0,0x1,0x1,0.5,!0x0],4:[0x0,0.5,0x1,0x0,!0x0],2:[0x0,0x1,0x1,0x0,!0x0],10:[0.5,0x1,0x1,0x0,!0x0],21:[0x0,0x1,0.5,0x0,!0x0],32:[_0x13e8bc,0x1,0x1,0x0,!0x0],43:[_0x3f3134,0x1,_0x13e8bc,0x0,!0x0],54:[0x0,0x1,_0x3f3134,0x0,!0x0],27:[0x0,0x0,0x1,_0x3f3134,!0x0],28:[0x0,_0x3f3134,0x1,_0x13e8bc,!0x0],29:[0x0,_0x13e8bc,0x1,0x1,!0x0],25:[0x0,0x0,0x1,0.5,!0x0],26:[0x0,0.5,0x1,0x1,!0x0],24:[0x0,0x0,0x1,0x1,!0x0],11:[0x0,0x0,0.5,0x1,!0x0],22:[0.5,0x0,0x1,0x1,!0x0],33:[0x0,0x0,_0x3f3134,0x1,!0x0],44:[_0x3f3134,0x0,_0x13e8bc,0x1,!0x0],55:[_0x13e8bc,0x0,0x1,0x1,!0x0],16:[0x1,_0x3f3134,0x0,0x0,!0x0],17:[0x1,_0x13e8bc,0x0,_0x3f3134,!0x0],18:[0x1,0x1,0x0,_0x13e8bc,!0x0],14:[0x1,0.5,0x0,0x0,!0x0],15:[0x1,0x1,0x0,0.5,!0x0],13:[0x1,0x1,0x0,0x0,!0x0],8:[0.5,0x1,0x0,0x0,!0x0],19:[0x1,0x1,0.5,0x0,!0x0],30:[_0x3f3134,0x1,0x0,0x0,!0x0],41:[_0x13e8bc,0x1,_0x3f3134,0x0,!0x0],52:[0x1,0x1,_0x13e8bc,0x0,!0x0],38:[0x1,_0x13e8bc,0x0,0x1,!0x0],39:[0x1,_0x3f3134,0x0,_0x13e8bc,!0x0],40:[0x1,0x0,0x0,_0x3f3134,!0x0],36:[0x1,0.5,0x0,0x1,!0x0],37:[0x1,0x0,0x0,0.5,!0x0],35:[0x1,0x0,0x0,0x1,!0x0],9:[0x1,0x0,0.5,0x1,!0x0],20:[0.5,0x0,0x0,0x1,!0x0],31:[0x1,0x0,_0x13e8bc,0x1,!0x0],42:[_0x13e8bc,0x0,_0x3f3134,0x1,!0x0],53:[_0x3f3134,0x0,0x0,0x1,!0x0],12:[0x0,0x0,0x1,0x0,!0x1],23:[0x1,0x1,0x0,0x1,!0x1],34:[0x1,0x0,0x1,0x1,!0x1],45:[0x0,0x1,0x0,0x0,!0x1]
};
ig['CollisionMap']['staticNoCollision']={
'trace':function(_0x4f39ec,_0x28a5b7,_0x2632cb,_0x2d97ef){
return{
'collision':{
'x':!0x1,'y':!0x1,'slope':!0x1
},'pos':{
'x':_0x4f39ec+_0x2632cb,'y':_0x28a5b7+_0x2d97ef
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

},'init':function(_0x5d6357,_0x411f34,_0x36b4e8){
this['parent'](_0x5d6357,_0x411f34);
this['setTileset'](_0x36b4e8);

},'setTileset':function(_0x5384d1){
this['tilesetName']=_0x5384d1 instanceof ig['Image']?_0x5384d1['path']:_0x5384d1;
this['tiles']=new ig['Image'](this['tilesetName']);
this['preRenderedChunks']=null;

},'setScreenPos':function(_0x337580,_0x474a75){
this['scroll']['x']=_0x337580/this['distance'];
this['scroll']['y']=_0x474a75/this['distance'];

},'preRenderMapToChunks':function(){
var _0x2c7611=this['width']*this['tilesize']*ig['system']['scale'],_0x29c344=this['height']*this['tilesize']*ig['system']['scale'];
this['chunkSize']=Math['min'](Math['max'](_0x2c7611,_0x29c344),this['chunkSize']);
var _0x4ae913=Math['ceil'](_0x2c7611/this['chunkSize']),_0x2ad051=Math['ceil'](_0x29c344/this['chunkSize']);
this['preRenderedChunks']=[];
for(var _0x5e0c28=0x0;
_0x5e0c28<_0x2ad051;
_0x5e0c28++){
this['preRenderedChunks'][_0x5e0c28]=[];
for(var _0xe2edf8=0x0;
_0xe2edf8<_0x4ae913;
_0xe2edf8++)this['preRenderedChunks'][_0x5e0c28][_0xe2edf8]=this['preRenderChunk'](_0xe2edf8,_0x5e0c28,_0xe2edf8==_0x4ae913-0x1?_0x2c7611-_0xe2edf8*this['chunkSize']:this['chunkSize'],_0x5e0c28==_0x2ad051-0x1?_0x29c344-_0x5e0c28*this['chunkSize']:this['chunkSize']);

}
},'preRenderChunk':function(_0x28b4b6,_0x4f08a9,_0x4af579,_0x30638a){
var _0x1c5051=_0x4af579/this['tilesize']/ ig['system']['scale']+0x1,_0x4bce40=_0x30638a/this['tilesize']/ ig['system']['scale']+0x1,_0x576c49=_0x28b4b6*this['chunkSize']/ ig['system']['scale']%this['tilesize'],_0x300f5e=_0x4f08a9*this['chunkSize']/ ig['system']['scale']%this['tilesize'];
_0x28b4b6=Math['floor'](_0x28b4b6*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
_0x4f08a9=Math['floor'](_0x4f08a9*this['chunkSize']/this['tilesize']/ ig['system']['scale']);
var _0xacf1e8=ig['$new']('canvas');
_0xacf1e8['width']=_0x4af579;
_0xacf1e8['height']=_0x30638a;
_0xacf1e8['retinaResolutionEnabled']=!0x1;
_0x30638a=_0xacf1e8['getContext']('2d');
ig['System']['scaleMode'](_0xacf1e8,_0x30638a);
_0x4af579=ig['system']['context'];
ig['system']['context']=_0x30638a;
for(_0x30638a=0x0;
_0x30638a<_0x1c5051;
_0x30638a++)for(var _0x5440cd=0x0;
_0x5440cd<_0x4bce40;
_0x5440cd++)if(_0x30638a+_0x28b4b6<this['width']&&_0x5440cd+_0x4f08a9<this['height']){
var _0x2d0273=this['data'][_0x5440cd+_0x4f08a9][_0x30638a+_0x28b4b6];
_0x2d0273&&this['tiles']['drawTile'](_0x30638a*this['tilesize']-_0x576c49,_0x5440cd*this['tilesize']-_0x300f5e,_0x2d0273-0x1,this['tilesize']);

}ig['system']['context']=_0x4af579;
return _0xacf1e8;

},'draw':function(){
this['tiles']['loaded']&&this['enabled']&&(this['preRender']?this['drawPreRendered']():this['drawTiled']());

},'drawPreRendered':function(){
this['preRenderedChunks']||this['preRenderMapToChunks']();
var _0x2e5f34=ig['system']['getDrawPos'](this['scroll']['x']),_0x10fc09=ig['system']['getDrawPos'](this['scroll']['y']);
if(this['repeat'])var _0xc6b9b3=this['width']*this['tilesize']*ig['system']['scale'],_0x2e5f34=(_0x2e5f34%_0xc6b9b3+_0xc6b9b3)%_0xc6b9b3,_0xc6b9b3=this['height']*this['tilesize']*ig['system']['scale'],_0x10fc09=(_0x10fc09%_0xc6b9b3+_0xc6b9b3)%_0xc6b9b3;
var _0xc6b9b3=Math['max'](Math['floor'](_0x2e5f34/this['chunkSize']),0x0),_0x4b98e0=Math['max'](Math['floor'](_0x10fc09/this['chunkSize']),0x0),_0x26a045=Math['ceil']((_0x2e5f34+ig['system']['realWidth'])/this['chunkSize']),_0x13c1fa=Math['ceil']((_0x10fc09+ig['system']['realHeight'])/this['chunkSize']),_0x4bf34f=this['preRenderedChunks'][0x0]['length'],_0x129865=this['preRenderedChunks']['length'];
this['repeat']||(_0x26a045=Math['min'](_0x26a045,_0x4bf34f),_0x13c1fa=Math['min'](_0x13c1fa,_0x129865));
for(var _0x23b4f0=0x0;
_0x4b98e0<_0x13c1fa;
_0x4b98e0++){
for(var _0x10503e=0x0,_0x302028=_0xc6b9b3;
_0x302028<_0x26a045;
_0x302028++){
var _0x279257=this['preRenderedChunks'][_0x4b98e0%_0x129865][_0x302028%_0x4bf34f],_0x49a314=-_0x2e5f34+_0x302028*this['chunkSize']-_0x10503e,_0x18b87=-_0x10fc09+_0x4b98e0*this['chunkSize']-_0x23b4f0;
ig['system']['context']['drawImage'](_0x279257,_0x49a314,_0x18b87);
ig['Image']['drawCount']++;
this['debugChunks']&&(ig['system']['context']['strokeStyle']='#f0f',ig['system']['context']['strokeRect'](_0x49a314,_0x18b87,this['chunkSize'],this['chunkSize']));
this['repeat']&&_0x279257['width']<this['chunkSize']&&_0x49a314+_0x279257['width']<ig['system']['realWidth']&&(_0x10503e+=this['chunkSize']-_0x279257['width'],_0x26a045++);

}this['repeat']&&_0x279257['height']<this['chunkSize']&&_0x18b87+_0x279257['height']<ig['system']['realHeight']&&(_0x23b4f0+=this['chunkSize']-_0x279257['height'],_0x13c1fa++);

}
},'drawTiled':function(){
for(var _0x2b2bff=0x0,_0x986a47=null,_0x2464aa=(this['scroll']['x']/this['tilesize'])['toInt'](),_0x2f0b45=(this['scroll']['y']/this['tilesize'])['toInt'](),_0x3f783d=this['scroll']['x']%this['tilesize'],_0x16695e=this['scroll']['y']%this['tilesize'],_0x1681d3=-_0x3f783d-this['tilesize'],_0x3f783d=ig['system']['width']+this['tilesize']-_0x3f783d,_0x12bc26=ig['system']['height']+this['tilesize']-_0x16695e,_0xffcc22=-0x1,_0x16695e=-_0x16695e-this['tilesize'];
_0x16695e<_0x12bc26;
_0xffcc22++,_0x16695e+=this['tilesize']){
var _0x1ef67b=_0xffcc22+_0x2f0b45;
if(_0x1ef67b>=this['height']||0x0>_0x1ef67b){
if(!this['repeat'])continue;
_0x1ef67b=(_0x1ef67b%this['height']+this['height'])%this['height'];

}for(var _0x4cae5d=-0x1,_0x162e54=_0x1681d3;
_0x162e54<_0x3f783d;
_0x4cae5d++,_0x162e54+=this['tilesize']){
_0x2b2bff=_0x4cae5d+_0x2464aa;
if(_0x2b2bff>=this['width']||0x0>_0x2b2bff){
if(!this['repeat'])continue;
_0x2b2bff=(_0x2b2bff%this['width']+this['width'])%this['width'];

}if(_0x2b2bff=this['data'][_0x1ef67b][_0x2b2bff])(_0x986a47=this['anims'][_0x2b2bff-0x1])?_0x986a47['draw'](_0x162e54,_0x16695e):this['tiles']['drawTile'](_0x162e54,_0x16695e,_0x2b2bff-0x1,this['tilesize']);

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

},'loadLevel':function(_0x172341){
this['screen']={
'x':0x0,'y':0x0
};
this['entities']=[];
this['namedEntities']={

};
for(var _0x28b935=0x0;
_0x28b935<_0x172341['entities']['length'];
_0x28b935++){
var _0x22559e=_0x172341['entities'][_0x28b935];
this['spawnEntity'](_0x22559e['type'],_0x22559e['x'],_0x22559e['y'],_0x22559e['settings']);

}this['sortEntities']();
this['collisionMap']=ig['CollisionMap']['staticNoCollision'];
this['backgroundMaps']=[];
for(_0x28b935=0x0;
_0x28b935<_0x172341['layer']['length'];
_0x28b935++)if(_0x22559e=_0x172341['layer'][_0x28b935],'collision'==_0x22559e['name'])this['collisionMap']=new ig['CollisionMap'](_0x22559e['tilesize'],_0x22559e['data']);
else{
var _0x4cbb6c=new ig['BackgroundMap'](_0x22559e['tilesize'],_0x22559e['data'],_0x22559e['tilesetName']);
_0x4cbb6c['anims']=this['backgroundAnims'][_0x22559e['tilesetName']]||{

};
_0x4cbb6c['repeat']=_0x22559e['repeat'];
_0x4cbb6c['distance']=_0x22559e['distance'];
_0x4cbb6c['foreground']=!!_0x22559e['foreground'];
_0x4cbb6c['preRender']=!!_0x22559e['preRender'];
_0x4cbb6c['name']=_0x22559e['name'];
this['backgroundMaps']['push'](_0x4cbb6c);

}for(_0x28b935=0x0;
_0x28b935<this['entities']['length'];
_0x28b935++)this['entities'][_0x28b935]['ready']();

},'loadLevelDeferred':function(_0x521492){
this['_levelToLoad']=_0x521492;

},'getMapByName':function(_0xbf3b5e){
if('collision'==_0xbf3b5e)return this['collisionMap'];
for(var _0x53a6f6=0x0;
_0x53a6f6<this['backgroundMaps']['length'];
_0x53a6f6++)if(this['backgroundMaps'][_0x53a6f6]['name']==_0xbf3b5e)return this['backgroundMaps'][_0x53a6f6];
return null;

},'getEntityByName':function(_0x5b5197){
return this['namedEntities'][_0x5b5197];

},'getEntitiesByType':function(_0x1eeb13){
_0x1eeb13='string'===typeof _0x1eeb13?ig['global'][_0x1eeb13]:_0x1eeb13;
for(var _0xa24c24=[],_0x597e40=0x0;
_0x597e40<this['entities']['length'];
_0x597e40++){
var _0x37ffd7=this['entities'][_0x597e40];
_0x37ffd7 instanceof _0x1eeb13&&!_0x37ffd7['_killed']&&_0xa24c24['push'](_0x37ffd7);

}return _0xa24c24;

},'spawnEntity':function(_0x871491,_0x22f77b,_0x233a87,_0x1cc03a){
var _0x3f1502='string'===typeof _0x871491?ig['global'][_0x871491]:_0x871491;
if(!_0x3f1502)throw'Can\x27t\x20spawn\x20entity\x20of\x20type\x20'+_0x871491;
_0x871491=new _0x3f1502(_0x22f77b,_0x233a87,_0x1cc03a||{

});
this['entities']['push'](_0x871491);
_0x871491['name']&&(this['namedEntities'][_0x871491['name']]=_0x871491);
return _0x871491;

},'sortEntities':function(){
this['entities']['sort'](this['sortBy']);

},'sortEntitiesDeferred':function(){
this['_doSortEntities']=!0x0;

},'removeEntity':function(_0x473cd7){
_0x473cd7['name']&&delete this['namedEntities'][_0x473cd7['name']];
_0x473cd7['_killed']=!0x0;
_0x473cd7['type']=ig['Entity']['TYPE']['NONE'];
_0x473cd7['checkAgainst']=ig['Entity']['TYPE']['NONE'];
_0x473cd7['collides']=ig['Entity']['COLLIDES']['NEVER'];
this['_deferredKill']['push'](_0x473cd7);

},'run':function(){
this['update']();
this['draw']();

},'update':function(){
this['_levelToLoad']&&(this['loadLevel'](this['_levelToLoad']),this['_levelToLoad']=null);
this['updateEntities']();
this['checkEntities']();
for(var _0x13c7c3=0x0;
_0x13c7c3<this['_deferredKill']['length'];
_0x13c7c3++)this['_deferredKill'][_0x13c7c3]['erase'](),this['entities']['erase'](this['_deferredKill'][_0x13c7c3]);
this['_deferredKill']=[];
if(this['_doSortEntities']||this['autoSort'])this['sortEntities'](),this['_doSortEntities']=!0x1;
for(var _0x410e2f in this['backgroundAnims']){
var _0x13c7c3=this['backgroundAnims'][_0x410e2f],_0x2275ba;
for(_0x2275ba in _0x13c7c3)_0x13c7c3[_0x2275ba]['update']();

}
},'updateEntities':function(){
for(var _0x10d425=0x0;
_0x10d425<this['entities']['length'];
_0x10d425++){
var _0x12bc8b=this['entities'][_0x10d425];
_0x12bc8b['_killed']||_0x12bc8b['update']();

}
},'draw':function(){
this['clearColor']&&ig['system']['clear'](this['clearColor']);
this['_rscreen']['x']=ig['system']['getDrawPos'](this['screen']['x'])/ ig['system']['scale'];
this['_rscreen']['y']=ig['system']['getDrawPos'](this['screen']['y'])/ ig['system']['scale'];
var _0x38cd07;
for(_0x38cd07=0x0;
_0x38cd07<this['backgroundMaps']['length'];
_0x38cd07++){
var _0xac4f94=this['backgroundMaps'][_0x38cd07];
if(_0xac4f94['foreground'])break;
_0xac4f94['setScreenPos'](this['screen']['x'],this['screen']['y']);
_0xac4f94['draw']();

}this['drawEntities']();
for(_0x38cd07;
_0x38cd07<this['backgroundMaps']['length'];
_0x38cd07++)_0xac4f94=this['backgroundMaps'][_0x38cd07],_0xac4f94['setScreenPos'](this['screen']['x'],this['screen']['y']),_0xac4f94['draw']();

},'drawEntities':function(){
for(var _0x3670fb=0x0;
_0x3670fb<this['entities']['length'];
_0x3670fb++)this['entities'][_0x3670fb]['draw']();

},'checkEntities':function(){
for(var _0x213725={

},_0x30e12f=0x0;
_0x30e12f<this['entities']['length'];
_0x30e12f++){
var _0x5743e4=this['entities'][_0x30e12f];
if(!(_0x5743e4['type']==ig['Entity']['TYPE']['NONE']&&_0x5743e4['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x5743e4['collides']==ig['Entity']['COLLIDES']['NEVER']))for(var _0x1cac69={

},_0x100ac8=Math['floor'](_0x5743e4['pos']['y']/this['cellSize']),_0x3fce98=Math['floor']((_0x5743e4['pos']['x']+_0x5743e4['size']['x'])/this['cellSize'])+0x1,_0x1a626a=Math['floor']((_0x5743e4['pos']['y']+_0x5743e4['size']['y'])/this['cellSize'])+0x1,_0x27c600=Math['floor'](_0x5743e4['pos']['x']/this['cellSize']);
_0x27c600<_0x3fce98;
_0x27c600++)for(var _0x1404a2=_0x100ac8;
_0x1404a2<_0x1a626a;
_0x1404a2++)if(_0x213725[_0x27c600])if(_0x213725[_0x27c600][_0x1404a2]){
for(var _0x3c5422=_0x213725[_0x27c600][_0x1404a2],_0x169c61=0x0;
_0x169c61<_0x3c5422['length'];
_0x169c61++)_0x5743e4['touches'](_0x3c5422[_0x169c61])&&!_0x1cac69[_0x3c5422[_0x169c61]['id']]&&(_0x1cac69[_0x3c5422[_0x169c61]['id']]=!0x0,ig['Entity']['checkPair'](_0x5743e4,_0x3c5422[_0x169c61]));
_0x3c5422['push'](_0x5743e4);

}else _0x213725[_0x27c600][_0x1404a2]=[_0x5743e4];
else _0x213725[_0x27c600]={

},_0x213725[_0x27c600][_0x1404a2]=[_0x5743e4];

}
}
});
ig['Game']['SORT']={
'Z_INDEX':function(_0x397cc6,_0x5ba585){
return _0x397cc6['zIndex']-_0x5ba585['zIndex'];

},'POS_X':function(_0x57a629,_0x1e078c){
return _0x57a629['pos']['x']+_0x57a629['size']['x']-(_0x1e078c['pos']['x']+_0x1e078c['size']['x']);

},'POS_Y':function(_0x34c323,_0x3df003){
return _0x34c323['pos']['y']+_0x34c323['size']['y']-(_0x3df003['pos']['y']+_0x3df003['size']['y']);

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
'CRISP':function(_0x88d663,_0x527271){
_0x527271['imageSmoothingEnabled']=_0x527271['msImageSmoothingEnabled']=_0x527271['mozImageSmoothingEnabled']=_0x527271['oImageSmoothingEnabled']=!0x1;
_0x88d663['style']['imageRendering']='-moz-crisp-edges';
_0x88d663['style']['imageRendering']='-o-crisp-edges';
_0x88d663['style']['imageRendering']='-webkit-optimize-contrast';
_0x88d663['style']['imageRendering']='crisp-edges';
_0x88d663['style']['msInterpolationMode']='nearest-neighbor';

},'SMOOTH':function(_0x1a0a22,_0x5b1746){
_0x5b1746['imageSmoothingEnabled']=_0x5b1746['msImageSmoothingEnabled']=_0x5b1746['mozImageSmoothingEnabled']=_0x5b1746['oImageSmoothingEnabled']=!0x0;
_0x1a0a22['style']['imageRendering']='';
_0x1a0a22['style']['msInterpolationMode']='';

}
},ig['System']['scaleMode']=ig['System']['SCALE']['SMOOTH']);

});
ig['baked']=!0x0;
ig['module']('plugins.patches.windowfocus-onMouseDown-patch')['requires']('impact.input')['defines'](function(){
var _0x5898f0=!0x1;
try{
_0x5898f0=window['self']!==window['top'],!0x1===_0x5898f0&&(_0x5898f0=0x0<window['frames']['length']);

}catch(_0x3201d0){
_0x5898f0=!0x0;

}ig['Input']['inject']({
'keydown':function(_0x2aff9d){
var _0xf5ce2f=_0x2aff9d['target']['tagName'];
if(!('INPUT'==_0xf5ce2f||'TEXTAREA'==_0xf5ce2f))if(_0xf5ce2f='keydown'==_0x2aff9d['type']?_0x2aff9d['keyCode']:0x2==_0x2aff9d['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1'],_0x5898f0&&0x0>_0xf5ce2f&&window['focus'](),('touchstart'==_0x2aff9d['type']||'mousedown'==_0x2aff9d['type'])&&this['mousemove'](_0x2aff9d),_0xf5ce2f=this['bindings'][_0xf5ce2f])this['actions'][_0xf5ce2f]=!0x0,this['locks'][_0xf5ce2f]||(this['presses'][_0xf5ce2f]=!0x0,this['locks'][_0xf5ce2f]=!0x0),_0x2aff9d['stopPropagation'](),_0x2aff9d['preventDefault']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.patches.input-patch')['requires']('impact.input')['defines'](function(){
ig['Input']['inject']({
'mousemove':function(_0x580e09){
var _0x4f2d4d=ig['system']['scale']*(ig['system']['realWidth']/ ig['system']['realWidth']),_0x4667ce={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x4667ce=ig['system']['canvas']['getBoundingClientRect']());
_0x580e09=_0x580e09['touches']?_0x580e09['touches'][0x0]:_0x580e09;
this['mouse']['x']=(_0x580e09['clientX']-_0x4667ce['left'])/_0x4f2d4d;
this['mouse']['y']=(_0x580e09['clientY']-_0x4667ce['top'])/_0x4f2d4d;
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x6ca395){

}
},'keyup':function(_0x59ec79){
var _0x1bb91d=_0x59ec79['target']['tagName'];
if(!('INPUT'==_0x1bb91d||'TEXTAREA'==_0x1bb91d))if(_0x1bb91d=this['bindings']['keyup'==_0x59ec79['type']?_0x59ec79['keyCode']:0x2==_0x59ec79['button']?ig['KEY']['MOUSE2']:ig['KEY']['MOUSE1']]){
this['delayedKeyup'][_0x1bb91d]=!0x0;
_0x59ec79['stopPropagation']();
_0x59ec79['preventDefault']();
if(ig['visibilityHandler'])ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0xaf0562){

}
}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-info')['requires']('impact.impact')['defines'](function(){
ig['FontInfo']=ig['Class']['extend']({
'fonts':[{
'name':'junegull','source':'media/fonts/junegull'
}],'init':function(){
this['registerCssFont']();

},'registerCssFont':function(){
if(0x0<this['fonts']['length']){
var _0x2b0bcf=document['createElement']('style');
_0x2b0bcf['type']='text/css';
for(var _0x198397='',_0x2cfc88=0x0;
_0x2cfc88<this['fonts']['length'];
_0x2cfc88++)var _0x5e9ff0=this['fonts'][_0x2cfc88],_0x198397=_0x198397+('@font-face\x20{
font-family:\x20\x27'+_0x5e9ff0['name']+'\x27;
src:\x20url(\x27'+_0x5e9ff0['source']+'.ttf\x27)\x20format(\x27truetype\x27)
}');
_0x2b0bcf['appendChild'](document['createTextNode'](_0x198397));
document['head']['appendChild'](_0x2b0bcf);

}
},'isValid':function(){
for(var _0x21b8f5=0x0;
_0x21b8f5<this['fonts']['length'];
_0x21b8f5++)if(!this['_isValidName'](this['fonts'][_0x21b8f5]['source']))return!0x1;
return!0x0;

},'_isValidName':function(_0xafa1ac){
return-0x1==_0xafa1ac['search'](/^[a-z0-9-\/]+$/)?!0x1:!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.font.font-loader')['requires']('impact.impact','plugins.font.font-info','impact.loader')['defines'](function(){
ig['FontLoader']=ig['Class']['extend']({
'fontInfo':new ig['FontInfo'](),'onload':!0x1,'onerror':!0x1,'init':function(_0x49c75e,_0x5ac670){
this['onload']=_0x49c75e;
this['onerror']=_0x5ac670;

},'load':function(){
this['fontInfo']['isValid']()?this['_loadByLib']():console['error']('Only\x20lowercased\x20alphanumeric\x20and\x20dash\x20are\x20allowed\x20for\x20font\x20file\x20name!.\x20Please\x20check\x20the\x20font\x20path');

},'_loadByLib':function(){
for(var _0x3b2a67=[],_0x4a314b=0x0;
_0x4a314b<this['fontInfo']['fonts']['length'];
_0x4a314b++){
var _0x50fdc0=new FontFaceObserver(this['fontInfo']['fonts'][_0x4a314b]['name']);
_0x3b2a67['push'](_0x50fdc0['load']());

}Promise['all'](_0x3b2a67)['then'](this['onload'])['catch'](this['onerror']);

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

},'addEvent':function(_0xd3a754,_0x43b7f6,_0x2d8439,_0x561c59){
if(this['JQUERYAVAILABLE'])_0xd3a754['on'](_0x43b7f6,_0x2d8439);
else _0xd3a754['addEventListener'](_0x43b7f6,_0x2d8439,_0x561c59);

},'create':function(_0x1d59e4){
return this['JQUERYAVAILABLE']?$('<'+_0x1d59e4+'>'):ig['$new'](_0x1d59e4);

},'getElementByClass':function(_0x54f9bb){
return this['JQUERYAVAILABLE']?$('.'+_0x54f9bb):document['getElementsByClassName'](_0x54f9bb);

},'getElementById':function(_0x3a736f){
return this['JQUERYAVAILABLE']?0x0<$(_0x3a736f)['length']?$(_0x3a736f):null:ig['$'](_0x3a736f);

},'appendChild':function(_0x25235d,_0x3bac63){
this['JQUERYAVAILABLE']?_0x25235d['append'](_0x3bac63):_0x25235d['appendChild'](_0x3bac63);

},'appendToBody':function(_0x290ae6){
this['JQUERYAVAILABLE']?$('body')['append'](_0x290ae6):document['body']['appendChild'](_0x290ae6);

},'resize':function(_0x2f4c51,_0x3b61d6,_0x16f7a9){
if(this['JQUERYAVAILABLE'])_0x2f4c51['width'](_0x3b61d6['toFixed'](0x2)),_0x2f4c51['height'](_0x16f7a9['toFixed'](0x2));
else{
var _0x143a6b=_0x2f4c51['style']['visibility'];
_0x3b61d6='width:'+_0x3b61d6['toFixed'](0x2)+'px;
\x20height:'+_0x16f7a9['toFixed'](0x2)+'px;
';
this['attr'](_0x2f4c51,'style',_0x3b61d6);
_0x2f4c51['style']['visibility']=_0x143a6b;

}
},'resizeOffsetLeft':function(_0x231e57,_0x2b43fe,_0x5d1d4b,_0x5a5649){
if(this['JQUERYAVAILABLE'])_0x231e57['width'](_0x2b43fe['toFixed'](0x2)),_0x231e57['height'](_0x5d1d4b['toFixed'](0x2)),_0x231e57['css']('left',_0x5a5649);
else{
var _0x4fb8e5=_0x231e57['style']['visibility'];
_0x2b43fe='width:'+_0x2b43fe['toFixed'](0x2)+'px;
\x20height:'+_0x5d1d4b['toFixed'](0x2)+'px;
\x20left:\x20'+_0x5a5649['toFixed'](0x2)+'px;
';
this['attr'](_0x231e57,'style',_0x2b43fe);
_0x231e57['style']['visibility']=_0x4fb8e5;

}
},'resizeOffset':function(_0x560b27,_0x17d0e4,_0x51c4bd,_0x516627,_0x5e172f){
if(this['JQUERYAVAILABLE'])_0x560b27['width'](_0x17d0e4['toFixed'](0x2)),_0x560b27['height'](_0x51c4bd['toFixed'](0x2)),_0x560b27['css']('left',_0x516627),_0x560b27['css']('top',_0x5e172f);
else{
var _0x8fcd06=_0x560b27['style']['visibility'];
_0x17d0e4='width:'+_0x17d0e4['toFixed'](0x2)+'px;
\x20height:'+_0x51c4bd['toFixed'](0x2)+'px;
\x20left:\x20'+_0x516627['toFixed'](0x2)+'px;
\x20top:\x20'+_0x5e172f['toFixed'](0x2)+'px;
';
this['attr'](_0x560b27,'style',_0x17d0e4);
_0x560b27['style']['visibility']=_0x8fcd06;

}
},'css':function(_0x54dc3d,_0x4cd047){
if(this['JQUERYAVAILABLE'])_0x54dc3d['css'](_0x4cd047);
else{
var _0x4df1f7='',_0x2593de;
for(_0x2593de in _0x4cd047)_0x4df1f7+=_0x2593de+':'+_0x4cd047[_0x2593de]+';
';
this['attr'](_0x54dc3d,'style',_0x4df1f7);

}
},'getOffsets':function(_0x2d1075){
return this['JQUERYAVAILABLE']?(_0x2d1075=_0x2d1075['offset'](),{
'left':_0x2d1075['left'],'top':_0x2d1075['top']
}):{
'left':_0x2d1075['offsetLeft'],'top':_0x2d1075['offsetTop']
};

},'attr':function(_0xb3dfd8,_0x24a482,_0x4025c1){
if('undefined'===typeof _0x4025c1)return this['JQUERYAVAILABLE']?_0xb3dfd8['attr'](_0x24a482):_0xb3dfd8['getAttribute'](_0x24a482);
this['JQUERYAVAILABLE']?_0xb3dfd8['attr'](_0x24a482,_0x4025c1):_0xb3dfd8['setAttribute'](_0x24a482,_0x4025c1);

},'show':function(_0xbb6bbc){
_0xbb6bbc&&'undefined'!==typeof _0xbb6bbc&&(this['JQUERYAVAILABLE']?(_0xbb6bbc['show'](),_0xbb6bbc['css']('visibility','visible')):_0xbb6bbc&&(_0xbb6bbc['style']?_0xbb6bbc['style']['visibility']='visible':_0xbb6bbc[0x0]&&(_0xbb6bbc[0x0]['style']['visibility']='visible')));

},'hide':function(_0x41e82e){
_0x41e82e&&'undefined'!==typeof _0x41e82e&&(this['JQUERYAVAILABLE']?(_0x41e82e['hide'](),_0x41e82e['css']('visibility','hidden')):_0x41e82e&&(_0x41e82e['style']?_0x41e82e['style']['visibility']='hidden':_0x41e82e[0x0]&&(_0x41e82e[0x0]['style']['visibility']='hidden')));

},'getQueryVariable':function(_0x567b64){
for(var _0x4182c4=window['location']['search']['substring'](0x1)['split']('&'),_0x122781=0x0;
_0x122781<_0x4182c4['length'];
_0x122781++){
var _0x1d7535=_0x4182c4[_0x122781]['split']('=');
if(decodeURIComponent(_0x1d7535[0x0])==_0x567b64)return decodeURIComponent(_0x1d7535[0x1]);

}
},'forcedDeviceDetection':function(){
var _0x5b918c=this['getQueryVariable']('device');
if(_0x5b918c)switch(_0x5b918c){
case'mobile':console['log']('serving\x20mobile\x20version\x20...');
ig['ua']['mobile']=!0x0;
break;
case'desktop':console['log']('serving\x20desktop\x20version\x20...');
ig['ua']['mobile']=!0x1;
break;
default:console['log']('serving\x20universal\x20version\x20...');

}else console['log']('serving\x20universal\x20version\x20...');

},'forcedDeviceRotation':function(){
var _0x12d748=this['getQueryVariable']('force-rotate');
if(_0x12d748)switch(_0x12d748){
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
Vector2=function(_0x140c62,_0x2aaa56){
this['x']=_0x140c62||0x0;
this['y']=_0x2aaa56||0x0;

};
Vector2['prototype']={
'valType':'number','neg':function(){
this['x']=-this['x'];
this['y']=-this['y'];
return this;

},'row':function(_0x2ecbd4){
typeof _0x2ecbd4===this['valType']&&(this['y']=_0x2ecbd4);
return this['y'];

},'col':function(_0x51359a){
typeof _0x51359a===this['valType']&&(this['x']=_0x51359a);
return this['x'];

},'add':function(_0x3fe4a2){
_0x3fe4a2 instanceof Vector2?(this['x']+=_0x3fe4a2['x'],this['y']+=_0x3fe4a2['y']):(this['x']+=_0x3fe4a2,this['y']+=_0x3fe4a2);
return this;

},'sub':function(_0x7d2f3c){
_0x7d2f3c instanceof Vector2?(this['x']-=_0x7d2f3c['x'],this['y']-=_0x7d2f3c['y']):(this['x']-=_0x7d2f3c,this['y']-=_0x7d2f3c);
return this;

},'mul':function(_0x85a465){
_0x85a465 instanceof Vector2?(this['x']*=_0x85a465['x'],this['y']*=_0x85a465['y']):(this['x']*=_0x85a465,this['y']*=_0x85a465);
return this;

},'div':function(_0x2a294c){
_0x2a294c instanceof Vector2?(0x0!=_0x2a294c['x']&&(this['x']/=_0x2a294c['x']),0x0!=_0x2a294c['y']&&(this['y']/=_0x2a294c['y'])):0x0!=_0x2a294c&&(this['x']/=_0x2a294c,this['y']/=_0x2a294c);
return this;

},'equals':function(_0x44ae69){
return this['x']==_0x44ae69['x']&&this['y']==_0x44ae69['y'];

},'dot':function(_0x5b5e53){
return this['x']*_0x5b5e53['x']+this['y']*_0x5b5e53['y'];

},'cross':function(_0x307c12){
return this['x']*_0x307c12['y']-this['y']*_0x307c12['x'];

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

},'angleTo':function(_0x41c7a1){
return Math['acos'](this['dot'](_0x41c7a1)/(this['length']()*_0x41c7a1['length']()));

},'toArray':function(_0x5942ff){
return[this['x'],this['y']]['slice'](0x0,_0x5942ff||0x2);

},'clone':function(){
return new Vector2(this['x'],this['y']);

},'set':function(_0x401f8d,_0x5ec083){
this['x']=_0x401f8d;
this['y']=_0x5ec083;
return this;

},'unit':function(){
var _0x126b3f=this['length']();
if(0x0<_0x126b3f)return new Vector2(this['x']/_0x126b3f,this['y']/_0x126b3f);
throw'Divide\x20by\x200\x20error\x20in\x20unitVector\x20function\x20of\x20vector:'+this;

},'turnRight':function(){
var _0x3e3555=this['x'];
this['x']=-this['y'];
this['y']=_0x3e3555;
return this;

},'turnLeft':function(){
var _0x31b938=this['x'];
this['x']=this['y'];
this['y']=-_0x31b938;
return this;

},'rotate':function(_0x347a06){
var _0x2c06e0=this['clone']();
this['x']=_0x2c06e0['x']*Math['cos'](_0x347a06)-_0x2c06e0['y']*Math['sin'](_0x347a06);
this['y']=_0x2c06e0['x']*Math['sin'](_0x347a06)+_0x2c06e0['y']*Math['cos'](_0x347a06);
return this;

}
};
Vector2['negative']=function(_0x4c013d){
return new Vector2(-_0x4c013d['x'],-_0x4c013d['y']);

};
Vector2['add']=function(_0x3f0a53,_0x5f4424){
return _0x5f4424 instanceof Vector2?new Vector2(_0x3f0a53['x']+_0x5f4424['x'],_0x3f0a53['y']+_0x5f4424['y']):new Vector2(_0x3f0a53['x']+v,_0x3f0a53['y']+v);

};
Vector2['subtract']=function(_0x1d368f,_0x49cd80){
return _0x49cd80 instanceof Vector2?new Vector2(_0x1d368f['x']-_0x49cd80['x'],_0x1d368f['y']-_0x49cd80['y']):new Vector2(_0x1d368f['x']-v,_0x1d368f['y']-v);

};
Vector2['multiply']=function(_0x2c23c5,_0x5b9011){
return _0x5b9011 instanceof Vector2?new Vector2(_0x2c23c5['x']*_0x5b9011['x'],_0x2c23c5['y']*_0x5b9011['y']):new Vector2(_0x2c23c5['x']*v,_0x2c23c5['y']*v);

};
Vector2['divide']=function(_0x3d095d,_0x314af6){
return _0x314af6 instanceof Vector2?new Vector2(_0x3d095d['x']/_0x314af6['x'],_0x3d095d['y']/_0x314af6['y']):new Vector2(_0x3d095d['x']/v,_0x3d095d['y']/v);

};
Vector2['equals']=function(_0x4cff60,_0x504325){
return _0x4cff60['x']==_0x504325['x']&&_0x4cff60['y']==_0x504325['y'];

};
Vector2['dot']=function(_0x29328e,_0x5aee6b){
return _0x29328e['x']*_0x5aee6b['x']+_0x29328e['y']*_0x5aee6b['y'];

};
Vector2['cross']=function(_0x2f2e81,_0x5e2956){
return _0x2f2e81['x']*_0x5e2956['y']-_0x2f2e81['y']*_0x5e2956['x'];

};

});
ig['baked']=!0x0;
ig['module']('plugins.handlers.size-handler')['requires']('plugins.data.vector')['defines'](function(){
ig['SizeHandler']=ig['Class']['extend']({
'portraitMode':!0x0,'disableStretchToFitOnMobileFlag':!0x1,'enableStretchToFitOnAntiPortraitModeFlag':!0x0,'enableScalingLimitsOnMobileFlag':!0x1,'minScalingOnMobile':0x0,'maxScalingOnMobile':0x1,'enableStretchToFitOnDesktopFlag':!0x1,'enableScalingLimitsOnDesktopFlag':!0x1,'minScalingOnDesktop':0x0,'maxScalingOnDesktop':0x1,'desktop':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x21c,0x3c0)
},'mobile':{
'actualSize':new Vector2(window['innerWidth'],window['innerHeight']),'actualResolution':new Vector2(0x21c,0x3c0)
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
},'init':function(_0x3d6e5a){
this['domHandler']=_0x3d6e5a;
if('undefined'===typeof _0x3d6e5a)throw'undefined\x20Dom\x20Handler\x20for\x20Size\x20Handler';
this['sizeCalcs']();
this['eventListenerSetup']();
this['samsungFix']();

},'sizeCalcs':function(){
this['windowSize']=new Vector2(window['innerWidth'],window['innerHeight']);
if(ig['ua']['mobile']){
this['mobile']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']);
var _0x5ec031=new Vector2(this['mobile']['actualResolution']['x'],this['mobile']['actualResolution']['y']);
this['scaleRatioMultiplier']=new Vector2(this['mobile']['actualSize']['x']/_0x5ec031['x'],this['mobile']['actualSize']['y']/_0x5ec031['y']);
if(this['disableStretchToFitOnMobileFlag']){
var _0x35ab8b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']);
this['enableScalingLimitsOnMobileFlag']&&(_0x35ab8b=_0x35ab8b['limit'](this['minScalingOnMobile'],this['maxScalingOnMobile']));
this['mobile']['actualSize']['x']=_0x5ec031['x']*_0x35ab8b;
this['mobile']['actualSize']['y']=_0x5ec031['y']*_0x35ab8b;
this['scaleRatioMultiplier']['x']=_0x35ab8b;
this['scaleRatioMultiplier']['y']=_0x35ab8b;

}else this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1;

}else this['desktop']['actualSize']=new Vector2(window['innerWidth'],window['innerHeight']),_0x5ec031=new Vector2(this['desktop']['actualResolution']['x'],this['desktop']['actualResolution']['y']),this['scaleRatioMultiplier']=new Vector2(this['desktop']['actualSize']['x']/_0x5ec031['x'],this['desktop']['actualSize']['y']/_0x5ec031['y']),this['enableStretchToFitOnDesktopFlag']?(this['sizeRatio']['x']=this['scaleRatioMultiplier']['x'],this['sizeRatio']['y']=this['scaleRatioMultiplier']['y'],this['scaleRatioMultiplier']['x']=0x1,this['scaleRatioMultiplier']['y']=0x1):(_0x35ab8b=Math['min'](this['scaleRatioMultiplier']['x'],this['scaleRatioMultiplier']['y']),this['enableScalingLimitsOnDesktopFlag']&&(_0x35ab8b=_0x35ab8b['limit'](this['minScalingOnDesktop'],this['maxScalingOnDesktop'])),this['desktop']['actualSize']['x']=_0x5ec031['x']*_0x35ab8b,this['desktop']['actualSize']['y']=_0x5ec031['y']*_0x35ab8b,this['scaleRatioMultiplier']['x']=_0x35ab8b,this['scaleRatioMultiplier']['y']=_0x35ab8b);

},'resizeLayers':function(){
for(var _0x1d04db=0x0;
_0x1d04db<this['coreDivsToResize']['length'];
_0x1d04db++){
var _0x1e8835=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x1d04db]);
if(ig['ua']['mobile'])if(this['disableStretchToFitOnMobileFlag']){
var _0x324590=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['mobile']['actualSize']['x']/0x2),_0x27e669=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['mobile']['actualSize']['y']/0x2);
0x0>_0x324590&&(_0x324590=0x0);
0x0>_0x27e669&&(_0x27e669=0x0);
ig['domHandler']['resizeOffset'](_0x1e8835,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']),_0x324590,_0x27e669);
var _0x268859=!0x1;
if(this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'])if(this['enableStretchToFitOnAntiPortraitModeFlag'])ig['domHandler']['resizeOffset'](_0x1e8835,Math['floor'](window['innerWidth']),Math['floor'](window['innerHeight']),0x0,0x0);
else{
var _0x268859=new Vector2(window['innerWidth']/this['mobile']['actualResolution']['y'],window['innerHeight']/this['mobile']['actualResolution']['x']),_0x324590=Math['min'](_0x268859['x'],_0x268859['y']),_0x268859=this['mobile']['actualResolution']['y']*_0x324590,_0x383dae=this['mobile']['actualResolution']['x']*_0x324590,_0x324590=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-_0x268859/0x2),_0x27e669=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-_0x383dae/0x2);
0x0>_0x324590&&(_0x324590=0x0);
0x0>_0x27e669&&(_0x27e669=0x0);
ig['domHandler']['resizeOffset'](_0x1e8835,Math['floor'](_0x268859),Math['floor'](_0x383dae),_0x324590,_0x27e669);

}
}else ig['domHandler']['resize'](_0x1e8835,Math['floor'](ig['sizeHandler']['mobile']['actualSize']['x']),Math['floor'](ig['sizeHandler']['mobile']['actualSize']['y']));
else this['enableStretchToFitOnDesktopFlag']?ig['domHandler']['resize'](_0x1e8835,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y'])):(_0x324590=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x27e669=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2),0x0>_0x324590&&(_0x324590=0x0),0x0>_0x27e669&&(_0x27e669=0x0),ig['domHandler']['resizeOffset'](_0x1e8835,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x324590,_0x27e669));

}for(var _0x464bac in this['adsToResize'])_0x1d04db=ig['domHandler']['getElementById']('#'+_0x464bac),_0x1e8835=ig['domHandler']['getElementById']('#'+_0x464bac+'-Box'),_0x268859=(window['innerWidth']-this['adsToResize'][_0x464bac]['box-width'])/0x2+'px',_0x324590=(window['innerHeight']-this['adsToResize'][_0x464bac]['box-height'])/0x2+'px',_0x1d04db&&ig['domHandler']['css'](_0x1d04db,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x1e8835&&ig['domHandler']['css'](_0x1e8835,{
'left':_0x268859,'top':_0x324590
});
_0x1d04db=ig['domHandler']['getElementById']('#canvas');
_0x1e8835=ig['domHandler']['getOffsets'](_0x1d04db);
_0x1d04db=_0x1e8835['left'];
_0x1e8835=_0x1e8835['top'];
_0x268859=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x464bac in this['dynamicClickableEntityDivs']){
_0x324590=ig['domHandler']['getElementById']('#'+_0x464bac);
if(ig['ua']['mobile']){
var _0x383dae=this['dynamicClickableEntityDivs'][_0x464bac]['entity_pos_x'],_0x44527c=this['dynamicClickableEntityDivs'][_0x464bac]['entity_pos_y'],_0x5c7d7d=this['dynamicClickableEntityDivs'][_0x464bac]['width'],_0x27e669=this['dynamicClickableEntityDivs'][_0x464bac]['height'];
this['disableStretchToFitOnMobileFlag']?(_0x383dae=Math['floor'](_0x1d04db+_0x383dae*this['scaleRatioMultiplier']['x'])+'px',_0x44527c=Math['floor'](_0x1e8835+_0x44527c*this['scaleRatioMultiplier']['y'])+'px',_0x5c7d7d=Math['floor'](_0x5c7d7d*this['scaleRatioMultiplier']['x'])+'px',_0x27e669=Math['floor'](_0x27e669*this['scaleRatioMultiplier']['y'])+'px'):(_0x383dae=Math['floor'](_0x383dae*this['sizeRatio']['x'])+'px',_0x44527c=Math['floor'](_0x44527c*this['sizeRatio']['y'])+'px',_0x5c7d7d=Math['floor'](_0x5c7d7d*this['sizeRatio']['x'])+'px',_0x27e669=Math['floor'](_0x27e669*this['sizeRatio']['y'])+'px');

}else _0x383dae=this['dynamicClickableEntityDivs'][_0x464bac]['entity_pos_x'],_0x44527c=this['dynamicClickableEntityDivs'][_0x464bac]['entity_pos_y'],_0x5c7d7d=this['dynamicClickableEntityDivs'][_0x464bac]['width'],_0x27e669=this['dynamicClickableEntityDivs'][_0x464bac]['height'],this['enableStretchToFitOnDesktopFlag']?(_0x383dae=Math['floor'](_0x383dae*this['sizeRatio']['x'])+'px',_0x44527c=Math['floor'](_0x44527c*this['sizeRatio']['y'])+'px',_0x5c7d7d=Math['floor'](_0x5c7d7d*this['sizeRatio']['x'])+'px',_0x27e669=Math['floor'](_0x27e669*this['sizeRatio']['y'])+'px'):(_0x383dae=Math['floor'](_0x1d04db+_0x383dae*this['scaleRatioMultiplier']['x'])+'px',_0x44527c=Math['floor'](_0x1e8835+_0x44527c*this['scaleRatioMultiplier']['y'])+'px',_0x5c7d7d=Math['floor'](_0x5c7d7d*this['scaleRatioMultiplier']['x'])+'px',_0x27e669=Math['floor'](_0x27e669*this['scaleRatioMultiplier']['y'])+'px');
ig['domHandler']['css'](_0x324590,{
'float':'left','position':'absolute','left':_0x383dae,'top':_0x44527c,'width':_0x5c7d7d,'height':_0x27e669,'z-index':0x3
});
this['dynamicClickableEntityDivs'][_0x464bac]['font-size']&&ig['domHandler']['css'](_0x324590,{
'font-size':this['dynamicClickableEntityDivs'][_0x464bac]['font-size']*_0x268859+'px'
});

}$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'resize':function(){
this['sizeCalcs']();
this['resizeLayers']();

},'reorient':function(){
console['log']('changing\x20orientation\x20...');
if(ig['ua']['mobile']){
var _0x263baf=!0x1,_0x263baf=this['portraitMode']?window['innerHeight']<window['innerWidth']:window['innerHeight']>window['innerWidth'],_0x2f42a0=this['domHandler']['getElementById']('#orientate'),_0x1a96b4=this['domHandler']['getElementById']('#game');
_0x263baf?(this['domHandler']['show'](_0x2f42a0),this['domHandler']['hide'](_0x1a96b4),console['log']('portrait'+window['innerWidth']+','+window['innerHeight'])):(this['domHandler']['show'](_0x1a96b4),this['domHandler']['hide'](_0x2f42a0),console['log']('landscape'+window['innerWidth']+','+window['innerHeight']));

}ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();

},'resizeAds':function(){
for(var _0x471235 in this['adsToResize']){
var _0x202311=ig['domHandler']['getElementById']('#'+_0x471235),_0x7d4c29=ig['domHandler']['getElementById']('#'+_0x471235+'-Box'),_0x509124=(window['innerWidth']-this['adsToResize'][_0x471235]['box-width'])/0x2+'px',_0xd7b256=(window['innerHeight']-this['adsToResize'][_0x471235]['box-height'])/0x2+'px';
_0x202311&&ig['domHandler']['css'](_0x202311,{
'width':window['innerWidth'],'height':window['innerHeight']
});
_0x7d4c29&&ig['domHandler']['css'](_0x7d4c29,{
'left':_0x509124,'top':_0xd7b256
});

}
},'samsungFix':function(){
ig['ua']['android']&&!(4.2>parseFloat(navigator['userAgent']['slice'](navigator['userAgent']['indexOf']('Android')+0x8,navigator['userAgent']['indexOf']('Android')+0xb)))&&(!(0x0>navigator['userAgent']['indexOf']('GT'))&&!(0x0<navigator['userAgent']['indexOf']('Chrome'))&&!(0x0<navigator['userAgent']['indexOf']('Firefox')))&&(document['addEventListener']('touchstart',function(_0xc6de67){
_0xc6de67['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchmove',function(_0x30964f){
_0x30964f['preventDefault']();
return!0x1;

},!0x1),document['addEventListener']('touchend',function(_0x4b336e){
_0x4b336e['preventDefault']();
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
document['ontouchmove']=function(_0x29e47a){
window['scrollTo'](0x0,0x1);
_0x29e47a['preventDefault']();

};
this['chromePullDownRefreshFix']();

},'chromePullDownRefreshFix':function(){
var _0x334009=window['chrome']||navigator['userAgent']['match']('CriOS'),_0x5f3b9d='ontouchstart'in document['documentElement'];
if(_0x334009&&_0x5f3b9d){
var _0x66b7c3=_0x334009=!0x1,_0x2103bf=0x0,_0x8f881b=!0x1;
try{
CSS['supports']('overscroll-behavior-y','contain')&&(_0x334009=!0x0);

}catch(_0x33023a){

}try{
if(_0x334009)return document['body']['style']['overscrollBehaviorY']='contain';

}catch(_0x45601c){

}_0x334009=document['head']||document['body'];
_0x5f3b9d=document['createElement']('style');
_0x5f3b9d['type']='text/css';
_0x5f3b9d['styleSheet']?_0x5f3b9d['styleSheet']['cssText']='\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20width:\x20500x;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar-thumb\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20border-radius:\x20500px;
\x0a\x20\x20\x20\x20\x20\x20\x20\x20background-color:\x20rgba(0,\x200,\x200,\x200.2);
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20\x20\x20body\x20{
\x0a\x20\x20\x20\x20\x20\x20\x20\x20-webkit-overflow-scrolling:\x20auto!important;
\x0a\x20\x20\x20\x20\x20\x20
}\x0a\x20\x20\x20\x20':_0x5f3b9d['appendChild'](document['createTextNode']('\x0a\x20\x20\x20\x20\x20\x20::-webkit-scrollbar\x20{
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
_0x334009['appendChild'](_0x5f3b9d);
try{
addEventListener('test',null,{
get 'passive'(){
_0x66b7c3=!0x0;

}
});

}catch(_0x5c5030){

}document['addEventListener']('touchstart',function(_0x5c4504){
0x1===_0x5c4504['touches']['length']&&(_0x2103bf=_0x5c4504['touches'][0x0]['clientY'],_0x8f881b=0x0===window['pageYOffset']);

},!!_0x66b7c3&&{
'passive':!0x0
});
document['addEventListener']('touchmove',function(_0x3f2a48){
var _0x1ffc71;
if(_0x1ffc71=_0x8f881b){
_0x8f881b=!0x1;
_0x1ffc71=_0x3f2a48['touches'][0x0]['clientY'];
var _0x1546f7=_0x1ffc71-_0x2103bf;
_0x1ffc71=(_0x2103bf=_0x1ffc71,0x0<_0x1546f7);

}if(_0x1ffc71)return _0x3f2a48['preventDefault']();

},!!_0x66b7c3&&{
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
},'run':function(_0xa9794e,_0x1f25dc){
if(this['apiAvailable'][_0xa9794e])this['apiAvailable'][_0xa9794e](_0x1f25dc);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.sound-player')['defines'](function(){
SoundPlayer=ig['Class']['extend']({
'tagName':'SoundPlayer','stayMuteFlag':!0x1,'debug':!0x1,'init':function(){
this['debug']&&console['log'](this['tagName']);

},'play':function(_0xb25fd4){
this['debug']&&console['log']('play\x20sound\x20',_0xb25fd4);

},'stop':function(){
this['debug']&&console['log']('stop\x20sound\x20');

},'volume':function(){
this['debug']&&console['log']('set\x20volume');

},'mute':function(_0x12d952){
this['debug']&&console['log']('mute');
'undefined'===typeof _0x12d952?this['stayMuteFlag']=!0x0:_0x12d952&&(this['stayMuteFlag']=!0x0);

},'unmute':function(_0x7d2101){
this['debug']&&console['log']('unmute');
'undefined'===typeof _0x7d2101?this['stayMuteFlag']=!0x1:_0x7d2101&&(this['stayMuteFlag']=!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactMusicPlayer=SoundPlayer['extend']({
'tagName':'ImpactMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x477f99,_0x70f626){
this['parent'](_0x477f99,_0x70f626);
for(var _0x3703c2 in _0x477f99)this['soundList'][_0x3703c2]=_0x3703c2,ig['music']['add'](_0x477f99[_0x3703c2]['path']+'.*',_0x3703c2);
_0x70f626&&_0x70f626['loop']&&(ig['music']['loop']=_0x70f626['loop']);

},'play':function(_0x329765){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,'undefined'===typeof _0x329765?ig['music']['play'](_0x329765):ig['music']['play']());

},'stop':function(){
this['bgmPlaying']=!0x1;
ig['music']['pause']();

},'volume':function(_0x27b8d4){
console['log']('impactmusic:',_0x27b8d4);
ig['music']['volume']=0x0>_0x27b8d4?0x0:isNaN(_0x27b8d4)?0x1:0x1<_0x27b8d4?0x1:_0x27b8d4;

},'getVolume':function(){
return ig['music']['volume'];

},'mute':function(_0x10e4e3){
this['parent'](_0x10e4e3);
this['bgmPlaying']&&this['stop']();

},'unmute':function(_0x29467d){
this['parent'](_0x29467d);
this['play']();

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.impact-sound-player')['requires']('plugins.audio.sound-player')['defines'](function(){
ImpactSoundPlayer=SoundPlayer['extend']({
'tagName':'ImpactSoundPlayer','soundList':{

},'init':function(_0x5c5b75,_0xf2bd17){
this['parent'](_0x5c5b75,_0xf2bd17);
for(var _0x547a8d in _0x5c5b75){
var _0x2a4ea4=new ig['Sound'](_0x5c5b75[_0x547a8d]['path']+'.*');
this['soundList'][_0x547a8d]=_0x2a4ea4;

}
},'play':function(_0x4def3c){
this['stayMuteFlag']||('object'===typeof _0x4def3c?(console['log'](_0x4def3c+'\x20exists'),_0x4def3c['play']()):'string'===typeof _0x4def3c&&this['soundList'][_0x4def3c]['play']());

},'stop':function(_0x5d6206){
this['parent'](_0x5d6206);
_0x5d6206['stop']();

},'volume':function(_0x1eef8f){
ig['soundManager']['volume']=0x0>_0x1eef8f?0x0:isNaN(_0x1eef8f)?0x1:0x1<_0x1eef8f?0x1:_0x1eef8f;

},'getVolume':function(){
return ig['soundManager']['volume'];

},'mute':function(_0x2656d7){
this['parent'](_0x2656d7);
ig['Sound']['enabled']=!0x1;

},'unmute':function(_0x4760cd){
this['parent'](_0x4760cd);
ig['Sound']['enabled']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerPlayer=SoundPlayer['extend']({
'tagName':'HowlerPlayer','soundList':{

},'init':function(_0x471c01,_0x1d32e6){
this['parent'](_0x471c01,_0x1d32e6);
for(var _0x450790 in _0x471c01){
var _0x42ecc1=_0x471c01[_0x450790]['path'],_0x42ecc1=new Howl({
'src':[_0x42ecc1+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x42ecc1+'.'+ig['Sound']['FORMAT']['MP3']['ext']]
});
this['soundList'][_0x450790]=_0x42ecc1;

}
},'play':function(_0x478611){
if(Howler['ctx']&&'running'!==Howler['ctx']['state'])return Howler['ctx']['resume']();
this['stayMuteFlag']||('object'===typeof _0x478611?_0x478611['play']():'string'===typeof _0x478611&&this['soundList'][_0x478611]['play']());

},'stop':function(_0xd5bf32){
this['parent'](_0xd5bf32);
'object'===typeof _0xd5bf32?_0xd5bf32['stop']():'string'===typeof _0xd5bf32&&this['soundList'][_0xd5bf32]['stop']();

},'volume':function(_0x28b848){
for(var _0x47c32a in this['soundList']){
if(0x0>_0x28b848){
this['soundList'][_0x47c32a]['volume'](0x0);
break;

}isNaN(_0x28b848)?this['soundList'][_0x47c32a]['volume'](0x1):0x1<_0x28b848?this['soundList'][_0x47c32a]['volume'](0x1):this['soundList'][_0x47c32a]['volume'](_0x28b848);

}
},'getVolume':function(){
for(var _0x2003cb in this['soundList'])return this['soundList'][_0x2003cb]['volume']();

},'mute':function(_0x4ea317){
this['parent'](_0x4ea317);
Howler['mute'](!0x0);

},'unmute':function(_0x25df7e){
this['parent'](_0x25df7e);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.howler-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
HowlerMusicPlayer=SoundPlayer['extend']({
'tagName':'HowlerMusicPlayer','bgmPlaying':!0x1,'soundList':{

},'init':function(_0x45980d,_0x22b137){
this['parent'](_0x45980d,_0x22b137);
for(var _0x5b5749 in _0x45980d){
var _0x29f787=_0x45980d[_0x5b5749]['path'],_0x29f787=new Howl({
'src':[_0x29f787+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x29f787+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'loop':!0x0,'autoplay':!0x1,'onend':function(){

}['bind'](this)
});
this['soundList'][_0x5b5749]=_0x29f787;

}
},'play':function(_0x3245b8){
if(!this['stayMuteFlag']&&!this['bgmPlaying'])if('object'===typeof _0x3245b8)this['bgmPlaying']=!0x0,_0x3245b8['play']();
else if('string'===typeof _0x3245b8)this['bgmPlaying']=!0x0,this['soundList'][_0x3245b8]['play']();
else for(var _0x232f88 in this['soundList']){
this['soundList'][_0x232f88]['play']();
this['bgmPlaying']=!0x0;
break;

}
},'stop':function(_0x1bfa85){
this['parent'](_0x1bfa85);
if(this['bgmPlaying']){
for(var _0x1444b8 in this['soundList'])this['soundList'][_0x1444b8]['stop']();
this['bgmPlaying']=!0x1;

}
},'volume':function(_0x59474e){
console['log']('howler',_0x59474e);
for(var _0x320974 in this['soundList']){
if(0x0>_0x59474e){
this['soundList'][_0x320974]['volume'](0x0);
break;

}isNaN(_0x59474e)?this['soundList'][_0x320974]['volume'](0x1):0x1<_0x59474e?this['soundList'][_0x320974]['volume'](0x1):this['soundList'][_0x320974]['volume'](_0x59474e);

}
},'getVolume':function(){
for(var _0x23e957 in this['soundList'])return this['soundList'][_0x23e957]['volume']();

},'mute':function(_0x279dda){
this['parent'](_0x279dda);
Howler['mute'](!0x0);

},'unmute':function(_0x583835){
this['parent'](_0x583835);
Howler['mute'](!0x1);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.jukebox-player')['requires']('plugins.audio.sound-player')['defines'](function(){
JukeboxPlayer=SoundPlayer['extend']({
'tagName':'JukeboxPlayer','bgmPlaying':!0x1,'soundList':{

},'jukeboxPlayer':null,'pausePosition':0x0,'premuteVolume':0x0,'minVolume':0.001,'init':function(_0x54aa4e,_0x878125){
this['parent'](_0x54aa4e,_0x878125);
for(var _0x3707ff in _0x54aa4e){
this['soundList'][_0x3707ff]=_0x3707ff;
var _0x5825f9=_0x54aa4e[_0x3707ff]['path'];
this['jukeboxPlayer']=new jukebox['Player']({
'resources':[_0x5825f9+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x5825f9+'.'+ig['Sound']['FORMAT']['MP3']['ext']],'autoplay':!0x1,'spritemap':{
'music':{
'start':_0x54aa4e[_0x3707ff]['startMp3'],'end':_0x54aa4e[_0x3707ff]['endMp3'],'loop':!0x0
}
}
});

}
},'play':function(){
this['stayMuteFlag']||(this['bgmPlaying']=!0x0,this['pausePosition']?(console['log']('resume'),this['jukeboxPlayer']['resume'](this['pausePosition'])):(console['log']('play'),this['jukeboxPlayer']['play'](this['jukeboxPlayer']['settings']['spritemap']['music']['start'],!0x0)),this['premuteVolume']=this['getVolume']());

},'stop':function(){
this['bgmPlaying']=!0x1;
this['pausePosition']=this['jukeboxPlayer']['pause']();

},'volume':function(_0x47368e){
console['log']('jukebox:',_0x47368e);
0x0>=_0x47368e?this['jukeboxPlayer']['setVolume'](this['minVolume']):isNaN(_0x47368e)?this['jukeboxPlayer']['setVolume'](0x1):0x1<_0x47368e?this['jukeboxPlayer']['setVolume'](0x1):this['jukeboxPlayer']['setVolume'](_0x47368e);

},'getVolume':function(){
return this['jukeboxPlayer']['getVolume']();

},'mute':function(_0x3a29be){
this['parent'](_0x3a29be);
this['bgmPlaying']&&(console['log']('jukebox',this['premuteVolume']),this['stayMuteFlag']||(this['premuteVolume']=this['getVolume']()),this['jukeboxPlayer']['pause'](),this['jukeboxPlayer']['setVolume'](this['minVolume']));

},'unmute':function(_0x4b7cc9){
this['parent'](_0x4b7cc9);
this['stayMuteFlag']||(console['log']('jukebox',this['premuteVolume']),this['jukeboxPlayer']['setVolume'](this['premuteVolume']),this['jukeboxPlayer']['resume']());

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.audio.webaudio-music-player')['requires']('plugins.audio.sound-player')['defines'](function(){
WebaudioMusicPlayer=SoundPlayer['extend']({
'tagName':'WebaudioMusicPlayer','bgmPlaying':!0x1,'isSupported':!0x1,'muteFlag':!0x1,'pausedTime':0x0,'webaudio':null,'useHTML5Audio':!0x1,'audio':null,'inactiveAudio':null,'codecs':null,'reinitOnPlay':!0x1,'inputList':null,'_volume':0x1,'soundList':{

},'init':function(_0x1c9c3b){
this['webaudio']={
'compatibility':{

},'gainNode':null,'buffer':null,'source_loop':{

},'source_once':{

}
};
try{
Howler&&Howler['ctx']?this['webaudio']['context']=Howler['ctx']:ig&&ig['webaudio_ctx']?this['webaudio']['context']=ig['webaudio_ctx']:(this['AudioContext']=window['AudioContext']||window['webkitAudioContext'],this['webaudio']['context']=new this['AudioContext'](),ig['webaudio_ctx']=this['webaudio']['context']),this['isSupported']=!0x0;

}catch(_0x553f2f){
console['log']('Web\x20Audio\x20API\x20not\x20supported\x20in\x20this\x20browser.'),this['webaudio']=null,this['useHTML5Audio']=!0x0;

}if(this['useHTML5Audio'])if('undefined'!==typeof Audio)try{
new Audio();

}catch(_0x35e2a8){
this['useHTML5Audio']=!0x1;

}else this['useHTML5Audio']=!0x1;
this['useHTML5Audio']&&(this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x1c9c3b));
if(!this['isSupported'])return null;
this['webaudio']&&(this['inputList']=_0x1c9c3b,this['initWebAudio'](_0x1c9c3b));

},'initWebAudio':function(_0x324259){
ig['ua']['iOS']&&this['initIOSWebAudioUnlock']();
this['webaudio']['gainNode']='undefined'===typeof this['webaudio']['context']['createGain']?this['webaudio']['context']['createGainNode']():this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
this['webaudio']['buffer']=null;
var _0x223d2a='start',_0x21587c='stop',_0x3bd66c=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x3bd66c['start']&&(_0x223d2a='noteOn');
this['webaudio']['compatibility']['start']=_0x223d2a;
'function'!==typeof _0x3bd66c['stop']&&(_0x21587c='noteOff');
this['webaudio']['compatibility']['stop']=_0x21587c;
for(var _0x36d015 in _0x324259){
this['soundList'][_0x36d015]=_0x36d015;
var _0x21587c=_0x324259[_0x36d015]['path'],_0x223d2a=_0x21587c+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x552393=_0x21587c+'.'+ig['Sound']['FORMAT']['OGG']['ext'];
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x552393=_0x223d2a):(_0x21587c=navigator['userAgent']['toLowerCase'](),-0x1!=_0x21587c['indexOf']('safari')&&-0x1>=_0x21587c['indexOf']('chrome')&&(_0x552393=_0x223d2a),_0x21587c['indexOf']('win64')&&(_0x552393=_0x223d2a));
var _0x5c064e=new XMLHttpRequest();
_0x5c064e['open']('GET',_0x552393,!0x0);
_0x5c064e['responseType']='arraybuffer';
_0x5c064e['onload']=function(){
this['webaudio']['context']['decodeAudioData'](_0x5c064e['response'],function(_0x3ba8ba){
this['webaudio']['buffer']=_0x3ba8ba;
this['webaudio']['source_loop']={

};
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();

}['bind'](this),function(){
console['log']('Error\x20decoding\x20audio\x20\x22'+_0x552393+'\x22.');

});

}['bind'](this);
_0x5c064e['send']();
if(0x4==_0x5c064e['readyState']&&'undefined'!==typeof Audio){
this['useHTML5Audio']=!0x0;
try{
new Audio();

}catch(_0x1a68b7){
this['useHTML5Audio']=!0x1;

}this['useHTML5Audio']&&(console['log']('Using\x20HTML5\x20Audio'),this['webaudio']=null,this['audio']=new Audio(),this['isSupported']=!0x0,this['initHTML5Audio'](_0x324259));

}break;

}
},'initIOSWebAudioUnlock':function(){
if(this['webaudio']){
webaudio=this['webaudio'];
var _0x2d1b27=function(){
var _0x14f77d=webaudio['context'],_0x1930a8=_0x14f77d['createBuffer'](0x1,0x1,0x5622),_0x32207a=_0x14f77d['createBufferSource']();
_0x32207a['buffer']=_0x1930a8;
_0x32207a['connect'](_0x14f77d['destination']);
'undefined'===typeof _0x32207a['start']?_0x32207a['noteOn'](0x0):_0x32207a['start'](0x0);
setTimeout(function(){
(_0x32207a['playbackState']===_0x32207a['PLAYING_STATE']||_0x32207a['playbackState']===_0x32207a['FINISHED_STATE'])&&window['removeEventListener']('touchend',_0x2d1b27,!0x1);

}['bind'](this),0x0);

};
window['addEventListener']('touchend',_0x2d1b27,!0x1);

}
},'initHTML5Audio':function(_0x5a1375){
if(this['useHTML5Audio']&&this['audio']){
var _0x10990b=this['audio'];
this['codecs']={

};
this['codecs']={
'mp3':!!_0x10990b['canPlayType']('audio/mpeg;
')['replace'](/^no$/,''),'opus':!!_0x10990b['canPlayType']('audio/ogg;
\x20codecs=\x22opus\x22')['replace'](/^no$/,''),'ogg':!!_0x10990b['canPlayType']('audio/ogg;
\x20codecs=\x22vorbis\x22')['replace'](/^no$/,''),'wav':!!_0x10990b['canPlayType']('audio/wav;
\x20codecs=\x221\x22')['replace'](/^no$/,''),'aac':!!_0x10990b['canPlayType']('audio/aac;
')['replace'](/^no$/,''),'m4a':!!(_0x10990b['canPlayType']('audio/x-m4a;
')||_0x10990b['canPlayType']('audio/m4a;
')||_0x10990b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'mp4':!!(_0x10990b['canPlayType']('audio/x-mp4;
')||_0x10990b['canPlayType']('audio/mp4;
')||_0x10990b['canPlayType']('audio/aac;
'))['replace'](/^no$/,''),'weba':!!_0x10990b['canPlayType']('audio/webm;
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
for(var _0x221cb9 in _0x5a1375){
this['soundList'][_0x221cb9]=_0x221cb9;
var _0x300df3=_0x5a1375[_0x221cb9]['path'],_0x10990b=_0x300df3+'.'+ig['Sound']['FORMAT']['OGG']['ext'],_0x300df3=_0x300df3+'.'+ig['Sound']['FORMAT']['MP3']['ext'],_0x20936b=null;
this['codecs'][ig['Sound']['FORMAT']['OGG']['ext']['toLowerCase']()]?_0x20936b=_0x10990b:this['codecs'][ig['Sound']['FORMAT']['MP3']['ext']['toLowerCase']()]&&(_0x20936b=_0x300df3);
if(_0x20936b){
ig['ua']['mobile']?ig['ua']['iOS']&&(_0x20936b=_0x300df3):(_0x5a1375=navigator['userAgent']['toLowerCase'](),-0x1!=_0x5a1375['indexOf']('safari')&&-0x1>=_0x5a1375['indexOf']('chrome')&&(_0x20936b=_0x300df3));
this['audio']['addEventListener']('error',function(){
this['audio']['error']&&0x4===this['audio']['error']['code']&&(this['isSupported']=!0x1);

},!0x1);
this['audio']['src']=_0x20936b;
this['audio']['_pos']=0x0;
this['audio']['preload']='auto';
this['audio']['volume']=this['_volume'];
this['inactiveAudio']=new Audio();
this['inactiveAudio']['src']=_0x20936b;
this['inactiveAudio']['_pos']=0x0;
this['inactiveAudio']['preload']='auto';
this['inactiveAudio']['volume']=this['_volume'];
this['inactiveAudio']['load']();
var _0x9bf2d3=function(){
this['_duration']=this['audio']['duration'];
this['_loaded']||(this['_loaded']=!0x0);
this['bgmPlaying']?this['play'](null,!0x0):this['stop']();
this['audio']['removeEventListener']('canplaythrough',_0x9bf2d3,!0x1);

}['bind'](this);
this['audio']['addEventListener']('canplaythrough',_0x9bf2d3,!0x1);
this['audio']['load']();
break;

}
}
}
},'play':function(_0x4628df,_0x2d1269){
if(this['isSupported'])if(this['bgmPlaying']=!0x0,this['webaudio']){
if(!_0x2d1269&&this['reinitOnPlay']&&this['webaudio']['source_loop']['buffer']==this['webaudio']['buffer']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);
try{
this['webaudio']['context']['close']();
this['webaudio']['context']=new this['AudioContext']();
this['webaudio']['gainNode']=this['webaudio']['context']['createGain']();
this['webaudio']['gainNode']['connect'](this['webaudio']['context']['destination']);
this['webaudio']['gainNode']['gain']['value']=this['_volume'];
var _0xfe6416='start',_0x5e7372='stop',_0x307247=this['webaudio']['context']['createBufferSource']();
'function'!==typeof _0x307247['start']&&(_0xfe6416='noteOn');
this['webaudio']['compatibility']['start']=_0xfe6416;
'function'!==typeof _0x307247['stop']&&(_0x5e7372='noteOff');
this['webaudio']['compatibility']['stop']=_0x5e7372;
this['webaudio']['source_loop']={

};
this['play'](null,!0x0);

}catch(_0x49f503){

}
}if(this['webaudio']['buffer']){
if(!this['muteFlag']&&(this['bgmPlaying']=!0x0,!this['webaudio']['source_loop']['_playing'])){
this['webaudio']['source_loop']=this['webaudio']['context']['createBufferSource']();
this['webaudio']['source_loop']['buffer']=this['webaudio']['buffer'];
this['webaudio']['source_loop']['loop']=!0x0;
this['webaudio']['source_loop']['connect'](this['webaudio']['gainNode']);
if(null==_0x4628df||isNaN(_0x4628df))_0x4628df=0x0,this['pausedTime']&&(_0x4628df=this['pausedTime']);
this['webaudio']['source_loop']['_startTime']=this['webaudio']['context']['currentTime'];
if('noteOn'===this['webaudio']['compatibility']['start'])this['webaudio']['source_once']=this['webaudio']['context']['createBufferSource'](),this['webaudio']['source_once']['buffer']=this['webaudio']['buffer'],this['webaudio']['source_once']['connect'](this['webaudio']['gainNode']),this['webaudio']['source_once']['noteGrainOn'](0x0,_0x4628df,this['webaudio']['buffer']['duration']-_0x4628df),this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](this['webaudio']['context']['currentTime']+(this['webaudio']['buffer']['duration']-_0x4628df));
else this['webaudio']['source_loop'][this['webaudio']['compatibility']['start']](0x0,_0x4628df);
this['webaudio']['source_loop']['_playing']=!0x0;

}
}else this['bgmPlaying']=!0x0;

}else if(this['audio']){
var _0x1f7a1a=this['audio'];
if(!this['muteFlag'])if(this['bgmPlaying']=!0x0,isNaN(_0x4628df)&&(_0x4628df=0x0,this['pausedTime']&&(_0x4628df=this['pausedTime'])),_0xfe6416=this['_duration']-_0x4628df,this['_onEndTimer']&&(clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null),this['_onEndTimer']=setTimeout(function(){
this['audio']['currentTime']=0x0;
this['audio']['pause']();
this['pausedTime']=0x0;
if(this['inactiveAudio']){
var _0x49afdb=this['audio'];
this['audio']=this['inactiveAudio'];
this['inactiveAudio']=_0x49afdb;

}this['play']();

}['bind'](this),0x3e8*_0xfe6416+this['playDelay']),0x4===_0x1f7a1a['readyState']||!_0x1f7a1a['readyState']&&navigator['isCocoonJS'])_0x1f7a1a['readyState']=0x4,_0x1f7a1a['currentTime']=_0x4628df,_0x1f7a1a['muted']=this['muteFlag']||_0x1f7a1a['muted'],_0x1f7a1a['volume']=this['_volume'],setTimeout(function(){
_0x1f7a1a['play']();

},0x0);
else{
clearTimeout(this['_onEndTimer']);
this['_onEndTimer']=null;
var _0x6a8522=function(){
typeof('function'==this['play'])&&(this['play'](),_0x1f7a1a['removeEventListener']('canplaythrough',_0x6a8522,!0x1));

}['bind'](this);
_0x1f7a1a['addEventListener']('canplaythrough',_0x6a8522,!0x1);

}
}
},'stop':function(){
this['bgmPlaying']=!0x1;
if(this['isSupported'])if(this['webaudio']){
if(this['webaudio']['source_loop']['_playing']&&(this['webaudio']['source_loop'][this['webaudio']['compatibility']['stop']](0x0),this['webaudio']['source_loop']['_playing']=!0x1,this['pausedTime']+=this['webaudio']['context']['currentTime']-this['webaudio']['source_loop']['_startTime'],this['pausedTime']%=this['webaudio']['source_loop']['buffer']['duration'],this['webaudio']['source_loop']['_startTime']=0x0,'noteOn'===this['webaudio']['compatibility']['start']))this['webaudio']['source_once'][this['webaudio']['compatibility']['stop']](0x0);

}else if(this['audio']){
var _0x2d321b=this['audio'];
0x4==_0x2d321b['readyState']&&(this['pausedTime']=_0x2d321b['currentTime'],_0x2d321b['currentTime']=0x0,_0x2d321b['pause'](),clearTimeout(this['_onEndTimer']),this['_onEndTimer']=null);

}
},'volume':function(_0x172e5e){
if(isNaN(_0x172e5e)||null==_0x172e5e)return this['getVolume']();
this['isSupported']&&(this['_volume']=_0x172e5e,0x0>this['_volume']?this['_volume']=0x0:0x1<this['_volume']&&(this['_volume']=0x1),this['webaudio']?this['webaudio']['gainNode']&&(this['webaudio']['gainNode']['gain']['value']=this['_volume']):this['audio']&&(this['audio']['volume']=this['_volume'],this['inactiveAudio']&&(this['inactiveAudio']['volume']=this['_volume'])));

},'getVolume':function(){
return!this['isSupported']?0x0:this['_volume'];

},'mute':function(_0x4cb282){
this['parent'](_0x4cb282);
!0x1==this['muteFlag']&&(this['muteFlag']=!0x0,this['bgmPlaying']&&(this['stop'](),this['bgmPlaying']=!0x0));

},'unmute':function(_0x59b7d0){
this['parent'](_0x59b7d0);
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
},'clickButton':{
'path':'media/audio/soundbutton'
},'touchTurtle':{
'path':'media/audio/touchturtle'
},'gameWin':{
'path':'media/audio/gamewin'
},'gameLose':{
'path':'media/audio/gamelose'
},'playerScore':{
'path':'media/audio/playerscore'
},'enemyScore':{
'path':'media/audio/enemyscore'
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

},'muteSFX':function(_0x2e1dce){
this['sfxPlayer']&&this['sfxPlayer']['mute'](_0x2e1dce);

},'muteBGM':function(_0x16aa01){
this['bgmPlayer']&&this['bgmPlayer']['mute'](_0x16aa01);

},'unmuteSFX':function(_0x3a745d){
this['sfxPlayer']&&this['sfxPlayer']['unmute'](_0x3a745d);

},'unmuteBGM':function(_0x4c4630){
this['bgmPlayer']&&this['bgmPlayer']['unmute'](_0x4c4630);

},'muteAll':function(_0x307260){
this['muteSFX'](_0x307260);
this['muteBGM'](_0x307260);

},'unmuteAll':function(_0x2b3b26){
this['unlockWebAudio']();
this['unmuteSFX'](_0x2b3b26);
this['unmuteBGM'](_0x2b3b26);

},'forceMuteAll':function(){
this['focusBlurMute']||this['muteAll'](!0x1);
this['focusBlurMute']=!0x0;

},'forceUnMuteAll':function(){
this['focusBlurMute']&&(this['unmuteAll'](!0x1),this['focusBlurMute']=!0x1);

},'saveVolume':function(){
this['sfxPlayer']&&ig['game']['io']['storageSet']('soundVolume',this['sfxPlayer']['getVolume']());
this['bgmPlayer']&&ig['game']['io']['storageSet']('musicVolume',this['bgmPlayer']['getVolume']());

},'forceLoopBGM':function(){
var _0x4ffe9d;
if(!this['focusBlurMute']&&this['bgmPlayer']['bgmPlaying']&&this['bgmPlayer']){
var _0x1d9178=this['bgmPlayer']['jukeboxPlayer'];
if(_0x1d9178){
null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']());
_0x4ffe9d=Boolean(window['chrome']);
!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']());
var _0x40b885=0.1;
ig['ua']['mobile']&&(_0x40b885=0.115,ig['ua']['android']&&(_0x40b885=0.45,_0x4ffe9d&&(_0x40b885=0.3)));
_0x1d9178['settings']['spritemap']['music']&&(_0x4ffe9d=_0x1d9178['settings']['spritemap']['music']['end']-_0x40b885,_0x1d9178['getCurrentTime']()>=_0x4ffe9d&&(_0x4ffe9d=_0x1d9178['settings']['spritemap']['music']['start'],ig['ua']['android']?this['forcelooped']||(_0x1d9178['play'](_0x4ffe9d,!0x0),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x40b885)):_0x1d9178['setCurrentTime'](_0x4ffe9d)));

}else'ImpactMusicPlayer'==this['bgmPlayer']['tagName']&&(null!=window['mozInnerScreenX']&&/firefox/['test'](navigator['userAgent']['toLowerCase']()),_0x4ffe9d=Boolean(window['chrome']),!window['chrome']&&/safari/['test'](navigator['userAgent']['toLowerCase']()),_0x40b885=0.1,ig['ua']['mobile']&&(_0x40b885=0.115,ig['ua']['android']&&(_0x40b885=0.45,_0x4ffe9d&&(_0x40b885=0.3))),_0x1d9178=0x0,'mp3'==ig['soundManager']['format']['ext']&&(_0x1d9178=0.05),ig['music']['currentTrack']&&(_0x4ffe9d=ig['music']['currentTrack']['duration']-_0x40b885,ig['music']['currentTrack']['currentTime']>=_0x4ffe9d&&(ig['ua']['android']?this['forcelooped']||(ig['music']['currentTrack']['pause'](),ig['music']['currentTrack']['currentTime']=_0x1d9178,ig['music']['currentTrack']['play'](),this['forcelooped']=!0x0,setTimeout(function(){
ig['soundHandler']['forcelooped']=!0x1;

},_0x40b885)):ig['music']['currentTrack']['currentTime']=_0x1d9178)));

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
var _0x52163a=null;
this['browserPrefixes']['forEach'](function(_0x214775){
if(this['getHiddenPropertyName'](_0x214775)in document)return _0x52163a=_0x214775;

}['bind'](this));
return _0x52163a;

},'getHiddenPropertyName':function(_0x1d6f2c){
return _0x1d6f2c?_0x1d6f2c+'Hidden':'hidden';

},'getVisibilityEventName':function(_0x4fa5bc){
return(_0x4fa5bc?_0x4fa5bc:'')+'visibilitychange';

},'getVisibilityStateName':function(_0x4d7f67){
return _0x4d7f67?_0x4d7f67+'VisibilityState':'visibilityState';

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

},'focus':function(_0x231177){
window['focus']&&_0x231177&&window['focus']();

},'handleDelayedEvent':function(_0x3ff2ea){
if(!this['hasView']()||'pause'===_0x3ff2ea['type']||'pageHide'===_0x3ff2ea['type']||'blur'===_0x3ff2ea['type']||'focusout'===_0x3ff2ea['type']){
if('blur'===_0x3ff2ea['type']||'focusout'===_0x3ff2ea['type'])this['isFocused']=!0x1;
return this['systemPaused'](_0x3ff2ea);

}if('focus'===_0x3ff2ea['type']||'focusin'===_0x3ff2ea['type'])this['isFocused']=!0x0;
return this['systemResumed'](_0x3ff2ea);

},'startDelayedEventHandler':function(_0x1a1953){
ig['ua']['mobile']?this['isKaiOS']()?0x0<this['config']['handlerDelay']['mobile']['kaios']?window['setTimeout'](function(_0x406372){
this['handleDelayedEvent'](_0x406372);

}['bind'](this,_0x1a1953),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1a1953):0x0<this['config']['handlerDelay']['mobile']['default']?window['setTimeout'](function(_0x461ea7){
this['handleDelayedEvent'](_0x461ea7);

}['bind'](this,_0x1a1953),this['config']['handlerDelay']['mobile']):this['handleDelayedEvent'](_0x1a1953):0x0<this['config']['handlerDelay']['desktop']?window['setTimeout'](function(_0x556903){
this['handleDelayedEvent'](_0x556903);

}['bind'](this,_0x1a1953),this['config']['handlerDelay']['desktop']):this['handleDelayedEvent'](_0x1a1953);

},'onChange':function(_0x53b4a0){
this['startDelayedEventHandler'](_0x53b4a0);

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

},'isSet':function(_0x416a9a){
return null!==this['get'](_0x416a9a);

},'initUnset':function(_0x59de3c,_0x202b67){
null===this['get'](_0x59de3c)&&this['set'](_0x59de3c,_0x202b67);

},'get':function(_0x619a46){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x619a46));

}catch(_0x44515c){
return window['localStorage']['getItem'](_0x619a46);

}
},'getInt':function(_0x54c151){
return~~this['get'](_0x54c151);

},'getFloat':function(_0xf234ce){
return parseFloat(this['get'](_0xf234ce));

},'getBool':function(_0x1d6c5b){
return!!this['get'](_0x1d6c5b);

},'key':function(_0x5c09a3){
return this['isCapable']()?window['localStorage']['key'](_0x5c09a3):null;

},'set':function(_0xc77f24,_0xe0264d){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0xc77f24,JSON['stringify'](_0xe0264d));

}catch(_0x1ad2eb){
console['log'](_0x1ad2eb);

}
},'setHighest':function(_0x5d7c72,_0x44afa3){
_0x44afa3>this['getFloat'](_0x5d7c72)&&this['set'](_0x5d7c72,_0x44afa3);

},'remove':function(_0x3be578){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x3be578);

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
for(var _0x328739 in this['bindings']){
this[_0x328739]=_0x328739;
for(var _0x14a241=0x0;
_0x14a241<this['bindings'][_0x328739]['length'];
_0x14a241++)ig['input']['bind'](this['bindings'][_0x328739][_0x14a241],_0x328739);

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
for(var _0x5da8b9 in this['bindings']){
this[_0x5da8b9]=_0x5da8b9;
for(var _0x7435fd=0x0;
_0x7435fd<this['bindings'][_0x5da8b9]['length'];
_0x7435fd++)ig['input']['bind'](this['bindings'][_0x5da8b9][_0x7435fd],_0x5da8b9);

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
var _0x3d7762=navigator['getGamepads']||navigator['webkitGetGamepads'];
_0x3d7762&&(!navigator['getGamepads']&&navigator['webkitGetGamepads']&&(navigator['getGamepads']=navigator['webkitGetGamepads']),this['list']=navigator['getGamepads']());
this['isSupported']=_0x3d7762;

}
},'isAvailable':function(){
return this['isInit']&&this['isSupported'];

},'buttonPressed':function(_0x2352db){
return'object'==typeof _0x2352db?_0x2352db['pressed']:0x1==_0x2352db;

},'buttonDown':function(_0x5e022c){
if(_0x5e022c=this['bindings'][_0x5e022c])this['states'][_0x5e022c]=!0x0,this['downLocks'][_0x5e022c]||(this['presses'][_0x5e022c]=!0x0,this['downLocks'][_0x5e022c]=!0x0);

},'buttonUp':function(_0x34c432){
if((_0x34c432=this['bindings'][_0x34c432])&&this['downLocks'][_0x34c432]&&!this['upLocks'][_0x34c432])this['states'][_0x34c432]=!0x1,this['releases'][_0x34c432]=!0x0,this['upLocks'][_0x34c432]=!0x0;

},'clearPressed':function(){
for(var _0x3ca238 in this['releases'])this['states'][_0x3ca238]=!0x1,this['downLocks'][_0x3ca238]=!0x1;
this['releases']={

};
this['presses']={

};
this['upLocks']={

};

},'bind':function(_0x2246ef,_0xef9988){
this['bindings'][_0x2246ef]=_0xef9988;

},'unbind':function(_0x11484c){
this['releases'][this['bindings'][_0x11484c]]=!0x0;
this['bindings'][_0x11484c]=null;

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

},'state':function(_0x7629c0){
return this['states'][_0x7629c0];

},'pressed':function(_0x205719){
return this['presses'][_0x205719];

},'released':function(_0x2a0327){
return this['releases'][_0x2a0327];

},'clamp':function(_0x15790d,_0xe1de8b,_0x217ae5){
return _0x15790d<_0xe1de8b?_0xe1de8b:_0x15790d>_0x217ae5?_0x217ae5:_0x15790d;

},'pollGamepads':function(){
if(this['isSupported']){
this['leftStick']['x']=0x0;
this['leftStick']['y']=0x0;
this['rightStick']['x']=0x0;
this['rightStick']['y']=0x0;
this['list']=navigator['getGamepads']();
for(var _0x4e2ed6 in this['bindings']){
for(var _0x328110=!0x1,_0x28348f=0x0;
_0x28348f<this['list']['length'];
_0x28348f++){
var _0x455a94=this['list'][_0x28348f];
if(_0x455a94&&_0x455a94['buttons']&&this['buttonPressed'](_0x455a94['buttons'][_0x4e2ed6])){
_0x328110=!0x0;
break;

}
}_0x328110?this['buttonDown'](_0x4e2ed6):this['buttonUp'](_0x4e2ed6);

}for(_0x28348f=0x0;
_0x28348f<this['list']['length'];
_0x28348f++)if((_0x455a94=this['list'][_0x28348f])&&_0x455a94['axes']){
_0x4e2ed6=_0x455a94['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_X']];
var _0x328110=_0x455a94['axes'][ig['GAMEPADINPUT']['AXIS_LEFT_JOYSTICK_Y']],_0x177aa5=_0x455a94['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_X']],_0x455a94=_0x455a94['axes'][ig['GAMEPADINPUT']['AXIS_RIGHT_JOYSTICK_Y']];
this['leftStick']['x']+=isNaN(_0x4e2ed6)?0x0:_0x4e2ed6;
this['leftStick']['y']+=isNaN(_0x328110)?0x0:_0x328110;
this['rightStick']['x']+=isNaN(_0x177aa5)?0x0:_0x177aa5;
this['rightStick']['y']+=isNaN(_0x455a94)?0x0:_0x455a94;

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
for(var _0x4fe2cf in this['bindings'])for(var _0x322b1c=0x0;
_0x322b1c<this['bindings'][_0x4fe2cf]['length'];
_0x322b1c++)ig['gamepadInput']['bind'](this['bindings'][_0x4fe2cf][_0x322b1c],_0x4fe2cf);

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
for(var _0x2f6101=[],_0x114cb0=0x0;
_0x114cb0<ig['multitouchInput']['touches']['length'];
_0x114cb0++){
var _0x52a004=ig['multitouchInput']['touches'][_0x114cb0];
_0x2f6101['push']({
'x':_0x52a004['x'],'y':_0x52a004['y']
});

}return _0x2f6101;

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

},'touchmove':function(_0xb0b129){
if(ig['ua']['touchDevice']){
var _0x1d9f08=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x2183c0=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1d9f08=ig['system']['scale']*(_0x1d9f08/ ig['system']['realWidth']),_0x2183c0=ig['system']['scale']*(_0x2183c0/ ig['system']['realHeight']);
if(_0xb0b129['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0xb0b129['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x2d429b={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x2d429b=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x55acfb=0x0;
_0x55acfb<_0xb0b129['touches']['length'];
_0x55acfb++){
var _0x12b9c7=_0xb0b129['touches'][_0x55acfb];
_0x12b9c7&&this['touches']['push']({
'x':(_0x12b9c7['clientX']-_0x2d429b['left'])/_0x1d9f08,'y':(_0x12b9c7['clientY']-_0x2d429b['top'])/_0x2183c0
});

}
}else this['windowMove'](_0xb0b129);

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x5e4113){

}
},'touchdown':function(_0x1315b4){
var _0x5c2881=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xa407b2=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x5c2881=ig['system']['scale']*(_0x5c2881/ ig['system']['realWidth']),_0xa407b2=ig['system']['scale']*(_0xa407b2/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled'])this['windowKeyDown'](_0x1315b4);
else if(ig['ua']['touchDevice']&&_0x1315b4['touches']){
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
!this['multitouchCapable']&&0x1<_0x1315b4['touches']['length']&&(this['multitouchCapable']=!0x0);
var _0x52163c={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x52163c=ig['system']['canvas']['getBoundingClientRect']());
for(var _0x5eb4a6=0x0;
_0x5eb4a6<_0x1315b4['touches']['length'];
_0x5eb4a6++){
var _0x28e4ab=_0x1315b4['touches'][_0x5eb4a6];
_0x28e4ab&&this['touches']['push']({
'x':(_0x28e4ab['clientX']-_0x52163c['left'])/_0x5c2881,'y':(_0x28e4ab['clientY']-_0x52163c['top'])/_0xa407b2
});

}
}
},'touchup':function(_0x333766){
var _0x5ecc9c=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'];
parseInt(ig['system']['canvas']['offsetHeight']);
_0x5ecc9c=ig['system']['scale']*(_0x5ecc9c/ ig['system']['realWidth']);
if(window['navigator']['msPointerEnabled'])this['windowKeyUp'](_0x333766);
else{
this['lastEventUp']=_0x333766;
var _0x17a66f={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x17a66f=ig['system']['canvas']['getBoundingClientRect']());
if(ig['ua']['touchDevice']){
_0x333766=(_0x333766['changedTouches'][0x0]['clientX']-_0x17a66f['left'])/_0x5ecc9c;
for(_0x5ecc9c=0x0;
_0x5ecc9c<this['touches']['length'];
_0x5ecc9c++)this['touches'][_0x5ecc9c]['x']>=_0x333766-0x28&&this['touches'][_0x5ecc9c]['x']<=_0x333766+0x28&&this['touches']['splice'](_0x5ecc9c,0x1);

}
}ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x20e4b7){

}
},'windowKeyDown':function(_0x133f11){
var _0x1e5ab5=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0xa1445c=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1e5ab5=ig['system']['scale']*(_0x1e5ab5/ ig['system']['realWidth']),_0xa1445c=ig['system']['scale']*(_0xa1445c/ ig['system']['realHeight']);
if(window['navigator']['msPointerEnabled']){
var _0x516d97={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x516d97=ig['system']['canvas']['getBoundingClientRect']());
_0x133f11=_0x133f11['changedTouches']?_0x133f11['changedTouches']:[_0x133f11];
for(var _0x2c2e2c=0x0;
_0x2c2e2c<_0x133f11['length'];
++_0x2c2e2c){
for(var _0x5c3640=_0x133f11[_0x2c2e2c],_0x2737f7='undefined'!=typeof _0x5c3640['identifier']?_0x5c3640['identifier']:'undefined'!=typeof _0x5c3640['pointerId']?_0x5c3640['pointerId']:0x1,_0x44abf1=(_0x5c3640['clientX']-_0x516d97['left'])/_0x1e5ab5,_0x5c3640=(_0x5c3640['clientY']-_0x516d97['top'])/_0xa1445c,_0xfb2ecd=0x0;
_0xfb2ecd<this['touches']['length'];
++_0xfb2ecd)this['touches'][_0xfb2ecd]['identifier']==_0x2737f7&&this['touches']['splice'](_0xfb2ecd,0x1);
this['touches']['push']({
'x':_0x44abf1,'y':_0x5c3640,'identifier':_0x2737f7
});

}for(_0x1e5ab5=0x0;
_0x1e5ab5<this['touches']['length'];
_0x1e5ab5++);

}
},'windowKeyUp':function(_0x6b8f67){
_0x6b8f67='undefined'!=typeof _0x6b8f67['identifier']?_0x6b8f67['identifier']:'undefined'!=typeof _0x6b8f67['pointerId']?_0x6b8f67['pointerId']:0x1;
for(var _0x51ab7f=0x0;
_0x51ab7f<this['touches']['length'];
++_0x51ab7f)this['touches'][_0x51ab7f]['identifier']==_0x6b8f67&&this['touches']['splice'](_0x51ab7f,0x1);
for(;
0x0<this['touches']['length'];
)this['touches']['pop']();
ig['visibilityHandler']['onChange']('focus');
try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4d0d5e){

}
},'windowMove':function(_0x2ed18a){
var _0x1a291b=parseInt(ig['system']['canvas']['offsetWidth'])||ig['system']['realWidth'],_0x100eb5=parseInt(ig['system']['canvas']['offsetHeight'])||ig['system']['realHeight'],_0x1a291b=ig['system']['scale']*(_0x1a291b/ ig['system']['realWidth']),_0x100eb5=ig['system']['scale']*(_0x100eb5/ ig['system']['realHeight']),_0x42cc18={
'left':0x0,'top':0x0
};
ig['system']['canvas']['getBoundingClientRect']&&(_0x42cc18=ig['system']['canvas']['getBoundingClientRect']());
if(window['navigator']['msPointerEnabled'])for(var _0x15c0be='undefined'!=typeof _0x2ed18a['identifier']?_0x2ed18a['identifier']:'undefined'!=typeof _0x2ed18a['pointerId']?_0x2ed18a['pointerId']:0x1,_0x1258b0=0x0;
_0x1258b0<this['touches']['length'];
++_0x1258b0)if(this['touches'][_0x1258b0]['identifier']==_0x15c0be){
var _0x4f1c36=(_0x2ed18a['clientY']-_0x42cc18['top'])/_0x100eb5;
this['touches'][_0x1258b0]['x']=(_0x2ed18a['clientX']-_0x42cc18['left'])/_0x1a291b;
this['touches'][_0x1258b0]['y']=_0x4f1c36;

}try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x144634){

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

},'initUnset':function(_0xee3fb4,_0x28d423){
null===this['get'](_0xee3fb4)&&this['set'](_0xee3fb4,_0x28d423);

},'set':function(_0x2da146,_0x1e131d){
this['tempData'][_0x2da146]=JSON['stringify'](_0x1e131d);

},'setHighest':function(_0x5f1064,_0x5bec1f){
_0x5bec1f>this['getFloat'](_0x5f1064)&&this['set'](_0x5f1064,_0x5bec1f);

},'get':function(_0x18fe3a){
return'undefined'==typeof this['tempData'][_0x18fe3a]?null:JSON['parse'](this['tempData'][_0x18fe3a]);

},'getInt':function(_0x1590a){
return~~this['get'](_0x1590a);

},'getFloat':function(_0x2b9fde){
return parseFloat(this['get'](_0x2b9fde));

},'getBool':function(_0x2d83a7){
return!!this['get'](_0x2d83a7);

},'isSet':function(_0x4d881b){
return null!==this['get'](_0x4d881b);

},'remove':function(_0x37fb79){
delete this['tempData'][_0x37fb79];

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

}catch(_0x5c5438){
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

},'press':function(_0x3762b0){
return ig['input']['pressed'](_0x3762b0)||this['gamepad']&&this['gamepad']['press'](_0x3762b0)?!0x0:!0x1;

},'held':function(_0x28c513){
return ig['input']['state'](_0x28c513)||this['gamepad']&&this['gamepad']['state'](_0x28c513)?!0x0:!0x1;

},'release':function(_0x452caa){
return ig['input']['released'](_0x452caa)||this['gamepad']&&this['gamepad']['released'](_0x452caa)?!0x0:!0x1;

},'getClickPos':function(){
return this['mouse']['getPos']();

},'getTouchesPos':function(){
return this['multitouch']['getTouchesPos']();

},'checkOverlap':function(_0x37478f,_0x47be5e,_0x1289f0,_0x1ce74a,_0xea3da2){
return _0x37478f['x']>_0x47be5e+_0x1ce74a||_0x37478f['x']<_0x47be5e||_0x37478f['y']>_0x1289f0+_0xea3da2||_0x37478f['y']<_0x1289f0?!0x1:!0x0;

},'_supportsLocalStorage':function(){
try{
return localStorage['setItem']('test','test'),localStorage['removeItem']('test'),this['localStorageSupport']='localStorage'in window&&null!==window['localStorage'];

}catch(_0x451db0){
return this['localStorageSupport'];

}
},'storageIsSet':function(_0x3bbefb){
return!this['localStorageSupport']?null:this['storage']['isSet'](_0x3bbefb);

},'storageGet':function(_0x4bb18e){
return!this['localStorageSupport']?null:this['storage']['get'](_0x4bb18e);

},'storageSet':function(_0x4c530b,_0x3e9bd1){
if(!this['localStorageSupport'])return null;
this['storage']['set'](_0x4c530b,_0x3e9bd1);

},'assert':function(_0x38aa45,_0xba4767,_0x5a26fb){
if(_0xba4767!==_0x5a26fb)throw'actualValue:'+_0xba4767+'\x20not\x20equal\x20to\x20testValue:'+_0x5a26fb+'\x20at\x20'+_0x38aa45;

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
'soundBeachVolley':0.5,'music':0.5,'level':0x1,'score':0x0,'tutorial':!0x0
};

};
ig['Game']['prototype']['setupStorageManager']=function(){
'undefined'===typeof this['name']?console['error']('Cannot\x20found\x20Game\x20Name,\x20Storage\x20Manager\x20Cancelled.'):'undefined'===typeof this['version']?console['error']('Cannot\x20found\x20Game\x20Version,\x20Storage\x20Manager\x20Cancelled.'):(this['io']||(this['io']=new IoManager(),console['log']('IO\x20Manager\x20doesn\x27t\x20existed.\x20Initialize...')),console['log']('Plug\x20in\x20Storage\x20Manager'),this['storage']=this['io']['storage'],this['storageName']=this['name']+'-v'+this['version'],this['loadAll']());

};
ig['Game']['prototype']['loadAll']=function(){
var _0x38a0fb=this['storage']['get'](this['storageName']);
if(null===_0x38a0fb||'undefined'===typeof _0x38a0fb)_0x38a0fb=this['initData']();
for(var _0x249658 in _0x38a0fb)this['sessionData'][_0x249658]=_0x38a0fb[_0x249658];
this['storage']['set'](this['storageName'],_0x38a0fb);

};
ig['Game']['prototype']['saveAll']=function(){
var _0x384c98=this['storage']['get'](this['storageName']),_0x1725ef;
for(_0x1725ef in _0x384c98)_0x384c98[_0x1725ef]=this['sessionData'][_0x1725ef];
this['storage']['set'](this['storageName'],_0x384c98);

};
ig['Game']['prototype']['load']=function(_0x23615f){
return this['storage']['get'](this['storageName'])[_0x23615f];

};
ig['Game']['prototype']['save']=function(_0x1de33f,_0x2d1da9){
var _0x1233be=this['storage']['get'](this['storageName']);
_0x1233be[_0x1de33f]=_0x2d1da9;
this['storage']['set'](this['storageName'],_0x1233be);

};

});
ig['baked']=!0x0;
ig['module']('plugins.splash-loader')['requires']('impact.loader','impact.animation')['defines'](function(){
ig['SplashLoader']=ig['Loader']['extend']({
'tapToStartDivId':'tap-to-start','bg':new ig['Image']('media/graphics/sprites/bg.png'),'splashDesktop':new ig['Image']('media/graphics/sprites/menu/title.png'),'splashMobile':new ig['Image']('media/graphics/sprites/menu/title.png'),'loadingFrameImage':new ig['Image']('media/graphics/sprites/loading-frame.png'),'loadingBarImage':new ig['Image']('media/graphics/sprites/loading-bar.png'),'loadingFrameSize':{
'x':0x1ab,'y':0x1c
},'loadingBarSize':{
'x':0x1a8,'y':0x19
},'init':function(_0x5742eb,_0x450151){
this['parent'](_0x5742eb,_0x450151);
ig['apiHandler']['run']('MJSPreroll');

},'end':function(){
this['parent']();
this['_drawStatus']=0x1;
this['draw']();
_SETTINGS['TapToStartAudioUnlock']['Enabled']?this['tapToStartDiv'](function(){
ig['system']['setGame'](MyGame);

}):ig['system']['setGame'](MyGame);

},'tapToStartDiv':function(_0x4b0f03){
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
'undefined'!==typeof ig['sizeHandler']?'undefined'!==typeof ig['sizeHandler']['coreDivsToResize']&&ig['sizeHandler']['coreDivsToResize']['push']('#'+this['tapToStartDivId']):'undefined'!==typeof coreDivsToResize&&(coreDivsToResize['push'](this['tapToStartDivId']),'function'===typeof sizeHandler&&sizeHandler());

}catch(_0x174063){
console['log'](_0x174063);

}this['desktopCoverDIV']['addEventListener']('click',function(){
ig['soundHandler']['unlockWebAudio']();
this['setAttribute']('style','visibility:\x20hidden;
');
'function'===typeof _0x4b0f03&&_0x4b0f03();

});

}
},'setupCustomAnimation':function(){
this['animHeight']=this['customAnim']['height'];
this['animWidth']=this['customAnim']['width'];
this['customAnim']=new ig['Animation'](this['customAnim'],0.025,[0x0,0x1,0x2,0x3,0x4,0x5,0x6,0x7]);

},'animate':function(){
ig['Timer']['step']();

},'drawCheck':0x0,'draw':function(){
this['_drawStatus']+=(this['status']-this['_drawStatus'])/0x5;
0x1===this['drawCheck']&&console['log']('Font\x20should\x20be\x20loaded\x20before\x20loader\x20draw\x20loop');
0x2>this['drawCheck']&&this['drawCheck']++;
ig['system']['context']['fillStyle']='#000';
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
var _0x8c38bc,_0x56e5a5,_0x13622b=ig['responsive']['toAnchor'](0x0,0x0,'center-middle'),_0xc35f5e=ig['responsive']['fillScale'];
ig['responsive']['drawScaledImage'](this['bg'],_0x13622b['x'],_0x13622b['y'],_0xc35f5e,0x2*_0xc35f5e,0.5,0.5);
ig['ua']['mobile']?(_0x8c38bc=0.5*ig['system']['width']-this['loadingFrameSize']['x']/0x2,_0x56e5a5=0.67*ig['system']['height'],this['loadingFrameImage']['draw'](_0x8c38bc,_0x56e5a5,0x0,0x0,this['loadingFrameSize']['x'],this['loadingFrameSize']['y']),this['loadingBarImage']['draw'](_0x8c38bc+0x5,_0x56e5a5+0x1,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),this['splashMobile']['draw'](_0x13622b['x']-0.5*this['splashMobile']['width'],_0x13622b['y']-0.5*this['splashMobile']['height']-0x14)):(_0x8c38bc=0.5*ig['system']['width']-this['loadingFrameSize']['x']/0x2,_0x56e5a5=0.67*ig['system']['height'],this['loadingFrameImage']['draw'](_0x8c38bc,_0x56e5a5,0x0,0x0,this['loadingFrameSize']['x'],this['loadingFrameSize']['y']),this['loadingBarImage']['draw'](_0x8c38bc+0x5,_0x56e5a5+0x1,0x0,0x0,this['loadingBarSize']['x']*this['_drawStatus'],this['loadingBarSize']['y']),ig['responsive']['drawScaledImage'](this['splashDesktop'],_0x13622b['x'],_0x13622b['y']-0x78,0.5*_0xc35f5e,0.5*_0xc35f5e,0.5,0.5));

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tween')['requires']('impact.entity')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x236bbf){
for(var _0x38ec3f=0x0;
_0x38ec3f<this['length'];
++_0x38ec3f)if(this[_0x38ec3f]===_0x236bbf)return _0x38ec3f;
return-0x1;

});
ig['Entity']['prototype']['tweens']=[];
ig['Entity']['prototype']['_preTweenUpdate']=ig['Entity']['prototype']['update'];
ig['Entity']['prototype']['update']=function(){
this['_preTweenUpdate']();
if(0x0<this['tweens']['length']){
for(var _0x1a8602=[],_0xab2782=0x0;
_0xab2782<this['tweens']['length'];
_0xab2782++)this['tweens'][_0xab2782]['update'](),this['tweens'][_0xab2782]['complete']||_0x1a8602['push'](this['tweens'][_0xab2782]);
this['tweens']=_0x1a8602;

}
};
ig['Entity']['prototype']['tween']=function(_0x126908,_0x3b53ea,_0x355f01){
_0x126908=new ig['Tween'](this,_0x126908,_0x3b53ea,_0x355f01);
this['tweens']['push'](_0x126908);
return _0x126908;

};
ig['Entity']['prototype']['pauseTweens']=function(){
for(var _0x187c48=0x0;
_0x187c48<this['tweens']['length'];
_0x187c48++)this['tweens'][_0x187c48]['pause']();

};
ig['Entity']['prototype']['resumeTweens']=function(){
for(var _0x26ba64=0x0;
_0x26ba64<this['tweens']['length'];
_0x26ba64++)this['tweens'][_0x26ba64]['resume']();

};
ig['Entity']['prototype']['stopTweens']=function(_0x1b47e5){
for(var _0x22edee=0x0;
_0x22edee<this['tweens']['length'];
_0x22edee++)this['tweens'][_0x22edee]['stop'](_0x1b47e5);

};
ig['Tween']=function(_0x32ee7d,_0x55840e,_0xc92e2a,_0x414a54){
var _0x220b7d={

},_0x152bc={

},_0x41ca03={

},_0x3808de=0x0,_0x2ef67d=!0x1,_0x12ad66=!0x1,_0x5ef1e2=!0x1;
this['duration']=_0xc92e2a;
this['paused']=this['complete']=!0x1;
this['easing']=ig['Tween']['Easing']['Linear']['EaseNone'];
this['onComplete']=this['onUpdate']=!0x1;
this['loop']=this['delay']=0x0;
this['loopCount']=-0x1;
ig['merge'](this,_0x414a54);
this['loopNum']=this['loopCount'];
this['chain']=function(_0x137f1c){
_0x5ef1e2=_0x137f1c;

};
this['initEnd']=function(_0x3f429e,_0x43ab1d,_0x3f1cc8){
if('object'!==typeof _0x43ab1d[_0x3f429e])_0x3f1cc8[_0x3f429e]=_0x43ab1d[_0x3f429e];
else for(subprop in _0x43ab1d[_0x3f429e])_0x3f1cc8[_0x3f429e]||(_0x3f1cc8[_0x3f429e]={

}),this['initEnd'](subprop,_0x43ab1d[_0x3f429e],_0x3f1cc8[_0x3f429e]);

};
this['initStart']=function(_0x48d9d1,_0x50f63c,_0x4246f8,_0x1122da){
if('object'!==typeof _0x4246f8[_0x48d9d1])'undefined'!==typeof _0x50f63c[_0x48d9d1]&&(_0x1122da[_0x48d9d1]=_0x4246f8[_0x48d9d1]);
else for(subprop in _0x4246f8[_0x48d9d1])_0x1122da[_0x48d9d1]||(_0x1122da[_0x48d9d1]={

}),'undefined'!==typeof _0x50f63c[_0x48d9d1]&&this['initStart'](subprop,_0x50f63c[_0x48d9d1],_0x4246f8[_0x48d9d1],_0x1122da[_0x48d9d1]);

};
this['start']=function(){
this['paused']=this['complete']=!0x1;
this['loopNum']=this['loopCount'];
_0x3808de=0x0;
-0x1==_0x32ee7d['tweens']['indexOf'](this)&&_0x32ee7d['tweens']['push'](this);
_0x12ad66=!0x0;
_0x2ef67d=new ig['Timer']();
for(var _0x2cbfa8 in _0x55840e)this['initEnd'](_0x2cbfa8,_0x55840e,_0x152bc);
for(_0x2cbfa8 in _0x152bc)this['initStart'](_0x2cbfa8,_0x152bc,_0x32ee7d,_0x220b7d),this['initDelta'](_0x2cbfa8,_0x41ca03,_0x32ee7d,_0x152bc);

};
this['initDelta']=function(_0x10f631,_0x5e8106,_0x509c4e,_0x47af8e){
if('object'!==typeof _0x47af8e[_0x10f631])_0x5e8106[_0x10f631]=_0x47af8e[_0x10f631]-_0x509c4e[_0x10f631];
else for(subprop in _0x47af8e[_0x10f631])_0x5e8106[_0x10f631]||(_0x5e8106[_0x10f631]={

}),this['initDelta'](subprop,_0x5e8106[_0x10f631],_0x509c4e[_0x10f631],_0x47af8e[_0x10f631]);

};
this['propUpdate']=function(_0x56dd50,_0x17db57,_0x348845,_0x10cd7c,_0x1105a9){
if('object'!==typeof _0x348845[_0x56dd50])_0x17db57[_0x56dd50]='undefined'!=typeof _0x348845[_0x56dd50]?_0x348845[_0x56dd50]+_0x10cd7c[_0x56dd50]*_0x1105a9:_0x17db57[_0x56dd50];
else for(subprop in _0x348845[_0x56dd50])this['propUpdate'](subprop,_0x17db57[_0x56dd50],_0x348845[_0x56dd50],_0x10cd7c[_0x56dd50],_0x1105a9);

};
this['propSet']=function(_0x1c1881,_0x47de69,_0x2d619c){
if('object'!==typeof _0x47de69[_0x1c1881])_0x2d619c[_0x1c1881]=_0x47de69[_0x1c1881];
else for(subprop in _0x47de69[_0x1c1881])_0x2d619c[_0x1c1881]||(_0x2d619c[_0x1c1881]={

}),this['propSet'](subprop,_0x47de69[_0x1c1881],_0x2d619c[_0x1c1881]);

};
this['update']=function(){
if(!_0x12ad66)return!0x1;
if(this['delay']){
if(_0x2ef67d['delta']()<this['delay'])return;
this['delay']=0x0;
_0x2ef67d['reset']();

}if(this['paused']||this['complete'])return!0x1;
var _0x4ae28e=(_0x2ef67d['delta']()+_0x3808de)/this['duration'],_0x4ae28e=0x1<_0x4ae28e?0x1:_0x4ae28e,_0x2bfb52=this['easing'](_0x4ae28e);
for(property in _0x41ca03)this['propUpdate'](property,_0x32ee7d,_0x220b7d,_0x41ca03,_0x2bfb52);
if(this['onUpdate'])this['onUpdate']();
if(0x1<=_0x4ae28e){
if(0x0==this['loopNum']||!this['loop']){
this['complete']=!0x0;
if(this['onComplete'])this['onComplete']();
_0x5ef1e2&&_0x5ef1e2['start']();
return!0x1;

}if(this['loop']==ig['Tween']['Loop']['Revert']){
for(property in _0x220b7d)this['propSet'](property,_0x220b7d,_0x32ee7d);
_0x3808de=0x0;
_0x2ef67d['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}else if(this['loop']==ig['Tween']['Loop']['Reverse']){
_0x4ae28e={

};
_0x2bfb52={

};
ig['merge'](_0x4ae28e,_0x152bc);
ig['merge'](_0x2bfb52,_0x220b7d);
ig['merge'](_0x220b7d,_0x4ae28e);
ig['merge'](_0x152bc,_0x2bfb52);
for(property in _0x152bc)this['initDelta'](property,_0x41ca03,_0x32ee7d,_0x152bc);
_0x3808de=0x0;
_0x2ef67d['reset']();
-0x1!=this['loopNum']&&this['loopNum']--;

}
}
};
this['pause']=function(){
this['paused']=!0x0;
_0x2ef67d&&_0x2ef67d['delta']&&(_0x3808de+=_0x2ef67d['delta']());

};
this['resume']=function(){
this['paused']=!0x1;
_0x2ef67d&&_0x2ef67d['reset']&&_0x2ef67d['reset']();

};
this['stop']=function(_0x7ee4de){
_0x7ee4de&&(this['loop']=this['complete']=this['paused']=!0x1,_0x3808de+=_0xc92e2a,this['update']());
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
ig['Tween']['Easing']['Linear']['EaseNone']=function(_0x2d21fd){
return _0x2d21fd;

};
ig['Tween']['Easing']['Quadratic']['EaseIn']=function(_0x4b2054){
return _0x4b2054*_0x4b2054;

};
ig['Tween']['Easing']['Quadratic']['EaseOut']=function(_0x528a87){
return-_0x528a87*(_0x528a87-0x2);

};
ig['Tween']['Easing']['Quadratic']['EaseInOut']=function(_0x34414c){
return 0x1>(_0x34414c*=0x2)?0.5*_0x34414c*_0x34414c:-0.5*(--_0x34414c*(_0x34414c-0x2)-0x1);

};
ig['Tween']['Easing']['Cubic']['EaseIn']=function(_0x580da9){
return _0x580da9*_0x580da9*_0x580da9;

};
ig['Tween']['Easing']['Cubic']['EaseOut']=function(_0x583da9){
return--_0x583da9*_0x583da9*_0x583da9+0x1;

};
ig['Tween']['Easing']['Cubic']['EaseInOut']=function(_0x3f7319){
return 0x1>(_0x3f7319*=0x2)?0.5*_0x3f7319*_0x3f7319*_0x3f7319:0.5*((_0x3f7319-=0x2)*_0x3f7319*_0x3f7319+0x2);

};
ig['Tween']['Easing']['Quartic']['EaseIn']=function(_0x540f80){
return _0x540f80*_0x540f80*_0x540f80*_0x540f80;

};
ig['Tween']['Easing']['Quartic']['EaseOut']=function(_0x251cfd){
return-(--_0x251cfd*_0x251cfd*_0x251cfd*_0x251cfd-0x1);

};
ig['Tween']['Easing']['Quartic']['EaseInOut']=function(_0x508173){
return 0x1>(_0x508173*=0x2)?0.5*_0x508173*_0x508173*_0x508173*_0x508173:-0.5*((_0x508173-=0x2)*_0x508173*_0x508173*_0x508173-0x2);

};
ig['Tween']['Easing']['Quintic']['EaseIn']=function(_0x55505b){
return _0x55505b*_0x55505b*_0x55505b*_0x55505b*_0x55505b;

};
ig['Tween']['Easing']['Quintic']['EaseOut']=function(_0x5b86ea){
return(_0x5b86ea-=0x1)*_0x5b86ea*_0x5b86ea*_0x5b86ea*_0x5b86ea+0x1;

};
ig['Tween']['Easing']['Quintic']['EaseInOut']=function(_0x323a6b){
return 0x1>(_0x323a6b*=0x2)?0.5*_0x323a6b*_0x323a6b*_0x323a6b*_0x323a6b*_0x323a6b:0.5*((_0x323a6b-=0x2)*_0x323a6b*_0x323a6b*_0x323a6b*_0x323a6b+0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseIn']=function(_0x535bf6){
return-Math['cos'](_0x535bf6*Math['PI']/0x2)+0x1;

};
ig['Tween']['Easing']['Sinusoidal']['EaseOut']=function(_0x30e0bb){
return Math['sin'](_0x30e0bb*Math['PI']/0x2);

};
ig['Tween']['Easing']['Sinusoidal']['EaseInOut']=function(_0x5257c9){
return-0.5*(Math['cos'](Math['PI']*_0x5257c9)-0x1);

};
ig['Tween']['Easing']['Exponential']['EaseIn']=function(_0x449b9f){
return 0x0==_0x449b9f?0x0:Math['pow'](0x2,0xa*(_0x449b9f-0x1));

};
ig['Tween']['Easing']['Exponential']['EaseOut']=function(_0x4d5e33){
return 0x1==_0x4d5e33?0x1:-Math['pow'](0x2,-0xa*_0x4d5e33)+0x1;

};
ig['Tween']['Easing']['Exponential']['EaseInOut']=function(_0x12182c){
return 0x0==_0x12182c?0x0:0x1==_0x12182c?0x1:0x1>(_0x12182c*=0x2)?0.5*Math['pow'](0x2,0xa*(_0x12182c-0x1)):0.5*(-Math['pow'](0x2,-0xa*(_0x12182c-0x1))+0x2);

};
ig['Tween']['Easing']['Circular']['EaseIn']=function(_0x1b49bb){
return-(Math['sqrt'](0x1-_0x1b49bb*_0x1b49bb)-0x1);

};
ig['Tween']['Easing']['Circular']['EaseOut']=function(_0x3ff6af){
return Math['sqrt'](0x1- --_0x3ff6af*_0x3ff6af);

};
ig['Tween']['Easing']['Circular']['EaseInOut']=function(_0x2b6f29){
return 0x1>(_0x2b6f29/=0.5)?-0.5*(Math['sqrt'](0x1-_0x2b6f29*_0x2b6f29)-0x1):0.5*(Math['sqrt'](0x1-(_0x2b6f29-=0x2)*_0x2b6f29)+0x1);

};
ig['Tween']['Easing']['Elastic']['EaseIn']=function(_0x2834ce){
var _0x53162a,_0x121501=0.1,_0xde1641=0.4;
if(0x0==_0x2834ce)return 0x0;
if(0x1==_0x2834ce)return 0x1;
_0xde1641||(_0xde1641=0.3);
!_0x121501||0x1>_0x121501?(_0x121501=0x1,_0x53162a=_0xde1641/0x4):_0x53162a=_0xde1641/(0x2*Math['PI'])*Math['asin'](0x1/_0x121501);
return-(_0x121501*Math['pow'](0x2,0xa*(_0x2834ce-=0x1))*Math['sin'](0x2*(_0x2834ce-_0x53162a)*Math['PI']/_0xde1641));

};
ig['Tween']['Easing']['Elastic']['EaseOut']=function(_0x2365af){
var _0x28e658,_0x57a5dd=0.1,_0x468336=0.4;
if(0x0==_0x2365af)return 0x0;
if(0x1==_0x2365af)return 0x1;
_0x468336||(_0x468336=0.3);
!_0x57a5dd||0x1>_0x57a5dd?(_0x57a5dd=0x1,_0x28e658=_0x468336/0x4):_0x28e658=_0x468336/(0x2*Math['PI'])*Math['asin'](0x1/_0x57a5dd);
return _0x57a5dd*Math['pow'](0x2,-0xa*_0x2365af)*Math['sin'](0x2*(_0x2365af-_0x28e658)*Math['PI']/_0x468336)+0x1;

};
ig['Tween']['Easing']['Elastic']['EaseInOut']=function(_0x42483f){
var _0x29c1ae,_0x4ae7d8=0.1,_0x4534a8=0.4;
if(0x0==_0x42483f)return 0x0;
if(0x1==_0x42483f)return 0x1;
_0x4534a8||(_0x4534a8=0.3);
!_0x4ae7d8||0x1>_0x4ae7d8?(_0x4ae7d8=0x1,_0x29c1ae=_0x4534a8/0x4):_0x29c1ae=_0x4534a8/(0x2*Math['PI'])*Math['asin'](0x1/_0x4ae7d8);
return 0x1>(_0x42483f*=0x2)?-0.5*_0x4ae7d8*Math['pow'](0x2,0xa*(_0x42483f-=0x1))*Math['sin'](0x2*(_0x42483f-_0x29c1ae)*Math['PI']/_0x4534a8):0.5*_0x4ae7d8*Math['pow'](0x2,-0xa*(_0x42483f-=0x1))*Math['sin'](0x2*(_0x42483f-_0x29c1ae)*Math['PI']/_0x4534a8)+0x1;

};
ig['Tween']['Easing']['Back']['EaseIn']=function(_0xfbb6d8){
return _0xfbb6d8*_0xfbb6d8*(2.70158*_0xfbb6d8-1.70158);

};
ig['Tween']['Easing']['Back']['EaseOut']=function(_0x50bd02){
return(_0x50bd02-=0x1)*_0x50bd02*(2.70158*_0x50bd02+1.70158)+0x1;

};
ig['Tween']['Easing']['Back']['EaseInOut']=function(_0x1edc5a){
return 0x1>(_0x1edc5a*=0x2)?0.5*_0x1edc5a*_0x1edc5a*(3.5949095*_0x1edc5a-2.5949095):0.5*((_0x1edc5a-=0x2)*_0x1edc5a*(3.5949095*_0x1edc5a+2.5949095)+0x2);

};
ig['Tween']['Easing']['Bounce']['EaseIn']=function(_0x1f502e){
return 0x1-ig['Tween']['Easing']['Bounce']['EaseOut'](0x1-_0x1f502e);

};
ig['Tween']['Easing']['Bounce']['EaseOut']=function(_0x48fce3){
return(_0x48fce3/=0x1)<0x1/2.75?7.5625*_0x48fce3*_0x48fce3:_0x48fce3<0x2/2.75?7.5625*(_0x48fce3-=1.5/2.75)*_0x48fce3+0.75:_0x48fce3<2.5/2.75?7.5625*(_0x48fce3-=2.25/2.75)*_0x48fce3+0.9375:7.5625*(_0x48fce3-=2.625/2.75)*_0x48fce3+0.984375;

};
ig['Tween']['Easing']['Bounce']['EaseInOut']=function(_0x285177){
return 0.5>_0x285177?0.5*ig['Tween']['Easing']['Bounce']['EaseIn'](0x2*_0x285177):0.5*ig['Tween']['Easing']['Bounce']['EaseOut'](0x2*_0x285177-0x1)+0.5;

};
ig['Tween']['Interpolation']={
'Linear':function(_0x19af2b,_0x5cc0f0){
var _0x15a249=_0x19af2b['length']-0x1,_0x50327d=_0x15a249*_0x5cc0f0,_0x2ebd6f=Math['floor'](_0x50327d),_0x3c4fe8=TWEEN['Interpolation']['Utils']['Linear'];
return 0x0>_0x5cc0f0?_0x3c4fe8(_0x19af2b[0x0],_0x19af2b[0x1],_0x50327d):0x1<_0x5cc0f0?_0x3c4fe8(_0x19af2b[_0x15a249],_0x19af2b[_0x15a249-0x1],_0x15a249-_0x50327d):_0x3c4fe8(_0x19af2b[_0x2ebd6f],_0x19af2b[_0x2ebd6f+0x1>_0x15a249?_0x15a249:_0x2ebd6f+0x1],_0x50327d-_0x2ebd6f);

}
};

});
ig['baked']=!0x0;
ig['module']('plugins.patches.entity-patch')['requires']('impact.entity')['defines'](function(){
ig['Entity']['inject']({
'handleMovementTrace':function(_0x265250){
this['standing']=!0x1;
_0x265250['collision']['y']&&(0x0<this['bounciness']&&Math['abs'](this['vel']['y'])>this['minBounceVelocity']?this['vel']['y']*=-this['bounciness']:(0x0<this['vel']['y']&&(this['standing']=!0x0),this['vel']['y']=0x0));
_0x265250['collision']['x']&&(this['vel']['x']=0x0<this['bounciness']&&Math['abs'](this['vel']['x'])>this['minBounceVelocity']?this['vel']['x']*-this['bounciness']:0x0);
if(_0x265250['collision']['slope']){
var _0x19785e=_0x265250['collision']['slope'];
if(0x0<this['bounciness']){
var _0x3d6e45=this['vel']['x']*_0x19785e['nx']+this['vel']['y']*_0x19785e['ny'];
this['vel']['x']=(this['vel']['x']-0x2*_0x19785e['nx']*_0x3d6e45)*this['bounciness'];
this['vel']['y']=(this['vel']['y']-0x2*_0x19785e['ny']*_0x3d6e45)*this['bounciness'];

}else _0x3d6e45=(this['vel']['x']*_0x19785e['x']+this['vel']['y']*_0x19785e['y'])/(_0x19785e['x']*_0x19785e['x']+_0x19785e['y']*_0x19785e['y']),this['vel']['x']=_0x19785e['x']*_0x3d6e45,this['vel']['y']=_0x19785e['y']*_0x3d6e45,_0x19785e=Math['atan2'](_0x19785e['x'],_0x19785e['y']),_0x19785e>this['slopeStanding']['min']&&_0x19785e<this['slopeStanding']['max']&&(this['standing']=!0x0);

}this['pos']['x']=_0x265250['pos']['x'];
this['pos']['y']=_0x265250['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.tweens-handler')['requires']('impact.entity','plugins.tween','plugins.patches.entity-patch')['defines'](function(){
Array['prototype']['indexOf']||(Array['prototype']['indexOf']=function(_0x9a91a0){
for(var _0x9453d7=0x0;
_0x9453d7<this['length'];
++_0x9453d7)if(this[_0x9453d7]===_0x9a91a0)return _0x9453d7;
return-0x1;

});
ig['TweensHandler']=ig['Class']['extend']({
'_tweens':[],'_systemPausedTweens':[],'init':function(){

},'getAll':function(){
return this['_tweens'];

},'removeAll':function(){
this['_tweens']=[];

},'add':function(_0x2628c3){
this['_tweens']['push'](_0x2628c3);

},'remove':function(_0x360f17){
_0x360f17=this['_tweens']['indexOf'](_0x360f17);
-0x1!==_0x360f17&&this['_tweens']['splice'](_0x360f17,0x1);

},'onSystemPause':function(){
if(0x0===this['_tweens']['length'])return!0x1;
for(var _0x260d19=0x0,_0x15f1bb=null;
_0x260d19<this['_tweens']['length'];
)_0x15f1bb=this['_tweens'][_0x260d19],_0x15f1bb['_isPlaying']&&(this['_systemPausedTweens']['push'](_0x15f1bb),_0x15f1bb['pause']()),_0x260d19++;
return!0x0;

},'onSystemResume':function(){
if(0x0===this['_systemPausedTweens']['length'])return!0x1;
for(var _0x322d90=0x0;
_0x322d90<this['_systemPausedTweens']['length'];
)this['_systemPausedTweens'][_0x322d90]['resume'](),_0x322d90++;
this['_systemPausedTweens']=[];
return!0x0;

},'update':function(_0x20e15f,_0x191c9e){
if(0x0===this['_tweens']['length'])return!0x1;
var _0x42e8e6=0x0;
for(_0x20e15f=void 0x0!==_0x20e15f?_0x20e15f:ig['game']['tweens']['now']();
_0x42e8e6<this['_tweens']['length'];
)this['_tweens'][_0x42e8e6]['update'](_0x20e15f)||_0x191c9e?_0x42e8e6++:this['_tweens']['splice'](_0x42e8e6,0x1);
return!0x0;

},'now':function(){
return Date['now']();

}
});
ig['TweenDef']=ig['Class']['extend']({
'_ent':null,'_valuesStart':{

},'_valuesEnd':{

},'_valuesStartRepeat':{

},'_duration':0x3e8,'_repeat':0x0,'_yoyo':!0x1,'_isPlaying':!0x1,'_reversed':!0x1,'_delayTime':0x0,'_startTime':null,'_pauseTime':null,'_easingFunction':ig['Tween']['Easing']['Linear']['EaseNone'],'_interpolationFunction':ig['Tween']['Interpolation']['Linear'],'_chainedTweens':[],'_onStartCallback':null,'_onStartCallbackFired':!0x1,'_onUpdateCallback':null,'_onCompleteCallback':null,'_onStopCallback':null,'_onPauseCallback':null,'_onResumeCallback':null,'_currentElapsed':0x0,'init':function(_0x4b0e16){
this['_object']=_0x4b0e16;

},'to':function(_0x3c99f6,_0x517d6a){
this['_valuesEnd']=_0x3c99f6;
void 0x0!==_0x517d6a&&(this['_duration']=_0x517d6a);
return this;

},'start':function(_0x4e7d4a){
if(this['_isPlaying'])return this;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
this['_onStartCallbackFired']=!0x1;
this['_startTime']=void 0x0!==_0x4e7d4a?_0x4e7d4a:ig['game']['tweens']['now']();
this['_startTime']+=this['_delayTime'];
for(var _0x52ccdc in this['_valuesEnd']){
if(this['_valuesEnd'][_0x52ccdc]instanceof Array){
if(0x0===this['_valuesEnd'][_0x52ccdc]['length'])continue;
this['_valuesEnd'][_0x52ccdc]=[this['_object'][_0x52ccdc]]['concat'](this['_valuesEnd'][_0x52ccdc]);

}void 0x0!==this['_object'][_0x52ccdc]&&(this['_valuesStart'][_0x52ccdc]=this['_object'][_0x52ccdc],!0x1===this['_valuesStart'][_0x52ccdc]instanceof Array&&(this['_valuesStart'][_0x52ccdc]*=0x1),this['_valuesStartRepeat'][_0x52ccdc]=this['_valuesStart'][_0x52ccdc]||0x0);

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
var _0xa964c7=ig['game']['tweens']['now']()-this['_pauseTime'];
this['_startTime']+=_0xa964c7;
ig['game']['tweens']['add'](this);
this['_isPlaying']=!0x0;
null!==this['_onResumeCallback']&&this['_onResumeCallback']['call'](this['_object'],this['_object']);
this['_pauseTime']=null;
return this;

},'end':function(){
this['update'](this['_startTime']+this['_duration']);
return this;

},'stopChainedTweens':function(){
for(var _0x2c31ec=0x0,_0x1489f1=this['_chainedTweens']['length'];
_0x2c31ec<_0x1489f1;
_0x2c31ec++)this['_chainedTweens'][_0x2c31ec]['stop']();

},'delay':function(_0x4ecd22){
this['_delayTime']=_0x4ecd22;
return this;

},'repeat':function(_0x51f6f1){
this['_repeat']=_0x51f6f1;
return this;

},'repeatDelay':function(_0x1fa8fa){
this['_repeatDelayTime']=_0x1fa8fa;
return this;

},'yoyo':function(_0x260a5e){
this['_yoyo']=_0x260a5e;
return this;

},'easing':function(_0x353851){
this['_easingFunction']=_0x353851;
return this;

},'interpolation':function(_0x459d51){
this['_interpolationFunction']=_0x459d51;
return this;

},'chain':function(){
this['_chainedTweens']=arguments;
return this;

},'onStart':function(_0x4b399a){
this['_onStartCallback']=_0x4b399a;
return this;

},'onUpdate':function(_0x401f15){
this['_onUpdateCallback']=_0x401f15;
return this;

},'onComplete':function(_0x2ae908){
this['_onCompleteCallback']=_0x2ae908;
return this;

},'onStop':function(_0x4f56cc){
this['_onStopCallback']=_0x4f56cc;
return this;

},'onPause':function(_0x24876f){
this['_onPauseCallback']=_0x24876f;
return this;

},'onResume':function(_0x45d4a0){
this['_onResumeCallback']=_0x45d4a0;
return this;

},'update':function(_0x1756c8){
var _0x3e68b2,_0x3e984a,_0x2f2eec;
if(_0x1756c8<this['_startTime'])return!0x0;
!0x1===this['_onStartCallbackFired']&&(null!==this['_onStartCallback']&&this['_onStartCallback']['call'](this['_object'],this['_object']),this['_onStartCallbackFired']=!0x0);
_0x3e984a=(_0x1756c8-this['_startTime'])/this['_duration'];
this['_currentElapsed']=_0x3e984a=0x1<_0x3e984a?0x1:_0x3e984a;
_0x2f2eec=this['_easingFunction'](_0x3e984a);
for(_0x3e68b2 in this['_valuesEnd'])if(void 0x0!==this['_valuesStart'][_0x3e68b2]){
var _0x439fd8=this['_valuesStart'][_0x3e68b2]||0x0,_0x55202b=this['_valuesEnd'][_0x3e68b2];
_0x55202b instanceof Array?this['_object'][_0x3e68b2]=this['_interpolationFunction'](_0x55202b,_0x2f2eec):('string'===typeof _0x55202b&&(_0x55202b='+'===_0x55202b['charAt'](0x0)||'-'===_0x55202b['charAt'](0x0)?_0x439fd8+parseFloat(_0x55202b):parseFloat(_0x55202b)),'number'===typeof _0x55202b&&(this['_object'][_0x3e68b2]=_0x439fd8+(_0x55202b-_0x439fd8)*_0x2f2eec));

}null!==this['_onUpdateCallback']&&this['_onUpdateCallback']['call'](this['_object'],this['_object'],_0x2f2eec);
if(0x1===_0x3e984a)if(0x0<this['_repeat']){
isFinite(this['_repeat'])&&this['_repeat']--;
for(_0x3e68b2 in this['_valuesStartRepeat'])'string'===typeof this['_valuesEnd'][_0x3e68b2]&&(this['_valuesStartRepeat'][_0x3e68b2]=_valuesStartRepeat[_0x3e68b2]+parseFloat(_valuesEnd[_0x3e68b2])),this['_yoyo']&&(_0x3e984a=this['_valuesStartRepeat'][_0x3e68b2],this['_valuesStartRepeat'][_0x3e68b2]=this['_valuesEnd'][_0x3e68b2],this['_valuesEnd'][_0x3e68b2]=_0x3e984a),this['_valuesStart'][_0x3e68b2]=this['_valuesStartRepeat'][_0x3e68b2];
this['_yoyo']&&(this['_reversed']=!this['_reversed']);
this['_startTime']=void 0x0!==this['_repeatDelayTime']?_0x1756c8+this['_repeatDelayTime']:_0x1756c8+this['_delayTime'];

}else{
null!==this['_onCompleteCallback']&&this['_onCompleteCallback']['call'](this['_object'],this['_object']);
_0x1756c8=0x0;
for(_0x3e68b2=this['_chainedTweens']['length'];
_0x1756c8<_0x3e68b2;
_0x1756c8++)this['_chainedTweens'][_0x1756c8]['start'](this['_startTime']+this['_duration']);
return!0x1;

}return!0x0;

}
});
var _0x395b2c=[0x1];
ig['Tween']['Interpolation']={
'Linear':function(_0x40f2ed,_0x411969){
var _0x43a4ad=_0x40f2ed['length']-0x1,_0x277f3d=_0x43a4ad*_0x411969,_0x4d8a40=Math['floor'](_0x277f3d),_0x3f5280=ig['Tween']['Interpolation']['Utils']['Linear'];
return 0x0>_0x411969?_0x3f5280(_0x40f2ed[0x0],_0x40f2ed[0x1],_0x277f3d):0x1<_0x411969?_0x3f5280(_0x40f2ed[_0x43a4ad],_0x40f2ed[_0x43a4ad-0x1],_0x43a4ad-_0x277f3d):_0x3f5280(_0x40f2ed[_0x4d8a40],_0x40f2ed[_0x4d8a40+0x1>_0x43a4ad?_0x43a4ad:_0x4d8a40+0x1],_0x277f3d-_0x4d8a40);

},'Bezier':function(_0x346d8f,_0x130bc5){
for(var _0xb2d290=0x0,_0x3fd5fd=_0x346d8f['length']-0x1,_0x5a0631=Math['pow'],_0x2fcfea=ig['Tween']['Interpolation']['Utils']['Bernstein'],_0x4b1c57=0x0;
_0x4b1c57<=_0x3fd5fd;
_0x4b1c57++)_0xb2d290+=_0x5a0631(0x1-_0x130bc5,_0x3fd5fd-_0x4b1c57)*_0x5a0631(_0x130bc5,_0x4b1c57)*_0x346d8f[_0x4b1c57]*_0x2fcfea(_0x3fd5fd,_0x4b1c57);
return _0xb2d290;

},'CatmullRom':function(_0x52946c,_0x34df1c){
var _0x3e78d4=_0x52946c['length']-0x1,_0x4c8d5f=_0x3e78d4*_0x34df1c,_0x45c1cc=Math['floor'](_0x4c8d5f),_0xefec1e=ig['Tween']['Interpolation']['Utils']['CatmullRom'];
return _0x52946c[0x0]===_0x52946c[_0x3e78d4]?(0x0>_0x34df1c&&(_0x45c1cc=Math['floor'](_0x4c8d5f=_0x3e78d4*(0x1+_0x34df1c))),_0xefec1e(_0x52946c[(_0x45c1cc-0x1+_0x3e78d4)%_0x3e78d4],_0x52946c[_0x45c1cc],_0x52946c[(_0x45c1cc+0x1)%_0x3e78d4],_0x52946c[(_0x45c1cc+0x2)%_0x3e78d4],_0x4c8d5f-_0x45c1cc)):0x0>_0x34df1c?_0x52946c[0x0]-(_0xefec1e(_0x52946c[0x0],_0x52946c[0x0],_0x52946c[0x1],_0x52946c[0x1],-_0x4c8d5f)-_0x52946c[0x0]):0x1<_0x34df1c?_0x52946c[_0x3e78d4]-(_0xefec1e(_0x52946c[_0x3e78d4],_0x52946c[_0x3e78d4],_0x52946c[_0x3e78d4-0x1],_0x52946c[_0x3e78d4-0x1],_0x4c8d5f-_0x3e78d4)-_0x52946c[_0x3e78d4]):_0xefec1e(_0x52946c[_0x45c1cc?_0x45c1cc-0x1:0x0],_0x52946c[_0x45c1cc],_0x52946c[_0x3e78d4<_0x45c1cc+0x1?_0x3e78d4:_0x45c1cc+0x1],_0x52946c[_0x3e78d4<_0x45c1cc+0x2?_0x3e78d4:_0x45c1cc+0x2],_0x4c8d5f-_0x45c1cc);

},'Utils':{
'Linear':function(_0x458b51,_0xde0572,_0x305d8){
return(_0xde0572-_0x458b51)*_0x305d8+_0x458b51;

},'Bernstein':function(_0x48b828,_0x4bfe27){
var _0x5e4ceb=ig['Tween']['Interpolation']['Utils']['Factorial'];
return _0x5e4ceb(_0x48b828)/_0x5e4ceb(_0x4bfe27)/_0x5e4ceb(_0x48b828-_0x4bfe27);

},'Factorial':function(_0x4b1d5a){
var _0x222afb=0x1;
if(_0x395b2c[_0x4b1d5a])return _0x395b2c[_0x4b1d5a];
for(var _0x51900b=_0x4b1d5a;
0x1<_0x51900b;
_0x51900b--)_0x222afb*=_0x51900b;
return _0x395b2c[_0x4b1d5a]=_0x222afb;

},'CatmullRom':function(_0x27844f,_0x384f0e,_0x3ca06a,_0x3e7452,_0xa7b7c9){
_0x27844f=0.5*(_0x3ca06a-_0x27844f);
_0x3e7452=0.5*(_0x3e7452-_0x384f0e);
var _0x531064=_0xa7b7c9*_0xa7b7c9;
return(0x2*_0x384f0e-0x2*_0x3ca06a+_0x27844f+_0x3e7452)*_0xa7b7c9*_0x531064+(-0x3*_0x384f0e+0x3*_0x3ca06a-0x2*_0x27844f-_0x3e7452)*_0x531064+_0x27844f*_0xa7b7c9+_0x384f0e;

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

}var _0xfba0cf=getQueryVariable('webview');
if(_0xfba0cf)switch(_0xfba0cf){
case'true':ig['ua']['is_uiwebview']=!0x0,console['log']('webview\x20mode');

}if(_0xfba0cf=getQueryVariable('debug'))switch(_0xfba0cf){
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
'init':function(_0xb7fe6e,_0x180e83){
this['game']=_0xb7fe6e;
this['levels']=[];
this['currentLevel']=0x0;
this['append'](_0x180e83);

},'loadLevel':function(_0x55b333){
for(var _0xe8769 in ig['sizeHandler']['dynamicClickableEntityDivs']){
var _0x359383=ig['domHandler']['getElementById']('#'+_0xe8769);
ig['domHandler']['hide'](_0x359383);

}this['currentLevel']=_0x55b333;
this['game']['loadLevel'](this['levels'][_0x55b333]);
return!0x0;

},'loadLevelWithoutEntities':function(_0x2cda3b){
this['currentLevel']=_0x2cda3b;
this['game']['loadLevelWithoutEntities'](this['levels'][_0x2cda3b]);
return!0x0;

},'append':function(_0x25a8c2){
newLevels=[];
return'object'===typeof _0x25a8c2?(_0x25a8c2['constructor']===[]['constructor']?newLevels=_0x25a8c2:newLevels[0x0]=_0x25a8c2,this['levels']=this['levels']['concat'](newLevels),!0x0):!0x1;

},'nextLevel':function(){
return this['currentLevel']+0x1<this['levels']['length']?this['loadLevel'](this['currentLevel']+0x1):!0x1;

},'previousLevel':function(){
return 0x0<=this['currentLevel']-0x1?this['loadLevel'](this['currentLevel']-0x1):!0x1;

},'jumpTo':function(_0x5d685c){
var _0x53f8c6=null;
for(i=0x0;
i<this['levels']['length'];
i++)this['levels'][i]==_0x5d685c&&(_0x53f8c6=i);
return 0x0<=_0x53f8c6?this['loadLevel'](_0x53f8c6):!0x1;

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

},'isSet':function(_0x74f085){
return null!==this['get'](_0x74f085);

},'initUnset':function(_0x3489c1,_0x545f9f){
null===this['get'](_0x3489c1)&&this['set'](_0x3489c1,_0x545f9f);

},'get':function(_0x124354){
if(!this['isCapable']())return null;
try{
return JSON['parse'](localStorage['getItem'](_0x124354));

}catch(_0x28c2cd){
return window['localStorage']['getItem'](_0x124354);

}
},'getInt':function(_0x2e5a7b){
return~~this['get'](_0x2e5a7b);

},'getFloat':function(_0x417b3a){
return parseFloat(this['get'](_0x417b3a));

},'getBool':function(_0x41923a){
return!!this['get'](_0x41923a);

},'key':function(_0x167c1e){
return this['isCapable']()?window['localStorage']['key'](_0x167c1e):null;

},'set':function(_0x337c2c,_0x104d60){
if(!this['isCapable']())return null;
try{
window['localStorage']['setItem'](_0x337c2c,JSON['stringify'](_0x104d60));

}catch(_0x4a8b0b){
console['log'](_0x4a8b0b);

}
},'setHighest':function(_0x3de94b,_0x42dca0){
_0x42dca0>this['getFloat'](_0x3de94b)&&this['set'](_0x3de94b,_0x42dca0);

},'remove':function(_0x4c47e4){
if(!this['isCapable']())return null;
window['localStorage']['removeItem'](_0x4c47e4);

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

}catch(_0x15c247){

}
},'requestFullscreen':function(){
var _0x1e8716=document['documentElement'];
_0x1e8716['requestFullscreen']?_0x1e8716['requestFullscreen']():_0x1e8716['webkitRequestFullscreen']?_0x1e8716['webkitRequestFullscreen']():_0x1e8716['mozRequestFullScreen']?_0x1e8716['mozRequestFullScreen']():_0x1e8716['msRequestFullscreen']?_0x1e8716['msRequestFullscreen']():console['log']('no\x20request\x20fullscreen\x20method\x20available');

},'exitFullscreen':function(){
document['exitFullscreen']?document['exitFullscreen']():document['webkitExitFullscreen']?document['webkitExitFullscreen']():document['mozCancelFullScreen']?document['mozCancelFullScreen']():document['msExitFullscreen']?document['msExitFullscreen']():console['log']('no\x20exit\x20fullscreen\x20method\x20available');

},'divs':{

}
};
ig['Director']['inject']({
'loadLevel':function(_0x257186){
var _0x2891dc=ig['Fullscreen']['divs'],_0x597e1e;
for(_0x597e1e in _0x2891dc)_0x2891dc=ig['domHandler']['getElementById']('#'+_0x597e1e),ig['domHandler']['hide'](_0x2891dc);
return this['parent'](_0x257186);

}
});
ig['SizeHandler']['inject']({
'resize':function(){
this['parent']();
var _0x34101f=ig['Fullscreen']['divs'],_0x416880;
for(_0x416880 in _0x34101f){
var _0x5a79f6=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']),_0x526924=ig['domHandler']['getElementById']('#'+_0x416880),_0x244936=_0x34101f[_0x416880]['entity_pos_x'],_0x1aeded=_0x34101f[_0x416880]['entity_pos_y'],_0x14f944=_0x34101f[_0x416880]['width'],_0x17acfb=_0x34101f[_0x416880]['height'],_0x913b03=ig['domHandler']['getElementById']('#canvas'),_0x3b84ad=ig['domHandler']['getOffsets'](_0x913b03);
ig['ua']['mobile']?(_0x913b03=_0x3b84ad['left'],_0x3b84ad=_0x3b84ad['top'],ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x244936=Math['floor'](_0x913b03+_0x244936*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x1aeded=Math['floor'](_0x3b84ad+_0x1aeded*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x14f944=Math['floor'](_0x14f944*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x17acfb=Math['floor'](_0x17acfb*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x244936=Math['floor'](_0x244936*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x1aeded=Math['floor'](_0x1aeded*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x14f944=Math['floor'](_0x14f944*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x17acfb=Math['floor'](_0x17acfb*ig['sizeHandler']['sizeRatio']['y'])+'px')):(_0x913b03=_0x3b84ad['left'],_0x3b84ad=_0x3b84ad['top'],_0x244936=Math['floor'](_0x913b03+_0x244936*_0x5a79f6)+'px',_0x1aeded=Math['floor'](_0x3b84ad+_0x1aeded*_0x5a79f6)+'px',_0x14f944=Math['floor'](_0x14f944*_0x5a79f6)+'px',_0x17acfb=Math['floor'](_0x17acfb*_0x5a79f6)+'px');
ig['domHandler']['css'](_0x526924,{
'float':'left','position':'absolute','left':_0x244936,'top':_0x1aeded,'width':_0x14f944,'height':_0x17acfb,'z-index':0x3
});
_0x34101f[_0x416880]['font-size']&&ig['domHandler']['css'](_0x526924,{
'font-size':_0x34101f[_0x416880]['font-size']*_0x5a79f6+'px'
});

}
}
});
ig['FullscreenButton']=ig['Entity']['extend']({
'enterImage':null,'exitImage':null,'isReady':!0x1,'zIndex':0xf423f,'identifier':null,'prevPos':{
'x':0x0,'y':0x0
},'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x1b0cec,_0x284e5b,_0x50358d){
this['parent'](_0x1b0cec,_0x284e5b,_0x50358d);
ig['Fullscreen']['isEnabled']()&&ig['Fullscreen']['enableFullscreenButton']?this['enterImage']['loaded']?this['initSize']():this['enterImage']['loadCallback']=function(){
this['initSize']();

}['bind'](this):this['kill']();

},'show':function(){
var _0x597de1=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x597de1&&ig['domHandler']['show'](_0x597de1);

},'hide':function(){
var _0x10587c=ig['domHandler']['getElementById']('#fullscreen-button-layer');
_0x10587c&&ig['domHandler']['hide'](_0x10587c);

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
var _0xc2281d=ig['domHandler']['getElementById']('#'+this['identifier']);
_0xc2281d?(ig['domHandler']['show'](_0xc2281d),ig['domHandler']['attr'](_0xc2281d,'onclick','ig.Fullscreen.toggleFullscreen()')):this['createClickableOutboundLayer']();

},'update':function(_0x33a9fa,_0x1c59b0){
_0x33a9fa=this['pos']['x'];
_0x1c59b0=this['pos']['y'];
this['size']['x']=this['enterImage']['width'];
this['size']['y']=this['enterImage']['height'];
this['isReady']&&!(this['prevPos']['x']===_0x33a9fa&&this['prevPos']['y']===_0x1c59b0)&&(ig['Fullscreen']['divs'][this['identifier']]={

},ig['Fullscreen']['divs'][this['identifier']]['width']=this['size']['x'],ig['Fullscreen']['divs'][this['identifier']]['height']=this['size']['y'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['Fullscreen']['divs'][this['identifier']]['entity_pos_y']=this['pos']['y'],this['prevPos']['x']=_0x33a9fa,this['prevPos']['y']=_0x1c59b0);

},'draw':function(){
this['isReady']&&(ig['Fullscreen']['isFullscreen']()?this['exitImage']['draw'](this['pos']['x'],this['pos']['y']):this['enterImage']['draw'](this['pos']['x'],this['pos']['y']));

},'createClickableOutboundLayer':function(){
var _0xbacbf4=this['identifier'],_0x2883e2=this['invisImagePath'],_0x35d860=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x35d860,'id',_0xbacbf4);
ig['domHandler']['attr'](_0x35d860,'onclick','ig.Fullscreen.toggleFullscreen()');
var _0x35427d=ig['domHandler']['create']('a'),_0x3cde07=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x3cde07,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x3cde07,'src',_0x2883e2);
_0x2883e2=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
var _0x3d9311=ig['domHandler']['getElementById']('#canvas'),_0x3d9311=ig['domHandler']['getOffsets'](_0x3d9311),_0x648e18=_0x3d9311['left'],_0x664a6c=_0x3d9311['top'];
console['log'](_0x3d9311['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x3d9311=Math['floor'](_0x648e18+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x664a6c=Math['floor'](_0x664a6c+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x648e18=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x2883e2=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x3d9311=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x664a6c=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x648e18=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2883e2=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x3d9311=ig['domHandler']['getElementById']('#canvas'),_0x3d9311=ig['domHandler']['getOffsets'](_0x3d9311),_0x648e18=_0x3d9311['left'],_0x664a6c=_0x3d9311['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x3d9311=Math['floor'](_0x648e18+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x664a6c=Math['floor'](_0x664a6c+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x648e18=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x2883e2=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x3d9311=Math['floor'](_0x648e18+this['pos']['x']*_0x2883e2)+'px',_0x664a6c=Math['floor'](_0x664a6c+this['pos']['y']*_0x2883e2)+'px',_0x648e18=Math['floor'](this['size']['x']*_0x2883e2)+'px',_0x2883e2=Math['floor'](this['size']['y']*_0x2883e2)+'px');
ig['domHandler']['css'](_0x35d860,{
'float':'left','position':'absolute','left':_0x3d9311,'top':_0x664a6c,'width':_0x648e18,'height':_0x2883e2,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x35d860,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x35427d,_0x3cde07);
ig['domHandler']['appendChild'](_0x35d860,_0x35427d);
ig['domHandler']['appendToBody'](_0x35d860);
ig['Fullscreen']['divs'][_0xbacbf4]={

};
ig['Fullscreen']['divs'][_0xbacbf4]['width']=this['size']['x'];
ig['Fullscreen']['divs'][_0xbacbf4]['height']=this['size']['y'];
ig['Fullscreen']['divs'][_0xbacbf4]['entity_pos_x']=this['pos']['x'];
ig['Fullscreen']['divs'][_0xbacbf4]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.responsive.responsive-utils')['requires']('impact.system')['defines'](function(){
ig['responsive']={
'width':0x0,'height':0x0,'halfWidth':0x0,'halfHeight':0x0,'originalWidth':0x0,'originalHeight':0x0,'fillScale':0x1,'scaleX':0x1,'scaleY':0x1,'toAnchor':function(_0x3bb88f,_0x1096c0,_0x2297d1){
switch(_0x2297d1){
case'top-left':case'left-top':return this['toAnchorTopLeft'](_0x3bb88f,_0x1096c0);
case'top-center':case'center-top':case'top':return this['toAnchorTopCenter'](_0x3bb88f,_0x1096c0);
case'top-right':case'right-top':return this['toAnchorTopRight'](_0x3bb88f,_0x1096c0);
case'left-middle':case'middle-left':case'left':return this['toAnchorLeftMiddle'](_0x3bb88f,_0x1096c0);
case'center-middle':case'middle-center':case'middle':case'center':return this['toAnchorCenterMiddle'](_0x3bb88f,_0x1096c0);
case'right-middle':case'middle-right':case'right':return this['toAnchorRightMiddle'](_0x3bb88f,_0x1096c0);
case'bottom-left':case'left-bottom':return this['toAnchorBottomLeft'](_0x3bb88f,_0x1096c0);
case'bottom-center':case'center-bottom':case'bottom':return this['toAnchorBottomCenter'](_0x3bb88f,_0x1096c0);
case'bottom-right':case'right-bottom':return this['toAnchorBottomRight'](_0x3bb88f,_0x1096c0);
default:return this['toAnchorDefault'](_0x3bb88f,_0x1096c0);

}
},'toAnchorDefault':function(_0x55ecfb,_0xa2eaa1){
return{
'x':_0x55ecfb+(this['width']-this['originalWidth'])/0x2,'y':_0xa2eaa1+(this['height']-this['originalHeight'])/0x2
};

},'toAnchorCenterMiddle':function(_0x5b20c1,_0x4101ef){
return{
'x':_0x5b20c1+this['halfWidth'],'y':_0x4101ef+this['halfHeight']
};

},'toAnchorLeftMiddle':function(_0x37af1d,_0x5a61df){
return{
'x':_0x37af1d,'y':_0x5a61df+this['halfHeight']
};

},'toAnchorTopCenter':function(_0x203e42,_0x149c18){
return{
'x':_0x203e42+this['halfWidth'],'y':_0x149c18
};

},'toAnchorRightMiddle':function(_0x5b9462,_0x517579){
return{
'x':_0x5b9462+this['width'],'y':_0x517579+this['halfHeight']
};

},'toAnchorBottomCenter':function(_0x245707,_0x1ebc2f){
return{
'x':_0x245707+this['halfWidth'],'y':_0x1ebc2f+this['height']
};

},'toAnchorTopLeft':function(_0x3ba848,_0x5ac136){
return{
'x':_0x3ba848,'y':_0x5ac136
};

},'toAnchorBottomLeft':function(_0x271c16,_0x3f559e){
return{
'x':_0x271c16,'y':_0x3f559e+this['height']
};

},'toAnchorTopRight':function(_0x52dc31,_0x24c9eb){
return{
'x':_0x52dc31+this['width'],'y':_0x24c9eb
};

},'toAnchorBottomRight':function(_0x54df98,_0x58019e){
return{
'x':_0x54df98+this['width'],'y':_0x58019e+this['height']
};

},'drawScaledImage':function(_0x5abdc0,_0xdf7538,_0x4f13b3,_0x58032b,_0x42d28e,_0x577265,_0x54d071){
_0x577265||(_0x577265=0x0);
_0x54d071||(_0x54d071=0x0);
var _0x32ee5e=ig['system']['context'];
_0x32ee5e['save']();
_0x32ee5e['translate'](_0xdf7538,_0x4f13b3);
(0x1!=_0x58032b||0x1!=_0x42d28e)&&_0x32ee5e['scale'](_0x58032b,_0x42d28e);
_0x5abdc0['draw'](-_0x5abdc0['width']*_0x577265,-_0x5abdc0['height']*_0x54d071);
_0x32ee5e['restore']();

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
var _0x6bf98f=window['innerWidth'],_0x435335=window['innerHeight'],_0xa63750=_0x6bf98f/_0x435335,_0xda06c2=this['originalResolution']['x']/this['originalResolution']['y'],_0xcae82a=0x0,_0x58fea1=0x0;
this['windowSize']=new Vector2(_0x6bf98f,_0x435335);
_0xa63750<_0xda06c2?(_0xcae82a=this['originalResolution']['x'],_0x58fea1=_0xcae82a/_0xa63750,ig['responsive']['scaleX']=0x1,ig['responsive']['scaleY']=_0x58fea1/this['originalResolution']['y']):(_0x58fea1=this['originalResolution']['y'],_0xcae82a=_0x58fea1*_0xa63750,ig['responsive']['scaleX']=_0xcae82a/this['originalResolution']['x'],ig['responsive']['scaleY']=0x1);
this['scaleRatioMultiplier']=new Vector2(_0x6bf98f/_0xcae82a,_0x435335/_0x58fea1);
this['desktop']['actualResolution']=new Vector2(_0xcae82a,_0x58fea1);
this['mobile']['actualResolution']=new Vector2(_0xcae82a,_0x58fea1);
this['desktop']['actualSize']=new Vector2(_0x6bf98f,_0x435335);
this['mobile']['actualSize']=new Vector2(_0x6bf98f,_0x435335);
ig['responsive']['width']=_0xcae82a;
ig['responsive']['height']=_0x58fea1;
ig['responsive']['halfWidth']=_0xcae82a/0x2;
ig['responsive']['halfHeight']=_0x58fea1/0x2;
ig['responsive']['fillScale']=Math['max'](ig['responsive']['scaleX'],ig['responsive']['scaleY']);

},'resizeLayers':function(){
ig['system']['resize'](ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y']);
for(var _0x15b2b9=0x0;
_0x15b2b9<this['coreDivsToResize']['length'];
_0x15b2b9++){
var _0x466f4e=ig['domHandler']['getElementById'](this['coreDivsToResize'][_0x15b2b9]),_0x347779=Math['floor'](ig['sizeHandler']['windowSize']['x']/0x2-ig['sizeHandler']['desktop']['actualSize']['x']/0x2),_0x23a7ff=Math['floor'](ig['sizeHandler']['windowSize']['y']/0x2-ig['sizeHandler']['desktop']['actualSize']['y']/0x2);
0x0>_0x347779&&(_0x347779=0x0);
0x0>_0x23a7ff&&(_0x23a7ff=0x0);
ig['domHandler']['resizeOffset'](_0x466f4e,Math['floor'](ig['sizeHandler']['desktop']['actualSize']['x']),Math['floor'](ig['sizeHandler']['desktop']['actualSize']['y']),_0x347779,_0x23a7ff);

}for(var _0x48d072 in this['adsToResize'])_0x15b2b9=ig['domHandler']['getElementById']('#'+_0x48d072),_0x466f4e=ig['domHandler']['getElementById']('#'+_0x48d072+'-Box'),_0x347779=(window['innerWidth']-this['adsToResize'][_0x48d072]['box-width'])/0x2+'px',_0x23a7ff=(window['innerHeight']-this['adsToResize'][_0x48d072]['box-height'])/0x2+'px',_0x15b2b9&&ig['domHandler']['css'](_0x15b2b9,{
'width':window['innerWidth'],'height':window['innerHeight']
}),_0x466f4e&&ig['domHandler']['css'](_0x466f4e,{
'left':_0x347779,'top':_0x23a7ff
});
_0x15b2b9=ig['domHandler']['getElementById']('#canvas');
_0x466f4e=ig['domHandler']['getOffsets'](_0x15b2b9);
_0x15b2b9=_0x466f4e['left'];
_0x466f4e=_0x466f4e['top'];
_0x347779=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
for(_0x48d072 in this['dynamicClickableEntityDivs'])_0x23a7ff=ig['domHandler']['getElementById']('#'+_0x48d072),ig['domHandler']['css'](_0x23a7ff,{
'float':'left','position':'absolute','left':Math['floor'](_0x15b2b9+this['dynamicClickableEntityDivs'][_0x48d072]['entity_pos_x']*this['scaleRatioMultiplier']['x'])+'px','top':Math['floor'](_0x466f4e+this['dynamicClickableEntityDivs'][_0x48d072]['entity_pos_y']*this['scaleRatioMultiplier']['y'])+'px','width':Math['floor'](this['dynamicClickableEntityDivs'][_0x48d072]['width']*this['scaleRatioMultiplier']['x'])+'px','height':Math['floor'](this['dynamicClickableEntityDivs'][_0x48d072]['height']*this['scaleRatioMultiplier']['y'])+'px','z-index':0x3
}),this['dynamicClickableEntityDivs'][_0x48d072]['font-size']&&ig['domHandler']['css'](_0x23a7ff,{
'font-size':this['dynamicClickableEntityDivs'][_0x48d072]['font-size']*_0x347779+'px'
});
$('#ajaxbar')['width'](this['windowSize']['x']);
$('#ajaxbar')['height'](this['windowSize']['y']);

},'reorient':function(){
ig['ua']['mobile']?(this['resize'](),this['resizeAds']()):this['resize']();
ig['game']&&(ig['game']['update'](),ig['game']['draw']());

},'resizeBabylon':function(){
var _0x2e6525=window['innerWidth'],_0x544f77=window['innerHeight'],_0x384b44=_0x2e6525/_0x544f77,_0x3af415=ig['responsive']['originalWidth'],_0x3ad2c9=ig['responsive']['originalHeight'],_0xa7c771=_0x3af415/_0x3ad2c9,_0x2f4040=Math['max'](_0x3af415,_0x3ad2c9);
ig['ua']['mobile']&&(_0x2f4040=0x280);
minSize=Math['min'](_0x3af415,_0x3ad2c9);
_0x384b44>_0xa7c771?(_0x544f77>_0x3ad2c9&&(_0x544f77=_0x3ad2c9),_0x2e6525=Math['floor'](window['innerWidth']/window['innerHeight']*_0x544f77),_0x2e6525>_0x2f4040&&(_0x2e6525=_0x2f4040),_0x544f77=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2e6525)):(_0x2e6525>_0x3af415&&(_0x2e6525=_0x3af415),_0x544f77=Math['floor'](window['innerHeight']/window['innerWidth']*_0x2e6525),_0x544f77>_0x2f4040&&(_0x544f77=_0x2f4040),_0x2e6525=Math['floor'](window['innerWidth']/window['innerHeight']*_0x544f77));
_0x3af415=_0x384b44=0x1;
window['innerWidth']>_0x2f4040&&(_0x384b44=window['innerWidth']/_0x2f4040);
window['innerHeight']>_0x2f4040&&(_0x3af415=window['innerHeight']/_0x2f4040);
wgl['system']['engine']['setSize'](_0x2e6525,_0x544f77);
wgl['system']['engine']['resize']();
wgl['system']['engine']['setHardwareScalingLevel'](Math['max'](_0x384b44,_0x3af415));
ig['gameScene']['zoomFactor']=0x1;
ig['ua']['mobile']&&minSize<_0x2f4040&&(ig['gameScene']['zoomFactor']=_0x2f4040/minSize);
ig['wglW']=_0x2e6525;
ig['wglH']=_0x544f77;
ig['wglInnerW']=window['innerWidth'];
ig['wglInnerH']=window['innerHeight'];
console['log']('babylon\x20renderSize\x20:\x20',wgl['system']['engine']['getRenderWidth'](),wgl['system']['engine']['getRenderHeight'](),'hwScalingLevel\x20:\x20',wgl['system']['engine']['getHardwareScalingLevel']());

}
});
ig['Entity']['inject']({
'init':function(_0x4ba712,_0x11b72d,_0x50a0cc){
this['parent'](_0x4ba712,_0x11b72d,_0x50a0cc);
this['anchorType']='none';
this['anchoredPositionX']=_0x4ba712;
this['anchoredPositionY']=_0x11b72d;

},'setAnchoredPosition':function(_0x41c508,_0x1f9151,_0x36be77){
_0x36be77||(_0x36be77='default');
this['anchorType']=_0x36be77;
this['anchoredPositionX']=_0x41c508;
this['anchoredPositionY']=_0x1f9151;

},'update':function(){
this['parent']();
if(''!=this['anchorType']&&'none'!=this['anchorType']){
var _0x55c7a3=ig['responsive']['toAnchor'](this['anchoredPositionX'],this['anchoredPositionY'],this['anchorType']);
this['pos']['x']=_0x55c7a3['x'];
this['pos']['y']=_0x55c7a3['y'];

}
}
});

});
ig['baked']=!0x0;
ig['module']('plugins.data.color-rgb')['defines'](function(){
ColorRGB=function(_0x5e7c9d,_0x3e2e9a,_0x11990a,_0x246618){
this['r']=_0x5e7c9d||0x0;
this['g']=_0x3e2e9a||0x0;
this['b']=_0x11990a||0x0;
this['a']=_0x246618||0x0;

};
ColorRGB['prototype']={
'setRandomColor':function(){
this['r']=Math['round'](0xff*Math['random']());
this['g']=Math['round'](0xff*Math['random']());
this['b']=Math['round'](0xff*Math['random']());

},'getStyle':function(){
return'rgba('+this['r']+','+this['g']+','+this['b']+','+this['a']+')';

},'getHex':function(){
for(var _0x5b18d6=this['r']['toString'](0x10),_0x57e84c=this['g']['toString'](0x10),_0x2119dc=this['b']['toString'](0x10);
0x2>_0x5b18d6['length'];
)_0x5b18d6='0'+_0x5b18d6;
for(;
0x2>_0x57e84c['length'];
)_0x57e84c='0'+_0x57e84c;
for(;
0x2>_0x2119dc['length'];
)_0x2119dc='0'+_0x2119dc;
return'#'+_0x5b18d6+_0x57e84c+_0x2119dc;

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
},'splash':new ig['Image']('branding/splash1.png'),'init':function(_0xc26474,_0x5dfcd5,_0x5c69e9){
this['parent'](_0xc26474,_0x5dfcd5,_0x5c69e9);
0x140>=ig['system']['width']?(this['size']['x']=0x140,this['size']['y']=0xc8):(this['size']['x']=0x1e0,this['size']['y']=0xf0);
this['pos']['x']=(ig['system']['width']-this['size']['x'])/0x2;
this['pos']['y']=-this['size']['y']-0xc8;
this['endPosY']=(ig['system']['height']-this['size']['y'])/0x2;
_0xc26474=this['tween']({
'pos':{
'y':this['endPosY']
}
},0.5,{
'easing':ig['Tween']['Easing']['Bounce']['EaseIn']
});
_0x5dfcd5=this['tween']({

},2.5,{
'onComplete':function(){
ig['game']['director']['loadLevel'](ig['game']['director']['currentLevel']);

}
});
_0xc26474['chain'](_0x5dfcd5);
_0xc26474['start']();
this['currentAnim']=this['anims']['idle'];

},'createClickableLayer':function(){
console['log']('Build\x20clickable\x20layer');
this['checkClickableLayer']('branding-splash',_SETTINGS['Branding']['Logo']['Link'],_SETTINGS['Branding']['Logo']['NewWindow']);

},'doesClickableLayerExist':function(_0x14aaad){
for(k in dynamicClickableEntityDivs)if(k==_0x14aaad)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0xf9e55a,_0x525d2a,_0x1c1cfc){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0xf9e55a)?(ig['game']['showOverlay']([_0xf9e55a]),$('#'+_0xf9e55a)['find']('[href]')['attr']('href',_0x525d2a)):this['createClickableOutboundLayer'](_0xf9e55a,_0x525d2a,'media/graphics/misc/invisible.png',_0x1c1cfc));

},'createClickableOutboundLayer':function(_0x3ecd84,_0x2ae995,_0x2fb714,_0x3b098e){
var _0x1129c5=ig['$new']('div');
_0x1129c5['id']=_0x3ecd84;
document['body']['appendChild'](_0x1129c5);
_0x1129c5=$('#'+_0x1129c5['id']);
_0x1129c5['css']('float','left');
_0x1129c5['css']('position','absolute');
if(ig['ua']['mobile']){
var _0x4bb02f=window['innerHeight']/mobileHeight,_0x550bf6=window['innerWidth']/mobileWidth;
_0x1129c5['css']('left',this['pos']['x']*_0x550bf6);
_0x1129c5['css']('top',this['pos']['y']*_0x4bb02f);
_0x1129c5['css']('width',this['size']['x']*_0x550bf6);
_0x1129c5['css']('height',this['size']['y']*_0x4bb02f);

}else _0x4bb02f=w/0x2-destW/0x2,_0x550bf6=h/0x2-destH/0x2,console['log'](_0x4bb02f,_0x550bf6),_0x1129c5['css']('left',_0x4bb02f+this['pos']['x']*multiplier),_0x1129c5['css']('top',_0x550bf6+this['pos']['y']*multiplier),_0x1129c5['css']('width',this['size']['x']*multiplier),_0x1129c5['css']('height',this['size']['y']*multiplier);
_0x3b098e?_0x1129c5['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x2ae995+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2fb714+'\x27></a>'):_0x1129c5['html']('<a\x20href=\x27'+_0x2ae995+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x2fb714+'\x27></a>');
dynamicClickableEntityDivs[_0x3ecd84]={

};
dynamicClickableEntityDivs[_0x3ecd84]['width']=this['size']['x']*multiplier;
dynamicClickableEntityDivs[_0x3ecd84]['height']=this['size']['y']*multiplier;
dynamicClickableEntityDivs[_0x3ecd84]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x3ecd84]['entity_pos_y']=this['pos']['y'];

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
'collides':ig['Entity']['COLLIDES']['NEVER'],'type':ig['Entity']['TYPE']['A'],'size':new Vector2(0x30,0x30),'fillColor':null,'zIndex':0x17318,'isEnabled':!0x0,'yOrigin':0x0,'checkCompleted':null,'releaseCallBack':null,'init':function(_0xcc2ef,_0x2e9c24,_0x51afee){
this['parent'](_0xcc2ef,_0x2e9c24,_0x51afee);
!ig['global']['wm']&&!isNaN(_0x51afee['zIndex'])&&(this['zIndex']=_0x51afee['zIndex']);
_0xcc2ef=Math['floor'](0x100*Math['random']());
_0x2e9c24=Math['floor'](0x100*Math['random']());
_0x51afee=Math['floor'](0x100*Math['random']());
this['fillColor']='rgba('+_0xcc2ef+','+_0x51afee+','+_0x2e9c24+',1)';

},'clicked':function(_0x574329){
if(!0x0==this['checkCompleted']||null==this['checkCompleted'])this['yOrigin']=this['anchoredPositionY'],this['anchoredPositionY']=this['yOrigin']+0x1e,this['releaseCallBack']=_0x574329,this['checkCompleted']=!0x1;

},'clicking':function(){
throw'no\x20implementation\x20on\x20clicking()';

},'released':function(){
throw'no\x20implementation\x20on\x20released()';

},'update':function(){
this['parent']();
0x0!=this['yOrigin']&&this['anchoredPositionY']>this['yOrigin']&&(this['anchoredPositionY']-=0x2);
this['anchoredPositionY']==this['yOrigin']&&(this['checkCompleted']=!0x0,this['releaseCallBack']&&(this['releaseCallBack'](),this['releaseCallBack']=null),this['yOrigin']=0x0);

}
});

});
ig['baked']=!0x0;
ig['module']('plugins.clickable-div-layer')['requires']('plugins.data.vector')['defines'](function(){
ClickableDivLayer=ig['Class']['extend']({
'pos':new Vector2(0x0,0x0),'size':new Vector2(0x0,0x0),'identifier':null,'invisImagePath':'media/graphics/misc/invisible.png','init':function(_0x2c24a7){
this['pos']=new Vector2(_0x2c24a7['pos']['x'],_0x2c24a7['pos']['y']);
this['size']=new Vector2(_0x2c24a7['size']['x'],_0x2c24a7['size']['y']);
var _0x9c59d1='more-games',_0x58e1c8='www.google.com',_0x303317=!0x1;
_0x2c24a7['div_layer_name']&&(_0x9c59d1=_0x2c24a7['div_layer_name']);
_0x2c24a7['link']&&(_0x58e1c8=_0x2c24a7['link']);
_0x2c24a7['newWindow']&&(_0x303317=_0x2c24a7['newWindow']);
this['createClickableLayer'](_0x9c59d1,_0x58e1c8,_0x303317);

},'createClickableLayer':function(_0x156a0d,_0x546d0a,_0x369da0){
this['identifier']=_0x156a0d;
var _0x308d58=ig['domHandler']['getElementById']('#'+_0x156a0d);
_0x308d58?(ig['domHandler']['show'](_0x308d58),ig['domHandler']['attr'](_0x308d58,'href',_0x546d0a)):this['createClickableOutboundLayer'](_0x156a0d,_0x546d0a,this['invisImagePath'],_0x369da0);

},'update':function(_0x4803f4,_0x43246f){
this['pos']['x']===_0x4803f4&&this['pos']['y']===_0x43246f||(this['pos']['x']=_0x4803f4,this['pos']['y']=_0x43246f,ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]={

},ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['width']=this['size']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['height']=this['size']['y'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_x']=this['pos']['x'],ig['sizeHandler']['dynamicClickableEntityDivs'][this['identifier']]['entity_pos_y']=this['pos']['y'],ig['sizeHandler']['resizeLayers']());

},'updateSize':function(_0x1bac48,_0x33c87a){
this['size']['x']=_0x1bac48;
this['size']['y']=_0x33c87a;

},'createClickableOutboundLayer':function(_0x5a2a1a,_0x48ba8b,_0x44524f,_0x5109cd){
var _0x5bcc5c=ig['domHandler']['create']('div');
ig['domHandler']['attr'](_0x5bcc5c,'id',_0x5a2a1a);
var _0x3209da=ig['domHandler']['create']('a');
ig['domHandler']['addEvent'](_0x5bcc5c,'mousedown',function(_0x4c8a3b){
_0x4c8a3b['preventDefault']();

});
_0x5109cd?(ig['domHandler']['attr'](_0x3209da,'href',_0x48ba8b),ig['domHandler']['attr'](_0x3209da,'target','_blank')):ig['domHandler']['attr'](_0x3209da,'href',_0x48ba8b);
_0x48ba8b=ig['domHandler']['create']('img');
ig['domHandler']['css'](_0x48ba8b,{
'width':'100%','height':'100%'
});
ig['domHandler']['attr'](_0x48ba8b,'src',_0x44524f);
_0x44524f=Math['min'](ig['sizeHandler']['scaleRatioMultiplier']['x'],ig['sizeHandler']['scaleRatioMultiplier']['y']);
if(ig['ua']['mobile']){
_0x5109cd=ig['domHandler']['getElementById']('#canvas');
_0x5109cd=ig['domHandler']['getOffsets'](_0x5109cd);
var _0x3d299b=_0x5109cd['left'],_0x4ef7c5=_0x5109cd['top'];
console['log'](_0x5109cd['left']);
ig['sizeHandler']['disableStretchToFitOnMobileFlag']?(_0x5109cd=Math['floor'](_0x3d299b+this['pos']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x4ef7c5=Math['floor'](_0x4ef7c5+this['pos']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px',_0x3d299b=Math['floor'](this['size']['x']*ig['sizeHandler']['scaleRatioMultiplier']['x'])+'px',_0x44524f=Math['floor'](this['size']['y']*ig['sizeHandler']['scaleRatioMultiplier']['y'])+'px'):(_0x5109cd=Math['floor'](this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ef7c5=Math['floor'](this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3d299b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x44524f=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px');

}else _0x5109cd=ig['domHandler']['getElementById']('#canvas'),_0x5109cd=ig['domHandler']['getOffsets'](_0x5109cd),_0x3d299b=_0x5109cd['left'],_0x4ef7c5=_0x5109cd['top'],ig['sizeHandler']['enableStretchToFitOnDesktopFlag']?(_0x5109cd=Math['floor'](_0x3d299b+this['pos']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x4ef7c5=Math['floor'](_0x4ef7c5+this['pos']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px',_0x3d299b=Math['floor'](this['size']['x']*ig['sizeHandler']['sizeRatio']['x'])+'px',_0x44524f=Math['floor'](this['size']['y']*ig['sizeHandler']['sizeRatio']['y'])+'px'):(_0x5109cd=Math['floor'](_0x3d299b+this['pos']['x']*_0x44524f)+'px',_0x4ef7c5=Math['floor'](_0x4ef7c5+this['pos']['y']*_0x44524f)+'px',_0x3d299b=Math['floor'](this['size']['x']*_0x44524f)+'px',_0x44524f=Math['floor'](this['size']['y']*_0x44524f)+'px');
ig['domHandler']['css'](_0x5bcc5c,{
'float':'left','position':'absolute','left':_0x5109cd,'top':_0x4ef7c5,'width':_0x3d299b,'height':_0x44524f,'z-index':0x3
});
ig['domHandler']['addEvent'](_0x5bcc5c,'mousemove',ig['input']['mousemove']['bind'](ig['input']),!0x1);
ig['domHandler']['appendChild'](_0x3209da,_0x48ba8b);
ig['domHandler']['appendChild'](_0x5bcc5c,_0x3209da);
ig['domHandler']['appendToBody'](_0x5bcc5c);
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5a2a1a]={

};
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5a2a1a]['width']=this['size']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5a2a1a]['height']=this['size']['y'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5a2a1a]['entity_pos_x']=this['pos']['x'];
ig['sizeHandler']['dynamicClickableEntityDivs'][_0x5a2a1a]['entity_pos_y']=this['pos']['y'];

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-branding-logo')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonBrandingLogo=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('branding/logo.png',_SETTINGS['Branding']['Logo']['Width'],_SETTINGS['Branding']['Logo']['Height']),'zIndex':0x2711,'size':{
'x':0x40,'y':0x42
},'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'branding-logo','name':'brandinglogo','init':function(_0x3b0d33,_0x224838,_0x8213ec){
this['parent'](_0x3b0d33,_0x224838,_0x8213ec);
if(!ig['global']['wm']){
if('undefined'==typeof wm)if(_SETTINGS['Branding']['Logo']['Enabled'])this['size']['x']=_SETTINGS['Branding']['Logo']['Width'],this['size']['y']=_SETTINGS['Branding']['Logo']['Height'],this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_0x8213ec&&_0x8213ec['centralize']&&(this['pos']['x']=ig['system']['width']/0x2-this['size']['x']/0x2,console['log']('centralize\x20true\x20...\x20centering\x20branded\x20logo\x20...')),_SETTINGS['Branding']['Logo']['LinkEnabled']&&(this['link']=_SETTINGS['Branding']['Logo']['Link'],this['newWindow']=_SETTINGS['Branding']['Logo']['NewWindow'],this['clickableLayer']=new ClickableDivLayer(this));
else{
this['kill']();
return;

}this['div_layer_name']=_0x8213ec['div_layer_name']?_0x8213ec['div_layer_name']:'branding-logo';

}
},'show':function(){
var _0x1b9eb5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['show'](_0x1b9eb5);

},'hide':function(){
var _0x3717e5=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
ig['domHandler']['hide'](_0x3717e5);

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
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','init':function(_0x1abf44,_0x5b32c7,_0xd0ef74){
this['parent'](_0x1abf44,_0x5b32c7,_0xd0ef74);
if(_0xd0ef74)switch(console['log']('settings\x20found\x20...\x20using\x20that\x20div\x20layer\x20name'),_0x1abf44=_0xd0ef74['div_layer_name'],console['log']('settings.centralize:',_0xd0ef74['centralize']),_0xd0ef74['centralize']){
case'true':console['log']('centralize\x20true');
centralize=!0x0;
break;
case'false':console['log']('centralize\x20false');
centralize=!0x1;
break;
default:console['log']('default\x20...\x20centralize\x20false'),centralize=!0x1;

}else _0x1abf44='branding-logo',centralize=!0x1;
if('undefined'==typeof wm){
if(_SETTINGS['Branding']['Logo']['Enabled'])try{
ig['game']['spawnEntity'](EntityButtonBrandingLogo,this['pos']['x'],this['pos']['y'],{
'div_layer_name':_0x1abf44,'centralize':centralize
});

}catch(_0x47ddae){
console['log'](_0x47ddae);

}this['kill']();

}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-more-games')['requires']('game.entities.buttons.button','plugins.clickable-div-layer')['defines'](function(){
EntityButtonMoreGames=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'logo':new ig['AnimationSheet']('media/graphics/sprites/buttons/moregames-button.png',0x6d,0x6d),'size':{
'x':0x6d,'y':0x6d
},'zIndex':0x2ee,'clickableLayer':null,'link':null,'newWindow':!0x1,'div_layer_name':'more-games','name':'moregames','init':function(_0x5d4771,_0x2df5c6,_0x4db119){
this['parent'](_0x5d4771,_0x2df5c6,_0x4db119);
ig['global']['wm']||(this['div_layer_name']=_0x4db119['div_layer_name']?_0x4db119['div_layer_name']:'more-games',_SETTINGS['MoreGames']['Enabled']?(this['anims']['idle']=new ig['Animation'](this['logo'],0x0,[0x0],!0x0),this['currentAnim']=this['anims']['idle'],_SETTINGS['MoreGames']['Link']&&(this['link']=_SETTINGS['MoreGames']['Link']),_SETTINGS['MoreGames']['NewWindow']&&(this['newWindow']=_SETTINGS['MoreGames']['NewWindow']),this['clickableLayer']=new ClickableDivLayer(this)):this['kill']());

},'update':function(){
this['parent']();
this['clickableLayer']['updateSize'](this['size']['x'],this['size']['y']);
this['clickableLayer']['update'](this['pos']['x'],this['pos']['y']);

},'show':function(){
var _0x518278=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x518278&&ig['domHandler']['show'](_0x518278);

},'hide':function(){
var _0x1a3dab=ig['domHandler']['getElementById']('#'+this['div_layer_name']);
_0x1a3dab&&ig['domHandler']['hide'](_0x1a3dab);

},'clicked':function(){

},'clicking':function(){

},'released':function(){
this['isEnabled']&&console['log']('more\x20game');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.opening-shield')['requires']('impact.entity')['defines'](function(){
EntityOpeningShield=ig['Entity']['extend']({
'size':{
'x':0x30,'y':0x30
},'move':0x0,'mIconAnim':0x0,'shieldAnim':0x0,'titleAnim':0x0,'shieldImage':new ig['Image']('media/graphics/opening/shield.png'),'mIconImage':new ig['Image']('media/graphics/opening/m_icon.png'),'titleImage':new ig['Image']('media/graphics/opening/title.png'),'init':function(_0x4b06e6,_0x37bca5,_0x2e6512){
this['parent'](_0x4b06e6,_0x37bca5,_0x2e6512);

},'ready':function(){
if(!ig['wm'])if(_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this['initTimer']=new ig['Timer'](0.1);
try{
ig['soundHandler']['playSound'](ig['soundHandler']['SOUNDID']['openingSound']);

}catch(_0x4de9ca){
console['log'](_0x4de9ca);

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
var _0x42b485=ig['system']['context'];
_0x42b485['save']();
var _0x4ae86d=ig['system']['width']/0x2,_0x41ad3e=ig['system']['height']/0x2;
_0x42b485['translate'](_0x4ae86d,_0x41ad3e);
_0x42b485['rotate'](this['move']*Math['PI']/0xb4);
_0x42b485['beginPath']();
_0x42b485['moveTo'](0x0,0x0);
for(var _0x259045=0x0,_0xec1e3b=0x1;
0x30>=_0xec1e3b;
_0xec1e3b+=0x1)_0x42b485['lineTo'](0x0+0x320*Math['cos'](0x2*_0xec1e3b*Math['PI']/0x30),0x0+0x320*Math['sin'](0x2*_0xec1e3b*Math['PI']/0x30)),_0x259045++,0x2==_0x259045&&(_0x259045=0x0,_0x42b485['lineTo'](0x0,0x0));
_0x42b485['translate'](-_0x4ae86d,-_0x41ad3e);
_0x4ae86d=_0x42b485['createRadialGradient'](_0x4ae86d,_0x41ad3e,0x64,_0x4ae86d,_0x41ad3e,0xfa);
_0x4ae86d['addColorStop'](0x0,'rgba(255,255,255,0.1)');
_0x4ae86d['addColorStop'](0x1,'rgba(0,0,0,0)');
_0x42b485['fillStyle']=_0x4ae86d;
_0x42b485['fill']();
_0x42b485['restore']();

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
},'kittyAnim':-0x1,'kittyImage':new ig['Image']('media/graphics/opening/kitty.png'),'kittyTitleImage':new ig['Image']('media/graphics/opening/kittytitle.png'),'soundKey':'kittyopeningSound','init':function(_0x13f2d4,_0x55f708,_0x1c6edd){
this['parent'](_0x13f2d4,_0x55f708,_0x1c6edd);

},'ready':function(){
!ig['wm']&&_SETTINGS['DeveloperBranding']['Splash']['Enabled']&&(this['initTimer']=new ig['Timer'](0.1));

},'update':function(){
this['parent']();
this['updateKittyOpening']();
this['unlockWebAudio']();

},'unlockWebAudio':function(){
if(ig['input']['released']('click'))try{
ig['soundHandler']['unlockWebAudio']();

}catch(_0x4989b8){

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

}catch(_0x3aa6d3){
console['log'](_0x3aa6d3);

}this['kittyTimer']=new ig['Timer'](0.15);

}this['kittyTimer']&&0x0<this['kittyTimer']['delta']()&&(0x7>this['kittyAnim']?(this['kittyAnim']++,this['kittyTimer']['reset']()):(this['kittyTimer']=null,this['nextLevelTimer']=new ig['Timer'](0x2)));
this['nextLevelTimer']&&0x0<this['nextLevelTimer']['delta']()&&(this['nextLevelTimer']=null,ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1);

}else ig['game']['director']['nextLevel'](),ig['system']['context']['globalAlpha']=0x1,this['kill']();

},'drawKittyOpening':function(){
var _0x5248e3=ig['system']['context']['createLinearGradient'](0x0,0x0,0x0,ig['system']['height']);
_0x5248e3['addColorStop'](0x0,'#ffed94');
_0x5248e3['addColorStop'](0x1,'#ffcd85');
ig['system']['context']['fillStyle']=_0x5248e3;
ig['system']['context']['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
0x0<=this['kittyAnim']&&(this['kittyImage']['drawTile'](ig['system']['width']/0x2-this['kittyImage']['width']/0x8,ig['system']['height']/0x2-this['kittyImage']['height']/0x4,this['kittyAnim'],0xda,0x145),this['kittyTitleImage']['drawTile'](ig['system']['width']/0x2-this['kittyTitleImage']['width']/0x2,ig['system']['height']/0x2+this['kittyImage']['height']/0x4+0xa,this['kittyAnim'],0x17c,0x25));
ig['system']['context']['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer')['requires']('impact.entity')['defines'](function(){
EntityPointer=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['BOTH'],'size':new Vector2(0x1,0x1),'isFirstPressed':!0x1,'isPressed':!0x1,'isReleased':!0x1,'isHovering':!0x1,'hoveringItem':null,'objectArray':[],'clickedObjectList':[],'ignorePause':!0x0,'zIndex':0x157c,'check':function(_0x56a098){
this['objectArray']['push'](_0x56a098);

},'clickObject':function(_0x453547){
this['isFirstPressed']&&'function'==typeof _0x453547['clicked']&&(_0x453547['clicked'](),this['addToClickedObjectList'](_0x453547));
this['isPressed']&&!this['isReleased']&&'function'==typeof _0x453547['clicking']&&_0x453547['clicking']();
this['isReleased']&&'function'==typeof _0x453547['released']&&(_0x453547['released'](),this['removeFromClickedObjectList'](_0x453547));

},'refreshPos':function(){
this['pos']=ig['game']['io']['getClickPos']();

},'update':function(){
this['parent']();
this['refreshPos']();
var _0x44105f=null,_0x2f7bff=-0x1;
for(a=this['objectArray']['length']-0x1;
-0x1<a;
a--)this['objectArray'][a]['zIndex']>_0x2f7bff&&(_0x2f7bff=this['objectArray'][a]['zIndex'],_0x44105f=this['objectArray'][a]);
if(null!=_0x44105f)null!=this['hoveringItem']?this['hoveringItem']!=_0x44105f&&('function'==typeof this['hoveringItem']['leave']&&this['hoveringItem']['leave'](),'function'==typeof _0x44105f['over']&&_0x44105f['over']()):'function'==typeof _0x44105f['over']&&_0x44105f['over'](),this['hoveringItem']=_0x44105f,this['clickObject'](_0x44105f),this['objectArray']=[];
else if(null!=this['hoveringItem']&&'function'==typeof this['hoveringItem']['leave']&&(this['hoveringItem']['leave'](),this['hoveringItem']=null),this['isReleased']){
for(_0x44105f=0x0;
_0x44105f<this['clickedObjectList']['length'];
_0x44105f++)_0x2f7bff=this['clickedObjectList'][_0x44105f],'function'==typeof _0x2f7bff['releasedOutside']&&_0x2f7bff['releasedOutside']();
this['clickedObjectList']=[];

}this['isFirstPressed']=ig['input']['pressed']('click');
this['isReleased']=ig['input']['released']('click');
this['isPressed']=ig['input']['state']('click');

},'addToClickedObjectList':function(_0x44bd16){
this['clickedObjectList']['push'](_0x44bd16);

},'removeFromClickedObjectList':function(_0x54a931){
for(var _0x41be46=[],_0x2f9c8a=0x0;
_0x2f9c8a<this['clickedObjectList']['length'];
_0x2f9c8a++){
var _0x34dc0c=this['clickedObjectList'][_0x2f9c8a];
_0x34dc0c!=_0x54a931&&_0x41be46['push'](_0x34dc0c);

}this['clickedObjectList']=_0x41be46;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.pointer-selector')['requires']('game.entities.pointer')['defines'](function(){
EntityPointerSelector=EntityPointer['extend']({
'zIndex':0x3e8,'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(0,\x200,\x20255,\x200.7)','size':{
'x':0x14,'y':0x14
},'init':function(_0x21f683,_0x34c9f8,_0x5b527a){
this['parent'](_0x21f683,_0x34c9f8,_0x5b527a);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.select')['requires']('impact.entity')['defines'](function(){
EntitySelect=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['NEVER'],'canSelect':!0x1,'canSelectTimerDuration':0.35,'zIndex':0x1869f,'isHovering':!0x1,'isSelected':!0x1,'init':function(_0x21a815,_0x34f799,_0x164135){
this['parent'](_0x21a815,_0x34f799,_0x164135);
this['canSelectTimer']=new ig['Timer'](this['canSelectTimerDuration']);

},'doesClickableLayerExist':function(_0x41e2b5){
for(k in dynamicClickableEntityDivs)if(k==_0x41e2b5)return!0x0;
return!0x1;

},'checkClickableLayer':function(_0x488120,_0x4113ba,_0x461404){
'undefined'==typeof wm&&(this['doesClickableLayerExist'](_0x488120)?(ig['game']['showOverlay']([_0x488120]),$('#'+_0x488120)['find']('[href]')['attr']('href',_0x4113ba)):this['createClickableOutboundLayer'](_0x488120,_0x4113ba,'media/graphics/misc/invisible.png',_0x461404));

},'createClickableOutboundLayer':function(_0x59c18c,_0x1559ea,_0x231bbc,_0x4a7b1f){
var _0x5abb7f=ig['$new']('div');
_0x5abb7f['id']=_0x59c18c;
document['body']['appendChild'](_0x5abb7f);
$('#'+_0x5abb7f['id'])['css']('float','left');
$('#'+_0x5abb7f['id'])['css']('width',this['size']['x']*multiplier);
$('#'+_0x5abb7f['id'])['css']('height',this['size']['y']*multiplier);
$('#'+_0x5abb7f['id'])['css']('position','absolute');
var _0x5f16f8=w/0x2-destW/0x2,_0x594d4f=h/0x2-destH/0x2;
w==mobileWidth?($('#'+_0x5abb7f['id'])['css']('left',this['pos']['x']),$('#'+_0x5abb7f['id'])['css']('top',this['pos']['y'])):($('#'+_0x5abb7f['id'])['css']('left',_0x5f16f8+this['pos']['x']*multiplier),$('#'+_0x5abb7f['id'])['css']('top',_0x594d4f+this['pos']['y']*multiplier));
_0x4a7b1f?$('#'+_0x5abb7f['id'])['html']('<a\x20target=\x27_blank\x27\x20href=\x27'+_0x1559ea+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x231bbc+'\x27></a>'):$('#'+_0x5abb7f['id'])['html']('<a\x20href=\x27'+_0x1559ea+'\x27><img\x20style=\x27width:100%;
height:100%\x27\x20src=\x27'+_0x231bbc+'\x27></a>');
dynamicClickableEntityDivs[_0x59c18c]={

};
dynamicClickableEntityDivs[_0x59c18c]['width']=$('#'+_0x5abb7f['id'])['width']();
dynamicClickableEntityDivs[_0x59c18c]['height']=$('#'+_0x5abb7f['id'])['height']();
dynamicClickableEntityDivs[_0x59c18c]['entity_pos_x']=this['pos']['x'];
dynamicClickableEntityDivs[_0x59c18c]['entity_pos_y']=this['pos']['y'];

},'hovered':function(){
this['isHovering']=!0x0;
this['dehoverOthers']();

},'dehoverOthers':function(){
var _0x33a052=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x33a052['length'];
i++)_0x33a052[i]!=this&&(_0x33a052[i]['isHovering']=!0x1);

},'deselectOthers':function(){
var _0x7d9249=ig['game']['getEntitiesByType'](EntitySelect);
for(i=0x0;
i<_0x7d9249['length'];
i++)_0x7d9249[i]!=this&&(_0x7d9249[i]['isSelected']=!0x1);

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
},'mutetest':!0x1,'name':'soundtest','init':function(_0xe92a9e,_0x23e397,_0x13701f){
this['parent'](_0xe92a9e,_0x23e397,_0x13701f);

},'draw':function(){
this['parent']();
ig['system']['context']['fillRect'](this['pos']['x'],this['pos']['y'],0x32,0x32);

},'clicked':function(){
this['mutetest']?(ig['soundHandler']['unmuteAll'](!0x0),this['mutetest']=!0x1):(ig['soundHandler']['muteAll'](!0x0),this['mutetest']=!0x0);

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test')['requires']('impact.entity')['defines'](function(){
EntityTest=ig['Entity']['extend']({
'zIndex':0x1869f,'pos':new Vector2(0x0,0x0),'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'init':function(_0x314a4f,_0x2d15c0,_0x240c07){
this['parent'](_0x314a4f,_0x2d15c0,_0x240c07);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();
var _0x18c6cb=ig['system']['context'];
_0x18c6cb['fillStyle']=this['color']['getHex']();
_0x18c6cb['fillRect'](this['pos']['x'],this['pos']['y'],this['size']['x'],this['size']['y']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.test-control')['requires']('impact.entity','game.entities.test')['defines'](function(){
EntityTestControl=ig['Entity']['extend']({
'zIndex':0x1869f,'size':new Vector2(0x14,0x14),'testEnt':null,'tween':null,'init':function(_0x1630d0,_0x8b07a,_0x5b1ea3){
this['parent'](_0x1630d0,_0x8b07a,_0x5b1ea3);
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
},0x3e8)['easing'](ig['Tween']['Easing']['Bounce']['EaseInOut'])['onStart'](function(_0x26852f){
console['log']('Start',_0x26852f);
this['coordsTween']['pause']();

}['bind'](this))['onUpdate'](function(){
0.5<=this['coordsTween']['_currentElapsed']&&this['coordsTween']['stop']();

}['bind'](this))['onStop'](function(_0x509ea1){
console['log']('Stop',_0x509ea1);

}['bind'](this))['onComplete'](function(_0x3cdbe6){
console['log']('Complete',_0x3cdbe6);

}['bind'](this))['onPause'](function(_0x127720){
console['log']('Pause',_0x127720);
this['coordsTween']['resume']();

}['bind'](this))['onResume'](function(_0x591be0){
console['log']('Resume',_0x591be0);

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
var _0x159598=null;
for(buttonKey in this['tweenControlButtons'])_0x159598=this['tweenControlButtons'][buttonKey],_0x159598['name']=buttonKey,_0x159598['backgroundColor']=_0x159598['color']['getStyle'](),_0x159598['foregroundColor']=_0x159598['color']['getInvertedColor']()['getStyle'](),_0x159598['draw']=function(){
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
ig['module']('game.entities.buttons.button-play')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPlay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/play-button.png',0xac,0xab),'size':{
'x':0xac,'y':0xab
},'init':function(_0x21ce33,_0x4c95e0,_0x3b81ac){
this['parent'](_0x21ce33,_0x4c95e0,_0x3b81ac);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton');
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['game']['titleController']['startTransitionOut']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-setting')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonSetting=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'gravityFactor':0x0,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/setting-button.png',0x6d,0x6d),'size':{
'x':0x6d,'y':0x6d
},'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x4ec6bc,_0x38a4ad,_0x2f8347){
this['parent'](_0x4ec6bc,_0x38a4ad,_0x2f8347);
this['addAnim']('iddle',0x1,[0x0]);

},'clicked':function(){
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton');
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&ig['game']['titleController']['showSettingPanel']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-tutorial')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonTutorial=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/tutorial-button.png',0x5a,0x5a),'size':{
'x':0x5a,'y':0x5a
},'init':function(_0x2047b6,_0x4bbcbd,_0x21b8e6){
this['parent'](_0x2047b6,_0x4bbcbd,_0x21b8e6);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton');
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['game']['setStartTutorial'](!0x0),ig['game']['titleController']['startTransitionOut']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.title')['requires']('impact.entity')['defines'](function(){
EntityTitle=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/menu/title.png',0x176,0xcb),'size':{
'x':0x176,'y':0xcb
},'init':function(_0x2cbded,_0x24429b,_0x717049){
this['parent'](_0x2cbded,_0x24429b,_0x717049);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.background')['requires']('impact.entity')['defines'](function(){
EntityBackground=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/background.png',0x3c0,0x21c),'image':new ig['Image']('media/graphics/sprites/background/background.png'),'center':null,'fillScale':null,'init':function(_0x2875b3,_0x8ad89e,_0x53113c){
this['parent'](_0x2875b3,_0x8ad89e,_0x53113c);

},'draw':function(){
this['parent']();
var _0x4dcb55=ig['system']['context'];
_0x4dcb55['beginPath']();
_0x4dcb55['rect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x4dcb55['fillStyle']='#ffe66c';
_0x4dcb55['fill']();
_0x4dcb55['closePath']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.popup-controller')['requires']('impact.entity')['defines'](function(){
EntityPopupController=ig['Entity']['extend']({
'childArr':[],'titleColor':'#f40064','titleSize':0x5a,'scalePanel':1.2,'scaleIcon':1.2,'scaleBtnSound':1.2,'scaleBtn':1.2,'spawnEntity':function(_0x4aafce,_0x2cc585,_0x3f82b5,_0x4632d2){
_0x4aafce=ig['game']['spawnEntity'](_0x4aafce,this['pos']['x']+_0x2cc585,this['pos']['y']+_0x3f82b5,_0x4632d2);
_0x4aafce['childX']=_0x2cc585;
_0x4aafce['childY']=_0x3f82b5;
this['childArr']['push'](_0x4aafce);
return _0x4aafce;

},'kill':function(){
for(var _0xcdb64c=this['childArr']['length']-0x1;
0x0<=_0xcdb64c;
_0xcdb64c--)this['childArr']['pop']()['kill']();
this['childArr']=null;
this['parent']();

},'show':function(){
this['setupStartPosition']();
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':this['childArr'],'targetX':ig['system']['width']/0x2,'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this)
});

},'hide':function(_0x2a872a){
this['funcCallBack']=_0x2a872a;
this['isMoveComplete']=!0x1;
ig['game']['spawnEntity'](EntityMoveTo,0x0,0x0,{
'ent':this['childArr'],'targetX':0.9*ig['system']['width'],'targetY':ig['system']['height']/0x2,'time':0.1,'checkCompleteCallBack':this['checkMoveComplete']['bind'](this)
});

},'checkMoveComplete':function(){
this['funcCallBack']&&this['funcCallBack']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel')['requires']('impact.entity')['defines'](function(){
EntityPanel=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'listAnimSheet':[new ig['AnimationSheet']('media/graphics/sprites/background/panel.png',0x1ba,0x1f2),new ig['AnimationSheet']('media/graphics/sprites/popup/popup-score.png',0x1ba,0x16e)],'init':function(_0x35cccf,_0x97bfa2,_0x585519){
0x0==_0x585519['id']?(this['animSheet']=this['listAnimSheet'][0x0],this['size']=new Vector2(0x1ba,0x1f2)):0x1==_0x585519['id']&&(this['animSheet']=this['listAnimSheet'][0x1],this['size']=new Vector2(0x1ba,0x16e));
this['parent'](_0x35cccf,_0x97bfa2,_0x585519);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-home')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonHome=EntityButton['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/home-button.png',0x6a,0x6a),'size':{
'x':0x6a,'y':0x6a
},'init':function(_0x2f6c44,_0x4e1b74,_0x3f6315){
this['parent'](_0x2f6c44,_0x4e1b74,_0x3f6315);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton');
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['game']['titleController']?ig['game']['titleController']['hideSettingPanel']():ig['game']['gameController']&&ig['game']['gameController']['hideResultPanel']('home'));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-sound')['requires']('impact.entity')['defines'](function(){
EntityIconSound=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/icon-sound.png',0x4a,0x3e),'size':{
'x':0x4a,'y':0x3e
},'init':function(_0x2d48bd,_0x585c45,_0x51908a){
this['parent'](_0x2d48bd,_0x585c45,_0x51908a);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ui.icon-music')['requires']('impact.entity')['defines'](function(){
EntityIconMusic=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x2c,'y':0x32
},'init':function(_0x47ce4c,_0x17d392,_0x342f99){
this['parent'](_0x47ce4c,_0x17d392,_0x342f99);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.text')['requires']('impact.entity')['defines'](function(){
EntityText=ig['Entity']['extend']({
'text':'','size':{
'x':0x20,'y':0x20
},'_wmDrawBox':!0x0,'_wmBoxColor':'rgba(255,\x20255,\x20255,\x200.5)','zIndex':0x2710,'gAlpha':0x0,'targetAlpha':0x1,'init':function(_0x271fed,_0x4f696a,_0x95ccc1){
this['parent'](_0x271fed,_0x4f696a,_0x95ccc1);
'undefined'==typeof wm&&_0x95ccc1&&(this['name']=_0x95ccc1['name'],this['useLanguageFile']=_0x95ccc1['useLanguageFile'],this['languageFileSectionName']=_0x95ccc1['languageFileSectionName'],this['text']=eval(this['useLanguageFile'])?ig['game']['language']['selected'][this['languageFileSectionName']][_0x95ccc1['text']]:_0x95ccc1['text'],this['fontSize']=_0x95ccc1['fontSize'],this['fontSize']||(this['fontSize']='24'),this['fontStyle']=_0x95ccc1['fontStyle'],this['fontStyle']||(this['fontStyle']='Arial'),this['fontWeight']=_0x95ccc1['fontWeight'],this['fontWeight']||(this['fontWeight']='bold'),this['fontColor']=_0x95ccc1['fontColor'],this['fontColor']||(this['fontColor']='#fff'),this['backgroundBorderColor']=_0x95ccc1['backgroundBorderColor'],this['backgroundColor']=_0x95ccc1['backgroundColor'],this['backgroundHeight']=_0x95ccc1['backgroundHeight']);

},'update':function(){
this['parent']();
0x0==this['gAlpha']&&this['gAlpha']==this['targetAlpha']&&this['kill']();

},'draw':function(){
this['parent']();
this['backgroundBorderColor']&&(ig['system']['context']['fillStyle']=this['backgroundBorderColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa-0x5,ig['system']['width'],this['backgroundHeight']+0xa));
this['backgroundColor']&&(ig['system']['context']['fillStyle']=this['backgroundColor'],ig['system']['context']['fillRect'](0x0,this['pos']['y']-this['size']['y']+0xa,ig['system']['width'],this['backgroundHeight']));
'undefined'==typeof wm&&(ig['system']['context']['fillStyle']=this['fontColor'],ig['system']['context']['font']=this['fontWeight']+'\x20'+this['fontSize']+'px\x20'+this['fontStyle'],ig['system']['context']['fillText'](this['text'],this['pos']['x']-ig['system']['context']['measureText'](this['text'])['width']/0x2,this['pos']['y']+this['size']['y']));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.shadow-bg')['requires']('impact.entity')['defines'](function(){
EntityShadowBg=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/shadow.png',0x3c0,0x21c),'size':{
'x':0x3c0,'y':0x21c
},'init':function(_0x447487,_0x2db143,_0x12ab46){
this['parent'](_0x447487,_0x2db143,_0x12ab46);

},'draw':function(){
this['parent']();
var _0x6a6a0d=ig['system']['context'];
_0x6a6a0d['fillStyle']='#000000';
_0x6a6a0d['globalAlpha']=0.7;
_0x6a6a0d['fillRect'](0x0,0x0,ig['system']['width'],ig['system']['height']);
_0x6a6a0d['globalAlpha']=0x1;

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
},'init':function(_0x4d6201,_0x9a3e50,_0x224332){
this['parent'](_0x4d6201,_0x9a3e50,_0x224332);
this['_offset']['x']=this['offset']['x'];
this['_offset']['y']=this['offset']['y'];
this['_size']['x']=this['size']['x'];
this['_size']['y']=this['size']['y'];
this['setScale'](this['scale']['x'],this['scale']['y']);

},'draw':function(){
var _0x3e2499=ig['system']['context'];
_0x3e2499['save']();
_0x3e2499['translate'](ig['system']['getDrawPos'](this['pos']['x']['round']()-this['offset']['x']-ig['game']['screen']['x']),ig['system']['getDrawPos'](this['pos']['y']['round']()-this['offset']['y']-ig['game']['screen']['y']));
_0x3e2499['scale'](this['_scale']['x'],this['_scale']['y']);
null!=this['currentAnim']&&this['currentAnim']['draw'](0x0,0x0);
_0x3e2499['restore']();

},'setScale':function(_0x163430,_0x2f893c){
var _0x3a1faa=this['size']['x'],_0x11d347=this['size']['y'];
this['scale']['x']=_0x163430||this['scale']['x'];
this['scale']['y']=_0x2f893c||this['scale']['y'];
this['_scale']['x']=this['scale']['x']/ ig['system']['scale'];
this['_scale']['y']=this['scale']['y']/ ig['system']['scale'];
this['offset']['x']=this['_offset']['x']*this['_scale']['x'];
this['offset']['y']=this['_offset']['y']*this['_scale']['y'];
this['size']['x']=this['_size']['x']*this['_scale']['x'];
this['size']['y']=this['_size']['y']*this['_scale']['y'];
this['pos']['x']+=(_0x3a1faa-this['size']['x'])/0x2;
this['pos']['y']+=(_0x11d347-this['size']['y'])/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-onoff')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonOnOff=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/onoff-button.png',0xdd,0x43),'size':{
'x':0xdd,'y':0x43
},'volume':0x0,'state':null,'changeCallBack':null,'init':function(_0x53d84c,_0x412149,_0x19b22f){
this['parent'](_0x53d84c,_0x412149,_0x19b22f);
this['addAnim']('idle',0x1,[0x0]);
this['addAnim']('pressed',0x1,[0x1]);
0x1==this['volume']?(this['currentAnim']=this['anims']['idle'],this['state']='on'):0x0==this['volume']&&(this['currentAnim']=this['anims']['pressed'],this['state']='off');

},'draw':function(){
this['parent']();

},'clicked':function(){
this['currentAnim']=this['anims']['pressed'];

},'clicking':function(){

},'released':function(){
this['isEnabled']&&(ig['soundHandler']['sfxPlayer']['play']('clickButton'),'on'==this['state']?(this['currentAnim']=this['anims']['pressed'],this['state']='off'):'off'==this['state']&&(this['currentAnim']=this['anims']['idle'],this['state']='on'),this['changeCallBack']&&('on'==this['state']?this['changeCallBack'](0x1):'off'==this['state']&&this['changeCallBack'](0x0)));

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.move.moveTo')['requires']('impact.entity')['defines'](function(){
EntityMoveTo=ig['Entity']['extend']({
'ent':[],'targetX':0x1f4,'targetY':0x1f4,'time':0x1,'checkCompleteCallBack':null,'index':0x4,'mode':'horizoltal','init':function(_0x2f206d,_0x43a773,_0x42e731){
this['parent'](_0x2f206d,_0x43a773,_0x42e731);
for(_0x2f206d=0x0;
_0x2f206d<this['ent']['length'];
_0x2f206d++)this['ent'][_0x2f206d]['maxVel']['x']=0x2710,this['ent'][_0x2f206d]['maxVel']['y']=0x2710;
this['startMove']();

},'startMove':function(){
if('vertical'==this['mode'])for(var _0x3d781a=0x0;
_0x3d781a<this['ent']['length'];
_0x3d781a++)this['ent'][_0x3d781a]['anchoredPositionY']+=this['index']*(0x1/this['time']);
else for(_0x3d781a=0x0;
_0x3d781a<this['ent']['length'];
_0x3d781a++)this['ent'][_0x3d781a]['anchoredPositionX']+=this['index']*(0x1/this['time']);

},'checkMove':function(){
var _0x202910=!0x1,_0x5dce67=0x0;
if('vertical'==this['mode']){
if(this['ent'][0x1]['pos']['y']+this['ent'][0x1]['size']['y']/0x2+this['index']*(0x1/this['time'])>=this['targetY']&&(_0x202910=!0x0,_0x5dce67=this['targetY']-(this['ent'][0x1]['pos']['y']+this['ent'][0x1]['size']['y']/0x2)),!0x0==_0x202910){
for(_0x202910=0x0;
_0x202910<this['ent']['length'];
_0x202910++)this['ent'][_0x202910]['anchoredPositionY']-=_0x5dce67;
this['index']=0x0;

}
}else if(this['ent'][0x1]['pos']['x']+this['ent'][0x1]['size']['x']/0x2+this['index']*(0x1/this['time'])>=this['targetX']&&(_0x202910=!0x0,_0x5dce67=this['targetX']-(this['ent'][0x1]['pos']['x']+this['ent'][0x1]['size']['x']/0x2)),!0x0==_0x202910){
for(_0x202910=0x0;
_0x202910<this['ent']['length'];
_0x202910++)this['ent'][_0x202910]['anchoredPositionX']-=_0x5dce67;
this['index']=0x0;

}
},'checkComplete':function(){
return 0x0==this['index']?!0x0:!0x1;

},'update':function(){
this['parent']();
this['startMove']();
this['checkMove']();
!0x0==this['checkComplete']()&&(this['checkCompleteCallBack']&&this['checkCompleteCallBack'](),this['kill']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.setting-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.bg.panel','game.entities.buttons.button-home','game.entities.ui.icon-sound','game.entities.ui.icon-music','game.entities.text','game.entities.bg.shadow-bg','plugins.scale','game.entities.buttons.button-onoff','game.entities.move.moveTo')['defines'](function(){
EntitySettingController=EntityPopupController['extend']({
'currentMode':null,'currentOnPortraitMode':null,'funcCallBack':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'init':function(_0x49b4d1,_0x266198,_0x2d9725){
this['parent'](_0x49b4d1,_0x266198,_0x2d9725);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,-0x1f4,ig['system']['height']/0x2,{
'id':0x0
});
this['soundIcon']=this['spawnEntity'](EntityIconSound,-0x1f4,ig['system']['height']/0x2,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,-0x1f4,ig['system']['height']/0x2,{

});
this['title']=this['spawnEntity'](EntityText,-0x1f4,ig['system']['height']/0x2,{
'fontStyle':'junegull','fontSize':this['titleSize'],'fontColor':this['titleColor'],'text':''+_STRINGS['Game']['Settings']
});
this['OnOffSoundButton']=this['spawnEntity'](EntityButtonOnOff,-0x1f4,ig['system']['height']/0x2,{
'volume':ig['game']['getSoundVolume'](),'changeCallBack':this['changeSound']['bind'](this)
});
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['getSoundVolume']());
this['panel']['setScale'](this['scalePanel'],this['scalePanel']);
this['soundIcon']['setScale'](this['scaleIcon'],this['scaleIcon']);
this['OnOffSoundButton']['setScale'](this['scaleBtnSound'],this['scaleBtnSound']);
this['homeBtn']['setScale'](this['scaleBtn'],this['scaleBtn']);
ig['ua']['mobile']&&(this['panel']['setScale'](1.2,1.2),this['soundIcon']['setScale'](0x1,0x1),this['OnOffSoundButton']['setScale'](0x1,0x1),this['homeBtn']['setScale'](0x1,0x1));

},'changeSound':function(_0x3171c4){
ig['soundHandler']['sfxPlayer']['volume'](_0x3171c4);
ig['game']['setSoundVolume'](_0x3171c4);

},'update':function(){
this['parent']();

},'setupStartPosition':function(){
var _0x4af4aa=0.5*this['panel']['size']['x'],_0x2e68c2=0.5*this['panel']['size']['y'],_0x976191=this['soundIcon']['size']['x'],_0x4c4e87=_0x976191+this['OnOffSoundButton']['size']['x']+0x32;
this['panel']['setAnchoredPosition'](-_0x4af4aa-0x1f4,-_0x2e68c2,'center-middle');
this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x4af4aa,this['panel']['anchoredPositionY']+this['title']['size']['y']+0x3c,'center-middle');
this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x4af4aa-0.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+0x2*_0x2e68c2-1.5*this['homeBtn']['size']['y'],'center-middle');
this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x4af4aa-_0x4c4e87/0x2,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle');
this['OnOffSoundButton']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x4af4aa-(0.5*_0x4c4e87-_0x976191-0x32),this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-this['OnOffSoundButton']['size']['y']/0x2,'center-middle');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.title-controller')['requires']('impact.entity','plugins.handlers.size-handler','game.entities.buttons.button-play','game.entities.buttons.button-setting','game.entities.buttons.button-tutorial','game.entities.ui.title','game.entities.buttons.button-more-games','game.entities.bg.background','game.entities.controllers.setting-controller')['defines'](function(){
EntityTitleController=ig['Entity']['extend']({
'playBtn':null,'moreBtn':null,'settingBtn':null,'fullscreenBtn':null,'settingPanel':null,'bgImg':new ig['Image']('media/graphics/sprites/background/background.png'),'currentMode':null,'mode':'landscape','init':function(_0x4ac5de,_0x5b7fa9,_0x23586d){
this['parent'](_0x4ac5de,_0x5b7fa9,_0x23586d);
ig['game']['gameController']=null;
ig['game']['titleController']=this;
this['fullscreenBtn']=ig['game']['spawnEntity'](ig['FullscreenButton'],0x5,0x5,{
'enterImage':new ig['Image']('media/graphics/misc/enter-fullscreen-transparent.png'),'exitImage':new ig['Image']('media/graphics/misc/exit-fullscreen-transparent.png')
});
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['titleLogo']=ig['game']['spawnEntity'](EntityTitle,0.5*ig['system']['width'],0.1*ig['system']['height'],{

});
this['playBtn']=ig['game']['spawnEntity'](EntityButtonPlay,0.5*ig['system']['width']-0x49,0.625*ig['system']['height'],{

});
this['moreBtn']=ig['game']['spawnEntity'](EntityButtonMoreGames,0.5*ig['system']['width']-0xc8,0.5*ig['system']['height']+0x64,{

});
this['settingBtn']=ig['game']['spawnEntity'](EntityButtonSetting,0x64,0x64,{

});
this['tutorialBtn']=ig['game']['spawnEntity'](EntityButtonTutorial,0x64,0x64,{

});
this['titleLogo']['setScale'](1.4,1.4);
this['playBtn']['setScale'](0.95,0.95);
this['moreBtn']['setScale'](1.2,1.2);
this['settingBtn']['setScale'](1.2,1.2);
this['tutorialBtn']['setScale'](1.5,1.5);
ig['ua']['mobile']&&(this['titleLogo']['setScale'](1.2,1.2),this['playBtn']['setScale'](0.95,0.95),this['moreBtn']['setScale'](0x1,0x1),this['settingBtn']['setScale'](0x1,0x1),this['tutorialBtn']['setScale'](0x1,0x1));
_SETTINGS['MoreGames']['Enabled']?(this['titleLogo']['setAnchoredPosition'](-this['titleLogo']['size']['x']/0x2,-0x12c,'center-middle'),this['playBtn']['setAnchoredPosition'](-this['playBtn']['size']['x']/0x2,this['titleLogo']['anchoredPositionY']+this['titleLogo']['size']['y']+0x14,'center-middle'),this['moreBtn']['setAnchoredPosition'](this['playBtn']['anchoredPositionX']-0x1*this['moreBtn']['size']['x']-this['moreBtn']['size']['x']/0x2+0xf,this['playBtn']['anchoredPositionY']+this['playBtn']['size']['y']+0x1e,'center-middle'),this['settingBtn']['setAnchoredPosition'](this['playBtn']['anchoredPositionX']+this['playBtn']['size']['x']/0x2+0x1*this['settingBtn']['size']['x'],this['playBtn']['anchoredPositionY']+this['playBtn']['size']['y']+0x1e,'center-middle'),this['tutorialBtn']['setAnchoredPosition'](-this['tutorialBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY']+this['playBtn']['size']['y']+0x1e,'center-middle')):(this['playBtn']['setScale'](0.75,0.75),this['titleLogo']['setAnchoredPosition'](-this['titleLogo']['size']['x']/0x2,-0xc8,'center-middle'),this['playBtn']['setAnchoredPosition'](0x2*-this['playBtn']['size']['x'],this['titleLogo']['anchoredPositionY']+this['titleLogo']['size']['y']+0x28,'center-middle'),this['settingBtn']['setAnchoredPosition'](-this['settingBtn']['size']['x']/0x2,this['playBtn']['anchoredPositionY'],'center-middle'),this['tutorialBtn']['setAnchoredPosition'](this['tutorialBtn']['size']['x'],this['playBtn']['anchoredPositionY'],'center-middle'));

},'ready':function(){
this['parent']();

},'update':function(){
this['parent']();
0x2<=ig['game']['getEntitiesByType'](EntityPointer)['length']&&ig['game']['getEntitiesByType'](EntityPointer)[0x1]['kill']();

},'startTransitionOut':function(){
ig['game']['director']['nextLevel']();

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
this['settingPanel']['show']();

},'hideSettingPanel':function(){
this['fullscreenBtn']['isEnabled']=!0x0;
this['fullscreenBtn']['enableFullscreenButton']=!0x0;
this['fullscreenBtn']['show']();
this['playBtn']['isEnabled']=!0x0;
this['settingBtn']['isEnabled']=!0x0;
this['moreBtn']['isEnabled']=!0x0;
this['moreBtn']['show']();
this['settingPanel']['hide'](this['killPanel']['bind'](this));

},'killPanel':function(){
this['settingPanel']&&(this['settingPanel']['kill'](),this['settingPanel']=null);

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
ig['module']('game.entities.buttons.button-pause')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonPause=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/pause-button.png',0x47,0x47),'size':{
'x':0x47,'y':0x47
},'paddlePlayer':null,'isClicked':!0x1,'init':function(_0x1e3ccd,_0x5b86c1,_0x471a40){
this['parent'](_0x1e3ccd,_0x5b86c1,_0x471a40);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){
ig['game']['tutorialController']||(this['isClicked']=!0x0,0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton'),this['parent'](this['release']['bind'](this)));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&!0x0==this['isClicked']&&ig['game']['gameController']&&(this['isClicked']=!0x1,ig['game']['gameController']['showPausePanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.net')['requires']('impact.entity')['defines'](function(){
EntityNet=ig['Entity']['extend']({
'zIndex':0x899,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/net.png',0x1f8,0x30),'size':{
'x':0x1f8,'y':0x30
},'init':function(_0x35e0b5,_0x3d75f7,_0x3cfa7d){
this['parent'](_0x35e0b5,_0x3d75f7,_0x3cfa7d);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.table')['requires']('game.entities.as.net')['defines'](function(){
EntityTable=ig['Entity']['extend']({
'size':new Vector2(0x14,0x14),'color':new ColorRGB(0x7d,0xff,0x7d,0x1),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/boundary-line.png',0x1e2,0x3a2),'size':{
'x':0x1e2,'y':0x3a2
},'widthTable':0x1e2,'heightTable':0x3a2,'lineWidthRetangle':0x14,'lineWidthStraightVer':0xa,'lineWidthStraightHor':0x6,'sizeStraightHor':0xd,'init':function(_0x203f22,_0x15d9e9,_0x120b44){
this['parent'](_0x203f22,_0x15d9e9,_0x120b44);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

},'draw':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.ball')['requires']('impact.entity')['defines'](function(){
EntityBall=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['A'],'checkAgainst':ig['Entity']['TYPE']['B'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/ball/ball.png',0x66,0x66),'size':{
'x':0x66,'y':0x66
},'zIndex':0x2328,'currentScale':0.78,'stateFly':null,'center':{
'x':0x0,'y':0x0
},'angle':0x0,'isPaused':!0x1,'init':function(_0x4c535c,_0x58bd4a,_0x38ceae){
this['parent'](_0x4c535c,_0x58bd4a,_0x38ceae);
this['addAnim']('idle',0x1,[0x0]);
this['maxVel']['x']=0x7d0;
this['maxVel']['y']=0x7d0;

},'update':function(){
this['isPaused']||(this['parent'](),this['center']['x']=this['pos']['x']+this['size']['x']/0x2,this['center']['y']=this['pos']['y']+this['size']['y']/0x2,this['speedAngle']=Math['abs'](this['vel']['y'])/0xbb8,0x0!=this['vel']['y']&&(0.06>=this['speedAngle']?this['speedAngle']=0.06:0.23<this['speedAngle']&&(this['speedAngle']=0.23)),this['directionAngle']=this['speedAngle'],0x0<this['vel']['y']||(this['directionAngle']=-this['directionAngle']),this['currentAnim']['angle']=this['angle'],this['angle']+=this['directionAngle']);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.ball-trail')['requires']('impact.entity','game.entities.as.ball')['defines'](function(){
GameTrailNode=ig['Class']['extend']({
'x':0x0,'y':0x0,'time':0x0,'remainder':0x0,'prev':null,'next':null,'l':0x0,'w':0x1,'dx':0x0,'dy':0x0,'adx':0x0,'ady':0x0,'ndx':0x0,'ndy':0x0,'init':function(_0x221ae0,_0x1a06dc,_0x49798b,_0x3d47d4){
this['x']=_0x221ae0;
this['y']=_0x1a06dc;
this['time']=_0x49798b;
this['remainder']=_0x3d47d4;

},'setNext':function(_0x25df93){
this['next']=_0x25df93;
_0x25df93=this['next']['x']-this['x'];
var _0x2be8f3=this['next']['y']-this['y'],_0x36659a=Math['sqrt'](_0x25df93*_0x25df93+_0x2be8f3*_0x2be8f3);
this['l']=_0x36659a;
this['next']['l']=_0x36659a;
this['next']['dx']=_0x25df93/_0x36659a;
this['next']['dy']=_0x2be8f3/_0x36659a;
this['next']['ndx']=-this['next']['dy'];
this['next']['ndy']=this['next']['dx'];
this['prev']?(this['adx']=(this['dx']+this['next']['dx'])/0x2,this['ady']=(this['dy']+this['next']['dy'])/0x2,this['ndx']=-this['ady'],this['ndy']=this['adx']):(this['adx']=this['next']['dx'],this['ady']=this['next']['dy'],this['ndx']=-this['ady'],this['ndy']=this['adx'],this['dx']=this['next']['dx'],this['dy']=this['next']['dy']);

},'setPrev':function(_0x2850c9){
this['prev']=_0x2850c9;

}
});
EntityBallTrail=ig['Entity']['extend']({
'zIndex':0x1388,'nodeList':[],'lineList':[],'pollInterval':0.01,'pollMaxDuration':0.25,'maxPollInterval':0.1,'nodeMinDistance':0x10,'chains':[],'enabled':!0x1,'ball':null,'anchoredX':0x0,'anchoredY':0x0,'curentResolution':0x0,'justedResolution':!0x1,'init':function(_0x31b81e,_0x3d6f67,_0x40987a){
this['parent'](_0x31b81e,_0x3d6f67,_0x40987a);
this['ball']=ig['game']['getEntitiesByType'](EntityBall)[0x0];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'draw':function(){
var _0x521f0d=ig['system']['context'];
_0x521f0d['save']();
for(var _0x5e12b0=0x0;
_0x5e12b0<this['lineList']['length'];
_0x5e12b0++)this['drawLineFromNodeList'](this['lineList'][_0x5e12b0]);
this['justedResolution']=!0x1;
if(ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']){
if(null!=this['ball']){
this['anchoredX']=this['ball']['pos']['x']+this['ball']['size']['x']/0x2-this['nodeList'][this['nodeList']['length']-0x1]['x'];
this['anchoredY']=this['ball']['pos']['y']+this['ball']['size']['y']/0x2-this['nodeList'][this['nodeList']['length']-0x1]['y'];
for(_0x5e12b0=0x0;
_0x5e12b0<this['nodeList']['length'];
_0x5e12b0++)this['nodeList'][_0x5e12b0]['x']=this['anchoredX']+this['nodeList'][_0x5e12b0]['x'],this['nodeList'][_0x5e12b0]['y']=this['anchoredY']+this['nodeList'][_0x5e12b0]['y'];

}this['justedResolution']=!0x0;
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

}this['drawLineFromNodeList'](this['nodeList']);
_0x521f0d['restore']();

},'update':function(){
for(var _0x50c4c6=ig['system']['clock']['delta'](),_0x21ec23=_0x50c4c6%this['pollInterval'];
0x0<this['nodeList']['length'];
){
var _0x32de4f=this['nodeList'][0x0];
if(_0x50c4c6-_0x21ec23-(_0x32de4f['time']-_0x32de4f['remainder'])>=this['pollMaxDuration'])this['nodeList']['splice'](0x0,0x1),0x0<this['nodeList']['length']&&this['nodeList'][0x0]['setPrev'](null);
else break;

}for(var _0x2695fb=0x0;
_0x2695fb<this['lineList']['length'];
){
for(var _0x597f96=this['lineList'][_0x2695fb];
0x0<_0x597f96['length'];
)if(_0x32de4f=_0x597f96[0x0],_0x50c4c6-_0x21ec23-(_0x32de4f['time']-_0x32de4f['remainder'])>=this['pollMaxDuration'])_0x597f96['splice'](0x0,0x1),0x0<_0x597f96['length']&&_0x597f96[0x0]['setPrev'](null);
else break;
0x0==_0x597f96['length']?this['lineList']['splice'](0x0,0x1):_0x2695fb++;

}if(!(0x0<this['nodeList']['length']&&(_0x2695fb=this['nodeList'][this['nodeList']['length']-0x1],_0x50c4c6-(_0x2695fb['time']-_0x2695fb['remainder'])<this['pollInterval'])))if(null!=this['ball']&&(_0x2695fb=this['ball']['center'],_0x32de4f=_0x2695fb['x'],_0x597f96=_0x2695fb['y'],!this['justedResolution'])){
if(0x0<this['nodeList']['length']){
var _0x2695fb=this['nodeList'][this['nodeList']['length']-0x1],_0x2ea999=_0x32de4f-_0x2695fb['x'],_0x2695fb=_0x597f96-_0x2695fb['y'];
if(_0x2ea999*_0x2ea999+_0x2695fb*_0x2695fb<this['nodeMinDistance'])return;

}_0x50c4c6=new GameTrailNode(_0x32de4f,_0x597f96,_0x50c4c6,_0x21ec23);
0x0<this['nodeList']['length']&&(_0x2695fb=this['nodeList'][this['nodeList']['length']-0x1],_0x2695fb['setNext'](_0x50c4c6),_0x50c4c6['setPrev'](_0x2695fb));
this['nodeList']['push'](_0x50c4c6);

}
},'drawLineFromNodeList':function(_0x2ead14){
if(_0x2ead14&&!(0x1>=_0x2ead14['length'])){
var _0x355b44=ig['system']['context'];
_0x355b44['save']();
_0x355b44['lineWidth']=0x2;
_0x355b44['strokeStyle']='rgba(255,255,255,0.5)';
if(null!=this['ball']){
for(var _0x5abbb5=this['ball']['size']['x']/2.5,_0x3bd21d=0x0;
_0x3bd21d<_0x2ead14['length'];
_0x3bd21d++){
var _0x352a5c=_0x2ead14[_0x3bd21d],_0x561ee6=ig['system']['clock']['delta']()-_0x352a5c['time'],_0x561ee6=_0x561ee6/this['pollMaxDuration'];
0x1<_0x561ee6&&(_0x561ee6=0x1);
_0x561ee6=0x1-_0x561ee6;
_0x352a5c['t']=_0x561ee6;
_0x352a5c['w']=_0x5abbb5*_0x561ee6;

}_0x355b44['beginPath']();
_0x352a5c=_0x2ead14[0x0];
_0x561ee6=_0x352a5c['x']-_0x352a5c['dx']*_0x352a5c['w'];
_0x352a5c=_0x352a5c['y']-_0x352a5c['dy']*_0x352a5c['w'];
_0x355b44['moveTo'](_0x561ee6,_0x352a5c);
for(_0x3bd21d=0x0;
_0x3bd21d<_0x2ead14['length']-0x1;
_0x3bd21d++)_0x352a5c=_0x2ead14[_0x3bd21d],_0x561ee6=_0x352a5c['x']+_0x352a5c['ndx']*_0x352a5c['w'],_0x352a5c=_0x352a5c['y']+_0x352a5c['ndy']*_0x352a5c['w'],_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x352a5c=_0x2ead14[_0x2ead14['length']-0x1];
_0x5abbb5>_0x352a5c['l']&&(_0x5abbb5=_0x352a5c['l']);
_0x561ee6=_0x352a5c['x']+_0x352a5c['ndx']*_0x352a5c['w']-_0x352a5c['dx']*_0x5abbb5;
_0x352a5c=_0x352a5c['y']+_0x352a5c['ndy']*_0x352a5c['w']-_0x352a5c['dy']*_0x5abbb5;
_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x352a5c=_0x2ead14[_0x2ead14['length']-0x1];
_0x561ee6=_0x352a5c['x']+_0x352a5c['dx']*_0x352a5c['w'];
_0x352a5c=_0x352a5c['y']+_0x352a5c['dy']*_0x352a5c['w'];
_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x352a5c=_0x2ead14[_0x2ead14['length']-0x1];
_0x561ee6=_0x352a5c['x']-_0x352a5c['ndx']*_0x352a5c['w']-_0x352a5c['dx']*_0x5abbb5;
_0x352a5c=_0x352a5c['y']-_0x352a5c['ndy']*_0x352a5c['w']-_0x352a5c['dy']*_0x5abbb5;
_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
for(_0x3bd21d=_0x2ead14['length']-0x2;
0x0<=_0x3bd21d;
_0x3bd21d--)_0x352a5c=_0x2ead14[_0x3bd21d],_0x561ee6=_0x352a5c['x']-_0x352a5c['ndx']*_0x352a5c['w'],_0x352a5c=_0x352a5c['y']-_0x352a5c['ndy']*_0x352a5c['w'],_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x355b44['closePath']();
_0x355b44['fillStyle']='rgba(255,255,255,0.75)';
_0x355b44['fill']();
if(null!=this['ball']){
_0x5abbb5=this['ball']['size']['x']/0x2-0xa;
for(_0x3bd21d=0x0;
_0x3bd21d<_0x2ead14['length'];
_0x3bd21d++)_0x352a5c=_0x2ead14[_0x3bd21d],_0x561ee6=ig['system']['clock']['delta']()-_0x352a5c['time'],_0x561ee6/=this['pollMaxDuration'],0x1<_0x561ee6&&(_0x561ee6=0x1),_0x561ee6-=0x1,_0x352a5c['t']=_0x561ee6,_0x352a5c['w']=_0x5abbb5*_0x561ee6*_0x561ee6;
_0x355b44['beginPath']();
_0x352a5c=_0x2ead14[0x0];
_0x561ee6=_0x352a5c['x']-_0x352a5c['dx']*_0x352a5c['w'];
_0x352a5c=_0x352a5c['y']-_0x352a5c['dy']*_0x352a5c['w'];
_0x355b44['moveTo'](_0x561ee6,_0x352a5c);
for(_0x3bd21d=0x0;
_0x3bd21d<_0x2ead14['length']-0x1;
_0x3bd21d++)_0x352a5c=_0x2ead14[_0x3bd21d],_0x561ee6=_0x352a5c['x']+_0x352a5c['ndx']*_0x352a5c['w'],_0x352a5c=_0x352a5c['y']+_0x352a5c['ndy']*_0x352a5c['w'],_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x352a5c=_0x2ead14[_0x2ead14['length']-0x1];
_0x5abbb5>_0x352a5c['l']&&(_0x5abbb5=_0x352a5c['l']);
_0x561ee6=_0x352a5c['x']+_0x352a5c['ndx']*_0x352a5c['w']-_0x352a5c['dx']*_0x5abbb5;
_0x352a5c=_0x352a5c['y']+_0x352a5c['ndy']*_0x352a5c['w']-_0x352a5c['dy']*_0x5abbb5;
_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x352a5c=_0x2ead14[_0x2ead14['length']-0x1];
_0x561ee6=_0x352a5c['x']+_0x352a5c['dx']*_0x352a5c['w'];
_0x352a5c=_0x352a5c['y']+_0x352a5c['dy']*_0x352a5c['w'];
_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x352a5c=_0x2ead14[_0x2ead14['length']-0x1];
_0x561ee6=_0x352a5c['x']-_0x352a5c['ndx']*_0x352a5c['w']-_0x352a5c['dx']*_0x5abbb5;
_0x352a5c=_0x352a5c['y']-_0x352a5c['ndy']*_0x352a5c['w']-_0x352a5c['dy']*_0x5abbb5;
_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
for(_0x3bd21d=_0x2ead14['length']-0x2;
0x0<=_0x3bd21d;
_0x3bd21d--)_0x352a5c=_0x2ead14[_0x3bd21d],_0x561ee6=_0x352a5c['x']-_0x352a5c['ndx']*_0x352a5c['w'],_0x352a5c=_0x352a5c['y']-_0x352a5c['ndy']*_0x352a5c['w'],_0x355b44['lineTo'](_0x561ee6,_0x352a5c);
_0x355b44['closePath']();
_0x355b44['fillStyle']='rgb(255,255,255)';
_0x355b44['fill']();
_0x355b44['restore']();

}
}
}
}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-resume')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonResume=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/resume-button.png',0xac,0xab),'size':{
'x':0xac,'y':0xab
},'init':function(_0x2bf8e2,_0x28ad63,_0x2d9944){
this['parent'](_0x2bf8e2,_0x28ad63,_0x2d9944);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton');
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&(ig['input']['actions']={

},ig['game']['gameController']&&ig['game']['gameController']['hidePausePanel']());

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.pause-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-resume','game.entities.buttons.button-home','game.entities.bg.panel','game.entities.ui.icon-sound','game.entities.ui.icon-music','game.entities.text','game.entities.bg.shadow-bg')['defines'](function(){
EntityPauseController=EntityPopupController['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'currentMode':null,'currentOnPortraitMode':null,'curentResolution':0x0,'init':function(_0x58906b,_0x569a03,_0x4fb7ef){
this['parent'](_0x58906b,_0x569a03,_0x4fb7ef);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0x64,0x64,{
'id':0x0
});
this['soundIcon']=this['spawnEntity'](EntityIconSound,0x64,0x64,{

});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,0x64,0x64,{

});
this['resumeBtn']=this['spawnEntity'](EntityButtonResume,0x64,0x64,{

});
this['title']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':this['titleSize'],'fontColor':this['titleColor'],'text':''+_STRINGS['Game']['Pause']
});
this['OnOffSoundButton']=this['spawnEntity'](EntityButtonOnOff,0x64,0x64,{
'volume':ig['game']['getSoundVolume'](),'changeCallBack':this['changeSound']['bind'](this)
});
ig['soundHandler']['sfxPlayer']['volume'](ig['game']['getSoundVolume']());
ig['ua']['mobile']?(this['panel']['setScale'](1.2,1.2),this['soundIcon']['setScale'](0x1,0x1),this['OnOffSoundButton']['setScale'](0x1,0x1),this['homeBtn']['setScale'](0x1,0x1)):(this['panel']['setScale'](this['scalePanel'],this['scalePanel']),this['soundIcon']['setScale'](this['scaleIcon'],this['scaleIcon']),this['OnOffSoundButton']['setScale'](this['scaleBtnSound'],this['scaleBtnSound']),this['homeBtn']['setScale'](this['scaleBtn'],this['scaleBtn']));
this['resumeBtn']['setScale'](this['homeBtn']['size']['x']/this['resumeBtn']['size']['x'],this['homeBtn']['size']['y']/this['resumeBtn']['size']['y']);

},'changeSound':function(_0x2c8330){
ig['soundHandler']['sfxPlayer']['volume'](_0x2c8330);
ig['game']['setSoundVolume'](_0x2c8330);

},'update':function(){
this['parent']();

},'setupStartPosition':function(){
var _0xaa6e6d=0.5*this['panel']['size']['x'],_0xe7dde4=0.5*this['panel']['size']['y'],_0xce29e0=this['soundIcon']['size']['x'],_0x39ce3f=_0xce29e0+this['OnOffSoundButton']['size']['x']+0x32;
this['panel']['setAnchoredPosition'](-_0xaa6e6d-0x1f4,-_0xe7dde4,'center-middle');
this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0xaa6e6d,this['panel']['anchoredPositionY']+0x1*this['title']['size']['y']+0x3c,'center-middle');
this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0xaa6e6d-1.5*this['homeBtn']['size']['x']+0x14,this['panel']['anchoredPositionY']+0x2*_0xe7dde4-1.5*this['homeBtn']['size']['y'],'center-middle');
this['resumeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0xaa6e6d+0.5*this['resumeBtn']['size']['x']-0x14,this['panel']['anchoredPositionY']+0x2*_0xe7dde4-1.5*this['resumeBtn']['size']['y'],'center-middle');
this['soundIcon']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0xaa6e6d-_0x39ce3f/0x2,(this['title']['anchoredPositionY']+this['title']['size']['y']+this['homeBtn']['anchoredPositionY'])/0x2-this['soundIcon']['size']['y']/0x2,'center-middle');
this['OnOffSoundButton']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0xaa6e6d-(0.5*_0x39ce3f-_0xce29e0-0x32),this['soundIcon']['anchoredPositionY']+this['soundIcon']['size']['y']/0x2-this['OnOffSoundButton']['size']['y']/0x2,'center-middle');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-replay')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonReplay=EntityButton['extend']({
'type':ig['Entity']['TYPE']['A'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/replay-button.png',0x6a,0x6a),'size':{
'x':0x6a,'y':0x6a
},'init':function(_0x499b0a,_0x566501,_0x40a1d5){
this['parent'](_0x499b0a,_0x566501,_0x40a1d5);
this['addAnim']('idle',0x1,[0x0]);

},'draw':function(){
this['parent']();

},'clicked':function(){
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton');
this['parent'](this['release']['bind'](this));

},'clicking':function(){

},'released':function(){

},'release':function(){
this['isEnabled']&&ig['game']['gameController']&&ig['game']['gameController']['hideResultPanel']('replay');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.result-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.buttons.button-home','game.entities.text','game.entities.buttons.button-replay','game.entities.bg.shadow-bg')['defines'](function(){
EntityResultController=EntityPopupController['extend']({
'win':!0x0,'title':null,'zIndex':0xc350,'colorLose':'#20a3d1','colorWin':'#26cc15','init':function(_0x277775,_0x29022b,_0x3ede96){
this['parent'](_0x277775,_0x29022b,_0x3ede96);
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panel']=this['spawnEntity'](EntityPanel,0x64,0x64,{
'id':0x1
});
this['homeBtn']=this['spawnEntity'](EntityButtonHome,0x64,0x64,{

});
this['replayBtn']=this['spawnEntity'](EntityButtonReplay,0x64,0x64,{

});
this['title']=this['win']?this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':this['titleSize']+0x14,'fontColor':this['colorWin'],'text':''+_STRINGS['Game']['Win']
}):this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':this['titleSize']+0x14,'fontColor':this['colorLose'],'text':''+_STRINGS['Game']['Lose']
});
this['panel']['setScale'](this['scalePanel'],this['scalePanel']);
this['homeBtn']['setScale'](this['scaleBtn'],this['scaleBtn']);
this['replayBtn']['setScale'](this['scaleBtn'],this['scaleBtn']);
ig['ua']['mobile']&&(this['panel']['setScale'](1.2,1.2),this['homeBtn']['setScale'](1.2,1.2),this['replayBtn']['setScale'](1.2,1.2));

},'update':function(){
this['parent']();

},'setupStartPosition':function(){
var _0x1c4084=0.5*this['panel']['size']['x'],_0x1eed2b=0.5*this['panel']['size']['y'];
this['panel']['setAnchoredPosition'](-_0x1c4084-0x1f4,-_0x1eed2b,'center-middle');
this['title']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x1c4084,this['panel']['anchoredPositionY']+0x1*this['title']['size']['y']+0x50,'center-middle');
this['homeBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x1c4084-1.5*this['homeBtn']['size']['x'],this['panel']['anchoredPositionY']+0x2*_0x1eed2b-1.5*this['homeBtn']['size']['y'],'center-middle');
this['replayBtn']['setAnchoredPosition'](this['panel']['anchoredPositionX']+_0x1c4084+0.5*this['replayBtn']['size']['x'],this['panel']['anchoredPositionY']+0x2*_0x1eed2b-1.5*this['replayBtn']['size']['y'],'center-middle');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.bg.panel-tutorial')['requires']('impact.entity')['defines'](function(){
EntityPanelTutorial=ig['Entity']['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'size':new Vector2(0x1ba,0x2f6),'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/panel-tutorial.png',0x1ba,0x2f6),'init':function(_0x3012d3,_0x266f7a,_0x1d427d){
this['parent'](_0x3012d3,_0x266f7a,_0x1d427d);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.buttons.button-next')['requires']('game.entities.buttons.button')['defines'](function(){
EntityButtonNext=EntityButton['extend']({
'type':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/buttons/play-button.png',0xac,0xab),'size':{
'x':0xac,'y':0xab
},'paddlePlayer':null,'init':function(_0x301b8,_0x41c310,_0x7dada9){
this['parent'](_0x301b8,_0x41c310,_0x7dada9);
this['addAnim']('idle',0x1,[0x0]);

},'clicked':function(){

},'clicking':function(){

},'released':function(){

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.tutorial-line')['requires']('impact.entity')['defines'](function(){
EntityLine=ig['Entity']['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/background/tutorial-line.png',0x14a,0x2),'size':{
'x':0x14a,'y':0x2
},'init':function(_0x13b1f4,_0x53e925,_0x393059){
this['parent'](_0x13b1f4,_0x53e925,_0x393059);
this['addAnim']('idle',0x1,[0x0]);

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.tutorial-controller')['requires']('impact.entity','game.entities.controllers.popup-controller','game.entities.bg.panel-tutorial','game.entities.buttons.button-next','game.entities.bg.shadow-bg','game.entities.text','game.entities.as.tutorial-line')['defines'](function(){
EntityTutorialController=EntityPopupController['extend']({
'checkAgainst':ig['Entity']['TYPE']['NONE'],'add':0x32,'sub1':0x0,'sub2':0x0,'curentResolution':0x0,'init':function(_0x195f80,_0x341305,_0x429eb6){
this['parent'](_0x195f80,_0x341305,_0x429eb6);
colorChange='#000000';
ig['game']['tutorialController']=this;
this['spawnEntity'](EntityShadowBg,0x0,0x0,{

});
this['panelTutorial']=this['spawnEntity'](EntityPanelTutorial,0x64,0x64,{

});
this['spawnEntity'](EntityPointer,0x64,0x64,{

});
this['line1']=this['spawnEntity'](EntityLine,0x0,0x0,{

});
this['line2']=this['spawnEntity'](EntityLine,0x0,0x0,{

});
this['line3']=this['spawnEntity'](EntityLine,0x0,0x0,{

});
this['howToPlay']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':this['titleSize']-0x1e,'text':_STRINGS['Game']['HowToPlay'],'zIndex':0x9c40,'fontColor':this['titleColor']
});
this['tutorialTxt1']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial1'],'zIndex':0x9c40,'fontColor':colorChange
});
this['tutorialTxt2']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial2'],'zIndex':0x9c40,'fontColor':colorChange
});
this['tutorialTxt3']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial3'],'zIndex':0x9c40,'fontColor':colorChange
});
this['tutorialTxt4']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial4'],'zIndex':0x9c40,'fontColor':colorChange
});
this['tutorialTxt5']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial5'],'zIndex':0x9c40,'fontColor':colorChange
});
this['tutorialTxt6']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial6'],'zIndex':0x9c40,'fontColor':colorChange
});
this['tutorialTxt7']=this['spawnEntity'](EntityText,0x64,0x64,{
'fontStyle':'junegull','fontSize':0x1e,'text':_STRINGS['Game']['Tutorial7'],'zIndex':0x9c40,'fontColor':colorChange
});
this['nextBtn']=this['spawnEntity'](EntityButtonNext,0x64,0x64,{

});
this['nextBtn']['setScale'](0.7,0.7);
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'update':function(){
this['parent']();
ig['input']['state']('click')&&(ig['input']['actions']={

},0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('clickButton'),ig['game']['gameController']&&ig['game']['gameController']['hideTutorial']());

},'setupStartPosition':function(){
var _0x371f28=0.5*this['panelTutorial']['size']['x'],_0xca05c7=0.5*this['panelTutorial']['size']['y'];
this['panelTutorial']['setAnchoredPosition'](-_0x371f28-0x1f4,-_0xca05c7,'center-middle');
this['howToPlay']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x32,'center-middle');
this['tutorialTxt1']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x8c,'center-middle');
this['tutorialTxt2']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0xb4,'center-middle');
this['line1']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+0x32,this['panelTutorial']['anchoredPositionY']+0xf5,'center-middle');
this['tutorialTxt3']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x104,'center-middle');
this['tutorialTxt4']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x12c,'center-middle');
this['line2']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+0x32,this['panelTutorial']['anchoredPositionY']+0x16d,'center-middle');
this['tutorialTxt5']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x181,'center-middle');
this['tutorialTxt6']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x1a9,'center-middle');
this['line3']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+0x32,this['panelTutorial']['anchoredPositionY']+0x1ea,'center-middle');
this['tutorialTxt7']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28,this['panelTutorial']['anchoredPositionY']+0x208,'center-middle');
this['nextBtn']['setAnchoredPosition'](this['panelTutorial']['anchoredPositionX']+_0x371f28-this['nextBtn']['size']['x']/0x2,this['panelTutorial']['anchoredPositionY']+0x2*_0xca05c7-1.25*this['nextBtn']['size']['y'],'center-middle');

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.turtle')['requires']('impact.entity','game.entities.as.table','plugins.scale','game.entities.pointer')['defines'](function(){
EntityTurtle=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['B'],'checkAgainst':ig['Entity']['TYPE']['A'],'collides':ig['Entity']['COLLIDES']['PASSIVE'],'zIndex':0x898,'animSheet':new ig['AnimationSheet']('media/graphics/sprites/turtles/turtle-red.png',0xc4,0xb0),'size':{
'x':0xc4,'y':0xb0
},'sizeOrigin':{
'x':0xc4,'y':0xb0
},'isClicking':!0x0,'center':{
'x':0x0,'y':0x0
},'volleyball':null,'table':null,'shadow':null,'currentMode':null,'init':function(_0x3d7a24,_0x1654f6,_0x502c73){
this['parent'](_0x3d7a24,_0x1654f6,_0x502c73);
this['addAnim']('idle',0x1,[0x0]);
this['table']=ig['game']['getEntitiesByType'](EntityTable)[0x0];

},'update':function(){
this['parent']();
this['center']['x']=this['pos']['x']+this['size']['x']/0x2;
this['center']['y']=this['pos']['y']+this['size']['y']/0x2;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow-player')['requires']('impact.entity')['defines'](function(){
EntityShadowPlayer=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/turtles/turtle-shadow-red.png',0xc7,0xb3),'size':{
'x':0xc7,'y':0xb3
},'zIndex':0x3e8,'init':function(_0x234721,_0x4b2fdb,_0x3775f3){
this['parent'](_0x234721,_0x4b2fdb,_0x3775f3);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.turtle-player')['requires']('impact.entity','game.entities.as.turtle','game.entities.as.shadow-player')['defines'](function(){
EntityTurtlePlayer=EntityTurtle['extend']({
'touchBall':!0x1,'isPaused':!0x1,'index':0x6,'init':function(_0x41264a,_0x237d4e,_0x524645){
this['parent'](_0x41264a,_0x237d4e,_0x524645);
this['shadowPlayer']=ig['game']['spawnEntity'](EntityShadowPlayer,this['pos']['x']+this['index'],this['pos']['y'],{

});
this['shadowPlayer']['set'];
this['maxVel']['x']=0x3e8;
this['maxVel']['y']=0x3e8;

},'clicked':function(){

},'release':function(){

},'update':function(){
this['isPaused']||(this['parent'](),this['touchBall']=!0x1);
this['shadowPlayer']['pos']['x']=this['pos']['x']+0x8;
this['shadowPlayer']['pos']['y']=this['pos']['y'];

},'check':function(){
this['touchBall']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow-cpu')['requires']('impact.entity')['defines'](function(){
EntityShadowCpu=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'animSheet':new ig['AnimationSheet']('media/graphics/sprites/turtles/turtle-shadow-blue.png',0xcc,0xb7),'size':{
'x':0xcc,'y':0xb7
},'zIndex':0x3e8,'init':function(_0x5c42a9,_0x33817,_0x5efddf){
this['parent'](_0x5c42a9,_0x33817,_0x5efddf);
this['addAnim']('idle',0x1,[0x0]);

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.turtle-cpu')['requires']('impact.entity','game.entities.as.turtle','game.entities.as.shadow-cpu')['defines'](function(){
EntityTurtleCpu=EntityTurtle['extend']({
'animSheet':new ig['AnimationSheet']('media/graphics/sprites/turtles/turtle-blue.png',0xc4,0xb0),'touchBall':!0x1,'isPaused':!0x1,'index':0x6,'init':function(_0x380ed7,_0x4cf278,_0x1945f0){
this['parent'](_0x380ed7,_0x4cf278,_0x1945f0);
this['addAnim']('idle',0x1,[0x0]);
this['shadowCpu']=ig['game']['spawnEntity'](EntityShadowCpu,this['pos']['x']+this['index'],this['pos']['y']-0x4,{

});
this['maxVel']['x']=0x3e8;
this['maxVel']['y']=0x3e8;

},'update':function(){
this['isPaused']||(this['parent'](),this['touchBall']=!0x1);
this['shadowCpu']['pos']['x']=this['pos']['x']+0x8;
this['shadowCpu']['pos']['y']=this['pos']['y']-0x4;

},'check':function(){
this['touchBall']=!0x0;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.shadow-ball')['requires']('impact.entity','game.entities.as.table')['defines'](function(){
EntityShadowBall=ig['Entity']['extend']({
'zIndex':0x1f40,'pos':{
'x':0x0,'y':0x0
},'radius':0x28,'coefficient':0x28,'isPaused':!0x1,'anchoredShadow':{
'x':0x0,'y':0x0
},'curentResolution':0x0,'volleyball':null,'table':null,'init':function(_0x48b4ce,_0x36d20d,_0x413c2a){
this['parent'](_0x48b4ce,_0x36d20d,_0x413c2a);
this['anchoredShadow']['x']=ig['responsive']['halfWidth'];
this['anchoredShadow']['y']=ig['responsive']['halfHeight'];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'update':function(){
if(!0x1==this['isPaused']&&(this['parent'](),null==this['volleyball']&&(this['volleyball']=ig['game']['getEntitiesByType'](EntityBall)[0x0]),this['volleyball'])){
var _0x1ff837=Math['abs'](this['volleyball']['center']['y']-ig['system']['height']/0x2)/0x2;
0x1<_0x1ff837&&(_0x1ff837=0x1);
_0x1ff837*=this['volleyball']['vel']['x']/0x12;
Math['abs'](_0x1ff837)>this['volleyball']['size']['x']&&(_0x1ff837=0x0>_0x1ff837?-this['volleyball']['size']['x']:this['volleyball']['size']['x']);
_0x1ff837=0x0>this['volleyball']['vel']['x']?Math['abs'](_0x1ff837):-Math['abs'](_0x1ff837);
this['pos']['x']=this['volleyball']['center']['x']+_0x1ff837;
_0x1ff837=0.5*(this['volleyball']['center']['y']-ig['system']['height']/0x2);
Math['abs'](_0x1ff837)>this['volleyball']['size']['y']/0x2&&(_0x1ff837=0x0>_0x1ff837?-this['volleyball']['size']['y']/0x2:this['volleyball']['size']['y']/0x2);
_0x1ff837*=1.7*(this['volleyball']['currentScale']-0.8);
this['pos']['y']=this['volleyball']['center']['y']-_0x1ff837;
0x0==this['volleyball']['vel']['x']&&0x0==this['volleyball']['vel']['y']&&(this['pos']['x']=this['volleyball']['center']['x']+0xa,this['pos']['y']=this['volleyball']['center']['y']+0xa);
this['radius']=0x23*this['volleyball']['currentScale']-0xf;
0x23>this['radius']&&(this['radius']=0x23);

}ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']&&(this['pos']['x']=this['anchoredShadow']['x']+ig['responsive']['halfWidth'],this['pos']['y']=this['anchoredShadow']['y']+ig['responsive']['halfHeight'],this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']);
this['anchoredShadow']['x']=this['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredShadow']['y']=this['pos']['y']-ig['responsive']['halfHeight'];

},'draw':function(){
this['parent']();
var _0x6bd3ce=0x1;
null!=this['volleyball']&&(_0x6bd3ce=this['volleyball']['currentAnim']['alpha']/0x1);
var _0x237df0=ig['system']['context'];
_0x237df0['lineWidth']=0.1;
_0x237df0['globalAlpha']=0.3*_0x6bd3ce;
_0x237df0['strokeStyle']='#000000';
_0x237df0['beginPath']();
_0x237df0['arc'](this['pos']['x'],this['pos']['y'],this['radius'],0x0,0x2*Math['PI'],!0x1);
_0x237df0['fillStyle']='#000000';
_0x237df0['fill']();
_0x237df0['stroke']();
_0x237df0['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.effect-ball')['requires']('impact.entity')['defines'](function(){
EntityEffectBall=ig['Entity']['extend']({
'radius':0x0,'timeStartDrawEffect':0x0,'timeDrawEffect':0x0,'subGlobalAlpha':0x0,'scaleEffect':0x1,'type':0x0,'init':function(_0x58d1f6,_0x440366,_0x375639){
this['parent'](_0x58d1f6,_0x440366,_0x375639);
this['timeDrawEffect']=0.3;
this['radius']=_0x375639['radius'];
this['timeStartDrawEffect']=_0x375639['timeStart'];
this['scaleEffect']=_0x375639['scaleEffect'];
this['type']=Math['floor'](0x4*Math['random']()+0x1);

},'update':function(){
this['parent']();
(Date['now']()-this['timeStartDrawEffect'])/0x3e8>this['timeDrawEffect']&&this['kill']();
this['radius']+=0.5;

},'draw':function(){
this['parent']();
var _0x15c3bd=ig['system']['context'];
_0x15c3bd['globalAlpha']-=this['subGlobalAlpha'];
this['subGlobalAlpha']+=(0x1-this['subGlobalAlpha'])/(this['timeDrawEffect']/ ig['system']['tick']);
_0x15c3bd['beginPath']();
_0x15c3bd['lineWidth']='1';
switch(this['type']){
case 0x1:_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']-this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']-this['radius']-0x5*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0xf*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']-this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x1e*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']-this['radius']-0x19*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);
break;
case 0x2:_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);
break;
case 0x3:_0x15c3bd['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']-this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']-this['radius']-0x5*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0xf*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']);
_0x15c3bd['moveTo'](this['pos']['x']-this['radius'],this['pos']['y']+this['radius']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xa*this['scaleEffect']);
_0x15c3bd['lineTo'](this['pos']['x']-this['radius']-0x14*this['scaleEffect'],this['pos']['y']+this['radius']+0x14*this['scaleEffect']);
break;
case 0x4:_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']+this['radius']),_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']+this['radius']+0xf*this['scaleEffect']),_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+this['radius']+0x19*this['scaleEffect']),_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']-this['radius']),_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x1e*this['scaleEffect'],this['pos']['y']-this['radius']-0xf*this['scaleEffect']),_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0x19*this['scaleEffect'],this['pos']['y']-this['radius']-0x19*this['scaleEffect']),_0x15c3bd['moveTo'](this['pos']['x']+this['radius'],this['pos']['y']),_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']+0x5*this['scaleEffect']),_0x15c3bd['lineTo'](this['pos']['x']+this['radius']+0xf*this['scaleEffect'],this['pos']['y']-0x5*this['scaleEffect']);

}_0x15c3bd['closePath']();
_0x15c3bd['fillStyle']='#000000';
_0x15c3bd['fill']();
_0x15c3bd['stroke']();
_0x15c3bd['globalAlpha']=0x1;

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.as.point-target')['requires']('impact.entity')['defines'](function(){
EntityPointTarget=ig['Entity']['extend']({
'type':ig['Entity']['TYPE']['NONE'],'size':{
'x':0x1,'y':0x1
},'init':function(_0x24fa19,_0x53fc80,_0x202fd6){
this['parent'](_0x24fa19,_0x53fc80,_0x202fd6);
this['maxVel']['x']=0x7d0;
this['maxVel']['y']=0x7d0;

},'update':function(){
this['parent']();

}
});

});
ig['baked']=!0x0;
ig['module']('game.entities.controllers.game-controller')['requires']('impact.entity','game.entities.bg.background','game.entities.buttons.button-pause','plugins.io.storage-manager','game.entities.test','game.entities.as.table','game.entities.ball-trail','game.entities.controllers.pause-controller','game.entities.controllers.result-controller','plugins.scale','game.entities.controllers.tutorial-controller','game.entities.as.ball','game.entities.as.turtle-player','game.entities.as.turtle-cpu','game.entities.as.shadow-ball','game.entities.as.effect-ball','game.entities.controllers.tutorial-controller','game.entities.as.point-target')['defines'](function(){
EntityGameController=ig['Entity']['extend']({
'pointer':null,'posPlayer':{
'x':0x0,'y':0x0
},'posCpu':{
'x':0x0,'y':0x0
},'posBall':{
'x':0x0,'y':0x0
},'randomPos':{
'x':0x0,'y':0x0
},'tutorialPanel':null,'scaleBallBegin':0.78,'scaleBall':0.001,'allowScale':!0x0,'distanceBetweenTurtleAndRandomPos':0x0,'currentVel':0x0,'speedScale':0x0,'cpuMoveSpeed':0x154,'playerMoveSpeed':0x3e8,'limitIncSpeed':1.5,'state':null,'turn':'player','toCpu':!0x1,'toPlayer':!0x1,'currentController':null,'test':0x1,'test1':0x2,'isController':!0x1,'checkTouchGround':!0x1,'playGame':!0x0,'startGame':!0x0,'targetScore':0xa,'scorePlayer':0x0,'scoreCpu':0x0,'hideScore':!0x1,'showScore':!0x1,'hideScoreCompleted':!0x1,'showScoreCompleted':!0x1,'deltaAlpha':0.001,'showBall':!0x1,'hideBall':!0x1,'showBallCompleted':!0x1,'hideBallCompleted':!0x1,'reseted':!0x1,'speed':0x1,'nextOne':'cpu','velStop':0x32,'anchoredBall':{
'x':0x0,'y':0x0
},'anchoredCpu':{
'x':0x0,'y':0x0
},'anchoredPlayer':{
'x':0x0,'y':0x0
},'anchoredRandomPos':{
'x':0x0,'y':0x0
},'anchoredShadow':{
'x':0x0,'y':0x0
},'curentResolution':0x0,'pauseBtnPosY':0x0,'removePosFirsTimeTouch':!0x1,'startTween':!0x0,'playerTweenCompleted':!0x1,'cpuTweenCompleted':!0x1,'currentTween':!0x1,'allowCheck':!0x0,'init':function(_0x220d2f,_0x56d2fe,_0x4bcbbb){
this['parent'](_0x220d2f,_0x56d2fe,_0x4bcbbb);
ig['game']['titleController']=null;
ig['game']['gameController']=this;
ig['game']['tutorialController']=null;
ig['game']['spawnEntity'](EntityBackground,0x0,0x0,{

});
this['pauseBtn']=ig['game']['spawnEntity'](EntityButtonPause,ig['system']['width']+0x3c,0xa,{

});
this['table']=ig['game']['spawnEntity'](EntityTable,0.5*ig['system']['width']-0xfa,0.5*ig['system']['height']-0x1c2,{

});
this['net']=ig['game']['spawnEntity'](EntityNet,0x64,0x64,{

});
this['turtlePlayer']=ig['game']['spawnEntity'](EntityTurtlePlayer,0.5*ig['responsive']['width'],0x384,{

});
this['turtleCpu']=ig['game']['spawnEntity'](EntityTurtleCpu,0.5*ig['responsive']['width'],0x50,{

});
this['volleyBall']=ig['game']['spawnEntity'](EntityBall,0.5*ig['responsive']['width'],0.5*ig['responsive']['height']+0.5*this['table']['size']['x'],{

});
this['ballTrail']=ig['game']['spawnEntity'](EntityBallTrail,0x258,0x50,{

});
this['ballTrail']['ball']=null;
this['shadowBall']=ig['game']['spawnEntity'](EntityShadowBall,0x0,0x0,{

});
this['pauseBtn']['setAnchoredPosition'](-0x55,0xa,'top-right');
this['pauseBtnPosY']=this['pauseBtn']['pos']['y'];
this['pointTarget']=ig['game']['spawnEntity'](EntityPointTarget,0x0,0x0,{

});
this['volleyBall']['setScale'](this['scaleBallBegin'],this['scaleBallBegin']);
this['table']['setAnchoredPosition'](-this['table']['size']['x']/0x2,-this['table']['size']['y']/0x2,'center-middle');
this['net']['setAnchoredPosition'](-this['net']['size']['x']/0x2,-this['net']['size']['y']/0x2,'center-middle');
this['anchoredBall']['x']=ig['responsive']['halfWidth'];
this['anchoredBall']['y']=ig['responsive']['halfHeight'];
this['anchoredCpu']['x']=ig['responsive']['halfWidth'];
this['anchoredCpu']['y']=ig['responsive']['halfWidth'];
this['anchoredPlayer']['x']=ig['responsive']['halfWidth'];
this['anchoredPlayer']['y']=ig['responsive']['halfWidth'];
this['pointTarget']['pos']['x']=ig['responsive']['halfWidth'];
this['pointTarget']['pos']['y']=ig['responsive']['halfHeight'];
this['anchoredShadow']['x']=ig['responsive']['halfWidth'];
this['anchoredShadow']['y']=ig['responsive']['halfWidth'];
this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight'];

},'ready':function(){
this['parent']();
this['volleyBall']['pos']['x']=ig['system']['width']/0x2-this['volleyBall']['size']['x']/0x2;
this['volleyBall']['pos']['y']=this['table']['pos']['y']+0.75*this['table']['size']['y']-this['volleyBall']['size']['y']/0x2;
this['turtleCpu']['pos']['x']=ig['system']['width']/0x2-this['turtleCpu']['size']['x']/0x2;
this['turtleCpu']['pos']['y']=this['table']['pos']['y'];
this['turtlePlayer']['pos']['x']=ig['system']['width']/0x2-this['turtlePlayer']['size']['x']/0x2;
this['turtlePlayer']['pos']['y']=this['table']['pos']['y']+this['table']['size']['y']-this['turtlePlayer']['size']['y'];
this['showScoreFunc']();

},'update':function(){
this['parent']();
this['posPlayer']['x']=this['turtlePlayer']['pos']['x']+this['turtlePlayer']['sizeOrigin']['x']/0x2;
this['posPlayer']['y']=this['turtlePlayer']['pos']['y']+this['turtlePlayer']['sizeOrigin']['y']/0x2;
this['posCpu']['x']=this['turtleCpu']['pos']['x']+this['turtleCpu']['size']['x']/0x2;
this['posCpu']['y']=this['turtleCpu']['pos']['y']+this['turtleCpu']['size']['y']/0x2;
this['posBall']['x']=this['volleyBall']['pos']['x']+this['volleyBall']['size']['x']/0x2;
this['posBall']['y']=this['volleyBall']['pos']['y']+this['volleyBall']['size']['y']/0x2;
ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']!=this['curentResolution']&&(this['volleyBall']['pos']['x']=this['anchoredBall']['x']+ig['responsive']['halfWidth'],this['volleyBall']['pos']['y']=this['anchoredBall']['y']+ig['responsive']['halfHeight'],this['turtleCpu']['pos']['x']=this['anchoredCpu']['x']+ig['responsive']['halfWidth'],this['turtleCpu']['pos']['y']=this['anchoredCpu']['y']+ig['responsive']['halfHeight'],this['turtlePlayer']['pos']['x']=this['anchoredPlayer']['x']+ig['responsive']['halfWidth'],this['turtlePlayer']['pos']['y']=this['anchoredPlayer']['y']+ig['responsive']['halfHeight'],this['pointTarget']['pos']['x']=this['anchoredRandomPos']['x']+ig['responsive']['halfWidth'],this['pointTarget']['pos']['y']=this['anchoredRandomPos']['y']+ig['responsive']['halfHeight'],this['shadowBall']['pos']['x']=this['anchoredShadow']['x']+ig['responsive']['halfWidth'],this['shadowBall']['pos']['y']=this['anchoredShadow']['y']+ig['responsive']['halfHeight'],this['curentResolution']=ig['responsive']['halfWidth']/ ig['responsive']['halfHeight']);
this['anchoredBall']['x']=this['volleyBall']['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredBall']['y']=this['volleyBall']['pos']['y']-ig['responsive']['halfHeight'];
this['anchoredCpu']['x']=this['turtleCpu']['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredCpu']['y']=this['turtleCpu']['pos']['y']-ig['responsive']['halfHeight'];
this['anchoredPlayer']['x']=this['turtlePlayer']['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredPlayer']['y']=this['turtlePlayer']['pos']['y']-ig['responsive']['halfHeight'];
this['anchoredRandomPos']['x']=this['pointTarget']['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredRandomPos']['y']=this['pointTarget']['pos']['y']-ig['responsive']['halfHeight'];
this['anchoredShadow']['x']=this['shadowBall']['pos']['x']-ig['responsive']['halfWidth'];
this['anchoredShadow']['y']=this['shadowBall']['pos']['y']-ig['responsive']['halfHeight'];
if(!this['isPause']){
ig['input']['state']('click')?(null==this['pointer']&&(this['pointer']=ig['game']['getEntitiesByType'](EntityPointer)[0x0]),this['movePlayer']()):(this['turtlePlayer']['vel']['x']=0x0,this['turtlePlayer']['vel']['y']=0x0);
this['allowCheck']=!0x0;
if('player'==this['turn']&&0x6e>=this['distance'](this['posPlayer'],this['posBall'])&&this['volleyBall']['currentScale']<=this['scaleBallBegin']+0.2&&(this['playGame']||this['startGame']))this['scale'](this['turtlePlayer'],this['returnScale']),this['turn']='cpu',this['allowCheck']=!0x1;
else if('cpu'==this['turn']&&0x50>=this['distance'](this['posCpu'],this['posBall'])&&this['turtleCpu']['touchBall']&&this['volleyBall']['currentScale']<=this['scaleBallBegin']+0.2&&(this['playGame']||this['startGame']))this['scale'](this['turtleCpu'],this['returnScale']),this['turn']='player',this['allowCheck']=!0x1;
this['playerTweenCompleted']&&this['playGame']?(this['playerTweenCompleted']=!0x1,!0x0==this['startGame']&&(this['startGame']=!0x1,this['showScoreCompleted']&&(this['hideScoreFunc'](),this['ballTrail']['ball']=this['volleyBall'])),this['speed']<this['limitIncSpeed']&&(this['speed']+=0.02),this['allowScale']=!0x0,this['volleyBall']['currentScale']+=0.3,this['test']=0x1,this['test1']=0x2,this['toCpu']=!0x0,this['toPlayer']=!0x1,this['randomPosition']('inCpu'),this['distanceBetweenTurtleAndRandomPos']=this['posPlayer']['y']-(this['posPlayer']['y']-this['randomPos']['y']),this['isController']=!0x0,0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('touchTurtle'),ig['game']['spawnEntity'](EntityEffectBall,this['volleyBall']['center']['x'],this['volleyBall']['center']['y'],{
'radius':this['volleyBall']['size']['x']/0x2,'timeStart':Date['now'](),'scaleEffect':0x2
})):this['cpuTweenCompleted']&&this['playGame']&&(this['cpuTweenCompleted']=!0x1,!0x0==this['startGame']&&(this['startGame']=!0x1,this['showScoreCompleted']&&(this['hideScoreFunc'](),this['ballTrail']['ball']=this['volleyBall'])),this['allowScale']=!0x0,this['volleyBall']['currentScale']+=0.3,this['test']=0x1,this['test1']=0x2,this['pointTarget']['vel']['x']=0x0,this['pointTarget']['vel']['y']=0x0,this['toCpu']=!0x1,this['toPlayer']=!0x0,this['state']=null,this['randomPosition']('inPlayer'),this['distanceBetweenTurtleAndRandomPos']=this['posCpu']['y']+(this['randomPos']['y']-this['posCpu']['y']),this['isController']=!0x1,0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('touchTurtle'),ig['game']['spawnEntity'](EntityEffectBall,this['volleyBall']['center']['x'],this['volleyBall']['center']['y'],{
'radius':this['volleyBall']['size']['x']/0x2,'timeStart':Date['now'](),'scaleEffect':0x2
}));
!0x1==this['turtleCpu']['touchBall']&&(this['turtleCpu']['index']=0x6);
!0x1==this['turtlePlayer']['touchBall']&&(this['turtlePlayer']['index']=0x6);
!0x0==this['isController']&&this['controllerBall']();
if(this['toCpu']){
if(this['volleyBall']['vel']['x']=(this['pointTarget']['pos']['x']-this['posBall']['x'])*this['test'],this['volleyBall']['vel']['y']=(this['pointTarget']['pos']['y']-this['posBall']['y'])*this['test1']*this['speed'],this['currentTween']||this['scaleBall'](),this['moveCpu'](),'leftWard'==this['state']||'rightWard'==this['state']||'upWard'==this['state']||'downWard'==this['state'])this['pointTarget']['pos']['x']>this['table']['pos']['x']&&this['pointTarget']['pos']['x']<this['table']['pos']['x']+this['table']['size']['x']&&this['pointTarget']['pos']['y']>this['table']['pos']['y']&&this['pointTarget']['pos']['y']<this['volleyBall']['pos']['y']&&this['pointTarget']['pos']['y']<ig['system']['height']/0x2-0.75*this['volleyBall']['size']['y']?(this['pointTarget']['vel']['x']=this['turtlePlayer']['vel']['x'],this['pointTarget']['vel']['y']=this['turtlePlayer']['vel']['y'],this['test']=0x4,this['test1']=0x3):(this['pointTarget']['vel']['x']=0x0,this['pointTarget']['vel']['y']=0x0);

}else this['toPlayer']&&(this['test1']=2.5,this['turtleCpu']['vel']['x']=0x0,this['turtleCpu']['vel']['y']=0x0,this['volleyBall']['vel']['x']=(this['pointTarget']['pos']['x']-this['posBall']['x'])*this['test'],this['volleyBall']['vel']['y']=(this['pointTarget']['pos']['y']-this['posBall']['y'])*this['test1']*this['speed'],this['currentTween']||this['scaleBall']());
this['allowCheck']&&this['checkEnd']();
!0x0==this['checkTouchGround']&&!0x0==this['hideBall']&&('player'==this['nextOne']?(this['turtleCpu']['vel']['x']=0x5*(ig['system']['width']/0x2-this['turtleCpu']['center']['x']),this['turtleCpu']['vel']['y']=0x5*(this['table']['pos']['y']+this['table']['size']['y']/0x4-this['turtleCpu']['center']['y'])):(this['turtleCpu']['vel']['x']=0x5*(ig['system']['width']/0x2-this['turtleCpu']['center']['x']),this['turtleCpu']['vel']['y']=0x5*(this['table']['pos']['y']+this['turtleCpu']['size']['y']/0x2-this['turtleCpu']['center']['y'])),this['ballTrail']['ball']=null);
!0x0==this['reseted']&&this['stopCpu']();
this['checkTouchGround']&&this['hideBallCompleted']&&(this['resetPositionFunc'](),this['reseted']=!0x0,this['hideBallCompleted']=this['hideBall']=!0x1,this['endGameFunc']());
this['showBallCompleted']&&(this['reseted']=!0x1,this['playGame']=this['startGame']=!0x0,this['showBallCompleted']=this['showBall']=this['checkTouchGround']=!0x1);
this['startGame']&&'player'==this['nextOne']&&this['moveCpu']();
ig['input']['state']('click')&&ig['game']['tutorialController']&&(ig['game']['tutorialController']=null);

}!0x0==ig['game']['getStartTutorial']()&&this['showTutorial']();

},'scale':function(_0x497270,_0x580de4){
_0x497270['tween']({
'scale':{
'x':1.3,'y':1.3
}
},0.1,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);
ig['game']['gameController']['currentTween']=!0x0;

}['bind'](_0x497270),'onComplete':function(){
_0x580de4(_0x497270);
_0x497270===ig['game']['gameController']['turtlePlayer']?ig['game']['gameController']['playerTweenCompleted']=!0x0:ig['game']['gameController']['cpuTweenCompleted']=!0x0;
ig['game']['gameController']['currentTween']=!0x1;

},'easing':ig['Tween']['Easing']['Back']['EaseIn']
})['start']();

},'returnScale':function(_0x25f798){
_0x25f798['tween']({
'scale':{
'x':0x1,'y':0x1
}
},0.4,{
'onUpdate':function(){
this['setScale'](this['scale']['x'],this['scale']['y']);

}['bind'](_0x25f798),'easing':ig['Tween']['Easing']['Back']['EaseOut']
})['start']();

},'movePlayer':function(){
var _0x3c0312=this['pointer']['pos']['x'],_0x29b5c0=this['pointer']['pos']['y'];
if(this['removePosFirsTimeTouch']){
if(this['removePosFirsTimeTouch']=!0x1,!(_0x3c0312>this['pauseBtn']['pos']['x']&&_0x3c0312<this['pauseBtn']['pos']['x']+this['pauseBtn']['size']['x'])||!(_0x29b5c0>this['pauseBtnPosY']&&_0x29b5c0<this['pauseBtnPosY']+this['pauseBtn']['size']['y'])){
_0x3c0312<this['table']['pos']['x']&&(_0x3c0312=this['table']['pos']['x']);
_0x3c0312>this['table']['pos']['x']+this['table']['size']['x']&&(_0x3c0312=this['table']['pos']['x']+this['table']['size']['x']);
_0x29b5c0>this['table']['pos']['y']+this['table']['size']['y']&&(_0x29b5c0=this['table']['pos']['y']+this['table']['size']['y']);
_0x29b5c0-this['turtlePlayer']['sizeOrigin']['y']/0x2<this['net']['pos']['y']&&(_0x29b5c0=this['net']['pos']['y']+this['turtlePlayer']['sizeOrigin']['y']/0x2);
var _0x17d1b9=_0x3c0312-this['posPlayer']['x'],_0x2e2775=_0x29b5c0-this['posPlayer']['y'];
0x14>Math['abs'](_0x17d1b9)&&0x14>Math['abs'](_0x2e2775)?(this['turtlePlayer']['vel']['x']=0x14*_0x17d1b9,this['turtlePlayer']['vel']['y']=0x14*_0x2e2775):(0x0==_0x2e2775&&(_0x2e2775=0.001),_0x17d1b9=Math['atan'](_0x17d1b9/_0x2e2775),_0x17d1b9=Math['abs'](_0x17d1b9),this['turtlePlayer']['vel']['x']=Math['sin'](_0x17d1b9)*this['playerMoveSpeed'],this['turtlePlayer']['vel']['y']=Math['cos'](_0x17d1b9)*this['playerMoveSpeed'],_0x3c0312<this['posPlayer']['x']&&(this['turtlePlayer']['vel']['x']=-this['turtlePlayer']['vel']['x']),_0x29b5c0<this['posPlayer']['y']&&(this['turtlePlayer']['vel']['y']=-this['turtlePlayer']['vel']['y']));

}
}else this['removePosFirsTimeTouch']=!0x0;

},'callBackPlayer':function(){
game=ig['game']['gameController'];
game['speed']<game['limitIncSpeed']&&(game['speed']+=0.02);
game['allowScale']=!0x0;
game['volleyBall']['currentScale']+=0.3;
game['test']=0x1;
game['test1']=0x2;
game['toCpu']=!0x0;
game['toPlayer']=!0x1;
game['randomPosition']('inCpu');
game['isController']=!0x0;
game['turn']='cpu';
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('touchTurtle');
ig['game']['spawnEntity'](EntityEffectBall,game['volleyBall']['center']['x'],game['volleyBall']['center']['y'],{
'radius':game['volleyBall']['size']['x']/0x2,'timeStart':Date['now'](),'scaleEffect':0x2
});

},'callBackCpu':function(){
game=ig['game']['gameController'];
game['allowScale']=!0x0;
game['volleyBall']['currentScale']+=0.3;
game['test']=0x1;
game['test1']=0x2;
game['pointTarget']['vel']['x']=0x0;
game['pointTarget']['vel']['y']=0x0;
game['toCpu']=!0x1;
game['toPlayer']=!0x0;
game['state']=null;
game['randomPosition']('inPlayer');
game['isController']=!0x1;
game['turn']='player';
0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('touchTurtle');
ig['game']['spawnEntity'](EntityEffectBall,game['volleyBall']['center']['x'],game['volleyBall']['center']['y'],{
'radius':game['volleyBall']['size']['x']/0x2,'timeStart':Date['now'](),'scaleEffect':0x2
});

},'controllerBall':function(){
Math['abs'](this['turtlePlayer']['vel']['x'])>Math['abs'](this['turtlePlayer']['vel']['y'])?0x32<this['turtlePlayer']['vel']['x']?this['state']='rightWard':-0x32>this['turtlePlayer']['vel']['x']&&(this['state']='leftWard'):0x32<this['turtlePlayer']['vel']['y']?this['state']='downWard':-0x46>this['turtlePlayer']['vel']['y']&&(this['state']='upWard');

},'moveCpu':function(){
this['turtleCpu']['pos']['y']+this['turtleCpu']['size']['y']>this['table']['pos']['y']+this['table']['size']['y']/0x2&&(this['turtleCpu']['pos']['y']=this['table']['pos']['y']+this['table']['size']['y']/0x2-this['turtleCpu']['size']['y']);
var _0x20c350=this['pointTarget']['pos']['x']-this['posCpu']['x'],_0x535316=this['pointTarget']['pos']['y']-this['posCpu']['y'];
0x14>Math['abs'](_0x20c350)&&0x14>Math['abs'](_0x535316)?(this['turtleCpu']['vel']['x']=0x14*_0x20c350,this['turtleCpu']['vel']['y']=0x14*_0x535316):(0x0==_0x535316&&(_0x535316=0.001),_0x20c350=Math['atan'](_0x20c350/_0x535316),_0x20c350=Math['abs'](_0x20c350),this['turtleCpu']['vel']['x']=Math['sin'](_0x20c350)*this['cpuMoveSpeed'],this['turtleCpu']['vel']['y']=Math['cos'](_0x20c350)*this['cpuMoveSpeed'],this['pointTarget']['pos']['x']<this['posCpu']['x']&&(this['turtleCpu']['vel']['x']=-this['turtleCpu']['vel']['x']),this['pointTarget']['pos']['y']<this['posCpu']['y']&&(this['turtleCpu']['vel']['y']=-this['turtleCpu']['vel']['y']));

},'stopCpu':function(){
this['turtleCpu']['vel']['x']=0x0;
this['turtleCpu']['vel']['y']=0x0;

},'scaleBall':function(){
var _0x53e3fb=this['scaleBallBegin']+0x1;
this['speedScale']=(_0x53e3fb-this['volleyBall']['currentScale'])/(0x1/(this['test1']*this['speed'])/ ig['system']['tick']);
this['volleyBall']['currentScale']>=_0x53e3fb-0.2&&(this['allowScale']=!0x1);
this['allowScale']?this['volleyBall']['currentScale']<_0x53e3fb&&(this['volleyBall']['currentScale']+=this['speedScale']):this['volleyBall']['currentScale']>this['scaleBallBegin']&&(this['volleyBall']['currentScale']-=this['speedScale']);
this['volleyBall']['setScale'](this['volleyBall']['currentScale'],this['volleyBall']['currentScale']);

},'randomPosition':function(_0x59c55a){
var _0x5fdc69=this['table']['pos']['x'],_0x17f912=this['table']['pos']['y'],_0x3d650d=_0x5fdc69+0x1/0x3*this['table']['size']['x'],_0x4be67a=_0x5fdc69+this['table']['size']['x']-0x1/0x3*this['table']['size']['x'];
switch(_0x59c55a){
case'inCpu':_0x3d650d=this['turtleCpu']['center']['x']-0x46;
_0x4be67a=this['turtleCpu']['center']['x']+0x46;
_0x3d650d<_0x5fdc69&&(_0x3d650d=_0x5fdc69);
_0x4be67a>_0x5fdc69+this['table']['size']['x']&&(_0x4be67a=_0x5fdc69+this['table']['size']['x']);
_0x59c55a=_0x17f912+0x1/0x3*(this['table']['size']['y']/0x2);
_0x17f912=_0x17f912+this['table']['size']['y']/0x2-0x1/0x3*(this['table']['size']['y']/0x2);
this['pointTarget']['pos']['x']=Math['floor'](Math['random']()*(_0x4be67a-_0x3d650d+0x1))+_0x3d650d;
this['pointTarget']['pos']['y']=Math['floor'](Math['random']()*(_0x17f912-_0x59c55a+0x1))+_0x59c55a;
break;
case'inPlayer':_0x59c55a=_0x17f912+this['table']['size']['y']/0x2+0x1/0x3*(this['table']['size']['y']/0x2),_0x17f912=_0x17f912+this['table']['size']['y']-0.2*(this['table']['size']['y']/0x2),this['pointTarget']['pos']['x']=Math['floor'](Math['random']()*(_0x4be67a-_0x3d650d+0x1))+_0x3d650d,this['pointTarget']['pos']['y']=Math['floor'](Math['random']()*(_0x17f912-_0x59c55a+0x1))+_0x59c55a;

}
},'checkEnd':function(){
if(!(!0x0==this['checkTouchGround']||!0x0==this['startGame']||this['currentTween']||0x6e>=this['distance'](this['posPlayer'],this['posBall'])&&this['volleyBall']['currentScale']>this['scaleBallBegin']||0x50>=this['distance'](this['posCpu'],this['posBall'])&&this['volleyBall']['currentScale']>this['scaleBallBegin'])){
var _0x4a74fa=Math['abs'](this['volleyBall']['vel']['x']),_0x79b6ab=Math['abs'](this['volleyBall']['vel']['y']);
if('downWard'!=this['state']){
if(_0x4a74fa<=this['velStop']&&_0x79b6ab<=this['velStop']||this['volleyBall']['currentScale']<=this['scaleBallBegin'])this['volleyBall']['vel']['x']=0x0,this['volleyBall']['vel']['y']=0x0,this['toPlayer']=this['toCpu']=!0x1,this['volleyBall']['currentScale']=this['scaleBallBegin'],this['volleyBall']['setScale'](this['volleyBall']['currentScale'],this['volleyBall']['currentScale']),this['playGame']=!0x1,this['checkTouchGround']=!0x0,this['hideBallFunc'](),this['showScoreFunc'](),this['addScoreFunc']();

}else this['volleyBall']['currentScale']<=this['scaleBallBegin']&&(this['volleyBall']['vel']['x']=0x0,this['volleyBall']['vel']['y']=0x0,this['toPlayer']=this['toCpu']=!0x1,this['volleyBall']['currentScale']=this['scaleBallBegin'],this['volleyBall']['setScale'](this['volleyBall']['currentScale'],this['volleyBall']['currentScale']),this['playGame']=!0x1,this['checkTouchGround']=!0x0,this['hideBallFunc'](),this['showScoreFunc'](),this['addScoreFunc']());

}
},'scaleBallWhenEnd':function(){
this['volleyBall']['currentScale']-=this['volleyBall']['currentScale']/(0x1/this['test1']/ ig['system']['tick']);
this['volleyBall']['currentScale']>this['scaleBallBegin']&&this['volleyBall']['setScale'](this['volleyBall']['currentScale'],this['volleyBall']['currentScale']);

},'endGameFunc':function(){
this['scoreCpu']==this['targetScore']?(this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'win':!0x1
}),this['resultPanel']['show'](),0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('gameLose'),this['ballTrail']['ball']=null,this['isPause']=!0x0,this['pauseBtn']['isEnabled']=!0x1,this['volleyBall']['isPaused']=!0x0,this['turtleCpu']['isPaused']=!0x0,this['turtlePlayer']['isPaused']=!0x0):this['scorePlayer']==this['targetScore']&&(this['resultPanel']=ig['game']['spawnEntity'](EntityResultController,0x0,0x0,{
'win':!0x0
}),this['resultPanel']['show'](),0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('gameWin'),this['ballTrail']['ball']=null,this['isPause']=!0x0,this['pauseBtn']['isEnabled']=!0x1,this['volleyBall']['isPaused']=!0x0,this['turtleCpu']['isPaused']=!0x0,this['turtlePlayer']['isPaused']=!0x0);

},'hideResultPanel':function(_0x4eb089){
switch(_0x4eb089){
case'home':this['resultPanel']?this['resultPanel']['hide'](this['returnToTitle']['bind'](this)):this['pausePanel']&&this['pausePanel']['hide'](this['returnToTitle']['bind'](this));
break;
case'replay':this['resultPanel']['hide'](this['replayGame']['bind'](this));

}
},'returnToTitle':function(){
ig['game']['director']['previousLevel']();

},'replayGame':function(){
ig['game']['director']['reloadLevel']();

},'resetPositionFunc':function(){
this['volleyBall']['setScale'](this['scaleBallBegin'],this['scaleBallBegin']);
this['toPlayer']=this['toCpu']=!0x1;
this['volleyBall']['vel']['x']=0x0;
this['volleyBall']['vel']['y']=0x0;
this['state']=null;
this['speed']=0x1;
this['volleyBall']['currentScale']=this['scaleBallBegin'];
this['allowScale']=!0x0;
var _0x3ff065=this['volleyBall']['size']['x'],_0x1702be=this['volleyBall']['size']['y'];
'player'==this['nextOne']?(this['volleyBall']['pos']['x']=ig['system']['width']/0x2-_0x3ff065/0x2,this['volleyBall']['pos']['y']=this['table']['pos']['y']+this['table']['size']['y']/0x2+0x2*_0x1702be,this['pointTarget']['pos']['x']=this['volleyBall']['pos']['x']+_0x3ff065/0x2,this['pointTarget']['pos']['y']=this['volleyBall']['pos']['y']+_0x1702be/0x2,this['pointTarget']['vel']['x']=0x0,this['pointTarget']['vel']['y']=0x0,this['turn']='player',this['nextOne']='cpu'):(this['volleyBall']['pos']['x']=ig['system']['width']/0x2-_0x3ff065/0x2,this['volleyBall']['pos']['y']=this['table']['pos']['y']+this['table']['size']['y']/0x2-0x3*_0x1702be,this['pointTarget']['pos']['x']=this['volleyBall']['pos']['x']+_0x3ff065/0x2,this['pointTarget']['pos']['y']=this['volleyBall']['pos']['y']+_0x1702be/0x2,this['pointTarget']['vel']['x']=0x0,this['pointTarget']['vel']['y']=0x0,this['turn']='cpu',this['nextOne']='player');
this['showBallFunc']();

},'addScoreFunc':function(){
this['volleyBall']['pos']['y']<ig['system']['height']/0x2?(this['scorePlayer']+=0x1,0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('playerScore')):(this['scoreCpu']+=0x1,0x1==ig['game']['getSoundVolume']()&&ig['soundHandler']['sfxPlayer']['play']('enemyScore'));

},'showScoreFunc':function(){
this['showScore']=!0x0;
this['hideScore']=!0x1;
this['deltaAlpha']=0.999;

},'hideScoreFunc':function(){
this['showScore']=!0x1;
this['hideScore']=!0x0;
this['deltaAlpha']=0.001;

},'showBallFunc':function(){
this['showBall']=!0x0;
this['hideBall']=!0x1;

},'hideBallFunc':function(){
this['showBall']=!0x1;
this['hideBall']=!0x0;

},'distance':function(_0x3b0735,_0x2bb50b){
return Math['sqrt']((_0x3b0735['x']-_0x2bb50b['x'])*(_0x3b0735['x']-_0x2bb50b['x'])+(_0x3b0735['y']-_0x2bb50b['y'])*(_0x3b0735['y']-_0x2bb50b['y']));

},'showPausePanel':function(){
this['isPause']=!0x0;
this['pauseBtn']['isEnabled']=!0x1;
this['volleyBall']['isPaused']=!0x0;
this['turtleCpu']['isPaused']=!0x0;
this['turtlePlayer']['isPaused']=!0x0;
this['pausePanel']=ig['game']['spawnEntity'](EntityPauseController,0x0,0x0,{

});
this['pausePanel']['show']();

},'hidePausePanel':function(){
this['isPause']=!0x1;
this['pauseBtn']['isEnabled']=!0x0;
this['volleyBall']['isPaused']=!0x1;
this['turtleCpu']['isPaused']=!0x1;
this['turtlePlayer']['isPaused']=!0x1;
this['pausePanel']['hide'](this['killPanel']['bind'](this));

},'showTutorial':function(){
null==this['tutorialPanel']&&(this['isPause']=!0x0,this['pauseBtn']['isEnabled']=!0x1,this['volleyBall']['isPaused']=!0x0,this['turtleCpu']['isPaused']=!0x0,this['turtlePlayer']['isPaused']=!0x0,this['tutorialPanel']=ig['game']['spawnEntity'](EntityTutorialController,0x0,0x0,{

}),this['tutorialPanel']['show']());

},'hideTutorial':function(){
this['isPause']=!0x1;
this['pauseBtn']['isEnabled']=!0x0;
this['volleyBall']['isPaused']=!0x1;
this['turtleCpu']['isPaused']=!0x1;
this['turtlePlayer']['isPaused']=!0x1;
ig['game']['setStartTutorial'](!0x1);
this['tutorialPanel']['hide'](this['killPanel']['bind'](this));

},'killPanel':function(){
this['pausePanel']&&(this['pausePanel']['kill'](),this['pausePanel']=null);
this['tutorialPanel']&&(this['tutorialPanel']['kill'](),this['tutorialPanel']=null);
this['resultPanel']&&(this['resultPanel']['kill'](),this['resultPanel']=null);

},'draw':function(){
this['parent']();
var _0x5885ea=ig['system']['context'];
if(this['showScore']){
this['deltaAlpha']-=(0x1-this['deltaAlpha'])/(0.05/ ig['system']['tick']);
_0x5885ea['globalAlpha']-=this['deltaAlpha'];
0x1<=_0x5885ea['globalAlpha']&&(_0x5885ea['globalAlpha']=0x1,this['showScoreCompleted']=!0x0);
var _0x56524b=ig['system']['width']/0x2,_0x118564=this['table']['pos']['y']+0.5*this['table']['size']['y']+0xfa,_0x1ded54=this['table']['pos']['y']+0.5*this['table']['size']['y']-0x2*this['table']['lineWidthStraightHor']-0x82;
_0x5885ea['beginPath']();
_0x5885ea['textAlign']='center';
_0x5885ea['VerticalAlignment']='Center';
_0x5885ea['fillStyle']='#ffffff';
_0x5885ea['font']='280px\x20junegull';
_0x5885ea['fillText'](this['scoreCpu'],_0x56524b,_0x1ded54);
_0x5885ea['fillStyle']='#ffffff';
_0x5885ea['font']='280px\x20junegull';
_0x5885ea['fillText'](this['scorePlayer'],_0x56524b,_0x118564);
_0x5885ea['closePath']();

}else if(this['hideScore']){
this['deltaAlpha']+=(0x1-(0x1-this['deltaAlpha']))/(0.05/ ig['system']['tick']);
_0x5885ea['globalAlpha']-=this['deltaAlpha'];
if(0.1>=_0x5885ea['globalAlpha']||0x1==_0x5885ea['globalAlpha'])_0x5885ea['globalAlpha']=0x0,this['hideScoreCompleted']=!0x0,this['hideScore']=!0x1;
_0x56524b=ig['system']['width']/0x2;
_0x118564=this['table']['pos']['y']+0.5*this['table']['size']['y']+0xfa;
_0x1ded54=this['table']['pos']['y']+0.5*this['table']['size']['y']-0x2*this['table']['lineWidthStraightHor']-0x82;
_0x5885ea['beginPath']();
_0x5885ea['textAlign']='center';
_0x5885ea['VerticalAlignment']='Center';
_0x5885ea['fillStyle']='#ffffff';
_0x5885ea['font']='280px\x20junegull';
_0x5885ea['fillText'](this['scoreCpu'],_0x56524b,_0x1ded54);
_0x5885ea['fillStyle']='#ffffff';
_0x5885ea['font']='280px\x20junegull';
_0x5885ea['fillText'](this['scorePlayer'],_0x56524b,_0x118564);
_0x5885ea['closePath']();

}_0x5885ea['globalAlpha']=0x1;
_0x5885ea['textAlign']='left';
this['showBall']?(0x1>this['volleyBall']['currentAnim']['alpha']&&(this['volleyBall']['currentAnim']['alpha']+=0x2/(0x2/ ig['system']['tick']),this['showBallCompleted']=!0x1),0x1<this['volleyBall']['currentAnim']['alpha']+0x2/(0x2/ ig['system']['tick'])&&(this['volleyBall']['currentAnim']['alpha']=0x1,this['showBallCompleted']=!0x0)):this['hideBall']&&(0x0<this['volleyBall']['currentAnim']['alpha']&&(this['volleyBall']['currentAnim']['alpha']-=0x2/(0x2/ ig['system']['tick']),this['hideBallCompleted']=!0x1),0x0>this['volleyBall']['currentAnim']['alpha']-0x2/(0x2/ ig['system']['tick'])&&(this['volleyBall']['currentAnim']['alpha']=0x0,this['hideBallCompleted']=!0x0));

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
ig['module']('game.main')['requires']('impact.game','plugins.patches.user-agent-patch','plugins.patches.webkit-image-smoothing-patch','plugins.patches.windowfocus-onMouseDown-patch','plugins.patches.input-patch','plugins.font.font-loader','plugins.handlers.dom-handler','plugins.handlers.size-handler','plugins.handlers.api-handler','plugins.handlers.visibility-handler','plugins.audio.sound-handler','plugins.io.io-manager','plugins.io.storage-manager','plugins.splash-loader','plugins.tween','plugins.tweens-handler','plugins.url-parameters','plugins.director','plugins.impact-storage','plugins.fullscreen','plugins.responsive.responsive-plugin','plugins.data.vector','plugins.data.color-rgb','plugins.branding.splash','game.entities.branding-logo-placeholder','game.entities.buttons.button-more-games','game.entities.opening-shield','game.entities.opening-kitty','game.entities.pointer','game.entities.pointer-selector','game.entities.select','game.levels.opening','game.levels.test-desktop','game.levels.test-mobile','game.levels.title','game.levels.game')['defines'](function(){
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
'name':'MJS-Beach-Volley','version':'1.0.0','frameworkVersion':'1.0.11','sessionData':{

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
'soundBeachVolley':0x1,'music':0x1,'level':0x1,'score':0x0,'tutorial':!![]
};

},'setupMarketJsGameCenter':function(){
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var _0x327161=ig['domHandler']['getElementByClass']('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console['log']('MarketJSGameCenter\x20activator\x20settings\x20present\x20....');
ig['domHandler']['css'](_0x327161,{
'position':'absolute','left':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],'top':_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],'z-index':0x3
});

}
}ig['domHandler']['show'](_0x327161);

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

}catch(_0x57a835){
console['log'](_0x57a835);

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

}catch(_0x1d018c){
console['log'](_0x1d018c);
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
ig['system']['stopRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemPause']();
console['log']('Game\x20Paused');

},'resumeGame':function(){
ig['system']['startRunLoop']['call'](ig['system']);
ig['game']['tweens']['onSystemResume']();
console['log']('Game\x20Resumed');

},'showOverlay':function(_0x58ee01){
for(i=0x0;
i<_0x58ee01['length'];
i++){
if($('#'+_0x58ee01[i]))$('#'+_0x58ee01[i])['show']();
if(document['getElementById'](_0x58ee01[i]))document['getElementById'](_0x58ee01[i])['style']['visibility']='visible';

}
},'hideOverlay':function(_0x1858d9){
for(i=0x0;
i<_0x1858d9['length'];
i++){
if($('#'+_0x1858d9[i]))$('#'+_0x1858d9[i])['hide']();
if(document['getElementById'](_0x1858d9[i]))document['getElementById'](_0x1858d9[i])['style']['visibility']='hidden';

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
for(var _0x22cade=0x0;
_0x22cade<this['entities']['length'];
_0x22cade++){
if(this['entities'][_0x22cade]['ignorePause']){
this['entities'][_0x22cade]['update']();

}
}
},'checkWhilePaused':function(){
var _0x43a389={

};
for(var _0x13ea9a=0x0;
_0x13ea9a<this['entities']['length'];
_0x13ea9a++){
var _0x3e4851=this['entities'][_0x13ea9a];
if(_0x3e4851['ignorePause']){
if(_0x3e4851['type']==ig['Entity']['TYPE']['NONE']&&_0x3e4851['checkAgainst']==ig['Entity']['TYPE']['NONE']&&_0x3e4851['collides']==ig['Entity']['COLLIDES']['NEVER']){
continue;

}var _0xce95ca={

},_0x421abb=Math['floor'](_0x3e4851['pos']['x']/this['cellSize']),_0x3b65a2=Math['floor'](_0x3e4851['pos']['y']/this['cellSize']),_0x221b62=Math['floor']((_0x3e4851['pos']['x']+_0x3e4851['size']['x'])/this['cellSize'])+0x1,_0x348585=Math['floor']((_0x3e4851['pos']['y']+_0x3e4851['size']['y'])/this['cellSize'])+0x1;
for(var _0x16779f=_0x421abb;
_0x16779f<_0x221b62;
_0x16779f++){
for(var _0x1ae41c=_0x3b65a2;
_0x1ae41c<_0x348585;
_0x1ae41c++){
if(!_0x43a389[_0x16779f]){
_0x43a389[_0x16779f]={

};
_0x43a389[_0x16779f][_0x1ae41c]=[_0x3e4851];

}else if(!_0x43a389[_0x16779f][_0x1ae41c]){
_0x43a389[_0x16779f][_0x1ae41c]=[_0x3e4851];

}else{
var _0x5f4602=_0x43a389[_0x16779f][_0x1ae41c];
for(var _0xaa53fc=0x0;
_0xaa53fc<_0x5f4602['length'];
_0xaa53fc++){
if(_0x3e4851['touches'](_0x5f4602[_0xaa53fc])&&!_0xce95ca[_0x5f4602[_0xaa53fc]['id']]){
_0xce95ca[_0x5f4602[_0xaa53fc]['id']]=!![];
ig['Entity']['checkPair'](_0x3e4851,_0x5f4602[_0xaa53fc]);

}
}_0x5f4602['push'](_0x3e4851);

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
_['$'](_['$'](_['$$']+'\x22'+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['$$_']+_['$$$_']+'(),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['_$$']+_['__']+'\x5c'+_['__$']+_['$$$']+_['__$']+(![]+'')[_['_$_']]+_['$$$_']+'=\x5c\x22#'+_['___']+_['___']+_['___']+_['___']+_['___']+_['___']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+'=\x5c\x22'+_['_$_']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['___']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$_$_']+(![]+'')[_['_$_']]+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['_$_']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['$$$_']+'=\x5c\x22'+_['$_$$']+_['_$']+_['__']+_['__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'\x5c'+_['__$']+_['___']+_['__$']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+'=\x5c\x22\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.'+_['$$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+(![]+'')[_['_$_']]+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['_$_']+_['$__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'(\x5c\x22\x5c'+_['__$']+_['___']+_['$$_']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['$__']+_['___']+_['$$_$']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+_['_$']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$$_']+_['___']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['$__']+_['___']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+(![]+'')[_['_$_']]+'\x5c'+_['__$']+_['$$$']+_['__$']+'.\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['___']+_['_$$']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['___']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'\x5c'+_['$__']+_['___']+'\x5c'+_['__$']+_['__$']+_['$_$']+_['$_$_']+'\x5c'+_['__$']+_['$$_']+_['_$_']+'\x5c'+_['__$']+_['$_$']+_['_$$']+_['$$$_']+_['__']+'\x5c'+_['__$']+_['__$']+_['_$_']+'\x5c'+_['__$']+_['_$_']+_['_$$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'\x5c\x22,\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$$_']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['__$']+_['$$_$']+_['__']+'\x5c'+_['__$']+_['$_$']+_['___']+'-'+_['__$']+',\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.\x5c'+_['__$']+_['$_$']+_['___']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'\x5c'+_['__$']+_['$_$']+_['___']+_['__']+'-'+_['__$']+'),\x5c'+_['__$']+_['$_$']+_['__$']+'\x5c'+_['__$']+_['$__']+_['$$$']+'.\x5c'+_['__$']+_['$$_']+_['_$$']+'\x5c'+_['__$']+_['$$$']+_['__$']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$_$']+_['$_$']+'.'+_['$$__']+_['_$']+'\x5c'+_['__$']+_['$_$']+_['$$_']+_['__']+_['$$$_']+'\x5c'+_['__$']+_['$$$']+_['___']+_['__']+'.\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'\x5c'+_['__$']+_['$$_']+_['_$$']+_['__']+_['_$']+'\x5c'+_['__$']+_['$$_']+_['_$_']+_['$$$_']+'();
'+'\x22')())();

},'clearCanvas':function(_0x2918a3,_0x358e79,_0x36c78a){
var _0x229fa3=_0x2918a3['canvas'];
_0x2918a3['clearRect'](0x0,0x0,_0x358e79,_0x36c78a);
_0x229fa3['style']['display']='none';
_0x229fa3['offsetHeight'];
_0x229fa3['style']['display']='inherit';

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
},'debugCL':function(_0x1086f6){
if(!this['debug']){
this['debug']=[];
this['debugLine']=0x1;
this['debug']['push'](_0x1086f6);

}else{
if(this['debug']['length']<0x32){
this['debug']['push'](_0x1086f6);

}else{
this['debug']['splice'](0x0,0x1);
this['debug']['push'](_0x1086f6);

}this['debugLine']++;

}console['log'](_0x1086f6);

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
},'setSoundVolume':function(_0xc12cc8){
ig['game']['save']('soundBeachVolley',_0xc12cc8);

},'getSoundVolume':function(){
var _0x55fd65=ig['game']['load']('soundBeachVolley');
if(_0x55fd65==null)_0x55fd65=0x1;
return _0x55fd65;

},'setMusicVolume':function(_0x1ac84c){
ig['game']['save']('music',_0x1ac84c);

},'getMusicVolume':function(){
var _0x44d6cb=ig['game']['load']('music');
if(_0x44d6cb==null)_0x44d6cb=0x1;
return _0x44d6cb;

},'setStartTutorial':function(_0x3ab913){
ig['game']['save']('tutorial',_0x3ab913);

},'getStartTutorial':function(){
var _0x23c111=ig['game']['load']('tutorial');
if(_0x23c111==null)_0x23c111=!![];
return _0x23c111;

}
});
ig['domHandler']=null;
ig['domHandler']=new ig['DomHandler']();
ig['domHandler']['forcedDeviceDetection']();
ig['domHandler']['forcedDeviceRotation']();
ig['apiHandler']=new ig['ApiHandler']();
ig['sizeHandler']=new ig['SizeHandler'](ig['domHandler']);
var _0x5b8911=0x3c;
if(ig['ua']['mobile']){
ig['Sound']['enabled']=![];
ig['main']('#canvas',MyGame,_0x5b8911,ig['sizeHandler']['mobile']['actualResolution']['x'],ig['sizeHandler']['mobile']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);
ig['sizeHandler']['resize']();

}else{
ig['main']('#canvas',MyGame,_0x5b8911,ig['sizeHandler']['desktop']['actualResolution']['x'],ig['sizeHandler']['desktop']['actualResolution']['y'],ig['sizeHandler']['scale'],ig['SplashLoader']);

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

